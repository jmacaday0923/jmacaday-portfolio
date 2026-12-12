import type { Metadata } from "next";
import { site } from "@/data/site";

type PageMetadata = { title?: string; description: string; path: string };

export function pageMetadata({
  title,
  description,
  path,
}: PageMetadata): Metadata {
  const shareTitle = title ? `${title} | ${site.name}` : site.title;
  const image = {
    url: "/images/og.png",
    width: 1200,
    height: 630,
    alt: `${site.name}, ${site.jobTitle}`,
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
