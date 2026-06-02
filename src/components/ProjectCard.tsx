"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Layers3 } from "lucide-react";
import type { Project } from "@/data/projects";
import ArchitectureDiagram from "@/components/ArchitectureDiagram";

const accentClasses: Record<Project["accent"], string> = {
  cyan: "from-cyan-300/18 via-white/[0.03] to-transparent group-hover:border-cyan-200/35",
  emerald: "from-emerald-300/18 via-white/[0.03] to-transparent group-hover:border-emerald-200/35",
  violet: "from-violet-300/18 via-white/[0.03] to-transparent group-hover:border-violet-200/35",
  amber: "from-amber-300/18 via-white/[0.03] to-transparent group-hover:border-amber-200/35",
  rose: "from-rose-300/18 via-white/[0.03] to-transparent group-hover:border-rose-200/35",
  blue: "from-blue-300/18 via-white/[0.03] to-transparent group-hover:border-blue-200/35",
};

interface ProjectCardProps {
  project: Project;
  className?: string;
  featured?: boolean;
}

export default function ProjectCard({ project, className = "", featured = false }: ProjectCardProps) {
  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25 }}
      className={[
        "group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#101014]/90 shadow-[0_20px_80px_rgba(0,0,0,0.28)] transition",
        accentClasses[project.accent],
        className,
      ].join(" ")}
    >
      <div className="absolute inset-0 bg-linear-to-br opacity-100" />
      <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-white/35 to-transparent opacity-60" />

      <div className="relative flex flex-1 flex-col p-5 sm:p-6">
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-500">
              {project.kicker}
            </p>
            <h3 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-50">
              {project.title}
            </h3>
          </div>
          <div className="rounded-lg border border-white/10 bg-white/[0.04] p-2 text-zinc-300 transition group-hover:text-white">
            <ArrowUpRight className="h-4 w-4" />
          </div>
        </div>

        <p className="text-sm leading-6 text-zinc-400">{project.description}</p>

        <div className="mt-5 grid grid-cols-3 gap-2">
          {project.metrics.map((metric) => (
            <div key={metric} className="rounded-lg border border-white/10 bg-black/20 px-3 py-2">
              <p className="text-[11px] leading-4 text-zinc-300">{metric}</p>
            </div>
          ))}
        </div>

        <div className="mt-5">
          <ArchitectureDiagram nodes={project.architecture} compact={!featured} />
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <div>
            <div className="mb-2 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.13em] text-zinc-500">
              <Layers3 className="h-3.5 w-3.5" />
              decisions
            </div>
            <ul className="space-y-2">
              {project.decisions.slice(0, featured ? 3 : 2).map((decision) => (
                <li key={decision} className="text-sm leading-5 text-zinc-400">
                  {decision}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mb-2 text-xs font-medium uppercase tracking-[0.13em] text-zinc-500">
              stack
            </p>
            <div className="flex flex-wrap gap-2">
              {project.stack.slice(0, featured ? 6 : 5).map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-white/10 bg-white/[0.055] px-2 py-1 text-xs text-zinc-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-auto pt-5">
          <div className="rounded-xl border border-white/10 bg-black/20 p-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-zinc-500">
              outcome / impact
            </p>
            <p className="mt-1 text-sm leading-5 text-zinc-300">{project.outcome}</p>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
