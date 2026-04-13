import React from 'react';

export const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line/60 py-6">
      <div className="mx-auto flex w-full max-w-4xl items-center justify-between px-6 text-xs text-ink/50">
        <span>© {year} Isaque Sena · Rio de Janeiro, Brasil</span>
        <span>Analista de Dados & IA</span>
      </div>
    </footer>
  );
};
