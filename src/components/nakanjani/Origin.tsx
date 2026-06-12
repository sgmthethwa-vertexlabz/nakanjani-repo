import { Reveal } from "./Reveal";
import imgA from "@/assets/tee-a6.jpg.asset.json";
import imgB from "@/assets/tee-a9.jpg.asset.json";

export function Origin() {
  return (
    <section id="origin" className="bg-background py-24 md:py-40">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10 grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 items-center">
        <div className="md:col-span-6 order-2 md:order-1">
          <Reveal>
            <p className="font-heading text-[10px] md:text-xs tracking-eyebrow uppercase text-muted-foreground">
              — Born in South Africa —
            </p>
          </Reveal>
          <Reveal delay={120}>
            <h2 className="mt-6 font-display text-5xl md:text-7xl lg:text-8xl leading-[0.95] tracking-wide">
              THE
              <br />
              <span className="font-editorial italic font-light tracking-normal">origin</span>
            </h2>
          </Reveal>
          <Reveal delay={260}>
            <div className="mt-10 h-px w-20 bg-foreground/30" />
          </Reveal>
          <Reveal delay={340}>
            <p className="mt-10 font-editorial italic text-xl md:text-2xl leading-relaxed text-foreground/80 max-w-xl">
              Nakanjani transforms local stories, language, and culture into wearable
              statements. Rooted in South African creativity and crafted with a global
              luxury perspective, every collection reflects identity, expression, and
              intentional design.
            </p>
          </Reveal>
          <Reveal delay={460}>
            <p className="mt-10 font-heading text-[10px] tracking-eyebrow uppercase text-muted-foreground">
              — Durban · Johannesburg · Cape Town —
            </p>
          </Reveal>
        </div>

        <div className="md:col-span-6 order-1 md:order-2 grid grid-cols-5 grid-rows-6 gap-3 md:gap-5 h-[420px] md:h-[640px]">
          <Reveal className="col-span-3 row-span-6">
            <div className="relative h-full w-full overflow-hidden bg-muted">
              <img
                src={imgA.url}
                alt="Nakanjani South African heritage"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={180} className="col-span-2 row-span-4 row-start-2">
            <div className="relative h-full w-full overflow-hidden bg-muted">
              <img
                src={imgB.url}
                alt="Nakanjani atelier"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
