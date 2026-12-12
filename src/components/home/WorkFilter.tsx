"use client";

import { useState, type ReactNode } from "react";
import { flushSync } from "react-dom";
import type { ProjectFilter } from "@/data/projects";
import { cn } from "@/lib/cn";

type FilterId = ProjectFilter | "all";

type WorkFilterProps = {
  heading: ReactNode;
  filters: { id: ProjectFilter; label: string }[];
  items: { slug: string; filters: ProjectFilter[]; card: ReactNode }[];
};

export function WorkFilter({ heading, filters, items }: WorkFilterProps) {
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
      <div className="reveal mb-10 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        {heading}
        <div
          role="group"
          aria-label="Filter projects"
          className="flex flex-wrap gap-2 lg:flex-nowrap"
        >
          {[{ id: "all" as const, label: "All" }, ...filters].map((filter) => (
            <button
              key={filter.id}
              type="button"
              aria-pressed={filter.id === active}
              onClick={() => select(filter.id)}
              className={cn(
                "rounded-full px-5 py-[11px] text-sm leading-[22px] font-medium whitespace-nowrap ring-1 transition-colors duration-200 ring-inset forced-colors:border",
                filter.id === active
                  ? "bg-fg text-canvas ring-fg"
                  : "ring-line-strong hover:ring-fg",
              )}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>
      <p role="status" className="sr-only">
        {`Showing ${visible.length} of ${items.length} projects`}
      </p>
      <ul className="grid gap-6 md:grid-cols-2">
        {visible.map((item) => (
          <li
            key={item.slug}
            className="@container lg:last:odd:col-span-2"
            style={{ viewTransitionName: `project-${item.slug}` }}
          >
            {item.card}
          </li>
        ))}
      </ul>
    </>
  );
}
