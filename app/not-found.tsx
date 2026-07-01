import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <span className="eyebrow justify-center">
        <span className="h-px w-6 bg-safety" aria-hidden="true" />
        Page not found
      </span>
      <h1 className="mt-4 font-display text-6xl font-extrabold text-navy sm:text-7xl">
        404
      </h1>
      <p className="mt-4 max-w-md text-steel-600">
        That page isn&apos;t here. It may have moved, or the link was mistyped.
        Let&apos;s get you back on solid ground.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link href="/" className="btn-primary">
          Back to home
        </Link>
        <Link href="/contact" className="btn-outline">
          Contact us
        </Link>
      </div>
    </section>
  );
}
