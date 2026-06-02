"use client";

import { motion } from "framer-motion";
import { featuredProjects } from "@/data/projects";
import ProjectCard from "@/components/ProjectCard";

export default function FeaturedProjects() {
  const [primary, ...rest] = featuredProjects;

  return (
    <section id="featuredProjects" className="relative w-full border-b border-white/10 px-5 py-16 sm:px-6 md:px-8 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.6 }}
          className="mb-10 grid gap-6 md:grid-cols-[0.8fr_1.2fr] md:items-end"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-cyan-200/80">
              selected systems
            </p>
            <h2 className="mt-3 text-4xl font-semibold tracking-tight text-zinc-100 sm:text-5xl">
              Engineering work with system shape.
            </h2>
          </div>
          <p className="max-w-2xl text-base leading-7 text-zinc-400 md:justify-self-end">
            Each project is presented as a small case study: the problem, architecture
            choices, production constraints, and the kind of engineering judgment it required.
          </p>
        </motion.div>

        <div className="grid gap-5">
          <ProjectCard project={primary} featured className="min-h-[560px]" />
          <div className="grid gap-5 lg:grid-cols-2">
            {rest.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
