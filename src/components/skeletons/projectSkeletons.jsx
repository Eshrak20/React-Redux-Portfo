import React from "react";
import { Skeleton } from "@/components/ui/skeleton";

const ProjectSkeletons = () => {
  return (
    <div aria-label="Loading projects" aria-busy="true" className="min-h-screen bg-background">
      {/* ================= Banner Skeleton ================= */}
      <div className="relative hidden h-[50vh] w-full overflow-hidden bg-muted md:block">
        <Skeleton className="absolute inset-0 rounded-none bg-slate-900" />
        <div className="absolute inset-0 bg-linear-to-b from-black/40 via-black/60 to-black/90" />

        <div className="relative z-10 flex h-full flex-col items-center justify-center space-y-6">
          <Skeleton className="h-4 w-40 bg-slate-600" />
          <Skeleton className="h-14 w-[280px] md:w-[520px] bg-slate-500" />
          <Skeleton className="h-14 w-[220px] md:w-[420px] bg-slate-500" />
        </div>
      </div>

      {/* ================= Filter Section Skeleton ================= */}
      <div className="relative z-30 px-4 py-3 sm:px-6 md:-mt-24 md:py-0">
        <div className="mx-auto max-w-5xl border border-border bg-card p-5 shadow-lg sm:p-8">
          <div className="grid grid-cols-1 items-end gap-5 md:grid-cols-2 lg:grid-cols-6">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="flex flex-col gap-2">
                <Skeleton className="h-3 w-24" />
                <Skeleton className="h-12 w-full rounded-xl" />
              </div>
            ))}

            {/* Reset Button */}
            <Skeleton className="h-12 w-full rounded-xl" />
          </div>
        </div>
      </div>

      {/* ================= Project Cards Skeleton ================= */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {Array.from({ length: 6 }, (_, i) => (
            <div
              key={i}
              className="overflow-hidden border border-border bg-card"
            >
              {/* Image Skeleton */}
              <Skeleton className="aspect-[18/10] w-full rounded-none" />

              {/* Content Skeleton */}
              <div className="space-y-4 p-4 sm:p-5">
                <Skeleton className="h-6 w-4/5" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />

                <div className="pt-4 flex justify-between">
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-4 w-5" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default ProjectSkeletons;
