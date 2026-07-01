import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import PlaceholderImage from "@/components/PlaceholderImage";
import SectionHeading from "@/components/SectionHeading";
import CallbackBand from "@/components/CallbackBand";
import CapabilityButton from "@/components/CapabilityButton";
import { site, milestones, whyChooseUs } from "@/lib/site";

export const metadata: Metadata = {
  title: "About AAA — Family-Run Civil Engineers in Rochester, Kent",
  description:
    "AAA Building and Civil Engineers is a family-run Rochester business, incorporated in 2016 and led by director Ryan Thorpe, with more than 25 years' experience in Kent groundworks and civils.",
  alternates: { canonical: "/about" },
};

const team = [
  {
    name: site.director,
    role: "Director",
    note: "Leads the business and its work on the ground. [PLACEHOLDER: short bio — background, hands-on experience.]",
    real: true,
  },
  {
    name: "[PLACEHOLDER: name]",
    role: "[PLACEHOLDER: site manager / foreman]",
    note: "[PLACEHOLDER: short line about their role and experience.]",
    real: false,
  },
  {
    name: "[PLACEHOLDER: name]",
    role: "[PLACEHOLDER: groundworker / operative]",
    note: "[PLACEHOLDER: short line about their role and experience.]",
    real: false,
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="A family-run Kent civils firm you can rely on"
        intro="AAA Building and Civil Engineers is a family-run business based in Rochester, Kent. We take pride in quality work, done safely — and in being straightforward to deal with."
        current="/about"
      />

      {/* Overview */}
      <section className="container-x py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Our story"
              title="Experience you can build on"
            />
            <div className="mt-6 space-y-4 leading-relaxed text-steel-600">
              <p>
                AAA Building and Civil Engineers was incorporated in{" "}
                {site.incorporated} and is registered in Cliffe Woods, Rochester,
                Kent. Behind the company sits more than 25 years of hands-on
                experience in groundworks and civil engineering across the county.
              </p>
              <p>
                As a family-run business, our name matters to us. That shows up in
                the way we work: safely, tidily, and to a standard we&apos;re happy
                to be judged on. We take on subcontract civils packages and direct
                works alike, supporting main contractors, developers, local
                authorities and commercial clients.
              </p>
              <p>
                We keep things practical and honest. If a job isn&apos;t right for
                us, we&apos;ll say so. If it is, you&apos;ll get experienced people
                who understand that the groundworks set the pace for everything
                that follows.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/services" className="btn-dark">
                What we do
              </Link>
              <CapabilityButton />
            </div>
          </div>

          <div className="lg:col-span-5">
            <Reveal>
              <PlaceholderImage
                label="[PLACEHOLDER: team photo or signature project — landscape]"
                ratio="4 / 5"
                tone="navy"
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-steel-50 py-16 sm:py-20">
        <div className="container-x">
          <SectionHeading
            eyebrow="What we stand for"
            title="Quality work, done safely"
            intro="Four things we hold to on every job, whoever the client is."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {whyChooseUs.map((item, i) => (
              <Reveal key={item.title} delay={(i % 4) * 60}>
                <div className="h-full rounded-xl border border-steel-200 bg-white p-6">
                  <h3 className="text-base font-bold text-navy">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-steel-600">
                    {item.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="container-x py-16 sm:py-20">
        <SectionHeading
          eyebrow="The team"
          title="The people behind the work"
          intro="AAA is led by its director, Ryan Thorpe. The team slots below are placeholders, ready for real names, roles and photos."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((member, i) => (
            <Reveal key={i} delay={(i % 3) * 60}>
              <div className="h-full overflow-hidden rounded-xl border border-steel-200 bg-white">
                <PlaceholderImage
                  label={
                    member.real
                      ? "[PLACEHOLDER: photo of Ryan Thorpe]"
                      : "[PLACEHOLDER: team member photo]"
                  }
                  ratio="1 / 1"
                  tone="steel"
                />
                <div className="p-5">
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg font-bold text-navy">{member.name}</h3>
                    {member.real ? (
                      <span className="rounded bg-safety/10 px-1.5 py-0.5 text-[0.6rem] font-bold uppercase tracking-wide text-safety">
                        Verified
                      </span>
                    ) : null}
                  </div>
                  <p className="text-sm font-semibold text-safety">{member.role}</p>
                  <p className="mt-2 text-sm leading-relaxed text-steel-600">
                    {member.note}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Trust + Timeline */}
      <section className="bg-navy py-16 text-white sm:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <span className="eyebrow">
              <span className="h-px w-6 bg-safety" aria-hidden="true" />
              Verified &amp; trusted
            </span>
            <h2 className="mt-3 text-3xl font-extrabold text-white sm:text-4xl">
              Kent Trading Standards Checked
            </h2>
            <p className="mt-4 leading-relaxed text-steel-300">
              AAA is listed as a Kent Trading Standards Checked verified business,
              a listing held since {site.standardsCheckedSince}. It&apos;s an
              independent signal that we operate the way we say we do.
            </p>
            <div className="mt-6 inline-flex items-center gap-3 rounded-xl border border-white/15 bg-white/5 p-4">
              <span className="grid h-12 w-12 place-items-center rounded-lg bg-safety text-white">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M12 3l7 3v5c0 4.4-3 8-7 10-4-2-7-5.6-7-10V6l7-3z"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M9 12l2 2 4-4"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <div>
                <p className="text-sm font-bold text-white">
                  Trading Standards Checked
                </p>
                <p className="text-xs text-steel-400">
                  Verified since {site.standardsCheckedSince}
                </p>
              </div>
            </div>
            <p className="mt-6 text-sm text-steel-400">
              [PLACEHOLDER: accreditation logos — e.g. CHAS, Constructionline,
              CSCS, insurances. Add only what can be verified.]
            </p>
          </div>

          <div className="lg:col-span-7">
            <span className="eyebrow">
              <span className="h-px w-6 bg-safety" aria-hidden="true" />
              Timeline
            </span>
            <h2 className="mt-3 text-3xl font-extrabold text-white sm:text-4xl">
              How we got here
            </h2>
            <ol className="mt-8 space-y-6">
              {milestones.map((m, i) => (
                <Reveal key={i} as="li" delay={(i % 4) * 60}>
                  <div className="relative flex gap-5 pl-1">
                    <div className="flex flex-col items-center">
                      <span className="grid h-11 w-16 shrink-0 place-items-center rounded-md bg-white/10 font-display text-sm font-extrabold text-safety">
                        {m.year}
                      </span>
                      {i < milestones.length - 1 ? (
                        <span className="mt-1 w-px flex-1 bg-white/15" aria-hidden="true" />
                      ) : null}
                    </div>
                    <div className="pb-2">
                      <h3 className="text-lg font-bold text-white">{m.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-steel-300">
                        {m.body}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <CallbackBand />
    </>
  );
}
