import { ToolGroups } from "@/components/about/ToolGroups";
import { CtaBand } from "@/components/home/CtaBand";
import { ProofStrip } from "@/components/home/ProofStrip";
import { JsonLd } from "@/components/JsonLd";
import { PageShell } from "@/components/layout/PageShell";
import { Container } from "@/components/ui/Container";
import { MetaItem } from "@/components/ui/MetaItem";
import { Portrait } from "@/components/ui/Portrait";
import { Section } from "@/components/ui/Section";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { about, hero, site } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";
import { aboutStructuredData } from "@/lib/structured-data";

export const metadata = pageMetadata({
  title: about.metaTitle,
  description: about.metaDescription,
  path: "/about/",
});

export default function AboutPage() {
  return (
    <PageShell>
      <JsonLd data={aboutStructuredData} />
      <Container className="grid items-start gap-14 py-14 md:grid-cols-[1.25fr_1fr] md:gap-12 md:py-20 lg:grid-cols-[1fr_460px] lg:gap-16 lg:py-24">
        <div>
          <SectionLabel>{about.label}</SectionLabel>
          <h1 className="mt-5 text-title">{about.title}</h1>
          <div className="mt-7 max-w-[600px] space-y-5 text-lead text-secondary">
            {[hero.text, ...about.paragraphs].map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <dl className="mt-9 grid gap-6 border-t border-line-card pt-8 sm:grid-cols-2">
            <MetaItem term="Based in">{site.location}</MetaItem>
            <MetaItem term="Hours">{site.hours}</MetaItem>
          </dl>
        </div>
        <Portrait />
      </Container>
      <ProofStrip />
      <Section labelledBy="tools-title" compact>
        <h2 id="tools-title" className="text-section lg:text-[40px]">
          {about.toolsTitle}
        </h2>
        <ToolGroups heading="h3" className="mt-9 md:grid-cols-2 md:gap-10" />
      </Section>
      <CtaBand />
    </PageShell>
  );
}
