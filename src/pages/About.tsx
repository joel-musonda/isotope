import { Section } from "../components/Section";

const steps = [
  {
    title: "Monitor",
    body: "Isotope connects to a running app and records errors, failed requests and how people use each feature.",
  },
  {
    title: "Diagnose",
    body: "When something breaks, it reads the logs and traces, then reproduces the fault in a sandbox.",
  },
  {
    title: "Fix",
    body: "It writes a patch and runs the tests. You get the change, the evidence and the test result to review.",
  },
  {
    title: "Suggest",
    body: "It finds features that confuse people, and proposes changes based on what users actually do.",
  },
];

export default function About() {
  return (
    <>
      <header className="hero">
        <p className="wordmark">ISOTOPE</p>
        <h1>Software breaks. Isotope watches it, finds the cause and writes the fix.</h1>
        <p>
          Isotope is an agent harness that monitors running software. It sees
          errors and real user behaviour, works out the cause, and writes a fix
          for you to review.
        </p>
        <a className="more" href="#/manifesto">
          Read the manifesto →
        </a>
      </header>

      <Section id="idea" label="The idea" title="Software that watches itself.">
        <p>
          Most AI tools write code before the software runs. Isotope starts
          after that. It stays connected to a live app, so it can see what
          breaks and why.
        </p>
        <p>
          It also watches how people use each feature. When users get stuck, it
          proposes a change to that feature. Every fix comes with evidence and a
          passing test.
        </p>
      </Section>

      <Section id="loop" label="How it works" title="One loop: monitor, fix, suggest.">
        <ol className="principles">
          {steps.map((step, i) => (
            <li key={step.title}>
              <h2>
                <span>{String(i + 1).padStart(2, "0")}</span> {step.title}
              </h2>
              <p>{step.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="scope" label="Scope" title="Next.js and React first.">
        <p>
          The first version works on Next.js and React apps only. That keeps the
          harness close to one set of tools and conventions. Support for other
          frameworks comes later.
        </p>
      </Section>
    </>
  );
}
