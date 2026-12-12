import { About } from "@/components/home/About";
import { CtaBand } from "@/components/home/CtaBand";
import { Hero } from "@/components/home/Hero";
import { Process } from "@/components/home/Process";
import { ProofStrip } from "@/components/home/ProofStrip";
import { Services } from "@/components/home/Services";
import { Work } from "@/components/home/Work";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ProofStrip />
      <Services />
      <Work />
      <Process />
      <About />
      <CtaBand />
    </>
  );
}
