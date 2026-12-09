import { PageHeader } from "../components/PageHeader";
import { Reveal } from "../components/Reveal";
import { principles } from "../content";

export function PrinciplesPage() {
  return (
    <>
      <PageHeader
        label="Principles"
        title="What software maintenance should look like."
      />

      <Reveal>
        <section className="section section--flush">
          <ol className="principles">
            {principles.map((principle, i) => (
              <li key={principle.title}>
                <span className="index">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h2>{principle.title}</h2>
                  <p>{principle.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      </Reveal>

      <p className="page-next">
        <a href="#/research">
          Continue to research <span aria-hidden="true">→</span>
        </a>
      </p>
    </>
  );
}
