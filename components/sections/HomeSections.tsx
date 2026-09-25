import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { ButtonLink } from "@/components/buttons/ButtonLink";
import { IndustryCard } from "@/components/cards/IndustryCard";
import { MetricCard } from "@/components/cards/MetricCard";
import { ServiceCard } from "@/components/cards/ServiceCard";
import { capabilities, differentiators } from "@/data/home";
import { industries } from "@/data/industries";
import { partnerCategories } from "@/data/partners";
import { ArchitectureDiagram } from "./ArchitectureDiagram";
import { Credentials } from "./Credentials";
import { PartnerGrid } from "./PartnerGrid";
import { SectionHeading } from "./SectionHeading";

export function CapabilitiesSection() {
  return (
    <section aria-labelledby="capabilities-heading" className="section relative">
      <div className="container-page">
        <SectionHeading
          eyebrow="Capabilities"
          id="capabilities-heading"
          title="Enterprise IT. Delivered better."
          description="We design, integrate and manage infrastructure across cloud, data center, networking and cybersecurity, and keep it running."
          action={
            <ButtonLink href="/services/" variant="secondary">
              All services
            </ButtonLink>
          }
        />
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3">
          {capabilities.map((capability, index) => (
            <Reveal as="li" key={capability.title} delay={(index % 3) * 90}>
              <ServiceCard {...capability} index={index} />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function ArchitectureSection() {
  return (
    <section aria-labelledby="architecture-heading" className="section surface-alt relative overflow-hidden">
      <div aria-hidden="true" className="grid-backdrop pointer-events-none absolute inset-0 opacity-70" />
      <div className="container-page relative">
        <SectionHeading
          eyebrow="Full-stack architecture"
          id="architecture-heading"
          title="The infrastructure layer behind your business."
          description="Every business application depends on a stack of infrastructure layers. We work across all of them, so each layer is designed with the others in mind."
        />
        <Reveal className="mt-14 lg:mt-20">
          <ArchitectureDiagram />
        </Reveal>
      </div>
    </section>
  );
}

export function WhySection() {
  return (
    <section aria-labelledby="why-heading" className="section relative">
      <div className="container-page grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <SectionHeading
            eyebrow="Why Inline Systems"
            id="why-heading"
          title="Built around business outcomes."
            description="Technology decisions are judged by what they do for the business. Our delivery and managed services are organized around availability, security and cost."
          />
          <Reveal delay={120} className="mt-10">
            <Link
              href="/about/"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-brand-strong hover:text-brand-dark"
            >
              About Inline Systems
              <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
          <Reveal delay={180} className="mt-10">
            <Credentials compact />
          </Reveal>
        </div>
        <ul className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:col-span-7 lg:pt-4">
          {differentiators.map((item, index) => (
            <Reveal as="li" key={item.label} delay={index * 80}>
              <MetricCard {...item} />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function IndustriesSection() {
  return (
    <section aria-labelledby="industries-heading" className="section surface-alt relative">
      <div className="container-page">
        <SectionHeading
          eyebrow="Industries"
          id="industries-heading"
          title="Technology engineered for your industry."
          description="Infrastructure requirements differ by sector: regulation, uptime, data sensitivity and scale all change the design."
        />
        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {industries.map((industry, index) => (
            <Reveal as="li" key={industry.slug} delay={(index % 4) * 70}>
              <IndustryCard industry={industry} />
            </Reveal>
          ))}
          <Reveal as="li" delay={210}>
            <Link
              href="/industries/"
              className="group flex h-full min-h-[220px] flex-col justify-between rounded-2xl border border-dashed border-ink/20 bg-canvas/60 p-6 transition-colors hover:border-brand hover:bg-canvas"
            >
              <span className="text-sm text-muted">Explore how requirements differ across sectors.</span>
              <span className="flex items-center gap-2 font-heading text-lg font-semibold text-ink">
                All industries
                <ArrowRight aria-hidden="true" className="h-4 w-4 text-brand-strong transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </Reveal>
        </ul>
      </div>
    </section>
  );
}

export function EcosystemSection() {
  return (
    <section aria-labelledby="ecosystem-heading" className="section relative">
      <div className="container-page">
        <SectionHeading
          eyebrow="Partners"
          id="ecosystem-heading"
          title="Technology ecosystem."
          description="Multi-vendor capability across compute, cloud, networking, security and data protection, so recommendations follow the requirement rather than a single product line."
          action={
            <ButtonLink href="/partners/" variant="dark">
              View ecosystem
            </ButtonLink>
          }
        />
        <div className="mt-14 lg:mt-20">
          <PartnerGrid categories={partnerCategories.slice(0, 6)} />
        </div>
      </div>
    </section>
  );
}
