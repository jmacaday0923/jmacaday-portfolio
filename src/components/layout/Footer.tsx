import { Container } from "@/components/ui/Container";
import { site } from "@/data/site";

const links = [
  { label: "Email", href: `mailto:${site.email}` },
  { label: "GitHub", href: site.githubUrl, newTab: true },
  { label: "Resume (PDF)", href: site.resumeUrl, newTab: true },
];

export function Footer() {
  return (
    <footer className="mt-auto border-t border-line">
      <Container className="flex flex-col gap-5 py-10 text-[15px] text-muted md:flex-row md:items-center md:justify-between">
        <p>
          © 2026 {site.name} · {site.location}
        </p>
        <ul className="flex flex-wrap gap-x-7 gap-y-2">
          {links.map(({ label, href, newTab }) => (
            <li key={label}>
              <a
                href={href}
                {...(newTab && { target: "_blank", rel: "noopener" })}
                className="py-1.5 transition-colors hover:text-fg"
              >
                {label}
                {newTab && <span className="sr-only"> (opens in a new tab)</span>}
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </footer>
  );
}
