import { ChevronLeft, ChevronRight, Images } from "lucide-react";
import { useEffect, useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import Counter from "yet-another-react-lightbox/plugins/counter";
import Thumbnails from "yet-another-react-lightbox/plugins/thumbnails";
import Captions from "yet-another-react-lightbox/plugins/captions";
import "yet-another-react-lightbox/plugins/counter.css";
import "yet-another-react-lightbox/plugins/thumbnails.css";
import "yet-another-react-lightbox/plugins/captions.css";
import "yet-another-react-lightbox/styles.css";

const ImagesDetProject = ({ project_gallery = [] }) => {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const [page, setPage] = useState(0);
  const pageSize = 9;

  useEffect(() => {
    setPage(0);
    setIndex(0);
  }, [project_gallery.length]);

  if (!project_gallery?.length) return null;

  const pageCount = Math.ceil(project_gallery.length / pageSize);
  const visibleImages = project_gallery.slice(
    page * pageSize,
    page * pageSize + pageSize,
  );

  const slides = project_gallery.map((src, imageIndex) => ({
    src,
    alt: `Project screenshot ${imageIndex + 1}`,
    title: `Project screenshot ${imageIndex + 1}`,
    description: `${imageIndex + 1} of ${project_gallery.length}`,
  }));

  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <div className="mb-5 flex flex-col gap-4 border-b border-border pb-5 sm:mb-7 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Images aria-hidden="true" size={20} />
          </div>
          <div>
            <h2 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
              Project gallery
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Select an image to view it larger.
            </p>
          </div>
        </div>

        {pageCount > 1 && (
          <div className="flex items-center justify-between gap-3 sm:justify-end">
            <span className="text-sm text-muted-foreground">
              Showing {page * pageSize + 1}–{Math.min((page + 1) * pageSize, project_gallery.length)} of {project_gallery.length}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPage((current) => Math.max(0, current - 1))}
                disabled={page === 0}
                aria-label="Show previous gallery images"
                className="flex size-10 items-center justify-center rounded-md border border-border bg-background text-foreground transition-colors hover:border-primary hover:text-primary disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft aria-hidden="true" size={18} />
              </button>
              <span className="min-w-16 text-center text-sm font-medium text-foreground">
                {page + 1} / {pageCount}
              </span>
              <button
                type="button"
                onClick={() => setPage((current) => Math.min(pageCount - 1, current + 1))}
                disabled={page === pageCount - 1}
                aria-label="Show next gallery images"
                className="flex size-10 items-center justify-center rounded-md border border-border bg-background text-foreground transition-colors hover:border-primary hover:text-primary disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronRight aria-hidden="true" size={18} />
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 sm:gap-4 lg:grid-cols-3">
        {visibleImages.map((image, visibleIndex) => {
          const imageIndex = page * pageSize + visibleIndex;

          return (
            <button
              key={`${image}-${imageIndex}`}
              type="button"
              onClick={() => {
                setIndex(imageIndex);
                setOpen(true);
              }}
              aria-label={`View project image ${imageIndex + 1}`}
              className="group relative aspect-[4/3] overflow-hidden rounded-lg border border-border bg-muted text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <img
                src={image}
                alt={`${imageIndex + 1} of ${project_gallery.length} project screenshots`}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
              />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-3 pb-2 pt-8 text-xs font-medium text-white opacity-0 transition-opacity group-hover:opacity-100">
                View image {imageIndex + 1}
              </span>
            </button>
          );
        })}
      </div>

      <Lightbox
        open={open}
        close={() => setOpen(false)}
        index={index}
        slides={slides}
        plugins={[Zoom, Counter, Thumbnails, Captions]}
        zoom={{ maxZoomPixelRatio: 3, zoomInMultiplier: 2 }}
        thumbnails={{ showToggle: true }}
      />
    </section>
  );
};

export default ImagesDetProject;
