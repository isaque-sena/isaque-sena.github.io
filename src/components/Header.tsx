import React from 'react';

const menuItems = [
  { label: 'Sobre', href: '#sobre' },
  { label: 'Habilidades', href: '#habilidades' },
  { label: 'Experiência', href: '#experiencia' },
  { label: 'Certificados', href: '#certificados' },
  { label: 'Projetos', href: '#projetos' },
];

export const Header = () => {
  return (
    <header className="fixed inset-x-0 top-0 z-10 border-b border-line/60 bg-page/90 backdrop-blur">
      <div className="mx-auto flex w-full max-w-4xl items-center justify-between px-6 py-4">
        <a href="#inicio" className="text-sm font-semibold tracking-wide">
          Isaque Sena
        </a>
        <nav className="hidden items-center gap-4 text-xs font-medium text-ink/70 sm:flex">
          {menuItems.map((item) => (
            <a key={item.href} href={item.href} className="hover:text-ink">
              {item.label}
            </a>
          ))}
        </nav>
        <a
          href="#contato"
          className="rounded-full border border-line px-3 py-1 text-xs font-semibold hover:border-ink"
        >
          Contato
        </a>
      </div>
    </header>
  );
};
