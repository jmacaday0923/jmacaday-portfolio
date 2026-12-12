import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { cta, navLinks } from "@/data/site";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";

export function Nav() {
  return (
    <header className="relative z-20">
      <Container className="flex h-21 items-center justify-between gap-6">
        <Logo />
        <nav
          aria-label="Main"
          className="hidden items-center gap-7 md:flex lg:gap-9"
        >
          <ul className="flex gap-7 lg:gap-9">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="py-2 text-secondary transition-colors hover:text-fg"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <Button href={cta.href}>{cta.label}</Button>
        </nav>
        <MobileMenu links={navLinks} cta={cta} />
      </Container>
    </header>
  );
}
