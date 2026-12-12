import { About } from "@/components/home/About";
import { CtaBand } from "@/components/home/CtaBand";
import { Hero } from "@/components/home/Hero";
import { Process } from "@/components/home/Process";
import { ProofStrip } from "@/components/home/ProofStrip";
import { Services } from "@/components/home/Services";
import { Work } from "@/components/home/Work";
import { PageShell } from "@/components/layout/PageShell";
import { PersonJsonLd } from "@/components/PersonJsonLd";
import { homeNavLinks, site } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  description: site.description,
  path: "/",
});

export default function HomePage() {
  return (
    <PageShell links={homeNavLinks}>
      <PersonJsonLd />
      <Hero />
      <ProofStrip />
      <Services />
      <Work />
      <Process />
      <About />
      <CtaBand />
    </PageShell>
  );
}
