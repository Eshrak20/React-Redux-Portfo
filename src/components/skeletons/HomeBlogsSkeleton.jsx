import { Skeleton } from "@/components/ui/skeleton";

const HomeBlogsSkeleton = ({ count = 6 }) => (
  <section aria-label="Loading blogs" aria-busy="true" className="overflow-hidden bg-background py-12 sm:py-16">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <span className="sr-only">Loading blogs...</span>
      <div className="mb-6 flex items-center justify-between gap-3"><Skeleton className="h-8 w-44" /><Skeleton className="h-9 w-28 rounded-full" /></div>
      <div className="flex gap-4 overflow-hidden md:grid md:grid-cols-2 xl:grid-cols-3 md:gap-5">
        {Array.from({ length: count }, (_, index) => (
          <article key={index} className="min-w-[86%] overflow-hidden border border-border bg-card md:min-w-0">
            <Skeleton className="aspect-[18/10] w-full rounded-none" />
            <div className="space-y-4 p-4 sm:p-5"><Skeleton className="h-4 w-24" /><Skeleton className="h-6 w-4/5" /><Skeleton className="h-4 w-full" /><Skeleton className="h-4 w-full" /><Skeleton className="h-4 w-2/3" /><div className="flex justify-between border-t border-border pt-3"><Skeleton className="h-4 w-28" /><Skeleton className="h-6 w-20" /></div></div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default HomeBlogsSkeleton;
