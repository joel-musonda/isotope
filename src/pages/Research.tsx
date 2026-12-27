type Entry = {
  title: string;
  source: string;
  href: string;
  note: string;
};

type Group = {
  label: string;
  title: string;
  entries: Entry[];
};

const groups: Group[] = [
  {
    label: "Foundations",
    title: "How coding agents work.",
    entries: [
      {
        title: "How coding agents work",
        source: "Simon Willison",
        href: "https://simonwillison.net/guides/agentic-engineering-patterns/how-coding-agents-work",
        note: "A clear explanation of the harness: the model, the tools and the loop around them.",
      },
      {
        title: "Designing agentic loops",
        source: "Simon Willison",
        href: "https://simonwillison.net/2025/Sep/30/designing-agentic-loops/",
        note: "How to shape the tools and the loop so an agent can reach a goal and check its work.",
      },
      {
        title: "Building effective AI agents",
        source: "Anthropic",
        href: "https://www.anthropic.com/engineering/building-effective-agents",
        note: "The base patterns for agents and workflows. Starts simple, adds steps only when needed.",
      },
      {
        title: "Unrolling the Codex agent loop",
        source: "OpenAI",
        href: "https://openai.com/index/unrolling-the-codex-agent-loop",
        note: "A look inside a real harness: prompt, model, tool call and observation, in a loop.",
      },
    ],
  },
  {
    label: "Observing software",
    title: "Seeing what a running app does.",
    entries: [
      {
        title: "What is OpenTelemetry?",
        source: "OpenTelemetry",
        href: "https://opentelemetry.io/docs/concepts/what-is-opentelemetry",
        note: "A neutral way to collect traces, metrics and logs from an app. The base for a monitor.",
      },
      {
        title: "Traces",
        source: "OpenTelemetry",
        href: "https://opentelemetry.io/docs/concepts/signals/traces",
        note: "How spans show the full path of one request, and where it slowed down or broke.",
      },
      {
        title: "Logs",
        source: "OpenTelemetry",
        href: "https://opentelemetry.io/docs/concepts/signals/logs",
        note: "Why a shared log shape, linked to a trace, makes production errors easier to read.",
      },
      {
        title: "Getting started with OpenTelemetry in Node.js",
        source: "OpenTelemetry",
        href: "https://opentelemetry.io/docs/languages/js/getting-started/nodejs",
        note: "A short walkthrough: add tracing to a Node app with auto-instrumentation.",
      },
      {
        title: "How to set up instrumentation with OpenTelemetry",
        source: "Next.js",
        href: "https://nextjs.org/docs/app/guides/open-telemetry",
        note: "The official way to add traces and custom spans to a Next.js app.",
      },
      {
        title: "Sentry for React",
        source: "Sentry",
        href: "https://docs.sentry.io/platforms/javascript/guides/react/",
        note: "Error reporting, tracing and session replay for a React frontend.",
      },
      {
        title: "Sentry for Next.js",
        source: "Sentry",
        href: "https://docs.sentry.io/platforms/javascript/guides/nextjs/",
        note: "How to catch runtime errors and slow pages in a Next.js app.",
      },
      {
        title: "Measure Web Vitals using RUM data",
        source: "web.dev",
        href: "https://web.dev/articles/vitals-measurement-getting-started",
        note: "Collect real user data, so you see how the app behaves on a real device.",
      },
      {
        title: "Effective troubleshooting",
        source: "Google SRE",
        href: "https://sre.google/sre-book/effective-troubleshooting/",
        note: "A method for finding the cause of a production fault from telemetry, not guesses.",
      },
    ],
  },
  {
    label: "Building a harness",
    title: "From one loop to a working agent.",
    entries: [
      {
        title: "Build an agent harness from scratch",
        source: "Anirudh Srinivasan",
        href: "https://srini-anirudh.github.io/blogs/build-an-agent-harness-from-scratch",
        note: "Starts from an eight-line loop and adds each piece until the agent can fix a bug and run the tests.",
      },
      {
        title: "How to build a coding agent harness from an empty loop",
        source: "Tejas Kumar",
        href: "https://tej.as/blog/how-to-build-a-coding-agent-harness",
        note: "One model call in a while loop, then one fix per failure you watch happen.",
      },
      {
        title: "Build your own coding agent harness",
        source: "Aabhas Jain",
        href: "https://aabhasjain.in/blog/build-your-own-coding-agent-harness",
        note: "A small harness for any model, with a sandbox, a policy and context rules.",
      },
      {
        title: "Harness engineering: leveraging Codex",
        source: "OpenAI",
        href: "https://openai.com/index/harness-engineering",
        note: "Designing the environment and feedback loops so agents can do reliable work.",
      },
    ],
  },
  {
    label: "Verification",
    title: "Producing code you can trust.",
    entries: [
      {
        title: "Improving deep agents with harness engineering",
        source: "LangChain",
        href: "https://blog.langchain.com/improving-deep-agents-with-harness-engineering",
        note: "A build-verify loop moved the same model from around 30th to the top 5 on a coding benchmark.",
      },
      {
        title: "Closing the verification loop",
        source: "Datadog",
        href: "https://www.datadoghq.com/blog/ai/harness-first-agents",
        note: "Invest in fast automated checks, not in reading every generated line.",
      },
      {
        title: "How to build a Claude Code harness with hooks and tests",
        source: "LogRocket",
        href: "https://blog.logrocket.com/build-claude-code-harness-hooks-and-tests",
        note: "Executable checks at milestones, so the agent gets feedback when a step fails.",
      },
      {
        title: "How to build an agent harness with Claude Code",
        source: "LogRocket",
        href: "https://blog.logrocket.com/building-an-agent-harness-with-claude-code",
        note: "Split plan, generate and verify into narrow roles, with a gate between each one.",
      },
    ],
  },
  {
    label: "Tools",
    title: "Designing what the agent can do.",
    entries: [
      {
        title: "Agent harness design: three patterns",
        source: "Anthropic",
        href: "https://claude.com/blog/harnessing-claudes-intelligence",
        note: "Use what the model already knows and set clear boundaries in the harness.",
      },
      {
        title: "Seeing like an agent",
        source: "Anthropic",
        href: "https://claude.com/blog/seeing-like-an-agent",
        note: "When to add a tool and when to remove one, from the team behind Claude Code.",
      },
      {
        title: "Building a coding agent from scratch: harness architecture",
        source: "Decoding AI",
        href: "https://www.decodingai.com/p/building-a-coding-agent-from-scratch-system-design",
        note: "Harness architecture around the model, from the loop to a remote swarm.",
      },
    ],
  },
];

export default function Research() {
  return (
    <>
      <header className="hero">
        <p className="label">Research</p>
        <h1>Reading list for building agent harnesses.</h1>
        <p>
          A coding agent is a model inside a harness: the tools, the loop and
          the checks around it. This list collects writing on how to build one
          that produces code you can verify, not just code that looks
          plausible. It starts with how to observe a running app, because a
          harness can only fix what it can see.
        </p>
      </header>

      {groups.map((group) => (
        <section key={group.label} aria-labelledby={`${group.label}-title`}>
          <p className="label">{group.label}</p>
          <h2 id={`${group.label}-title`}>{group.title}</h2>
          <ul className="reading">
            {group.entries.map((entry) => (
              <li key={entry.href}>
                <a className="reading-title" href={entry.href}>
                  {entry.title}
                </a>
                <p className="reading-source">{entry.source}</p>
                <p>{entry.note}</p>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}
