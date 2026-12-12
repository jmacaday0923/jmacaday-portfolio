import { Container } from "@/components/ui/Container";
import { proofPoints } from "@/data/site";

export function ProofStrip() {
  return (
    <section aria-label="Experience" className="border-t border-line bg-alt">
      <Container>
        <ul className="grid gap-8 py-12 sm:grid-cols-2 lg:grid-cols-4">
          {proofPoints.map((point) => (
            <li key={point.value}>
              <p className="font-display text-[32px] leading-tight font-bold tracking-display">
                {point.value}
              </p>
              <p className="mt-1.5 max-w-[240px] text-muted">{point.text}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
