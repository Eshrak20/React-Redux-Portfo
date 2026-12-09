import { Skeleton } from "@/components/ui/skeleton";

export const AboutGallerySkeleton = ({ video = false }) => (
  <section aria-label={video ? "Loading gallery videos" : "Loading gallery"} aria-busy="true" className="relative overflow-hidden py-16 md:py-24">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <span className="sr-only">{video ? "Loading gallery videos..." : "Loading gallery..."}</span>
      <div className="mb-10 space-y-3 text-center"><Skeleton className="mx-auto h-4 w-32" /><Skeleton className="mx-auto h-10 w-64 max-w-full" /><Skeleton className="mx-auto h-4 w-full max-w-xl" /></div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{Array.from({ length: video ? 3 : 6 }, (_, index) => <div key={index} className="overflow-hidden rounded-xl border border-border bg-card"><Skeleton className={video ? "aspect-video w-full rounded-none" : "aspect-[4/3] w-full rounded-none"} />{video && <div className="space-y-3 p-4"><Skeleton className="h-5 w-4/5" /><Skeleton className="h-3 w-1/2" /></div>}</div>)}</div>
    </div>
  </section>
);

export default AboutGallerySkeleton;
