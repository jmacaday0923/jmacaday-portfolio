import Link from "next/link";
import { site } from "@/data/site";

export function Logo() {
  return (
    <Link
      href="/"
      className="flex items-center gap-3 font-display text-lg font-semibold tracking-tight"
    >
      <span aria-hidden className="size-3 rounded-[3px] bg-accent" />
      {site.name}
    </Link>
  );
}
