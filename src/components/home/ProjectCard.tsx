import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { LoopingFilm } from "@/components/ui/LoopingFilm";
import type { Project } from "@/data/projects";

const linkStyles =
  "inline-flex items-center gap-1.5 text-[15px] font-semibold text-accent transition-colors after:absolute after:inset-0 after:rounded-card group-hover:text-accent-hover";

export function ProjectCard({ project }: { project: Project }) {
  const { slug, title, description, tags, image, url, film } = project;
  const hasStudy = Boolean(project.caseStudy || project.concept);
  const picture = (
    <Image
      src={image.src}
      alt={image.alt}
      width={1600}
      height={1000}
      sizes="(min-width: 1264px) 600px, (min-width: 768px) 50vw, calc(100vw - 64px)"
      className="aspect-16/10 w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
    />
  );

  return (
    <article className="group relative h-full overflow-hidden rounded-card border border-line-card bg-card transition-colors duration-200 hover:border-line-strong @4xl:grid @4xl:grid-cols-2 @4xl:items-center">
      {film ? (
        <LoopingFilm film={film} size="small" still={picture} />
      ) : (
        <div className="overflow-hidden">{picture}</div>
      )}
      <div className="p-7">
        <ul className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <li
              key={tag}
              className="rounded-md border border-line-card px-2 py-0.5 font-mono text-xs leading-5 text-muted"
            >
              {tag}
            </li>
          ))}
        </ul>
        <h3 className="mt-4 text-[26px] leading-tight">{title}</h3>
        <p className="mt-3.5 text-[15px] text-secondary">{description}</p>
        <p className="mt-4">
          {hasStudy ? (
            <Link href={`/work/${slug}`} className={linkStyles}>
              Read the case study
              <span className="sr-only">: {title}</span>
              <ArrowRight aria-hidden size={16} />
            </Link>
          ) : (
            <a href={url} target="_blank" rel="noopener" className={linkStyles}>
              Visit the site
              <span className="sr-only">: {title} (opens in a new tab)</span>
              <ArrowUpRight aria-hidden size={16} />
            </a>
          )}
        </p>
      </div>
    </article>
  );
}
