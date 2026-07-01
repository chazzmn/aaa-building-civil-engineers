/**
 * Lightweight inline icon set for services. Stroke icons keep the page fast
 * (no icon library dependency) and inherit currentColor.
 */
const paths: Record<string, React.ReactNode> = {
  groundworks: (
    <>
      <path d="M3 17h18" />
      <path d="M6 17l3-6 3 3 3-7 3 10" />
      <path d="M3 20h18" />
    </>
  ),
  drainage: (
    <>
      <path d="M4 6h16" />
      <path d="M8 6v9a4 4 0 0 0 8 0" />
      <path d="M12 15v5" />
      <path d="M10 20h4" />
    </>
  ),
  roadworks: (
    <>
      <path d="M4 20l3-14h10l3 14" />
      <path d="M12 7v2M12 12v2M12 17v1" />
    </>
  ),
  foundations: (
    <>
      <path d="M4 9h16v11H4z" />
      <path d="M4 9l3-4h10l3 4" />
      <path d="M9 20v-5h6v5" />
    </>
  ),
  "external-works": (
    <>
      <path d="M4 20h16" />
      <path d="M4 20V9l8-5 8 5v11" />
      <path d="M9 20v-6h6v6" />
    </>
  ),
  subcontracting: (
    <>
      <path d="M12 3l8 4-8 4-8-4 8-4z" />
      <path d="M4 12l8 4 8-4" />
      <path d="M4 17l8 4 8-4" />
    </>
  ),
};

export default function ServiceIcon({
  name,
  className = "",
}: {
  name: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {paths[name] ?? paths.groundworks}
    </svg>
  );
}
