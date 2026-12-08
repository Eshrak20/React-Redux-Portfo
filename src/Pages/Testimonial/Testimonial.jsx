import CommonBanner from "@/components/commonBanner/commonBanner";
import Pagination from "@/components/Pagination/Pagination";
import { Button } from "@/components/ui/button";
import { useGetTestimonialQuery } from "@/redux/api/testimonialApi";
import { useEffect, useState } from "react";
import TestimonialSection from "../Home/HomeTestimonial/TestimonialSection";
import TestimonialForm from "./TestimonialForm/TestimonialForm";

const sortOptions = {
  newest: "Newest",
  oldest: "Oldest",
  highest_rated: "Highest rated",
  lowest_rated: "Lowest rated",
};
const fieldClass = "rounded-md border border-border bg-background px-3 py-2 text-sm";

export default function Testimonial() {
  const [sort, setSort] = useState("newest");
  const [star, setStar] = useState("");
  const [page, setPage] = useState(1);
  const { currentData, isFetching, isError, refetch } = useGetTestimonialQuery({
    sort,
    star: star || undefined,
    page,
    per_page: 9,
  });
  const testimonials = currentData?.data ?? [];

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);

  return (
    <div>
      <CommonBanner subtitle="Client feedback" title="Testimonials" />
      <div className="mx-auto w-full max-w-7xl space-y-12 px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <section aria-labelledby="published-testimonials-title">
          <div className="flex flex-col gap-5 border-b border-border pb-5 sm:flex-row sm:items-end sm:justify-between">
            <h2 id="published-testimonials-title" className="text-2xl font-semibold">Published testimonials</h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <label className="grid gap-1.5 text-sm font-medium">
                Sort by
                <select
                  value={sort}
                  onChange={(event) => { setSort(event.target.value); setPage(1); }}
                  className={fieldClass}
                >
                  {Object.entries(sortOptions).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
                </select>
              </label>
              <label className="grid gap-1.5 text-sm font-medium">
                Rating
                <select
                  value={star}
                  onChange={(event) => { setStar(event.target.value); setPage(1); }}
                  className={fieldClass}
                >
                  <option value="">All ratings</option>
                  {[5, 4, 3, 2, 1].map((rating) => (
                    <option key={rating} value={rating}>{rating} {rating === 1 ? "star" : "stars"}</option>
                  ))}
                </select>
              </label>
            </div>
          </div>
          {isFetching && <p role="status" className="mt-5 text-sm text-muted-foreground">Loading testimonials…</p>}
          {isError && (
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <p role="alert">Testimonials could not be loaded.</p>
              <Button type="button" variant="outline" onClick={refetch}>Try again</Button>
            </div>
          )}
          {!isFetching && !isError && testimonials.length === 0 && (
            <p role="status" className="mt-5 text-muted-foreground">No published testimonials match this rating.</p>
          )}
          {testimonials.length > 0 && <TestimonialSection key={`${sort}-${star}-${page}`} testimonial={testimonials} />}
          <Pagination pagination={currentData?.meta} setPage={setPage} isFetching={isFetching} label="testimonials" />
        </section>
        <TestimonialForm />
      </div>
    </div>
  );
}
