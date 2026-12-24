import { Fragment } from "react";
import type { Service } from "@/data/site";

export function ServiceCard({ icon: Icon, title, text, tools }: Service) {
  return (
    <li className="rounded-card border border-line-card bg-card p-7 transition-colors duration-200 hover:border-line-strong md:max-xl:last:odd:col-span-2 xl:col-span-2 xl:nth-[n+4]:col-span-3">
      <Icon aria-hidden size={36} strokeWidth={1.5} className="text-accent" />
      <h3 className="mt-5 text-[22px] leading-tight">{title}</h3>
      <p className="mt-4 text-[15px] text-secondary">{text}</p>
      <p className="mt-4 font-mono text-xs leading-5 text-faint">
        {tools.split(" · ").map((tool, index, all) => (
          <Fragment key={tool}>
            <span className="whitespace-nowrap">
              {index < all.length - 1 ? `${tool} ·` : tool}
            </span>{" "}
          </Fragment>
        ))}
      </p>
    </li>
  );
}
