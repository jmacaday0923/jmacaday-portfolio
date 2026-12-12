import type { ReactNode } from "react";
import { innerNavLinks, type NavLink } from "@/data/site";
import { Footer } from "./Footer";
import { Nav } from "./Nav";

type PageShellProps = {
  children: ReactNode;
  links?: NavLink[];
  showCta?: boolean;
  showEmail?: boolean;
};

export function PageShell({
  children,
  links = innerNavLinks,
  showCta = true,
  showEmail = true,
}: PageShellProps) {
  return (
    <>
      <Nav links={links} showCta={showCta} />
      <main id="main" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <Footer showEmail={showEmail} />
    </>
  );
}
