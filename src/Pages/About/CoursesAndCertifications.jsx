import { useState } from "react";
import { useGetCoursesAndCertificationsQuery } from "@/redux/api/educationApi";
import { Button } from "@/components/ui/button";
import { useDebouncedValue } from "@/hooks/useDebouncedValue";
import EducationSkeleton from "@/components/skeletons/EducationSkeleton";

const fieldClass = "w-full rounded-md border border-border bg-background px-3 py-2 text-sm";

export default function CoursesAndCertifications() {
  const [filters, setFilters] = useState({ search: "" });
  const debouncedSearch = useDebouncedValue(filters.search?.trim() ?? "");
  const { currentData, isFetching, isError, refetch } =
    useGetCoursesAndCertificationsQuery({ ...filters, search: debouncedSearch });
  const records = currentData?.data ?? currentData;
  const courses = Array.isArray(records) ? records : [];
  const [dateError, setDateError] = useState("");

  function applyFilters(event) {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.currentTarget));
    if (values.date_from && values.date_to && values.date_to < values.date_from) {
      setDateError("Choose an end date on or after the start date.");
      return;
    }
    setDateError("");
    values.search = values.search.trim();
    setFilters(Object.fromEntries(Object.entries(values).filter(([, value]) => value)));
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6" aria-labelledby="education-title">
      <h2 id="education-title" className="text-2xl font-semibold sm:text-3xl">Courses and certifications</h2>
      <form
        onSubmit={applyFilters}
        onReset={() => {
          setDateError("");
          setFilters({});
        }}
        className="mt-5 grid items-end gap-4 rounded-xl border border-border p-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        <label className="grid gap-1.5 text-sm font-medium">
          Search
          <input
            name="search"
            type="search"
            value={filters.search ?? ""}
            onChange={(event) => setFilters((previous) => ({ ...previous, search: event.target.value }))}
            placeholder="e.g. Laravel"
            className={fieldClass}
          />
        </label>
        <label className="grid gap-1.5 text-sm font-medium">
          Type
          <select name="type" className={fieldClass}>
            <option value="">All types</option>
            <option value="course">Course</option>
            <option value="certification">Certification</option>
          </select>
        </label>
        <label className="grid gap-1.5 text-sm font-medium">
          From
          <input name="date_from" type="date" className={fieldClass} />
        </label>
        <label className="grid gap-1.5 text-sm font-medium">
          To
          <input name="date_to" type="date" className={fieldClass} />
        </label>
        <div className="flex gap-2 sm:col-span-2 lg:col-span-4">
          <Button type="submit">Apply filters</Button>
          <Button type="reset" variant="outline">Clear filters</Button>
        </div>
      </form>

      {dateError && <p role="alert" className="mt-3 text-sm text-destructive">{dateError}</p>}
      {isFetching && courses.length === 0 && <EducationSkeleton />}
      {isError && (
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <p role="alert">Courses and certifications could not be loaded.</p>
          <Button type="button" variant="outline" onClick={refetch}>Try again</Button>
        </div>
      )}
      {!isFetching && !isError && courses.length === 0 && (
        <p role="status" className="mt-5 text-muted-foreground">No courses or certifications match your filters.</p>
      )}

      <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {courses.map((item) => (
          <li key={item.id} className="rounded-xl border border-border bg-card p-5 text-card-foreground">
            {item.type && <p className="text-sm font-medium capitalize text-primary">{item.type}</p>}
            <h3 className="mt-1 text-lg font-semibold">{item.title ?? item.name}</h3>
            {(item.issuer || item.organization) && (
              <p className="mt-1 text-sm text-muted-foreground">{item.issuer || item.organization}</p>
            )}
            {(item.date || item.issue_date) && (
              <p className="mt-1 text-sm text-muted-foreground">{item.date || item.issue_date}</p>
            )}
            {item.description && <p className="mt-3 whitespace-pre-wrap break-words text-sm">{item.description}</p>}
          </li>
        ))}
      </ul>
    </section>
  );
}
