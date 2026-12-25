import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { workProcess } from "@/data/site";
import { stepNumber } from "@/lib/step-number";

export function Process() {
  return (
    <Section id="process" labelledBy="process-title" alt>
      <SectionHeading
        id="process-title"
        label={workProcess.label}
        title={workProcess.title}
        className="reveal mb-12"
      />
      <ol className="reveal grid gap-x-5 gap-y-10 md:grid-cols-2 lg:grid-cols-4">
        {workProcess.steps.map((step, index) => (
          <li
            key={step.title}
            className="border-t-2 border-line-strong pt-6 first:border-accent"
          >
            <span aria-hidden className="font-mono text-[13px] text-faint">
              {stepNumber(index)}
            </span>
            <h3 className="mt-2.5 text-[22px] leading-tight">{step.title}</h3>
            <p className="mt-3.5 text-[15px] text-secondary">{step.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
