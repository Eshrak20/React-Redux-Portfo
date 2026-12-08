import SectionHeader from "@/components/SectionHeader/SectionHeader";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Play, VolumeX, X } from "lucide-react";
import { useMemo, useState } from "react";

const getVideoId = (value) => {
  const video = String(value ?? "").trim();
  return video.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|shorts\/|live\/|watch\?v=))([\w-]{11})/)?.[1] ?? video;
};

const VideoPreview = ({ videoId, title, isPreviewing }) => {
  if (!isPreviewing) {
    return (
      <img
        src={`https://img.youtube.com/vi/${videoId}/hqdefault.jpg`}
        alt=""
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
    );
  }

  return (
    <iframe
      src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&mute=1&controls=0&loop=1&playlist=${videoId}&playsinline=1&rel=0`}
      title={`${title} video preview`}
      allow="autoplay; encrypted-media"
      className="pointer-events-none h-full w-full"
    />
  );
};

const GalleryVideoCard = ({ video, onOpen }) => {
  const [isPreviewing, setIsPreviewing] = useState(false);
  const videoId = getVideoId(video.video_id);
  const isValid = /^[\w-]{11}$/.test(videoId);

  if (!isValid) return null;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.45 }}
      className="group relative overflow-hidden rounded-[1.35rem] border border-border bg-black shadow-xl shadow-slate-900/10 transition-all duration-500 hover:-translate-y-1 hover:border-primary/60"
      onMouseEnter={() => setIsPreviewing(true)}
      onMouseLeave={() => setIsPreviewing(false)}
      onFocus={() => setIsPreviewing(true)}
      onBlur={() => setIsPreviewing(false)}
    >
      <button
        type="button"
        onClick={() => onOpen({ ...video, videoId })}
        className="relative block aspect-video w-full cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
        aria-label={`Watch ${video.title || "gallery video"}`}
      >
        <VideoPreview videoId={videoId} title={video.title} isPreviewing={isPreviewing} />
        <span className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent" />
        <span className="absolute left-4 top-4 flex items-center gap-1.5 rounded-full bg-black/55 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-sm">
          {isPreviewing ? <VolumeX size={13} /> : <Play size={12} fill="currentColor" />}
          {isPreviewing ? "Preview" : "Watch"}
        </span>
        <span className="absolute inset-x-4 bottom-4">
          <span className="block line-clamp-2 text-lg font-bold leading-tight text-white sm:text-xl">
            {video.title || "Gallery video"}
          </span>
          {video.place && (
            <span className="mt-2 block text-xs font-medium uppercase tracking-[0.18em] text-white/65">
              {video.place}
            </span>
          )}
        </span>
      </button>
    </motion.article>
  );
};

const GalleryVideos = ({ galleryVideoData = [], pageSize = 3 }) => {
  const [page, setPage] = useState(0);
  const [selectedVideo, setSelectedVideo] = useState(null);

  const videos = useMemo(
    () => galleryVideoData.filter((video) => /^[\w-]{11}$/.test(getVideoId(video.video_id))),
    [galleryVideoData],
  );

  if (!videos.length) return null;

  const safePageSize = Math.max(1, pageSize);
  const pageCount = Math.ceil(videos.length / safePageSize);
  const visibleVideos = videos.slice(page * safePageSize, page * safePageSize + safePageSize);

  const move = (direction) => {
    setPage((current) => (current + direction + pageCount) % pageCount);
  };

  return (
    <section className="relative overflow-hidden py-16 md:py-24" aria-labelledby="gallery-videos-title">
      <div className="pointer-events-none absolute left-1/2 top-24 h-64 w-64 -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          titleId="gallery-videos-title"
          eyebrow="Behind the work"
          title="Stories"
          highlight="Behind the Success"
          description="A collection of project walkthroughs, lessons, and ideas from my journey as a developer."
        />

        <AnimatePresence mode="wait">
          <motion.div
            key={page}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.3 }}
            className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {visibleVideos.map((video, index) => (
              <GalleryVideoCard
                key={video.id ?? `${video.video_id}-${index}`}
                video={video}
                onOpen={setSelectedVideo}
              />
            ))}
          </motion.div>
        </AnimatePresence>

        {pageCount > 1 && (
          <div className="mt-8 flex items-center justify-center gap-3">
            <button type="button" onClick={() => move(-1)} aria-label="Previous gallery video" className="rounded-full border border-border bg-background p-3 text-foreground transition hover:border-primary hover:text-primary">
              <ChevronLeft size={20} />
            </button>
            <span className="min-w-16 text-center text-sm font-semibold text-muted-foreground">
              {String(page + 1).padStart(2, "0")} / {String(pageCount).padStart(2, "0")}
            </span>
            <button type="button" onClick={() => move(1)} aria-label="Next gallery video" className="rounded-full border border-border bg-background p-3 text-foreground transition hover:border-primary hover:text-primary">
              <ChevronRight size={20} />
            </button>
          </div>
        )}
      </div>

      <AnimatePresence>
        {selectedVideo && (
          <motion.div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelectedVideo(null)}>
            <motion.div role="dialog" aria-modal="true" aria-label={selectedVideo.title} className="relative w-full max-w-5xl overflow-hidden rounded-2xl bg-black shadow-2xl" initial={{ scale: 0.95, y: 20 }} animate={{ scale: 1, y: 0 }} onClick={(event) => event.stopPropagation()}>
              <button type="button" onClick={() => setSelectedVideo(null)} aria-label="Close video" className="absolute right-3 top-3 z-10 rounded-full bg-black/60 p-2 text-white transition hover:bg-primary">
                <X size={20} />
              </button>
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${selectedVideo.videoId}?autoplay=1&playsinline=1&rel=0`}
                title={selectedVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="aspect-video w-full"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default GalleryVideos;
