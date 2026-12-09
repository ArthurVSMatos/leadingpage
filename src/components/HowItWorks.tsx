import { Reveal } from './MotionPrimitives';

const STEPS = [
  {
    step: '01',
    title: '1. Você pede uma prévia',
    description:
      'Conversamos rápido no WhatsApp e eu preparo um modelo visual para você ver como fica.',
  },
  {
    step: '02',
    title: '2. Aprovação e ajustes',
    description:
      'Você avalia o visual, pede os ajustes que quiser e só avançamos quando estiver satisfeito.',
  },
  {
    step: '03',
    title: '3. Seu site no ar',
    description:
      'Em poucos dias sua página está publicada, rápida e pronta para receber clientes.',
  },
] as const;

export function HowItWorks() {
  return (
    <section id="como-funciona" className="bg-[#FAFAF9] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <Reveal>
          <div className="max-w-xl">
            <span className="text-[11px] font-semibold tracking-[0.14em] text-[#A68A56] uppercase">
              COMO FUNCIONA
            </span>
            <h2 className="mt-3 font-display text-2xl font-semibold text-[#18181B] sm:text-3xl">
              Simples, transparente e sem termos difíceis.
            </h2>
          </div>
        </Reveal>

        <div className="relative mt-12">
          {/* Fine Architectural Connecting Line on Desktop */}
          <div
            aria-hidden="true"
            className="absolute top-6 right-8 left-8 hidden h-px bg-[#E4E4E7] md:block"
          />

          <div className="grid gap-8 md:grid-cols-3 lg:gap-12">
            {STEPS.map((item, idx) => (
              <Reveal key={item.step} delay={idx * 0.08}>
                <div className="relative">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#E4E4E7] bg-white font-display text-sm font-semibold text-[#A68A56] shadow-[0_2px_8px_-2px_rgba(24,24,27,0.04)]">
                    {item.step}
                  </div>
                  <h3 className="mt-6 font-display text-lg font-semibold text-[#18181B]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#52525B]">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
