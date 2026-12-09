import { ArrowUpRight, Instagram, MessageCircle } from 'lucide-react';
import { GENERAL_WHATSAPP_URL, INSTAGRAM_URL } from '../constants/links';
import { Reveal } from './MotionPrimitives';

export function FinalCtaAndFooter() {
  return (
    <div className="border-t border-[#E4E4E7]/80 bg-[#F3F2EE]">
      {/* Chamada Final */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <Reveal>
            <div className="rounded-3xl border border-[#E4E4E7] bg-[#FAFAF9] px-6 py-14 text-center shadow-[0_12px_32px_-16px_rgba(24,24,27,0.06)] sm:px-12 sm:py-16">
              <span className="text-[11px] font-semibold tracking-[0.14em] text-[#A68A56] uppercase">
                PRÓXIMO PASSO
              </span>
              <h2 className="mx-auto mt-3 max-w-xl font-display text-2xl font-semibold text-[#18181B] sm:text-3xl lg:text-[2rem]">
                Quer ver como ficaria o site do seu negócio?
              </h2>
              <p className="mx-auto mt-3.5 max-w-lg text-base leading-relaxed text-[#52525B]">
                Me chame no WhatsApp para conversar sem compromisso e solicitar uma prévia.
              </p>

              <div className="mt-8 flex justify-center">
                <a
                  href={GENERAL_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-center gap-2.5 rounded-lg bg-[#059669] px-7 py-3.5 text-sm font-medium text-white shadow-[0_8px_20px_-6px_rgba(5,150,105,0.35)] transition-all duration-200 hover:bg-[#047857] hover:shadow-[0_10px_24px_-6px_rgba(5,150,105,0.45)] sm:text-base"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" strokeWidth={2} />
                  <span>Conversar com o Arthur no WhatsApp</span>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={2}
                  />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Rodapé Minimalista */}
      <footer className="border-t border-[#E4E4E7]/80 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-sm text-[#52525B] sm:flex-row lg:px-8">
          <div className="flex items-center gap-3">
            <span className="font-display font-semibold tracking-tight text-[#18181B]">
              studio<span className="text-[#A68A56]">.</span>arthur
            </span>
            <span className="text-[#E4E4E7]">|</span>
            <span>© 2026 studio.arthur</span>
          </div>

          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-medium text-[#52525B] transition-colors hover:text-[#18181B]"
          >
            <Instagram className="h-4 w-4 text-[#A68A56]" strokeWidth={1.75} />
            <span>@studio.arthur</span>
          </a>
        </div>
      </footer>
    </div>
  );
}
