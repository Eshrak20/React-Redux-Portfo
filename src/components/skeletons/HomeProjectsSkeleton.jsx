
import { Skeleton } from "@/components/ui/skeleton";

const HomeProjectsSkeleton = ({ count = 6 }) => (
  <section aria-label="Loading projects" aria-busy="true" className="overflow-hidden bg-background px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
    <div className="mx-auto max-w-7xl">
      <span className="sr-only">Loading projects...</span>
      <div className="mb-8 flex flex-col gap-4 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-3"><Skeleton className="h-4 w-24" /><Skeleton className="h-10 w-72 max-w-full" /><Skeleton className="h-4 w-[min(32rem,80vw)]" /></div>
        <Skeleton className="h-10 w-40" />
      </div>
      <div className="flex gap-4 overflow-hidden md:grid md:grid-cols-2 md:gap-6 lg:grid-cols-3">
        {Array.from({ length: count }, (_, index) => (
          <article key={index} className="min-w-[86%] overflow-hidden border border-border bg-card md:min-w-0">
            <Skeleton className="aspect-[18/10] w-full rounded-none" />
            <div className="space-y-4 p-4 sm:p-5">
              <div className="flex gap-2"><Skeleton className="h-6 w-24" /><Skeleton className="h-6 w-16" /></div>
              <Skeleton className="h-6 w-4/5" /><Skeleton className="h-4 w-full" /><Skeleton className="h-4 w-5/6" />
              <div className="flex gap-2"><Skeleton className="h-5 w-16" /><Skeleton className="h-5 w-20" /><Skeleton className="h-5 w-14" /></div>
              <div className="flex justify-between border-t border-border pt-3"><Skeleton className="h-4 w-32" /><Skeleton className="h-4 w-5" /></div>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default HomeProjectsSkeleton;
