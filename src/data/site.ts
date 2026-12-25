import {
  CodeXml,
  Gauge,
  PanelsTopLeft,
  Route,
  Server,
  type LucideIcon,
} from "lucide-react";

export type NavLink = { label: string; href: string };

export type Service = {
  icon: LucideIcon;
  title: string;
  text: string;
  tools: string;
};

export type Step = { title: string; text: string };

export type Highlight = Step & { link?: NavLink };

export type Highlights = {
  label: string;
  title: string;
  items: Highlight[];
};

export type ToolGroup = { title: string; tools: string[] };

export const site = {
  name: "John Macaday",
  jobTitle: "Web Developer",
  url: "https://johnmacaday.com",
  title: "John Macaday | Freelance WordPress Developer",
  description:
    "Web developer with 7+ years of building, fixing and speeding up WordPress sites. Design, code, technical SEO and automations from one person.",
  location: "Quezon City, Philippines",
  address: { locality: "Quezon City", country: "PH" },
  areaServed: ["New Zealand", "Australia", "United States", "Ireland"],
  hours: "Australian business hours, US overlap on request",

  email: "info@johnmacaday.com",
  githubUrl: "https://github.com/jmacaday0923",
  resumeUrl: "/resume.pdf",

  /** Cloudflare Web Analytics site token. Public, and optional. */
  analyticsToken: "bb9d54b90e9b4dae8eb044a735dd9a39",

  updated: "2026-12-25",
};

export const cta = { label: "Start a project", href: "/contact" };

export const homeNavLinks: NavLink[] = [
  { label: "Work", href: "/#work" },
  { label: "Services", href: "/#services" },
  { label: "Process", href: "/#process" },
  { label: "About", href: "/#about" },
];

export const innerNavLinks: NavLink[] = [
  { label: "Work", href: "/#work" },
  { label: "Services", href: "/#services" },
  { label: "About", href: "/about" },
];

export const hero = {
  status: "Available for new projects",
  title: "Websites that load fast, rank well and are",
  titleAccent: "easy to run.",
  text: "I'm John, a web developer with 7+ years of building, fixing and speeding up WordPress sites for businesses and schools in New Zealand, Australia, the USA and Ireland. You get the design, the code, the SEO and the automations behind it, from one person.",
  secondaryCta: { label: "See my work", href: "/#work" },
  portrait: {
    src: "/images/portrait.jpg",
    alt: "Portrait of John Macaday",
  },
  nowBuilding: {
    label: "Now building",
    text: "Fast sites in WordPress and Next.js",
  },
  locationBadge: "Quezon City, PH · GMT+8",
};

export const proofPoints = [
  { value: "7+ years", text: "building and maintaining websites" },
  { value: "10–20+", text: "WordPress sites looked after at once" },
  { value: "4 countries", text: "NZ, Australia, the USA and Ireland" },
  {
    value: "100 / 99",
    text: "PageSpeed on phone and desktop for my Underglow build",
  },
];

export const services = {
  label: "What I do",
  title:
    "One developer for the whole job, from first layout to the last redirect.",
  note: "No hand-offs between a designer, a developer and an SEO person. I scope it, build it and keep it running.",
  items: [
    {
      icon: PanelsTopLeft,
      title: "WordPress builds",
      text: "New sites and full rebuilds, from your Figma file or from scratch. Moving off Wix, GoDaddy or Squarespace too.",
      tools: "Elementor Pro · Divi · WPBakery · ACF · Figma to WP",
    },
    {
      icon: CodeXml,
      title: "Custom features",
      text: "When a plugin won't cut it: custom post types, custom Elementor widgets, live filters, custom plugins and WooCommerce stores built around how you sell.",
      tools: "PHP · JavaScript · Next.js · WooCommerce",
    },
    {
      icon: Gauge,
      title: "Technical SEO & speed",
      text: "Full crawl audits, fixed indexing issues, schema markup and lighter pages, so Google finds you and visitors stay.",
      tools: "Screaming Frog · GA4 · Search Console · Rank Math",
    },
    {
      icon: Route,
      title: "Automations",
      text: "Forms that land in your CRM, follow-up emails and texts that send themselves, and fewer jobs done by hand.",
      tools: "Zapier · HubSpot · Mailchimp · Python",
    },
    {
      icon: Server,
      title: "Hosting and site care",
      text: "I look after 10 to 20+ live sites: updates, backups, security, speed and uptime checks. Python scripts do the repeat work across many sites.",
      tools: "cPanel · Cloudways · WP-CLI · Python",
    },
  ] satisfies Service[],
};

export const work = {
  label: "Selected work",
  title:
    "Live client sites, plus two concepts and two tools I built from start to finish.",
};

export const behindTheScenes: Highlights = {
  label: "Behind the scenes",
  title: "Fixes and internal tools",
  items: [
    {
      title: "HazardCo pages were not indexed",
      text: "An audit showed orphan pages and placeholder menu links. I fixed the internal links, replaced the placeholders and built a custom accessible sitemap.",
      link: { label: "Read the case study", href: "/work/hazardco/" },
    },
    {
      title: "Meeting reminder system",
      text: "Reminds clients about their meetings automatically. Built with HubSpot workflows, Zapier and text messages.",
    },
  ],
};

export const workProcess = {
  label: "How we'd work",
  title: "Clear steps, no surprises.",
  steps: [
    {
      title: "Scope",
      text: "A short call to agree what the site must do, what done looks like, the timeline and the price. Anything new after that gets its own quote before I start it.",
    },
    {
      title: "Build",
      text: "I build on a private staging site, so you can click through real pages and give feedback as it takes shape.",
    },
    {
      title: "Launch",
      text: "Speed, SEO, redirects, forms and analytics are checked before go-live, so nothing breaks on day one.",
    },
    {
      title: "Look after",
      text: "Updates, backups, fixes and new pages when you need them. Plus a short guide so your team can edit with confidence.",
    },
  ] satisfies Step[],
};

export const about = {
  metaTitle: "About",
  metaDescription:
    "John Macaday is a web developer in Quezon City, Philippines, with a BS in Computer Science, 7+ years of WordPress work and a background in agency teams.",
  label: "About me",
  title: "I like owning the technical side, so you don't have to.",
  paragraphs: [
    "I have a BS in Computer Science and years of agency work alongside designers, QA and project managers. I've scoped projects, advised on what's realistic to build, and led small dev teams.",
    "I also spent a year at KodeGo, teaching full-stack web development to beginners and career shifters.",
    "Today I work remotely from Quezon City, during Australia and New Zealand business hours, with overlap for US clients. During my working hours I usually reply within minutes.",
  ],
  toolsTitle: "Tools I work with",
  toolGroups: [
    {
      title: "Build",
      tools: [
        "WordPress",
        "Elementor Pro",
        "Divi",
        "WPBakery",
        "ACF Pro",
        "WooCommerce",
        "Figma",
      ],
    },
    {
      title: "Code",
      tools: [
        "PHP",
        "JavaScript",
        "React",
        "Next.js",
        "Node.js",
        "Python",
        "MySQL",
        "Git",
        "Claude",
      ],
    },
    {
      title: "Host and deploy",
      tools: [
        "cPanel",
        "Cloudways",
        "SiteGround",
        "WP Engine",
        "DigitalOcean",
        "AWS",
        "WP-CLI",
        "Git deployment",
        "Linux",
        "Docker (basic)",
      ],
    },
    {
      title: "Grow & automate",
      tools: [
        "Screaming Frog",
        "GA4",
        "Search Console",
        "Zapier",
        "HubSpot",
        "Mailchimp",
      ],
    },
  ] satisfies ToolGroup[],
};

export const ctaBand = {
  title: "Got a site to build, fix or speed up?",
  text: "Tell me what you need. You'll get a clear plan and a quote, usually within a day.",
};

export const contact = {
  metaTitle: "Start a project",
  metaDescription:
    "Tell me about your WordPress site. You'll get questions, a clear plan and a quote, usually within a day.",
  label: "Start a project",
  title: "Tell me about your site.",
  text: "A few details are enough. I'll come back with questions, a plan and a quote. No pressure, no sales call unless you want one.",
  nextTitle: "What happens next",
  nextSteps: [
    "I read your message and reply, usually within minutes during my working hours.",
    "We agree on scope, timeline and price, in writing. Anything outside that gets a quote first.",
    "I start building on a staging site you can check anytime.",
  ],
  needs: [
    "New website",
    "Redesign or rebuild",
    "Online store",
    "Fixes and maintenance",
    "SEO and speed",
    "Automations",
  ],
  budgets: [
    "Not sure yet",
    "Under $1,000",
    "$1,000 to $3,000",
    "$3,000 to $6,000",
    "$6,000+",
    "Ongoing monthly support",
  ],
  timelines: [
    "Flexible",
    "As soon as possible",
    "Within a month",
    "1 to 3 months",
  ],
};

export const notFound = {
  title: "This page isn't here.",
  text: "The link may be old or mistyped. Here are two good places to go next.",
};
