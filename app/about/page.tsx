import Image from "next/image";
import { Reveal } from "@/components/animations/Reveal";
import { MetricCard } from "@/components/cards/MetricCard";
import { ServiceCard } from "@/components/cards/ServiceCard";
import { Credentials } from "@/components/sections/Credentials";
import { CTASection } from "@/components/sections/CTASection";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { company, type Leader } from "@/data/company";
import { capabilities, differentiators } from "@/data/home";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "About Us",
  description:
    "Inline Systems India Pvt Ltd is a Bengaluru-based system integrator, established in 2020, specializing in data center infrastructure solutions and managed IT services.",
  path: "/about/",
});

const facts = [
  { label: "Established", value: site.foundingYear },
  { label: "Headquarters", value: "Bengaluru, India" },
  { label: "Focus", value: "Data center infrastructure & managed IT services" },
  { label: "Model", value: "Solutions, technology resale & support services" },
];

function initials(name: string): string {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

function LeaderCard({ leader }: { leader: Leader }) {
  return (
    <article className="tone-brand tone-card h-full overflow-hidden">
      <div className="relative aspect-[4/3] bg-surface">
        {leader.photo ? (
          <Image src={leader.photo} alt={leader.name} fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover" />
        ) : (
          <span
            aria-hidden="true"
            className="absolute inset-0 grid place-items-center font-heading text-4xl font-semibold text-brand-strong/70"
          >
            {initials(leader.name)}
          </span>
        )}
      </div>
      <div className="p-6">
        <h3 className="text-h3">{leader.name}</h3>
        <p className="mt-1 text-sm font-medium text-brand-strong">{leader.title}</p>
        {leader.bio && <p className="mt-3 text-sm leading-relaxed text-muted">{leader.bio}</p>}
      </div>
    </article>
  );
}

export default function AboutPage() {
  const statements = [
    { label: "Mission", text: company.mission },
    { label: "Vision", text: company.vision },
  ].filter((statement) => statement.text.trim().length > 0);
  const hasLeadership = company.leadership.length > 0;

  return (
    <>
      <PageHero
        eyebrow="About Inline Systems"
        title="A system integrator built around enterprise infrastructure."
        description={`${site.legalName}, established in ${site.foundingYear}, specializes in data center infrastructure solutions and managed IT services.`}
        breadcrumbs={[{ label: "About", href: "/about/" }]}
      />

      <section aria-labelledby="overview-heading" className="section">
        <div className="container-page grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading
              id="overview-heading"
              eyebrow="Company overview"
              title="Modernize, secure and scale enterprise IT."
            />
            <Reveal className="mt-8 space-y-5 text-lg leading-relaxed text-muted">
              <p>
                We help enterprises modernize, secure and scale their IT environments through infrastructure
                solutions, technology resale and support services.
              </p>
              <p>
                Our work spans cloud transformation, data center virtualization, cybersecurity, AI/ML readiness and
                managed services, from network design and implementation through to platforms such as AIX, SUSE and
                SAP, and end-to-end IT operations consulting.
              </p>
              <p>
                Our portfolio spans data center infrastructure from IBM, Lenovo, HPE, HP Inc., NetApp, Hitachi, VMware,
                Omnissa, Cisco and Aruba, with cloud solutions on AWS, Microsoft Azure, Google Cloud and IBM Cloud.
              </p>
              <p>
                We have worked with organizations from banking and IT to manufacturing and retail, including Karnataka
                Bank, Biocon and Titan, and bring the same commitment to startups and large enterprises alike.
              </p>
            </Reveal>
          </div>
          <Reveal delay={120} as="dl" className="grid gap-px self-start overflow-hidden rounded-2xl border border-line bg-line lg:col-span-5">
            {facts.map((fact) => (
              <div key={fact.label} className="bg-surface p-6">
                <dt className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-muted">{fact.label}</dt>
                <dd className="mt-2 font-heading text-lg font-semibold text-ink">{fact.value}</dd>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {statements.length > 0 && (
        <section aria-labelledby="mission-heading" className="section surface-alt border-y border-line">
          <div className="container-page">
            <SectionHeading id="mission-heading" eyebrow="Mission & vision" title="What drives the company." />
            <div className={`mt-12 grid gap-5 ${statements.length > 1 ? "md:grid-cols-2" : ""}`}>
              {statements.map((statement, index) => (
                <Reveal key={statement.label} delay={index * 80} className="tone-brand tone-card p-8 lg:p-10">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-strong">{statement.label}</p>
                  <p className="mt-5 font-heading text-xl font-medium leading-snug text-ink">{statement.text}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <section
        aria-labelledby="about-capabilities-heading"
        className={`section ${statements.length > 0 ? "" : "border-t border-line"}`}
      >
        <div className="container-page">
          <SectionHeading
            id="about-capabilities-heading"
            eyebrow="Capabilities"
            title="Across the full infrastructure stack."
          />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {capabilities.map((capability, index) => (
              <Reveal as="li" key={capability.title} delay={(index % 3) * 80}>
                <ServiceCard {...capability} index={index} />
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="why-about-heading" className="section surface-alt">
        <div className="container-page">
          <SectionHeading id="why-about-heading" eyebrow="Why Inline Systems" title="Built around business outcomes." />
          <ul className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {differentiators.map((item, index) => (
              <Reveal as="li" key={item.label} delay={index * 80}>
                <MetricCard {...item} />
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {hasLeadership && (
        <section aria-labelledby="leadership-heading" className="section">
          <div className="container-page">
            <SectionHeading id="leadership-heading" eyebrow="Leadership" title="The team behind Inline Systems." />
            <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {company.leadership.map((leader, index) => (
                <Reveal as="li" key={leader.name} delay={(index % 3) * 80}>
                  <LeaderCard leader={leader} />
                </Reveal>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section
        aria-labelledby="certifications-heading"
        className={`section border-t border-line ${hasLeadership ? "surface-alt" : ""}`}
      >
        <div className="container-page grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              id="certifications-heading"
              eyebrow="Credentials"
              title="Partner credentials."
              description="Inline Systems is a registered business partner of leading OEMs, with multi-platform, multi-vendor certified engineers."
            />
          </div>
          <Reveal delay={100} className="space-y-5 lg:col-span-7 lg:pt-10">
            <Credentials />
            {company.certifications.length > 0 && (
              <ul className="grid gap-3 sm:grid-cols-2">
                {company.certifications.map((certification) => (
                  <li key={certification.name} className="rounded-2xl border border-line bg-white p-5">
                    <p className="font-heading font-semibold text-ink">{certification.name}</p>
                    {certification.detail && <p className="mt-1 text-sm text-muted">{certification.detail}</p>}
                  </li>
                ))}
              </ul>
            )}
          </Reveal>
        </div>
      </section>

      <CTASection />
    </>
  );
}
