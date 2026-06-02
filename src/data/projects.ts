export type ArchitectureNode = {
  label: string;
  tone: "source" | "compute" | "data" | "edge";
};

export type Project = {
  title: string;
  kicker: string;
  description: string;
  category: string[];
  tags: string[];
  stack: string[];
  metrics: string[];
  challenge: string;
  decisions: string[];
  outcome: string;
  complexity: "Production" | "AI System" | "Distributed" | "Low-level";
  accent: "cyan" | "emerald" | "violet" | "amber" | "rose" | "blue";
  architecture: ArchitectureNode[];
};

export const featuredProjects: Project[] = [
  {
    title: "TicketHub",
    kicker: "Institution-scale complaint operations",
    description:
      "A multi-tenant complaint management platform designed around RBAC, workflow state, escalation paths, and structured operational visibility.",
    category: ["fullstack", "backend", "systems"],
    tags: ["RBAC", "Multi-tenant", "Workflow Automation"],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Supabase", "Server Actions"],
    metrics: ["1200+ users", "Role-aware access", "Escalation workflows"],
    challenge:
      "Move institutional complaints out of scattered channels into a reliable system with ownership, auditability, and clear state transitions.",
    decisions: [
      "Modeled roles and permissions as first-class backend concerns.",
      "Separated ticket lifecycle, user scope, and analytics surfaces.",
      "Designed operational dashboards around escalation and resolution signals.",
    ],
    outcome:
      "A production-oriented platform that treats tickets as system state, not just UI rows.",
    complexity: "Production",
    accent: "cyan",
    architecture: [
      { label: "Users", tone: "source" },
      { label: "RBAC Gate", tone: "compute" },
      { label: "Ticket API", tone: "compute" },
      { label: "Workflow DB", tone: "data" },
      { label: "Dashboards", tone: "edge" },
    ],
  },
  {
    title: "AI Smart Wardrobe",
    kicker: "Contextual recommendation engine",
    description:
      "An AI wardrobe system that combines item metadata, user context, visual understanding, and retrieval to recommend outfits that fit intent.",
    category: ["ai", "fullstack"],
    tags: ["RAG", "Computer Vision", "Recommendation Systems"],
    stack: ["Python", "Embeddings", "Vector Retrieval", "React", "Node.js"],
    metrics: ["Metadata ranking", "Context retrieval", "Personalization loop"],
    challenge:
      "Avoid shallow generation by grounding recommendations in actual wardrobe inventory, weather, occasions, and user preferences.",
    decisions: [
      "Stored garment attributes as searchable structured context.",
      "Ranked candidates before generation to keep AI outputs constrained.",
      "Separated ingestion, retrieval, and recommendation orchestration.",
    ],
    outcome:
      "A practical AI product architecture where intelligence is composed into the system instead of pasted on top.",
    complexity: "AI System",
    accent: "violet",
    architecture: [
      { label: "Wardrobe", tone: "source" },
      { label: "Vision Tags", tone: "compute" },
      { label: "Vector Store", tone: "data" },
      { label: "Ranker", tone: "compute" },
      { label: "Outfit UI", tone: "edge" },
    ],
  },
  {
    title: "Hostel Leave & Movement Platform",
    kicker: "Policy-aware student movement system",
    description:
      "A movement tracking platform for hostel workflows with QR-based movement, leave approvals, parent verification, extensions, and attendance-aware operational control.",
    category: ["backend", "fullstack", "systems"],
    tags: ["QR Workflows", "Approvals", "Operational Systems"],
    stack: ["TypeScript", "Node.js", "PostgreSQL", "React", "QR Flows", "Notifications"],
    metrics: ["Parent verification", "Leave extensions", "Attendance integration"],
    challenge:
      "Encode real-world hostel movement rules without making the system brittle as roles, policies, approvals, and emergency edge cases change.",
    decisions: [
      "Modeled requests as state machines instead of loose status strings.",
      "Kept audit events separate from mutable request state.",
      "Used QR checkpoints and parent verification as explicit workflow events.",
    ],
    outcome:
      "A workflow-heavy platform shaped around policy, traceability, attendance visibility, and real-world operational complexity.",
    complexity: "Production",
    accent: "emerald",
    architecture: [
      { label: "Student", tone: "source" },
      { label: "QR Gate", tone: "edge" },
      { label: "Approval API", tone: "compute" },
      { label: "Audit Log", tone: "data" },
      { label: "Admin View", tone: "edge" },
    ],
  },
  {
    title: "Smart Bookmark App",
    kicker: "Realtime personal knowledge system",
    description:
      "A type-safe bookmark system built with Next.js App Router, Supabase, Drizzle ORM, authentication, realtime sync, and scalable data boundaries.",
    category: ["fullstack", "backend", "systems"],
    tags: ["Realtime Sync", "Supabase", "Drizzle ORM"],
    stack: ["Next.js App Router", "TypeScript", "Supabase", "Drizzle ORM", "PostgreSQL", "Auth"],
    metrics: ["Realtime updates", "Typed schema", "Authenticated collections"],
    challenge:
      "Keep personal link capture fast while making the data model typed, synchronized, authenticated, and ready to scale beyond a simple CRUD app.",
    decisions: [
      "Used Drizzle to keep schema and query behavior explicit.",
      "Separated authentication scope from bookmark collection logic.",
      "Designed realtime updates around user-owned data boundaries.",
    ],
    outcome:
      "A production-minded full-stack system that treats bookmarks as synchronized, user-scoped data rather than static saved links.",
    complexity: "Production",
    accent: "blue",
    architecture: [
      { label: "Client", tone: "source" },
      { label: "Auth", tone: "compute" },
      { label: "App Router", tone: "compute" },
      { label: "Drizzle DB", tone: "data" },
      { label: "Realtime UI", tone: "edge" },
    ],
  },
  {
    title: "AI Smart Mirror",
    kicker: "Ambient edge + cloud interface",
    description:
      "An ESP32-based ambient interface that blends device input, voice interaction, and cloud-assisted intelligence for real-time contextual responses.",
    category: ["ai", "systems"],
    tags: ["IoT", "Edge Computing", "Voice UX"],
    stack: ["ESP32", "Python", "Node.js", "Speech APIs", "Cloud Functions"],
    metrics: ["Edge input", "Cloud reasoning", "Realtime feedback"],
    challenge:
      "Balance constrained device behavior with cloud intelligence while keeping the interaction fast and natural.",
    decisions: [
      "Kept device responsibilities focused on sensing and display control.",
      "Moved expensive reasoning into cloud services with compact payloads.",
      "Designed response paths for latency-sensitive interactions.",
    ],
    outcome:
      "A hardware-adjacent AI system that treats the device as part of a broader architecture.",
    complexity: "Distributed",
    accent: "rose",
    architecture: [
      { label: "Sensors", tone: "source" },
      { label: "ESP32", tone: "edge" },
      { label: "Voice API", tone: "compute" },
      { label: "AI Service", tone: "compute" },
      { label: "Mirror UI", tone: "edge" },
    ],
  },
  {
    title: "Fraud Detection System",
    kicker: "Risk scoring from behavioral signals",
    description:
      "A machine learning pipeline for transaction anomaly detection using feature engineering, clustering ensembles, and interpretable risk scoring.",
    category: ["ai", "backend"],
    tags: ["Anomaly Detection", "Feature Engineering", "Risk Scoring"],
    stack: ["Python", "Pandas", "Scikit-learn", "KMeans", "DBSCAN"],
    metrics: ["5000+ records", "Cluster ensembles", "Risk tiers"],
    challenge:
      "Surface suspicious behavior from noisy transaction data without relying on a single brittle model output.",
    decisions: [
      "Built behavioral features before model experimentation.",
      "Compared clustering methods instead of forcing one algorithm.",
      "Translated model output into human-readable risk tiers.",
    ],
    outcome:
      "A pragmatic ML system that values explainability and decision support over black-box scoring.",
    complexity: "AI System",
    accent: "amber",
    architecture: [
      { label: "Transactions", tone: "source" },
      { label: "Features", tone: "compute" },
      { label: "Models", tone: "compute" },
      { label: "Scores", tone: "data" },
      { label: "Review", tone: "edge" },
    ],
  },
  {
    title: "SaaS Billing Engine",
    kicker: "Idempotent revenue infrastructure",
    description:
      "A usage-based billing engine designed around subscription state, metered events, invoice generation, idempotency, and reconciliation.",
    category: ["backend", "systems"],
    tags: ["Billing", "Idempotency", "Reconciliation"],
    stack: ["Node.js", "PostgreSQL", "Queues", "Webhooks", "TypeScript"],
    metrics: ["Metered usage", "Invoice lifecycle", "Audit-safe jobs"],
    challenge:
      "Keep billing accurate when usage events, retries, plan changes, and payment callbacks arrive out of order.",
    decisions: [
      "Made idempotency keys part of the event ingestion contract.",
      "Separated usage ledger, invoice state, and payment reconciliation.",
      "Designed background jobs to be retry-safe by default.",
    ],
    outcome:
      "A backend-first system shaped around correctness, auditability, and operational recovery.",
    complexity: "Production",
    accent: "emerald",
    architecture: [
      { label: "Usage", tone: "source" },
      { label: "Ingest API", tone: "compute" },
      { label: "Ledger", tone: "data" },
      { label: "Invoice Job", tone: "compute" },
      { label: "Payment", tone: "edge" },
    ],
  },
  {
    title: "Multi-threaded HTTP Server",
    kicker: "Low-level concurrency and networking",
    description:
      "A socket-based HTTP server that handles concurrent clients, parses requests, schedules work, and returns responses through a controlled thread model.",
    category: ["backend", "systems"],
    tags: ["Sockets", "Concurrency", "HTTP"],
    stack: ["C++", "TCP Sockets", "Threads", "HTTP Parsing", "Linux"],
    metrics: ["Concurrent clients", "Request pipeline", "Thread scheduling"],
    challenge:
      "Understand server behavior below frameworks by controlling connection handling, parsing, and response lifecycle directly.",
    decisions: [
      "Used explicit socket handling to expose request lifecycle mechanics.",
      "Structured concurrency around worker execution and queue boundaries.",
      "Kept protocol parsing simple but observable for debugging.",
    ],
    outcome:
      "A systems project that demonstrates mechanical sympathy for backend infrastructure.",
    complexity: "Low-level",
    accent: "cyan",
    architecture: [
      { label: "Clients", tone: "source" },
      { label: "Socket", tone: "edge" },
      { label: "Parser", tone: "compute" },
      { label: "Workers", tone: "compute" },
      { label: "Response", tone: "edge" },
    ],
  },
];

export type ProjectItem = {
  title: string;
  problem: string;
  category: string[];
};

export const projects: ProjectItem[] = featuredProjects.map((project) => ({
  title: project.title,
  problem: project.challenge,
  category: project.category,
}));
