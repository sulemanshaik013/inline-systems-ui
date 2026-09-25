import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { MegaMenuData } from "@/data/navigation";

type MegaMenuProps = {
  menu: MegaMenuData;
  open: boolean;
  onPointerEnter: () => void;
  onPointerLeave: () => void;
};

const stackLayers = [
  { label: "Intelligence", tone: "tone-violet" },
  { label: "Security", tone: "tone-violet" },
  { label: "Connectivity", tone: "tone-blue" },
  { label: "Infrastructure", tone: "tone-blue" },
];

function SolutionStack() {
  return (
    <ol className="mt-8 space-y-1.5" aria-label="Solution layers">
      {stackLayers.map((layer, index) => (
        <li
          key={layer.label}
          className={`${layer.tone} flex items-center gap-3 rounded-md border border-line bg-surface px-3 py-2 text-xs font-medium text-muted`}
          style={{ marginLeft: `${index * 10}px` }}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[rgb(var(--tone))]" aria-hidden="true" />
          {layer.label}
        </li>
      ))}
    </ol>
  );
}

function OperationsCard() {
  return (
    <Link
      href="/services/managed-it-services/"
      className="tone-green tone-card flex h-full flex-col justify-between p-5"
    >
      <div>
        <span className="inline-flex items-center gap-2 text-xs xl:whitespace-nowrap font-semibold uppercase tracking-[0.12em] text-leaf">
          <span className="status-dot" aria-hidden="true" />
          24×7 operations
        </span>
        <p className="mt-4 font-heading text-base font-semibold text-ink">Managed infrastructure</p>
        <p className="mt-2 text-sm leading-relaxed text-muted">NOC, remote infrastructure management and onsite hybrid support.</p>
      </div>
      <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-ink">
        Explore <ArrowRight aria-hidden="true" className="tone-arrow h-4 w-4" />
      </span>
    </Link>
  );
}

export function MegaMenu({ menu, open, onPointerEnter, onPointerLeave }: MegaMenuProps) {
  const isSolutions = menu.id === "solutions";

  return (
    <div
      id={`mega-${menu.id}`}
      inert={!open}
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
      className={`absolute inset-x-0 top-full border-b border-line bg-canvas shadow-[0_40px_60px_-30px_rgb(15_23_32/0.35)] transition-[opacity,transform,visibility] duration-300 ease-out-soft ${
        open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"
      }`}
    >
      <div className="container-page grid grid-cols-12 gap-10 py-10">
        <div className="col-span-3 border-r border-line pr-8">
          <p className="eyebrow">{menu.label}</p>
          <p className="mt-4 font-heading text-lg font-semibold leading-snug text-ink">{menu.intro}</p>
          <Link
            href={menu.href}
            className="group mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-strong hover:text-brand-strong"
          >
            View all {menu.label.toLowerCase()}
            <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
          {isSolutions && <SolutionStack />}
        </div>

        <div className="col-span-9 grid grid-cols-4 gap-8">
          {menu.groups.map((group) => (
            <div key={group.title} className={`tone-${group.tone ?? "blue"}`}>
              <p className="flex items-center gap-2 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-muted">
                <span className="h-1.5 w-1.5 rounded-full bg-[rgb(var(--tone))]" aria-hidden="true" />
                {group.title}
              </p>
              <ul className="mt-4 space-y-1">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="group flex items-center justify-between gap-2 rounded-md py-2 text-[0.95rem] text-ink/85 transition-colors hover:text-ink"
                    >
                      <span className="relative">
                        {link.label}
                        <span
                          aria-hidden="true"
                          className="absolute -bottom-0.5 left-0 h-px w-0 bg-[rgb(var(--tone))] transition-[width] duration-300 group-hover:w-full"
                        />
                      </span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="h-3.5 w-3.5 text-muted opacity-0 transition-opacity group-hover:opacity-100"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          {!isSolutions && <OperationsCard />}
        </div>
      </div>
    </div>
  );
}
