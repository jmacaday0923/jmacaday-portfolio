import type { ReactNode } from "react";

export function Chip({ children }: { children: ReactNode }) {
  return (
    <li className="rounded-full border border-line-strong px-3.5 py-1 text-sm text-secondary">
      {children}
    </li>
  );
}
