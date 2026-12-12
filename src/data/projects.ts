import type { Step } from "./site";

export type ProjectImage = { src: string; alt: string };

export type ProjectFilter = "build" | "custom" | "seo";

export type CaseStudy = {
  title: string;
  intro: string;
  metaDescription: string;
  role: string;
  stack: string;
  market: string;
  cover: ProjectImage;
  brief: string;
  built: string;
  feature: { label: string; title: string; steps: Step[] };
  gallery: ProjectImage[];
  result: string;
  quote: { text: string; name: string; role: string };
  closing: { label: string; title: string };
};

export type Project = {
  slug: string;
  title: string;
  description: string;
  tags: string[];
  filters: ProjectFilter[];
  image: ProjectImage;
  url: string;
  caseStudy?: CaseStudy;
};

export type CaseStudyProject = Project & { caseStudy: CaseStudy };

export const projectFilters: { id: ProjectFilter; label: string }[] = [
  { id: "build", label: "Full builds" },
  { id: "custom", label: "Custom dev" },
  { id: "seo", label: "SEO & automation" },
];

export const projects: Project[] = [
  {
    slug: "applied-instruments",
    title: "Applied Instruments",
    description:
      "I built the whole site. Its live product filter combines categories and tags on a custom product type, so buyers narrow the catalogue in a few clicks.",
    tags: ["Full build", "Custom dev", "New Zealand"],
    filters: ["build", "custom"],
    image: {
      src: "/images/applied-instruments.jpg",
      alt: "Applied Instruments website",
    },
    url: "https://appliedinstruments.co.nz/",
    caseStudy: {
      title: "A product catalogue buyers can narrow down in a few clicks.",
      intro:
        "I built the whole site for Applied Instruments in New Zealand. The centrepiece is a live product filter that lets visitors find the right instrument without digging through menus.",
      metaDescription:
        "How I built the Applied Instruments WordPress site, with a live product filter that combines categories and tags on a custom post type.",
      role: "Full site build",
      stack: "WordPress, PHP, JavaScript",
      market: "New Zealand",
      cover: {
        src: "/images/applied-cover.jpg",
        alt: "Applied Instruments product range with its filter sidebar",
      },
      brief:
        "Applied Instruments' old website was outdated, and buyers had no easy way to search or filter the products. They needed a modern site that makes the right instrument easy to find.",
      built:
        "The full WordPress site, from page templates to the product catalogue. Products live in their own custom post type, so the team adds and edits instruments the same way they edit any page.",
      feature: {
        label: "Under the hood",
        title: "How the live filter works",
        steps: [
          {
            title: "Products as their own type",
            text: "Every instrument is a custom post type entry, kept apart from pages and posts and easy for staff to manage.",
          },
          {
            title: "Categories and tags",
            text: "Each product is described by a category and a set of tags, so one instrument can be found from more than one direction.",
          },
          {
            title: "One combined filter",
            text: "The filter combines both at once and updates the results live, with no page reload between choices.",
          },
        ],
      },
      gallery: [
        {
          src: "/images/applied-filter.jpg",
          alt: "Close-up of the product filter, with keyword search and categories",
        },
        {
          src: "/images/applied-product.jpg",
          alt: "Applied Instruments product page with a summary, tags and manual downloads",
        },
      ],
      // TODO: write the result
      result:
        "[THE OUTCOME IN ONE OR TWO LINES, E.G. WHAT THE CLIENT SAID OR A NUMBER THAT IMPROVED]",
      // TODO: add the client quote
      quote: {
        text: "[CLIENT QUOTE ABOUT WORKING WITH YOU]",
        name: "[NAME]",
        role: "[ROLE] at Applied Instruments",
      },
      closing: {
        label: "Need something like this?",
        title: "Let's talk about your catalogue.",
      },
    },
  },
  {
    slug: "hazardco",
    title: "HazardCo",
    description:
      "Helped turn a NZ-only site into a multisite that launched Australia while protecting rankings. Built the GA4 and Salesforce link behind free-trial signups, and fixed the issues a full crawl audit found.",
    tags: ["Custom dev", "SEO & speed", "NZ + AU"],
    filters: ["custom", "seo"],
    image: { src: "/images/hazardco.jpg", alt: "HazardCo website" },
    url: "https://hazardco.com/nz/",
  },
  {
    slug: "rangitoto-college",
    title: "Rangitoto College",
    description:
      "New Zealand's largest secondary school. Homepage blocks built with ACF, custom post types, and a feed that fills the monthly Mailchimp newsletter on its own. Staff just hit send.",
    tags: ["Custom dev", "Automation", "Education"],
    filters: ["custom", "seo"],
    image: { src: "/images/rangitoto.jpg", alt: "Rangitoto College website" },
    url: "https://www.rangitoto.school.nz/",
  },
  {
    slug: "kinsley-group",
    title: "Kinsley Group",
    description:
      "A full redesign I designed and built on my own in Elementor Pro: new look, new structure, and global styles that keep every page consistent as the site grows.",
    tags: ["Design", "Full build", "Elementor Pro"],
    filters: ["build"],
    image: { src: "/images/kinsley.jpg", alt: "Kinsley Group website" },
    url: "https://kinsleygroup.com/",
  },
  {
    slug: "dt-construction-consultants",
    title: "DT Construction Consultants",
    description:
      "Designed and built in Squarespace for a construction management consultant in the Bahamas. One page covers the services, past projects and client testimonials, with a clear way to get in touch.",
    tags: ["Design", "Full build", "Squarespace"],
    filters: ["build"],
    image: {
      src: "/images/dt-construction.jpg",
      alt: "DT Construction Consultants website",
    },
    url: "https://www.dtconstructionconsultants.com/",
  },
];

export const caseStudies = projects.filter(
  (project): project is CaseStudyProject => project.caseStudy !== undefined,
);

export function getCaseStudy(slug: string) {
  return caseStudies.find((project) => project.slug === slug);
}
