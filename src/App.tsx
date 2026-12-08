import type { ReactNode } from "react";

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
    body: "I’m interested in building systems I understand, not just connecting tools and calling the result innovation.",
  },
];

function Section({
  id,
  label,
  title,
  children,
}: {
  id: string;
  label: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`}>
      <p className="label">{label}</p>
      <h2 id={`${id}-title`}>{title}</h2>
      {children}
    </section>
  );
}

function Status() {
  return (
    <p className="status">
      <span aria-hidden="true">●</span> In development
    </p>
  );
}

export default function App() {
  return (
    <>
      <nav aria-label="Primary">
        <a href="#about">About</a>
        <a href="#manifesto">Manifesto</a>
        <a href="#progress">Progress</a>
      </nav>

      <main>
        <header className="hero">
          <p className="wordmark">ISOTOPE</p>
          <p className="label">Software maintenance, rethought.</p>
          <h1>Software breaks. Understanding why shouldn’t be so difficult.</h1>
          <p>
            Isotope is an experiment in building software that can help maintain
            itself. An AI-powered system designed to monitor applications,
            investigate failures, reproduce bugs and propose verified fixes.
          </p>
          <Status />
          <a className="more" href="#about">
            Read more ↓
          </a>
        </header>

        <Section id="about" label="01 / The idea" title="Beyond generating code.">
          <p>I want to move beyond AI that simply writes code.</p>
          <p>
            I want to explore systems that can understand existing software,
            interact with it, investigate problems and establish whether their
            proposed solutions actually work.
          </p>
          <p>Not just generating a fix. Understanding the problem behind it.</p>
        </Section>

        <Section
          id="manifesto"
          label="02 / Principles"
          title="What I believe software maintenance should look like."
        >
          <ol className="principles">
            {principles.map((p, i) => (
              <li key={p.title}>
                <h3>
                  <span>{String(i + 1).padStart(2, "0")}</span> {p.title}
                </h3>
                <p>{p.body}</p>
              </li>
            ))}
          </ol>
        </Section>

        <Section
          id="progress"
          label="03 / Currently building"
          title="Still figuring things out."
        >
          <p>
            Isotope is under active development. I’m exploring agent harnesses,
            software observability, codebase investigation and automated
            testing.
          </p>
          <p>There’s a long way to go. This page will evolve as the project does.</p>
          <Status />
        </Section>
      </main>

      <footer>
        <p>An independent engineering project by Joel Musonda.</p>
        <p>© 2026</p>
      </footer>
    </>
  );
}
