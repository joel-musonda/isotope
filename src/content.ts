export const project = {
  name: "Isotope",
  tagline: "Software Maintenance, Rethought",
  summary:
    "Isotope is an experiment in building software that can help maintain itself. An AI-powered system designed to monitor applications, investigate failures, reproduce bugs and propose verified fixes.",
  author: "Joel Musonda",
};

export const idea = {
  heading: "Beyond generating code.",
  paragraphs: [
    "Isotope aims to move beyond AI that simply writes code.",
    "It explores systems that can understand existing software, interact with it, investigate problems and establish whether their proposed solutions actually work.",
    "Not just generating a fix. Understanding the problem behind it.",
  ],
};

export const principles = [
  {
    title: "Evidence over assumptions",
    body: "An explanation isn’t a diagnosis. Every proposed fix should be grounded in evidence.",
  },
  {
    title: "Verification over confidence",
    body: "A change isn’t a solution just because an AI says it is. It needs to be tested.",
  },
  {
    title: "Transparency over magic",
    body: "Developers should be able to see what happened, what changed and why.",
  },
  {
    title: "Assistance over blind autonomy",
    body: "Software should remain under the control of the people who build it. Important changes deserve human review.",
  },
  {
    title: "Understanding over shortcuts",
    body: "The goal is systems that are genuinely understood, not tools connected together and called innovation.",
  },
];

export const readings = [
  {
    title: "The Mismanaged Geniuses Hypothesis",
    source: "Alex L. Zhang, Zhening Li, Omar Khattab",
    tag: "Agents",
    kind: "Essay",
    url: "https://alexzhang13.github.io/blog/2026/mgh/",
    image: "/readings/mgh.png",
    description:
      "Frontier models may already be good enough; the bottleneck is how each call is managed. A case for letting models decompose and orchestrate their own work rather than simply scaling the model.",
  },
  {
    title: "SWE-bench: Can Language Models Resolve Real-World GitHub Issues?",
    source: "Jimenez et al.",
    tag: "Evaluation",
    kind: "Benchmark",
    url: "https://github.com/SWE-bench/SWE-bench",
    image: "/readings/swe-bench.png",
    description:
      "The benchmark that made issue resolution measurable: real GitHub issues paired with the pull requests that fixed them, scored on whether a generated patch passes the repository’s tests.",
  },
  {
    title: "SWE-agent: Agent-Computer Interfaces Enable Automated Software Engineering",
    source: "Yang et al.",
    tag: "Harness",
    kind: "Paper",
    url: "https://github.com/SWE-agent/SWE-agent",
    image: "/readings/swe-agent.png",
    description:
      "The model is only half the system. A focused agent–computer interface — file viewer, search, editor, shell — changes what a language model can do inside a repository.",
  },
  {
    title: "Agentless: Demystifying LLM-based Software Engineering Agents",
    source: "Xia et al.",
    tag: "Verification",
    kind: "Paper",
    url: "https://github.com/OpenAutoCoder/Agentless",
    image: "/readings/agentless.png",
    description:
      "A deliberately simple, non-agentic pipeline: localise the fault, generate candidate patches, then validate them with tests. A useful counterweight to elaborate agent loops.",
  },
  {
    title: "OpenHands: An Open Platform for AI Software Developers",
    source: "Wang et al.",
    tag: "Platform",
    kind: "Open source",
    url: "https://github.com/All-Hands-AI/OpenHands",
    image: "/readings/openhands.png",
    description:
      "An open runtime for software agents: a sandboxed environment, a standard tool set and a place to run and evaluate agents against real repositories.",
  },
  {
    title: "Terminal-Bench: A Benchmark for Agents in Real Terminals",
    source: "Terminal-Bench",
    tag: "Evaluation",
    kind: "Benchmark",
    url: "https://www.tbench.ai/",
    image: "/readings/terminal-bench.png",
    description:
      "Containerised command-line tasks that require inspecting files, running programs and recovering from mistakes — closer to the environment a maintenance agent actually works in.",
  },
  {
    title: "The Debugging Book",
    source: "Andreas Zeller",
    tag: "Investigation",
    kind: "Book",
    url: "https://www.debuggingbook.org/",
    image: "/readings/debugging-book.png",
    description:
      "An executable book on automating debugging: reproducing failures, reducing inputs, localising causes and explaining why a program misbehaves.",
  },
  {
    title: "What Is Observability?",
    source: "Honeycomb",
    tag: "Monitoring",
    kind: "Guide",
    url: "https://www.honeycomb.io/what-is-observability",
    image: "/readings/observability.jpg",
    description:
      "Why logs, metrics and traces matter, and how observability differs from monitoring: understanding systems whose failures you did not anticipate.",
  },
  {
    title: "Measuring AI Ability to Complete Long Software Tasks",
    source: "METR",
    tag: "Capability",
    kind: "Research",
    url: "https://metr.org/blog/2025-03-19-measuring-ai-ability-to-complete-long-tasks/",
    image: "/readings/metr.png",
    description:
      "Measures agents by the length of software task they can complete, not just a benchmark score. The horizon is growing, but reliability over long tasks remains the constraint.",
  },
  {
    title: "Building Effective AI Agents",
    source: "Anthropic",
    tag: "Harness",
    kind: "Guide",
    url: "https://www.anthropic.com/engineering/building-effective-agents",
    image: "/readings/building-agents.jpg",
    description:
      "A practical taxonomy of agent patterns — prompt chaining, routing, orchestrator–workers, evaluator–optimisers — and a case for starting with the simplest design that works.",
  },
];
