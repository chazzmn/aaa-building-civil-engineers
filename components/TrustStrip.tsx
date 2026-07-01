import { trustBadges } from "@/lib/site";

/**
 * Horizontal trust strip. `variant` controls whether it sits on a light or
 * dark surface so it can be reused near any enquiry point.
 */
export default function TrustStrip({
  variant = "light",
}: {
  variant?: "light" | "dark";
}) {
  const isDark = variant === "dark";

  return (
    <ul
      className={`grid grid-cols-2 gap-px overflow-hidden rounded-xl lg:grid-cols-4 ${
        isDark ? "bg-white/10" : "bg-steel-200"
      }`}
    >
      {trustBadges.map((badge) => (
        <li
          key={badge.label}
          className={`flex items-start gap-3 p-4 sm:p-5 ${
            isDark ? "bg-navy-800" : "bg-white"
          }`}
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            className="mt-0.5 shrink-0 text-safety"
            aria-hidden="true"
          >
            <path
              d="M12 2l2.4 1.7 2.9-.2 1 2.8 2.4 1.6-.6 2.9.9 2.8-2.2 1.9-.9 2.8-2.9.3L12 22l-2.9-1.7-2.9-.3-.9-2.8-2.2-1.9.9-2.8-.6-2.9 2.4-1.6 1-2.8 2.9.2z"
              fill="currentColor"
              opacity="0.16"
            />
            <path
              d="M8.5 12.2l2.3 2.3 4.7-4.7"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <div className="leading-tight">
            <p
              className={`text-sm font-bold ${
                isDark ? "text-white" : "text-navy"
              }`}
            >
              {badge.label}
            </p>
            <p
              className={`mt-0.5 text-xs ${
                isDark ? "text-steel-400" : "text-steel-500"
              }`}
            >
              {badge.sub}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}
