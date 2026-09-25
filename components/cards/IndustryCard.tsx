import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Industry } from "@/data/industries";

type IndustryCardProps = {
  industry: Industry;
};

export function IndustryCard({ industry }: IndustryCardProps) {
  const Icon = industry.icon;
  return (
    <article className="tone-blue tone-card group flex h-full min-h-[190px] sm:min-h-[220px] flex-col overflow-hidden p-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-within:opacity-100"
      >
        <div className="grid-backdrop absolute inset-0" />
        <Icon className="absolute -bottom-6 -right-6 h-36 w-36 text-sky/[0.08]" strokeWidth={1} />
      </div>
      <div className="flex items-start justify-between">
        <span className="tone-icon">
          <Icon aria-hidden="true" className="h-5 w-5" strokeWidth={1.6} />
        </span>
        <ArrowUpRight aria-hidden="true" className="tone-arrow h-5 w-5 text-muted" />
      </div>
      <h3 className="text-h3 mt-auto pt-10">
        <Link href={`/industries/${industry.slug}/`} className="stretched-link focus-visible:outline-none">
          {industry.name}
        </Link>
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{industry.summary}</p>
    </article>
  );
}
