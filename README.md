# AAA Building and Civil Engineers — Website

A fast, mobile-first marketing site for **AAA Building and Civil Engineers**, a
family-run civil engineering and groundworks company in Rochester, Kent.

Built with **Next.js (App Router) + TypeScript + Tailwind CSS**. Static-friendly
and ready for one-click deployment to Vercel.

- Six pages: Home, Services, Sectors, Case Studies, About, Contact
- Sticky header with a persistent quote CTA + sticky mobile action bar
- Quote form on Home, full enquiry form on Contact, callback CTAs throughout
- LocalBusiness / GeneralContractor structured data, sitemap and robots
- No image dependencies — every photo slot is a clearly-labelled placeholder

> **This is a demo build.** All content is based on verified company facts.
> Anything not confirmed is marked `[PLACEHOLDER: ...]`. See
> [Before you go live](#before-you-go-live--placeholder-checklist).

---

## Requirements

- **Node.js 18.17+** (Node 20 LTS recommended)
- npm (bundled with Node)

Check your version:

```bash
node -v
```

---

## 1. Install

From the project folder:

```bash
npm install
```

## 2. Local development

```bash
npm run dev
```

Open **http://localhost:3000**. The site hot-reloads as you edit.

Test the responsive layout at **375px** (mobile), **768px** (tablet) and
**1280px+** (desktop) — the design is built mobile-first.

## 3. Production build

```bash
npm run build   # compile and type-check
npm run start   # serve the production build locally
```

`npm run build` runs TypeScript and Next.js checks. If it passes, the site is
deploy-ready. `npm run lint` runs ESLint separately.

---

## 4. Push to GitHub

Create an empty repo on GitHub (no README/licence so history stays clean), then:

```bash
git init
git add .
git commit -m "AAA Building and Civil Engineers website"
git branch -M main
git remote add origin https://github.com/<your-username>/aaa-building-civil-engineers.git
git push -u origin main
```

> `node_modules`, `.next` and env files are already ignored via `.gitignore`.

---

## 5. Deploy to Vercel

**Option A — Dashboard (easiest)**

1. Go to [vercel.com/new](https://vercel.com/new) and import the GitHub repo.
2. Vercel auto-detects Next.js — no config needed. Leave the defaults:
   - Framework preset: **Next.js**
   - Build command: `next build`
   - Output: (managed by Vercel)
3. Click **Deploy**. You'll get a live `*.vercel.app` URL in ~1 minute.
4. Add a custom domain under **Project → Settings → Domains** when ready.

**Option B — Vercel CLI**

```bash
npm i -g vercel
vercel          # preview deployment
vercel --prod   # production deployment
```

After deploying, set the live domain in **`lib/site.ts`** (`site.url`) so the
canonical URLs, sitemap, robots and Open Graph tags point at the real address,
then redeploy.

---

## Before you go live — placeholder checklist

Everything not independently verified is flagged with `[PLACEHOLDER: ...]`.
Search the project for `PLACEHOLDER` to find every one:

```bash
grep -rn "PLACEHOLDER" app components lib public
```

### Must replace

| What | Where |
| --- | --- |
| Office phone | `lib/site.ts` → `contact.phone` / `contact.phoneHref` |
| Email address | `lib/site.ts` → `contact.email` / `contact.emailHref` |
| Full address & opening hours | `lib/site.ts` → `contact.addressFull`, `contact.hours` |
| Live domain (canonical/SEO) | `lib/site.ts` → `site.url` |
| Real reviews | `lib/site.ts` → `testimonials` |
| Case study content | `lib/site.ts` → `caseStudies` |
| Extra team members | `app/about/page.tsx` → `team` |
| Timeline milestones | `lib/site.ts` → `milestones` |

### Images (all currently placeholders)

- Every photo slot uses `components/PlaceholderImage.tsx`. Swap for `next/image`
  — see **`public/README.md`** for the pattern and suggested folder structure.
- Logo: replace the text mark in `components/Logo.tsx` with a real asset.
- Social share image: add `public/og-image.jpg` and reference it in
  `app/layout.tsx` metadata.

### Forms (connect an inbox)

The enquiry form (`components/EnquiryForm.tsx`) simulates submission for the
demo. Wire it to a real endpoint — e.g. [Formspree](https://formspree.io), a
Next.js Route Handler, or your email provider. Instructions are in a comment at
the top of that file.

### Optional but recommended

- Contact page map: replace the placeholder with a Google Maps embed
  (`app/contact/page.tsx` — commented snippet included).
- Capability statement: add the PDF to `/public` and set the href in
  `components/CapabilityButton.tsx`.
- Accreditation logos (CHAS, Constructionline, CSCS, insurances): add to the
  trust section in `app/about/page.tsx` **only once verified**.

### Content honesty

Copy deliberately avoids invented awards, clients, accreditations, project
values or case studies. The service scope lists are written as *"typical project
scope"*, not claims about specific delivered jobs. Keep that distinction when you
edit — only state as fact what the business can stand behind.

---

## Project structure

```
app/
├── layout.tsx            # root layout, fonts, header/footer, global SEO
├── page.tsx              # Home
├── services/page.tsx
├── sectors/page.tsx
├── case-studies/page.tsx
├── about/page.tsx
├── contact/page.tsx
├── not-found.tsx         # 404
├── sitemap.ts            # /sitemap.xml
├── robots.ts             # /robots.txt
└── globals.css           # Tailwind + design tokens

components/                # Header, Footer, Hero, forms, cards, slider, etc.
lib/site.ts                # single source of truth for content + config
public/                    # static assets (see public/README.md)
tailwind.config.ts         # brand palette (navy / safety orange / steel)
```

## Editing content

Most copy lives in **`lib/site.ts`** — services, sectors, testimonials, case
studies, service areas, trust badges and contact details. Edit there and it
updates everywhere it's used.

## Brand

- **Navy** `#0e2439` — primary surface
- **Safety orange** `#e2651c` — accent / CTAs
- **Steel** greys — neutrals
- Headings: Barlow Semi Condensed · Body: Inter (loaded via `next/font`)
