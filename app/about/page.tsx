import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { FaqSection } from "@/components/FaqSection";
import { PhotoHero } from "@/components/PageHero";
import { PhotoBand } from "@/components/PhotoBand";
import { Picture } from "@/components/Picture";
import { Title } from "@/components/Title";
import { faqs } from "@/content/faqs";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "About our Austin design-build studio",
  description: `How Oakline Remodeling has designed and built homes in Austin, Texas, since ${site.since}: one team, written updates and clear change orders.`,
  path: "/about/",
  image: "carpenter",
});

const habits: [string, string][] = [
  ["We draw before we price", "A number given before there is a drawing is a guess. You get a first read at the visit and a real quote once the design exists."],
  ["We write things down", "Allowances, change orders, Friday updates and the finish list. If it affects your money or your calendar, it is in writing."],
  ["We say what we don’t know", "Old houses hide things. We open test areas when we can, and when we can’t, we tell you what might be back there."],
  ["We treat your house as lived in", "Floors covered, dust sealed off, the site swept and locked. Someone is probably trying to make dinner nearby."],
];

export default function AboutPage() {
  return (
    <>
      <PhotoHero
        photo="carpenter"
        crumbs={[{ label: "About" }]}
        title="About Oakline Remodeling"
        intro={`A small design-build studio in Austin, drawing and building kitchens, baths and whole homes since ${site.since}.`}
      />

      <section className="shell grid gap-8 py-section lg:grid-cols-12">
        <Title text="One team, from sketch to *key*" className="max-w-title-sm text-heading lg:col-span-5" />
        <div className="max-w-prose space-y-4 text-lead lg:col-span-6 lg:col-start-7">
          <p>Oakline started in {site.since} with a simple complaint heard from homeowners: the person who designed the room had never met the person building it, and the homeowner spent months translating between them.</p>
          <p>So we put both under one roof. Design decisions are priced as they are made, the drawings are made by people who know how they get built, and one project lead carries your job to the final walkthrough.</p>
          <p>We keep the number of active projects small enough that Friday updates are written by someone who was on your site that week.</p>
        </div>
      </section>

      <section className="shell grid gap-4 pb-section md:grid-cols-12 md:gap-6">
        <Picture photo="blueprints" ratio={4 / 3} className="aspect-photo rounded-media md:col-span-7" sizes="(min-width: 768px) 55vw, 100vw" />
        <Picture photo="demolition" ratio={4 / 5} className="aspect-photo rounded-media md:col-span-5 md:mt-block md:aspect-portrait" sizes="(min-width: 768px) 40vw, 100vw" />
      </section>

      <section className="bg-sand py-section">
        <div className="shell grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Title text="Habits we *keep*" className="text-heading" />
            <p className="mt-4">
              <Link href="/reviews/" className="link link-block">Read homeowner reviews</Link>
            </p>
          </div>
          <dl className="lg:col-span-8">
            {habits.map(([title, body]) => (
              <div key={title} className="grid gap-2 border-t border-control/40 py-8 md:grid-cols-[18rem_1fr] md:gap-8">
                <dt className="text-title">{title}</dt>
                <dd className="max-w-prose">{body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <PhotoBand photo="bungalow" title="At home in older *houses*">
        <p>Much of central Austin was built before anyone planned for two cooks, a home office or a 200-amp panel. We enjoy that puzzle, and we try to leave the character where it is.</p>
      </PhotoBand>

      <FaqSection items={[faqs[6], faqs[3], faqs[4], faqs[5]]} />
      <CtaBand photo="livingBeams" />
    </>
  );
}
