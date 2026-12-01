import { CtaBand } from "@/components/CtaBand";
import { PlainHero } from "@/components/PageHero";
import { ProjectBrowser } from "@/components/ProjectBrowser";
import { Title } from "@/components/Title";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Remodeling projects in Austin, TX",
  description: "Kitchens, a primary bath, a basement den, a bungalow renovation and a family room addition, each with before and after, specs and timeline.",
  path: "/projects/",
  image: "livingBeams",
});

export default function ProjectsPage() {
  return (
    <>
      <PlainHero
        crumbs={[{ label: "Projects" }]}
        title="Projects around Austin"
        intro="Six jobs in detail, with what made each one hard, what we did about it, what went into it and how long it took."
      />
      <section className="shell pb-section">
        <Title text="Browse by *room*" className="mb-6 text-title" />
        <ProjectBrowser />
        <p className="mt-6 max-w-prose text-small text-ink-soft">
          Concept portfolio: these projects are fictional, and stock photography stands in for project photos.
        </p>
      </section>
      <CtaBand title="Have a room like one of *these*?" photo="livingTaupe" />
    </>
  );
}
