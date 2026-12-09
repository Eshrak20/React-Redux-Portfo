import Title from "@/components/Title/Title";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import Lightbox from "yet-another-react-lightbox";
import Captions from "yet-another-react-lightbox/plugins/captions";
import Thumbnails from "yet-another-react-lightbox/plugins/thumbnails";
import Zoom from "yet-another-react-lightbox/plugins/zoom";

import "yet-another-react-lightbox/plugins/captions.css";
import "yet-another-react-lightbox/plugins/thumbnails.css";
import "yet-another-react-lightbox/styles.css";

const Gallery = ({ galleryImageData = [] }) => {
  const pageSize = 12;
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [page, setPage] = useState(0);
  const pageCount = Math.ceil(galleryImageData.length / pageSize);
  const pageStart = page * pageSize;
  const visibleImages = galleryImageData.slice(pageStart, pageStart + pageSize);

  useEffect(() => {
    setPage(0);
  }, [galleryImageData.length]);

  const handleImageClick = (index) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  const changePage = (direction) => {
    setPage((currentPage) => {
      const nextPage = currentPage + direction;
      if (nextPage < 0) return pageCount - 1;
      if (nextPage >= pageCount) return 0;
      return nextPage;
    });
  };

  if (!galleryImageData.length) return null;

  const slides = galleryImageData.map((img) => ({
    src: img.image,
    title: img.title,
    description: img.place,
  }));

  return (
    <section className="relative py-2 md:pt-32 overflow-hidden text-white">
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-10 md:mb-12">
          <Title name="MY Memory" />
        </div>

        {/* Paginated gallery */}
        <div className="relative overflow-hidden">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={page}
              initial={{ opacity: 0, x: page > 0 ? 40 : -40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: page > 0 ? -40 : 40 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6 auto-rows-[150px] sm:auto-rows-[190px] md:auto-rows-[220px] lg:auto-rows-[280px]"
            >
              {visibleImages.map((item, pageIndex) => {
                const index = pageStart + pageIndex;
                const isLarge = pageIndex % 5 === 0;
                const isTall = pageIndex % 7 === 0;

                return (
                  <motion.div
                    key={`${page}-${index}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: Math.min(pageIndex * 0.03, 0.25) }}
                    onClick={() => handleImageClick(index)}
                    className={`
                  group relative cursor-pointer overflow-hidden
                  col-span-1 row-span-1
                  ${isLarge ? "md:col-span-2 md:row-span-2" : ""}
                  ${isTall ? "md:row-span-2" : ""}

                  rounded-none
                  md:rounded-3xl

                  md:shadow-md
                  md:shadow-black/10
                  md:transition-all
                  md:duration-500
                  md:hover:shadow-xl
                  md:hover:shadow-black/30
                  md:hover:-translate-y-1
                `}
                  >
                    <img
                      src={item.image}
                      alt={item.title || "Gallery Image"}
                      loading="lazy"
                      decoding="async"
                      className="
                    w-full h-full object-cover
                    transition-none
                    md:transition-transform
                    md:duration-700
                    md:group-hover:scale-110
                  "
                    />

                {/* Original Desktop Overlay */}
                    <div
                      className="
                    absolute inset-0
                    flex flex-col justify-end
                    p-3 md:p-8
                    bg-gradient-to-t
                    from-black/80 via-black/10 to-transparent
                    opacity-100 md:opacity-0
                    md:group-hover:opacity-100
                    transition-opacity duration-500
                  "
                    >
                      <h3 className="text-white text-sm md:text-2xl font-bold line-clamp-2">
                        {item.title || "Timeless Frame"}
                      </h3>

                      <p className="text-gray-300 text-[10px] md:text-sm uppercase tracking-widest mt-1 md:mt-2">
                        {item.place || "Gallery"}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Gallery pagination */}
        <div className="flex flex-col items-center gap-4 mt-8 md:mt-12">
          <p className="text-sm text-white/60" aria-live="polite">
            Showing {pageStart + 1}–{Math.min(pageStart + pageSize, galleryImageData.length)} of {galleryImageData.length}
          </p>
          <div className="flex items-center justify-center gap-3">
            {pageCount > 1 && (
              <button
                type="button"
                onClick={() => changePage(-1)}
                aria-label="Show previous gallery images"
                className="site-button site-button-outline site-button-icon"
              >
                <ChevronLeft size={20} aria-hidden="true" />
              </button>
            )}
          <button
            type="button"
            onClick={() => changePage(1)}
            className="site-button site-button-primary"
            disabled={pageCount < 2}
          >
            {pageCount > 1 ? `View ${page === pageCount - 1 ? "First" : "Next"} ${page === pageCount - 1 ? "12" : Math.min(pageSize, galleryImageData.length - (page + 1) * pageSize)} Memories` : `View All Memories (${galleryImageData.length})`}
          </button>
            {pageCount > 1 && (
              <button
                type="button"
                onClick={() => changePage(1)}
                aria-label="Show next gallery images"
                className="site-button site-button-outline site-button-icon"
              >
                <ChevronRight size={20} aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Lightbox */}
      <Lightbox
        open={lightboxOpen}
        close={() => setLightboxOpen(false)}
        index={lightboxIndex}
        slides={slides}
        plugins={[Zoom, Captions, Thumbnails]}
      />
    </section>
  );
};

export default Gallery;
