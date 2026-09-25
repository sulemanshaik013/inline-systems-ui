import { ButtonLink } from "@/components/buttons/ButtonLink";
import { Reveal } from "@/components/animations/Reveal";

type CTASectionProps = {
  title?: string;
  subtitle?: string;
  actionLabel?: string;
  href?: string;
};

export function CTASection({
  title = "Ready to engineer your next infrastructure?",
  subtitle = "Let's build what's next.",
  actionLabel = "Start a Conversation",
  href = "/contact/",
}: CTASectionProps) {
  return (
    <section aria-labelledby="cta-heading" className="surface-brand relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_90%_at_90%_0%,rgb(255_255_255/0.16),transparent_60%),radial-gradient(45%_70%_at_0%_100%,rgb(140_198_63/0.28),transparent_65%)]"
      />
      <div aria-hidden="true" className="grid-backdrop pointer-events-none absolute inset-0" />

      <div className="container-page relative py-24 lg:py-32">
        <Reveal>
          <p className="eyebrow">Next step</p>
          <h2
            id="cta-heading"
            className="mt-6 max-w-5xl font-heading text-[clamp(2.4rem,6.5vw,5.25rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-white"
          >
            {title}
          </h2>
        </Reveal>

        <div aria-hidden="true" className="relative mt-12 h-px overflow-hidden bg-white/30 lg:mt-16">
          <span className="line-travel absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white to-transparent" />
        </div>

        <Reveal delay={120} className="mt-10 flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-heading text-xl font-medium text-white/90 sm:text-2xl">{subtitle}</p>
          <ButtonLink href={href} variant="light" className="self-start sm:self-auto">
            {actionLabel}
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
