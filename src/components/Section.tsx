import type { ReactNode } from "react";

export function Section({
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
    <section aria-labelledby={`${id}-title`}>
      <p className="label">{label}</p>
      <h2 id={`${id}-title`}>{title}</h2>
      {children}
    </section>
  );
}
