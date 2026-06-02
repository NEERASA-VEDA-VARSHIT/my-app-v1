import MotionSection from "@/components/MotionSection";

const signals = [
  { value: "1200+", label: "users supported by TicketHub workflows" },
  { value: "RBAC", label: "role-aware access and permission boundaries" },
  { value: "Multi-tenant", label: "architecture shaped for institutional scope" },
  { value: "RAG", label: "retrieval-grounded AI recommendation systems" },
  { value: "Idempotent", label: "billing and worker patterns designed for retries" },
  { value: "Realtime", label: "operational dashboards and state visibility" },
];

export default function Highlights() {
  return (
    <MotionSection id="highlights" className="w-full border-b border-white/10 px-5 py-16 sm:px-6 md:px-8 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 grid gap-6 md:grid-cols-[0.75fr_1.25fr] md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-cyan-200/80">
              trust signals
            </p>
            <h2 className="mt-3 text-4xl font-semibold tracking-tight text-zinc-100 sm:text-5xl">
              Evidence of engineering depth.
            </h2>
          </div>
          <p className="max-w-2xl text-base leading-7 text-zinc-400 md:justify-self-end">
            The work emphasizes production considerations: access control, data modeling,
            workflows, async processing, retrieval, and system behavior under change.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {signals.map((signal) => (
            <article key={signal.value} className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.035] p-5">
              <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-white/30 to-transparent" />
              <p className="text-2xl font-semibold tracking-tight text-zinc-100">{signal.value}</p>
              <p className="mt-3 text-sm leading-6 text-zinc-400">{signal.label}</p>
            </article>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}
