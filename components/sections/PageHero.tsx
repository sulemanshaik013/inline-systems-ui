import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import type { Tone } from "@/lib/site";

type Crumb = { label: string; href: string };

type PageHeroProps = {
  eyebrow: string;
  title: ReactNode;
  description: ReactNode;
  breadcrumbs?: Crumb[];
  tone?: Tone;
  children?: ReactNode;
};

function SignalGraphic() {
  return (
    <svg aria-hidden="true" viewBox="0 0 420 420" className="h-full w-full">
      {[70, 120, 170].map((radius, index) => (
        <circle
          key={radius}
          cx="210"
          cy="210"
          r={radius}
          fill="none"
          style={{ stroke: "rgb(var(--tone))" }}
          strokeOpacity={0.28 - index * 0.07}
          strokeDasharray={index === 1 ? "2 8" : undefined}
          className={index === 1 ? "orbit" : undefined}
        />
      ))}
      <path d="M40 210 H380 M210 40 V380" stroke="#D5DCE5" />
      <path d="M40 210 H380" style={{ stroke: "rgb(var(--tone))" }} strokeOpacity="0.6" className="flow-line" />
      {[
        [210, 40],
        [380, 210],
        [210, 380],
        [40, 210],
        [330, 90],
        [90, 330],
      ].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="4" fill="#FFFFFF" style={{ stroke: "rgb(var(--tone))" }} />
      ))}
      <circle cx="210" cy="210" r="26" fill="#FFFFFF" style={{ stroke: "rgb(var(--tone))" }} />
      <circle cx="210" cy="210" r="6" fill="#E05A24" />
    </svg>
  );
}

export function PageHero({ eyebrow, title, description, breadcrumbs, tone = "blue", children }: PageHeroProps) {
  return (
    <section className={`tone-${tone} relative overflow-hidden border-b border-line pt-[72px]`}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_70%_at_85%_30%,rgb(var(--tone)/0.08),transparent_65%)]"
      />
      <div aria-hidden="true" className="grid-backdrop pointer-events-none absolute inset-0" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-16 hidden h-[460px] w-[460px] opacity-90 md:block lg:right-0"
      >
        <SignalGraphic />
      </div>

      <div className="container-page relative pb-16 pt-14 sm:pb-20 lg:pb-28 lg:pt-24">
        {breadcrumbs && (
          <nav aria-label="Breadcrumb" className="rise mb-8">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs text-muted">
              <li>
                <Link href="/" className="hover:text-ink">
                  Home
                </Link>
              </li>
              {breadcrumbs.map((crumb, index) => (
                <li key={crumb.href} className="flex items-center gap-1.5">
                  <ChevronRight aria-hidden="true" className="h-3 w-3" />
                  {index === breadcrumbs.length - 1 ? (
                    <span aria-current="page" className="text-ink/80">
                      {crumb.label}
                    </span>
                  ) : (
                    <Link href={crumb.href} className="hover:text-ink">
                      {crumb.label}
                    </Link>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}
        <p className="eyebrow rise" style={{ color: "rgb(var(--tone))" }}>
          {eyebrow}
        </p>
        <h1 className="rise mt-6 max-w-4xl font-heading text-[clamp(2.4rem,5.4vw,4.4rem)] font-semibold leading-[1.04] tracking-[-0.035em]">
          {title}
        </h1>
        <p className="rise mt-6 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">{description}</p>
        {children && <div className="rise mt-10">{children}</div>}
      </div>
    </section>
  );
}
