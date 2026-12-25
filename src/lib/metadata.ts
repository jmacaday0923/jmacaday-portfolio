import type { Metadata } from "next";
import type { ProjectImage } from "@/data/projects";
import { site } from "@/data/site";

type PageMetadata = {
  title?: string;
  description: string;
  path: string;
  cover?: ProjectImage;
};

export function pageMetadata({
  title,
  description,
  path,
  cover,
}: PageMetadata): Metadata {
  const shareTitle = title ? `${title} | ${site.name}` : site.title;
  const image = {
    url: cover
      ? cover.src.replace(/\.\w+$/, "-share.jpg")
      : "/images/og.png",
    width: 1200,
    height: 630,
    alt: cover?.alt ?? `${site.name}, ${site.jobTitle}`,
  };

  return {
    title: title ?? { absolute: site.title },
    description,
    alternates: {
      canonical: path,
      types: { "text/markdown": `${path}index.md` },
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: site.name,
      title: shareTitle,
      description,
      url: path,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description,
      images: [image],
    },
  };
}
