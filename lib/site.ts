/**
 * Central content + configuration for the AAA Building and Civil Engineers site.
 *
 * CONTENT POLICY
 * --------------
 * Only verified facts are stated as claims. Anything not confirmed is either:
 *   - written as a "typical project scope" (industry-standard, not a delivery claim), or
 *   - flagged with a [PLACEHOLDER: ...] marker to be replaced before the demo goes live.
 *
 * VERIFIED FACTS USED
 *   - Company: AAA Building and Civil Engineers
 *   - Location: Rochester, Kent, England (registered office: Cliffe Woods, Rochester)
 *   - Incorporated 2016 | Director: Ryan Thorpe
 *   - Positioning: family-run Kent business, 25+ years' experience, quality work done safely
 *   - Classification: civil engineering / construction of roads and motorways
 *   - Trust: Kent Trading Standards Checked verified listing since 05/02/2025
 *   - Subcontracting focus (appeals to contractors, developers, local authorities, commercial buyers)
 */

export const site = {
  name: "AAA Building and Civil Engineers",
  shortName: "AAA Building & Civil Engineers",
  tagline: "Civil engineering and groundworks contractors in Rochester, Kent",
  // Update this to the live domain before deployment.
  url: "https://www.example-aaa-civils.co.uk",
  incorporated: "2016",
  director: "Ryan Thorpe",
  yearsExperience: "25+",
  standardsCheckedSince: "05/02/2025",

  // Contact details are not publicly verified — replace before sending the live demo.
  contact: {
    phone: "[PLACEHOLDER: office phone]",
    phoneHref: "tel:[PLACEHOLDER]",
    email: "[PLACEHOLDER: email]",
    emailHref: "mailto:[PLACEHOLDER]",
    addressLine: "Cliffe Woods, Rochester, Kent",
    addressFull: "[PLACEHOLDER: full registered address], Cliffe Woods, Rochester, Kent",
    hours: "[PLACEHOLDER: opening hours, e.g. Mon–Fri 7:30am–5:30pm]",
  },
} as const;

export const nav = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Sectors", href: "/sectors" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const trustBadges = [
  { label: "Kent Trading Standards Checked", sub: "Verified" },
  { label: "25+ Years Experience", sub: "On-site delivery" },
  { label: "Family-Run Kent Business", sub: "Rochester based" },
  { label: "Safety-Focused Delivery", sub: "Every project" },
] as const;

export type Service = {
  slug: string;
  title: string;
  summary: string;
  scope: string[];
};

export const services: Service[] = [
  {
    slug: "groundworks",
    title: "Groundworks",
    summary:
      "Getting the site ready and the substructure right so the trades that follow have a clean, level, well-drained base to build on.",
    scope: [
      "Site clearance, cut and fill, and muck away",
      "Excavation, levelling and compaction",
      "Strip, trench and pad foundations",
      "Ground beams and oversite preparation",
      "Service trenches and duct runs",
    ],
  },
  {
    slug: "drainage",
    title: "Drainage",
    summary:
      "Foul and surface water drainage installed to fall, tested, and set out to suit the site rather than fighting it.",
    scope: [
      "Foul and surface water drainage",
      "Manholes, inspection chambers and connections",
      "Soakaways and attenuation crates",
      "SuDS features and land drainage",
      "Adoptable and private drainage systems",
    ],
  },
  {
    slug: "roadworks",
    title: "Roadworks & Highways Civils",
    summary:
      "Access roads, estate roads and hard-standings built up in proper layers — sub-base, binder and surfacing — with kerbs set true.",
    scope: [
      "Estate roads and access roads",
      "Kerbing, edgings and channels",
      "Sub-base, binder course and surfacing",
      "Car parks and hard-standings",
      "Footpaths and shared surfaces",
    ],
  },
  {
    slug: "foundations",
    title: "Foundations & Reinforced Concrete",
    summary:
      "Setting out, formwork, steel fixing and pours handled with the care that keeps the frame above running to programme.",
    scope: [
      "Strip, trench-fill and raft foundations",
      "Reinforced concrete bases and slabs",
      "Formwork and steel fixing",
      "Retaining structures and pile caps",
      "Concrete floors and power-floated finishes",
    ],
  },
  {
    slug: "external-works",
    title: "External Works",
    summary:
      "The finishing civils that make a scheme usable and tidy — the parts clients and residents actually walk on every day.",
    scope: [
      "Block paving, slabbing and paths",
      "Kerbing and edge restraints",
      "Retaining walls and steps",
      "Landscaping preparation and hard landscaping",
      "Site fencing and boundary works",
    ],
  },
  {
    slug: "subcontracting",
    title: "Subcontracting Support",
    summary:
      "Reliable civils packages for main contractors and developers — turning up when we say we will and building it once, properly.",
    scope: [
      "Groundworks and civils packages for main contractors",
      "Labour and plant for defined work sections",
      "Programme-driven delivery on live sites",
      "Coordination with follow-on trades",
      "Site setup, welfare and enabling works",
    ],
  },
];

export type Sector = {
  slug: string;
  title: string;
  lead: string;
  body: string;
  points: string[];
};

export const sectors: Sector[] = [
  {
    slug: "main-contractors",
    title: "Main Contractors",
    lead: "A civils subcontractor you don't have to chase.",
    body:
      "When you package the groundworks and civils out, you need a team that reads the programme, protects the works, and keeps the follow-on trades moving. AAA works as an extension of your site team — practical on the ground and straight with you about progress.",
    points: [
      "Programme-led delivery on live sites",
      "Clear communication with your site management",
      "Safe systems of work and site discipline",
      "Coordination with follow-on trades",
    ],
  },
  {
    slug: "developers",
    title: "Developers",
    lead: "Getting plots out of the ground, cleanly.",
    body:
      "From site strip to roads and sewers, the early civils set the pace for the whole scheme. AAA focuses on getting the substructure and infrastructure right first time so your build programme and sales releases stay on track.",
    points: [
      "Enabling works, groundworks and drainage",
      "Estate roads and external works",
      "Practical sequencing to protect the programme",
      "[PLACEHOLDER: adoptable works experience — confirm before publishing]",
    ],
  },
  {
    slug: "local-authorities",
    title: "Local Authorities",
    lead: "Dependable civils for public-facing works.",
    body:
      "Public works are judged on safety, tidiness and minimal disruption to residents. AAA approaches these jobs with the paperwork in order, the site kept safe, and the finished work built to last.",
    points: [
      "Safety-first working around the public",
      "Highways-related civils and external works",
      "Tidy, well-managed sites",
      "[PLACEHOLDER: relevant framework / approved-list status if any]",
    ],
  },
  {
    slug: "commercial-industrial",
    title: "Commercial & Industrial",
    lead: "Hard-standings, drainage and slabs built to take a beating.",
    body:
      "Commercial and industrial sites need civils that stand up to real loading — yards, service areas, drainage and reinforced slabs. AAA builds these to spec and to programme so your facility can start operating on time.",
    points: [
      "Reinforced concrete slabs and bases",
      "Yards, hard-standings and service areas",
      "Drainage and external works",
      "Coordination around live operations",
    ],
  },
  {
    slug: "private-clients",
    title: "Private Clients",
    lead: "Groundworks done properly, explained plainly.",
    body:
      "For extensions, new builds and larger domestic projects, the groundworks are the part most homeowners can't see but always pay for twice if they're rushed. AAA takes the time to set it out right and keep you in the loop.",
    points: [
      "Foundations, drainage and oversite",
      "Driveways, patios and external works",
      "Clear pricing and honest advice",
      "Tidy working around an occupied home",
    ],
  },
];

export const whyChooseUs = [
  {
    title: "25+ years on site",
    body:
      "A quarter-century of hands-on civils experience means fewer surprises, better sequencing, and problems spotted before they cost you time.",
  },
  {
    title: "Safe delivery, every job",
    body:
      "We pride ourselves on quality work done safely. Safe systems of work protect your programme, your people, and everyone around the site.",
  },
  {
    title: "Straight-talking and responsive",
    body:
      "You get clear answers and quick responses — no chasing for updates and no vague timelines. If there's an issue, you'll hear it from us early.",
  },
  {
    title: "Family-run, Kent-based",
    body:
      "A family-run Rochester business that's local to your site and cares about its name. The way we finish a job is how we get the next one.",
  },
];

export type Testimonial = {
  quote: string;
  author: string;
  role: string;
};

// PLACEHOLDER TESTIMONIALS — replace with genuine client quotes before the site goes live.
export const testimonials: Testimonial[] = [
  {
    quote:
      "[PLACEHOLDER TESTIMONIAL: e.g. \"AAA handled our groundworks package and kept us on programme from day one. Tidy site, no drama.\"]",
    author: "[PLACEHOLDER: client name]",
    role: "[PLACEHOLDER: role, company]",
  },
  {
    quote:
      "[PLACEHOLDER TESTIMONIAL: e.g. \"Drainage and roads were set out right first time. We'd have them back on the next phase.\"]",
    author: "[PLACEHOLDER: client name]",
    role: "[PLACEHOLDER: role, company]",
  },
  {
    quote:
      "[PLACEHOLDER TESTIMONIAL: e.g. \"Straightforward to deal with and quick to price. The finished slab was spot on.\"]",
    author: "[PLACEHOLDER: client name]",
    role: "[PLACEHOLDER: role, company]",
  },
];

export type CaseStudy = {
  slug: string;
  title: string;
  location: string;
  scope: string;
  challenge: string;
  solution: string;
  outcome: string;
};

// PLACEHOLDER CASE STUDIES — structure is ready; drop in real projects and photos before publishing.
export const caseStudies: CaseStudy[] = [
  {
    slug: "case-study-1",
    title: "[PLACEHOLDER: project title]",
    location: "[PLACEHOLDER: location, Kent]",
    scope: "[PLACEHOLDER: scope — e.g. groundworks, drainage, estate roads]",
    challenge:
      "[PLACEHOLDER: what made this job difficult — access, ground conditions, programme pressure, live site, etc.]",
    solution:
      "[PLACEHOLDER: how AAA approached it — sequencing, methods, plant, coordination.]",
    outcome:
      "[PLACEHOLDER: the result — handed over on programme, passed testing, client feedback.]",
  },
  {
    slug: "case-study-2",
    title: "[PLACEHOLDER: project title]",
    location: "[PLACEHOLDER: location, Kent]",
    scope: "[PLACEHOLDER: scope — e.g. reinforced concrete slab and external works]",
    challenge:
      "[PLACEHOLDER: what made this job difficult.]",
    solution:
      "[PLACEHOLDER: how AAA approached it.]",
    outcome:
      "[PLACEHOLDER: the result.]",
  },
  {
    slug: "case-study-3",
    title: "[PLACEHOLDER: project title]",
    location: "[PLACEHOLDER: location, Kent]",
    scope: "[PLACEHOLDER: scope — e.g. subcontract civils package]",
    challenge:
      "[PLACEHOLDER: what made this job difficult.]",
    solution:
      "[PLACEHOLDER: how AAA approached it.]",
    outcome:
      "[PLACEHOLDER: the result.]",
  },
];

export const serviceAreas = [
  "Rochester",
  "Chatham",
  "Gillingham",
  "Strood",
  "Cliffe Woods",
  "Hoo Peninsula",
  "Medway",
  "Maidstone",
  "Gravesend",
  "Sittingbourne",
  "Across Kent",
];

// Timeline for the About page. Only 2016 incorporation is verified.
export const milestones = [
  {
    year: "Pre-2016",
    title: "25+ years of civils experience",
    body:
      "The experience behind AAA was built up over more than two decades on Kent groundworks and civil engineering sites.",
  },
  {
    year: "2016",
    title: "AAA Building and Civil Engineers incorporated",
    body:
      "The company was formally established, registered in Cliffe Woods, Rochester, under director Ryan Thorpe.",
  },
  {
    year: "2025",
    title: "Kent Trading Standards Checked",
    body:
      "Listed as a Kent Trading Standards Checked verified business from 05/02/2025.",
  },
  {
    year: "[PLACEHOLDER]",
    title: "[PLACEHOLDER: milestone]",
    body: "[PLACEHOLDER: add further milestones — notable projects, team growth, accreditations.]",
  },
];
