import { ArrowUpRight, Check } from 'lucide-react';
import { PLAN_WHATSAPP_URLS } from '../constants/links';
import { Reveal } from './MotionPrimitives';

interface SolutionPlan {
  number: string;
  title: string;
  badge: string;
  isFeatured?: boolean;
  idealFor: string;
  includes: string[];
  ctaLabel: string;
  ctaHref: string;
}

const SOLUTIONS: SolutionPlan[] = [
  {
    number: '01.',
    title: 'Landing Page Expressa',
    badge: 'ENTREGA EM 48H',
    idealFor:
      'Ideal para quem quer começar rápido, divulgar um serviço específico ou receber contatos do Google e Instagram.',
    includes: [
      'Página única moderna e objetiva',
      'Design adaptado para celular',
      'Botão direto para WhatsApp',
      'Publicação rápida',
    ],
    ctaLabel: 'Solicitar proposta',
    ctaHref: PLAN_WHATSAPP_URLS.landingExpress,
  },
  {
    number: '02.',
    title: 'Site Institucional',
    badge: 'MAIS PROCURADO',
    isFeatured: true,
    idealFor:
      'Ideal para empresas e clínicas que desejam apresentar toda a estrutura, equipe e serviços com máxima credibilidade.',
    includes: [
      'Múltiplas páginas (Início, Sobre, Serviços, Contato)',
      'Visual exclusivo e elegante',
      'Otimização para buscas no Google',
      'Integração com WhatsApp',
    ],
    ctaLabel: 'Solicitar proposta',
    ctaHref: PLAN_WHATSAPP_URLS.institutionalSite,
  },
  {
    number: '03.',
    title: 'Site + Automação no WhatsApp',
    badge: 'ATENDIMENTO 24H',
    idealFor:
      'Para quem recebe muitas mensagens e quer automatizar o primeiro atendimento, triagem e agendamento de clientes.',
    includes: [
      'Site ou Landing Page completa',
      'Bot inteligente no WhatsApp para responder dúvidas frequentes',
      'Triagem e agendamento automático',
      'Encaminhamento de clientes prontos para fechar',
    ],
    ctaLabel: 'Consultar detalhes',
    ctaHref: PLAN_WHATSAPP_URLS.sitePlusWhatsappBot,
  },
];

export function Solutions() {
  return (
    <section id="formatos" className="border-y border-[#E4E4E7]/80 bg-[#F3F2EE] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-[11px] font-semibold tracking-[0.14em] text-[#A68A56] uppercase">
              SOLUÇÕES &amp; FORMATOS
            </span>
            <h2 className="mt-3 font-display text-2xl font-semibold text-[#18181B] sm:text-3xl">
              Escolha o formato ideal para o seu momento
            </h2>
            <p className="mt-2.5 text-base text-[#52525B]">
              Soluções sob medida, sem complicação técnica.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-3 lg:gap-8">
          {SOLUTIONS.map((plan, idx) => (
            <Reveal key={plan.title} delay={idx * 0.08}>
              <article
                className={`flex h-full flex-col justify-between rounded-2xl bg-white p-8 transition-all duration-300 ${
                  plan.isFeatured
                    ? 'border border-[#A68A56] shadow-[0_18px_40px_-16px_rgba(166,138,86,0.18)]'
                    : 'border border-[#E4E4E7] shadow-[0_2px_10px_-4px_rgba(24,24,27,0.04)] hover:border-[#A68A56]/50'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-display text-sm font-semibold text-[#A68A56]">
                      {plan.number}
                    </span>
                    <span
                      className={`rounded-full px-3 py-1 text-[10px] font-semibold tracking-[0.1em] uppercase ${
                        plan.isFeatured
                          ? 'border border-[#A68A56]/40 bg-[#A68A56]/12 text-[#A68A56]'
                          : 'border border-[#E4E4E7] bg-[#FAFAF9] text-[#52525B]'
                      }`}
                    >
                      {plan.badge}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-semibold text-[#18181B]">
                    {plan.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#52525B]">{plan.idealFor}</p>

                  <div className="my-6 h-px w-full bg-[#E4E4E7]/80" />

                  <p className="text-[11px] font-semibold tracking-[0.12em] text-[#18181B] uppercase">
                    O que inclui
                  </p>

                  <ul className="mt-4 space-y-3">
                    {plan.includes.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-[#52525B]">
                        <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#A68A56]/12 text-[#A68A56]">
                          <Check className="h-2.5 w-2.5" strokeWidth={2.5} />
                        </span>
                        <span className="leading-snug">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-2">
                  <a
                    href={plan.ctaHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group flex w-full items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-medium transition-all duration-200 ${
                      plan.isFeatured
                        ? 'bg-[#059669] text-white shadow-[0_6px_16px_-6px_rgba(5,150,105,0.4)] hover:bg-[#047857]'
                        : 'border border-[#E4E4E7] bg-[#FAFAF9] text-[#18181B] hover:border-[#059669] hover:bg-[#059669] hover:text-white'
                    }`}
                  >
                    <span>{plan.ctaLabel}</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
