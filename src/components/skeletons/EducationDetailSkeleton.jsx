import { Skeleton } from "@/components/ui/skeleton";

export default function EducationDetailSkeleton() {
  return (
    <main aria-label="Loading achievement" aria-busy="true" className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <span className="sr-only">Loading achievement...</span>
      <Skeleton className="h-5 w-56" />
      <div className="mb-8 mt-8 space-y-4 text-center sm:mb-10"><Skeleton className="mx-auto h-8 w-44 rounded-full" /><Skeleton className="mx-auto h-10 w-3/4 max-w-2xl" /><Skeleton className="mx-auto h-4 w-full max-w-xl" /></div>
      <div className="grid min-w-0 grid-cols-1 items-start gap-6 sm:gap-8 lg:grid-cols-[minmax(0,1.8fr)_minmax(18rem,0.9fr)]">
        <Skeleton className="aspect-[4/3] w-full rounded-3xl sm:aspect-[16/10]" />
        <div className="rounded-3xl border border-border bg-card p-5 sm:p-6"><div className="flex gap-3 border-b border-border pb-5"><Skeleton className="h-6 w-6 rounded-full" /><Skeleton className="h-5 w-48 max-w-full" /></div><div className="mt-6 space-y-6">{Array.from({ length: 3 }, (_, index) => <div key={index} className="space-y-2"><Skeleton className="h-3 w-20" /><Skeleton className="h-4 w-32" /></div>)}</div></div>
      </div>
      <div className="mt-10 max-w-4xl space-y-4 sm:mt-14"><Skeleton className="h-8 w-72 max-w-full" /><Skeleton className="h-4 w-full" /><Skeleton className="h-4 w-11/12" /><Skeleton className="h-4 w-4/5" /></div>
    </main>
  );
}
