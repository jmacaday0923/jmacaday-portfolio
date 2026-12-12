import { ContactForm } from "@/components/contact/ContactForm";
import { PageShell } from "@/components/layout/PageShell";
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
    <PageShell showCta={false} showEmail={false}>
      <Container className="grid gap-12 pt-12 pb-18 md:pt-20 md:pb-28 lg:grid-cols-2 lg:grid-rows-[auto_1fr] lg:gap-x-16">
        <div>
          <SectionLabel>{contact.label}</SectionLabel>
          <h1 className="mt-5 text-title">{contact.title}</h1>
          <p className="mt-6 max-w-[490px] text-lg text-secondary">
            {contact.text}
          </p>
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
          <h2 className="text-xl font-semibold tracking-tight">
            {contact.nextTitle}
          </h2>
          <ol className="mt-5 space-y-4">
            {contact.nextSteps.map((step, index) => (
              <li key={step} className="flex gap-3.5">
                <span
                  aria-hidden
                  className="flex size-[30px] shrink-0 items-center justify-center rounded-full border border-line-strong font-mono text-[13px] text-accent"
                >
                  {index + 1}
                </span>
                <p className="text-secondary">{step}</p>
              </li>
            ))}
          </ol>
          <dl className="mt-9 grid gap-6 border-t border-line-card pt-8 sm:grid-cols-2 sm:gap-4">
            <MetaItem term="Email">
              <a
                href={`mailto:${site.email}`}
                className="break-words text-accent transition-colors hover:text-accent-hover"
              >
                {site.email}
              </a>
            </MetaItem>
            <MetaItem term="Hours">{site.hours}</MetaItem>
          </dl>
        </div>
      </Container>
    </PageShell>
  );
}
