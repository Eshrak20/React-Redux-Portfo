import CommonBanner from "@/components/commonBanner/commonBanner";
import Pagination from "@/components/Pagination/Pagination";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useDebouncedValue } from "@/hooks/useDebouncedValue";
import { useGetTestimonialQuery } from "@/redux/api/testimonialApi";
import { useEffect, useState } from "react";
import TestimonialSection from "../Home/HomeTestimonial/TestimonialSection";
import FilterSection from "../Projects/FilterSection/FilterSection";
import TestimonialForm from "./TestimonialForm/TestimonialForm";

export default function Testimonial() {
  const [filters, setFilters] = useState({
    search: "",
    star: "",
    sort: "newest",
  });
  const [page, setPage] = useState(1);
  const debouncedSearch = useDebouncedValue(filters.search.trim());
  const { currentData, isFetching, isError, refetch } = useGetTestimonialQuery({
    sort: filters.sort,
    star: filters.star || undefined,
    search: debouncedSearch || undefined,
    page,
    per_page: 9,
  });
  const testimonials = currentData?.data ?? [];

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);

  return (
    <div>
      <div className="hidden md:flex">
        <CommonBanner subtitle="Client feedback" title="Testimonials" />
      </div>

      <div className="md:mx-14 xl:mx-64">
        <FilterSection
          type="testimonial"
          filters={filters}
          setFilters={(nextFilters) => {
            setFilters(nextFilters);
            setPage(1);
          }}
        />
      </div>

      <div className="mx-auto w-full max-w-7xl space-y-12 px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <section aria-labelledby="published-testimonials-title">
          <div className="flex flex-col gap-5 border-b border-border pb-5 sm:flex-row sm:items-end sm:justify-between">
            <h2 id="published-testimonials-title" className="text-2xl font-semibold">Published testimonials</h2>
          </div>
          {isFetching && testimonials.length === 0 && <div role="status" aria-label="Loading testimonials" className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{Array.from({ length: 6 }, (_, index) => <div key={index} className="rounded-3xl border border-border bg-card p-6"><div className="flex items-center gap-4"><Skeleton className="h-14 w-14 rounded-full" /><div className="space-y-2"><Skeleton className="h-4 w-28" /><Skeleton className="h-3 w-20" /></div></div><Skeleton className="mt-6 h-20 w-full" /><Skeleton className="mt-6 h-4 w-32" /></div>)}</div>}
          {isError && (
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <p role="alert">Testimonials could not be loaded.</p>
              <Button type="button" variant="outline" onClick={refetch}>Try again</Button>
            </div>
          )}
          {!isFetching && !isError && testimonials.length === 0 && (
            <p role="status" className="mt-5 text-muted-foreground">No published testimonials match this rating.</p>
          )}
          {testimonials.length > 0 && <TestimonialSection key={`${filters.sort}-${filters.star}-${page}`} testimonial={testimonials} />}
          <Pagination pagination={currentData?.meta} setPage={setPage} isFetching={isFetching} label="testimonials" />
        </section>
        <TestimonialForm title="Leave a testimonial" />
      </div>
    </div>
  );
}
