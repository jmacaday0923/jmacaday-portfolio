import { site } from "@/data/site";

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.jobTitle,
  url: site.url,
  address: {
    "@type": "PostalAddress",
    addressLocality: site.address.locality,
    addressCountry: site.address.country,
  },
  sameAs: [site.githubUrl],
};

export function PersonJsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(person).replace(/</g, "\\u003c"),
      }}
    />
  );
}
