import Link from "next/link";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/animations/Reveal";
import { ButtonLink } from "@/components/buttons/ButtonLink";
import { ServiceCard } from "@/components/cards/ServiceCard";
import { CTASection } from "@/components/sections/CTASection";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { getIndustry, industries } from "@/data/industries";
import { services } from "@/data/services";
import { pageMetadata } from "@/lib/metadata";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return industries.map((industry) => ({ slug: industry.slug }));
}

export async function generateMetadata({ params }: Params) {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) return {};
  return pageMetadata({
    title: `${industry.name} Infrastructure`,
    description: industry.summary,
    path: `/industries/${slug}/`,
  });
}

export default async function IndustryDetailPage({ params }: Params) {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) notFound();

  const Icon = industry.icon;
  const relatedServices = services.filter((service) => industry.relatedServices.includes(service.slug));
  const otherIndustries = industries.filter((item) => item.slug !== industry.slug);

  return (
    <>
      <PageHero
        eyebrow={`Industry · ${industry.name}`}
        title={industry.summary}
        description={industry.context}
        breadcrumbs={[
          { label: "Industries", href: "/industries/" },
          { label: industry.name, href: `/industries/${industry.slug}/` },
        ]}
      >
        <ButtonLink href="/contact/">Talk to an Expert</ButtonLink>
      </PageHero>

      <section aria-labelledby="priorities-heading" className="section tone-blue">
        <div className="container-page">
          <SectionHeading
            id="priorities-heading"
            eyebrow="Infrastructure priorities"
            title={`What ${industry.name} environments need.`}
          />
          <ol className="mt-12 grid gap-5 md:grid-cols-3">
            {industry.priorities.map((priority, index) => (
              <Reveal as="li" key={priority.title} delay={index * 80} className="tone-card p-7">
                <div className="flex items-center justify-between">
                  <span className="tone-icon">
                    <Icon aria-hidden="true" className="h-5 w-5" strokeWidth={1.6} />
                  </span>
                  <span className="text-xs font-semibold tabular-nums text-muted">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="text-h3 mt-8">{priority.title}</h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{priority.detail}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="industry-services-heading" className="section surface-alt border-y border-line">
        <div className="container-page">
          <SectionHeading id="industry-services-heading" eyebrow="Relevant services" title="Where we typically engage." />
          <ul className="mt-12 grid gap-5 md:grid-cols-3">
            {relatedServices.map((service, index) => (
              <Reveal as="li" key={service.slug} delay={index * 80}>
                <ServiceCard
                  title={service.title}
                  description={service.summary}
                  href={`/services/${service.slug}/`}
                  tone={service.tone}
                  icon={service.icon}
                />
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <nav aria-label="Other industries" className="border-b border-line">
        <div className="container-page flex flex-wrap items-center gap-3 py-10">
          <span className="mr-2 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-muted">Other industries</span>
          {otherIndustries.map((item) => (
            <Link
              key={item.slug}
              href={`/industries/${item.slug}/`}
              className="rounded-full border border-line px-4 py-2 text-sm text-ink/85 transition-colors hover:border-brand/50 hover:text-ink"
            >
              {item.name}
            </Link>
          ))}
        </div>
      </nav>

      <CTASection />
    </>
  );
}
