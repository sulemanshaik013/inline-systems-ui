import { notFound } from "next/navigation";
import { Reveal } from "@/components/animations/Reveal";
import { ButtonLink } from "@/components/buttons/ButtonLink";
import { ServiceCard } from "@/components/cards/ServiceCard";
import { CTASection } from "@/components/sections/CTASection";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { services } from "@/data/services";
import { getSolution, solutions } from "@/data/solutions";
import { pageMetadata } from "@/lib/metadata";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return solutions.map((solution) => ({ slug: solution.slug }));
}

export async function generateMetadata({ params }: Params) {
  const { slug } = await params;
  const solution = getSolution(slug);
  if (!solution) return {};
  return pageMetadata({ title: solution.title, description: solution.summary, path: `/solutions/${slug}/` });
}

export default async function SolutionDetailPage({ params }: Params) {
  const { slug } = await params;
  const solution = getSolution(slug);
  if (!solution) notFound();

  const relatedServices = services.filter((service) => solution.relatedServices.includes(service.slug));

  return (
    <>
      <PageHero
        eyebrow="Solution"
        title={solution.title}
        description={solution.summary}
        tone={solution.tone}
        breadcrumbs={[
          { label: "Solutions", href: "/solutions/" },
          { label: solution.title, href: `/solutions/${solution.slug}/` },
        ]}
      >
        <ButtonLink href="/contact/">Discuss this solution</ButtonLink>
      </PageHero>

      <section aria-label="Problem, approach and outcome" className={`tone-${solution.tone} section`}>
        <div className="container-page">
          <div className="grid gap-5 lg:grid-cols-12">
            <Reveal className="rounded-2xl border border-line bg-surface p-8 lg:col-span-4 lg:p-10">
              <p className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-muted">01 · Business problem</p>
              <p className="mt-6 font-heading text-xl font-medium leading-snug text-ink">{solution.problem}</p>
            </Reveal>

            <Reveal
              delay={100}
              id="approach"
              className="scroll-mt-28 rounded-2xl border border-[rgb(var(--tone)/0.35)] bg-[rgb(var(--tone)/0.05)] p-8 lg:col-span-5 lg:p-10"
            >
              <p className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-[rgb(var(--tone))]">
                02 · Technology approach
              </p>
              <ol className="mt-6 space-y-5">
                {solution.approach.map((step, index) => (
                  <li key={step} className="flex gap-4">
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-[rgb(var(--tone)/0.5)] text-xs font-semibold tabular-nums text-[rgb(var(--tone))]">
                      {index + 1}
                    </span>
                    <span className="pt-0.5 leading-relaxed text-ink/90">{step}</span>
                  </li>
                ))}
              </ol>
            </Reveal>

            <Reveal delay={200} className="rounded-2xl border border-line bg-surface p-8 lg:col-span-3 lg:p-10">
              <p className="flex items-center gap-2 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-leaf">
                <span className="status-dot" aria-hidden="true" />
                03 · Intended outcome
              </p>
              <p className="mt-6 font-heading text-lg font-medium leading-snug text-ink">{solution.outcome}</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section aria-labelledby="solution-services-heading" className="section surface-alt border-y border-line">
        <div className="container-page">
          <SectionHeading
            id="solution-services-heading"
            eyebrow="Delivered through"
            title="Services behind this solution."
          />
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

      <CTASection title="Let's map this to your environment." actionLabel="Start a Conversation" />
    </>
  );
}
