import { Plus } from "lucide-react";
import type { ReactNode } from "react";
import type { Faq } from "@/content/faqs";
import { Title } from "./Title";

export function FaqList({ items }: { items: readonly Faq[] }) {
  return (
    <div className="border-t border-line">
      {items.map((item) => (
        <details key={item.q} className="group border-b border-line">
          <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-4 text-lead font-medium transition-colors hover:text-terracotta-ink [&::-webkit-details-marker]:hidden">
            {item.q}
            <Plus className="size-5 shrink-0 transition-transform group-open:rotate-45" strokeWidth={1.75} aria-hidden="true" />
          </summary>
          <p className="max-w-prose pb-6 text-ink-soft">{item.a}</p>
        </details>
      ))}
    </div>
  );
}

export function FaqSection({ title = "Common *questions*", items, note }: { title?: string; items: readonly Faq[]; note?: ReactNode }) {
  return (
    <section className="shell grid gap-8 py-section lg:grid-cols-12">
      <div className="lg:col-span-4">
        <Title text={title} className="text-heading" />
        {note && <div className="mt-4 max-w-narrow text-ink-soft">{note}</div>}
      </div>
      <div className="lg:col-span-8">
        <FaqList items={items} />
      </div>
    </section>
  );
}
