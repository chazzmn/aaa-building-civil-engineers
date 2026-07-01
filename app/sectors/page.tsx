import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import PlaceholderImage from "@/components/PlaceholderImage";
import CallbackBand from "@/components/CallbackBand";
import { sectors } from "@/lib/site";

export const metadata: Metadata = {
  title: "Sectors We Work With — Contractors, Developers & Local Authorities",
  description:
    "AAA supports main contractors, developers, local authorities, commercial and private clients across Kent with safe, reliable civil engineering and groundworks delivery.",
  alternates: { canonical: "/sectors" },
};

const placeholderImages: Record<string, string> = {
  "main-contractors": "[PLACEHOLDER: civils package on a main contractor's site]",
  developers: "[PLACEHOLDER: housing / development groundworks]",
  "local-authorities": "[PLACEHOLDER: highways / public realm works]",
  "commercial-industrial": "[PLACEHOLDER: industrial slab / yard / hard-standing]",
  "private-clients": "[PLACEHOLDER: domestic groundworks / driveway]",
};

export default function SectorsPage() {
  return (
    <>
      <PageHero
        eyebrow="Sectors"
        title="Who we work with across Kent"
        intro="AAA works as a civils subcontractor and direct contractor for a range of clients. Whoever you are, the promise is the same: safe, reliable, practical delivery of the part everything else is built on."
        current="/sectors"
      />

      <div className="container-x py-16 sm:py-20">
        <div className="space-y-16 sm:space-y-24">
          {sectors.map((sector, i) => {
            const flip = i % 2 === 1;
            return (
              <section
                key={sector.slug}
                id={sector.slug}
                className="scroll-mt-28"
                aria-labelledby={`${sector.slug}-title`}
              >
                <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
                  <div
                    className={`lg:col-span-7 ${flip ? "lg:order-2" : "lg:order-1"}`}
                  >
                    <Reveal>
                      <span className="eyebrow">
                        <span className="h-px w-6 bg-safety" aria-hidden="true" />
                        {String(i + 1).padStart(2, "0")} — {sector.title}
                      </span>
                      <h2
                        id={`${sector.slug}-title`}
                        className="mt-3 text-2xl font-extrabold text-navy sm:text-3xl"
                      >
                        {sector.lead}
                      </h2>
                      <p className="mt-4 leading-relaxed text-steel-600">
                        {sector.body}
                      </p>
                      <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                        {sector.points.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2.5 text-sm text-steel-700"
                          >
                            <svg
                              width="18"
                              height="18"
                              viewBox="0 0 24 24"
                              fill="none"
                              className="mt-0.5 shrink-0 text-safety"
                              aria-hidden="true"
                            >
                              <path
                                d="M5 12.5l4 4 10-10"
                                stroke="currentColor"
                                strokeWidth="2.2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                            {point}
                          </li>
                        ))}
                      </ul>
                    </Reveal>
                  </div>

                  <div
                    className={`lg:col-span-5 ${flip ? "lg:order-1" : "lg:order-2"}`}
                  >
                    <Reveal>
                      <PlaceholderImage
                        label={placeholderImages[sector.slug]}
                        ratio="4 / 3"
                        tone={flip ? "steel" : "navy"}
                      />
                    </Reveal>
                  </div>
                </div>
              </section>
            );
          })}
        </div>

        <p className="mt-16 max-w-2xl text-sm text-steel-600">
          Any references to frameworks, approved lists or adoptable works are
          marked as placeholders and will only be published once confirmed. See
          the{" "}
          <Link href="/services" className="link-underline">
            services we provide
          </Link>{" "}
          or{" "}
          <Link href="/contact" className="link-underline">
            get in touch
          </Link>{" "}
          about your project.
        </p>
      </div>

      <CallbackBand
        heading="Need a civils subcontractor you can rely on?"
        sub="Tell us about the works and your programme — we'll be straight with you about whether we're the right fit."
      />
    </>
  );
}
