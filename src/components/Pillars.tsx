import { Award, MessageCircle, Smartphone } from 'lucide-react';
import { Reveal } from './MotionPrimitives';

const PILLARS = [
  {
    icon: Award,
    title: 'Primeira impressão impecável',
    description:
      'Antes de agendar ou comprar, o cliente pesquisa seu nome. Um site bonito transmite seriedade e valoriza o seu serviço.',
  },
  {
    icon: MessageCircle,
    title: 'Direto para o seu WhatsApp',
    description:
      'Sem páginas confusas. Tudo é pensado para o visitante clicar e iniciar uma conversa com você em segundos.',
  },
  {
    icon: Smartphone,
    title: 'Pronto para o Google e Celular',
    description:
      'Carregamento rápido e adaptação perfeita para qualquer celular, facilitando que novos clientes encontrem você.',
  },
] as const;

export function Pillars() {
  return (
    <section id="pilares" className="border-y border-[#E4E4E7]/80 bg-[#F3F2EE] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <span className="text-[11px] font-semibold tracking-[0.14em] text-[#A68A56] uppercase">
              POR QUE TER UM SITE BEM FEITO
            </span>
            <h2 className="mt-3 font-display text-2xl font-semibold text-[#18181B] sm:text-3xl">
              Clareza visual que transforma visitantes em atendimentos reais.
            </h2>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3 lg:gap-8">
          {PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <Reveal key={pillar.title} delay={idx * 0.08}>
                <article className="flex h-full flex-col rounded-2xl border border-[#E4E4E7] bg-white p-7 shadow-[0_2px_10px_-4px_rgba(24,24,27,0.04)] transition-all duration-300 hover:border-[#A68A56]/50 hover:shadow-[0_12px_28px_-12px_rgba(24,24,27,0.08)]">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#A68A56]/25 bg-[#A68A56]/[0.07] text-[#A68A56]">
                    <Icon className="h-5 w-5" strokeWidth={1.6} />
                  </div>
                  <h3 className="mt-6 font-display text-lg font-semibold text-[#18181B]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#52525B]">
                    {pillar.description}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
