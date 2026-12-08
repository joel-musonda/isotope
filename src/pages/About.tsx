import { Section, Status } from "../components/Section";

export default function About() {
  return (
    <>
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
        <a className="more" href="#/manifesto">
          Read the manifesto →
        </a>
      </header>

      <Section id="idea" label="01 / The idea" title="Beyond generating code.">
        <p>Isotope aims to move beyond AI that simply writes code.</p>
        <p>
          It explores systems that can understand existing software,
          interact with it, investigate problems and establish whether their
          proposed solutions actually work.
        </p>
        <p>Not just generating a fix. Understanding the problem behind it.</p>
      </Section>

      <Section
        id="progress"
        label="02 / Currently building"
        title="Still figuring things out."
      >
        <p>
          Isotope is under active development, exploring agent harnesses,
          software observability, codebase investigation and automated testing.
        </p>
        <p>There’s a long way to go. This page will evolve as the project does.</p>
        <Status />
      </Section>
    </>
  );
}
