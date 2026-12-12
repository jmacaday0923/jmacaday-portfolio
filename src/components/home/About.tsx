import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { about } from "@/data/site";

export function About() {
  return (
    <Section
      id="about"
      labelledBy="about-title"
      alt
      className="grid gap-14 lg:grid-cols-2 lg:gap-16"
    >
      <div className="reveal">
        <SectionHeading
          id="about-title"
          label={about.label}
          title={about.title}
          size="small"
        />
        <div className="mt-5 space-y-5 text-[17px] text-secondary">
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
      <div className="reveal">
        <h3 className="text-[22px] leading-tight">{about.toolsTitle}</h3>
        {about.toolGroups.map((group) => (
          <div key={group.title} className="mt-6">
            <h4 className="mb-2.5 font-mono text-xs tracking-label text-faint uppercase">
              {group.title}
            </h4>
            <ul className="flex flex-wrap gap-2">
              {group.tools.map((tool) => (
                <li
                  key={tool}
                  className="rounded-full border border-line-card bg-raised px-3.5 py-1.5 text-sm leading-[22px]"
                >
                  {tool}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
