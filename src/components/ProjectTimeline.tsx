"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const timelineEntries = [
  {
    period: "2025 - Present",
    role: "Full Stack Engineer",
    organization: "Scaler Innovation Lab",
    description:
      "Building scalable product systems with emphasis on backend architecture, workflow design, and real-world operational usage.",
  },
  {
    period: "2025",
    role: "AI Engineering Intern",
    organization: "Scaler Innovation Lab",
    description:
      "Worked on applied machine learning pipelines and AI systems that connect model behavior with product constraints.",
  },
  {
    period: "2024 - Present",
    role: "Scaler School of Technology",
    organization: "Computer Science",
    description:
      "Studying computer science through a builder-first environment focused on systems, software, and experimentation.",
  },
];

export default function ProjectTimeline() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 80%", "end 20%"],
  });
  const progressHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section ref={sectionRef} id="timeline" className="relative w-full border-b border-white/10 px-5 py-16 sm:px-6 md:px-8 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-violet-200/80">
            progression
          </p>
          <h2 className="mt-3 text-4xl font-semibold tracking-tight text-zinc-100 sm:text-5xl">
            How the engineering focus sharpened.
          </h2>
          <p className="mt-3 max-w-2xl text-base leading-7 text-zinc-400">
            From curiosity about how software behaves to building backend-heavy platforms,
            AI systems, and low-level infrastructure experiments.
          </p>
        </motion.div>

        <div className="relative mx-auto mt-12 max-w-5xl md:mt-16">
          <div className="absolute bottom-0 left-3 top-0 w-px bg-white/10 md:left-4" />
          <motion.div className="absolute left-3 top-0 w-px bg-zinc-100 md:left-4" style={{ height: progressHeight }} />

          <div className="space-y-8 md:space-y-12">
            {timelineEntries.map((entry, i) => (
              <motion.article
                key={entry.period + entry.role}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.6, delay: i * 0.06 }}
                className="relative pl-10 md:pl-12"
              >
                <div className="absolute left-[7px] top-2.5 h-3 w-3 rounded-full border border-white/20 bg-zinc-100 md:left-[11px]" />

                <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-5 sm:p-6">
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-500">
                    {entry.period}
                  </p>
                  <h3 className="mt-2 text-xl font-semibold text-zinc-100 sm:text-2xl">
                    {entry.role}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-zinc-300 sm:text-base">
                    {entry.organization}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
                    {entry.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
