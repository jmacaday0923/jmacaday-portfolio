import type { ReactNode } from "react";

type MetaItemProps = { term: string; children: ReactNode };

export function MetaItem({ term, children }: MetaItemProps) {
  return (
    <div>
      <dt className="font-mono text-[13px] tracking-label text-faint uppercase">
        {term}
      </dt>
      <dd className="mt-1.5 font-medium">{children}</dd>
    </div>
  );
}
