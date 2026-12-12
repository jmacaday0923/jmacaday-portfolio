import { Quote } from "lucide-react";
import type { CaseStudy } from "@/data/projects";

export function ClientQuote({ text, name, role }: CaseStudy["quote"]) {
  return (
    <figure className="rounded-card border border-line-card bg-card p-7 md:p-9">
      <Quote aria-hidden size={26} strokeWidth={1.5} className="text-accent" />
      <blockquote className="mt-5 font-display text-2xl leading-snug font-medium tracking-tight">
        <p>{text}</p>
      </blockquote>
      <figcaption className="mt-6 text-[15px]">
        <span className="font-medium">{name}</span>
        <span className="block text-muted">{role}</span>
      </figcaption>
    </figure>
  );
}
