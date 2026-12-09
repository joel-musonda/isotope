export function PageHeader({
  label,
  title,
  intro,
}: {
  label: string;
  title: string;
  intro?: string;
}) {
  return (
    <header className="page-head">
      <div className="rule" aria-hidden="true">
        <span className="rule-diamond" />
        <span className="rule-node" />
      </div>
      <p className="section-label">{label}</p>
      <h1 className="page-title">{title}</h1>
      {intro && <p className="section-intro">{intro}</p>}
    </header>
  );
}
