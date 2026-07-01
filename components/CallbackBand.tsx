import Link from "next/link";
import { site } from "@/lib/site";

/**
 * Repeatable conversion band. Dropped in after Services and Case Studies to
 * keep a callback/quote action in front of the visitor.
 */
export default function CallbackBand({
  heading = "Working up a price? Let's talk it through.",
  sub = "Send over the drawings or a quick description of the works and we'll come back to you with a straight answer.",
}: {
  heading?: string;
  sub?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <div className="hazard-band absolute inset-x-0 top-0 h-1.5" aria-hidden="true" />
      <div
        className="absolute inset-0 bg-grid-steel opacity-[0.08]"
        style={{ backgroundSize: "26px 26px" }}
        aria-hidden="true"
      />
      <div className="container-x relative py-14 sm:py-16">
        <div className="flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-extrabold leading-tight text-white sm:text-3xl">
              {heading}
            </h2>
            <p className="mt-3 text-steel-300">{sub}</p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:flex-row lg:w-auto">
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
        </div>
        <p className="mt-6 text-sm text-steel-400">
          Prefer to call? <span className="font-semibold text-white">{site.contact.phone}</span>
        </p>
      </div>
    </section>
  );
}
