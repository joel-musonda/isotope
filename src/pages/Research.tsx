import { PageHeader } from "../components/PageHeader";
import { Reveal } from "../components/Reveal";
import { readings } from "../content";

export function ResearchPage() {
  return (
    <>
      <PageHeader
        label="Research"
        title="Notes from what I’m currently exploring."
        intro="A catalogue of readings I’m working through — on agents, evaluation, debugging, observability and verification. This is where I collect what I’m learning as I build Isotope."
      />

      <Reveal>
        <section className="section section--flush">
          <ul className="readings">
            {readings.map((reading) => (
              <li key={reading.title} className="reading">
                <a
                  className="reading-link"
                  href={reading.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${reading.title} (opens in a new tab)`}
                >
                  <div className="reading-media">
                    <img src={reading.image} alt="" loading="lazy" />
                  </div>
                  <div className="reading-body">
                    <span className="reading-kicker">
                      {reading.tag} · {reading.kind}
                    </span>
                    <h2 className="reading-title">{reading.title}</h2>
                    <p className="reading-desc">{reading.description}</p>
                    <div className="reading-foot">
                      <span className="reading-source">{reading.source}</span>
                      <span className="reading-cta">
                        Read <span aria-hidden="true">↗</span>
                      </span>
                    </div>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </Reveal>
    </>
  );
}
