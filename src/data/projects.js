export const featuredProject = {
  number: "01",
  name: "OMIMIND",
  descriptor: "A private memory for conversations.",
  type: "Meeting intelligence · HiDevs hackathon",
  description:
    "A meeting memory that turns Omi and browser transcripts into searchable context, summaries, decisions, and action items. Answers retrieve supporting passages first, then ask Lyzr to work from that evidence.",
  architecture: [
    {
      name: "Capture",
      detail: "Omi webhooks and browser transcripts enter through FastAPI.",
    },
    {
      name: "Scope",
      detail: "Supabase verifies the signed-in account before private data access.",
    },
    {
      name: "Retrieve",
      detail: "Qdrant searches transcript passages within that account’s memory.",
    },
    {
      name: "Ground",
      detail: "Lyzr answers from retrieved meeting context, or reports when it is missing.",
    },
  ],
  stack: ["React", "FastAPI", "Supabase Auth", "Qdrant", "Lyzr"],
  live: "https://omimind.vercel.app/",
  source: "https://github.com/masood-mashu/omimind-2.0",
  event: "HiDevs · Stop Prompting, Solo Agents",
  eventUrl: "https://app.hidevs.xyz/hackathons/stop-prompting-solo-agents-hackathon-2026",
};

export const projects = [
  {
    number: "02",
    name: "Project Rainfall",
    type: "KSP Datathon · investigation assistant prototype",
    description:
      "A natural-language interface for exploring Karnataka-style FIR records. Separate query paths handle structured counts, co-accused networks, investigation timelines, and retrieval from case narratives, with route and query details visible for review.",
    architecture: ["Question", "Query route", "Evidence"],
    stack: ["React", "Zoho Catalyst", "ZCQL", "RAG"],
    live: "https://project-rainfall-60079554686.development.catalystserverless.in/app/index.html",
    source: "https://github.com/masood-mashu/datathon-2026",
    note: "Prototype · synthetic FIR records",
  },
  {
    number: "03",
    name: "A11yFix",
    type: "Accessibility · reinforcement-learning environment",
    description:
      "An OpenEnv-style environment where an agent inspects a simplified page tree, discovers hidden accessibility violations, and repairs them within a step budget. The task models accessibility work as a sequence of choices rather than a one-shot classification.",
    architecture: ["Audit", "Repair", "Score"],
    stack: ["Python", "FastAPI", "OpenEnv", "Docker"],
    source: "https://github.com/masood-mashu/a11yfix",
    evidence: "28 automated tests · deterministic offline baseline",
  },
  {
    number: "04",
    name: "RazP",
    type: "Payment recovery · Razorpay AI Buildathon",
    description:
      "A recovery engine where Gemini interprets failure context and proposes an action. A deterministic policy layer owns retries, quiet hours, idempotency, state changes, and the audit trail, keeping financial decisions outside the model.",
    architecture: ["Evidence", "AI proposal", "Policy gate", "Action"],
    stack: ["Python", "FastAPI", "Gemini", "PostgreSQL", "Pytest"],
    live: "https://raz-p.vercel.app/",
    source: "https://github.com/masood-mashu/RazP",
    evidence: "99 automated invariant and security tests",
  },
];

export const toolkit = [
  { label: "Languages & data", items: ["Python", "JavaScript", "SQL", "Pandas", "Scikit-learn"] },
  { label: "Applied AI", items: ["Retrieval", "LLM integration", "Agent workflows", "Qdrant", "Gemini"] },
  { label: "Product engineering", items: ["React", "FastAPI", "REST APIs", "Pydantic", "Accessible UI"] },
  { label: "Systems & quality", items: ["PostgreSQL", "Supabase", "Docker", "Pytest", "Git"] },
];
