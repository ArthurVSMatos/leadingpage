import { MessageCircle } from 'lucide-react';
import { GENERAL_WHATSAPP_URL } from '../constants/links';

const NAV_ITEMS = [
  { label: 'Por que ter um site', href: '#pilares' },
  { label: 'Projetos', href: '#projetos' },
  { label: 'Formatos', href: '#formatos' },
  { label: 'Como funciona', href: '#como-funciona' },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#E4E4E7]/80 bg-[#FAFAF9]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 lg:px-8">
        <a
          href="#"
          className="font-display text-xl font-semibold tracking-tight text-[#18181B] transition-opacity hover:opacity-80"
          aria-label="studio.arthur — Início"
        >
          studio<span className="text-[#A68A56]">.</span>arthur
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Navegação principal">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#52525B] transition-colors hover:text-[#18181B]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href={GENERAL_WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg border border-[#E4E4E7] bg-white/80 px-4 py-2 text-sm font-medium text-[#18181B] shadow-[0_1px_2px_rgba(24,24,27,0.03)] transition-all hover:border-[#A68A56]/60 hover:bg-white"
        >
          <MessageCircle className="h-4 w-4 text-[#059669]" strokeWidth={1.8} />
          <span>Falar no WhatsApp</span>
        </a>
      </div>
    </header>
  );
}
