import PlaceholderImage from "./PlaceholderImage";
import type { CaseStudy } from "@/lib/site";

/**
 * Case study template card. Built to be populated later: drop real copy into
 * lib/site.ts and swap the PlaceholderImage for a next/image gallery.
 * Alternating layout keeps a long list from feeling like a stack of identical
 * boxes while staying single-column on mobile.
 */
export default function CaseStudyCard({
  study,
  index,
}: {
  study: CaseStudy;
  index: number;
}) {
  const flip = index % 2 === 1;

  return (
    <article className="overflow-hidden rounded-2xl border border-steel-200 bg-white shadow-card">
      <div className="grid lg:grid-cols-2">
        {/* Gallery placeholder */}
        <div
          className={`bg-navy-900 p-4 sm:p-6 ${flip ? "lg:order-2" : "lg:order-1"}`}
        >
          <PlaceholderImage
            label={`[PLACEHOLDER: project gallery — ${study.title}]`}
            ratio="4 / 3"
            tone="navy"
          />
          <div className="mt-4 grid grid-cols-3 gap-3">
            {[0, 1, 2].map((n) => (
              <PlaceholderImage
                key={n}
                label="[thumb]"
                ratio="1 / 1"
                tone="steel"
              />
            ))}
          </div>
        </div>

        {/* Detail */}
        <div className={`p-6 sm:p-8 lg:p-10 ${flip ? "lg:order-1" : "lg:order-2"}`}>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-safety/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] text-safety">
              Placeholder case study
            </span>
            <span className="text-xs font-semibold uppercase tracking-[0.12em] text-steel-400">
              {study.location}
            </span>
          </div>

          <h3 className="mt-4 text-2xl font-bold text-navy">{study.title}</h3>

          <dl className="mt-6 space-y-5">
            <div>
              <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-steel-500">
                Scope
              </dt>
              <dd className="mt-1 text-sm text-steel-700">{study.scope}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-steel-500">
                Challenge
              </dt>
              <dd className="mt-1 text-sm text-steel-700">{study.challenge}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-steel-500">
                Solution
              </dt>
              <dd className="mt-1 text-sm text-steel-700">{study.solution}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-safety">
                Outcome
              </dt>
              <dd className="mt-1 text-sm font-medium text-navy">{study.outcome}</dd>
            </div>
          </dl>
        </div>
      </div>
    </article>
  );
}
