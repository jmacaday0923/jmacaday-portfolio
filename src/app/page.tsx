import { About } from "@/components/home/About";
import { CtaBand } from "@/components/home/CtaBand";
import { Hero } from "@/components/home/Hero";
import { HighlightSection } from "@/components/home/HighlightSection";
import { Process } from "@/components/home/Process";
import { ProofStrip } from "@/components/home/ProofStrip";
import { Services } from "@/components/home/Services";
import { Work } from "@/components/home/Work";
import { PageShell } from "@/components/layout/PageShell";
import { JsonLd } from "@/components/JsonLd";
import {
  homeNavLinks,
  internalTools,
  problemsFixed,
  site,
} from "@/data/site";
import { pageMetadata } from "@/lib/metadata";
import { homeStructuredData } from "@/lib/structured-data";

export const metadata = pageMetadata({
  description: site.description,
  path: "/",
});

export default function HomePage() {
  return (
    <PageShell links={homeNavLinks}>
      <JsonLd data={homeStructuredData} />
      <Hero />
      <ProofStrip />
      <Services />
      <Work />
      <HighlightSection id="problems-fixed" content={problemsFixed} />
      <HighlightSection id="internal-tools" content={internalTools} alt />
      <Process />
      <About />
      <CtaBand />
    </PageShell>
  );
}
