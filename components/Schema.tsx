import { site, serviceAreas, services } from "@/lib/site";

/**
 * LocalBusiness / GeneralContractor structured data (JSON-LD).
 *
 * Only verified facts are included. Before going live, add:
 *   - "telephone": "[office phone]"
 *   - "email": "[email]"
 *   - "image" / "logo": real asset URLs
 *   - precise "streetAddress" and "postalCode"
 * so the listing is complete for search engines.
 */
export default function Schema() {
  const data = {
    "@context": "https://schema.org",
    "@type": ["GeneralContractor", "LocalBusiness"],
    name: site.name,
    description:
      "Family-run civil engineering and groundworks contractors in Rochester, Kent. Groundworks, drainage, roadworks and reinforced concrete for main contractors, developers and local authorities.",
    url: site.url,
    foundingDate: site.incorporated,
    founder: { "@type": "Person", name: site.director },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Rochester",
      addressRegion: "Kent",
      addressCountry: "GB",
      // streetAddress + postalCode: [PLACEHOLDER — add before publishing]
    },
    areaServed: serviceAreas
      .filter((a) => a !== "Across Kent")
      .map((a) => ({ "@type": "Place", name: `${a}, Kent` })),
    knowsAbout: [
      "Civil engineering",
      "Groundworks",
      "Drainage",
      "Roadworks",
      "Reinforced concrete",
      "Subcontracting",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Civil engineering services",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.title },
      })),
    },
  };

  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
