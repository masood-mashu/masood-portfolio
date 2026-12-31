import { validProject } from "./validate.js";

export const catalog = [
  {
    id: "omimind",
    featured: true,
    name: "OMIMIND",
    descriptor: "A private memory for conversations.",
    type: "Meeting intelligence · HiDevs hackathon",
    description: "Ask who agreed to record a demo, or when it’s due. OMIMIND searches your meeting transcripts and brings the relevant passages into the answer.",
    architecture: [
      { name: "Capture", detail: "Omi webhooks and browser transcripts enter through FastAPI." },
      { name: "Scope", detail: "Supabase verifies the signed-in account before private data access." },
      { name: "Retrieve", detail: "Qdrant searches transcript passages within that account’s memory." },
      { name: "Ground", detail: "Lyzr answers from retrieved meeting context, or reports when it is missing." },
    ],
    stack: ["React", "FastAPI", "Supabase Auth", "Qdrant", "Lyzr"],
    live: "https://omimind.vercel.app/",
    source: "https://github.com/masood-mashu/omimind-2.0",
    event: "HiDevs · Stop Prompting, Solo Agents",
    eventUrl: "https://app.hidevs.xyz/hackathons/stop-prompting-solo-agents-hackathon-2026",
    note: "From conversation to supporting passage",
    evidence: "The read-only demo uses sample meetings, so visitors can explore a decision without connecting a private account.",
  },
  {
    id: "vgam-net",
    featured: true,
    name: "VGAM-Net",
    descriptor: "What would a reviewer need to see?",
    type: "Final-year project · Bangalore Institute of Technology",
    description: "For our final-year project, my teammates and I studied a question about retinal photographs. How can someone reviewing an image tell what led to a prediction?",
    architecture: ["Image", "Question", "Review"],
    stack: ["Computer vision", "Explainable AI"],
    note: "Research questions · team project",
    academic: true,
  },
  {
    id: "a11yfix",
    featured: true,
    name: "A11yFix",
    type: "Accessibility · OpenEnv",
    description: "An agent gets a simplified page tree and a limited number of moves. It must decide when to look for hidden accessibility barriers and when to spend a move fixing one.",
    architecture: ["Audit", "Repair", "Score"],
    stack: ["Python", "FastAPI", "OpenEnv", "Docker"],
    source: "https://github.com/masood-mashu/a11yfix",
    live: "https://huggingface.co/spaces/Masood03/a11yfix",
    note: "A fixed step budget for each repair task",
    evidence: "The April release log records 28 passing tests. They check the environment’s behavior, not full WCAG conformance of the pages it models.",
  },
  {
    id: "incident-commander",
    name: "Incident Commander",
    type: "Incident response · OpenEnv",
    description: "A simulated outage can get worse after a seemingly good decision. I built an environment where agents investigate the cause, choose interventions and face the delayed effects.",
    architecture: ["Observe", "Act", "Reassess"],
    stack: ["Python", "OpenEnv", "FastAPI", "Gradio"],
    live: "https://huggingface.co/spaces/Masood03/incident-commander",
    source: "https://github.com/masood-mashu/incident-commander",
    note: "72 of 100 test incidents resolved by the trained policy",
    evidence: "Across 100 held-out episodes per policy, the trained tabular policy resolved 72 incidents and the heuristic resolved 50. The heuristic earned a higher mean reward, 2.22 versus 1.20.",
    results: "https://github.com/masood-mashu/incident-commander/blob/76ffef551721dadf532d67678936bc65a0985a97/outputs/evals/policy_eval_summary.json",
  },
  {
    id: "rainfall",
    name: "Project Rainfall",
    type: "KSP Datathon · investigation prototype",
    description: "A question about a district count needs a different query from one about a sequence of events. Rainfall routes questions over synthetic FIR records and shows the query path alongside the evidence.",
    architecture: ["Question", "Route", "Evidence"],
    stack: ["React", "Zoho Catalyst", "ZCQL", "RAG"],
    live: "https://project-rainfall-60079554686.development.catalystserverless.in/app/index.html",
    source: "https://github.com/masood-mashu/datathon-2026",
    note: "Prototype · synthetic FIR records",
    evidence: "The project log records successful count, graph and narrative queries. The timeline patch was still awaiting deployment at that check.",
  },
  {
    id: "razp",
    name: "RazP",
    type: "Payment recovery · Razorpay AI Buildathon",
    description: "Gemini interprets a payment failure and proposes a response. I put retry limits, quiet hours and duplicate detection in code so the application can reject a recommendation before it reaches a customer.",
    architecture: ["Event", "Proposal", "Policy", "Action"],
    stack: ["Python", "FastAPI", "Gemini", "PostgreSQL", "Pytest"],
    live: "https://raz-p.vercel.app/",
    source: "https://github.com/masood-mashu/RazP",
    note: "Model proposes · policy decides",
    evidence: "The repository includes regression tests for replay, persistence and payment-state invariants. The demo is a prototype.",
  },
];

export const projects = catalog.filter(validProject);
export const projectPath = id => "/work/" + id;
export const projectAt = path => projects.find(project => projectPath(project.id) === path.replace(/\/$/, ""));
export const ordinal = number => String(number).padStart(2, "0");

export const toolkit = [
  { label: "Languages & data", items: ["Python", "JavaScript", "SQL", "Pandas", "Scikit-learn"] },
  { label: "Applied AI", items: ["Retrieval", "LLM integration", "Agent workflows", "Qdrant", "Gemini"] },
  { label: "Product engineering", items: ["React", "FastAPI", "REST APIs", "Pydantic", "Accessible UI"] },
  { label: "Systems & quality", items: ["PostgreSQL", "Supabase", "Docker", "Pytest", "Git"] },
];
