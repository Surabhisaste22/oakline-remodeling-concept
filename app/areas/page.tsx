import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { PlainHero } from "@/components/PageHero";
import { Picture } from "@/components/Picture";
import { Title } from "@/components/Title";
import { areas } from "@/content/areas";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Remodeling service areas around Austin",
  description: "Oakline remodels in Hyde Park, Tarrytown, Travis Heights, Zilker, Crestview, Allandale, Round Rock and Cedar Park.",
  path: "/areas/",
  image: "bungalow",
});

export default function AreasPage() {
  return (
    <>
      <PlainHero
        crumbs={[{ label: "Service areas" }]}
        title="Where we work"
        intro="Central Austin neighborhoods and two cities to the north. Foundations, trees and permit offices change from one to the next, and so does our advice."
      />
      <section className="shell pb-section">
        <Title text="Eight places we know *well*" className="mb-8 text-title" />
        <ul>
          {areas.map((area) => (
            <li key={area.slug} className="border-t border-line last:border-b">
              <Link href={`/areas/${area.slug}/`} className="group -mx-3 px-3 grid grid-cols-[1fr_6rem] items-center gap-x-4 gap-y-2 py-6 transition-colors hover:bg-paper active:bg-sand sm:grid-cols-[1fr_10rem] lg:grid-cols-[18rem_1fr_14rem] lg:gap-x-8">
                <span>
                  <span className="block text-title decoration-terracotta decoration-1 underline-offset-4 group-hover:underline">{area.name}</span>
                  <span className="block text-small text-ink-soft">{area.region}</span>
                </span>
                <span className="order-last col-span-2 max-w-prose text-ink-soft lg:order-none lg:col-span-1">{area.summary}</span>
                <Picture photo={area.photo} ratio={4 / 3} decorative className="aspect-photo rounded-field" sizes="14rem" />
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-6 max-w-prose text-ink-soft">
          Live nearby but not listed? <Link href="/contact/" className="link">Send us your ZIP code</Link> and we will tell you whether we can take it on.
        </p>
      </section>
      <CtaBand />
    </>
  );
}
