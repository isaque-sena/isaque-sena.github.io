import React from 'react';

export const Hero = () => {
  return (
    <section id="inicio" className="border-b border-line/60 pb-10">
      <div className="flex flex-col gap-6">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-ink/60">
          Disponível para oportunidades
        </p>
        <h1 className="text-3xl font-semibold leading-tight sm:text-4xl">
          Isaque Sena
        </h1>
        <p className="text-sm leading-relaxed text-ink/70">
          Analista de Dados & IA — transformando dados complexos em insights
          acionáveis com Python, Machine Learning e visualização estratégica.
        </p>
        <div className="flex flex-wrap gap-2 text-xs text-ink/60">
          <span className="rounded-full border border-line px-3 py-1">
            Análise de Dados
          </span>
          <span className="rounded-full border border-line px-3 py-1">
            Inteligência Artificial
          </span>
          <span className="rounded-full border border-line px-3 py-1">
            Ciência da Computação
          </span>
        </div>
        <div className="flex flex-wrap gap-3 text-xs">
          <a
            href="#projetos"
            className="rounded-full bg-ink px-4 py-2 font-semibold text-page"
          >
            Ver projetos
          </a>
          <a
            href="https://github.com/senaanalytics"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-line px-4 py-2 font-semibold text-ink"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/isaque-sena-794b89233/"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-line px-4 py-2 font-semibold text-ink"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
};
