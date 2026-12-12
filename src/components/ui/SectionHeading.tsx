import { cn } from "@/lib/cn";
import { SectionLabel } from "./SectionLabel";

type SectionHeadingProps = {
  id: string;
  label: string;
  title: string;
  size?: "default" | "small";
  className?: string;
};

export function SectionHeading({
  id,
  label,
  title,
  size = "default",
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("space-y-4", className)}>
      <SectionLabel>{label}</SectionLabel>
      <h2
        id={id}
        className={cn("text-section", size === "small" && "lg:text-[40px]")}
      >
        {title}
      </h2>
    </div>
  );
}
