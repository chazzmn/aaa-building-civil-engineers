import Link from "next/link";

/**
 * Text-based logo mark. Swap for a real logo asset when available:
 * [PLACEHOLDER: logo artwork] — drop an SVG/PNG into /public and replace the mark below.
 */
export default function Logo({ dark = false }: { dark?: boolean }) {
  const primary = dark ? "text-white" : "text-navy";
  const sub = dark ? "text-steel-300" : "text-steel-500";

  return (
    <Link
      href="/"
      className="group inline-flex items-center gap-3"
      aria-label="AAA Building and Civil Engineers — home"
    >
      <span
        aria-hidden="true"
        className="grid h-11 w-11 shrink-0 place-items-center rounded-md bg-navy font-display text-lg font-extrabold leading-none text-white ring-1 ring-inset ring-white/10"
      >
        <span className="relative -tracking-[0.06em] text-safety">AAA</span>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[1.05rem] font-bold uppercase tracking-tight ${primary}`}
        >
          AAA Building &amp; Civil
        </span>
        <span
          className={`text-[0.68rem] font-semibold uppercase tracking-[0.22em] ${sub}`}
        >
          Engineers · Rochester, Kent
        </span>
      </span>
    </Link>
  );
}
