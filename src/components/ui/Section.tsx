import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Container } from "./Container";

type SectionProps = {
  children: ReactNode;
  id?: string;
  alt?: boolean;
  compact?: boolean;
  labelledBy?: string;
  className?: string;
};

export function Section({
  children,
  id,
  alt = false,
  compact = false,
  labelledBy,
  className,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn(
        "border-t border-line py-18",
        compact ? "md:py-24" : "md:py-28",
        alt && "bg-alt",
      )}
    >
      <Container className={className}>{children}</Container>
    </section>
  );
}
