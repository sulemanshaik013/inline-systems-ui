import { Reveal } from "@/components/animations/Reveal";
import { ButtonLink } from "@/components/buttons/ButtonLink";
import { SolutionCard } from "@/components/cards/SolutionCard";
import { CTASection } from "@/components/sections/CTASection";
import { PageHero } from "@/components/sections/PageHero";
import { solutions } from "@/data/solutions";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Solutions",
  description:
    "Data center, cloud transformation, cybersecurity and compliance, digital workplace, business continuity and AI/automation solutions from Inline Systems.",
  path: "/solutions/",
});

const method = [
  { label: "Business problem", detail: "What is at risk, slowing the business or costing too much." },
  { label: "Technology approach", detail: "How the relevant layers are assessed, designed, integrated and run." },
  { label: "Business outcome", detail: "The state the environment is designed to reach." },
];

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Solutions"
        title="Solutions that start with the business problem."
        description="Each solution combines services across the stack to address a specific challenge, from the data center core to intelligent operations."
        breadcrumbs={[{ label: "Solutions", href: "/solutions/" }]}
        tone="violet"
      >
        <ButtonLink href="/contact/">Talk to an Expert</ButtonLink>
      </PageHero>

      <section aria-label="How solutions are structured" className="border-b border-line bg-surface">
        <ol className="container-page grid gap-8 py-10 md:grid-cols-3 md:gap-0">
          {method.map((step, index) => (
            <li key={step.label} className="relative md:px-8 md:first:pl-0">
              {index > 0 && <span aria-hidden="true" className="absolute inset-y-1 left-0 hidden w-px bg-line md:block" />}
              <p className="flex items-center gap-3 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-brand-strong">
                <span className="tabular-nums text-muted">{String(index + 1).padStart(2, "0")}</span>
                {step.label}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted">{step.detail}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-label="Solution portfolio" className="section">
        <div className="container-page">
          <ul className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {solutions.map((solution, index) => (
              <Reveal as="li" key={solution.slug} delay={(index % 3) * 80}>
                <SolutionCard solution={solution} index={index} />
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <CTASection />
    </>
  );
}
