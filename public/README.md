# /public — static assets

Drop real assets here and reference them with a root-relative path
(e.g. `/photos/groundworks-01.jpg`, `/aaa-logo.svg`).

Suggested structure once real assets arrive:

```
public/
├── aaa-logo.svg                     # replaces the text logo in components/Logo.tsx
├── og-image.jpg                     # 1200×630 social share image (see app/layout.tsx metadata)
├── favicon.ico
├── aaa-capability-statement.pdf     # wire up in components/CapabilityButton.tsx
└── photos/
    ├── hero.jpg
    ├── groundworks-01.jpg
    ├── drainage-01.jpg
    ├── concrete-01.jpg
    ├── roads-01.jpg
    └── team-01.jpg
```

Every image on the site currently uses `components/PlaceholderImage.tsx`.
To swap in a real photo, replace a `<PlaceholderImage ... />` with next/image:

```tsx
import Image from "next/image";

<div className="relative aspect-[4/3] overflow-hidden rounded-xl">
  <Image
    src="/photos/groundworks-01.jpg"
    alt="Descriptive alt text for the works shown"
    fill
    className="object-cover"
    sizes="(max-width: 1024px) 100vw, 40vw"
  />
</div>
```
