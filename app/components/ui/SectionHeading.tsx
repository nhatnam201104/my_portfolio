interface SectionHeadingProps {
  /** Two-digit index rendered as a mono accent, e.g. "01". */
  index: string;
  id: string;
  children: string;
}

/** Numbered section heading with a trailing rule line. */
export function SectionHeading({ index, id, children }: SectionHeadingProps) {
  return (
    <h2
      id={id}
      className="mb-10 flex items-center gap-4 font-display text-section-title text-heading"
    >
      <span aria-hidden="true" className="font-mono text-base font-normal text-accent">
        {index}.
      </span>
      <span className="font-semibold">{children}</span>
      <span aria-hidden="true" className="h-px max-w-64 flex-1 bg-edge" />
    </h2>
  );
}
