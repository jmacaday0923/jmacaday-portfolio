import { Chip } from "@/components/ui/Chip";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { about } from "@/data/site";

export function About() {
  return (
    <Section
      id="about"
      labelledBy="about-title"
      alt
      className="grid gap-14 lg:grid-cols-2 lg:gap-20"
    >
      <div className="reveal">
        <SectionHeading
          id="about-title"
          label={about.label}
          title={about.title}
        />
        <div className="mt-7 space-y-5 text-lg text-secondary">
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
      <div className="reveal rounded-card border border-line-card bg-card p-7 md:p-9">
        <h3 className="text-2xl">{about.toolsTitle}</h3>
        {about.toolGroups.map((group) => (
          <div key={group.title} className="mt-8">
            <h4 className="mb-3.5 font-mono text-[13px] tracking-label text-faint uppercase">
              {group.title}
            </h4>
            <ul className="flex flex-wrap gap-2">
              {group.tools.map((tool) => (
                <Chip key={tool}>{tool}</Chip>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
