import { Skeleton } from "@/components/ui/skeleton";

const HomeTestimonialSkeleton = ({ count = 4 }) => (
  <section aria-label="Loading testimonials" aria-busy="true" className="overflow-hidden bg-secondary/5 py-16 sm:py-20">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><span className="sr-only">Loading testimonials...</span><Skeleton className="mx-auto mb-10 h-10 w-64 max-w-full" />
      <div className="flex gap-4 overflow-hidden sm:grid sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: count }, (_, index) => <article key={index} className="min-w-[86%] rounded-3xl border border-border bg-card p-6 sm:min-w-0 sm:p-8"><div className="flex items-center gap-4"><Skeleton className="h-14 w-14 shrink-0 rounded-full" /><div className="space-y-2"><Skeleton className="h-4 w-28" /><Skeleton className="h-3 w-20" /></div></div><Skeleton className="mx-auto my-6 h-12 w-12 rounded-full" /><div className="space-y-3"><Skeleton className="h-3 w-full" /><Skeleton className="h-3 w-5/6" /><Skeleton className="h-3 w-4/6" /></div><div className="mt-6 flex gap-2 border-t border-border pt-4">{Array.from({ length: 5 }, (_, star) => <Skeleton key={star} className="h-4 w-4" />)}</div></article>)}
      </div>
    </div>
  </section>
);

export default HomeTestimonialSkeleton;
