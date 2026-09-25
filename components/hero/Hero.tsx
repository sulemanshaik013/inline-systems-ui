import type { CSSProperties } from "react";
import { ButtonLink } from "@/components/buttons/ButtonLink";
import { InfrastructureVisualization } from "./InfrastructureVisualization";

const domains = [
  { label: "Cloud", tone: "tone-blue" },
  { label: "Data Center", tone: "tone-blue" },
  { label: "Networking", tone: "tone-blue" },
  { label: "Cybersecurity", tone: "tone-violet" },
  { label: "AI / ML", tone: "tone-violet" },
  { label: "Managed Infrastructure", tone: "tone-green" },
];

function riseDelay(ms: number): CSSProperties {
  return { "--rise-delay": `${ms}ms` } as CSSProperties;
}

export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="relative overflow-hidden pt-[72px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_55%_at_78%_40%,rgb(224_90_36/0.09),transparent_65%),radial-gradient(40%_45%_at_85%_95%,rgb(28_111_192/0.07),transparent_70%),linear-gradient(180deg,#fbfcfd,#ffffff)]"
      />
      <div aria-hidden="true" className="grid-backdrop pointer-events-none absolute inset-0" />

      <div className="container-page relative grid items-center gap-12 pb-14 pt-12 sm:pt-16 lg:min-h-[min(calc(100svh-72px),880px)] lg:grid-cols-12 lg:gap-6 lg:pb-20 lg:pt-10">
        <div className="lg:col-span-6 xl:col-span-6">
          <p className="eyebrow rise" style={riseDelay(0)}>
            Enterprise IT infrastructure &amp; managed services
          </p>
          <h1 id="hero-heading" className="text-display mt-7">
            <span className="rise block" style={riseDelay(80)}>
              Infrastructure
            </span>
            <span className="rise block" style={riseDelay(140)}>
              that powers
            </span>
            <span className="rise block" style={riseDelay(200)}>
              <span className="bg-gradient-to-r from-brand-strong to-brand bg-clip-text text-transparent">
                what&apos;s next.
              </span>
            </span>
          </h1>
          <p className="rise mt-7 max-w-xl text-lg leading-relaxed text-muted sm:text-xl" style={riseDelay(260)}>
            Enterprise infrastructure, cloud, cybersecurity and managed services engineered for a connected,
            intelligent future.
          </p>
          <div className="rise mt-10 flex flex-col gap-3 sm:flex-row sm:gap-4" style={riseDelay(340)}>
            <ButtonLink href="/solutions/">Explore Solutions</ButtonLink>
            <ButtonLink href="/contact/" variant="secondary">
              Talk to an Expert
            </ButtonLink>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[560px] lg:col-span-6 lg:max-w-none">
          <div className="rise" style={riseDelay(200)}>
            <InfrastructureVisualization />
          </div>
          <div
            aria-hidden="true"
            className="rise absolute bottom-[6%] right-0 hidden items-center gap-2.5 rounded-full border border-line bg-canvas px-4 py-2 text-xs font-medium text-ink/80 shadow-[0_12px_30px_-14px_rgb(15_23_32/0.3)] md:inline-flex"
            style={riseDelay(700)}
          >
            <span className="status-dot" />
            Managed operations · 24×7
          </div>
        </div>
      </div>

      <div className="relative border-y border-line bg-surface">
        <ul
          aria-label="Capability domains"
          className="container-page grid grid-cols-2 gap-x-6 gap-y-4 py-6 sm:grid-cols-3 lg:flex lg:justify-between"
        >
          {domains.map((domain) => (
            <li
              key={domain.label}
              className={`${domain.tone} flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-ink/70`}
            >
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-[rgb(var(--tone))]"
              />
              {domain.label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
