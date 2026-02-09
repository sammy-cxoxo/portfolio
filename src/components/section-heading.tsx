interface SectionHeadingProps {
  label: string;
  title: string;
}

export function SectionHeading({ label, title }: SectionHeadingProps) {
  return (
    <div className="mb-14 md:mb-20">
      <p className="text-accent/70 font-mono text-xs tracking-[0.2em] uppercase mb-3">
        {label}
      </p>
      <h2 className="text-3xl md:text-4xl font-semibold text-foreground tracking-tight">
        {title}
      </h2>
    </div>
  );
}
