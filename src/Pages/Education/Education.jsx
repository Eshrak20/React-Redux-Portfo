import educationBg from "@/assets/BannerImages/About.jpeg";
import CommonBanner from "@/components/commonBanner/commonBanner";
import { Button } from "@/components/ui/button";
import { useGetCoursesAndCertificationsQuery } from "@/redux/api/educationApi";
import { useEffect, useState } from "react";
import { useDebouncedValue } from "@/hooks/useDebouncedValue";
import EducationCard from "./EducationCard";
import EducationSkeleton from "@/components/skeletons/EducationSkeleton";
import { getEducationRecords, getEducationType } from "./educationUtils";

export default function Education() {
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebouncedValue(search.trim());
  const { data, isLoading, isFetching, isError, refetch } = useGetCoursesAndCertificationsQuery({
    search: debouncedSearch,
  });
  const records = getEducationRecords(data);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const visibleRecords = filter === "all" ? records : records.filter((item) => getEducationType(item).includes(filter));

  return (
    <>
      <div className="hidden md:block"><CommonBanner backgroundImage={educationBg} subtitle="Learning & growth" title="Courses & Certifications" highlight="Eshràk G" /></div>
      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div><p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">My learning journey</p><h1 className="mt-2 text-3xl font-bold sm:text-4xl">Courses & Certifications</h1><p className="mt-3 max-w-2xl text-muted-foreground">Explore my completed courses and professional credentials.</p></div>
          <div className="flex flex-wrap gap-2"><Button variant={filter === "all" ? "default" : "outline"} onClick={() => setFilter("all")}>All</Button><Button variant={filter === "course" ? "default" : "outline"} onClick={() => setFilter("course")}>Courses</Button><Button variant={filter === "certification" ? "default" : "outline"} onClick={() => setFilter("certification")}>Certifications</Button></div>
        </div>
        <label className="mt-6 grid max-w-xl gap-1.5 text-sm font-medium">
          Search courses and certifications
          <input value={search} onChange={(event) => setSearch(event.target.value)} type="search" placeholder="e.g. Laravel" className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm" />
        </label>
        {isLoading && <EducationSkeleton />}
        {!isLoading && isFetching && <p role="status" className="py-5 text-sm text-muted-foreground">Searching courses and certifications…</p>}
        {isError && <div className="flex items-center gap-3 py-12"><p>Unable to load courses and certifications.</p><Button variant="outline" onClick={refetch}>Try again</Button></div>}
        {!isLoading && !isError && visibleRecords.length === 0 && <p className="py-12 text-muted-foreground">No matching records available yet.</p>}
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{visibleRecords.map((item, index) => <EducationCard key={item.id ?? index} item={item} />)}</div>
      </main>
    </>
  );
}
