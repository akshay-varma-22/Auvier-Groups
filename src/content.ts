/* ==========================================================================
   Auvier Technologies — all page copy lives here so it can be edited without
   touching components. Text wrapped in *asterisks* renders as the italic
   serif accent.

   Projects come in two kinds: live client sites (shown with real screenshots
   from src/assets/work) and concept builds (hand-coded mockups). The cards and
   case-study overlay are driven entirely from this file.
   ========================================================================== */

import { companies, group } from "./brand";

export const site = {
  name: companies.technologies.name,
  short: "Auvier",
  email: group.email,
  year: group.year,
};

export const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Process", href: "#process" },
  { label: "FAQ", href: "#faq" },
];

/** The four things we build. The hero cycles through them; the Services section expands on each. */
export type ServiceId = "web" | "app" | "software" | "trading";

export const hero = {
  eyebrow: "Design & engineering studio",
  stages: [
    { id: "web", word: "Websites", note: "Design to launch" },
    { id: "app", word: "Apps", note: "iOS, Android & web" },
    { id: "software", word: "Software", note: "WhatsApp & CRM" },
    { id: "trading", word: "Trading", note: "Bots & backtests" },
  ] satisfies { id: ServiceId; word: string; note: string }[],
  lede: "We design, build and launch the technology your business runs on — websites, mobile apps, WhatsApp automation and CRMs, and trading software.",
  availability: "Now booking new projects",
};

export const marquee = [
  "Brand websites",
  "E-commerce",
  "iOS & Android apps",
  "WhatsApp automation",
  "CRM systems",
  "Booking & billing",
  "Dashboards",
  "Trading bots",
  "Backtesting",
  "API integrations",
  "Hosting & care",
];

export const statement =
  "Off-the-shelf tools make you work their way. We *design* websites, apps and software around how your business actually runs, *build* them in clean, modern code, and *launch* them on infrastructure that doesn't blink.";

export type MockupKind = "maren" | "kiln" | "quill" | "pulse";

export type Project = {
  id: string;
  kind: "client" | "concept";
  name: string;
  sector: string;
  type: string;
  summary: string;
  tags: string[];
  /** Panel colour behind the preview on the card */
  panel: string;
  /** Text colour on that panel */
  panelInk: string;
  /** Live site (client work) */
  url?: string;
  /** Screenshots in src/assets/work (client work) */
  shots?: { desktop: string; mobile: string; gallery: string[] };
  /** Hand-coded mockup (concept builds) */
  mockup?: MockupKind;
  /** The client's brief, or the problem a concept sets out to solve */
  challenge: string;
  approach: string;
  built: string[];
  stack?: string[];
};

// Imported (not served from /public) so URLs resolve correctly from any page depth.
const WORK = import.meta.glob<string>("./assets/work/*.webp", { eager: true, query: "?url", import: "default" });
const shot = (file: string) => WORK[`./assets/work/${file}.webp`];
const shotsFor = (id: string) => ({
  desktop: shot(`${id}-desktop`),
  mobile: shot(`${id}-mobile`),
  gallery: [1, 2, 3, 4].map((n) => shot(`${id}-${n}`)),
});

export const projects: Project[] = [
  {
    id: "white-elephant",
    kind: "client",
    name: "White Elephant",
    sector: "Interiors & architecture studio, Hyderabad",
    type: "Brand website · Lead generation",
    summary:
      "A warm, editorial website for an interiors, architecture and furniture studio — designed to turn visitors into quotation requests.",
    tags: ["Brand site", "Lead generation", "Responsive"],
    panel: "oklch(0.36 0.05 50)",
    panelInk: "oklch(0.94 0.025 80)",
    url: "https://www.whiteelephantcreativestudio.in/",
    shots: shotsFor("white-elephant"),
    challenge:
      "Present interiors, architecture and furniture as one considered offer — and make asking for a quotation the obvious next step on every page.",
    approach:
      "Warm photographic layouts and a classic serif voice, arched service cards, a filterable project gallery, and quotation and WhatsApp calls-to-action always within reach.",
    built: ["Filterable featured-work gallery", "Six-service overview", "Quotation & WhatsApp enquiry paths", "Process and contact sections"],
    stack: ["React", "Vite", "Netlify"],
  },
  {
    id: "artonym",
    kind: "client",
    name: "Artonym",
    sector: "Fine-arts technology company",
    type: "Company website",
    summary:
      "A calm, typographic company site for the team behind Art & Artist — mission, product, people and contact in one clear scroll.",
    tags: ["Company site", "Typography", "Minimal"],
    panel: "oklch(0.17 0 0)",
    panelInk: "oklch(0.97 0 0)",
    url: "https://www.artonym.in/",
    shots: shotsFor("artonym"),
    challenge:
      "Give the company building Art & Artist a credible, focused presence for galleries, institutions and future partners.",
    approach:
      "A restrained black-and-white system with large serif type, a product spotlight for Art & Artist, a rotating 'Built for…' headline, and clear team and contact sections.",
    built: ["Product spotlight", "Rotating audience headline", "Mission, vision & values", "Team & contact sections"],
    stack: ["React", "Vite"],
  },
  {
    id: "art-and-artist",
    kind: "client",
    name: "Art & Artist",
    sector: "Creative network for artists",
    type: "Launch site · Waitlist",
    summary:
      "An image-led launch site for a platform connecting painters, filmmakers, musicians and designers — building a founding-member waitlist.",
    tags: ["Launch", "Waitlist", "Motion"],
    panel: "oklch(0.48 0.1 38)",
    panelInk: "oklch(0.96 0.02 70)",
    url: "https://www.artandartist.co.in/",
    shots: shotsFor("art-and-artist"),
    challenge:
      "Explain a platform before it launches, make every kind of artist feel it was built for them, and collect sign-ups ahead of opening.",
    approach:
      "A floating collage of Indian art forms, a scroll-driven story from problem to vision, audience-by-audience sections and a sample feed — all leading to a ticket-style founding-member waitlist.",
    built: ["Floating art-form collage", "Scroll-driven brand story", "Audience & how-it-works sections", "Founding-member waitlist"],
    stack: ["React", "Vite"],
  },
  {
    id: "maren-vale",
    kind: "concept",
    name: "Maren Vale",
    sector: "Independent fragrance house",
    type: "E-commerce",
    summary:
      "A slow, sensory storefront for a small-batch perfumer — where every scroll feels like opening a bottle.",
    tags: ["Brand site", "Storefront", "Art direction"],
    panel: "oklch(0.3 0.045 162)",
    panelInk: "oklch(0.95 0.02 90)",
    mockup: "maren",
    challenge:
      "Fragrance is bought on feeling, yet most online shops reduce it to a grid of bottles and a price tag.",
    approach:
      "We led with scent stories: full-bleed editorial chapters, fragrance notes visualised as layered colour, and a checkout trimmed to three calm steps.",
    built: ["Editorial product storytelling", "Scent-note explorer", "Headless storefront & cart", "Gift-wrap & sampler flow"],
    stack: ["Next.js", "Shopify Storefront API", "Motion", "Vercel"],
  },
  {
    id: "kiln-society",
    kind: "concept",
    name: "Kiln Society",
    sector: "Ceramics studio & school",
    type: "Brand site · Booking",
    summary:
      "A warm, tactile home for a pottery studio — classes, commissions and a small-batch shop in one place.",
    tags: ["Booking", "CMS", "Illustration"],
    panel: "oklch(0.64 0.12 48)",
    panelInk: "oklch(0.2 0.03 40)",
    mockup: "kiln",
    challenge:
      "Classes were booked over DMs, the shop lived on a marketplace, and the website felt nothing like the studio.",
    approach:
      "Arched layouts, clay-toned colour and a booking flow with live class availability — built so the studio team can update every word and photo themselves.",
    built: ["Class booking with live spots", "Commission enquiry flow", "Shop with inventory sync", "Fully editable CMS"],
    stack: ["Astro", "Sanity CMS", "Stripe", "Netlify"],
  },
  {
    id: "quillstack",
    kind: "concept",
    name: "Quillstack",
    sector: "Documentation platform for dev teams",
    type: "SaaS · Product marketing",
    summary:
      "A crisp product site for a docs tool — interactive demos instead of screenshots, and pricing that explains itself.",
    tags: ["SaaS", "Design system", "Interactive demo"],
    panel: "oklch(0.9 0.035 275)",
    panelInk: "oklch(0.22 0.06 275)",
    mockup: "quill",
    challenge:
      "A powerful product explained with static screenshots and walls of text — visitors left before they understood it.",
    approach:
      "We rebuilt the story around live, in-browser product demos, a component-driven design system and a pricing page with a usage calculator.",
    built: ["In-browser product demos", "Component design system", "Pricing calculator", "Docs-style changelog"],
    stack: ["React", "TypeScript", "MDX", "Cloudflare Pages"],
  },
  {
    id: "pulsefield",
    kind: "concept",
    name: "Pulsefield",
    sector: "Strength & conditioning club",
    type: "Launch site · Memberships",
    summary:
      "A loud, kinetic launch site for a new gym — timetable, memberships and sign-up in under a minute on a phone.",
    tags: ["Launch", "Mobile-first", "Sign-up flow"],
    panel: "oklch(0.2 0.01 130)",
    panelInk: "oklch(0.93 0.19 125)",
    mockup: "pulse",
    challenge:
      "A brand-new gym needed founding members before the doors opened — with zero awareness and a tight launch window.",
    approach:
      "A bold, type-led identity, a scroll-driven class timetable and a membership sign-up designed thumb-first for phones.",
    built: ["Founding-member sign-up", "Live class timetable", "Coach profiles", "Waitlist & referral emails"],
    stack: ["Next.js", "Supabase", "Resend", "Vercel"],
  },
];

export type Service = {
  id: ServiceId;
  title: string;
  line: string;
  body: string;
  items: string[];
  stack: string[];
  /** The matching option in the brief form, preselected by the card's button */
  need: string;
  cta: string;
  /** Shown in small print under the card */
  note?: string;
};

export const services: Service[] = [
  {
    id: "web",
    title: "Websites",
    line: "Fast, beautiful, built to convert.",
    body: "Brand sites, landing pages and online stores — designed around your customers, hand-built in modern code and launched on fast global hosting.",
    items: ["Brand & company websites", "Landing pages", "E-commerce stores", "Web apps & portals", "SEO & performance", "Hosting & care plans"],
    stack: ["React", "Next.js", "Shopify", "Vercel"],
    need: "Website",
    cta: "Plan a website",
  },
  {
    id: "app",
    title: "Mobile apps",
    line: "Apps people keep on their home screen.",
    body: "iOS and Android apps from one codebase — with sign-in, payments, push notifications and an admin panel your team can run. We handle the App Store and Play Store launch too.",
    items: ["iOS & Android apps", "Cross-platform builds", "Progressive web apps", "Payments & subscriptions", "Push notifications", "Admin panels & APIs"],
    stack: ["React Native", "Expo", "Node.js", "Supabase"],
    need: "Mobile app",
    cta: "Plan an app",
  },
  {
    id: "software",
    title: "Custom software",
    line: "Your workflow, automated.",
    body: "Tools built around how your business really works: WhatsApp that replies, books and follows up on its own, a CRM that never loses a lead, and dashboards that replace spreadsheet chaos.",
    items: ["WhatsApp automation & chatbots", "CRM & lead management", "Booking & order systems", "Billing, inventory & invoicing", "Dashboards & reports", "AI assistants & integrations"],
    stack: ["WhatsApp Business API", "Node.js", "PostgreSQL", "Webhooks"],
    need: "CRM / custom software",
    cta: "Automate my business",
  },
  {
    id: "trading",
    title: "Trading software",
    line: "Your strategy, coded with discipline.",
    body: "Trading tools built to your rules: strategy bots that place orders through your broker's official APIs, backtests on historical data, live alerts and risk dashboards — proven on paper before a single real order.",
    items: ["Strategy automation & algo bots", "Backtesting engines", "Broker API integration", "Signals, scanners & alerts", "Risk & P&L dashboards", "Paper-trading mode"],
    stack: ["Python", "pandas", "WebSockets", "Broker APIs"],
    need: "Trading software",
    cta: "Plan a trading tool",
    note: "We build software to your specification. We don't give investment advice, recommend trades or manage money — and no software can guarantee profits.",
  },
];

export const process = [
  {
    title: "Discover",
    when: "Week 1",
    body: "We dig into your business, your users and what the product has to achieve — then turn it into a clear plan, scope and fixed quote.",
    points: ["Goals & workflow workshop", "Requirements & user flows", "Scope and fixed quote"],
  },
  {
    title: "Design",
    when: "Weeks 2–3",
    body: "Wireframes first, then full visual design for every screen. You click through a real prototype and approve it before a line of code.",
    points: ["Wireframes & user flows", "High-fidelity UI", "Clickable prototype"],
  },
  {
    title: "Build",
    when: "In sprints",
    body: "We build in short sprints with a demo at the end of each, wire up integrations like WhatsApp, payments and broker APIs, and test on real devices.",
    points: ["Regular demos", "Integrations & APIs", "Testing on real devices"],
  },
  {
    title: "Launch",
    when: "Go-live",
    body: "We launch on fast, secure infrastructure — domains, servers, app stores — then hand over everything, with care plans if you want us to stay on.",
    points: ["Launch & store release", "Monitoring & alerts", "Handover & training"],
  },
];

export const shipLog = [
  { label: "Designs signed off", detail: "web · iOS · Android" },
  { label: "Builds compiled", detail: "site · app · server" },
  { label: "Tests passed", detail: "unit · e2e · load" },
  { label: "Security review", detail: "auth · keys · roles" },
  { label: "Integrations connected", detail: "WhatsApp · CRM · pay" },
  { label: "Released", detail: "edge · stores · cloud" },
];

export const principles = [
  {
    title: "Custom, never templated",
    body: "Everything is designed for your business and your users. No themes, no page builders, no lookalike software.",
    visual: "custom",
  },
  {
    title: "Fast by default",
    body: "Lean code, optimised assets and modern infrastructure, so pages, apps and dashboards respond quickly on any connection.",
    visual: "fast",
  },
  {
    title: "Built for everyone",
    body: "Accessible, responsive and tested on real devices — what we build works for every user, on every screen.",
    visual: "access",
  },
  {
    title: "Yours to own",
    body: "When the project is done, the code, designs and accounts are yours. No lock-in, no hostage hosting.",
    visual: "own",
  },
] as const;

export const faqs = [
  {
    q: "What can Auvier Technologies build for me?",
    a: "Websites, mobile apps, custom business software — WhatsApp automation, CRMs, booking, billing and dashboards — and trading software. One team designs, builds and launches it, so nothing gets lost passing work between agencies.",
  },
  {
    q: "How long does a project take?",
    a: "A brand website usually takes four to eight weeks. Apps and custom software are planned in phases: a first working version often lands in six to twelve weeks, and we keep improving it from there. You'll get a clear timeline before we start.",
  },
  {
    q: "How much does it cost?",
    a: "Every project is scoped to your goals, so we don't sell one-size packages. Tell us what you need and we'll come back with a clear, fixed quote for the first phase — no hourly surprises.",
  },
  {
    q: "Can you automate our WhatsApp?",
    a: "Yes. We build on the official WhatsApp Business Platform, so your number can send confirmations and reminders, answer common questions, take bookings or orders, and pass every new lead straight into your CRM — with a person able to step in at any time.",
  },
  {
    q: "Will it work with the tools we already use?",
    a: "Usually, yes. We connect to what you already run — payment gateways, Google Sheets, accounting tools, email and existing CRMs — or build you a custom system when off-the-shelf software no longer fits.",
  },
  {
    q: "Do you build trading bots? Do you give tips?",
    a: "We build trading software to your rules — strategy automation, backtesting, alerts and dashboards — connected through your broker's official APIs and tested on paper first. We're developers, not advisers: we don't recommend trades, manage money or promise returns, and you stay in control of your strategy and account.",
  },
  {
    q: "Who owns the code?",
    a: "You do. Once the project is paid for, the code, design files and accounts are yours — no lock-in.",
  },
  {
    q: "Do you help after launch?",
    a: "Absolutely. Care plans cover hosting, updates, backups, monitoring, app-store releases and new features — or we hand everything over cleanly to your team.",
  },
];

export const contact = {
  heading: "Let's build something *unforgettable.*",
  lede: "Tell us a little about your project — a website, an app, an automation or a trading tool. We reply to every enquiry, usually within one working day.",
  needs: ["Website", "Mobile app", "WhatsApp automation", "CRM / custom software", "Trading software", "Not sure yet"],
  timelines: ["As soon as possible", "1–2 months", "3+ months", "Flexible"],
};
