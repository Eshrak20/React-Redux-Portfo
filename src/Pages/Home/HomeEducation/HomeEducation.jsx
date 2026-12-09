import { ArrowRight, Award } from "lucide-react";
import { Link } from "react-router-dom";
import { useGetCoursesAndCertificationsQuery } from "@/redux/api/educationApi";
import EducationCard from "../../Education/EducationCard";
import EducationSkeleton from "@/components/skeletons/EducationSkeleton";
import { getEducationRecords, getEducationType } from "../../Education/educationUtils";

export default function HomeEducation() {
  const { data, isLoading } = useGetCoursesAndCertificationsQuery();
  const certifications = getEducationRecords(data).filter((item) => getEducationType(item) === "certification").slice(0, 3);

  if (!isLoading && certifications.length === 0) return null;

  return <section className="bg-muted/40 py-14" aria-labelledby="home-certifications-title">
    <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div><p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-primary"><Award size={17} /> Credentials</p><h2 id="home-certifications-title" className="mt-2 text-3xl font-bold">Certifications & courses</h2></div>
        <Link to="/certifications" className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:underline">View all certifications <ArrowRight size={17} /></Link>
      </div>
      {isLoading ? <EducationSkeleton compact /> : <div className="mt-8 grid gap-5 md:grid-cols-3">{certifications.map((item, index) => <EducationCard key={item.id ?? index} item={item} compact />)}</div>}
    </div>
  </section>;
}
