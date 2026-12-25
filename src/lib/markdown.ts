import {
  projects,
  type CaseStudyProject,
  type ConceptProject,
} from "@/data/projects";
import {
  about,
  contact,
  hero,
  internalTools,
  problemsFixed,
  proofPoints,
  services,
  site,
  workProcess,
  type Step,
} from "@/data/site";

const list = (items: string[]) => items.map((item) => `- ${item}`).join("\n");

const stepList = (steps: Step[]) =>
  list(steps.map(({ title, text }) => `**${title}**: ${text}`));

const summary = `${site.name} is a freelance WordPress developer based in ${site.location}.`;

const contactDetails = list([
  `Project form: ${site.url}/contact/`,
  `Email: ${site.email}`,
  `Location: ${site.location}`,
  `Hours: ${site.hours}`,
  `GitHub: ${site.githubUrl}`,
  `Resume: ${site.url}${site.resumeUrl}`,
]);

const projectList = list(
  projects.map(({ slug, title, url, description, caseStudy, concept }) => {
    const link =
      caseStudy || concept ? `${site.url}/work/${slug}/index.md` : url;
    return `[${title}](${link}): ${description}`;
  }),
);

const serviceList = list(
  services.items.map(
    ({ title, text, tools }) =>
      `**${title}**: ${text} (${tools.replaceAll(" · ", ", ")})`,
  ),
);

const experience = list(
  proofPoints.map(({ value, text }) => `${value}: ${text}`),
);

const toolList = list(
  about.toolGroups.map(({ title, tools }) => `${title}: ${tools.join(", ")}`),
);

export function markdownResponse(body: string) {
  return new Response(`${body.trim()}\n`, {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}

export const llmsText = `
# ${site.name}

> ${summary} ${site.description}

${hero.text}

## Pages

- [Home](${site.url}/index.md): services, selected work, process and background
- [About](${site.url}/about/index.md): background, experience and tools
- [Start a project](${site.url}/contact/index.md): how to get in touch and what happens next

## Services

${serviceList}

## Work

${projectList}

## Contact

${contactDetails}
`;

export const homeMarkdown = `
# ${site.name}, ${site.jobTitle}

${summary}

${hero.title} ${hero.titleAccent}

${hero.text}

${experience}

## Services

${services.title} ${services.note}

${serviceList}

## Selected work

${projectList}

## ${problemsFixed.title}

${stepList(problemsFixed.items)}

## ${internalTools.title}

${stepList(internalTools.items)}

## Process

${stepList(workProcess.steps)}

## About

${about.paragraphs.join("\n\n")}

${toolList}

## Contact

${hero.status}.

${contactDetails}
`;

export const aboutMarkdown = `
# About ${site.name}

${summary}

${[hero.text, ...about.paragraphs].join("\n\n")}

## Experience

${experience}

## ${about.toolsTitle}

${toolList}

## Contact

${contactDetails}
`;

export const contactMarkdown = `
# ${contact.metaTitle} with ${site.name}

${summary}

${contact.text}

${contactDetails}

## ${contact.nextTitle}

${list(contact.nextSteps)}
`;

export function caseStudyMarkdown({ title, url, caseStudy }: CaseStudyProject) {
  const { feature, result, quote, links = [] } = caseStudy;

  return `
# ${title}: ${caseStudy.title}

${caseStudy.intro}
${caseStudy.notice ? `\n${caseStudy.notice}\n` : ""}
${list([
  `Role: ${caseStudy.role}`,
  `Stack: ${caseStudy.stack}`,
  `${caseStudy.ownTool ? "Tested on" : "Market"}: ${caseStudy.market}`,
  `${caseStudy.ownTool ? "Code" : "Live site"}: ${url}`,
  ...links.map(({ label, href }) => `${label}: ${href}`),
  `Built by: ${site.name}, ${site.url}/`,
])}

## The brief

${caseStudy.brief}

## What I built

${caseStudy.built}

## ${feature.title}

${stepList(feature.steps)}
${result ? `\n## The result\n\n${result}\n` : ""}${
    quote ? `\n> ${quote.text}\n>\n> ${quote.name}, ${quote.role}\n` : ""
  }`;
}

export function conceptStudyMarkdown({ title, concept }: ConceptProject) {
  const { idea, finder, motion, booking, mobile, styleGuide, builds } = concept;

  return `
# ${title}: ${concept.title}

${concept.intro}

${concept.notice}

${list([
  `Role: ${concept.role}`,
  `Tools: ${concept.tools}`,
  `Year: ${concept.year}`,
  ...builds.items.map(({ name, href }) => `Live site, ${name}: ${href}`),
  ...concept.prototypes.map(({ label, href }) => `${label}: ${href}`),
  `Designed by: ${site.name}, ${site.url}/`,
])}

## The problem

${concept.problem}

## The idea

${idea.text}

${list(idea.layers.map(({ name, text }) => `**${name}**: ${text}`))}

## Treatment finder

${finder.text}

## Motion

${motion.text}

## Booking

${booking.text}

## Mobile

${mobile.text}

## Style guide

${styleGuide.text}

Covers: ${styleGuide.topics.join(", ")}.

## Built for real

${builds.text}

${list(
  builds.items.map(
    ({ name, href, repo, docs, text, scores }) =>
      `**${name}** (${href}): ${text} ${scores}. Code: ${repo}. How it was built: ${docs}`,
  ),
)}

${builds.connection}
`;
}
