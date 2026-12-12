import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { workProcess } from "@/data/site";

export function Process() {
  return (
    <Section id="process" labelledBy="process-title">
      <SectionHeading
        id="process-title"
        label={workProcess.label}
        title={workProcess.title}
        className="reveal mb-14"
      />
      <ol className="reveal grid gap-x-6 gap-y-10 md:grid-cols-2 lg:grid-cols-4">
        {workProcess.steps.map((step, index) => (
          <li
            key={step.title}
            className="border-t-2 border-line-strong pt-6 first:border-accent"
          >
            <span aria-hidden className="font-mono text-[13px] text-faint">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-3 text-2xl">{step.title}</h3>
            <p className="mt-3 text-secondary">{step.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
