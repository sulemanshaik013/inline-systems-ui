import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { CTASection } from "@/components/sections/CTASection";
import { PageHero } from "@/components/sections/PageHero";
import { articles, type Article } from "@/data/insights";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Insights",
  description: "Perspectives from Inline Systems on cloud, cybersecurity, data center and managed infrastructure.",
  path: "/insights/",
});

const tracks = [
  { name: "Cloud & Hybrid IT", detail: "Workload placement, migration and hybrid operations.", tone: "blue" },
  { name: "Cybersecurity", detail: "Exposure, controls and compliance across the estate.", tone: "violet" },
  { name: "Data Center", detail: "Compute, storage, virtualization and lifecycle planning.", tone: "blue" },
  { name: "Managed Operations", detail: "Running infrastructure reliably around the clock.", tone: "green" },
] as const;

const dateFormat = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric" });

function ArticleCard({ article }: { article: Article }) {
  const external = article.href.startsWith("http");
  return (
    <article className="tone-brand tone-card flex h-full flex-col p-7">
      <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold uppercase tracking-[0.14em] text-brand-strong">
        {article.topic}
        <span aria-hidden="true" className="h-1 w-1 rounded-full bg-muted/50" />
        <time dateTime={article.date} className="text-muted">
          {dateFormat.format(new Date(article.date))}
        </time>
      </p>
      <h2 className="text-h3 mt-5">
        <a
          href={article.href}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
          className="stretched-link focus-visible:outline-none"
        >
          {article.title}
        </a>
      </h2>
      <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{article.summary}</p>
      <div className="mt-auto flex items-center justify-between pt-8 text-sm">
        <span className="text-ink/70">{article.author}</span>
        <ArrowUpRight aria-hidden="true" className="tone-arrow h-4 w-4 text-muted" />
      </div>
    </article>
  );
}

export default function InsightsPage() {
  return (
    <>
      <PageHero
        eyebrow="Insights"
        title="Perspectives on enterprise infrastructure."
        description="Practical thinking on designing, securing and operating enterprise technology environments."
        breadcrumbs={[{ label: "Insights", href: "/insights/" }]}
      />

      <section aria-label={articles.length > 0 ? "Articles" : "Insight topics"} className="section">
        <div className="container-page">
          {articles.length > 0 ? (
            <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {articles.map((article, index) => (
                <Reveal as="li" key={article.href} delay={(index % 3) * 70}>
                  <ArticleCard article={article} />
                </Reveal>
              ))}
            </ul>
          ) : (
            <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {tracks.map((track, index) => (
                <Reveal as="li" key={track.name} delay={index * 70} className={`tone-${track.tone} tone-card p-7`}>
                  <span aria-hidden="true" className="block h-2 w-2 rounded-full bg-[rgb(var(--tone))]" />
                  <h2 className="text-h3 mt-8">{track.name}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{track.detail}</p>
                </Reveal>
              ))}
            </ul>
          )}
        </div>
      </section>

      <CTASection title="Have a question about your infrastructure?" actionLabel="Talk to an Expert" />
    </>
  );
}
