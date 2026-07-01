import Link from "next/link";
import PlaceholderImage from "./PlaceholderImage";
import { site } from "@/lib/site";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      {/* Background texture — subtle, never a fixed image that could crop */}
      <div
        className="absolute inset-0 bg-grid-steel opacity-[0.08]"
        style={{ backgroundSize: "30px 30px" }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-40 -top-40 h-[420px] w-[420px] rounded-full bg-safety/15 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-x relative py-14 sm:py-20 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Copy */}
          <div className="lg:col-span-7">
            <span className="eyebrow">
              <span className="h-px w-6 bg-safety" aria-hidden="true" />
              Civil engineering &amp; groundworks · Rochester, Kent
            </span>

            <h1 className="mt-4 text-[2.5rem] font-extrabold leading-[1.02] sm:text-5xl lg:text-[3.6rem]">
              Civil engineering and groundworks in Kent,{" "}
              <span className="text-safety">built on experience, quality, and safe delivery.</span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-steel-300">
              AAA is a family-run Rochester business with more than 25 years&apos;
              experience on Kent civils and groundworks sites. We take on
              subcontract and direct works for contractors, developers and local
              authorities — and we pride ourselves on quality work, done safely.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/contact" className="btn-primary w-full sm:w-auto">
                Request a Quote
              </Link>
              <Link
                href="/contact#callback"
                className="btn-secondary w-full sm:w-auto"
              >
                Request a Callback
              </Link>
            </div>

            <p className="mt-8 flex items-center gap-3 text-sm text-steel-400">
              <span className="h-px w-8 bg-white/20" aria-hidden="true" />
              Kent Trading Standards Checked · Family-run · Est. {site.incorporated}
            </p>
          </div>

          {/* Visual */}
          <div className="lg:col-span-5">
            <div className="relative">
              <PlaceholderImage
                label="[PLACEHOLDER: hero project photo — groundworks / civils site, plant working, team on site]"
                ratio="4 / 5"
                tone="steel"
                className="shadow-lift"
              />
              {/* Floating experience stat — sits inside the image so it never
                  overflows the hero or collides with the trust strip below */}
              <div className="absolute bottom-4 left-4 hidden rounded-xl bg-white p-4 text-navy shadow-lift sm:block">
                <p className="font-display text-4xl font-extrabold leading-none text-navy">
                  25<span className="text-safety">+</span>
                </p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-[0.12em] text-steel-500">
                  Years on Kent sites
                </p>
              </div>
              <div className="absolute right-4 top-4 hidden rotate-3 rounded-lg bg-safety px-3 py-2 text-xs font-bold uppercase tracking-wide text-white shadow-lift md:block">
                Est. {site.incorporated}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Hazard tape divider */}
      <div className="hazard-band h-1.5 w-full" aria-hidden="true" />
    </section>
  );
}
