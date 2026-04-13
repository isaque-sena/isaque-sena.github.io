import React from 'react';

const projects = [
  {
    title: 'Análise Exploratória de Vendas (EDA)',
    description:
      'Pipeline completo de análise exploratória de dados de vendas: limpeza, feature engineering, análise de tendências e sazonalidade com Pandas e Matplotlib, gerando insights acionáveis para decisões comerciais.',
    tags: ['Python', 'Pandas', 'EDA', 'Matplotlib'],
    link: 'https://colab.research.google.com/drive/1HENapCwQr_AwKKyi3Aqec_qQjF4zWYma?authuser=1#scrollTo=8kpCaBnFdNVf',
  },
  {
    title: 'Análise de Dados Climáticos',
    description:
      'Estudo exploratório de séries temporais climáticas, aplicando técnicas estatísticas para identificar padrões meteorológicos, variações de temperatura e correlações sazonais com visualizações interativas.',
    tags: ['Python', 'Séries Temporais', 'Estatística'],
    link: 'https://colab.research.google.com/drive/1cuN7fyXgQXiWAZSClbqvqrbXEcQeoIWg',
  },
  {
    title: 'Dashboard de Futebol Europeu',
    description:
      'Dashboard interativo com Python e Streamlit, analisando +12.000 jogos de 5 ligas europeias (2014–2020). Métricas avançadas como xGoals, rankings dinâmicos e análise de desempenho por equipe com filtros interativos.',
    tags: ['Python', 'Streamlit', 'Data Viz', 'xGoals'],
    link: 'https://isaquesena-portfolio-dashfut.streamlit.app/',
  },
  {
    title: 'biblioteca-br (API Open Source)',
    description:
      'Biblioteca Python open-source que unifica o acesso a dados públicos do BACEN e IBGE em uma única interface programática, facilitando a coleta e análise de indicadores econômicos brasileiros.',
    tags: ['Python', 'API', 'Open Source', 'BACEN', 'IBGE'],
    link: 'https://github.com/senaanalytics/biblioteca-br',
  },
  {
    title: 'RoadMap com IA Generativa',
    description:
      'Aplicação que utiliza LLMs para gerar roadmaps de estudo personalizados a partir da descrição de uma vaga de emprego, aplicando prompt engineering para resultados contextualizados.',
    tags: ['LLM', 'Prompt Engineering', 'Streamlit', 'IA Generativa'],
    link: 'https://roadmapai-isaque.streamlit.app/',
  },
];

export const Projects = () => {
  return (
    <section id="projetos" className="border-b border-line/60 py-10">
      <div className="space-y-4">
        <h2 className="text-lg font-semibold">Projetos</h2>
        <div className="space-y-5 text-sm text-ink/70">
          {projects.map((project) => (
            <div key={project.title} className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-semibold text-ink">{project.title}</h3>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-ink/60 hover:text-ink"
                >
                  ver ↗
                </a>
              </div>
              <p>{project.description}</p>
              <div className="flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-ink/5 px-2.5 py-0.5 text-[11px] font-medium text-ink/60"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
