import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: `${site.url}/` },
};

export default function HomePage() {
  return (
    <section className="section">
      <div className="container-page">
        <h1 className="text-display">{site.tagline}</h1>
        <p className="mt-6 max-w-2xl text-lg text-muted">{site.description}</p>
      </div>
    </section>
  );
}
