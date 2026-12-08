const principles = [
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

export default function Manifesto() {
  return (
    <header className="hero">
      <p className="label">Manifesto</p>
      <h1>What software maintenance should look like.</h1>
      <ol className="principles">
        {principles.map((p, i) => (
          <li key={p.title}>
            <h2>
              <span>{String(i + 1).padStart(2, "0")}</span> {p.title}
            </h2>
            <p>{p.body}</p>
          </li>
        ))}
      </ol>
    </header>
  );
}
