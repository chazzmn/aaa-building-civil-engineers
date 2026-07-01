"use client";

import { useState } from "react";
import { testimonials } from "@/lib/site";

/**
 * Simple, accessible testimonial slider. Content is clearly labelled as
 * placeholder in lib/site.ts — swap for real, attributable client quotes.
 */
export default function TestimonialSlider() {
  const [index, setIndex] = useState(0);
  const count = testimonials.length;

  const go = (dir: number) =>
    setIndex((i) => (i + dir + count) % count);

  const current = testimonials[index];

  return (
    <div className="relative overflow-hidden rounded-2xl bg-navy p-8 text-white sm:p-10 lg:p-12">
      <div
        className="absolute inset-0 bg-grid-steel opacity-[0.07]"
        style={{ backgroundSize: "26px 26px" }}
        aria-hidden="true"
      />
      <div className="relative">
        <span
          className="font-display text-6xl leading-none text-safety"
          aria-hidden="true"
        >
          &ldquo;
        </span>

        <blockquote
          aria-live="polite"
          className="mt-2 min-h-[120px] text-lg font-medium leading-relaxed text-steel-100 sm:min-h-[110px] sm:text-xl"
        >
          {current.quote}
        </blockquote>

        <figcaption className="mt-6">
          <p className="font-bold text-white">{current.author}</p>
          <p className="text-sm text-steel-400">{current.role}</p>
        </figcaption>

        <div className="mt-8 flex items-center justify-between">
          <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-steel-300">
            Placeholder reviews
          </span>

          <div className="flex items-center gap-2">
            <div className="mr-2 flex items-center gap-1.5" role="tablist" aria-label="Choose testimonial">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`Testimonial ${i + 1}`}
                  onClick={() => setIndex(i)}
                  className={`h-2 rounded-full transition-all ${
                    i === index ? "w-6 bg-safety" : "w-2 bg-white/30 hover:bg-white/50"
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous testimonial"
              className="grid h-10 w-10 place-items-center rounded-full border border-white/20 text-white transition-colors hover:bg-white/10"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M15 6l-6 6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next testimonial"
              className="grid h-10 w-10 place-items-center rounded-full border border-white/20 text-white transition-colors hover:bg-white/10"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
