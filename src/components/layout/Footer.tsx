import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { site } from "@/data/site";

const emailLink = { label: site.email, href: `mailto:${site.email}` };

const links = [
  { label: "GitHub", href: site.githubUrl, newTab: true },
  { label: "Resume (PDF)", href: site.resumeUrl, newTab: true },
];

const linkStyles = "py-1.5 text-secondary transition-colors hover:text-fg";

export function Footer({ showEmail }: { showEmail: boolean }) {
  const visibleLinks = showEmail ? [emailLink, ...links] : links;

  return (
    <footer className="mt-auto border-t border-line">
      <Container className="flex flex-col gap-5 py-9 text-sm text-faint md:flex-row md:items-center md:justify-between">
        <p>
          © 2026 {site.name} · {site.location}
        </p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          <li>
            <Link href="/about" className={linkStyles}>
              About
            </Link>
          </li>
          {visibleLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                {...("newTab" in link && {
                  target: "_blank",
                  rel: "noopener",
                })}
                className={linkStyles}
              >
                {link.label}
                {"newTab" in link && (
                  <span className="sr-only"> (opens in a new tab)</span>
                )}
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </footer>
  );
}
