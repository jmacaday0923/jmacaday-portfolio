import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { cta, hero, notFound } from "@/data/site";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <PageShell>
      <Container className="py-24 md:py-36">
        <SectionLabel>404</SectionLabel>
        <h1 className="mt-5 text-title">{notFound.title}</h1>
        <p className="mt-5 max-w-[520px] text-lg text-secondary">
          {notFound.text}
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Button href={cta.href}>{cta.label}</Button>
          <Button href={hero.secondaryCta.href} variant="secondary">
            {hero.secondaryCta.label}
          </Button>
        </div>
      </Container>
    </PageShell>
  );
}
