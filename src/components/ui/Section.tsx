import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Container } from "./Container";

type SectionProps = {
  children: ReactNode;
  id?: string;
  alt?: boolean;
  labelledBy?: string;
  className?: string;
};

export function Section({
  children,
  id,
  alt = false,
  labelledBy,
  className,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn("border-t border-line py-18 md:py-28", alt && "bg-alt")}
    >
      <Container className={className}>{children}</Container>
    </section>
  );
}
