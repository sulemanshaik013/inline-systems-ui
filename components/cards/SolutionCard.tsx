import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Solution } from "@/data/solutions";

type SolutionCardProps = {
  solution: Solution;
  index: number;
};

export function SolutionCard({ solution, index }: SolutionCardProps) {
  const Icon = solution.icon;
  return (
    <article className={`tone-${solution.tone} tone-card flex h-full flex-col p-7 lg:p-8`}>
      <div className="flex items-start justify-between">
        <span className="tone-icon" data-motion={solution.tone === "violet" ? "shield" : undefined}>
          <Icon aria-hidden="true" className="h-5 w-5" strokeWidth={1.6} />
        </span>
        <span className="text-xs font-medium tabular-nums text-muted" aria-hidden="true">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      <h2 className="text-h3 mt-8 text-[1.35rem]">
        <Link href={`/solutions/${solution.slug}/`} className="stretched-link focus-visible:outline-none">
          {solution.title}
        </Link>
      </h2>
      <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{solution.summary}</p>

      <dl className="mt-8 grid gap-4 border-t border-line pt-6 text-sm">
        <div>
          <dt className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-muted">Business problem</dt>
          <dd className="mt-1.5 leading-relaxed text-ink/85">{solution.problem}</dd>
        </div>
        <div>
          <dt className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-muted">Intended outcome</dt>
          <dd className="mt-1.5 leading-relaxed text-ink/85">{solution.outcome}</dd>
        </div>
      </dl>

      <span className="mt-auto flex items-center gap-2 pt-8 text-sm font-semibold text-ink/80" aria-hidden="true">
        Explore solution
        <ArrowRight className="tone-arrow h-4 w-4" />
      </span>
    </article>
  );
}
