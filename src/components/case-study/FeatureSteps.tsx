import type { Step } from "@/data/site";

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
            className="flex size-9 items-center justify-center rounded-full border border-line-strong font-mono text-sm text-accent"
          >
            {index + 1}
          </span>
          <h3 className="mt-6 text-[22px] leading-tight tracking-tight">
            {step.title}
          </h3>
          <p className="mt-3 text-secondary">{step.text}</p>
        </li>
      ))}
    </ol>
  );
}
