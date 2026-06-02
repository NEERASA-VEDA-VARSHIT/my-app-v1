"use client";

import Link from "next/link";
import { ArrowRight, Download, Terminal } from "lucide-react";
import { motion } from "framer-motion";
import SystemField from "@/components/SystemField";

const stats = [
  ["1200+", "users served"],
  ["8", "systems featured"],
  ["AI + Backend", "primary focus"],
];

export default function Hero() {
  return (
    <section className="relative mx-auto w-full overflow-hidden border-b border-white/10 px-5 pb-16 pt-14 sm:px-6 md:px-8 md:pb-24 md:pt-20">
      <SystemField />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_20%,rgba(34,211,238,0.12),transparent_32%),radial-gradient(circle_at_78%_18%,rgba(168,85,247,0.12),transparent_28%),linear-gradient(180deg,rgba(10,10,13,0.22),#0a0a0d_88%)]" />

      <div className="relative mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:items-end">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-cyan-100">
            <Terminal className="h-3.5 w-3.5" />
            systems engineer / backend / AI integration
          </div>

          <h1 className="max-w-4xl text-5xl font-semibold tracking-tight text-zinc-50 sm:text-6xl md:text-7xl">
            N. Veda Varshit
          </h1>

          <p className="mt-5 max-w-2xl text-xl leading-snug text-zinc-200 sm:text-2xl md:text-3xl">
            Building systems beyond just making them work.
          </p>

          <p className="mt-6 max-w-2xl text-base leading-8 text-zinc-400 sm:text-lg">
            Systems engineer focused on scalable architecture, backend systems, and AI
            integration. I prefer thinking in systems over just building features.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="#featuredProjects"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-zinc-100 px-5 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-white"
            >
              View engineering work
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="/resume.pdf"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-zinc-200 transition hover:border-white/25 hover:bg-white/[0.08]"
            >
              Resume
              <Download className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-10 grid max-w-2xl grid-cols-3 gap-3">
            {stats.map(([value, label]) => (
              <div key={label} className="rounded-xl border border-white/10 bg-black/25 p-3 backdrop-blur">
                <p className="text-lg font-semibold text-zinc-100 sm:text-xl">{value}</p>
                <p className="mt-1 text-xs leading-4 text-zinc-500">{label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="relative min-h-[360px] overflow-hidden rounded-2xl border border-white/10 bg-black/35 p-4 shadow-2xl shadow-cyan-950/20 backdrop-blur md:min-h-[430px]"
        >
          <div className="absolute inset-0 [background-image:linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:28px_28px]" />
          <div className="relative flex items-center justify-between border-b border-white/10 pb-3 font-mono text-[11px] text-zinc-500">
            <span>system.topology</span>
            <span className="text-emerald-300">healthy</span>
          </div>

          <div className="relative mt-8 space-y-5">
            {[
              ["client", "auth + policy", "request scoped"],
              ["api", "workflow service", "typed boundary"],
              ["queue", "ai orchestration", "retry safe"],
              ["data", "ledger + audit", "observable state"],
            ].map(([label, service, note], index) => (
              <motion.div
                key={label}
                className="grid grid-cols-[76px_1fr] gap-3 rounded-xl border border-white/10 bg-white/[0.045] p-3"
                animate={{ x: [0, index % 2 ? -4 : 4, 0] }}
                transition={{ duration: 5 + index, repeat: Infinity, ease: "easeInOut" }}
              >
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-cyan-200">
                  {label}
                </span>
                <div>
                  <p className="text-sm font-medium text-zinc-100">{service}</p>
                  <p className="mt-1 text-xs text-zinc-500">{note}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="relative mt-8 rounded-xl border border-emerald-300/20 bg-emerald-300/[0.08] p-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-emerald-200">
              current operating principle
            </p>
            <p className="mt-2 text-sm leading-6 text-zinc-300">
              Build the data model, failure path, and system boundary before polishing the feature.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
