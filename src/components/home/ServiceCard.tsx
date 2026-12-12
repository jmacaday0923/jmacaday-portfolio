import type { Service } from "@/data/site";

export function ServiceCard({ icon: Icon, title, text, tools }: Service) {
  return (
    <li className="rounded-card border border-line-card bg-card p-7 transition-colors duration-200 hover:border-line-strong">
      <Icon aria-hidden size={36} strokeWidth={1.5} className="text-accent" />
      <h3 className="mt-5 text-[22px] leading-tight">{title}</h3>
      <p className="mt-4 text-[15px] text-secondary">{text}</p>
      <p className="mt-4 font-mono text-xs leading-5 text-faint">
        {tools.replaceAll(" ·", " ·")}
      </p>
    </li>
  );
}
