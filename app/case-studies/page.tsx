import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import CaseStudyCard from "@/components/CaseStudyCard";
import Reveal from "@/components/Reveal";
import CallbackBand from "@/components/CallbackBand";
import ProjectGallery from "@/components/ProjectGallery";
import SectionHeading from "@/components/SectionHeading";
import { caseStudies } from "@/lib/site";

export const metadata: Metadata = {
  title: "Case Studies — Recent Civil Engineering & Groundworks Projects",
  description:
    "A template gallery of AAA's civil engineering and groundworks projects in Kent. Placeholder case studies ready to be populated with real project detail and photography.",
  alternates: { canonical: "/case-studies" },
};

export default function CaseStudiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Case Studies"
        title="Recent work"
        intro="The layout below is ready for real projects. Each card is a placeholder — drop in the project detail and photos to turn these into proof of work."
        current="/case-studies"
      />

      {/* Placeholder notice — clearly visible in the UI, not just in code */}
      <div className="container-x pt-10">
        <div className="flex items-start gap-3 rounded-xl border border-safety/30 bg-safety/5 p-4 sm:p-5">
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            className="mt-0.5 shrink-0 text-safety"
            aria-hidden="true"
          >
            <path
              d="M12 9v4m0 4h.01M10.3 3.9l-8 13.9A2 2 0 0 0 4 21h16a2 2 0 0 0 1.7-3.2l-8-13.9a2 2 0 0 0-3.4 0z"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <p className="text-sm text-steel-700">
            <strong className="font-semibold text-navy">
              These are placeholder case studies.
            </strong>{" "}
            Titles, locations, scope and images are awaiting real project details.
            Replace the content in{" "}
            <code className="rounded bg-white px-1.5 py-0.5 text-xs text-navy ring-1 ring-steel-200">
              lib/site.ts
            </code>{" "}
            and swap the placeholders for photography before this page goes live.
          </p>
        </div>
      </div>

      <div className="container-x py-12 sm:py-16">
        <div className="space-y-8 sm:space-y-10">
          {caseStudies.map((study, i) => (
            <Reveal key={study.slug}>
              <CaseStudyCard study={study} index={i} />
            </Reveal>
          ))}
        </div>
      </div>

      <CallbackBand
        heading="Want to see if we're right for your project?"
        sub="Real references and detail are available on request — get in touch and we'll talk it through."
      />

      {/* Gallery scaffold for later imagery */}
      <section className="container-x py-16 sm:py-24">
        <SectionHeading
          eyebrow="Gallery"
          title="Project gallery"
          intro="A masonry-style grid ready for site photography — groundworks, drainage, concrete, roads and finished external works. Every tile is a placeholder for now."
        />
        <div className="mt-10">
          <ProjectGallery />
        </div>
      </section>
    </>
  );
}
