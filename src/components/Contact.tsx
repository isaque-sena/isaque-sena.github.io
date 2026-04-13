import React from 'react';

export const Contact = () => {
  return (
    <section id="contato" className="py-10">
      <div className="space-y-4">
        <h2 className="text-lg font-semibold">Contato</h2>
        <p className="text-sm text-ink/70">
          Estou sempre aberto a novos desafios, parcerias estratégicas e
          discussões sobre análise de dados e inteligência artificial.
        </p>
        <div className="flex flex-wrap gap-3 text-xs">
          <a
            href="mailto:isaquesenadasilva1@gmail.com"
            className="rounded-full border border-line px-4 py-2 font-semibold hover:border-ink"
          >
            isaquesenadasilva1@gmail.com
          </a>
          <a
            href="tel:+5521970209311"
            className="rounded-full border border-line px-4 py-2 font-semibold hover:border-ink"
          >
            (21) 97020-9311
          </a>
          <a
            href="https://www.linkedin.com/in/isaque-sena-794b89233/"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-line px-4 py-2 font-semibold hover:border-ink"
          >
            LinkedIn
          </a>
          <a
            href="https://medium.com/@isaquesenna"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-line px-4 py-2 font-semibold hover:border-ink"
          >
            Medium
          </a>
        </div>
      </div>
    </section>
  );
};
