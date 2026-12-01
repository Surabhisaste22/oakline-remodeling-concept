import Link from "next/link";
import { notFound } from "next/navigation";
import { BeforeAfter } from "@/components/BeforeAfter";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/CtaBand";
import { Picture } from "@/components/Picture";
import { ProjectTile } from "@/components/ProjectTile";
import { Title } from "@/components/Title";
import { getProject, pickProjects, projects } from "@/content/projects";
import { getService } from "@/content/services";
import { pageMeta } from "@/lib/meta";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project) return {};
  return pageMeta({
    title: `${project.type} in ${project.neighborhood}: project`,
    description: `${project.title}. ${project.summary}`,
    path: `/projects/${project.slug}/`,
    image: project.cover,
  });
}

export default async function ProjectPage({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project) notFound();
  const service = getService(project.service)!;

  return (
    <>
      <section className="shell pt-28 lg:pt-36">
        <Breadcrumbs items={[{ label: "Projects", href: "/projects/" }, { label: `${project.type} in ${project.neighborhood}` }]} className="text-ink-soft" />
        <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-8">
          <h1 className="text-display lg:col-span-8">{project.title}</h1>
          <div className="lg:col-span-4">
            <p className="max-w-prose text-lead text-ink-soft">{project.summary}</p>
            <ul aria-label="Tags" className="mt-4 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <li key={tag} className="rounded-pill border border-control/60 px-4 py-1 text-small">{tag}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="shell pt-block">
        <Title text="Before and *after*" className="sr-only" />
        <BeforeAfter before={project.before} after={project.after} />
        <p className="mt-3 text-caption text-ink-soft">
          Drag the handle, or focus it and use the arrow keys. Concept project: the two views are stock photos of different rooms, standing in for site photography.
        </p>
      </section>

      <section className="shell grid gap-8 py-section lg:grid-cols-12">
        <Title text="The *challenge*" className="text-heading lg:col-span-4" />
        <div className="max-w-prose space-y-4 text-lead lg:col-span-7 lg:col-start-6">
          {project.challenge.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>

      <section className="bg-sand py-section">
        <div className="shell grid gap-block lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="lg:sticky lg:top-28">
              <Picture photo={project.detail} ratio={4 / 5} className="aspect-photo rounded-media lg:aspect-portrait" sizes="(min-width: 1024px) 45vw, 100vw" />
            </div>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <Title text="What we *did*" className="mb-8 text-heading" />
            <ul>
              {project.work.map((item) => (
                <li key={item.title} className="border-t border-control/40 py-8">
                  <h3 className="text-title">{item.title}</h3>
                  <p className="mt-3 max-w-prose">{item.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="shell grid gap-8 py-section lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Title text="The *specifications*" className="text-heading" />
          <p className="mt-4 text-ink-soft">Completed {project.completed}.</p>
          <p className="mt-2">
            <Link href={`/services/${service.slug}/`} className="link link-block">More about {service.name.toLowerCase()}</Link>
          </p>
        </div>
        <table className="w-full self-start text-left lg:col-span-8">
          <caption className="sr-only">Project specifications</caption>
          <tbody>
            {project.specs.map(([label, value]) => (
              <tr key={label} className="border-t border-line last:border-b">
                <th scope="row" className="w-2/5 py-4 pr-4 align-top font-medium sm:w-1/3">{label}</th>
                <td className="py-4 align-top text-ink-soft">{value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="shell pb-section">
        <Title text="The *timeline*" className="text-heading" />
        <ol className="mt-block grid gap-y-8 md:grid-cols-5 md:gap-x-4">
          {project.timeline.map((step) => (
            <li key={step.phase} className="relative border-l-2 border-line pl-6 md:border-t-2 md:border-l-0 md:pt-6 md:pl-0">
              <span aria-hidden="true" className="absolute top-1.5 -left-[7px] size-3 rounded-pill bg-terracotta md:-top-[7px] md:left-0" />
              <p className="text-title">{step.duration}</p>
              <h3 className="mt-2 text-body font-medium">{step.phase}</h3>
              <p className="mt-1 max-w-narrow text-small text-ink-soft">{step.note}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="on-dark bg-teal py-section text-cream">
        <div className="shell grid gap-8 lg:grid-cols-12">
          <Title text="From the *homeowners*" className="text-title lg:col-span-4" />
          <figure className="lg:col-span-8">
            <blockquote className="max-w-quote -indent-[0.42em] text-quote">“{project.review.quote}”</blockquote>
            <figcaption className="mt-6 text-small text-sand">
              {project.review.name}, {project.neighborhood}. Sample review written for this concept.
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="shell py-section">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <Title text="More *projects*" className="text-heading" />
          <Link href="/projects/" className="link link-block">View all projects</Link>
        </div>
        <div className="grid gap-4 md:gap-6 lg:grid-cols-12">
          {pickProjects(project.related).map((other, i) => (
            <div key={other.slug} className={i === 0 ? "lg:col-span-7" : "lg:col-span-5"}>
              <ProjectTile project={other} className="aspect-portrait sm:aspect-photo lg:aspect-auto lg:h-tile-sm" sizes="(min-width: 1024px) 55vw, 100vw" />
            </div>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
