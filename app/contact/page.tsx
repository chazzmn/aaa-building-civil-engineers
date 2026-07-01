import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import EnquiryForm from "@/components/EnquiryForm";
import TrustStrip from "@/components/TrustStrip";
import PlaceholderImage from "@/components/PlaceholderImage";
import Reveal from "@/components/Reveal";
import { site, serviceAreas } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact — Request a Quote or Callback | Rochester, Kent",
  description:
    "Contact AAA Building and Civil Engineers for civil engineering and groundworks in Rochester and across Kent. Request a quote or a callback and we'll respond quickly.",
  alternates: { canonical: "/contact" },
};

const details = [
  {
    label: "Phone",
    value: site.contact.phone,
    hint: "Best for urgent enquiries",
  },
  {
    label: "Email",
    value: site.contact.email,
    hint: "Send drawings or a brief",
  },
  {
    label: "Based in",
    value: site.contact.addressLine,
    hint: "Working across Kent",
  },
  {
    label: "Hours",
    value: site.contact.hours,
    hint: "[PLACEHOLDER — confirm]",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Request a quote or a callback"
        intro="Tell us about the works and where they are. Send drawings if you have them — the more detail, the sharper the price. Prefer to talk? Ask for a callback and we'll ring you."
        current="/contact"
      />

      <section className="container-x py-16 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Details */}
          <div className="lg:col-span-5">
            <h2 className="text-2xl font-extrabold text-navy">Get in touch</h2>
            <p className="mt-3 leading-relaxed text-steel-600">
              We aim to respond to enquiries quickly — usually the same working
              day. If you catch us on site, leave a message or drop an email and
              we&apos;ll come straight back to you.
            </p>
            <p className="mt-2 text-sm text-steel-500">
              [PLACEHOLDER: confirm your actual response-time promise before
              publishing, e.g. &quot;same working day&quot; or &quot;within 24
              hours&quot;.]
            </p>

            <dl className="mt-8 grid gap-4 sm:grid-cols-2">
              {details.map((d) => (
                <div
                  key={d.label}
                  className="rounded-xl border border-steel-200 bg-white p-5"
                >
                  <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-steel-500">
                    {d.label}
                  </dt>
                  <dd className="mt-1.5 break-words font-semibold text-navy">
                    {d.value}
                  </dd>
                  <dd className="mt-0.5 text-xs text-steel-500">{d.hint}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-8">
              <TrustStrip />
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-7">
            <div
              id="callback"
              className="scroll-mt-28 rounded-2xl border border-steel-200 bg-white p-6 shadow-card sm:p-8"
            >
              <h2 className="text-2xl font-extrabold text-navy">
                Send an enquiry
              </h2>
              <p className="mt-2 text-sm text-steel-600">
                Fields marked with <span className="text-safety">*</span> are
                required. Tick the box if you&apos;d rather have a callback than an
                email.
              </p>
              <div className="mt-6">
                <EnquiryForm variant="full" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service area + map */}
      <section className="bg-steel-50 py-16 sm:py-20">
        <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <span className="eyebrow">
              <span className="h-px w-6 bg-safety" aria-hidden="true" />
              Service area
            </span>
            <h2 className="mt-3 text-3xl font-extrabold text-navy sm:text-4xl">
              Rochester, Medway &amp; across Kent
            </h2>
            <p className="mt-4 leading-relaxed text-steel-600">
              Based in Cliffe Woods, Rochester, we work throughout Medway and the
              wider county. If your site is in Kent, it&apos;s worth an ask.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {serviceAreas.map((area) => (
                <li
                  key={area}
                  className="rounded-full border border-steel-200 bg-white px-3.5 py-1.5 text-sm font-medium text-steel-700"
                >
                  {area}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7">
            <Reveal>
              <div className="relative">
                <PlaceholderImage
                  label="[PLACEHOLDER: embedded map — add a Google Maps iframe or static map centred on Cliffe Woods, Rochester, Kent]"
                  ratio="16 / 10"
                  tone="navy"
                />
                {/*
                  To make this a real map, replace the PlaceholderImage above with:
                  <iframe
                    title="AAA Building and Civil Engineers location"
                    src="https://www.google.com/maps/embed?pb=[PLACEHOLDER]"
                    className="h-full w-full rounded-xl border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                */}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
