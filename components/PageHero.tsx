import Link from "next/link";
import { nav } from "@/lib/site";

/**
 * Compact hero for inner pages. Keeps a single H1 per page and a consistent
 * navy band that reflows cleanly from mobile to desktop.
 */
export default function PageHero({
  eyebrow,
  title,
  intro,
  current,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  current: string;
}) {
  const label = nav.find((n) => n.href === current)?.label ?? eyebrow;

  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <div
        className="absolute inset-0 bg-grid-steel opacity-[0.08]"
        style={{ backgroundSize: "28px 28px" }}
        aria-hidden="true"
      />
      <div className="hazard-band absolute inset-y-0 right-0 hidden w-2 sm:block" aria-hidden="true" />
      <div className="container-x relative py-14 sm:py-20">
        <nav aria-label="Breadcrumb" className="mb-4 text-sm">
          <ol className="flex items-center gap-2 text-steel-400">
            <li>
              <Link href="/" className="transition-colors hover:text-white">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="font-semibold text-safety">{label}</li>
          </ol>
        </nav>
        <span className="eyebrow">
          <span className="h-px w-6 bg-safety" aria-hidden="true" />
          {eyebrow}
        </span>
        <h1 className="mt-3 max-w-3xl text-4xl font-extrabold leading-[1.03] sm:text-5xl lg:text-[3.4rem]">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-steel-300">
          {intro}
        </p>
      </div>
    </section>
  );
}
