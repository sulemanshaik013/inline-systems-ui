import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/sections/ContactForm";
import { PageHero } from "@/components/sections/PageHero";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Contact",
  description:
    "Talk to Inline Systems about cloud, data center, networking, cybersecurity or managed IT services. Bengaluru office, phone and email.",
  path: "/contact/",
});

function MapPanel() {
  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-line bg-surface">
      <div aria-hidden="true" className="grid-backdrop absolute inset-0 [mask-image:none]" />
      <svg aria-hidden="true" viewBox="0 0 400 300" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice">
        <path d="M0 210 C80 190 140 230 220 200 S340 150 400 170" fill="none" stroke="#DCE2EA" strokeWidth="10" />
        <path d="M150 0 C160 80 190 140 200 150 S230 240 240 300" fill="none" stroke="#DCE2EA" strokeWidth="6" />
        <path d="M0 90 H400" stroke="#E6EAF0" strokeWidth="3" />
        <circle cx="200" cy="150" r="46" fill="rgb(224 90 36 / 0.1)" className="breathe" />
        <circle cx="200" cy="150" r="18" fill="rgb(224 90 36 / 0.2)" />
        <circle cx="200" cy="150" r="6" fill="#E05A24" />
      </svg>
      <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-4 rounded-xl border border-line bg-canvas/90 p-4 backdrop-blur">
        <div className="text-sm">
          <p className="font-semibold text-ink">Singasandra, Bengaluru</p>
          <p className="text-xs text-muted">Hosur Road, AECS Layout</p>
        </div>
        <a
          href={site.contact.mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-brand/40 px-4 py-2 text-xs font-semibold text-ink transition-colors hover:bg-brand-strong hover:text-white"
        >
          Open in Maps
          <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </div>
    </div>
  );
}

export default function ContactPage() {
  const details = [
    { icon: Mail, label: "Email", value: site.contact.email, href: `mailto:${site.contact.email}` },
    { icon: Phone, label: "Phone", value: site.contact.phone, href: site.contact.phoneHref },
  ];

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's talk about your infrastructure."
        description="Share a requirement, a challenge or an upcoming project. A specialist will respond to discuss next steps."
        breadcrumbs={[{ label: "Contact", href: "/contact/" }]}
      />

      <section aria-label="Contact options" className="section">
        <div className="container-page grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <h2 className="text-h3 text-2xl">Send an enquiry</h2>
            <p className="mt-2 text-muted">All fields are required unless marked optional.</p>
            <div className="mt-8 rounded-2xl border border-line bg-surface/50 p-6 sm:p-8">
              <ContactForm />
            </div>
          </div>

          <div className="space-y-8 lg:col-span-5">
            <div>
              <h2 className="text-h3 text-2xl">Bengaluru office</h2>
              <address className="mt-6 not-italic">
                <p className="flex gap-3 text-muted">
                  <MapPin aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-brand-strong" />
                  <span>
                    <span className="block text-ink">{site.legalName}</span>
                    {site.contact.addressLines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </span>
                </p>
                <ul className="mt-6 grid gap-3">
                  {details.map((detail) => (
                    <li key={detail.label}>
                      <a
                        href={detail.href}
                        className="group flex items-center justify-between gap-4 rounded-xl border border-line px-5 py-4 transition-colors hover:border-brand/50"
                      >
                        <span className="flex items-center gap-3">
                          <detail.icon aria-hidden="true" className="h-4 w-4 text-brand-strong" />
                          <span>
                            <span className="block text-xs text-muted">{detail.label}</span>
                            <span className="block break-all text-ink">{detail.value}</span>
                          </span>
                        </span>
                        <ArrowUpRight aria-hidden="true" className="h-4 w-4 text-muted transition-colors group-hover:text-brand-strong" />
                      </a>
                    </li>
                  ))}
                </ul>
              </address>
            </div>
            <MapPanel />
          </div>
        </div>
      </section>
    </>
  );
}
