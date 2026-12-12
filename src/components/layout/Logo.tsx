import Link from "next/link";
import { site } from "@/data/site";

export function Logo() {
  return (
    <Link
      href="/"
      className="flex items-center gap-3 font-display text-xl font-bold tracking-tight"
    >
      <svg
        aria-hidden
        viewBox="0 0 375 336.5"
        fill="currentColor"
        className="h-6 w-auto"
      >
        <path d="M31 0h59.5v246c0 34-6.5 56-20.5 70-14 14-38 20.5-70 20.5V277c21 0 31-10 31-31zM113 0l130.5 84.5L375 0v246.5h-59V109l-73 46.5L172 109v137.5h-59z" />
      </svg>
      {site.name}
    </Link>
  );
}
