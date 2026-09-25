import type { Metadata } from "next";
import { Hero } from "@/components/hero/Hero";
import { CTASection } from "@/components/sections/CTASection";
import {
  ArchitectureSection,
  CapabilitiesSection,
  EcosystemSection,
  IndustriesSection,
  WhySection,
} from "@/components/sections/HomeSections";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: `${site.url}/` },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <CapabilitiesSection />
      <ArchitectureSection />
      <WhySection />
      <IndustriesSection />
      <EcosystemSection />
      <CTASection />
    </>
  );
}
