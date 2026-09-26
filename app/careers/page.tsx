import { Briefcase, Layers, MapPin, Network, Server, ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { ButtonLink } from "@/components/buttons/ButtonLink";
import { CTASection } from "@/components/sections/CTASection";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { openRoles } from "@/data/careers";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Careers",
  description: "Build a career in enterprise infrastructure at Inline Systems in Bengaluru. View open positions and apply.",
  path: "/careers/",
});

const reasons = [
  {
    icon: Layers,
    title: "The full stack",
    detail: "Work across cloud, data center, networking, security and operations rather than a single silo.",
  },
  {
    icon: Network,
    title: "Multi-vendor exposure",
    detail: "Engage with platforms from many of the major infrastructure OEMs in real enterprise environments.",
  },
  {
    icon: ShieldCheck,
    title: "Work that matters",
    detail: "Keep business-critical systems available, secure and performing for the organizations that rely on them.",
  },
  {
    icon: Server,
    title: "Build and operate",
    detail: "See environments through from design and integration to 24×7 operations.",
  },
];

const culture = ["Precision over shortcuts", "Ownership of outcomes", "Learning across technologies", "Clear, honest communication"];

function applyHref(role: string): string {
  return `mailto:${site.contact.email}?subject=${encodeURIComponent(`Application: ${role}`)}`;
}

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Engineer the infrastructure enterprises run on."
        description="Join a Bengaluru team that designs, integrates and operates enterprise technology environments."
        breadcrumbs={[{ label: "Careers", href: "/careers/" }]}
        tone="green"
      >
        <ButtonLink href="#open-positions">View open positions</ButtonLink>
      </PageHero>

      <section aria-labelledby="why-work-heading" className="section">
        <div className="container-page">
          <SectionHeading id="why-work-heading" eyebrow="Why Inline Systems" title="Why work with us." />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {reasons.map((reason, index) => (
              <Reveal as="li" key={reason.title} delay={index * 70} className="tone-blue tone-card p-7">
                <span className="tone-icon">
                  <reason.icon aria-hidden="true" className="h-5 w-5" strokeWidth={1.6} />
                </span>
                <h3 className="text-h3 mt-8">{reason.title}</h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{reason.detail}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="culture-heading" className="section surface-alt">
        <div className="container-page grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHeading
              id="culture-heading"
              eyebrow="Technology culture"
              title="How we work."
              description="Enterprise infrastructure leaves little room for guesswork. We value engineers who are careful, curious and accountable."
            />
          </div>
          <ul className="grid content-start gap-px overflow-hidden rounded-2xl border border-ink/10 bg-ink/10 sm:grid-cols-2 lg:col-span-6 lg:mt-10">
            {culture.map((value, index) => (
              <Reveal as="li" key={value} delay={index * 60} className="bg-white p-6">
                <span className="text-xs font-semibold tabular-nums text-brand-strong">{String(index + 1).padStart(2, "0")}</span>
                <p className="mt-3 font-heading text-lg font-semibold text-ink">{value}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section id="open-positions" aria-labelledby="positions-heading" className="section scroll-mt-20">
        <div className="container-page">
          <SectionHeading
            id="positions-heading"
            eyebrow="Career opportunities"
            title="Open positions."
            description={`Send your CV to ${site.contact.email} with the role in the subject line.`}
          />
          <ul className="mt-12 divide-y divide-line border-y border-line">
            {openRoles.map((role) => (
              <Reveal as="li" key={role.title}>
                <article className="tone-green group grid gap-5 py-8 transition-colors md:grid-cols-12 md:items-start">
                  <div className="md:col-span-6">
                    <h3 className="text-h3 text-xl">{role.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{role.summary}</p>
                    {role.requirements && (
                      <ul className="mt-4 grid gap-1.5 text-sm text-ink/80">
                        {role.requirements.map((requirement) => (
                          <li key={requirement} className="flex gap-2.5">
                            <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-leaf" />
                            {requirement}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                  <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted md:col-span-4">
                    <li className="flex items-center gap-2">
                      <MapPin aria-hidden="true" className="h-4 w-4 text-leaf" />
                      {role.location}
                    </li>
                    <li className="flex items-center gap-2">
                      <Briefcase aria-hidden="true" className="h-4 w-4 text-leaf" />
                      {role.experience}
                    </li>
                  </ul>
                  <div className="md:col-span-2 md:text-right">
                    <ButtonLink href={applyHref(role.title)} variant="secondary" external className="!px-5 !py-2.5 text-sm">
                      Apply
                      <span className="sr-only"> for {role.title}</span>
                    </ButtonLink>
                  </div>
                </article>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <CTASection
        title="Don't see the right role?"
        subtitle="Send us your profile for future openings."
        actionLabel="Send your profile"
        href={`mailto:${site.contact.email}?subject=${encodeURIComponent("Career enquiry")}`}
      />
    </>
  );
}
