import { Reveal } from "@/components/animations/Reveal";
import { SectionHeading } from "./SectionHeading";

const stages = [
  { title: "Assess", detail: "Understand the current environment, dependencies, risks and business requirements." },
  { title: "Design", detail: "Architect a solution across the layers involved, with the vendors that fit the requirement." },
  { title: "Integrate", detail: "Supply, deploy, migrate and validate with controlled change and documentation." },
  { title: "Operate", detail: "Run the environment through 24×7 managed services, or hand over to in-house teams." },
];

export function EngagementModel() {
  return (
    <section aria-labelledby="engagement-heading" className="section surface-alt">
      <div className="container-page">
        <SectionHeading
          id="engagement-heading"
          eyebrow="Engagement model"
          title="From assessment to operations."
          description="The same lifecycle applies whether the engagement is a single project or a long-term managed service."
        />
        <ol className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-ink/10 bg-ink/10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {stages.map((stage, index) => (
            <Reveal as="li" key={stage.title} delay={index * 80} className="group relative bg-canvas p-7 lg:p-8">
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-brand to-lime transition-transform duration-500 group-hover:scale-x-100"
              />
              <span className="text-xs font-semibold tabular-nums tracking-[0.18em] text-brand-strong">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-6 font-heading text-xl font-semibold text-ink">{stage.title}</h3>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{stage.detail}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
