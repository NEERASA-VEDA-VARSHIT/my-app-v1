import MotionSection from "@/components/MotionSection";

const principles = [
  {
    title: "Start from behavior",
    body: "Before choosing tools, I map state, ownership, permissions, failure modes, and the pressure the system will face.",
  },
  {
    title: "Make intelligence useful",
    body: "AI belongs inside a thoughtful architecture: retrieval, ranking, constraints, feedback, and clear product value.",
  },
  {
    title: "Design for change",
    body: "Good systems leave room for new roles, new workflows, retries, audit trails, and operational visibility.",
  },
];

export default function Writing() {
  return (
    <MotionSection
      id="philosophy"
      className="w-full border-b border-white/10 px-5 py-16 sm:px-6 md:px-8 lg:py-24"
    >
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[0.95fr_1.05fr] md:items-start">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-violet-200/80">
            engineering philosophy
          </p>
          <h2 className="mt-3 text-4xl font-semibold tracking-tight text-zinc-100 sm:text-5xl">
            Built from curiosity. Driven by understanding.
          </h2>
        </div>

        <div className="space-y-6 text-base leading-8 text-zinc-400">
          <p>
            I did not become interested in software through a single label like frontend,
            backend, or AI. I kept getting pulled toward the same question: why do some
            systems stay understandable as they grow, while others become fragile?
          </p>
          <p>
            That curiosity turned into building backend-heavy products, multi-tenant workflows,
            AI-powered applications, and low-level systems projects. The common thread is
            architecture: data shape, system boundaries, failure paths, and the way users
            experience reliability.
          </p>
          <p className="text-zinc-200">
            I care about systems that are not only functional, but predictable, observable,
            and useful under real constraints.
          </p>
        </div>
      </div>

      <div className="mx-auto mt-10 grid max-w-6xl gap-4 md:grid-cols-3">
        {principles.map((principle, index) => (
          <article key={principle.title} className="rounded-2xl border border-white/10 bg-white/[0.035] p-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-600">
              principle 0{index + 1}
            </p>
            <h3 className="mt-4 text-lg font-semibold text-zinc-100">{principle.title}</h3>
            <p className="mt-3 text-sm leading-6 text-zinc-400">{principle.body}</p>
          </article>
        ))}
      </div>
    </MotionSection>
  );
}
