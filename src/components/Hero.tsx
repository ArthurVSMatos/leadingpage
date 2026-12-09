import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Star,
} from 'lucide-react';
import { GENERAL_WHATSAPP_URL } from '../constants/links';
import { LUXURY_EASE } from './MotionPrimitives';

const CLINIC_SERVICES = [
  'Implantes & Reabilitação',
  'Lentes em Porcelana',
  'Estética Orofacial',
] as const;

export function Hero() {
  const [selectedService, setSelectedService] = useState<string>(CLINIC_SERVICES[0]);

  return (
    <section className="relative overflow-hidden bg-[#FAFAF9] pt-12 pb-20 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28">
      {/* Subtle architectural radial glow in warm alabaster/sand */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 -z-0 h-[520px] w-[520px] translate-x-1/4 -translate-y-1/4 rounded-full bg-[#F3F2EE] opacity-80 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Coluna Esquerda: Clareza e Confiança */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: LUXURY_EASE }}
            className="lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#A68A56]/30 bg-[#A68A56]/[0.06] px-3.5 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#A68A56]" />
              <span className="text-[11px] font-semibold tracking-[0.14em] text-[#A68A56] uppercase">
                SITES E PÁGINAS DE ALTA CONVERSÃO
              </span>
            </div>

            <h1 className="mt-6 font-display text-3xl leading-[1.15] font-semibold text-[#18181B] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.13]">
              Um site elegante que passa confiança e traz clientes para o seu WhatsApp.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#52525B] sm:text-lg">
              Criamos páginas modernas, leves e fáceis de navegar para clínicas, escritórios e
              empresas que querem ser encontradas no Google e vender mais.
            </p>

            <div className="mt-8 flex flex-col items-start gap-3.5">
              <a
                href={GENERAL_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2.5 rounded-lg bg-[#059669] px-6 py-3.5 text-sm font-medium text-white shadow-[0_8px_20px_-6px_rgba(5,150,105,0.35)] transition-all duration-200 hover:bg-[#047857] hover:shadow-[0_10px_24px_-6px_rgba(5,150,105,0.45)] sm:text-base"
              >
                <MessageCircle className="h-4 w-4 shrink-0" strokeWidth={2} />
                <span>Ver uma prévia gratuita do meu site</span>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={2}
                />
              </a>

              <p className="flex items-center gap-2 text-xs font-medium text-[#52525B] sm:text-sm">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#A68A56]" strokeWidth={2} />
                <span>Entrega rápida em até 48h • Sem mensalidades obrigatórias</span>
              </p>
            </div>
          </motion.div>

          {/* Coluna Direita: O Efeito "Uau" Visual */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.15, ease: LUXURY_EASE }}
            className="relative lg:col-span-6"
          >
            {/* Floating Browser Composition */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="relative mx-auto max-w-lg lg:max-w-none"
            >
              {/* Main Desktop Frame */}
              <div className="overflow-hidden rounded-2xl border border-[#E4E4E7] bg-white shadow-[0_24px_50px_-16px_rgba(24,24,27,0.09)]">
                {/* Browser Chrome */}
                <div className="flex items-center justify-between border-b border-[#E4E4E7] bg-[#FAFAF9] px-4 py-3">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#E4E4E7]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#E4E4E7]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#E4E4E7]" />
                  </div>
                  <div className="flex items-center gap-1.5 rounded-md border border-[#E4E4E7] bg-white px-3 py-1 text-[11px] font-medium text-[#52525B]">
                    <ShieldCheck className="h-3 w-3 text-[#059669]" />
                    <span>clinicalumiere.com.br</span>
                  </div>
                  <span className="text-[10px] font-medium tracking-wider text-[#A68A56] uppercase">
                    Prévia
                  </span>
                </div>

                {/* Simulated Boutique Clinic Interface */}
                <div className="p-5 sm:p-6">
                  {/* Simulated Mini Navbar */}
                  <div className="flex items-center justify-between border-b border-[#E4E4E7]/70 pb-4">
                    <div>
                      <p className="font-display text-sm font-semibold tracking-tight text-[#18181B]">
                        Lumière<span className="text-[#A68A56]">.</span> Odontologia
                      </p>
                      <p className="flex items-center gap-1 text-[10px] text-[#52525B]">
                        <MapPin className="h-2.5 w-2.5 text-[#A68A56]" />
                        Jardins • São Paulo
                      </p>
                    </div>
                    <span className="rounded-md border border-[#E4E4E7] bg-[#FAFAF9] px-2.5 py-1 text-[11px] font-medium text-[#18181B]">
                      Agendar consulta
                    </span>
                  </div>

                  {/* Simulated Clinic Hero Grid */}
                  <div className="mt-5 grid grid-cols-12 gap-4 items-center">
                    <div className="col-span-7 space-y-3">
                      {/* Google 5.0 Reviews Pill */}
                      <div className="inline-flex items-center gap-1.5 rounded-full border border-[#E4E4E7] bg-[#FAFAF9] px-2.5 py-1">
                        <div className="flex items-center gap-0.5 text-[#A68A56]">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star key={i} className="h-2.5 w-2.5 fill-[#A68A56]" />
                          ))}
                        </div>
                        <span className="text-[10px] font-semibold text-[#18181B]">5.0</span>
                        <span className="text-[10px] text-[#52525B]">no Google (148)</span>
                      </div>

                      <h2 className="font-display text-lg leading-snug font-semibold text-[#18181B] sm:text-xl">
                        Cuidado odontológico com conforto e precisão.
                      </h2>

                      <p className="text-[11px] leading-relaxed text-[#52525B]">
                        Atendimento humanizado, ambiente acolhedor e tecnologia digital para o seu
                        sorriso.
                      </p>

                      {/* Interactive Service Selector inside Preview */}
                      <div className="flex flex-wrap gap-1.5 pt-0.5">
                        {CLINIC_SERVICES.map((service) => {
                          const isActive = selectedService === service;
                          return (
                            <button
                              key={service}
                              type="button"
                              onClick={() => setSelectedService(service)}
                              className={`cursor-pointer rounded-md px-2 py-1 text-[10px] font-medium transition-colors ${
                                isActive
                                  ? 'border border-[#A68A56]/50 bg-[#A68A56]/10 text-[#18181B]'
                                  : 'border border-[#E4E4E7] bg-white text-[#52525B] hover:border-[#A68A56]/40'
                              }`}
                            >
                              {service}
                            </button>
                          );
                        })}
                      </div>

                      <div className="pt-1">
                        <a
                          href={GENERAL_WHATSAPP_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-md bg-[#059669] px-3.5 py-2 text-[11px] font-medium text-white shadow-sm transition-colors hover:bg-[#047857]"
                        >
                          <Calendar className="h-3 w-3" />
                          <span>Agendar {selectedService.split(' ')[0]}</span>
                        </a>
                      </div>
                    </div>

                    {/* Clean Architectural Clinic Visual Block (Pure CSS/HTML) */}
                    <div className="col-span-5">
                      <div className="relative overflow-hidden rounded-xl border border-[#E4E4E7] bg-gradient-to-br from-[#F3F2EE] via-[#FAFAF9] to-[#EAE7DF] p-3.5">
                        <div className="aspect-[4/5] flex flex-col justify-between rounded-lg border border-white/80 bg-white/60 p-3 backdrop-blur-xs">
                          <div className="flex items-center justify-between">
                            <span className="h-2 w-8 rounded-full bg-[#A68A56]/30" />
                            <span className="rounded-full bg-[#059669]/10 px-2 py-0.5 text-[9px] font-semibold text-[#059669]">
                              Hoje
                            </span>
                          </div>

                          {/* Minimalist Architectural Arch Illustration */}
                          <div className="my-auto flex flex-col items-center justify-center py-2">
                            <div className="relative flex h-20 w-16 items-end justify-center overflow-hidden rounded-t-full border border-[#A68A56]/35 bg-gradient-to-b from-[#F3F2EE] to-white">
                              <div className="mb-2 h-10 w-8 rounded-t-full border border-[#A68A56]/25 bg-[#FAFAF9]" />
                              <div className="absolute top-3 h-2 w-2 rounded-full bg-[#A68A56]/70" />
                            </div>
                          </div>

                          <div className="space-y-1 border-t border-[#E4E4E7]/80 pt-2">
                            <p className="text-[9px] font-semibold tracking-wider text-[#A68A56] uppercase">
                              Dra. Camila Duarte
                            </p>
                            <p className="text-[10px] font-medium text-[#18181B]">
                              CRO-SP 94.210
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Overlapping Mini Mobile Notification Card */}
              <div className="mt-4 sm:mt-0 sm:absolute sm:-right-4 sm:-bottom-6 sm:w-64">
                <div className="rounded-xl border border-[#E4E4E7] bg-white/95 p-3.5 shadow-[0_18px_36px_-12px_rgba(24,24,27,0.12)] backdrop-blur-md">
                  <div className="flex items-start gap-2.5">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#059669]/10 text-[#059669]">
                      <MessageCircle className="h-4 w-4" strokeWidth={2} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-xs font-semibold text-[#18181B]">Novo contato via site</p>
                        <span className="text-[10px] text-[#52525B]">agora</span>
                      </div>
                      <p className="mt-0.5 truncate text-[11px] text-[#52525B]">
                        “Olá! Gostaria de agendar {selectedService.toLowerCase()}.”
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
