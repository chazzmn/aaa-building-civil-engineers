/**
 * Clearly-labelled image placeholder.
 *
 * This deliberately does NOT ship a stock photo. It renders a blueprint-style
 * panel that tells whoever populates the site exactly what to drop in.
 *
 * Replace usage with next/image once real photography is supplied:
 *   <Image src="/photos/groundworks-01.jpg" alt="..." fill className="object-cover" />
 */
export default function PlaceholderImage({
  label,
  ratio = "4 / 3",
  tone = "navy",
  className = "",
}: {
  label: string;
  ratio?: string;
  tone?: "navy" | "steel";
  className?: string;
}) {
  const base =
    tone === "navy"
      ? "bg-navy-900 text-steel-300"
      : "bg-steel-100 text-steel-600";

  return (
    <div
      role="img"
      aria-label={`Image placeholder: ${label}`}
      style={{ aspectRatio: ratio }}
      className={`relative overflow-hidden rounded-xl ring-1 ring-inset ring-white/10 ${base} ${className}`}
    >
      {/* Blueprint grid */}
      <div
        className="absolute inset-0 bg-grid-steel opacity-40"
        style={{ backgroundSize: "22px 22px" }}
        aria-hidden="true"
      />
      {/* Corner ticks */}
      <span className="absolute left-3 top-3 h-4 w-4 border-l-2 border-t-2 border-safety/70" aria-hidden="true" />
      <span className="absolute bottom-3 right-3 h-4 w-4 border-b-2 border-r-2 border-safety/70" aria-hidden="true" />

      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-6 text-center">
        <svg width="30" height="30" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M4 16l4.5-5 3.5 4 3-3.5L20 16M4 6h16v12H4z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-safety">
          Photo placeholder
        </span>
        <span className="max-w-[16rem] text-xs leading-snug opacity-80">
          {label}
        </span>
      </div>
    </div>
  );
}
