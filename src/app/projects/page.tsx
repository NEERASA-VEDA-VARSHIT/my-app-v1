import Link from "next/link";
import { Download } from "lucide-react";
import ProjectsSection from "@/components/ProjectsSection";

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-[#07080b] px-4 py-6 text-zinc-100 md:px-8 md:py-8">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-2xl border border-white/10 bg-[#0a0a0d]">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_18%,rgba(34,211,238,0.08),transparent_36%),radial-gradient(circle_at_82%_18%,rgba(168,85,247,0.08),transparent_34%)]" />

        <div className="relative mx-auto w-full max-w-6xl px-5 pb-14 pt-5 md:px-8">
          <nav className="mb-12 flex items-center justify-between border-b border-white/10 pb-4 text-sm">
            <div className="flex items-center gap-6 text-zinc-400">
              <Link href="/" className="font-semibold tracking-[0.18em] text-zinc-200">
                N. VEDA VARSHIT
              </Link>
              <Link href="/" className="transition hover:text-zinc-100">
                Home
              </Link>
              <Link href="/#skills" className="hidden transition hover:text-zinc-100 sm:inline">
                Skills
              </Link>
            </div>

            <a
              href="/resume.pdf"
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.035] px-3.5 py-2 text-sm font-medium text-zinc-200 transition hover:border-white/25 hover:bg-white/[0.08]"
            >
              Resume
              <Download className="h-3.5 w-3.5" />
            </a>
          </nav>

          <p className="font-mono text-xs uppercase tracking-[0.18em] text-cyan-200/80">
            project archive
          </p>
          <h1 className="mt-3 max-w-4xl text-5xl font-semibold tracking-tight text-zinc-100">
            Systems, architecture decisions, and production behavior.
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-7 text-zinc-400">
            A deeper archive of backend, AI, and systems projects presented by the
            engineering problems they solve.
          </p>
          <ProjectsSection />
        </div>
      </div>
    </main>
  );
}
