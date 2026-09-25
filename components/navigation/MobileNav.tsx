"use client";

import Link from "next/link";
import { useState, type CSSProperties } from "react";
import { ArrowRight, Mail, Phone, Plus } from "lucide-react";
import { megaMenus, primaryLinks } from "@/data/navigation";
import { site } from "@/lib/site";

type MobileNavProps = {
  open: boolean;
  onNavigate: () => void;
};

function staggerStyle(index: number): CSSProperties {
  return { transitionDelay: `${80 + index * 45}ms` };
}

export function MobileNav({ open, onNavigate }: MobileNavProps) {
  const [expanded, setExpanded] = useState<string | null>(null);

  const itemClass = `transition-[opacity,transform] duration-500 ease-out-soft ${
    open ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
  }`;

  return (
    <div
      id="mobile-nav"
      inert={!open}
      className={`fixed inset-x-0 bottom-0 top-[72px] z-40 overflow-y-auto bg-canvas transition-[opacity,visibility] duration-300 lg:hidden ${
        open ? "visible opacity-100" : "invisible opacity-0"
      }`}
    >
      <div className="grid-backdrop pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <nav aria-label="Mobile" className="container-page relative flex min-h-full flex-col pb-10 pt-6">
        <ul className="divide-y divide-line border-y border-line">
          {megaMenus.map((menu, index) => {
            const isOpen = expanded === menu.id;
            return (
              <li key={menu.id} className={itemClass} style={staggerStyle(index)}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`mobile-${menu.id}`}
                  onClick={() => setExpanded(isOpen ? null : menu.id)}
                  className="flex w-full items-center justify-between py-5 text-left font-heading text-2xl font-semibold text-ink"
                >
                  {menu.label}
                  <Plus
                    aria-hidden="true"
                    className={`h-5 w-5 text-brand-strong transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}
                  />
                </button>
                <div
                  id={`mobile-${menu.id}`}
                  hidden={!isOpen}
                  className="pb-6"
                >
                  <div className="grid gap-6 sm:grid-cols-2">
                    {menu.groups.map((group) => (
                      <div key={group.title} className={`tone-${group.tone ?? "blue"}`}>
                        <p className="flex items-center gap-2 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-muted">
                          <span className="h-1.5 w-1.5 rounded-full bg-[rgb(var(--tone))]" aria-hidden="true" />
                          {group.title}
                        </p>
                        <ul className="mt-2">
                          {group.links.map((link) => (
                            <li key={link.label}>
                              <Link href={link.href} onClick={onNavigate} className="block py-2 text-base text-ink/85">
                                {link.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                  <Link
                    href={menu.href}
                    onClick={onNavigate}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-strong"
                  >
                    View all {menu.label.toLowerCase()} <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </Link>
                </div>
              </li>
            );
          })}
          {primaryLinks.map((link, index) => (
            <li key={link.href} className={itemClass} style={staggerStyle(index + megaMenus.length)}>
              <Link
                href={link.href}
                onClick={onNavigate}
                className="flex items-center justify-between py-5 font-heading text-2xl font-semibold text-ink"
              >
                {link.label}
                <ArrowRight aria-hidden="true" className="h-5 w-5 text-muted" />
              </Link>
            </li>
          ))}
        </ul>

        <div className={`mt-auto pt-10 ${itemClass}`} style={staggerStyle(7)}>
          <Link
            href="/contact/"
            onClick={onNavigate}
            className="flex items-center justify-between rounded-2xl bg-brand-strong px-6 py-5 font-heading text-lg font-semibold text-white"
          >
            Talk to an expert
            <ArrowRight aria-hidden="true" className="h-5 w-5" />
          </Link>
          <div className="mt-6 grid gap-3 text-sm text-muted sm:grid-cols-2">
            <a href={`mailto:${site.contact.email}`} className="flex items-center gap-3 py-1">
              <Mail aria-hidden="true" className="h-4 w-4 text-brand-strong" />
              {site.contact.email}
            </a>
            <a href={site.contact.phoneHref} className="flex items-center gap-3 py-1">
              <Phone aria-hidden="true" className="h-4 w-4 text-brand-strong" />
              {site.contact.phone}
            </a>
          </div>
        </div>
      </nav>
    </div>
  );
}
