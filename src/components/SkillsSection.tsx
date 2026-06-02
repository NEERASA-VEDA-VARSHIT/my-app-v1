"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Boxes, BrainCircuit, Code2, Database, GitBranch, Hammer, Network } from "lucide-react";
import { skillGroups } from "@/data/skills";

const icons = [Network, BrainCircuit, Boxes, Code2, Database, GitBranch, Hammer];

export default function SkillsSection() {
  const [active, setActive] = useState(skillGroups[0].title);
  const selected = skillGroups.find((group) => group.title === active) ?? skillGroups[0];

  return (
    <section id="skills" className="w-full border-b border-white/10 px-5 py-16 sm:px-6 md:px-8 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 grid gap-6 md:grid-cols-[0.75fr_1.25fr] md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-emerald-200/80">
              capability map
            </p>
            <h2 className="mt-3 text-4xl font-semibold tracking-tight text-zinc-100 sm:text-5xl">
              Skills as connected systems.
            </h2>
          </div>
          <p className="max-w-2xl text-base leading-7 text-zinc-400 md:justify-self-end">
            I think of tools by the system responsibility they support: correctness,
            retrieval, orchestration, observability, interface clarity, and long-term change.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="grid gap-3 sm:grid-cols-2">
            {skillGroups.map((group, index) => {
              const Icon = icons[index % icons.length];
              const isActive = group.title === active;

              return (
                <button
                  key={group.title}
                  type="button"
                  onClick={() => setActive(group.title)}
                  className={[
                    "group rounded-xl border p-4 text-left transition",
                    isActive
                      ? "border-emerald-200/35 bg-emerald-300/10"
                      : "border-white/10 bg-white/[0.035] hover:border-white/20 hover:bg-white/[0.055]",
                  ].join(" ")}
                >
                  <div className="mb-4 flex items-center justify-between">
                    <Icon className={isActive ? "h-5 w-5 text-emerald-200" : "h-5 w-5 text-zinc-500"} />
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-600">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-zinc-100">{group.title}</h3>
                  <p className="mt-2 line-clamp-2 text-sm leading-5 text-zinc-500">{group.summary}</p>
                </button>
              );
            })}
          </div>

          <motion.div
            key={selected.title}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="relative overflow-hidden rounded-2xl border border-white/10 bg-black/25 p-5 sm:p-6"
          >
            <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(255,255,255,0.065)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.065)_1px,transparent_1px)] [background-size:24px_24px]" />
            <div className="relative">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-emerald-200">
                active capability
              </p>
              <h3 className="mt-2 text-3xl font-semibold tracking-tight text-zinc-100">
                {selected.title}
              </h3>
              <p className="mt-4 text-base leading-7 text-zinc-400">{selected.summary}</p>

              <div className="mt-6">
                <p className="text-xs font-medium uppercase tracking-[0.14em] text-zinc-500">
                  tools and patterns
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {selected.tools.map((tool) => (
                    <span key={tool} className="rounded-md border border-white/10 bg-white/[0.055] px-2.5 py-1.5 text-xs text-zinc-300">
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-white/10 bg-white/[0.035] p-4">
                  <p className="text-xs font-medium uppercase tracking-[0.14em] text-zinc-500">
                    connects to
                  </p>
                  <div className="mt-4 space-y-3">
                    {selected.connectsTo.map((connection) => (
                      <div key={connection} className="flex items-center gap-3">
                        <span className="h-px w-8 bg-linear-to-r from-emerald-200/70 to-transparent" />
                        <span className="text-sm text-zinc-300">{connection}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/[0.035] p-4">
                  <p className="text-xs font-medium uppercase tracking-[0.14em] text-zinc-500">
                    project proof
                  </p>
                  <p className="mt-4 text-sm leading-6 text-zinc-300">{selected.proof}</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
