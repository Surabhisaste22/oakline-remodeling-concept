import Link from "next/link";
import { Phone } from "lucide-react";
import type { PhotoKey } from "@/content/images";
import { site } from "@/content/site";
import { Picture } from "./Picture";
import { Title } from "./Title";

export function CtaBand({
  title = "Tell us about the *room*",
  body = "The first visit is free and takes about 90 minutes. You get an honest read on what is feasible and what to do next.",
  photo = "livingSectional",
}: {
  title?: string;
  body?: string;
  photo?: PhotoKey;
}) {
  return (
    <section className="on-dark relative isolate flex min-h-band items-end text-white">
      <Picture photo={photo} className="absolute inset-0 -z-20" sizes="100vw" />
      <div className="absolute inset-0 -z-10 bg-(image:--scrim-band)" />
      <div className="shell grid gap-8 py-block lg:grid-cols-12 lg:items-end">
        <Title text={title} className="max-w-title-md text-heading lg:col-span-7" />
        <div className="lg:col-span-5">
          <p className="max-w-narrow text-lead">{body}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/contact/" className="btn btn-light">Get a Quote</Link>
            <a href={site.phoneHref} className="btn btn-outline">
              <Phone className="size-4" strokeWidth={1.75} aria-hidden="true" />
              {site.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
