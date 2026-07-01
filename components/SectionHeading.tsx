import Reveal from "./Reveal";

/**
 * Consistent section header. `as` controls the heading level so pages keep a
 * single H1 and a sensible hierarchy underneath.
 */
export default function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  as = "h2",
  tone = "dark",
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  align?: "left" | "center";
  as?: "h1" | "h2";
  tone?: "dark" | "light";
}) {
  const Tag = as;
  const alignment = align === "center" ? "text-center mx-auto" : "text-left";
  const titleColor = tone === "light" ? "text-white" : "text-navy";
  const introColor = tone === "light" ? "text-steel-300" : "text-steel-600";

  return (
    <Reveal className={`max-w-2xl ${alignment}`}>
      {eyebrow ? (
        <span
          className={`eyebrow ${align === "center" ? "justify-center" : ""}`}
        >
          <span className="h-px w-6 bg-safety" aria-hidden="true" />
          {eyebrow}
        </span>
      ) : null}
      <Tag
        className={`mt-3 text-3xl font-extrabold leading-[1.05] sm:text-4xl lg:text-[2.75rem] ${titleColor}`}
      >
        {title}
      </Tag>
      {intro ? (
        <p className={`mt-4 text-base leading-relaxed sm:text-lg ${introColor}`}>
          {intro}
        </p>
      ) : null}
    </Reveal>
  );
}
