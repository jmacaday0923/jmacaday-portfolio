import { cn } from "@/lib/cn";
import { SectionLabel } from "./SectionLabel";

type SectionHeadingProps = {
  id: string;
  title: string;
  label?: string;
  className?: string;
};

export function SectionHeading({
  id,
  title,
  label,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("space-y-4", className)}>
      {label && <SectionLabel>{label}</SectionLabel>}
      <h2 id={id} className="text-section">
        {title}
      </h2>
    </div>
  );
}
