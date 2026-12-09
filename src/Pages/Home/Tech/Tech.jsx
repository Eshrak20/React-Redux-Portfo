import Title from "@/components/Title/Title";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { motion } from "framer-motion";
import { useMemo, useRef, useState } from "react";
import { useGetTechnologiesQuery } from "@/redux/api/portfolioApi";
import "./tech.css";

const TechCard = ({ item, index }) => {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <motion.div
      className="group flex min-w-0 flex-col items-center"
      initial={{ opacity: 0, y: 16 }}
      animate={{
        opacity: 1,
        scale: 1,
        y: 0,
      }}
      transition={{ delay: Math.min(index * 0.015, 0.3), duration: 0.3 }}
    >
      <motion.div
        className="tech-card flex h-16 w-16 items-center justify-center rounded-md border border-white/10 bg-secondary/10 shadow-lg backdrop-blur-sm sm:h-20 sm:w-20 md:rounded-sm lg:h-28 lg:w-28"
        style={{
          backgroundColor: item.hex_code ? `${item.hex_code}18` : undefined,
          boxShadow: `0 10px 30px -10px ${item.hex_code || "#ffffff"}50`,
        }}
        whileHover={{
          scale: 1.08,
          boxShadow: `0 0 32px ${item.hex_code || "#ffffff"}60`,
          zIndex: 10,
          opacity: 1,
        }}
      >
        {item.image && !imageFailed ? (
          <motion.img
            src={item.image}
            alt={item.name}
            loading="lazy"
            decoding="async"
            onError={() => setImageFailed(true)}
            className="tech-logo h-8 w-8 object-contain sm:h-10 sm:w-10 lg:h-16 lg:w-16"
            whileHover={{ rotate: 8 }}
          />
        ) : (
          <span className="text-2xl font-bold" style={{ color: item.hex_code || "currentColor" }} aria-label={`${item.name} logo unavailable`}>
            {item.name?.charAt(0) || "?"}
          </span>
        )}
      </motion.div>

      <span
        className="mt-2 max-w-full break-words text-center text-[10px] font-semibold tracking-wide sm:mt-3 sm:text-xs lg:mt-4 lg:text-sm"
        style={{ color: item.hex_code || "inherit" }}
      >
        {item.name}
      </span>
      {item.color_name && <span className="mt-1 text-center text-[9px] text-muted-foreground">{item.color_name}</span>}
      {item.description && <p className="mt-1 line-clamp-2 max-w-32 text-center text-[9px] text-muted-foreground">{item.description}</p>}
    </motion.div>
  );
};

const Tech = () => {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const autoplay = useRef(null);
  const { data, isLoading, isError } = useGetTechnologiesQuery(
    selectedCategory === "all" ? undefined : selectedCategory,
  );
  if (!autoplay.current) {
    autoplay.current = Autoplay({
      delay: 2800,
      stopOnInteraction: true,
      stopOnMouseEnter: true,
    });
  }

  const categories = data?.categories || [];
  const visibleTechs = useMemo(
    () => (data?.data || []).slice().sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0)),
    [data?.data],
  );

  const selectCategory = (category) => {
    autoplay.current?.stop();
    setSelectedCategory(category);
  };

  return (
    <section className="relative overflow-hidden py-5 sm:py-16 lg:py-20">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <div className="mb-8 sm:mb-10">
          <Title name="MY Technologies" />
        </div>

        <motion.div
          className="mx-auto mb-8 flex max-w-7xl flex-wrap justify-center gap-2 px-4 sm:mb-12 sm:gap-3 sm:px-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          role="group"
          aria-label="Filter technologies by category"
        >
          {[{ slug: "all", name: "All" }, ...categories].map((category) => {
            const isSelected = selectedCategory === category.slug;

            return (
              <motion.button
                key={category.slug}
                type="button"
                onClick={() => selectCategory(category.slug)}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                aria-pressed={isSelected}
                className={`relative min-h-11 rounded-full px-3 py-2 text-xs font-medium transition-colors duration-300 sm:px-6 sm:py-2.5 sm:text-sm md:px-8 md:py-3 ${
                  isSelected
                    ? "bg-secondary text-white shadow-md"
                    : "bg-primary/20 text-secondary hover:bg-primary hover:text-white dark:text-primary dark:hover:text-white"
                }`}
              >
                <span className="relative z-10">{category.name}</span>
              </motion.button>
            );
          })}
        </motion.div>

        {isLoading ? (
          <p role="status" className="mb-12 py-12 text-center text-sm text-muted-foreground">Loading technologies...</p>
        ) : isError ? (
          <p role="alert" className="mb-12 py-12 text-center text-sm text-muted-foreground">Technologies could not be loaded. Please try again later.</p>
        ) : !visibleTechs.length ? (
          <p className="mb-12 py-12 text-center text-sm text-muted-foreground">No technologies available.</p>
        ) : <>
        <div className="mb-12 lg:hidden">
          <Carousel
            plugins={[autoplay.current]}
            opts={{ align: "start", loop: true, skipSnaps: false }}
            className="mx-auto max-w-7xl"
            aria-label="Technology carousel"
          >
            <CarouselContent className="-ml-3 py-3">
              {visibleTechs.map((item, index) => (
                <CarouselItem
                  key={item.id || item.name}
                  className="basis-[28%] pl-2 min-[420px]:basis-1/4 sm:basis-1/5 md:basis-1/6"
                >
                  <TechCard item={item} index={index} />
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
          <p className="mt-3 text-center text-xs text-muted-foreground sm:hidden">
            Swipe to explore
          </p>
        </div>

        <div className="mx-auto mb-12 hidden max-w-6xl grid-cols-2 justify-items-center gap-x-2 gap-y-6 px-4 sm:grid-cols-3 sm:gap-x-4 sm:gap-y-8 sm:px-6 md:grid-cols-4 lg:mb-20 lg:grid lg:grid-cols-5 xl:grid-cols-6">
          {visibleTechs.map((item, index) => {
            return (
              <TechCard
                key={item.id || item.name}
                item={item}
                index={index}
              />
            );
          })}
        </div>
        </>}
      </motion.div>
    </section>
  );
};

export default Tech;
