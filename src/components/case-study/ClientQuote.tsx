import type { CaseStudy } from "@/data/projects";

export function ClientQuote({ text, name, role }: CaseStudy["quote"]) {
  return (
    <figure className="rounded-card border border-line-card bg-card p-8">
      <blockquote className="font-display text-[22px] leading-snug font-medium tracking-tight">
        <p>“{text}”</p>
      </blockquote>
      <figcaption className="mt-4 text-sm text-muted">
        {name}, {role}
      </figcaption>
    </figure>
  );
}
