import type { MetadataRoute } from "next";
import { caseStudies } from "@/data/projects";
import { site } from "@/data/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${site.url}/`, lastModified: site.updated },
    ...caseStudies.map(({ slug, caseStudy }) => ({
      url: `${site.url}/work/${slug}/`,
      lastModified: caseStudy.updated,
    })),
    { url: `${site.url}/about/`, lastModified: site.updated },
    { url: `${site.url}/contact/`, lastModified: site.updated },
  ];
}
