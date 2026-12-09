import { Skeleton } from "@/components/ui/skeleton";

const ProjectDetailSkeleton = () => (
  <main aria-label="Loading project details" aria-busy="true" className="mx-auto w-full max-w-7xl px-4 pb-12 pt-5 sm:px-6 sm:pt-10 lg:px-8 lg:pt-28">
    <span className="sr-only">Loading project details...</span>
    <section className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
      <Skeleton className="aspect-[16/10] w-full rounded-none sm:aspect-[2/1]" />
      <div className="grid gap-8 p-5 sm:p-8 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-12 lg:p-10">
        <div className="space-y-5">
          <div className="flex gap-2"><Skeleton className="h-7 w-20" /><Skeleton className="h-7 w-28" /></div>
          <Skeleton className="h-12 w-4/5 max-w-2xl sm:h-14" />
          <Skeleton className="h-5 w-full max-w-3xl" /><Skeleton className="h-5 w-5/6 max-w-2xl" />
          <div className="flex gap-3"><Skeleton className="h-11 w-40" /><Skeleton className="h-11 w-36" /></div>
        </div>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-1">{Array.from({ length: 4 }, (_, index) => <div key={index} className="rounded-sm border border-border bg-background p-4"><Skeleton className="h-4 w-20" /><Skeleton className="mt-3 h-5 w-28" /></div>)}</div>
      </div>
    </section>
    <div className="mt-8 grid gap-6 lg:grid-cols-[3.5rem_minmax(0,1fr)_16rem]">
      <div className="hidden lg:block"><Skeleton className="h-48 w-14" /></div>
      <article className="rounded-xl border border-border bg-card p-5 sm:p-8"><Skeleton className="h-8 w-56" /><div className="mt-6 space-y-4"><Skeleton className="h-4 w-full" /><Skeleton className="h-4 w-full" /><Skeleton className="h-4 w-11/12" /><Skeleton className="h-4 w-4/5" /></div><Skeleton className="mt-10 h-8 w-44" /><div className="mt-5 grid gap-3 sm:grid-cols-2">{Array.from({ length: 4 }, (_, index) => <div key={index} className="rounded-sm border border-border p-4"><Skeleton className="h-5 w-24" /><Skeleton className="mt-4 h-6 w-full" /></div>)}</div></article>
      <aside className="rounded-xl border border-border bg-card p-5"><Skeleton className="h-6 w-32" /><Skeleton className="mt-6 h-20 w-full" /><Skeleton className="mt-5 h-10 w-full" /></aside>
    </div>
    <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">{Array.from({ length: 6 }, (_, index) => <Skeleton key={index} className="aspect-[4/3] w-full rounded-lg" />)}</div>
  </main>
);

export default ProjectDetailSkeleton;
