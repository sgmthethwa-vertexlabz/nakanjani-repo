import { Link } from "@tanstack/react-router";
import { Reveal } from "./Reveal";
import imgA from "@/assets/tee-a4.jpg.asset.json";
import imgB from "@/assets/tee-a8.jpg.asset.json";

export function TheHouse() {
  return (
    <section id="the-house" className="bg-background py-28 md:py-44 border-t hairline">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10 grid md:grid-cols-12 gap-12 md:gap-20 items-center">
        <div className="md:col-span-7 order-2 md:order-1">
          <Reveal>
            <p className="font-heading text-[10px] md:text-xs tracking-eyebrow uppercase text-muted-foreground">
              — The House —
            </p>
          </Reveal>
          <Reveal delay={120}>
            <h2 className="mt-6 font-display text-5xl md:text-7xl lg:text-8xl leading-[0.95] tracking-wide">
              NAKANJANI
              <br />
              <span className="font-editorial italic font-light tracking-normal">
                — by any means
              </span>
            </h2>
          </Reveal>

          <Reveal delay={260}>
            <div className="mt-10 grid sm:grid-cols-2 gap-x-10 gap-y-8 max-w-2xl">
              <div>
                <p className="font-heading text-[10px] tracking-eyebrow uppercase text-muted-foreground mb-3">
                  — The Name —
                </p>
                <p className="font-editorial italic text-lg leading-relaxed text-foreground/80">
                  From the Zulu phrase <em>nakanjani</em> — an act done with full
                  intent, against all odds.
                </p>
              </div>
              <div>
                <p className="font-heading text-[10px] tracking-eyebrow uppercase text-muted-foreground mb-3">
                  — Born In —
                </p>
                <p className="font-editorial italic text-lg leading-relaxed text-foreground/80">
                  Durban — held by Johannesburg and Cape Town. A country, not a
                  season.
                </p>
              </div>
              <div>
                <p className="font-heading text-[10px] tracking-eyebrow uppercase text-muted-foreground mb-3">
                  — The Vision —
                </p>
                <p className="font-editorial italic text-lg leading-relaxed text-foreground/80">
                  A South African luxury fashion house translating local language
                  into wearable artefacts.
                </p>
              </div>
              <div>
                <p className="font-heading text-[10px] tracking-eyebrow uppercase text-muted-foreground mb-3">
                  — The Influence —
                </p>
                <p className="font-editorial italic text-lg leading-relaxed text-foreground/80">
                  Township typography, Zulu narrative, Durban light, and the slow
                  geometry of the African coast.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={420}>
            <Link
              to="/about"
              className="mt-12 inline-flex items-center gap-3 font-heading text-[10px] tracking-eyebrow uppercase border-b hairline pb-1 hover:opacity-60 transition-opacity"
            >
              Read The Full Story →
            </Link>
          </Reveal>
        </div>

        <div className="md:col-span-5 order-1 md:order-2 grid grid-cols-5 grid-rows-6 gap-3 md:gap-4 h-[420px] md:h-[640px]">
          <Reveal className="col-span-3 row-span-5 row-start-1">
            <div className="relative h-full w-full overflow-hidden bg-muted">
              <img
                src={imgA.url}
                alt="Nakanjani atelier — Durban"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={180} className="col-span-2 row-span-4 row-start-3 col-start-4">
            <div className="relative h-full w-full overflow-hidden bg-muted">
              <img
                src={imgB.url}
                alt="Nakanjani craft detail"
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
