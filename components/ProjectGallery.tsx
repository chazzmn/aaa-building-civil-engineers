import PlaceholderImage from "./PlaceholderImage";
import Reveal from "./Reveal";

/**
 * Project / before-and-after gallery scaffold. Swap each PlaceholderImage for a
 * next/image once real photography is supplied. Designed to stay tidy from a
 * single mobile column up to a three-column desktop grid.
 */
const items = [
  { label: "[PLACEHOLDER: groundworks / dig — wide site shot]", ratio: "4 / 5" },
  { label: "[PLACEHOLDER: drainage run / chambers]", ratio: "4 / 3" },
  { label: "[PLACEHOLDER: reinforced concrete pour or slab]", ratio: "4 / 3" },
  { label: "[PLACEHOLDER: estate road / kerbing]", ratio: "4 / 3" },
  { label: "[PLACEHOLDER: plant on site / team]", ratio: "4 / 5" },
  { label: "[PLACEHOLDER: finished external works]", ratio: "4 / 3" },
];

export default function ProjectGallery() {
  return (
    <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
      {items.map((item, i) => (
        <Reveal
          key={i}
          delay={(i % 3) * 80}
          className="mb-4 break-inside-avoid"
        >
          <PlaceholderImage
            label={item.label}
            ratio={item.ratio}
            tone={i % 2 === 0 ? "navy" : "steel"}
          />
        </Reveal>
      ))}
    </div>
  );
}
