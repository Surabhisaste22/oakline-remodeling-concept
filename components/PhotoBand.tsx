import type { ReactNode } from "react";
import type { PhotoKey } from "@/content/images";
import { Picture } from "./Picture";
import { Title } from "./Title";

/** Full-bleed breathing space between cream sections. */
export function PhotoBand({ photo, title, children }: { photo: PhotoKey; title: string; children: ReactNode }) {
  return (
    <section className="on-dark relative isolate flex min-h-(--height-photo-band) items-end text-white">
      <Picture photo={photo} className="absolute inset-0 -z-20" sizes="100vw" />
      <div className="absolute inset-0 -z-10 bg-(image:--scrim-caption)" />
      <div className="shell grid gap-4 py-block lg:grid-cols-12 lg:items-end lg:gap-8">
        <Title text={title} className="max-w-title-md text-heading lg:col-span-7" />
        <div className="max-w-narrow text-lead lg:col-span-5">{children}</div>
      </div>
    </section>
  );
}
