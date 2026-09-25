import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { footerGroups } from "@/data/navigation";
import { site } from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id="site-footer" className="surface-dark relative overflow-hidden">
      <div className="container-page grid gap-14 py-16 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-3">
          <Logo withTagline />
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-[#a3adba]">
            Enterprise infrastructure, cloud, cybersecurity and managed services, designed, integrated and operated
            from Bengaluru since {site.foundingYear}.
          </p>
          <p className="mt-6 inline-flex items-center gap-2.5 rounded-full border border-white/15 px-3.5 py-1.5 text-xs font-medium text-[#a3adba]">
            <span className="status-dot" aria-hidden="true" />
            24×7 managed operations
          </p>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-6">
          {footerGroups.map((group) => (
            <div key={group.title}>
              <h2 className="font-body text-xs font-semibold uppercase tracking-[0.18em] text-white">{group.title}</h2>
              <ul className="mt-5 space-y-3">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm text-[#a3adba] transition-colors hover:text-white">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <address className="not-italic lg:col-span-3">
          <h2 className="font-body text-xs font-semibold uppercase tracking-[0.18em] text-white">Bengaluru office</h2>
          <ul className="mt-5 space-y-4 text-sm text-[#a3adba]">
            <li className="flex gap-3">
              <MapPin aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
              <span>
                {site.contact.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </span>
            </li>
            <li>
              <a href={site.contact.phoneHref} className="flex gap-3 transition-colors hover:text-white">
                <Phone aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                {site.contact.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.contact.email}`} className="flex gap-3 break-all transition-colors hover:text-white">
                <Mail aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                {site.contact.email}
              </a>
            </li>
          </ul>
        </address>
      </div>

      <div className="container-page">
        <div className="h-px bg-white/10" />
        <div className="flex flex-col gap-3 py-8 text-xs text-[#a3adba] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.legalName}. All rights reserved.
          </p>
          <p>Modern enterprise infrastructure, engineered with intelligence.</p>
        </div>
      </div>
    </footer>
  );
}
