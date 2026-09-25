"use client";

import Link from "next/link";
import { useRef, useState, type KeyboardEvent } from "react";
import { ArrowRight } from "lucide-react";
import { architectureLayers } from "@/data/home";

const layerWidths = ["lg:w-[76%]", "lg:w-[82%]", "lg:w-[88%]", "lg:w-[94%]", "lg:w-full"];

export function ArchitectureDiagram() {
  const [activeId, setActiveId] = useState(architectureLayers[1].id);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const activeIndex = architectureLayers.findIndex((layer) => layer.id === activeId);
  const active = architectureLayers[activeIndex];
  const ActiveIcon = active.icon;

  const focusLayer = (index: number) => {
    const next = (index + architectureLayers.length) % architectureLayers.length;
    setActiveId(architectureLayers[next].id);
    tabRefs.current[next]?.focus();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const keyActions: Record<string, () => void> = {
      ArrowDown: () => focusLayer(index + 1),
      ArrowRight: () => focusLayer(index + 1),
      ArrowUp: () => focusLayer(index - 1),
      ArrowLeft: () => focusLayer(index - 1),
      Home: () => focusLayer(0),
      End: () => focusLayer(architectureLayers.length - 1),
    };
    const action = keyActions[event.key];
    if (action) {
      event.preventDefault();
      action();
    }
  };

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
      <div
        role="tablist"
        aria-orientation="vertical"
        aria-label="Infrastructure layers"
        className="flex flex-col items-center lg:col-span-7"
      >
        {architectureLayers.map((layer, index) => {
          const Icon = layer.icon;
          const selected = layer.id === activeId;
          return (
            <div key={layer.id} className={`tone-${layer.tone} flex w-full flex-col items-center ${layerWidths[index]}`}>
              {index > 0 && (
                <svg aria-hidden="true" viewBox="0 0 12 28" className="h-7 w-3 overflow-visible">
                  <line x1="6" y1="0" x2="6" y2="28" stroke="#D5DCE5" strokeWidth="1" />
                  <line
                    x1="6"
                    y1="0"
                    x2="6"
                    y2="28"
                    style={{
                      stroke: `rgb(${selected || architectureLayers[index - 1].id === activeId ? "var(--tone)" : "83 97 113 / 0.3"})`,
                    }}
                    strokeWidth="1.5"
                    className={selected || architectureLayers[index - 1].id === activeId ? "flow-line-fast" : ""}
                  />
                </svg>
              )}
              <button
                ref={(element) => {
                  tabRefs.current[index] = element;
                }}
                id={`layer-tab-${layer.id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls="layer-panel"
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveId(layer.id)}
                onPointerEnter={(event) => event.pointerType === "mouse" && setActiveId(layer.id)}
                onKeyDown={(event) => onKeyDown(event, index)}
                className={`group relative flex w-full items-center gap-4 overflow-hidden rounded-xl border px-5 py-4 text-left transition-all duration-500 ease-out-soft sm:px-6 sm:py-5 ${
                  selected
                    ? "border-[rgb(var(--tone)/0.6)] bg-canvas shadow-[0_18px_40px_-22px_rgb(var(--tone)/0.6)]"
                    : "border-line bg-canvas text-ink/80 hover:border-ink/20"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute inset-y-0 left-0 w-0.5 bg-[rgb(var(--tone))] transition-opacity duration-500 ${selected ? "opacity-100" : "opacity-0"}`}
                />
                <span
                  className={`grid h-10 w-10 shrink-0 place-items-center rounded-lg border transition-all duration-500 ${
                    selected
                      ? "border-[rgb(var(--tone)/0.6)] bg-[rgb(var(--tone)/0.15)] text-[rgb(var(--tone))] shadow-[0_0_20px_-4px_rgb(var(--tone)/0.7)]"
                      : "border-line text-muted"
                  }`}
                >
                  <Icon aria-hidden="true" className="h-5 w-5" strokeWidth={1.6} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-heading text-base font-semibold text-ink sm:text-lg">{layer.name}</span>
                  <span className="block text-xs text-muted sm:hidden">{layer.role}</span>
                </span>
                <span className="hidden text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-muted sm:block">
                  {layer.role}
                </span>
              </button>
            </div>
          );
        })}
      </div>

      <div className="lg:col-span-5">
        <div
          id="layer-panel"
          role="tabpanel"
          aria-labelledby={`layer-tab-${active.id}`}
          className={`tone-${active.tone} relative overflow-hidden rounded-2xl border border-line bg-canvas p-7 shadow-[0_24px_60px_-36px_rgb(15_23_32/0.35)] sm:p-9 lg:sticky lg:top-28`}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgb(var(--tone)/0.22),transparent_65%)] transition-colors duration-500"
          />
          <div key={active.id} className="relative animate-[rise_0.6s_var(--ease-out-soft)_both]">
            <div className="flex items-center gap-3">
              <span className="tone-icon">
                <ActiveIcon aria-hidden="true" className="h-5 w-5" strokeWidth={1.6} />
              </span>
              <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-[rgb(var(--tone))]">
                Layer {activeIndex + 1} · {active.role}
              </p>
            </div>
            <h3 className="mt-6 font-heading text-2xl font-semibold sm:text-3xl">{active.name}</h3>
            <p className="mt-4 leading-relaxed text-muted">{active.description}</p>

            <svg aria-hidden="true" viewBox="0 0 300 8" className="mt-8 h-2 w-full" preserveAspectRatio="none">
              <line x1="0" y1="4" x2="300" y2="4" stroke="#E2E7EE" />
              <line
                x1="0"
                y1="4"
                x2="300"
                y2="4"
                style={{ stroke: "rgb(var(--tone))" }}
                strokeWidth="1.5"
                className="flow-line-fast"
              />
            </svg>

            <ul className="mt-6 grid gap-3">
              {active.components.map((component) => (
                <li key={component} className="flex items-center gap-3 text-[0.95rem] text-ink/90">
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[rgb(var(--tone))]" />
                  {component}
                </li>
              ))}
            </ul>

            <Link
              href={active.href}
              className="group mt-9 inline-flex items-center gap-2 text-sm font-semibold text-ink hover:text-[rgb(var(--tone))]"
            >
              Explore {active.name}
              <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
