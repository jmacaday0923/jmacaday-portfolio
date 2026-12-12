import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { cta, hero } from "@/data/site";

export function Hero() {
  return (
    <Container className="grid items-center gap-14 py-14 md:grid-cols-[1.25fr_1fr] md:gap-12 md:py-20 lg:grid-cols-[1fr_460px] lg:gap-16 lg:py-24">
      <div>
        <p className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-line-card px-3 py-1.5 font-mono text-[13px] leading-5 text-secondary">
          <span aria-hidden className="size-2 rounded-full bg-accent" />
          {hero.status}
        </p>
        <h1 className="max-w-[560px] text-hero">
          {hero.title} <span className="text-accent">{hero.titleAccent}</span>
        </h1>
        <p className="mt-7 max-w-[560px] text-lead text-secondary">
          {hero.text}
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Button href={cta.href}>{cta.label}</Button>
          <Button href={hero.secondaryCta.href} variant="secondary">
            {hero.secondaryCta.label}
          </Button>
        </div>
      </div>

      <div className="relative w-full max-w-[460px]">
        <Image
          src={hero.portrait.src}
          alt={hero.portrait.alt}
          width={960}
          height={1200}
          loading="eager"
          fetchPriority="high"
          sizes="(min-width: 1024px) 460px, (min-width: 768px) 40vw, (min-width: 524px) 460px, calc(100vw - 64px)"
          className="aspect-4/5 w-full rounded-card bg-raised object-cover"
        />
        <p className="absolute -top-4 -right-4 rounded-full bg-accent px-4 py-2 font-mono text-xs leading-[18px] font-medium text-canvas lg:top-7">
          {hero.locationBadge}
        </p>
        <div className="absolute -bottom-6 -left-4 rounded-2xl border border-line-card bg-card px-5 py-4 shadow-2xl shadow-black/50 lg:bottom-8 lg:-left-8">
          <p className="font-mono text-xs tracking-label text-accent uppercase">
            {hero.nowBuilding.label}
          </p>
          <p className="mt-1.5 text-[15px] leading-snug font-semibold">
            {hero.nowBuilding.text}
          </p>
        </div>
      </div>
    </Container>
  );
}
