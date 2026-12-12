import { Container } from "@/components/ui/Container";
import { proofPoints } from "@/data/site";

export function ProofStrip() {
  return (
    <section aria-label="Experience" className="border-t border-line bg-alt">
      <Container>
        <ul className="grid gap-8 py-10 sm:grid-cols-2 lg:grid-cols-4">
          {proofPoints.map((point) => (
            <li key={point.value}>
              <p className="font-display text-[40px] leading-[1.15] font-bold tracking-display">
                {point.value}
              </p>
              <p className="mt-1 text-[15px] text-muted">{point.text}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
