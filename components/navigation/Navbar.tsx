"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState, type FocusEvent } from "react";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { megaMenus, primaryLinks } from "@/data/navigation";
import { MegaMenu } from "./MegaMenu";
import { MobileNav } from "./MobileNav";

const CLOSE_DELAY_MS = 140;

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeTimer = useRef<number | undefined>(undefined);
  const headerRef = useRef<HTMLElement>(null);

  const cancelClose = useCallback(() => window.clearTimeout(closeTimer.current), []);
  const scheduleClose = useCallback(() => {
    cancelClose();
    closeTimer.current = window.setTimeout(() => setOpenMenu(null), CLOSE_DELAY_MS);
  }, [cancelClose]);
  const openNow = useCallback(
    (id: string) => {
      cancelClose();
      setOpenMenu(id);
    },
    [cancelClose],
  );
  const closeAll = useCallback(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    closeAll();
  }, [pathname, closeAll]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (openMenu) {
        document.getElementById(`trigger-${openMenu}`)?.focus();
      }
      closeAll();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [openMenu, closeAll]);

  useEffect(() => {
    const main = document.getElementById("main");
    const footer = document.getElementById("site-footer");
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    main?.toggleAttribute("inert", mobileOpen);
    footer?.toggleAttribute("inert", mobileOpen);
  }, [mobileOpen]);

  const handleBlur = (event: FocusEvent<HTMLElement>) => {
    if (!headerRef.current?.contains(event.relatedTarget as Node | null)) {
      setOpenMenu(null);
    }
  };

  const isActive = (href: string) => pathname === href || pathname.startsWith(href);
  const solid = scrolled || openMenu !== null || mobileOpen;

  return (
    <>
      <header
        ref={headerRef}
        onBlur={handleBlur}
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ${
          solid ? "border-b border-line bg-canvas/85 backdrop-blur-xl" : "border-b border-transparent bg-transparent"
        }`}
      >
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-brand-strong focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <div className="container-page flex h-[72px] items-center justify-between gap-6">
          <Logo />

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {megaMenus.map((menu) => {
                const isOpen = openMenu === menu.id;
                return (
                  <li key={menu.id} onPointerEnter={() => openNow(menu.id)} onPointerLeave={scheduleClose}>
                    <button
                      id={`trigger-${menu.id}`}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`mega-${menu.id}`}
                      onClick={() => (isOpen ? setOpenMenu(null) : openNow(menu.id))}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-[0.92rem] xl:px-4 font-medium transition-colors ${
                        isOpen || isActive(menu.href) ? "text-ink" : "text-ink/75 hover:text-ink"
                      }`}
                    >
                      {menu.label}
                      <ChevronDown
                        aria-hidden="true"
                        className={`h-3.5 w-3.5 text-muted transition-transform duration-300 ${isOpen ? "rotate-180 text-brand-strong" : ""}`}
                      />
                    </button>
                  </li>
                );
              })}
              {primaryLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={isActive(link.href) ? "page" : undefined}
                    className={`relative rounded-full px-3 py-2 text-[0.92rem] xl:px-4 font-medium transition-colors ${
                      isActive(link.href) ? "text-ink" : "text-ink/75 hover:text-ink"
                    }`}
                  >
                    {link.label}
                    {isActive(link.href) && (
                      <span aria-hidden="true" className="absolute inset-x-3 -bottom-0.5 h-px bg-brand-strong xl:inset-x-4" />
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/contact/"
              className="group hidden items-center gap-2 rounded-full bg-brand-strong px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_20px_-10px_rgb(194_70_21/0.7)] transition-colors hover:bg-brand-dark sm:inline-flex"
            >
              Contact
              <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <button
              type="button"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              onClick={() => setMobileOpen((value) => !value)}
              className="grid h-11 w-11 place-items-center rounded-full border border-line text-ink lg:hidden"
            >
              {mobileOpen ? <X aria-hidden="true" className="h-5 w-5" /> : <Menu aria-hidden="true" className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <div className="hidden lg:block">
          {megaMenus.map((menu) => (
            <MegaMenu
              key={menu.id}
              menu={menu}
              open={openMenu === menu.id}
              onPointerEnter={cancelClose}
              onPointerLeave={scheduleClose}
            />
          ))}
        </div>
      </header>
      <div
        aria-hidden="true"
        onClick={() => setOpenMenu(null)}
        className={`fixed inset-0 z-40 hidden bg-ink/25 transition-opacity duration-300 lg:block ${
          openMenu ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />
      <MobileNav open={mobileOpen} onNavigate={closeAll} />
    </>
  );
}
