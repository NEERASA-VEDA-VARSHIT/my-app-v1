"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { featuredProjects } from "@/data/projects";
import ProjectCard from "@/components/ProjectCard";

const filters = ["all", "backend", "ai", "systems", "fullstack"];

export default function ProjectsSection() {
  const [active, setActive] = useState("all");

  const filtered = useMemo(() => {
    if (active === "all") return featuredProjects;
    return featuredProjects.filter(
      (project) =>
        project.category.includes(active) ||
        project.tags.some((tag) => tag.toLowerCase().includes(active)),
    );
  }, [active]);

  return (
    <section className="w-full py-10">
      <div className="mb-8 flex flex-wrap gap-2 border-b border-white/10 pb-5 sm:gap-3">
        {filters.map((tab) => (
          <Button
            key={tab}
            type="button"
            variant={active === tab ? "secondary" : "outline"}
            size="sm"
            onClick={() => setActive(tab)}
            className={`capitalize text-xs sm:text-sm ${
              active === tab
                ? "bg-zinc-100 text-zinc-950 hover:bg-zinc-200"
                : "border-white/15 bg-white/[0.035] text-zinc-300 hover:bg-white/10"
            }`}
          >
            {tab}
          </Button>
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        {filtered.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </section>
  );
}
