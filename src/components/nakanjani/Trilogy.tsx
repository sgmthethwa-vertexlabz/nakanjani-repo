import { Reveal } from "./Reveal";

export function Trilogy() {
  return (
    <section className="relative bg-background py-28 md:py-44">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <Reveal>
          <p className="font-heading text-[10px] md:text-xs tracking-eyebrow uppercase text-muted-foreground">
            — Chapter I —
          </p>
        </Reveal>

        <Reveal delay={120}>
          <h2 className="mt-8 font-display text-5xl sm:text-7xl md:text-8xl lg:text-[7.5rem] leading-[0.95] tracking-wide">
            ENTER THE
            <br />
            <span className="font-editorial italic font-light tracking-normal">world</span>
          </h2>
        </Reveal>

        <Reveal delay={240}>
          <p className="mt-8 font-editorial text-2xl md:text-3xl italic text-foreground/80">
            of our curated trilogy collection
          </p>
        </Reveal>

        <Reveal delay={360}>
          <div className="mx-auto my-14 md:my-20 flex items-center justify-center gap-6">
            <span className="h-px w-16 md:w-24 bg-foreground/40" />
            <span className="text-[10px] font-heading tracking-eyebrow uppercase text-muted-foreground">
              Three Acts
            </span>
            <span className="h-px w-16 md:w-24 bg-foreground/40" />
          </div>
        </Reveal>

        <Reveal delay={480}>
          <div className="mx-auto max-w-2xl space-y-7 font-editorial text-lg md:text-xl leading-relaxed text-foreground/85">
            <p>
              A house is not measured in seasons. It is measured in
              <span className="italic"> chapters</span> — in the slow accumulation
              of garments that remember the hand that made them.
            </p>
            <p>
              Nakanjani is composed as a trilogy: the everyday, the considered, and
              the archival. Three movements in a single voice. Three thresholds for
              the wardrobe of a quiet life lived loudly.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
