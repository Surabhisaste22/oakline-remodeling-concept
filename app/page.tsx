import Link from "next/link";
import { Star } from "lucide-react";
import { CtaBand } from "@/components/CtaBand";
import { PhotoBand } from "@/components/PhotoBand";
import { Picture } from "@/components/Picture";
import { ProjectTile } from "@/components/ProjectTile";
import { Reveal } from "@/components/Reveal";
import { ServiceIndex } from "@/components/ServiceIndex";
import { Testimonials } from "@/components/Testimonials";
import { Title } from "@/components/Title";
import { areas } from "@/content/areas";
import { pickProjects } from "@/content/projects";
import { featuredReviews } from "@/content/reviews";
import { processSteps, site } from "@/content/site";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Oakline Remodeling | Kitchen, bath and home remodeling in Austin, TX",
  description: site.description,
  path: "/",
});

export default function HomePage() {
  const [kitchen, bath, basement, bungalow] = pickProjects([
    "hyde-park-galley-kitchen",
    "tarrytown-primary-bath",
    "round-rock-basement-den",
    "travis-heights-bungalow",
  ]);
  // The four pulls in the switcher come from four different kinds of project.
  const switcher = featuredReviews.slice(0, 4);

  return (
    <>
      <section className="on-dark relative isolate flex h-svh max-h-(--height-hero-max) min-h-(--height-hero-min) flex-col items-center text-center text-white">
        <Picture photo="hero" className="absolute inset-0 -z-20" sizes="(max-aspect-ratio: 3/2) 150svh, 100vw" priority imageClassName="object-[50%_65%]" />
        <div className="absolute inset-0 -z-10 bg-(image:--scrim-hero)" />
        <div className="shell flex flex-col items-center pt-(--space-hero-top)">
          <Link
            href="/reviews/"
            className="inline-flex min-h-tap items-center gap-2 rounded-pill bg-ink/35 px-5 text-small font-medium transition-colors hover:bg-ink/60"
          >
            <Star className="size-4 fill-terracotta-light text-terracotta-light" strokeWidth={1.75} aria-hidden="true" />
            <span>
              <span className="sr-only">Rated </span>
              {site.rating.score} · {site.rating.count} reviewed
            </span>
          </Link>
          <h1 className="mt-4 text-hero">
            <span className="block">Renovate your spaces,</span>
            <span className="block">inspire better living</span>
          </h1>
          <p className="mt-4 max-w-prose text-balance text-lead">
            Kitchens, bathrooms and whole homes in Austin, designed and built by one team since {site.since}.
          </p>
          <Link href="/contact/" className="btn btn-primary mt-6 min-h-12 px-8 shadow-lift ring-1 ring-white/25">
            Get a Quote
          </Link>
        </div>
      </section>

      <section className="shell grid gap-8 py-section lg:grid-cols-12">
        <Title text="A remodeling studio that *builds* what it draws" className="text-heading lg:col-span-6" />
        <div className="lg:col-span-5 lg:col-start-8">
          <p className="max-w-prose text-lead">
            Since {site.since}, Oakline has designed and built in Austin&rsquo;s bungalows, ranch houses and newer homes. The people who draw your room are the ones who answer the phone while it is being built.
          </p>
          <dl className="mt-8 border-t border-line">
            {[
              ["On site", "One named project lead from demolition to walkthrough"],
              ["Every Friday", "A written update with photos and open decisions"],
              ["After handover", "Two-year workmanship warranty"],
            ].map(([term, detail]) => (
              <div key={term} className="grid gap-1 border-b border-line py-4 sm:grid-cols-[9rem_1fr] sm:gap-4">
                <dt className="font-medium">{term}</dt>
                <dd className="text-ink-soft">{detail}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4">
            <Link href="/about/" className="link link-block">How we work</Link>
          </p>
        </div>
      </section>

      <section className="shell pb-section">
        <div className="mb-block grid gap-4 lg:grid-cols-12 lg:items-end">
          <Title text="Six ways we can *help*" className="text-heading lg:col-span-7" />
          <p className="max-w-narrow text-ink-soft lg:col-span-4 lg:col-start-9">
            From a single hall bath to a new wing off the back of the house, with design handled in the same studio.
          </p>
        </div>
        <ServiceIndex />
      </section>

      <PhotoBand photo="kitchenWood" title="Designed around an ordinary *Tuesday*">
        <p>Where the backpacks land, who gets coffee first, which drawer sticks. We ask about all of it before we draw a line.</p>
      </PhotoBand>

      <section className="shell py-section">
        <div className="mb-block flex flex-wrap items-end justify-between gap-4">
          <Title text="Recent *rooms*" className="text-heading" />
          <Link href="/projects/" className="link link-block">View all projects</Link>
        </div>
        <div className="grid gap-4 md:gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-12">
            <ProjectTile project={bungalow} size="large" className="aspect-portrait sm:aspect-photo lg:aspect-wide" sizes="(min-width: 1280px) 80rem, 100vw" />
          </Reveal>
          <Reveal className="lg:col-span-5">
            <ProjectTile project={bath} className="aspect-portrait sm:aspect-photo lg:aspect-portrait" sizes="(min-width: 1024px) 40vw, 100vw" />
          </Reveal>
          <Reveal className="lg:col-span-7">
            <ProjectTile project={kitchen} className="aspect-portrait sm:aspect-photo lg:aspect-auto lg:h-full" sizes="(min-width: 1024px) 55vw, 100vw" />
          </Reveal>
          <Reveal className="lg:col-span-10 lg:col-start-2 lg:mt-block">
            <ProjectTile project={basement} size="large" className="aspect-portrait sm:aspect-photo lg:aspect-wide" sizes="(min-width: 1024px) 75vw, 100vw" />
          </Reveal>
        </div>
      </section>

      <section className="bg-sand py-section">
        <div className="shell grid gap-block lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <Title text="How a project *unfolds*" className="max-w-title-sm text-heading" />
              <p className="mt-4 max-w-narrow text-ink-soft">
                Five steps, in this order. You know what is happening, what it depends on and what we need from you.
              </p>
              <Link href="/contact/" className="btn btn-primary mt-8">Book a consultation</Link>
            </div>
          </div>
          <ol className="lg:col-span-6 lg:col-start-7">
            {processSteps.map((step, i) => (
              <li key={step.title} className="grid grid-cols-[3rem_1fr] gap-x-4 border-t border-control/40 py-10 first:border-t-0 first:pt-0 lg:min-h-step lg:py-14">
                <span aria-hidden="true" className="grid size-10 place-items-center rounded-pill border border-terracotta text-small font-medium tabular-nums">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-title">{step.title}</h3>
                  <p className="mt-1 text-small text-ink-soft">{step.duration}</p>
                  <p className="mt-4 max-w-prose">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Testimonials items={switcher} />

      <section className="shell grid gap-block py-section lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Title text="Working across *Austin*" className="text-heading" />
          <p className="mt-4 max-w-narrow text-ink-soft">
            Older central neighborhoods, north Austin ranch streets and the suburbs just beyond. Each has its own foundations, rules and quirks.
          </p>
          <p className="mt-4">
            <Link href="/areas/" className="link link-block">See all service areas</Link>
          </p>
        </div>
        <ul className="grid grid-cols-2 gap-x-6 border-t border-line lg:col-span-6 lg:col-start-7">
          {areas.map((area) => (
            <li key={area.slug} className="border-b border-line">
              <Link href={`/areas/${area.slug}/`} className="group -mx-2 block px-2 py-4 transition-colors hover:bg-paper active:bg-sand">
                <span className="block text-title decoration-terracotta decoration-1 underline-offset-4 group-hover:underline">{area.name}</span>
                <span className="block text-small text-ink-soft">{area.region}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <CtaBand />
    </>
  );
}
