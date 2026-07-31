interface SectionHeadingProps {
  number: string;
  title: string;
  description?: string;
}

export function SectionHeading({ number, title, description }: SectionHeadingProps) {
  return (
    <div className="max-w-xl">
      <p className="text-sm uppercase tracking-[0.3em] text-muted">0{number}</p>
      <h2 className="mt-4 text-3xl font-semibold text-text sm:text-4xl">{title}</h2>
      {description ? <p className="mt-4 text-base leading-7 text-muted">{description}</p> : null}
    </div>
  );
}
