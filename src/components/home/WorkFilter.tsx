"use client";

import { useState, type ReactNode } from "react";
import { flushSync } from "react-dom";
import type { ProjectFilter } from "@/data/projects";
import { cn } from "@/lib/cn";

type FilterId = ProjectFilter | "all";

type WorkFilterProps = {
  filters: { id: ProjectFilter; label: string }[];
  items: { slug: string; filters: ProjectFilter[]; card: ReactNode }[];
};

export function WorkFilter({ filters, items }: WorkFilterProps) {
  const [active, setActive] = useState<FilterId>("all");
  const visible = items.filter(
    (item) => active === "all" || item.filters.includes(active),
  );

  function select(next: FilterId) {
    if (next === active) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reduceMotion || !document.startViewTransition) {
      setActive(next);
      return;
    }

    document.startViewTransition(() => flushSync(() => setActive(next)));
  }

  return (
    <>
      <div
        role="group"
        aria-label="Filter projects"
        className="mb-10 flex flex-wrap gap-3"
      >
        {[{ id: "all" as const, label: "All" }, ...filters].map((filter) => (
          <button
            key={filter.id}
            type="button"
            aria-pressed={filter.id === active}
            onClick={() => select(filter.id)}
            className={cn(
              "rounded-full px-[28px] py-[11px] text-[16px] leading-[22px] font-medium ring-1 transition-colors duration-200 ring-inset forced-colors:border",
              filter.id === active
                ? "bg-fg text-canvas ring-fg"
                : "text-secondary ring-line-strong hover:text-fg hover:ring-fg",
            )}
          >
            {filter.label}
          </button>
        ))}
      </div>
      <p role="status" className="sr-only">
        {`Showing ${visible.length} of ${items.length} projects`}
      </p>
      <ul className="grid gap-6 md:grid-cols-2">
        {visible.map((item) => (
          <li
            key={item.slug}
            style={{ viewTransitionName: `project-${item.slug}` }}
          >
            {item.card}
          </li>
        ))}
      </ul>
    </>
  );
}
