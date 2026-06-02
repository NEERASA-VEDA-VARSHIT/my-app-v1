import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer id="contact" className="w-full px-5 py-16 sm:px-6 md:px-8 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-6 sm:p-8 md:p-10">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-zinc-500">
            contact
          </p>
          <div className="mt-4 grid gap-8 md:grid-cols-[1.2fr_0.8fr] md:items-end">
            <div>
              <h2 className="max-w-3xl text-3xl font-semibold tracking-tight text-zinc-100 sm:text-4xl">
                Interested in backend systems, AI integration, and products that need serious engineering judgment.
              </h2>
              <a
                href="mailto:nvedavarshit@gmail.com"
                className="mt-6 inline-flex items-center gap-2 text-lg font-medium text-cyan-200 transition hover:text-white"
              >
                nvedavarshit@gmail.com
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            <div className="flex flex-wrap gap-3 md:justify-end">
              <Link
                href="https://github.com/NEERASA-VEDA-VARSHIT"
                target="_blank"
                className="rounded-lg border border-white/10 bg-black/20 px-4 py-2 text-sm text-zinc-300 transition hover:border-white/25 hover:text-white"
              >
                GitHub
              </Link>
              <Link
                href="https://www.linkedin.com/in/nvedavarshit/"
                target="_blank"
                className="rounded-lg border border-white/10 bg-black/20 px-4 py-2 text-sm text-zinc-300 transition hover:border-white/25 hover:text-white"
              >
                LinkedIn
              </Link>
              <Link
                href="/projects"
                className="rounded-lg border border-white/10 bg-black/20 px-4 py-2 text-sm text-zinc-300 transition hover:border-white/25 hover:text-white"
              >
                Projects
              </Link>
            </div>
          </div>
        </div>
        <p className="mt-6 text-xs text-zinc-600">
          Copyright {new Date().getFullYear()} N. Veda Varshit. Built with Next.js, TypeScript, Tailwind, and Framer Motion.
        </p>
      </div>
    </footer>
  );
}
