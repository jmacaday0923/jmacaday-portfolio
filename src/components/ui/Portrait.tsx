import Image from "next/image";
import { hero } from "@/data/site";

export function Portrait() {
  return (
    <Image
      src={hero.portrait.src}
      alt={hero.portrait.alt}
      width={960}
      height={1200}
      loading="eager"
      fetchPriority="high"
      sizes="(min-width: 1024px) 460px, (min-width: 768px) 40vw, (min-width: 524px) 460px, calc(100vw - 64px)"
      className="aspect-4/5 w-full max-w-[460px] rounded-card bg-raised object-cover"
    />
  );
}
