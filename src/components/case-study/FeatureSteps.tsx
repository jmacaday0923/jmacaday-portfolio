import type { Step } from "@/data/site";
import { stepNumber } from "@/lib/step-number";

export function FeatureSteps({ steps }: { steps: Step[] }) {
  return (
    <ol className="reveal grid gap-5 lg:grid-cols-3">
      {steps.map((step, index) => (
        <li
          key={step.title}
          className="rounded-card border border-line-card bg-card p-7"
        >
          <span
            aria-hidden
            className="flex size-10 items-center justify-center rounded-xl bg-accent font-mono text-[13px] font-medium text-canvas"
          >
            {stepNumber(index)}
          </span>
          <h3 className="mt-4 text-[22px] leading-tight">{step.title}</h3>
          <p className="mt-4 text-[15px] text-secondary">{step.text}</p>
        </li>
      ))}
    </ol>
  );
}
