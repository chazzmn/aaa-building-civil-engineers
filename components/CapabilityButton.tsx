/**
 * Downloadable capability statement button.
 *
 * PLACEHOLDER: no PDF is bundled yet. When ready, drop the file into
 * /public (e.g. /public/aaa-capability-statement.pdf) and set the href below.
 * Until then this is a disabled, clearly-labelled placeholder so it can't 404.
 */
export default function CapabilityButton({
  variant = "outline",
}: {
  variant?: "outline" | "light";
}) {
  const href = ""; // [PLACEHOLDER: /aaa-capability-statement.pdf]
  const ready = href.length > 0;

  const base =
    variant === "light"
      ? "border-white/25 bg-white/5 text-white hover:bg-white/10"
      : "border-navy/20 bg-white text-navy hover:bg-steel-50";

  const inner = (
    <>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 3v11m0 0l-4-4m4 4l4-4M5 19h14"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      Capability statement
      {!ready ? (
        <span className="ml-1 rounded bg-safety/15 px-1.5 py-0.5 text-[0.6rem] font-bold uppercase tracking-wide text-safety">
          Coming soon
        </span>
      ) : null}
    </>
  );

  if (!ready) {
    return (
      <button
        type="button"
        disabled
        title="Capability statement PDF placeholder — add the file before publishing."
        className={`btn cursor-not-allowed border ${base} opacity-70`}
      >
        {inner}
      </button>
    );
  }

  return (
    <a href={href} download className={`btn border ${base}`}>
      {inner}
    </a>
  );
}
