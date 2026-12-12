import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projectFilters, projects } from "@/data/projects";
import { work } from "@/data/site";
import { ProjectCard } from "./ProjectCard";
import { WorkFilter } from "./WorkFilter";

export function Work() {
  return (
    <Section id="work" labelledBy="work-title" alt>
      <WorkFilter
        heading={
          <SectionHeading
            id="work-title"
            label={work.label}
            title={work.title}
          />
        }
        filters={projectFilters}
        items={projects.map((project) => ({
          slug: project.slug,
          filters: project.filters,
          card: <ProjectCard project={project} />,
        }))}
      />
    </Section>
  );
}
