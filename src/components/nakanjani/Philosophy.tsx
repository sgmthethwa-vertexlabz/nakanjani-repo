import { Reveal } from "./Reveal";

export function Philosophy() {
  return (
    <section id="philosophy" className="relative bg-foreground text-background py-28 md:py-44 overflow-hidden">
      <div className="mx-auto max-w-3xl px-6 text-center">
        <Reveal>
          <p className="font-heading text-[10px] md:text-xs tracking-eyebrow uppercase opacity-70">
            — Manifesto —
          </p>
        </Reveal>
        <Reveal delay={120}>
          <h2 className="mt-8 font-display text-5xl md:text-7xl lg:text-8xl tracking-wide leading-[0.95]">
            OUR
            <br />
            <span className="font-editorial italic font-light tracking-normal">philosophy</span>
          </h2>
        </Reveal>

        <Reveal delay={280}>
          <div className="mx-auto my-12 md:my-16 h-px w-24 bg-background/40" />
        </Reveal>

        <Reveal delay={360}>
          <div className="space-y-8 font-editorial text-xl md:text-2xl leading-relaxed text-background/85">
            <p>
              We design at the threshold between garment and gesture — believing
              that clothing, at its highest form, is a quiet act of self-portraiture.
            </p>
            <p>
              Each piece is conceived slowly, produced in measured quantities, and
              finished by hand. There is no season. There is only the patient
              accumulation of <span className="italic">presence</span>.
            </p>
            <p className="font-sans not-italic text-sm tracking-widest uppercase pt-6 opacity-70">
              — The Atelier, Antwerp
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
