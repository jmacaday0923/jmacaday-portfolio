import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ClientQuote } from "@/components/case-study/ClientQuote";
import { FeatureSteps } from "@/components/case-study/FeatureSteps";
import { ProjectMeta } from "@/components/case-study/ProjectMeta";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { caseStudies, getCaseStudy } from "@/data/projects";
import { cta } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getCaseStudy(slug);
  if (!project) return {};

  return pageMetadata({
    title: `${project.title} case study`,
    description: project.caseStudy.metaDescription,
    path: `/work/${slug}/`,
  });
}

export default async function CaseStudyPage({
  params,
}: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const project = getCaseStudy(slug);
  if (!project) notFound();

  const { title, image, caseStudy } = project;
  const { feature, gallery, quote, closing } = caseStudy;

  return (
    <article>
      <Container className="pt-8 pb-18 md:pt-12 md:pb-28">
        <Link
          href="/#work"
          className="inline-flex items-center gap-2 py-2 text-secondary transition-colors hover:text-fg"
        >
          <ArrowLeft aria-hidden size={18} />
          All work
        </Link>
        <header className="mt-9 mb-14 max-w-[900px] space-y-5">
          <SectionLabel>Case study · {title}</SectionLabel>
          <h1 className="text-title">{caseStudy.title}</h1>
          <p className="max-w-[720px] text-lg text-secondary">
            {caseStudy.intro}
          </p>
        </header>
        <ProjectMeta project={project} />
        <Image
          src={image.src}
          alt={image.alt}
          width={1600}
          height={1000}
          loading="eager"
          className="mt-14 aspect-16/8 w-full rounded-card border border-line-card object-cover"
        />
        <div className="reveal mt-18 grid gap-12 md:mt-24 md:grid-cols-2 lg:gap-20">
          <section aria-labelledby="brief-title">
            <h2 id="brief-title" className="text-[32px] leading-tight">
              The brief
            </h2>
            <p className="mt-4 text-lg text-secondary">{caseStudy.brief}</p>
          </section>
          <section aria-labelledby="built-title">
            <h2 id="built-title" className="text-[32px] leading-tight">
              What I built
            </h2>
            <p className="mt-4 text-lg text-secondary">{caseStudy.built}</p>
          </section>
        </div>
      </Container>

      <Section labelledBy="feature-title" alt>
        <SectionHeading
          id="feature-title"
          label={feature.label}
          title={feature.title}
          className="reveal mb-12"
        />
        <FeatureSteps steps={feature.steps} />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {gallery.map((item) => (
            <figure key={item.src} className="reveal">
              <Image
                src={item.src}
                alt={item.alt}
                width={1600}
                height={1000}
                className="aspect-16/10 w-full rounded-card border border-line-card object-cover"
              />
              <figcaption className="mt-3.5 text-[15px] text-muted">
                {item.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </Section>

      <Section
        labelledBy="result-title"
        className="grid items-center gap-12 md:grid-cols-2 lg:gap-20"
      >
        <div className="reveal">
          <h2 id="result-title" className="text-section">
            The result
          </h2>
          <p className="mt-5 text-lg text-secondary">{caseStudy.result}</p>
        </div>
        <ClientQuote {...quote} />
      </Section>

      <Section
        labelledBy="closing-title"
        alt
        className="flex flex-col items-start gap-9 lg:flex-row lg:items-center lg:justify-between"
      >
        <SectionHeading
          id="closing-title"
          label={closing.label}
          title={closing.title}
        />
        <div className="flex flex-wrap gap-3">
          <Button href="/#work" variant="secondary">
            More work
          </Button>
          <Button href={cta.href}>{cta.label}</Button>
        </div>
      </Section>
    </article>
  );
}
