import React from 'react';

const skills = [
  'Python (Pandas, Scikit-learn, Matplotlib)',
  'SQL (PostgreSQL, MySQL)',
  'Machine Learning & Deep Learning',
  'Power BI (DAX, M)',
  'ETL / Pipelines de Dados',
  'Estatística Aplicada',
  'APIs REST & Web Scraping',
  'Git / GitHub',
  'Streamlit / Dashboards Interativos',
  'Excel Avançado / Google Sheets',
  'Big Data (conceitos)',
  'Linux CLI',
  'LLMs & Prompt Engineering',
];

export const Skills = () => {
  return (
    <section id="habilidades" className="border-b border-line/60 py-10">
      <div className="space-y-4">
        <h2 className="text-lg font-semibold">Habilidades</h2>
        <div className="flex flex-wrap gap-2 text-xs text-ink/70">
          {skills.map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-line px-3 py-1"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};
