import { Skeleton } from "@/components/ui/skeleton";

export default function EducationSkeleton({ compact = false }) {
  const count = compact ? 3 : 6;

  return (
    <section aria-label="Loading courses and certifications" aria-busy="true" className={compact ? "mt-8 grid gap-5 md:grid-cols-3" : "mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"}>
      <span className="sr-only">Loading courses and certifications...</span>
      {Array.from({ length: count }, (_, index) => (
        <article key={index} className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
          <Skeleton className="aspect-[16/10] w-full rounded-none" />
          <div className="space-y-4 p-5">
            <div className="flex items-center justify-between"><Skeleton className="h-11 w-11 rounded-xl" /><Skeleton className="h-6 w-24 rounded-full" /></div>
            <Skeleton className="h-6 w-4/5" /><Skeleton className="h-4 w-2/5" /><Skeleton className="h-4 w-1/3" />
            {!compact && <><Skeleton className="h-4 w-full" /><Skeleton className="h-4 w-5/6" /></>}
          </div>
        </article>
      ))}
    </section>
  );
}
