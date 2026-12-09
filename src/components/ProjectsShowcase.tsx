import { ArrowUpRight, Building2, CalendarCheck, Check, Clock, Shield, Sparkles, Star } from 'lucide-react';
import { GENERAL_WHATSAPP_URL } from '../constants/links';
import { Reveal } from './MotionPrimitives';

export function ProjectsShowcase() {
  return (
    <section id="projetos" className="bg-[#FAFAF9] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-xl">
              <span className="text-[11px] font-semibold tracking-[0.14em] text-[#A68A56] uppercase">
                EXEMPLOS DE PROJETOS
              </span>
              <h2 className="mt-3 font-display text-2xl font-semibold text-[#18181B] sm:text-3xl">
                Padrão visual dos nossos projetos
              </h2>
              <p className="mt-2.5 text-base text-[#52525B]">
                Layouts limpos, organizados e pensados para encantar seus clientes.
              </p>
            </div>
            <a
              href={GENERAL_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#18181B] transition-colors hover:text-[#059669]"
            >
              <span>Solicitar modelo para o meu segmento</span>
              <ArrowUpRight className="h-4 w-4 text-[#A68A56]" />
            </a>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {/* Exemplo 01: Saúde & Odontologia */}
          <Reveal delay={0.05}>
            <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E4E4E7] bg-white shadow-[0_2px_12px_-4px_rgba(24,24,27,0.04)] transition-all duration-300 hover:border-[#A68A56]/50 hover:shadow-[0_20px_40px_-16px_rgba(24,24,27,0.09)]">
              {/* Mockup Canvas */}
              <div className="border-b border-[#E4E4E7] bg-[#F3F2EE] p-6 sm:p-8">
                <div className="overflow-hidden rounded-xl border border-[#E4E4E7] bg-white shadow-sm transition-transform duration-500 ease-out group-hover:-translate-y-1">
                  {/* Browser Top */}
                  <div className="flex items-center justify-between border-b border-[#E4E4E7] bg-[#FAFAF9] px-3.5 py-2.5">
                    <div className="flex items-center gap-1">
                      <span className="h-2 w-2 rounded-full bg-[#E4E4E7]" />
                      <span className="h-2 w-2 rounded-full bg-[#E4E4E7]" />
                      <span className="h-2 w-2 rounded-full bg-[#E4E4E7]" />
                    </div>
                    <span className="text-[10px] font-medium text-[#52525B]">
                      institutovita.com.br
                    </span>
                    <span className="h-2 w-6 rounded-full bg-[#A68A56]/30" />
                  </div>

                  {/* Simulated Clinic Content */}
                  <div className="p-5">
                    <div className="flex items-center justify-between">
                      <span className="font-display text-xs font-semibold text-[#18181B]">
                        Instituto Vita<span className="text-[#A68A56]">.</span>
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#059669]/10 px-2.5 py-1 text-[10px] font-medium text-[#059669]">
                        <CalendarCheck className="h-3 w-3" />
                        Agendamento Rápido
                      </span>
                    </div>

                    <div className="mt-4 rounded-xl border border-[#E4E4E7]/80 bg-[#FAFAF9] p-4">
                      <span className="text-[9px] font-semibold tracking-widest text-[#A68A56] uppercase">
                        Odontologia &amp; Bem-estar
                      </span>
                      <h4 className="mt-1 font-display text-base font-semibold text-[#18181B]">
                        Sorrisos naturais com tecnologia sem dor.
                      </h4>
                      <div className="mt-3 flex flex-wrap gap-2">
                        <span className="rounded-md bg-[#059669] px-3 py-1.5 text-[10px] font-medium text-white">
                          Agendar Avaliação
                        </span>
                        <span className="rounded-md border border-[#E4E4E7] bg-white px-3 py-1.5 text-[10px] font-medium text-[#52525B]">
                          Conhecer a Clínica
                        </span>
                      </div>
                    </div>

                    {/* Especialidades Grid */}
                    <div className="mt-4 grid grid-cols-3 gap-2">
                      {[
                        { label: 'Implantes', sub: 'Carga imediata' },
                        { label: 'Ortodontia', sub: 'Alinhadores' },
                        { label: 'Estética', sub: 'Lentes finas' },
                      ].map((spec) => (
                        <div
                          key={spec.label}
                          className="rounded-lg border border-[#E4E4E7]/80 bg-white p-2.5"
                        >
                          <Sparkles className="h-3 w-3 text-[#A68A56]" />
                          <p className="mt-1.5 text-[11px] font-semibold text-[#18181B]">
                            {spec.label}
                          </p>
                          <p className="text-[9px] text-[#52525B]">{spec.sub}</p>
                        </div>
                      ))}
                    </div>

                    {/* Footer Strip */}
                    <div className="mt-4 flex items-center justify-between border-t border-[#E4E4E7]/70 pt-3 text-[10px] text-[#52525B]">
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3 text-[#A68A56]" />
                        Seg a Sáb • Atendimento pontual
                      </span>
                      <span className="flex items-center gap-1 font-medium text-[#18181B]">
                        <Star className="h-3 w-3 fill-[#A68A56] text-[#A68A56]" />
                        4.9 / 5.0
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Project Description */}
              <div className="flex flex-1 flex-col justify-between p-7">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold tracking-[0.14em] text-[#A68A56] uppercase">
                      EXEMPLO 01
                    </span>
                    <span className="rounded-full border border-[#E4E4E7] bg-[#FAFAF9] px-2.5 py-0.5 text-[11px] font-medium text-[#52525B]">
                      Clínicas &amp; Consultórios
                    </span>
                  </div>
                  <h3 className="mt-2.5 font-display text-xl font-semibold text-[#18181B]">
                    Saúde &amp; Odontologia
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
                    Visual claro, acolhedor, botões de agendamento rápido e destaque para
                    especialidades — transmitindo segurança desde o primeiro segundo.
                  </p>
                </div>
              </div>
            </article>
          </Reveal>

          {/* Exemplo 02: Serviços & Negócios Locais */}
          <Reveal delay={0.12}>
            <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E4E4E7] bg-white shadow-[0_2px_12px_-4px_rgba(24,24,27,0.04)] transition-all duration-300 hover:border-[#A68A56]/50 hover:shadow-[0_20px_40px_-16px_rgba(24,24,27,0.09)]">
              {/* Mockup Canvas */}
              <div className="border-b border-[#E4E4E7] bg-[#F3F2EE] p-6 sm:p-8">
                <div className="overflow-hidden rounded-xl border border-[#E4E4E7] bg-white shadow-sm transition-transform duration-500 ease-out group-hover:-translate-y-1">
                  {/* Browser Top */}
                  <div className="flex items-center justify-between border-b border-[#E4E4E7] bg-[#FAFAF9] px-3.5 py-2.5">
                    <div className="flex items-center gap-1">
                      <span className="h-2 w-2 rounded-full bg-[#E4E4E7]" />
                      <span className="h-2 w-2 rounded-full bg-[#E4E4E7]" />
                      <span className="h-2 w-2 rounded-full bg-[#E4E4E7]" />
                    </div>
                    <span className="text-[10px] font-medium text-[#52525B]">
                      mendesassociados.com.br
                    </span>
                    <span className="h-2 w-6 rounded-full bg-[#A68A56]/30" />
                  </div>

                  {/* Simulated Corporate Content */}
                  <div className="p-5">
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1.5 font-display text-xs font-semibold text-[#18181B]">
                        <Building2 className="h-3.5 w-3.5 text-[#A68A56]" />
                        Mendes &amp; Associados
                      </span>
                      <span className="rounded-md border border-[#E4E4E7] bg-[#FAFAF9] px-2.5 py-1 text-[10px] font-medium text-[#18181B]">
                        Falar com Especialista
                      </span>
                    </div>

                    <div className="mt-4 grid grid-cols-12 gap-3 rounded-xl border border-[#E4E4E7]/80 bg-[#FAFAF9] p-4">
                      <div className="col-span-8">
                        <span className="text-[9px] font-semibold tracking-widest text-[#A68A56] uppercase">
                          Consultoria &amp; Projetos
                        </span>
                        <h4 className="mt-1 font-display text-base leading-snug font-semibold text-[#18181B]">
                          Soluções sob medida para sua empresa crescer com segurança.
                        </h4>
                      </div>
                      <div className="col-span-4 flex flex-col items-end justify-center border-l border-[#E4E4E7] pl-3 text-right">
                        <span className="font-display text-lg font-semibold text-[#18181B]">
                          +320
                        </span>
                        <span className="text-[9px] leading-tight text-[#52525B]">
                          empresas atendidas
                        </span>
                      </div>
                    </div>

                    {/* Services Checklist */}
                    <div className="mt-4 space-y-2">
                      {[
                        'Planejamento estratégico e atendimento dedicado',
                        'Orçamento claro e sem burocracia pelo WhatsApp',
                      ].map((item) => (
                        <div
                          key={item}
                          className="flex items-center gap-2 rounded-lg border border-[#E4E4E7]/70 bg-white px-3 py-2"
                        >
                          <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#059669]/10 text-[#059669]">
                            <Check className="h-2.5 w-2.5" strokeWidth={2.5} />
                          </span>
                          <span className="text-[11px] font-medium text-[#18181B]">{item}</span>
                        </div>
                      ))}
                    </div>

                    {/* Direct Contact Bar */}
                    <div className="mt-4 flex items-center justify-between rounded-lg bg-[#18181B] px-3.5 py-2.5 text-white">
                      <span className="flex items-center gap-1.5 text-[10px] text-[#E4E4E7]">
                        <Shield className="h-3 w-3 text-[#A68A56]" />
                        Resposta rápida em horário comercial
                      </span>
                      <span className="rounded bg-[#059669] px-2.5 py-1 text-[10px] font-medium text-white">
                        Solicitar Contato
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Project Description */}
              <div className="flex flex-1 flex-col justify-between p-7">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold tracking-[0.14em] text-[#A68A56] uppercase">
                      EXEMPLO 02
                    </span>
                    <span className="rounded-full border border-[#E4E4E7] bg-[#FAFAF9] px-2.5 py-0.5 text-[11px] font-medium text-[#52525B]">
                      Escritórios &amp; Empresas
                    </span>
                  </div>
                  <h3 className="mt-2.5 font-display text-xl font-semibold text-[#18181B]">
                    Serviços &amp; Negócios Locais
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
                    Visual corporativo leve, apresentação clara dos serviços, prova social e contato
                    direto para gerar orçamentos qualificados todos os dias.
                  </p>
                </div>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
