import { ArrowLeft, ArrowUpRight, Info } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { LoopingFilm } from "@/components/ui/LoopingFilm";
import { MetaItem } from "@/components/ui/MetaItem";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SectionLabel } from "@/components/ui/SectionLabel";
import type { ConceptProject } from "@/data/projects";
import { cta, site } from "@/data/site";
import { stepNumber } from "@/lib/step-number";
import { conceptStudyStructuredData } from "@/lib/structured-data";
import { PendingImage } from "./PendingImage";
import { TextBlock } from "./TextBlock";

const wide = "(min-width: 1264px) 1200px, calc(100vw - 64px)";

function Lede({ text }: { text: string }) {
  return <p className="mt-5 max-w-[640px] text-lead text-secondary">{text}</p>;
}

export function ConceptStudy({ project }: { project: ConceptProject }) {
  const { title, concept } = project;
  const {
    film,
    idea,
    finder,
    motion,
    booking,
    mobile,
    styleGuide,
    builds,
    closing,
  } = concept;

  return (
    <>
      <JsonLd data={conceptStudyStructuredData(project)} />
      <Container className="pt-10 pb-18 md:pt-16 md:pb-24">
        <Link
          href="/#work"
          className="inline-flex items-center gap-1.5 py-1.5 text-[15px] font-medium text-accent transition-colors hover:text-accent-hover"
        >
          <ArrowLeft aria-hidden size={16} />
          All work
        </Link>
        <header className="mt-5 mb-10">
          <SectionLabel>Concept · {title}</SectionLabel>
          <h1 className="mt-5 max-w-[760px] text-title">{concept.title}</h1>
          <p className="mt-6 max-w-[710px] text-lead text-secondary">
            {concept.intro}
          </p>
          <p className="mt-6 inline-flex max-w-[710px] items-start gap-2.5 rounded-2xl border border-line-card bg-card px-4 py-3 text-[15px] text-secondary">
            <Info
              aria-hidden
              size={18}
              className="mt-0.5 shrink-0 text-accent"
            />
            {concept.notice}
          </p>
        </header>
        <dl className="grid gap-x-6 gap-y-7 border-t border-line-card pt-8 sm:grid-cols-2 lg:grid-cols-4">
          <MetaItem term="My role">{concept.role}</MetaItem>
          <MetaItem term="Tools">{concept.tools}</MetaItem>
          <MetaItem term="Year">{concept.year}</MetaItem>
          <MetaItem term="Live sites">
            <ul>
              {builds.items.map((build) => (
                <li key={build.href}>
                  <a
                    href={build.href}
                    target="_blank"
                    rel="noopener"
                    className="inline-flex items-center gap-1.5 text-accent transition-colors hover:text-accent-hover"
                  >
                    {build.name}
                    <ArrowUpRight aria-hidden size={17} />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
              ))}
              <li className="mt-2">
                <a
                  href={concept.prototypes[0].href}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex items-center gap-1.5 text-accent transition-colors hover:text-accent-hover"
                >
                  Figma prototype
                  <ArrowUpRight aria-hidden size={17} />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            </ul>
          </MetaItem>
        </dl>
        <LoopingFilm
          film={film}
          className="mt-14 aspect-16/10 rounded-card bg-raised"
          still={
            <Image
              src={project.image.src}
              alt={film.label}
              width={1440}
              height={900}
              loading="eager"
              fetchPriority="high"
              sizes={wide}
              className="size-full object-cover"
            />
          }
        />
        <div className="reveal mt-18 grid gap-12 md:mt-24 md:grid-cols-2 md:gap-14">
          <TextBlock
            id="problem-title"
            title="The problem"
            text={concept.problem}
          />
          <TextBlock id="idea-title" title="The idea" text={idea.text} />
        </div>
        <ol
          aria-label="The five layers, from the surface down"
          className="reveal mt-12 overflow-hidden rounded-card border border-line-card"
        >
          {idea.layers.map((layer) => (
            <li
              key={layer.name}
              className="grid grid-cols-[auto_1fr] items-center gap-x-5 border-line-card bg-card px-6 py-4 not-last:border-b sm:grid-cols-[auto_160px_1fr]"
            >
              <span
                aria-hidden
                className="h-9 w-14 rounded-lg"
                style={{ backgroundColor: layer.color }}
              />
              <span className="font-display text-[19px] font-semibold">
                {layer.name}
              </span>
              <span className="col-start-2 text-[15px] text-secondary sm:col-start-3">
                {layer.text}
              </span>
            </li>
          ))}
        </ol>
        <PendingImage
          image={idea.page}
          layout="page"
          sizes={wide}
          className="reveal mt-12"
        />
      </Container>

      <Section labelledBy="finder-title" alt compact>
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-14">
          <div className="reveal">
            <SectionHeading
              id="finder-title"
              label="Treatment finder"
              title="Pick a concern. See where it sits."
              size="small"
            />
            <Lede text={finder.text} />
          </div>
          <PendingImage
            image={finder.image}
            sizes="(min-width: 1024px) 720px, calc(100vw - 64px)"
            className="reveal"
          />
        </div>
      </Section>

      <Section labelledBy="motion-title" compact>
        <div className="reveal">
          <SectionHeading
            id="motion-title"
            label="Motion"
            title="Movement always means depth."
            size="small"
          />
          <Lede text={motion.text} />
        </div>
        <ol className="mt-10 grid gap-5 md:grid-cols-3">
          {motion.frames.map((frame, index) => (
            <li key={frame.src} className="reveal">
              <Image
                src={frame.src}
                alt={frame.alt}
                width={1440}
                height={900}
                sizes="(min-width: 1264px) 390px, (min-width: 768px) 33vw, calc(100vw - 64px)"
                className="aspect-16/10 w-full rounded-[20px] bg-raised object-cover"
              />
              <p className="mt-3 font-mono text-[13px] text-faint">
                {stepNumber(index)}
              </p>
            </li>
          ))}
        </ol>
      </Section>

      <Section labelledBy="booking-title" alt compact>
        <div className="grid items-center gap-10 lg:grid-cols-[1.6fr_1fr] lg:gap-14">
          <PendingImage
            image={booking.image}
            sizes="(min-width: 1024px) 720px, calc(100vw - 64px)"
            className="reveal lg:order-first"
          />
          <div className="reveal order-first">
            <SectionHeading
              id="booking-title"
              label="Booking"
              title="The button says what you're booking."
              size="small"
            />
            <Lede text={booking.text} />
          </div>
        </div>
      </Section>

      <Section labelledBy="mobile-title" compact>
        <div className="reveal mb-10">
          <SectionHeading
            id="mobile-title"
            label="Mobile"
            title="The same idea on a phone."
            size="small"
          />
          <Lede text={mobile.text} />
        </div>
        <PendingImage image={mobile.page} layout="phones" sizes="33vw" />
      </Section>

      <Section labelledBy="style-title" alt compact>
        <div className="reveal mb-10 grid gap-8 lg:grid-cols-2 lg:items-end">
          <div>
            <SectionHeading
              id="style-title"
              label="Style guide"
              title="One system behind every page."
              size="small"
            />
            <Lede text={styleGuide.text} />
          </div>
          <ul className="flex flex-wrap gap-2 lg:justify-end">
            {styleGuide.topics.map((topic) => (
              <li
                key={topic}
                className="rounded-md border border-line-card px-2.5 py-1 font-mono text-[13px] leading-5 text-muted"
              >
                {topic}
              </li>
            ))}
          </ul>
        </div>
        <PendingImage
          image={styleGuide.page}
          layout="page"
          sizes={wide}
          className="reveal"
        />
      </Section>

      <Section labelledBy="builds-title" compact>
        <div className="reveal">
          <SectionHeading
            id="builds-title"
            label="Built for real"
            title="Then I built it, twice."
            size="small"
          />
          <Lede text={builds.text} />
        </div>
        <ul className="mt-10 grid gap-5 md:grid-cols-2">
          {builds.items.map((build) => (
            <li
              key={build.href}
              className="reveal flex flex-col rounded-card border border-line-card bg-card p-7"
            >
              <h3 className="text-[26px] leading-tight">{build.name}</h3>
              <p className="mt-1 font-mono text-[13px] text-faint">
                {build.host}
              </p>
              <p className="mt-4 text-[15px] text-secondary">{build.text}</p>
              <p className="mt-4 text-[15px] font-semibold">{build.scores}</p>
              <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3 pt-7">
                <Button href={build.href} target="_blank" rel="noopener">
                  Visit the site
                  <ArrowUpRight aria-hidden size={17} />
                  <span className="sr-only">
                    : {build.name} (opens in a new tab)
                  </span>
                </Button>
                {[
                  { label: "See the code", href: build.repo },
                  { label: "How it was built", href: build.docs },
                ].map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener"
                    className="inline-flex items-center gap-1.5 py-1.5 text-[15px] font-medium text-accent transition-colors hover:text-accent-hover"
                  >
                    {link.label}
                    <ArrowUpRight aria-hidden size={16} />
                    <span className="sr-only">
                      : {build.name} (opens in a new tab)
                    </span>
                  </a>
                ))}
              </div>
            </li>
          ))}
        </ul>
        <p className="reveal mt-8 max-w-[710px] text-[17px] text-secondary">
          {builds.connection}
        </p>
      </Section>

      <Section alt compact>
        <section
          aria-labelledby="prototype-title"
          className="flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between"
        >
          <div>
            <p className="font-mono text-[13px] tracking-label text-faint uppercase">
              See it move
            </p>
            <h2
              id="prototype-title"
              className="mt-2 text-[32px] leading-tight font-semibold"
            >
              Try the prototype in Figma.
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            {concept.prototypes.map((prototype, index) => (
              <Button
                key={prototype.href}
                href={prototype.href}
                variant={index === 0 ? "primary" : "secondary"}
                target="_blank"
                rel="noopener"
              >
                {prototype.label}
                <ArrowUpRight aria-hidden size={17} />
                <span className="sr-only">(opens in a new tab)</span>
              </Button>
            ))}
          </div>
        </section>
        <section
          aria-labelledby="closing-title"
          className="mt-18 flex flex-col items-start gap-8 border-t border-line-card pt-12 md:mt-24 lg:flex-row lg:items-center lg:justify-between"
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
            <p className="mt-3 text-[17px] text-secondary">
              Or email me at{" "}
              <a
                href={`mailto:${site.email}`}
                className="text-accent transition-colors hover:text-accent-hover"
              >
                {site.email}
              </a>
              .
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button href="/#work" variant="secondary">
              More work
            </Button>
            <Button href={cta.href}>{cta.label}</Button>
          </div>
        </section>
      </Section>
    </>
  );
}
