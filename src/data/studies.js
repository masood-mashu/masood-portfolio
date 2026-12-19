export const studies = {
  "01": {
    title: "What did we decide in that meeting?",
    summary:
      "A private meeting assistant that traces answers back to what people actually said.",
    problem:
      "A week after a meeting, I might remember a decision but forget who agreed to do the work. I wanted to ask one question and find the exact exchange.",
    choice:
      "I scoped each Qdrant search to the signed-in account. Lyzr gets the relevant excerpts first and can say when the transcript doesn’t contain an answer.",
    prompt: "Ask about a sample meeting",
    choices: [
      [
        "Who owns the demo?",
        "Anika volunteered to record it.",
        "09:14 · Anika — “I’ll record the product demo.”",
      ],
      [
        "When is it due?",
        "The recording is due on Friday.",
        "09:16 · Kiran — “Let’s have that recording by Friday.”",
      ],
      [
        "What’s the budget?",
        "No budget was recorded.",
        "The transcript contains no supporting passage.",
      ],
    ],
  },
  "02": {
    title: "One search box, four kinds of evidence.",
    summary:
      "A prototype for exploring synthetic Karnataka police records in plain language.",
    problem:
      "A district count, a connection between two cases and an incident narrative are different kinds of questions. A single text search can’t answer all three reliably.",
    choice:
      "I split queries into four paths and exposed the route alongside the evidence. Reviewers can see how a result was produced. The prototype uses synthetic FIR records.",
    prompt: "Pick a sample question to see its route",
    choices: [
      [
        "Cases by district?",
        "Structured query",
        "Group case records by district and count the rows.",
      ],
      [
        "Shared names?",
        "Relationship graph",
        "Look up links between cases. A shared name alone does not establish identity.",
      ],
      [
        "What happened first?",
        "Timeline",
        "Sort dated events and keep each source record attached.",
      ],
      [
        "What was reported?",
        "Narrative retrieval",
        "Retrieve relevant passages from the case descriptions.",
      ],
    ],
  },
  "03": {
    title: "Can an agent learn what to fix first?",
    summary:
      "A training environment where agents find and repair accessibility issues on a limited budget.",
    problem:
      "Some barriers are hidden until an agent audits a page. Every inspection uses a step that the agent could have spent on a repair.",
    choice:
      "I modeled a page as a small JSON tree. The agent can inspect it, edit attributes and finish. A deterministic baseline makes it possible to compare repair strategies on the same tasks.",
    prompt: "Inspect a sample repair",
    choices: [
      [
        "Audit",
        "One unnamed button",
        "An icon-only search button has no accessible name.",
      ],
      [
        "Repair",
        "Add a programmatic label",
        '<button aria-label="Search">…</button>',
      ],
      [
        "Verify",
        "One issue resolved",
        "The search control now has a name that assistive technology can announce.",
      ],
    ],
  },
  "04": {
    title: "Where should a model’s authority end?",
    summary:
      "A payment recovery prototype that checks AI suggestions against explicit rules.",
    problem:
      "A failed payment can produce duplicate events. A plausible suggestion from a model is a poor reason to contact someone twice.",
    choice:
      "Gemini proposes an action. Code checks event identity, timing and policy before any state change. The audit ledger records what happened.",
    prompt: "Test a sample reminder against the rules",
    choices: [
      [
        "New event",
        "Eligible for review",
        "The event is new, the contact window is open and the reminder cap hasn’t been reached.",
      ],
      [
        "Duplicate",
        "Skip the action",
        "The event ID is already recorded. Replaying it should have no extra effect.",
      ],
      [
        "Quiet hours",
        "Defer the reminder",
        "The proposed message falls outside the contact window.",
      ],
    ],
  },
};
