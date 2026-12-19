import { notFound } from "next/navigation";
import { getCaseStudy, getConceptStudy, studySlugs } from "@/data/projects";
import {
  caseStudyMarkdown,
  conceptStudyMarkdown,
  markdownResponse,
} from "@/lib/markdown";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return studySlugs.map((slug) => ({ slug }));
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const concept = getConceptStudy(slug);
  if (concept) return markdownResponse(conceptStudyMarkdown(concept));

  const project = getCaseStudy(slug);
  if (!project) notFound();

  return markdownResponse(caseStudyMarkdown(project));
}
