"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import type { Review } from "@/content/reviews";
import { Title } from "./Title";

/** One large quote with a switcher between homeowners. */
export function Testimonials({ items, title = "In their own *words*" }: { items: Review[]; title?: string }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(event: KeyboardEvent) {
    const moves: Record<string, number> = {
      ArrowRight: active + 1,
      ArrowDown: active + 1,
      ArrowLeft: active - 1,
      ArrowUp: active - 1,
      Home: 0,
      End: items.length - 1,
    };
    if (!(event.key in moves)) return;
    event.preventDefault();
    const next = (moves[event.key] + items.length) % items.length;
    setActive(next);
    tabs.current[next]?.focus();
  }

  return (
    <section className="on-dark bg-teal py-section text-cream">
      <div className="shell grid gap-block lg:grid-cols-12">
        <Title text={title} className="max-w-title-xs text-heading lg:col-span-4" />
        <div className="lg:col-span-8">
          {/* All panels share one grid cell, so switching never shifts the page. */}
          <div className="grid">
            {items.map((item, i) => (
              <div
                key={item.id}
                id={`quote-panel-${item.id}`}
                role="tabpanel"
                aria-labelledby={`quote-tab-${item.id}`}
                tabIndex={i === active ? 0 : -1}
                className={`col-start-1 row-start-1 transition-[opacity,visibility] duration-(--duration-medium) ${i === active ? "visible opacity-100" : "invisible opacity-0"}`}
              >
                <figure>
                <blockquote className="max-w-quote -indent-[0.42em] text-quote tracking-tight">“{item.pull ?? item.quote}”</blockquote>
                <figcaption className="mt-6 text-small text-sand">
                  {item.name}, {item.neighborhood}. {item.project}, {item.date}.
                </figcaption>
                </figure>
              </div>
            ))}
          </div>
          <div role="tablist" aria-label="Choose a homeowner" className="mt-block grid grid-cols-2 gap-x-4 sm:grid-cols-4" onKeyDown={onKeyDown}>
            {items.map((item, i) => (
              <button
                key={item.id}
                ref={(node) => {
                  tabs.current[i] = node;
                }}
                id={`quote-tab-${item.id}`}
                type="button"
                role="tab"
                aria-selected={i === active}
                aria-controls={`quote-panel-${item.id}`}
                tabIndex={i === active ? 0 : -1}
                onClick={() => setActive(i)}
                className="min-h-16 cursor-pointer border-t-2 border-cream/25 py-3 text-left transition-colors hover:border-cream active:bg-white/10 aria-selected:border-terracotta-light"
              >
                <span className="block text-small font-medium">{item.name}</span>
                <span className="block text-caption text-sand">{item.neighborhood}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
