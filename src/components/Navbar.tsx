"use client";

import Link from "next/link";
import { Download, Menu, X } from "lucide-react";
import { useState } from "react";

const links = [
  { href: "#featuredProjects", label: "Systems" },
  { href: "#philosophy", label: "Philosophy" },
  { href: "#education", label: "Education" },
  { href: "#skills", label: "Skills" },
  { href: "#highlights", label: "Proof" },
  { href: "/projects", label: "Archive" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-40 w-full border-b border-white/10 bg-[#0a0a0d]/70 px-5 py-4 backdrop-blur-xl md:px-8">
      <div className="mx-auto flex max-w-6xl items-center justify-between">
        <Link href="/" className="text-sm font-semibold tracking-[0.22em] text-zinc-100">
          N. VEDA VARSHIT
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          <div className="flex items-center gap-6 text-sm text-zinc-400">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className="transition hover:text-zinc-100">
                {link.label}
              </Link>
            ))}
          </div>

          <a
            href="/resume.pdf"
            className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.035] px-3.5 py-2 text-sm font-medium text-zinc-200 transition hover:border-white/25 hover:bg-white/[0.08]"
          >
            Resume
            <Download className="h-3.5 w-3.5" />
          </a>
        </div>

        <button
          onClick={() => setIsOpen((open) => !open)}
          className="flex items-center justify-center rounded-lg border border-white/10 bg-white/[0.035] p-2 text-zinc-200 transition hover:bg-white/10 md:hidden"
          aria-label="Toggle menu"
          type="button"
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {isOpen ? (
        <div className="absolute inset-x-0 top-full border-b border-white/10 bg-[#0a0a0d]/95 backdrop-blur-xl md:hidden">
          <div className="mx-auto max-w-6xl space-y-1 px-5 py-4">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block rounded-lg px-3 py-2 text-sm text-zinc-300 transition hover:bg-white/[0.05] hover:text-zinc-100"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <a
              href="/resume.pdf"
              className="mt-3 flex items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/[0.035] px-3 py-2 text-sm font-medium text-zinc-200"
            >
              Resume
              <Download className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      ) : null}
    </nav>
  );
}
