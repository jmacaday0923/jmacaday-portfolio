import type { CaseStudyProject, ConceptProject } from "@/data/projects";
import { about, services, site } from "@/data/site";

const personId = `${site.url}/#person`;
const businessId = `${site.url}/#business`;

const address = {
  "@type": "PostalAddress",
  addressLocality: site.address.locality,
  addressCountry: site.address.country,
};

const person = {
  "@type": "Person",
  "@id": personId,
  name: site.name,
  jobTitle: site.jobTitle,
  description: site.description,
  url: `${site.url}/`,
  image: `${site.url}/images/portrait.jpg`,
  email: site.email,
  address,
  knowsAbout: about.toolGroups.flatMap(({ tools }) => tools),
  worksFor: { "@id": businessId },
  sameAs: [site.githubUrl],
};

export const homeStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: `${site.url}/`,
      name: site.name,
      description: site.description,
      inLanguage: "en",
      publisher: { "@id": businessId },
    },
    person,
    {
      "@type": "Organization",
      "@id": businessId,
      name: site.name,
      description: site.description,
      url: `${site.url}/`,
      logo: `${site.url}/apple-icon.png`,
      image: `${site.url}/images/og.png`,
      email: site.email,
      address,
      areaServed: site.areaServed,
      founder: { "@id": personId },
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        email: site.email,
        url: `${site.url}/contact/`,
        availableLanguage: "English",
      },
      sameAs: [site.githubUrl],
    },
    ...services.items.map(({ title, text }) => ({
      "@type": "Service",
      name: title,
      description: text,
      provider: { "@id": businessId },
      areaServed: site.areaServed,
    })),
  ],
};

export const aboutStructuredData = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  url: `${site.url}/about/`,
  name: `About ${site.name}`,
  description: about.metaDescription,
  mainEntity: person,
};

export function caseStudyStructuredData(project: CaseStudyProject) {
  const { slug, title, caseStudy } = project;
  const url = `${site.url}/work/${slug}/`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: caseStudy.title,
        description: caseStudy.metaDescription,
        image: `${site.url}${caseStudy.cover.src}`,
        url,
        dateModified: caseStudy.updated,
        author: {
          "@type": "Person",
          "@id": personId,
          name: site.name,
          url: `${site.url}/`,
        },
        about: caseStudy.ownTool
          ? {
              "@type": "SoftwareSourceCode",
              name: title,
              codeRepository: project.url,
            }
          : { "@type": "Organization", name: title, url: project.url },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { name: "Home", item: `${site.url}/` },
          { name: title, item: url },
        ].map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          ...item,
        })),
      },
    ],
  };
}

export function conceptStudyStructuredData(project: ConceptProject) {
  const { slug, title, concept } = project;
  const url = `${site.url}/work/${slug}/`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: concept.title,
        description: concept.metaDescription,
        image: `${site.url}${project.image.src}`,
        url,
        dateModified: concept.updated,
        author: {
          "@type": "Person",
          "@id": personId,
          name: site.name,
          url: `${site.url}/`,
        },
        about: {
          "@type": "CreativeWork",
          name: `${title} (website concept for a fictional clinic)`,
          url: project.url,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { name: "Home", item: `${site.url}/` },
          { name: title, item: url },
        ].map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          ...item,
        })),
      },
    ],
  };
}
