import { Skeleton } from "@/components/ui/skeleton";

export default function BlogDetailSkeleton() {
  return (
    <main aria-label="Loading blog" aria-busy="true" className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:py-16">
      <span className="sr-only">Loading blog...</span>
      <Skeleton className="h-4 w-28" /><Skeleton className="mt-5 h-12 w-full max-w-4xl sm:h-16" /><Skeleton className="mt-4 h-5 w-3/4 max-w-2xl" />
      <Skeleton className="mt-8 aspect-[16/9] w-full rounded-2xl" />
      <div className="mx-auto mt-10 max-w-3xl space-y-4"><Skeleton className="h-5 w-full" /><Skeleton className="h-5 w-full" /><Skeleton className="h-5 w-11/12" /><Skeleton className="h-5 w-4/5" /><Skeleton className="mt-8 h-40 w-full rounded-xl" /></div>
    </main>
  );
}
