import { notFound } from "next/navigation";
import { caseStudies, getCaseStudy } from "@/data/projects";
import { caseStudyMarkdown, markdownResponse } from "@/lib/markdown";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }));
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const project = getCaseStudy((await params).slug);
  if (!project) notFound();

  return markdownResponse(caseStudyMarkdown(project));
}
