import type { Tone } from "@/lib/site";

type MetricCardProps = {
  label: string;
  title: string;
  description: string;
  tone: Tone;
};

export function MetricCard({ label, title, description, tone }: MetricCardProps) {
  return (
    <article className={`tone-${tone} group relative border-t border-ink/15 pt-8`}>
      <span
        aria-hidden="true"
        className="absolute -top-px left-0 h-0.5 w-12 bg-[rgb(var(--tone))] transition-[width] duration-500 ease-out-soft group-hover:w-full"
      />
      <p className="font-heading text-[clamp(2rem,3.4vw,2.75rem)] font-semibold leading-none tracking-[-0.035em] text-ink">
        {label}
      </p>
      <h3 className="mt-3 font-heading text-lg font-semibold text-ink">{title}</h3>
      <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{description}</p>
    </article>
  );
}
