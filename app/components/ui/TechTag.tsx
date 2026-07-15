interface TechTagProps {
  children: string;
}

/** Small mono chip used for technology lists. */
export function TechTag({ children }: TechTagProps) {
  return (
    <li className="rounded-full border border-edge bg-surface-soft px-3 py-1 font-mono text-xs text-body">
      {children}
    </li>
  );
}
