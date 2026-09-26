import { Reveal } from "@/components/animations/Reveal";
import { Credentials } from "@/components/sections/Credentials";
import { CTASection } from "@/components/sections/CTASection";
import { PageHero } from "@/components/sections/PageHero";
import { PartnerGrid } from "@/components/sections/PartnerGrid";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { partnerCategories } from "@/data/partners";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Technology Partners",
  description:
    "Inline Systems works across compute, storage, virtualization, cloud, networking, security and data protection technologies from leading OEMs.",
  path: "/partners/",
});

const principles = [
  {
    title: "Requirement first",
    detail: "Technology is selected to fit the workload, budget and operating model, not a single product line.",
  },
  {
    title: "Integrated across vendors",
    detail: "Compute, network, security and cloud components are designed to work together as one environment.",
  },
  {
    title: "Supported through lifecycle",
    detail: "Supply, deployment, AMC, renewals and managed operations are handled through one partner.",
  },
];

export default function PartnersPage() {
  const totalPartners = partnerCategories.reduce((sum, category) => sum + category.partners.length, 0);

  return (
    <>
      <PageHero
        eyebrow="Technology partners"
        title="A multi-vendor technology ecosystem."
        description="We work with the platforms enterprises already run, and recommend the ones that fit what comes next."
        breadcrumbs={[{ label: "Partners", href: "/partners/" }]}
      />

      <section aria-label="Multi-vendor principles" className="section">
        <div className="container-page">
          <ul className="grid gap-5 md:grid-cols-3">
            {principles.map((principle, index) => (
              <Reveal as="li" key={principle.title} delay={index * 80} className="border-t border-line pt-7">
                <span className="text-xs font-semibold tabular-nums text-brand-strong">{String(index + 1).padStart(2, "0")}</span>
                <h2 className="text-h3 mt-4">{principle.title}</h2>
                <p className="mt-3 leading-relaxed text-muted">{principle.detail}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="ecosystem-heading" className="section surface-alt">
        <div className="container-page">
          <SectionHeading
            id="ecosystem-heading"
            eyebrow={`${partnerCategories.length} technology domains · ${totalPartners} OEMs`}
            title="Technology ecosystem."
          />
          <div className="mt-14">
            <PartnerGrid categories={partnerCategories} showDescriptions />
          </div>
          <div className="mt-14 border-t border-ink/10 pt-10">
            <h3 className="text-h3">Partner credentials</h3>
            <div className="mt-5">
              <Credentials compact />
            </div>
          </div>
        </div>
      </section>

      <CTASection title="Need a multi-vendor view of your options?" />
    </>
  );
}
