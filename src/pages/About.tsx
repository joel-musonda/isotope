import { Reveal } from "../components/Reveal";
import { idea, project } from "../content";

export function AboutPage() {
  return (
    <>
      <header className="hero">
        <div className="rule" aria-hidden="true">
          <span className="rule-diamond" />
          <span className="rule-node" />
        </div>

        <h1 className="brand">{project.name}</h1>
        <p className="tagline">{project.tagline}.</p>

        <p className="lede">{project.summary}</p>
      </header>

      <Reveal>
        <section className="section">
          <p className="section-label">About</p>
          <h2 className="section-title">{idea.heading}</h2>
          <div className="prose">
            {idea.paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
          <p className="page-next">
            <a href="#/principles">
              Read the principles <span aria-hidden="true">→</span>
            </a>
          </p>
        </section>
      </Reveal>
    </>
  );
}
