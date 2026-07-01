"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/**
 * Persistent bottom action bar on mobile only. Gives every visitor a one-tap
 * route to a quote or a callback from anywhere on the site.
 */
export default function StickyMobileCTA() {
  const pathname = usePathname();

  // Avoid covering the contact form itself.
  if (pathname.startsWith("/contact")) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-steel-200 bg-white/95 backdrop-blur lg:hidden">
      <div className="grid grid-cols-2 gap-2 px-3 py-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))]">
        <Link href="/contact" className="btn-primary w-full">
          Request a Quote
        </Link>
        <Link href="/contact#callback" className="btn-dark w-full">
          Request a Callback
        </Link>
      </div>
    </div>
  );
}
