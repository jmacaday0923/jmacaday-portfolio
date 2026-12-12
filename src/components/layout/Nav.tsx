import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { cta, type NavLink } from "@/data/site";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";

type NavProps = { links: NavLink[]; showCta: boolean };

export function Nav({ links, showCta }: NavProps) {
  return (
    <header className="relative z-20 border-b border-line">
      <Container className="flex h-20 items-center justify-between gap-6">
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-7 md:flex">
          <ul className="flex gap-7">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="py-2 text-[15px] font-medium text-secondary transition-colors hover:text-fg"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          {showCta && <Button href={cta.href}>{cta.label}</Button>}
        </nav>
        <MobileMenu links={links} cta={showCta ? cta : undefined} />
      </Container>
    </header>
  );
}
