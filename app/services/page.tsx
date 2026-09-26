import { Reveal } from "@/components/animations/Reveal";
import { ButtonLink } from "@/components/buttons/ButtonLink";
import { ServiceCard } from "@/components/cards/ServiceCard";
import { CTASection } from "@/components/sections/CTASection";
import { EngagementModel } from "@/components/sections/EngagementModel";
import { PageHero } from "@/components/sections/PageHero";
import { services } from "@/data/services";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Services",
  description:
    "Cloud and hybrid IT, data center and virtualization, cybersecurity, networking, database, backup and DR, managed IT services and AMC from Inline Systems.",
  path: "/services/",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Design, integration and 24×7 management of enterprise infrastructure."
        description="Eight service lines that cover the infrastructure stack end to end, delivered by multi-vendor certified engineers."
        breadcrumbs={[{ label: "Services", href: "/services/" }]}
      >
        <ButtonLink href="/contact/">Discuss a requirement</ButtonLink>
      </PageHero>

      <section aria-label="Service lines" className="section">
        <div className="container-page">
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {services.map((service, index) => (
              <Reveal as="li" key={service.slug} delay={(index % 4) * 70}>
                <ServiceCard
                  title={service.title}
                  description={service.summary}
                  href={`/services/${service.slug}/`}
                  tone={service.tone}
                  icon={service.icon}
                  index={index}
                  headingLevel="h2"
                />
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <EngagementModel />
      <CTASection title="Need infrastructure designed, delivered or managed?" />
    </>
  );
}
