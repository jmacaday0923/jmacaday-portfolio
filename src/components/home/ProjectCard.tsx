import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Chip } from "@/components/ui/Chip";
import type { Project } from "@/data/projects";

const linkStyles =
  "inline-flex items-center gap-2 font-medium text-accent transition-colors after:absolute after:inset-0 after:rounded-card group-hover:text-accent-hover";

export function ProjectCard({ project }: { project: Project }) {
  const { slug, title, description, tags, image, url, caseStudy } = project;

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-card border border-line-card bg-card transition-colors duration-200 hover:border-line-strong">
      <div className="overflow-hidden border-b border-line-card">
        <Image
          src={image.src}
          alt={image.alt}
          width={1600}
          height={1000}
          className="aspect-16/10 w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
        />
      </div>
      <div className="flex grow flex-col p-6 md:p-8">
        <ul className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <Chip key={tag}>{tag}</Chip>
          ))}
        </ul>
        <h3 className="mt-6 text-[28px] leading-tight">{title}</h3>
        <p className="mt-3 mb-7 text-secondary">{description}</p>
        <p className="mt-auto">
          {caseStudy ? (
            <Link href={`/work/${slug}`} className={linkStyles}>
              Read the case study
              <span className="sr-only">: {title}</span>
              <ArrowRight aria-hidden size={18} />
            </Link>
          ) : (
            <a
              href={url}
              target="_blank"
              rel="noopener"
              className={linkStyles}
            >
              Visit the site
              <span className="sr-only">: {title} (opens in a new tab)</span>
              <ArrowUpRight aria-hidden size={18} />
            </a>
          )}
        </p>
      </div>
    </article>
  );
}
