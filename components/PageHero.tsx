import Link from "next/link";
import type { ReactNode } from "react";
import type { PhotoKey } from "@/content/images";
import { Breadcrumbs, type Crumb } from "./Breadcrumbs";
import { Picture } from "./Picture";
import { Title } from "./Title";

type Base = { crumbs: Crumb[]; title: string; intro: string; children?: ReactNode };

/** Photo-led opener: text anchored bottom-left over the room. */
export function PhotoHero({ crumbs, title, intro, photo }: Base & { photo: PhotoKey }) {
  return (
    <section className="on-dark relative isolate flex min-h-(--height-page-hero) flex-col justify-end text-white">
      <Picture photo={photo} className="absolute inset-0 -z-20" sizes="100vw" priority />
      <div className="absolute inset-0 -z-10 bg-(image:--scrim-band)" />
      <div className="absolute inset-x-0 top-0 -z-10 h-60 bg-(image:--scrim-top)" />
      <div className="shell pt-32 pb-block">
        <Breadcrumbs items={crumbs} className="mb-4" />
        <Title as="h1" text={title} className="max-w-title-md text-display" />
        <div className="mt-6 flex flex-col items-start gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          <p className="max-w-prose text-lead">{intro}</p>
          <Link href="/contact/" className="btn btn-light shrink-0">Get a Quote</Link>
        </div>
      </div>
    </section>
  );
}

/** Text-led opener on cream: big title left, intro set off to the right. */
export function PlainHero({ crumbs, title, intro, children }: Base) {
  return (
    <section className="shell pt-28 pb-block lg:pt-36">
      <Breadcrumbs items={crumbs} className="text-ink-soft" />
      <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-8">
        <Title as="h1" text={title} className="text-display lg:col-span-7" />
        <p className="max-w-prose text-lead text-ink-soft lg:col-span-5">{intro}</p>
      </div>
      {children}
    </section>
  );
}
