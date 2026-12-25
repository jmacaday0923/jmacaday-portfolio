import { ArrowLeft, ArrowUpRight, Info } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ConceptStudy } from "@/components/case-study/ConceptStudy";
import { ClientQuote } from "@/components/case-study/ClientQuote";
import { FeatureSteps } from "@/components/case-study/FeatureSteps";
import { ProjectMeta } from "@/components/case-study/ProjectMeta";
import { TextBlock } from "@/components/case-study/TextBlock";
import { JsonLd } from "@/components/JsonLd";
import { PageShell } from "@/components/layout/PageShell";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { getCaseStudy, getConceptStudy, studySlugs } from "@/data/projects";
import { cta } from "@/data/site";
import { cn } from "@/lib/cn";
import { pageMetadata } from "@/lib/metadata";
import { caseStudyStructuredData } from "@/lib/structured-data";

export const dynamicParams = false;

export function generateStaticParams() {
  return studySlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const concept = getConceptStudy(slug);
  if (concept) {
    return pageMetadata({
      title: `${concept.title} concept case study`,
      description: concept.concept.metaDescription,
      path: `/work/${slug}/`,
      cover: concept.concept.shareImage,
    });
  }

  const project = getCaseStudy(slug);
  if (!project) return {};

  return pageMetadata({
    title: `${project.title} case study`,
    description: project.caseStudy.metaDescription,
    path: `/work/${slug}/`,
    cover: project.caseStudy.cover,
  });
}

export default async function CaseStudyPage({
  params,
}: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const concept = getConceptStudy(slug);
  if (concept) {
    return (
      <PageShell>
        <ConceptStudy project={concept} />
      </PageShell>
    );
  }

  const project = getCaseStudy(slug);
  if (!project) notFound();

  const { title, caseStudy } = project;
  const { cover, video, feature, gallery, result, quote, links, closing } = caseStudy;
  const hasOutcome = Boolean(result || quote);

  return (
    <PageShell>
      <JsonLd data={caseStudyStructuredData(project)} />
      <Container className="pt-10 pb-18 md:pt-16 md:pb-24">
        <Link
          href="/#work"
          className="inline-flex items-center gap-1.5 py-1.5 text-[15px] font-medium text-accent transition-colors hover:text-accent-hover"
        >
          <ArrowLeft aria-hidden size={16} />
          All work
        </Link>
        <header className="mt-5 mb-10">
          <SectionLabel>
            {caseStudy.ownTool
              ? "Own project"
              : caseStudy.notice
                ? "Concept"
                : "Case study"}{" "}
            · {title}
          </SectionLabel>
          <h1 className="mt-5 max-w-[760px] text-title">{caseStudy.title}</h1>
          <p className="mt-6 max-w-[710px] text-lead text-secondary">
            {caseStudy.intro}
          </p>
          {caseStudy.notice && (
            <p className="mt-6 inline-flex max-w-[710px] items-start gap-2.5 rounded-2xl border border-line-card bg-card px-4 py-3 text-[15px] text-secondary">
              <Info
                aria-hidden
                size={18}
                className="mt-0.5 shrink-0 text-accent"
              />
              {caseStudy.notice}
            </p>
          )}
        </header>
        <ProjectMeta project={project} />
        {links && (
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex items-center gap-1.5 py-1.5 text-[15px] font-medium text-accent transition-colors hover:text-accent-hover"
                >
                  {link.label}
                  <ArrowUpRight aria-hidden size={16} />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        )}
        {video ? (
          <video
            src={video.src}
            poster={cover.src}
            aria-label={video.label}
            controls
            muted
            playsInline
            preload="none"
            className="mt-14 aspect-video w-full rounded-card bg-raised"
          />
        ) : (
          <Image
            src={cover.src}
            alt={cover.alt}
            width={1920}
            height={960}
            loading="eager"
            fetchPriority="high"
            sizes="(min-width: 1264px) 1200px, calc(100vw - 64px)"
            className="mt-14 aspect-2/1 w-full rounded-card bg-raised object-cover"
          />
        )}
        <div className="reveal mt-18 grid gap-12 md:mt-24 md:grid-cols-2 md:gap-14">
          <TextBlock
            id="brief-title"
            title="The brief"
            text={caseStudy.brief}
          />
          <TextBlock
            id="built-title"
            title="What I built"
            text={caseStudy.built}
          />
        </div>
      </Container>

      <Section labelledBy="feature-title" alt compact>
        <SectionHeading
          id="feature-title"
          label={feature.label}
          title={feature.title}
          size="small"
          className="reveal mb-9"
        />
        <FeatureSteps steps={feature.steps} />
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {gallery.map((item) => (
            <Image
              key={item.src}
              src={item.src}
              alt={item.alt}
              width={1600}
              height={1200}
              sizes="(min-width: 1264px) 590px, (min-width: 768px) 50vw, calc(100vw - 64px)"
              className="reveal aspect-4/3 w-full rounded-[20px] bg-raised object-cover"
            />
          ))}
        </div>
      </Section>

      <Section compact>
        {hasOutcome && (
          <div className="grid gap-12 md:grid-cols-2 md:gap-14">
            {result && (
              <TextBlock id="result-title" title="The result" text={result} />
            )}
            {quote && <ClientQuote {...quote} />}
          </div>
        )}
        <section
          aria-labelledby="closing-title"
          className={cn(
            "flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between",
            hasOutcome && "mt-18 border-t border-line-card pt-12 md:mt-24",
          )}
        >
          <div>
            <p className="font-mono text-[13px] tracking-label text-faint uppercase">
              {closing.label}
            </p>
            <h2
              id="closing-title"
              className="mt-2 text-[32px] leading-tight font-semibold"
            >
              {closing.title}
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button href="/#work" variant="secondary">
              More work
            </Button>
            <Button href={cta.href}>{cta.label}</Button>
          </div>
        </section>
      </Section>
    </PageShell>
  );
}
