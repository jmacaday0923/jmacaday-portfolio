import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { cta, hero } from "@/data/site";

export function Hero() {
  return (
    <Container className="grid items-center gap-14 pt-10 pb-20 md:grid-cols-[1.35fr_1fr] md:gap-12 md:pt-14 md:pb-28 lg:gap-20">
      <div>
        <p className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-line-strong px-4 py-1.5 text-sm text-secondary">
          <span aria-hidden className="size-2 rounded-full bg-accent" />
          {hero.status}
        </p>
        <h1 className="text-hero">
          {hero.title} <span className="text-accent">{hero.titleAccent}</span>
        </h1>
        <p className="mt-7 max-w-[580px] text-lg text-secondary">{hero.text}</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Button href={cta.href}>{cta.label}</Button>
          <Button href={hero.secondaryCta.href} variant="secondary">
            {hero.secondaryCta.label}
          </Button>
        </div>
      </div>

      <div className="relative w-full max-w-[440px] md:justify-self-end">
        <Image
          src={hero.portrait.src}
          alt={hero.portrait.alt}
          width={960}
          height={1200}
          loading="eager"
          className="aspect-4/5 w-full rounded-card bg-card object-cover"
        />
        <p className="absolute -top-4 -right-3 rounded-full bg-accent px-4 py-2 text-sm font-medium text-canvas lg:-right-6">
          {hero.locationBadge}
        </p>
        <div className="absolute -bottom-7 -left-3 max-w-[250px] rounded-[20px] border border-line-card bg-raised px-5 py-4 lg:-left-10">
          <p className="font-mono text-xs tracking-label text-muted uppercase">
            {hero.nowBuilding.label}
          </p>
          <p className="mt-1.5 leading-snug font-medium">
            {hero.nowBuilding.text}
          </p>
        </div>
      </div>
    </Container>
  );
}
