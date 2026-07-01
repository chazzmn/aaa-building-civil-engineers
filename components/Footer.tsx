import Link from "next/link";
import Logo from "./Logo";
import { nav, services, site } from "@/lib/site";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-24 bg-navy-900 text-steel-300">
      <div className="hazard-band h-1.5 w-full" aria-hidden="true" />
      <div className="container-x py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Logo dark />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-steel-400">
              Family-run civil engineering and groundworks contractors based in
              Rochester, Kent. Quality work, done safely.
            </p>
            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-safety">
              Kent Trading Standards Checked
            </p>
          </div>

          <div>
            <h2 className="text-sm font-bold uppercase tracking-[0.14em] text-white">
              Pages
            </h2>
            <ul className="mt-4 space-y-2 text-sm">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-steel-300 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-bold uppercase tracking-[0.14em] text-white">
              Services
            </h2>
            <ul className="mt-4 space-y-2 text-sm">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services#${s.slug}`}
                    className="text-steel-300 transition-colors hover:text-white"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-bold uppercase tracking-[0.14em] text-white">
              Contact
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <span className="block text-steel-500">Phone</span>
                <span className="text-steel-200">{site.contact.phone}</span>
              </li>
              <li>
                <span className="block text-steel-500">Email</span>
                <span className="break-words text-steel-200">
                  {site.contact.email}
                </span>
              </li>
              <li>
                <span className="block text-steel-500">Based in</span>
                <span className="text-steel-200">{site.contact.addressLine}</span>
              </li>
            </ul>
            <Link href="/contact" className="btn-primary mt-5 w-full sm:w-auto">
              Request a Quote
            </Link>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-steel-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} {site.name}. Incorporated {site.incorporated}.
            Registered in Cliffe Woods, Rochester, Kent.
          </p>
          <p className="text-steel-500">
            Demo website — replace all [PLACEHOLDER] items before going live.
          </p>
        </div>
      </div>
    </footer>
  );
}
