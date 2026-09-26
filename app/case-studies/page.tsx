import { Reveal } from "@/components/animations/Reveal";
import { ClientGrid } from "@/components/sections/ClientLogos";
import { CTASection } from "@/components/sections/CTASection";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { caseStudies, type CaseStudy } from "@/data/case-studies";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Case Studies & Clients",
  description: "How Inline Systems approaches enterprise infrastructure engagements, from business challenge to outcome.",
  path: "/case-studies/",
});

const structure = ["Client", "Industry", "Challenge", "Environment", "Approach", "Implementation", "Outcome"];

function CaseStudyCard({ study }: { study: CaseStudy }) {
  const rows: { label: string; value: string }[] = [
    { label: "Business challenge", value: study.challenge },
    { label: "Inline Systems approach", value: study.approach },
    { label: "Implementation", value: study.implementation },
    { label: "Outcome", value: study.outcome },
  ];

  return (
    <article className="tone-blue tone-card flex h-full flex-col p-7 lg:p-8">
      <span className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-brand-strong">{study.industry}</span>
      <h3 className="text-h3 mt-5 text-[1.3rem]">{study.engagement}</h3>
      <p className="mt-2 text-sm font-medium text-ink/80">{study.client}</p>

      <div className="mt-6">
        <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-muted">Technology environment</p>
        <ul className="mt-3 flex flex-wrap gap-2">
          {study.environment.map((item) => (
            <li key={item} className="rounded-full border border-line px-3 py-1 text-xs text-ink/80">
              {item}
            </li>
          ))}
        </ul>
      </div>

      <dl className="mt-6 space-y-4 border-t border-line pt-6">
        {rows.map((row) => (
          <div key={row.label}>
            <dt className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-muted">{row.label}</dt>
            <dd className="mt-1 text-sm leading-relaxed text-ink/80">{row.value}</dd>
          </div>
        ))}
      </dl>
    </article>
  );
}

export default function CaseStudiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Case studies"
        title="From business challenge to operational outcome."
        description="Every engagement is documented the same way, so results can be compared and verified."
        breadcrumbs={[{ label: "Case Studies", href: "/case-studies/" }]}
      >
        <ol aria-label="Case study structure" className="flex flex-wrap items-center gap-2 text-xs text-muted">
          {structure.map((step, index) => (
            <li key={step} className="flex items-center gap-2">
              <span className="rounded-full border border-line bg-surface/60 px-3 py-1.5 font-medium text-ink/80">{step}</span>
              {index < structure.length - 1 && <span aria-hidden="true">→</span>}
            </li>
          ))}
        </ol>
      </PageHero>

      {caseStudies.length > 0 && (
        <section aria-labelledby="studies-heading" className="section">
          <div className="container-page">
            <SectionHeading id="studies-heading" eyebrow="Engagements" title="Selected engagements." />
            <ul className="mt-12 grid gap-5 lg:grid-cols-3">
              {caseStudies.map((study, index) => (
                <Reveal as="li" key={study.id} delay={(index % 3) * 80}>
                  <CaseStudyCard study={study} />
                </Reveal>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section aria-labelledby="clients-heading" className="section surface-alt">
        <div className="container-page grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              id="clients-heading"
              eyebrow="Clientele"
              title="Clients across industries."
              description="Organizations from banking and IT to manufacturing, retail and healthcare that Inline Systems has worked with."
            />
          </div>
          <Reveal delay={100} className="lg:col-span-7 lg:pt-10">
            <ClientGrid />
          </Reveal>
        </div>
      </section>

      <CTASection />
    </>
  );
}
