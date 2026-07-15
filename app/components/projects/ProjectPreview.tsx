import { withBase } from "~/utils/base";

interface ProjectPreviewProps {
  variant: "lms" | "map";
  label: string;
  /** Real screenshot path under /public; falls back to the drawn skeleton. */
  image?: string;
}

/**
 * Project preview rendered as a stylized browser mockup.
 * Shows a real screenshot when `image` is provided, otherwise a
 * designed placeholder skeleton.
 */
export function ProjectPreview({ variant, label, image }: ProjectPreviewProps) {
  return (
    <figure className="overflow-hidden rounded-lg border border-edge bg-surface-soft shadow-card">
      {/* Browser chrome */}
      <div className="flex items-center gap-1.5 border-b border-edge bg-surface-raised px-4 py-2.5">
        <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-muted/40" />
        <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-muted/40" />
        <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-muted/40" />
        <span className="ml-3 hidden rounded bg-surface px-3 py-0.5 font-mono text-[10px] text-muted sm:block">
          {variant === "lms" ? "english-center.local" : "food-stall.local"}
        </span>
      </div>

      {image ? (
        <img
          src={withBase(image)}
          alt={label}
          width={1600}
          height={1000}
          loading="lazy"
          className="aspect-[16/10] w-full object-cover object-top"
        />
      ) : (
        <div aria-hidden="true" className="relative aspect-[16/10] p-5">
          {variant === "lms" ? <LmsSkeleton /> : <MapSkeleton />}
        </div>
      )}

      <figcaption className="sr-only">{label}</figcaption>
    </figure>
  );
}

function LmsSkeleton() {
  return (
    <div className="flex h-full gap-4">
      {/* Sidebar */}
      <div className="hidden w-1/5 flex-col gap-2 rounded-md bg-surface-raised/70 p-3 sm:flex">
        <div className="h-2 w-3/4 rounded bg-accent/50" />
        <div className="mt-2 h-1.5 w-full rounded bg-muted/30" />
        <div className="h-1.5 w-5/6 rounded bg-muted/30" />
        <div className="h-1.5 w-4/6 rounded bg-muted/30" />
        <div className="h-1.5 w-5/6 rounded bg-muted/30" />
      </div>
      {/* Main panel */}
      <div className="flex flex-1 flex-col gap-3">
        <div className="h-3 w-1/3 rounded bg-heading/40" />
        <div className="grid flex-1 grid-cols-3 gap-3">
          <div className="rounded-md bg-surface-raised/70 p-3">
            <div className="h-1.5 w-2/3 rounded bg-muted/40" />
            <div className="mt-2 h-4 w-1/2 rounded bg-accent/40" />
          </div>
          <div className="rounded-md bg-surface-raised/70 p-3">
            <div className="h-1.5 w-2/3 rounded bg-muted/40" />
            <div className="mt-2 h-4 w-1/2 rounded bg-accent/40" />
          </div>
          <div className="rounded-md bg-surface-raised/70 p-3">
            <div className="h-1.5 w-2/3 rounded bg-muted/40" />
            <div className="mt-2 h-4 w-1/2 rounded bg-accent/40" />
          </div>
        </div>
        {/* Chart bars */}
        <div className="flex h-2/5 items-end gap-2 rounded-md bg-surface-raised/70 p-3">
          {[35, 55, 45, 70, 60, 85, 50, 75].map((height, i) => (
            <div
              key={i}
              style={{ height: `${height}%` }}
              className={`flex-1 rounded-t ${i % 3 === 0 ? "bg-accent/50" : "bg-muted/30"}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function MapSkeleton() {
  return (
    <div className="relative h-full overflow-hidden rounded-md bg-surface-raised/70">
      {/* Map grid lines */}
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(rgb(255 255 255 / 0.05) 1px, transparent 1px), linear-gradient(90deg, rgb(255 255 255 / 0.05) 1px, transparent 1px)",
          backgroundSize: "2rem 2rem",
        }}
      />
      {/* Route line */}
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 100 60"
        preserveAspectRatio="none"
      >
        <path
          d="M 12 48 Q 30 20 48 32 T 86 14"
          fill="none"
          stroke="rgb(var(--c-accent) / 0.45)"
          strokeWidth="1.2"
          strokeDasharray="3 2"
        />
      </svg>
      {/* POI pins */}
      {[
        { left: "10%", top: "74%" },
        { left: "46%", top: "48%" },
        { left: "66%", top: "34%" },
        { left: "84%", top: "18%" },
      ].map((pos, i) => (
        <span
          key={i}
          style={pos}
          className={`absolute flex h-4 w-4 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full ${
            i === 1 ? "bg-accent/80" : "bg-accent/40"
          }`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-surface" />
        </span>
      ))}
      {/* Audio panel */}
      <div className="absolute bottom-3 left-3 right-3 flex items-center gap-3 rounded-md bg-surface/90 p-3">
        <span className="h-6 w-6 shrink-0 rounded-full bg-accent/60" />
        <div className="flex flex-1 flex-col gap-1.5">
          <span className="h-1.5 w-1/3 rounded bg-heading/40" />
          <span className="h-1 w-full rounded bg-muted/30">
            <span className="block h-1 w-2/5 rounded bg-accent/60" />
          </span>
        </div>
      </div>
    </div>
  );
}
