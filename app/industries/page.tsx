import Link from "next/link";
import { Reveal } from "@/components/animations/Reveal";
import { IndustryCard } from "@/components/cards/IndustryCard";
import { CTASection } from "@/components/sections/CTASection";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { industries } from "@/data/industries";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Industries",
  description:
    "Infrastructure designed for BFSI, healthcare, manufacturing, retail and e-commerce, IT and software, education, and media and entertainment.",
  path: "/industries/",
});

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title="Technology engineered for your industry."
        description="Regulation, uptime expectations, data sensitivity and scale differ by sector. The infrastructure should reflect that."
        breadcrumbs={[{ label: "Industries", href: "/industries/" }]}
      />

      <section aria-label="Industries served" className="section">
        <div className="container-page">
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {industries.map((industry, index) => (
              <Reveal as="li" key={industry.slug} delay={(index % 4) * 70}>
                <IndustryCard industry={industry} />
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="matrix-heading" className="section surface-alt">
        <div className="container-page">
          <SectionHeading
            id="matrix-heading"
            eyebrow="Requirements by sector"
            title="How infrastructure priorities differ."
            description="The same building blocks are weighted differently in each sector."
          />
          <Reveal className="mt-12 overflow-hidden rounded-2xl border border-ink/10 bg-white lg:mt-16">
            <table className="w-full border-collapse text-left text-sm">
              <caption className="sr-only">Top infrastructure priorities for each industry</caption>
              <thead className="hidden bg-ink text-white md:table-header-group">
                <tr>
                  <th scope="col" className="px-6 py-4 font-semibold">
                    Industry
                  </th>
                  <th scope="col" className="px-6 py-4 font-semibold">
                    Priority 1
                  </th>
                  <th scope="col" className="px-6 py-4 font-semibold">
                    Priority 2
                  </th>
                  <th scope="col" className="px-6 py-4 font-semibold">
                    Priority 3
                  </th>
                </tr>
              </thead>
              <tbody>
                {industries.map((industry) => (
                  <tr
                    key={industry.slug}
                    className="block border-t border-ink/10 px-6 py-5 first:border-t-0 transition-colors hover:bg-canvas md:table-row md:p-0"
                  >
                    <th scope="row" className="block pb-3 font-heading text-base font-semibold text-ink md:table-cell md:px-6 md:py-5">
                      <Link href={`/industries/${industry.slug}/`} className="hover:text-iris">
                        {industry.name}
                      </Link>
                    </th>
                    {industry.priorities.map((priority) => (
                      <td key={priority.title} className="block py-1 align-top md:table-cell md:px-6 md:py-5">
                        <span className="font-medium text-ink">{priority.title}</span>
                        <span className="mt-1 hidden text-muted lg:block">{priority.detail}</span>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
        </div>
      </section>

      <CTASection title="Discuss the requirements of your sector." />
    </>
  );
}
