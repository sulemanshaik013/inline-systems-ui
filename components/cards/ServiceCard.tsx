import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { ArrowRight } from "lucide-react";
import type { Tone } from "@/lib/site";

type ServiceCardProps = {
  title: string;
  description: string;
  href: string;
  tone: Tone;
  icon: LucideIcon;
  index?: number;
  headingLevel?: "h2" | "h3";
};

export function ServiceCard({ title, description, href, tone, icon: Icon, index, headingLevel = "h3" }: ServiceCardProps) {
  const Heading = headingLevel;
  return (
    <article className={`tone-${tone} tone-card flex h-full flex-col p-7`}>
      <div className="flex items-start justify-between">
        <span className="tone-icon" data-motion={tone === "violet" ? "shield" : undefined}>
          <Icon aria-hidden="true" className="h-5 w-5" strokeWidth={1.6} />
        </span>
        {tone === "green" ? (
          <span className="op-indicator inline-flex items-center gap-2 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-leaf">
            <span className="status-dot" aria-hidden="true" />
            Operational
          </span>
        ) : (
          index !== undefined && (
            <span className="text-xs font-medium tabular-nums text-muted" aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
          )
        )}
      </div>
      <Heading className="text-h3 mt-10">
        <Link href={href} className="stretched-link focus-visible:outline-none">
          {title}
        </Link>
      </Heading>
      <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{description}</p>
      <span className="mt-auto flex items-center gap-2 pt-8 text-sm font-semibold text-ink/80" aria-hidden="true">
        Learn more
        <ArrowRight className="tone-arrow h-4 w-4" />
      </span>
    </article>
  );
}
