"use client";

import { useEffect, useState } from "react";
import { projects, projectTypes, type ProjectType } from "@/content/projects";
import { ProjectTile } from "./ProjectTile";

type Filter = ProjectType | "All";
const toParam = (value: string) => value.toLowerCase().replace(/\s+/g, "-");
const countFor = (option: Filter) => (option === "All" ? projects.length : projects.filter((p) => p.type === option).length);

export function ProjectBrowser() {
  const [filter, setFilter] = useState<Filter>("All");
  const options: Filter[] = ["All", ...projectTypes];
  const shown = filter === "All" ? projects : projects.filter((p) => p.type === filter);

  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("type");
    const match = projectTypes.find((type) => toParam(type) === requested);
    // The page is static, so a shared filter link can only be applied after load.
    if (match) setFilter(match);
  }, []);

  function choose(next: Filter) {
    setFilter(next);
    const url = new URL(window.location.href);
    if (next === "All") url.searchParams.delete("type");
    else url.searchParams.set("type", toParam(next));
    window.history.replaceState(window.history.state, "", url);
  }

  return (
    <>
      <div role="group" aria-label="Filter projects by type" className="flex flex-wrap gap-2">
        {options.map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={filter === option}
            onClick={() => choose(option)}
            className="btn border-control text-ink hover:border-espresso hover:bg-paper aria-pressed:border-espresso aria-pressed:bg-espresso aria-pressed:text-cream"
          >
            {option}
            <span className="text-caption tabular-nums">{countFor(option)}</span>
          </button>
        ))}
      </div>
      <p aria-live="polite" className="sr-only">
        Showing {shown.length} {shown.length === 1 ? "project" : "projects"}
      </p>
      {/* Alternating 7/5 rows keep the grid editorial; a lone last tile spans the row. */}
      <ul className="mt-8 grid gap-4 md:gap-6 lg:grid-cols-12">
        {shown.map((project, i) => {
          const alone = shown.length % 2 === 1 && i === shown.length - 1;
          const wide = i % 4 === 0 || i % 4 === 3;
          return (
            <li key={project.slug} className={alone ? "lg:col-span-12" : wide ? "lg:col-span-7" : "lg:col-span-5"}>
              <ProjectTile
                project={project}
                sizes={alone ? "(min-width: 1280px) 80rem, 100vw" : "(min-width: 1024px) 55vw, 100vw"}
                className={alone ? "aspect-portrait sm:aspect-photo lg:aspect-wide" : "aspect-portrait sm:aspect-photo lg:aspect-auto lg:h-tile"}
              />
            </li>
          );
        })}
      </ul>
    </>
  );
}
