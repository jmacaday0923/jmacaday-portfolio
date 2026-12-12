import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { cta, ctaBand } from "@/data/site";

export function CtaBand() {
  return (
    <Section labelledBy="cta-title">
      <div className="reveal flex flex-col items-start gap-9 rounded-band bg-accent px-7 py-12 text-canvas md:px-14 md:py-18 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
        <div>
          <h2 id="cta-title" className="max-w-[660px] text-band">
            {ctaBand.title}
          </h2>
          <p className="mt-4 text-lg text-accent-ink">{ctaBand.text}</p>
        </div>
        <Button href={cta.href} variant="dark">
          {cta.label}
        </Button>
      </div>
    </Section>
  );
}
