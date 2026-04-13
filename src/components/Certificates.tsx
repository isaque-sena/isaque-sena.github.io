import React from 'react';

const certificates = [
  {
    title: 'Microsoft Power BI para Business Intelligence',
    issuer: 'Data Science Academy',
    hours: '72 horas',
  },
  {
    title: 'Fundamentos de Data Science e inteligência artificial',
    issuer: 'Data Science Academy',
    hours: '24 horas',
  },
  {
    title: 'Introdução a análise de dados com SQL',
    issuer: 'DIO.ME',
    hours: '12 horas',
  },
  {
    title: 'Introdução a ciência de dados com Python',
    issuer: 'DIO.ME',
    hours: '13 horas',
  },
  {
    title: 'Análise de dados com Excel e Copilot',
    issuer: 'DIO.ME',
    hours: '16 horas',
  },
  {
    title: 'Versionamento com Git e GitHub',
    issuer: 'UDEMY',
    hours: '4 horas',
  },
  {
    title: 'Claude code in action',
    issuer: 'ANTHROPIC',
    hours: '10 horas',
  },
  {
    title: 'Building with the Claude API',
    issuer: 'ANTHROPIC',
    hours: '10 horas',
  },
];

export const Certificates = () => {
  return (
    <section id="certificados" className="border-b border-line/60 py-10">
      <div className="space-y-4">
        <h2 className="text-lg font-semibold">Certificados</h2>
        <ul className="space-y-2 text-sm text-ink/70">
          {certificates.map((item) => (
            <li key={item.title} className="flex flex-col gap-1">
              <span className="font-semibold text-ink">{item.title}</span>
              <span className="text-xs text-ink/50">
                {item.issuer} · {item.hours}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
