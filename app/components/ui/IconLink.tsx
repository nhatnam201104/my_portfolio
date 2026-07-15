import type { LucideIcon } from "lucide-react";

interface IconLinkProps {
  href: string;
  label: string;
  icon: LucideIcon;
}

/** External icon link with safe attributes and an accessible name. */
export function IconLink({ href, label, icon: Icon }: IconLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      aria-label={label}
      className="group inline-flex h-11 w-11 items-center justify-center rounded-md text-body transition-colors duration-300 hover:text-accent focus-visible:text-accent"
    >
      <Icon
        aria-hidden="true"
        className="h-5 w-5 transition-transform duration-300 ease-out-expo group-hover:-translate-y-0.5"
      />
    </a>
  );
}
