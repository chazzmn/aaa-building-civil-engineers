import Link from "next/link";
import ServiceIcon from "./ServiceIcon";
import type { Service } from "@/lib/site";

/**
 * Service card. `detailed` renders the "typical project scope" bullet list
 * (used on the Services page); the compact form is used in the Home overview.
 */
export default function ServiceCard({
  service,
  detailed = false,
}: {
  service: Service;
  detailed?: boolean;
}) {
  return (
    <article
      id={detailed ? service.slug : undefined}
      className="group flex h-full scroll-mt-28 flex-col rounded-xl border border-steel-200 bg-white p-6 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-safety/40 hover:shadow-lift sm:p-7"
    >
      <div className="flex items-center gap-4">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-navy text-safety ring-1 ring-inset ring-white/10 transition-colors group-hover:bg-navy-700">
          <ServiceIcon name={service.slug} className="h-6 w-6" />
        </span>
        <h3 className="text-xl font-bold text-navy">{service.title}</h3>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-steel-600">
        {service.summary}
      </p>

      {detailed ? (
        <div className="mt-5">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-steel-500">
            Typical project scope
          </p>
          <ul className="mt-3 space-y-2">
            {service.scope.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-steel-700">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="mt-0.5 shrink-0 text-safety"
                  aria-hidden="true"
                >
                  <path d="M5 12.5l4 4 10-10" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {item}
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <Link
          href={`/services#${service.slug}`}
          className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-safety"
        >
          What this covers
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="transition-transform group-hover:translate-x-0.5" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>
      )}
    </article>
  );
}
