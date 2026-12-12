import { about } from "@/data/site";
import { cn } from "@/lib/cn";

type ToolGroupsProps = { heading: "h3" | "h4"; className?: string };

export function ToolGroups({ heading: Heading, className }: ToolGroupsProps) {
  return (
    <div className={cn("grid gap-6", className)}>
      {about.toolGroups.map((group) => (
        <div key={group.title}>
          <Heading className="mb-2.5 font-mono text-xs font-normal tracking-label text-faint uppercase">
            {group.title}
          </Heading>
          <ul className="flex flex-wrap gap-2">
            {group.tools.map((tool) => (
              <li
                key={tool}
                className="rounded-full border border-line-card bg-raised px-3.5 py-1.5 text-sm leading-[22px]"
              >
                {tool}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
