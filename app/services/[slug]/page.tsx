import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { ButtonLink } from "@/components/buttons/ButtonLink";
import { CTASection } from "@/components/sections/CTASection";
import { PageHero } from "@/components/sections/PageHero";
import { getService, services } from "@/data/services";
import { solutions } from "@/data/solutions";
import { pageMetadata } from "@/lib/metadata";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Params) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return pageMetadata({ title: service.title, description: service.summary, path: `/services/${slug}/` });
}

export default async function ServiceDetailPage({ params }: Params) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const Icon = service.icon;
  const relatedSolutions = solutions.filter((solution) => solution.relatedServices.includes(service.slug));

  return (
    <>
      <PageHero
        eyebrow="Service"
        title={service.title}
        description={service.summary}
        tone={service.tone}
        breadcrumbs={[
          { label: "Services", href: "/services/" },
          { label: service.title, href: `/services/${service.slug}/` },
        ]}
      >
        <ButtonLink href="/contact/">Talk to a specialist</ButtonLink>
      </PageHero>

      <div className={`tone-${service.tone} section`}>
        <div className="container-page grid gap-14 lg:grid-cols-12">
          <aside className="hidden lg:col-span-3 lg:block">
            <nav aria-label="All services" className="sticky top-28">
              <p className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-muted">All services</p>
              <ul className="mt-5 space-y-1 border-l border-line">
                {services.map((item) => {
                  const current = item.slug === service.slug;
                  return (
                    <li key={item.slug}>
                      <Link
                        href={`/services/${item.slug}/`}
                        aria-current={current ? "page" : undefined}
                        className={`-ml-px block border-l py-2 pl-4 text-sm transition-colors ${
                          current
                            ? "border-[rgb(var(--tone))] text-ink"
                            : "border-transparent text-muted hover:border-muted hover:text-ink"
                        }`}
                      >
                        {item.title}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </aside>

          <div className="space-y-20 lg:col-span-9">
            <Reveal as="section" aria-labelledby="overview-heading">
              <div className="flex items-center gap-4">
                <span className="tone-icon">
                  <Icon aria-hidden="true" className="h-5 w-5" strokeWidth={1.6} />
                </span>
                <h2 id="overview-heading" className="text-h3 text-2xl">
                  Overview
                </h2>
              </div>
              <p className="mt-6 max-w-3xl text-xl leading-relaxed text-ink/90">{service.overview}</p>
            </Reveal>

            <Reveal as="section" aria-labelledby="capabilities-heading">
              <h2 id="capabilities-heading" className="text-h3 text-2xl">
                Capabilities
              </h2>
              <ul className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
                {service.capabilities.map((capability) => (
                  <li key={capability} className="flex gap-4 bg-canvas p-6 sm:[&:last-child:nth-child(odd)]:col-span-2">
                    <Check aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[rgb(var(--tone))]" />
                    <span className="text-[0.95rem] leading-relaxed text-ink/90">{capability}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal as="section" aria-labelledby="value-heading">
              <h2 id="value-heading" className="text-h3 text-2xl">
                Business value
              </h2>
              <ol className="mt-8 grid gap-5 md:grid-cols-3">
                {service.value.map((value, index) => (
                  <li key={value} className="tone-card p-6">
                    <span className="text-xs font-semibold tabular-nums text-[rgb(var(--tone))]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <p className="mt-4 font-heading text-lg font-medium leading-snug">{value}</p>
                  </li>
                ))}
              </ol>
            </Reveal>

            <Reveal as="section" aria-labelledby="technologies-heading">
              <h2 id="technologies-heading" className="text-h3 text-2xl">
                Relevant technologies
              </h2>
              <ul className="mt-8 flex flex-wrap gap-3">
                {service.technologies.map((technology) => (
                  <li
                    key={technology}
                    className="rounded-full border border-line bg-surface px-4 py-2 text-sm font-medium text-ink/85 transition-colors hover:border-[rgb(var(--tone)/0.5)] hover:text-ink"
                  >
                    {technology}
                  </li>
                ))}
              </ul>
              <Link href="/partners/" className="mt-6 inline-block text-sm font-semibold text-brand-strong hover:text-brand-strong">
                View the technology ecosystem
              </Link>
            </Reveal>

            {relatedSolutions.length > 0 && (
              <Reveal as="section" aria-labelledby="related-heading">
                <h2 id="related-heading" className="text-h3 text-2xl">
                  Part of these solutions
                </h2>
                <ul className="mt-8 grid gap-4 sm:grid-cols-2">
                  {relatedSolutions.map((solution) => (
                    <li key={solution.slug}>
                      <Link
                        href={`/solutions/${solution.slug}/`}
                        className="flex h-full items-center justify-between gap-4 rounded-xl border border-line bg-surface/60 px-5 py-4 text-ink transition-colors hover:border-brand/50"
                      >
                        <span className="font-medium">{solution.title}</span>
                        <span aria-hidden="true" className="text-brand-strong">
                          →
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </Reveal>
            )}
          </div>
        </div>
      </div>

      <CTASection title={`Discuss your ${service.title} requirements.`} actionLabel="Talk to a specialist" />
    </>
  );
}
