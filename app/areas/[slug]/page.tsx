import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/CtaBand";
import { FaqSection } from "@/components/FaqSection";
import { PhotoHero } from "@/components/PageHero";
import { ProjectTile } from "@/components/ProjectTile";
import { Title } from "@/components/Title";
import { areas, getArea } from "@/content/areas";
import { pickProjects } from "@/content/projects";
import { getReview } from "@/content/reviews";
import { getService } from "@/content/services";
import { pageMeta } from "@/lib/meta";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => areas.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  const area = getArea((await params).slug);
  if (!area) return {};
  return pageMeta({
    title: `Home remodeling in ${area.name}, TX`,
    description: `Kitchen, bath and home remodeling in ${area.name} (${area.region}), including ${area.neighborhoods.slice(0, 3).join(", ")}.`,
    path: `/areas/${area.slug}/`,
    image: area.photo,
  });
}

export default async function AreaPage({ params }: Props) {
  const area = getArea((await params).slug);
  if (!area) notFound();
  const review = getReview(area.review)!;

  return (
    <>
      <PhotoHero
        photo={area.photo}
        crumbs={[{ label: "Service areas", href: "/areas/" }, { label: area.name }]}
        title={`Remodeling in ${area.name}`}
        intro={area.summary}
      />

      <section className="shell grid gap-block py-section lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Title text={`Homes we *see* in ${area.name}`} className="text-heading" />
          <div className="mt-6 max-w-prose space-y-4 text-lead">
            {area.intro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
        <div className="lg:col-span-4 lg:col-start-9">
          <h3 className="mb-3 text-lead font-medium">Streets and pockets we cover</h3>
          <ul className="border-t border-line">
            {area.neighborhoods.map((name) => (
              <li key={name} className="border-b border-line py-3">{name}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-sand py-section">
        <div className="shell grid gap-8 lg:grid-cols-12">
          <Title text="What we usually do *here*" className="max-w-title-sm text-heading lg:col-span-4" />
          <ul className="lg:col-span-8">
            {area.services.map(({ slug, note }) => (
              <li key={slug} className="border-t border-control/40 last:border-b">
                <Link href={`/services/${slug}/`} className="group -mx-3 px-3 grid gap-1 py-6 transition-colors hover:bg-paper active:bg-cream md:grid-cols-[17rem_1fr] md:gap-8">
                  <span className="text-title decoration-terracotta decoration-1 underline-offset-4 group-hover:underline">{getService(slug)!.name}</span>
                  <span className="text-ink-soft">{note}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="shell py-section">
        <div className="mb-8 grid gap-4 lg:grid-cols-12 lg:items-end">
          <Title text="Projects *nearby*" className="text-heading lg:col-span-7" />
          <p className="max-w-narrow text-ink-soft lg:col-span-5">{area.projectsNote}</p>
        </div>
        <div className="grid gap-4 md:gap-6 lg:grid-cols-12">
          {pickProjects(area.projects).map((project, i) => (
            <div key={project.slug} className={i === 0 ? "lg:col-span-7" : "lg:col-span-5"}>
              <ProjectTile project={project} className="aspect-portrait sm:aspect-photo lg:aspect-auto lg:h-tile" sizes="(min-width: 1024px) 55vw, 100vw" />
            </div>
          ))}
        </div>
      </section>

      <section className="on-dark bg-teal py-section text-cream">
        <div className="shell grid gap-8 lg:grid-cols-12">
          <Title text="A local *review*" className="text-title lg:col-span-4" />
          <figure className="lg:col-span-8">
            <blockquote className="max-w-statement -indent-[0.42em] text-title">“{review.quote}”</blockquote>
            <figcaption className="mt-6 text-small text-sand">
              {review.name}, {review.neighborhood}. {review.project}, {review.date}. Sample review written for this concept.
            </figcaption>
          </figure>
        </div>
      </section>

      <FaqSection title={`${area.name} *questions*`} items={area.faqs} />
      <CtaBand title={`Planning *work* in ${area.name}?`} />
    </>
  );
}
