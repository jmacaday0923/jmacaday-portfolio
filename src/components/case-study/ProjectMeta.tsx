import { ArrowUpRight } from "lucide-react";
import { MetaItem } from "@/components/ui/MetaItem";
import type { CaseStudyProject } from "@/data/projects";

export function ProjectMeta({ project }: { project: CaseStudyProject }) {
  const { caseStudy, url } = project;
  const domain = new URL(url).hostname.replace(/^www\./, "");

  return (
    <dl className="grid gap-x-6 gap-y-7 border-t border-line-card pt-8 sm:grid-cols-2 lg:grid-cols-4">
      <MetaItem term="My role">{caseStudy.role}</MetaItem>
      <MetaItem term="Stack">{caseStudy.stack}</MetaItem>
      <MetaItem term={caseStudy.ownTool ? "Tested on" : "Market"}>
        {caseStudy.market}
      </MetaItem>
      <MetaItem term={caseStudy.ownTool ? "Code" : "Live site"}>
        <a
          href={url}
          target="_blank"
          rel="noopener"
          className="inline-flex items-center gap-1.5 text-accent transition-colors hover:text-accent-hover"
        >
          {domain}
          <ArrowUpRight aria-hidden size={17} />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </MetaItem>
    </dl>
  );
}
