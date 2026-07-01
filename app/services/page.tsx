import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import ServiceCard from "@/components/ServiceCard";
import Reveal from "@/components/Reveal";
import CallbackBand from "@/components/CallbackBand";
import SectionHeading from "@/components/SectionHeading";
import { services } from "@/lib/site";

export const metadata: Metadata = {
  title: "Civil Engineering & Groundworks Services in Kent",
  description:
    "Groundworks, drainage, roadworks, foundations, reinforced concrete, external works and subcontract civils across Rochester and Kent. See typical project scope for each service.",
  alternates: { canonical: "/services" },
};

const process = [
  {
    step: "01",
    title: "Enquiry & site information",
    body: "Send drawings or a description of the works. We ask the right questions early so the price reflects the real job, not guesswork.",
  },
  {
    step: "02",
    title: "Pricing & programme",
    body: "A clear quote with the scope spelled out and a realistic programme — no vague allowances that come back to bite later.",
  },
  {
    step: "03",
    title: "Safe delivery on site",
    body: "Works built to spec with safe systems of work, a tidy site, and coordination with your team and the follow-on trades.",
  },
  {
    step: "04",
    title: "Handover",
    body: "Drainage tested, levels checked, and the works handed over ready for the next stage. Snags dealt with, not dodged.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Civil engineering and groundworks services across Kent"
        intro="The civils packages a firm of our profile takes on — from site strip and drainage to roads, foundations and reinforced concrete. Each list below is a typical project scope, not a claim about a specific job."
        current="/services"
      />

      <section className="container-x py-16 sm:py-20">
        <div className="grid gap-5 lg:grid-cols-2">
          {services.map((service, i) => (
            <Reveal key={service.slug} delay={(i % 2) * 70}>
              <ServiceCard service={service} detailed />
            </Reveal>
          ))}
        </div>

        <div className="mt-10 rounded-xl border border-steel-200 bg-steel-50 p-6 text-sm text-steel-600">
          <strong className="font-semibold text-navy">A note on scope:</strong>{" "}
          the bullet points above describe the type of work each service usually
          involves. They are not a statement that AAA has delivered every item on
          a named project. Ask us about your specific job and we&apos;ll tell you
          straight whether it&apos;s a fit.
        </div>
      </section>

      {/* How we work */}
      <section className="bg-steel-50 py-16 sm:py-20">
        <div className="container-x">
          <SectionHeading
            eyebrow="How we work"
            title="A straightforward way of doing business"
            intro="No layers, no runaround. You deal with people who know the work and will give you a straight answer."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((item, i) => (
              <Reveal key={item.step} delay={(i % 4) * 60}>
                <div className="h-full rounded-xl border border-steel-200 bg-white p-6">
                  <span className="font-display text-3xl font-extrabold text-safety">
                    {item.step}
                  </span>
                  <h3 className="mt-3 text-base font-bold text-navy">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-steel-600">
                    {item.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <p className="mt-8 text-sm text-steel-600">
            Not sure which service you need? Tell us about the works on the{" "}
            <Link href="/contact" className="link-underline">
              contact page
            </Link>{" "}
            or see the{" "}
            <Link href="/sectors" className="link-underline">
              sectors we work with
            </Link>
            .
          </p>
        </div>
      </section>

      <CallbackBand
        heading="Got drawings ready to price?"
        sub="Send them over and we'll come back with scope, programme and a clear number."
      />
    </>
  );
}
