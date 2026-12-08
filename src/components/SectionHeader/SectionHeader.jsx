const SectionHeader = ({
  eyebrow,
  title,
  highlight,
  description,
  action,
  titleId,
}) => (
  <div className="mb-9 flex flex-col gap-5 border-b border-border pb-7 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
    <div className="max-w-2xl">
      {eyebrow && (
        <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-[0.2em] text-primary">
          {eyebrow}
        </span>
      )}

      <h2 id={titleId} className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        {title}
        {highlight && <span className="text-primary"> {highlight}</span>}
      </h2>

      {description && (
        <p className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground sm:text-base">
          {description}
        </p>
      )}
    </div>

    {action}
  </div>
);

export default SectionHeader;
