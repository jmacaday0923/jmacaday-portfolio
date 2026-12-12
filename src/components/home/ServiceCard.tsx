import type { Service } from "@/data/site";

export function ServiceCard({ icon: Icon, title, text, tools }: Service) {
  return (
    <li className="flex flex-col rounded-card border border-line-card bg-card p-7 transition-colors duration-200 hover:border-line-strong">
      <Icon aria-hidden size={28} strokeWidth={1.5} className="text-accent" />
      <h3 className="mt-7 text-[22px] leading-tight tracking-tight">{title}</h3>
      <p className="mt-3 mb-7 text-secondary">{text}</p>
      <p className="mt-auto border-t border-line-card pt-5 font-mono text-[13px] leading-relaxed text-faint">
        {tools.replaceAll(" ·", "\u00a0·")}
      </p>
    </li>
  );
}
