import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/CtaBand";
import { FaqSection } from "@/components/FaqSection";
import { PhotoHero } from "@/components/PageHero";
import { Picture } from "@/components/Picture";
import { ProjectTile } from "@/components/ProjectTile";
import { Title } from "@/components/Title";
import { pickProjects } from "@/content/projects";
import { getService, services } from "@/content/services";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/meta";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => services.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  const service = getService((await params).slug);
  if (!service) return {};
  return pageMeta({
    title: `${service.name} in ${site.city}, TX`,
    description: service.metaDescription,
    path: `/services/${service.slug}/`,
    image: service.heroPhoto,
  });
}

export default async function ServicePage({ params }: Props) {
  const service = getService((await params).slug);
  if (!service) notFound();
  const [lead, second, third] = pickProjects(service.relatedProjects);

  return (
    <>
      <PhotoHero
        photo={service.heroPhoto}
        crumbs={[{ label: "Services", href: "/services/" }, { label: service.name }]}
        title={`${service.name} in ${site.city}`}
        intro={service.summary}
      />

      <section className="shell py-section">
        <p className="max-w-statement text-title lg:ml-[16.666%]">{service.intro}</p>
      </section>

      {/* Included: a two-column definition list, ruled rather than boxed. */}
      <section className="shell grid gap-8 pb-section lg:grid-cols-12">
        <Title text={service.headings.included} className="max-w-title-sm text-heading lg:col-span-4" />
        <dl className="grid gap-x-8 sm:grid-cols-2 lg:col-span-8">
          {service.included.map((item) => (
            <div key={item.title} className="border-t border-line py-6">
              <dt className="text-lead font-medium">{item.title}</dt>
              <dd className="mt-2 text-ink-soft">{item.body}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="bg-sand">
        <div className="grid lg:grid-cols-2">
          <Picture photo={service.photo} className="aspect-photo lg:aspect-auto lg:min-h-full" sizes="(min-width: 1024px) 50vw, 100vw" />
          <div className="px-gutter py-section lg:pl-block">
            <Title text={service.headings.signs} className="max-w-title-md text-heading" />
            <ul className="mt-8 max-w-prose">
              {service.signs.map((sign) => (
                <li key={sign} className="relative border-t border-control/40 py-4 pl-8 text-lead before:absolute before:top-8 before:left-0 before:h-0.5 before:w-4 before:bg-terracotta">
                  {sign}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="shell py-section">
        <Title text={service.headings.process} className="max-w-title-md text-heading" />
        {/* A real sequence, so it is numbered. Each step steps down across the page. */}
        <ol className="mt-block">
          {service.process.map((step, i) => (
            <li key={step.title} className="grid gap-2 border-t border-line py-8 md:grid-cols-12 md:gap-8">
              <span className="text-small text-ink-soft md:col-span-2">Step {i + 1}</span>
              <h3 className="text-title md:col-span-4">{step.title}</h3>
              <p className="max-w-prose md:col-span-6">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="on-dark bg-teal py-section text-cream">
        <div className="shell grid gap-block lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Title text={service.headings.options} className="max-w-title-sm text-heading" />
            <Picture photo={service.heroPhoto} ratio={4 / 5} className="mt-block hidden aspect-portrait max-w-narrow rounded-media lg:block" sizes="28rem" />
          </div>
          <dl className="lg:col-span-6 lg:col-start-7">
            {service.options.map((option) => (
              <div key={option.title} className="border-t border-cream/25 py-8">
                <dt className="text-title">{option.title}</dt>
                <dd className="mt-3 max-w-prose text-sand">{option.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="shell grid gap-8 py-section lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Title text={service.headings.cost} className="max-w-title-sm text-heading" />
          <p className="mt-4 max-w-narrow text-ink-soft">
            We don&rsquo;t post price ranges, because the same room can be two very different jobs. These are the things that decide which one yours is. Your quote after design is itemized.
          </p>
          <p className="mt-4">
            <Link href="/financing/" className="link link-block">Payments and financing</Link>
          </p>
        </div>
        <ul className="lg:col-span-7 lg:col-start-6">
          {service.costFactors.map((factor) => (
            <li key={factor.title} className="grid gap-2 border-t border-line py-6 sm:grid-cols-[14rem_1fr] sm:gap-8">
              <h3 className="text-lead font-medium">{factor.title}</h3>
              <p className="max-w-prose text-ink-soft">{factor.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="shell pb-section">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <Title text="Related *projects*" className="text-heading" />
          <Link href="/projects/" className="link link-block">View all projects</Link>
        </div>
        <div className="grid gap-4 md:gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7 lg:row-span-2">
            <ProjectTile project={lead} size="large" className="aspect-portrait sm:aspect-photo lg:aspect-auto lg:h-full" sizes="(min-width: 1024px) 55vw, 100vw" />
          </div>
          {[second, third].map((project) => (
            <div key={project.slug} className="lg:col-span-5">
              <ProjectTile project={project} className="aspect-portrait sm:aspect-photo" sizes="(min-width: 1024px) 40vw, 100vw" />
            </div>
          ))}
        </div>
      </section>

      <div className="border-t border-line">
        <FaqSection title={`${service.slug === "design-consultation" ? "Questions about *design*" : "Questions about this *work*"}`} items={service.faqs} />
      </div>

      <section className="bg-sand py-block">
        <div className="shell grid gap-6 lg:grid-cols-12">
          <Title text="Related *services*" className="text-heading lg:col-span-4" />
          <ul className="lg:col-span-8">
            {service.related.map((slug) => {
              const other = getService(slug)!;
              return (
                <li key={slug} className="border-t border-control/40 last:border-b">
                  <Link href={`/services/${slug}/`} className="group -mx-3 px-3 grid gap-1 py-5 transition-colors hover:bg-paper active:bg-cream md:grid-cols-[18rem_1fr] md:gap-8">
                    <span className="text-title decoration-terracotta decoration-1 underline-offset-4 group-hover:underline">{other.name}</span>
                    <span className="text-ink-soft">{other.summary}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <CtaBand photo={service.photo === "livingSectional" ? "livingBeams" : "livingSectional"} />
    </>
  );
}
