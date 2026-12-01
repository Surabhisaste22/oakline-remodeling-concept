import Link from "next/link";
import type { Project } from "@/content/projects";
import { Picture } from "./Picture";

type Props = { project: Project; className?: string; sizes: string; heading?: "h2" | "h3"; size?: "large" | "regular" };

/** A large photograph with its caption set into the bottom of the frame. */
export function ProjectTile({ project, className = "aspect-portrait sm:aspect-photo", sizes, heading: Heading = "h3", size = "regular" }: Props) {
  return (
    <Link
      href={`/projects/${project.slug}/`}
      className="group on-dark relative isolate flex h-full overflow-hidden rounded-media text-white transition-[box-shadow,translate] hover:shadow-lift active:translate-y-px"
    >
      <div className={`w-full ${className}`}>
        <Picture
          photo={project.cover}
          className="absolute inset-0 -z-20"
          sizes={sizes}
          imageClassName="transition-transform duration-(--duration-medium) group-hover:scale-[1.025] group-focus-visible:scale-[1.025]"
        />
        <div className="absolute inset-0 -z-10 bg-(image:--scrim-caption)" />
      </div>
      <div className="absolute inset-x-0 bottom-0 p-5 md:p-8">
        <p className="text-small">{project.type} in {project.neighborhood}</p>
        <Heading
          className={`mt-1 max-w-title-lg underline decoration-transparent decoration-1 underline-offset-4 transition-colors group-hover:decoration-terracotta-light ${
            size === "large" ? "text-title lg:text-heading" : "text-title"
          }`}
        >
          {project.title}
        </Heading>
      </div>
    </Link>
  );
}
