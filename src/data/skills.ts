export type SkillGroup = {
  title: string;
  summary: string;
  tools: string[];
  connectsTo: string[];
  proof: string;
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Backend Systems",
    summary: "API boundaries, workflow state, idempotent jobs, auth, and service reliability.",
    tools: ["Node.js", "Express", "TypeScript", "REST APIs", "Server Actions"],
    connectsTo: ["Databases", "Architecture", "Infrastructure"],
    proof: "TicketHub, SaaS Billing Engine, Hostel Movement Platform",
  },
  {
    title: "AI & ML",
    summary: "Retrieval, orchestration, feature engineering, ranking, and applied model evaluation.",
    tools: ["Python", "Embeddings", "RAG", "Scikit-learn", "Computer Vision"],
    connectsTo: ["Backend Systems", "Databases", "Product UX"],
    proof: "AI Smart Wardrobe, Fraud Detection, Smart Bookmark App",
  },
  {
    title: "Infrastructure",
    summary: "Queues, workers, deployment boundaries, background processing, and observability-minded design.",
    tools: ["Queues", "Workers", "Webhooks", "Supabase", "Cloud Functions"],
    connectsTo: ["Backend Systems", "Architecture", "Databases"],
    proof: "Billing retries, AI enrichment pipelines, real-time operational dashboards",
  },
  {
    title: "Frontend",
    summary: "Interface systems for dashboards, admin tools, responsive flows, and technical storytelling.",
    tools: ["React", "Next.js", "Tailwind", "Framer Motion", "Accessibility"],
    connectsTo: ["Backend Systems", "Product UX", "Architecture"],
    proof: "Portfolio, TicketHub admin surfaces, approval dashboards",
  },
  {
    title: "Databases",
    summary: "Relational modeling, indexes, transactional state, ledgers, and retrieval-friendly metadata.",
    tools: ["PostgreSQL", "MySQL", "MongoDB", "Vector Stores", "Audit Logs"],
    connectsTo: ["Backend Systems", "AI & ML", "Infrastructure"],
    proof: "Ticket state, billing ledgers, wardrobe metadata, bookmark index",
  },
  {
    title: "Architecture",
    summary: "Domain decomposition, system boundaries, policy modeling, and production tradeoffs.",
    tools: ["RBAC", "State Machines", "Multi-tenancy", "Event Logs", "System Design"],
    connectsTo: ["Backend Systems", "Infrastructure", "Product UX"],
    proof: "Multi-tenant TicketHub, approval workflows, idempotent billing",
  },
  {
    title: "Tooling",
    summary: "Typed development workflows, automation, debugging habits, and code quality loops.",
    tools: ["Git", "ESLint", "TypeScript", "CLI Tools", "Testing Mindset"],
    connectsTo: ["Backend Systems", "Frontend", "Infrastructure"],
    proof: "Refactoring, API contracts, reusable components, maintainable project structure",
  },
];
