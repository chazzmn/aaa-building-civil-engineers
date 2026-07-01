import Link from "next/link";
import Hero from "@/components/Hero";
import TrustStrip from "@/components/TrustStrip";
import SectionHeading from "@/components/SectionHeading";
import ServiceCard from "@/components/ServiceCard";
import Reveal from "@/components/Reveal";
import CallbackBand from "@/components/CallbackBand";
import TestimonialSlider from "@/components/TestimonialSlider";
import EnquiryForm from "@/components/EnquiryForm";
import PlaceholderImage from "@/components/PlaceholderImage";
import CapabilityButton from "@/components/CapabilityButton";
import Schema from "@/components/Schema";
import { services, whyChooseUs, serviceAreas, site } from "@/lib/site";

const featured = [
  {
    label: "[PLACEHOLDER: groundworks / site strip photo]",
    title: "[PLACEHOLDER: project name]",
    meta: "Groundworks · [PLACEHOLDER location]",
  },
  {
    label: "[PLACEHOLDER: drainage / roads photo]",
    title: "[PLACEHOLDER: project name]",
    meta: "Drainage & roads · [PLACEHOLDER location]",
  },
  {
    label: "[PLACEHOLDER: concrete / slab photo]",
    title: "[PLACEHOLDER: project name]",
    meta: "Reinforced concrete · [PLACEHOLDER location]",
  },
];

export default function HomePage() {
  return (
    <>
      <Schema />
      <Hero />

      {/* Trust strip — sits cleanly below the hero (relative z-10 keeps it above
          the hero's positioned background layers, so nothing clips the badges) */}
      <section className="container-x relative z-10 pt-10 sm:pt-14">
        <div className="rounded-2xl bg-white p-2 shadow-card ring-1 ring-steel-200">
          <TrustStrip />
        </div>
      </section>

      {/* Positioning intro */}
      <section className="container-x py-16 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Who we are"
              title="A Kent civils firm that turns up, works safe, and builds it once."
              intro="Groundworks and civil engineering are unforgiving — get the setting out, the drainage falls or the sub-base wrong and it costs everyone downstream. AAA has spent more than 25 years getting those fundamentals right on sites across Kent, and we bring that same discipline to every package we take on."
            />
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/services" className="btn-dark">
                Our services
              </Link>
              <Link href="/about" className="btn-outline">
                About AAA
              </Link>
              <CapabilityButton />
            </div>
          </div>
          <div className="lg:col-span-5">
            <Reveal>
              <PlaceholderImage
                label="[PLACEHOLDER: team / plant on a Kent site — landscape shot]"
                ratio="5 / 4"
                tone="navy"
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Services overview */}
      <section className="bg-steel-50 py-16 sm:py-24">
        <div className="container-x">
          <SectionHeading
            eyebrow="What we do"
            title="Civil engineering and groundworks, end to end"
            intro="From the first dig to the finished surface, we cover the civils packages that most local schemes need. Everything below reflects the type of works a firm of our profile takes on."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, i) => (
              <Reveal key={service.slug} delay={(i % 3) * 70}>
                <ServiceCard service={service} />
              </Reveal>
            ))}
          </div>
          <div className="mt-10">
            <Link href="/services" className="btn-primary">
              See all services &amp; scope
            </Link>
          </div>
        </div>
      </section>

      <CallbackBand />

      {/* Why choose us */}
      <section className="container-x py-16 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading
              eyebrow="Why choose us"
              title="The reasons contractors call us back"
              intro="No slogans — just the things that actually matter when you're trusting someone with the part of the job that everything else sits on."
            />
          </div>
          <div className="lg:col-span-8">
            <div className="grid gap-5 sm:grid-cols-2">
              {whyChooseUs.map((item, i) => (
                <Reveal key={item.title} delay={(i % 2) * 80}>
                  <div className="h-full rounded-xl border border-steel-200 bg-white p-6">
                    <span className="grid h-10 w-10 place-items-center rounded-md bg-safety/10 font-display text-lg font-extrabold text-safety">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-4 text-lg font-bold text-navy">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-steel-600">
                      {item.body}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured projects preview */}
      <section className="bg-navy py-16 text-white sm:py-24">
        <div className="container-x">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Recent work"
              title="A look at the kind of work we do"
              tone="light"
              intro="These are placeholder slots. Real project photos and details will sit here — see the case studies for the full template."
            />
            <Link
              href="/case-studies"
              className="btn-secondary shrink-0"
            >
              View case studies
            </Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((item, i) => (
              <Reveal key={i} delay={(i % 3) * 70}>
                <div className="group overflow-hidden rounded-xl bg-navy-800 ring-1 ring-inset ring-white/10">
                  <PlaceholderImage label={item.label} ratio="4 / 3" tone="steel" />
                  <div className="p-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-safety">
                      {item.meta}
                    </p>
                    <h3 className="mt-1.5 text-lg font-bold text-white">
                      {item.title}
                    </h3>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="container-x py-16 sm:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading
              eyebrow="Reviews"
              title="What clients say"
              intro="Placeholder quotes for now — real, attributable reviews will replace these before the site goes live."
            />
          </div>
          <div className="lg:col-span-8">
            <Reveal>
              <TestimonialSlider />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Contact CTA band with quick enquiry form */}
      <section className="bg-steel-50 py-16 sm:py-24">
        <div className="container-x">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow="Get a price"
                title="Tell us about the works and we'll come back with a straight answer"
                intro="Send a quick outline of the job and where it is. If it's easier to talk it through, ask for a callback and we'll ring you."
              />
              <div className="mt-8">
                <TrustStrip />
              </div>
              <div className="mt-8 rounded-xl border border-steel-200 bg-white p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-steel-500">
                  Working across
                </p>
                <p className="mt-2 text-sm text-steel-700">
                  {serviceAreas.filter((a) => a !== "Across Kent").join(" · ")} and
                  the wider Kent area.
                </p>
                <p className="mt-4 text-sm text-steel-700">
                  Prefer to call?{" "}
                  <span className="font-semibold text-navy">
                    {site.contact.phone}
                  </span>
                </p>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-steel-200 bg-white p-6 shadow-card sm:p-8">
                <h2 className="text-xl font-bold text-navy">Request a quote</h2>
                <p className="mt-1 text-sm text-steel-600">
                  No obligation — just an honest price and timeline.
                </p>
                <div className="mt-6">
                  <EnquiryForm variant="quote" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
