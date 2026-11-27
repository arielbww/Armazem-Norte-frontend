import type { ReactNode } from "react";

interface StatePanelProps {
  tone?: "vazio" | "erro";
  title: string;
  children?: ReactNode;
  illustration?: ReactNode;
}

export function StatePanel({ tone = "vazio", title, children, illustration }: StatePanelProps) {
  return (
    <section className={`estado estado-${tone}`} role={tone === "erro" ? "alert" : undefined}>
      {illustration}
      <h2 className="estado-titulo">{title}</h2>
      {children && <div className="estado-texto">{children}</div>}
    </section>
  );
}
