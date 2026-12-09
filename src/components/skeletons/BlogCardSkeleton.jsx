import { Skeleton } from "@/components/ui/skeleton";

const BlogCardSkeleton = ({ count = 6 }) => (
    <div aria-label="Loading blogs" aria-busy="true" className="min-h-screen bg-background">
        <span className="sr-only">Loading blogs...</span>
        <div className="relative hidden h-[50vh] overflow-hidden bg-muted md:flex md:items-center md:justify-center"><div className="space-y-4 text-center"><Skeleton className="mx-auto h-4 w-36" /><Skeleton className="h-14 w-72" /><Skeleton className="mx-auto h-10 w-52" /></div></div>
        <div className="relative z-30 px-4 py-3 sm:px-6 md:-mt-24 md:py-0"><div className="mx-auto max-w-5xl border border-border bg-card p-5 shadow-lg sm:p-8"><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5"><div className="sm:col-span-2 lg:col-span-2"><Skeleton className="mb-2 h-3 w-24" /><Skeleton className="h-12 w-full rounded-xl" /></div>{Array.from({ length: 3 }, (_, index) => <div key={index}><Skeleton className="mb-2 h-3 w-20" /><Skeleton className="h-12 w-full rounded-xl" /></div>)}</div></div></div>
        <section className="container mx-auto px-4 py-10 sm:px-6 lg:px-8"><div className="flex gap-4 overflow-hidden sm:grid sm:grid-cols-2 xl:grid-cols-3"><div className="hidden" />{Array.from({ length: count }, (_, index) => <article key={index} className="min-w-[86%] overflow-hidden rounded-sm border border-border bg-card sm:min-w-0"><Skeleton className="aspect-[18/10] w-full rounded-none" /><div className="space-y-4 p-5 sm:p-6"><Skeleton className="h-3 w-28" /><Skeleton className="h-6 w-4/5" /><div className="space-y-2"><Skeleton className="h-3 w-full" /><Skeleton className="h-3 w-full" /><Skeleton className="h-3 w-2/3" /></div><div className="flex justify-between border-t border-border pt-3"><Skeleton className="h-4 w-24" /><Skeleton className="h-6 w-20 rounded-full" /></div></div></article>)}</div></section>
    </div>
);

export default BlogCardSkeleton;
