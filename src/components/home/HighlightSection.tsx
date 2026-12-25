import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Highlights } from "@/data/site";

type HighlightSectionProps = {
  id: string;
  content: Highlights;
};

export function HighlightSection({ id, content }: HighlightSectionProps) {
  const titleId = `${id}-title`;

  return (
    <Section id={id} labelledBy={titleId} compact>
      <SectionHeading
        id={titleId}
        label={content.label}
        title={content.title}
        size="small"
        className="reveal mb-9"
      />
      <ul className="reveal grid gap-5 md:grid-cols-2">
        {content.items.map((item) => (
          <li
            key={item.title}
            className="rounded-card border border-line-card bg-card p-7"
          >
            <h3 className="text-[22px] leading-tight">{item.title}</h3>
            <p className="mt-4 text-[15px] text-secondary">{item.text}</p>
            {item.link && (
              <Link
                href={item.link.href}
                className="mt-4 inline-block py-1.5 text-[15px] font-medium text-accent transition-colors hover:text-accent-hover"
              >
                {item.link.label}
                <span className="sr-only">: {item.title}</span>
              </Link>
            )}
          </li>
        ))}
      </ul>
    </Section>
  );
}
