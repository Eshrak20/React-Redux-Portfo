import { Award, CalendarDays, ExternalLink } from "lucide-react";
import { getEducationDate, getEducationExcerpt, getEducationImage, getEducationSlug, getEducationTitle, getEducationType } from "./educationUtils";
import { Link } from "react-router-dom";

export default function EducationCard({ item, compact = false }) {
  const date = getEducationDate(item);
  const type = getEducationType(item);
  const issuer = item?.issuer || item?.organization || item?.provider;
  const link = item?.url || item?.certificate_url || item?.credential_url;
  const image = getEducationImage(item);
  const slug = getEducationSlug(item);

  return (
    <article className={`group overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition hover:-translate-y-1 hover:shadow-lg ${compact ? "" : ""}`}>
      <Link to={`/courses-certifications/${slug}`} className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary">
      <div className="aspect-[16/10] overflow-hidden bg-muted">
        {image ? <img src={image} alt={`${getEducationTitle(item)} certificate`} loading="lazy" decoding="async" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" onError={(event) => { event.currentTarget.style.display = "none"; }} /> : <div className="grid h-full place-items-center text-muted-foreground"><Award size={48} /></div>}
      </div>
      <div className={`p-5 ${compact ? "p-4" : ""}`}>
      <div className="flex items-start justify-between gap-3">
        <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary"><Award size={22} /></span>
        {type && <span className="rounded-full bg-muted px-3 py-1 text-xs font-semibold capitalize text-muted-foreground">{type}</span>}
      </div>
      <h3 className="mt-4 text-lg font-bold leading-snug">{getEducationTitle(item)}</h3>
      {issuer && <p className="mt-2 text-sm font-medium text-primary">{issuer}</p>}
      {date && <p className="mt-2 flex items-center gap-1.5 text-sm text-muted-foreground"><CalendarDays size={15} />{date}</p>}
      {!compact && getEducationExcerpt(item) && <p className="mt-3 line-clamp-3 text-sm leading-6 text-muted-foreground">{getEducationExcerpt(item)}</p>}
      <p className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">View details <ExternalLink size={14} /></p>
      </div>
      </Link>
      {link && <a className="mx-5 mb-5 inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-primary hover:underline" href={link} target="_blank" rel="noreferrer">Open credential <ExternalLink size={13} /></a>}
    </article>
  );
}
