import { ContactForm } from "@/components/contact/ContactForm";
import { Container } from "@/components/ui/Container";
import { MetaItem } from "@/components/ui/MetaItem";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { contact, site } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: contact.metaTitle,
  description: contact.metaDescription,
  path: "/contact/",
});

export default function ContactPage() {
  return (
    <Container className="grid gap-14 pt-10 pb-18 md:pt-16 md:pb-28 lg:grid-cols-[1fr_1.15fr] lg:grid-rows-[auto_1fr] lg:gap-x-20 lg:gap-y-12">
      <div className="space-y-5">
        <SectionLabel>{contact.label}</SectionLabel>
        <h1 className="text-title">{contact.title}</h1>
        <p className="text-lg text-secondary">{contact.text}</p>
      </div>
      <div className="relative self-start overflow-hidden rounded-card border border-line-card bg-card p-6 md:p-10 lg:row-span-2">
        <ContactForm
          needs={contact.needs}
          budgets={contact.budgets}
          timelines={contact.timelines}
          email={site.email}
        />
      </div>
      <div>
        <h2 className="text-2xl">{contact.nextTitle}</h2>
        <ol className="mt-6 space-y-5">
          {contact.nextSteps.map((step, index) => (
            <li key={step} className="flex gap-4">
              <span
                aria-hidden
                className="flex size-8 shrink-0 items-center justify-center rounded-full border border-line-strong font-mono text-sm text-accent"
              >
                {index + 1}
              </span>
              <p className="pt-0.5 text-secondary">{step}</p>
            </li>
          ))}
        </ol>
        <dl className="mt-12 space-y-5 border-t border-line-strong pt-8">
          <MetaItem term="Email">
            <a
              href={`mailto:${site.email}`}
              className="text-accent transition-colors hover:text-accent-hover"
            >
              {site.email}
            </a>
          </MetaItem>
          <MetaItem term="Hours">{site.hours}</MetaItem>
        </dl>
      </div>
    </Container>
  );
}
