import educationBg from "@/assets/BannerImages/About.jpeg";
import CommonBanner from "@/components/commonBanner/commonBanner";
import RichContent from "@/components/RichContent/RichContent";
import { useGetCoursesAndCertificationsQuery } from "@/redux/api/educationApi";
import { ArrowLeft, Award, CalendarDays, ShieldCheck } from "lucide-react";
import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import EducationCard from "./EducationCard";
import { getEducationDate, getEducationImage, getEducationRecords, getEducationSlug, getEducationTitle, getEducationType } from "./educationUtils";

export default function EducationDetail() {
  const { slug } = useParams();
  const { data, isLoading, isError } = useGetCoursesAndCertificationsQuery();
  const records = getEducationRecords(data);
  const item = records.find((record) => getEducationSlug(record) === String(slug));
  const related = records.filter((record) => getEducationSlug(record) !== String(slug) && getEducationType(record) === getEducationType(item)).slice(0, 4);
  const image = getEducationImage(item);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [slug]);

  if (isLoading) return <p className="px-4 py-24 text-center text-muted-foreground">Loading achievement…</p>;
  if (isError || !item) return <p className="px-4 py-24 text-center text-muted-foreground">This course or certification could not be found.</p>;

  return <>
    <div className="hidden md:block"><CommonBanner backgroundImage={educationBg} subtitle="Verified achievement" title="Certificate Details" highlight="Eshràk G" /></div>
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Link to="/courses" className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"><ArrowLeft size={16} /> Back to courses & certifications</Link>
      <header className="mb-8 text-center"><span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-primary"><Award size={15} /> Verified achievement</span><h1 className="mt-4 text-3xl font-bold sm:text-5xl">{getEducationTitle(item)}</h1><p className="mx-auto mt-3 max-w-2xl text-muted-foreground">Officially recognising successful course completion and professional growth.</p></header>
      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.45fr)_minmax(18rem,0.75fr)]">
        <div className="overflow-hidden rounded-3xl border border-border bg-card p-3 shadow-sm sm:p-6">{image ? <img src={image} alt={`${getEducationTitle(item)} certificate`} className="h-auto max-h-[760px] w-full rounded-2xl object-contain" /> : <div className="grid min-h-[360px] place-items-center rounded-2xl bg-muted text-muted-foreground"><Award size={72} /></div>}</div>
        <aside className="rounded-3xl border border-border bg-card p-6 shadow-sm"><div className="flex items-center gap-3 border-b border-border pb-5"><ShieldCheck className="text-emerald-500" /><h2 className="font-bold">Certificate information</h2></div><dl className="mt-6 space-y-5 text-sm"><div><dt className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Recipient</dt><dd className="mt-1 font-semibold">{item.recipient || item.student_name || "Eshrak"}</dd></div><div><dt className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Issued by</dt><dd className="mt-1 font-semibold">{item.issuer || item.organization || item.provider || "—"}</dd></div>{getEducationDate(item) && <div><dt className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Date</dt><dd className="mt-1 flex items-center gap-2 font-semibold"><CalendarDays size={15} className="text-primary" />{getEducationDate(item)}</dd></div>}{(item.certificate_id || item.credential_id) && <div><dt className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Certificate ID</dt><dd className="mt-1 break-all font-mono text-xs">{item.certificate_id || item.credential_id}</dd></div>}</dl></aside>
      </div>
      {(item.description || item.long_description || item.content) && <section className="mx-auto mt-12 max-w-4xl" aria-labelledby="education-description"><h2 id="education-description" className="mb-4 text-2xl font-bold">About this {getEducationType(item) === "course" ? "course" : "certification"}</h2><RichContent content={item.long_description || item.content || item.description} /> </section>}
      {related.length > 0 && <section className="mt-14" aria-labelledby="related-education"><h2 id="related-education" className="text-2xl font-bold">More {getEducationType(item) === "course" ? "courses" : "certifications"}</h2><div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{related.map((record) => <EducationCard key={getEducationSlug(record)} item={record} compact />)}</div></section>}
    </main>
  </>;
}
