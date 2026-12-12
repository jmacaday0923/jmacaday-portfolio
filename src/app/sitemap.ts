import type { MetadataRoute } from "next";
import { caseStudies } from "@/data/projects";
import { site } from "@/data/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    ...caseStudies.map(({ slug }) => `/work/${slug}/`),
    "/contact/",
  ];

  return paths.map((path) => ({ url: `${site.url}${path}` }));
}
