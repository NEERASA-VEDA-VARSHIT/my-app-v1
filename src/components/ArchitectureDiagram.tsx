import type { ArchitectureNode } from "@/data/projects";

const toneClasses: Record<ArchitectureNode["tone"], string> = {
  source: "border-cyan-300/35 bg-cyan-300/10 text-cyan-100",
  compute: "border-violet-300/35 bg-violet-300/10 text-violet-100",
  data: "border-emerald-300/35 bg-emerald-300/10 text-emerald-100",
  edge: "border-zinc-200/25 bg-white/[0.08] text-zinc-100",
};

type ArchitectureDiagramProps = {
  nodes: ArchitectureNode[];
  compact?: boolean;
};

export default function ArchitectureDiagram({ nodes, compact = false }: ArchitectureDiagramProps) {
  return (
    <div className="relative overflow-hidden rounded-xl border border-white/10 bg-black/25 p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
      <div className="absolute inset-0 opacity-35 [background-image:linear-gradient(rgba(255,255,255,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.07)_1px,transparent_1px)] [background-size:22px_22px]" />
      <div className="relative flex items-center gap-2 overflow-x-auto pb-1">
        {nodes.map((node, index) => (
          <div key={`${node.label}-${index}`} className="flex shrink-0 items-center gap-2">
            <div
              className={[
                "grid place-items-center rounded-lg border px-3 text-center font-medium shadow-[0_0_24px_rgba(255,255,255,0.04)]",
                compact ? "min-h-12 min-w-24 text-[11px]" : "min-h-14 min-w-28 text-xs",
                toneClasses[node.tone],
              ].join(" ")}
            >
              {node.label}
            </div>
            {index < nodes.length - 1 ? (
              <div className="relative h-px w-8 shrink-0 bg-linear-to-r from-white/35 to-white/5">
                <span className="absolute -right-0.5 -top-1 h-2 w-2 rotate-45 border-r border-t border-white/35" />
              </div>
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
}
