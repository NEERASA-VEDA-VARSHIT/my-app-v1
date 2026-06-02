"use client";

import { motion } from "framer-motion";

const nodes = [
  { x: "12%", y: "25%", label: "API" },
  { x: "34%", y: "18%", label: "Auth" },
  { x: "58%", y: "30%", label: "Queue" },
  { x: "78%", y: "18%", label: "AI" },
  { x: "24%", y: "62%", label: "DB" },
  { x: "50%", y: "70%", label: "Worker" },
  { x: "76%", y: "60%", label: "UX" },
];

export default function SystemField() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 [background-image:linear-gradient(rgba(255,255,255,0.055)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.055)_1px,transparent_1px)] [background-size:36px_36px] opacity-45" />
      <motion.div
        className="absolute inset-x-0 top-1/3 h-px bg-linear-to-r from-transparent via-cyan-200/35 to-transparent"
        animate={{ x: ["-40%", "40%"], opacity: [0.2, 0.7, 0.2] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute left-1/4 top-0 h-full w-px bg-linear-to-b from-transparent via-violet-200/25 to-transparent"
        animate={{ y: ["-20%", "20%"], opacity: [0.12, 0.45, 0.12] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <svg className="absolute inset-0 h-full w-full opacity-50" aria-hidden="true">
        <line x1="12%" y1="25%" x2="34%" y2="18%" stroke="rgba(125,211,252,0.35)" strokeWidth="1" />
        <line x1="34%" y1="18%" x2="58%" y2="30%" stroke="rgba(196,181,253,0.3)" strokeWidth="1" />
        <line x1="58%" y1="30%" x2="78%" y2="18%" stroke="rgba(125,211,252,0.28)" strokeWidth="1" />
        <line x1="34%" y1="18%" x2="24%" y2="62%" stroke="rgba(255,255,255,0.18)" strokeWidth="1" />
        <line x1="58%" y1="30%" x2="50%" y2="70%" stroke="rgba(110,231,183,0.28)" strokeWidth="1" />
        <line x1="50%" y1="70%" x2="76%" y2="60%" stroke="rgba(255,255,255,0.18)" strokeWidth="1" />
      </svg>
      {nodes.map((node, index) => (
        <motion.div
          key={node.label}
          className="absolute hidden rounded-md border border-white/15 bg-black/45 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-300 shadow-[0_0_24px_rgba(125,211,252,0.08)] backdrop-blur sm:block"
          style={{ left: node.x, top: node.y }}
          animate={{ y: [0, index % 2 ? -5 : 5, 0], opacity: [0.55, 1, 0.55] }}
          transition={{ duration: 4 + index * 0.35, repeat: Infinity, ease: "easeInOut" }}
        >
          {node.label}
        </motion.div>
      ))}
    </div>
  );
}
