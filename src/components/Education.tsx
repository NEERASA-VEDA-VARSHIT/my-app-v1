import MotionSection from "@/components/MotionSection";

const education = [
  {
    school: "Scaler School of Technology",
    degree: "Associate's Degree, Computer Science",
    period: "Aug 2024 - Jun 2028",
    grade: "8.7",
    focus: ["Systems engineering", "Backend architecture", "Scalable systems", "Applied AI"],
  },
  {
    school: "BITS",
    degree: "Bachelor of Science, Computer Science",
    period: "Aug 2024 - Jun 2027",
    grade: "8.8",
    focus: ["Computer science foundations", "Parallel academic track", "Engineering depth"],
  },
  {
    school: "Ascent Classes",
    degree: "12th, Mathematics",
    period: "2022 - 2024",
    grade: "9.8",
    focus: ["Mathematics", "Analytical thinking", "Academic discipline"],
  },
  {
    school: "DAV Centenary Public School",
    degree: "10th",
    period: "2012 - 2022",
    grade: "9.1",
    focus: ["Foundations", "Consistency", "Early curiosity"],
  },
];

export default function Education() {
  return (
    <MotionSection id="education" className="w-full border-b border-white/10 px-5 py-16 sm:px-6 md:px-8 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 grid gap-6 md:grid-cols-[0.78fr_1.22fr] md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-emerald-200/80">
              academic arc
            </p>
            <h2 className="mt-3 text-4xl font-semibold tracking-tight text-zinc-100 sm:text-5xl">
              Strong foundations, builder-first execution.
            </h2>
          </div>
          <p className="max-w-2xl text-base leading-7 text-zinc-400 md:justify-self-end">
            The education path reinforces the portfolio&apos;s core story: computer science
            fundamentals, simultaneous academic rigor, and practical systems work from early on.
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          {education.map((item, index) => (
            <article key={item.school} className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.035] p-5 sm:p-6">
              <div className="absolute inset-0 opacity-25 [background-image:linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:26px_26px]" />
              <div className="relative">
                <div className="mb-5 flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-500">
                      {item.period}
                    </p>
                    <h3 className="mt-2 text-xl font-semibold text-zinc-100 sm:text-2xl">
                      {item.school}
                    </h3>
                    <p className="mt-1 text-sm text-zinc-400">{item.degree}</p>
                  </div>
                  <div className="rounded-xl border border-emerald-200/20 bg-emerald-300/[0.08] px-3 py-2 text-right">
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-emerald-200/80">
                      grade
                    </p>
                    <p className="mt-1 text-xl font-semibold text-zinc-100">{item.grade}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {item.focus.map((focus) => (
                    <span
                      key={focus}
                      className="rounded-md border border-white/10 bg-black/20 px-2.5 py-1 text-xs text-zinc-300"
                    >
                      {focus}
                    </span>
                  ))}
                </div>

                <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-600">
                  foundation 0{index + 1}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}
