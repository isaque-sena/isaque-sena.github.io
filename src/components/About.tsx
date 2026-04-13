import React from 'react';

export const About = () => {
  return (
    <section id="sobre" className="border-b border-line/60 py-10">
      <div className="space-y-3">
        <h2 className="text-lg font-semibold">Sobre</h2>
        <p className="text-sm leading-relaxed text-ink/70">
          Me chamo Isaque, tenho 22 anos, sou estudante de Ciência da
          Computação e atuo na interseção entre dados, estatística e
          inteligência artificial.
        </p>
        <p className="text-sm leading-relaxed text-ink/70">
          Minha abordagem combina análise exploratória de dados, modelagem
          preditiva e construção de pipelines automatizados para transformar
          dados brutos em decisões de negócio. Utilizo Python, SQL e
          ferramentas de BI para extrair valor real de conjuntos de dados
          complexos, sempre com foco em impacto estratégico e escalabilidade.
        </p>
      </div>
    </section>
  );
};
