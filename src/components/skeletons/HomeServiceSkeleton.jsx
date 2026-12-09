import { Skeleton } from "@/components/ui/skeleton";

const HomeServiceSkeleton = () => (
  <section aria-label="Loading services" aria-busy="true" className="bg-background py-16 md:py-24">
    <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
      <span className="sr-only">Loading services...</span>
      <div className="mb-10 space-y-4 text-center md:mb-14">
        <Skeleton className="mx-auto h-8 w-44 rounded-full" />
        <Skeleton className="mx-auto h-10 w-64 max-w-full sm:w-80" />
      </div>
      <div className="flex gap-4 overflow-hidden sm:grid sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }, (_, index) => (
          <div key={index} className="min-w-[75%] rounded-xl border border-border bg-card p-5 sm:min-w-0 sm:p-6">
            <Skeleton className="h-32 w-full sm:h-40 lg:h-52" />
            <Skeleton className="mx-auto mt-5 h-6 w-36 max-w-full" />
            <Skeleton className="mx-auto mt-4 h-1 w-10 rounded-full" />
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default HomeServiceSkeleton;
