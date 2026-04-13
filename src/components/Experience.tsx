import React from 'react';

const roles = [
  {
    title: 'Analista de Dados / TI',
    company: 'Grupo GSH',
    period: '2024 — 2025',
    summary:
      'Desenvolvimento de dashboards analíticos em Power BI para monitoramento de KPIs operacionais, aplicando técnicas de DAX avançado e modelagem dimensional. Suporte direto à tomada de decisão estratégica dos stakeholders com análises data-driven.',
  },
  {
    title: 'Estagiário de Dados / TI',
    company: 'Grupo GSH',
    period: '2022 — 2024',
    summary:
      'Construção de pipelines ETL para extração, limpeza e transformação de dados brutos de sistemas ERP. Automação de relatórios de Business Intelligence, reduzindo tempo de geração de insights e otimizando fluxos de informação internos.',
  },
];

export const Experience = () => {
  return (
    <section id="experiencia" className="border-b border-line/60 py-10">
      <div className="space-y-4">
        <h2 className="text-lg font-semibold">Experiência</h2>
        <div className="space-y-4 text-sm text-ink/70">
          {roles.map((role) => (
            <div key={role.title} className="flex flex-col gap-1">
              <div className="flex flex-wrap items-center gap-2 text-sm font-semibold text-ink">
                <span>{role.title}</span>
                <span className="text-ink/50">•</span>
                <span className="text-ink/70">{role.company}</span>
              </div>
              <span className="text-xs text-ink/50">{role.period}</span>
              <p>{role.summary}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
