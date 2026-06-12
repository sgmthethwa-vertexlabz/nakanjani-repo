import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Reveal } from "./Reveal";

const REVIEWS = [
  {
    q: "Nakanjani feels less like a brand and more like an archive I want to live inside. Every seam is considered.",
    name: "Sipho M.",
    place: "Johannesburg",
    rating: 5,
    initials: "SM",
  },
  {
    q: "The hoodie arrived wrapped in linen with a handwritten note. It feels like wearing a story from home.",
    name: "Ayanda N.",
    place: "Durban",
    rating: 5,
    initials: "AN",
  },
  {
    q: "Sculptural, quiet, uncompromising. Nakanjani is South African luxury done with intention.",
    name: "Lunga Z.",
    place: "Cape Town",
    rating: 5,
    initials: "LZ",
  },
];

export function Reviews() {
  const [i, setI] = useState(0);
  const r = REVIEWS[i];
  const prev = () => setI((p) => (p - 1 + REVIEWS.length) % REVIEWS.length);
  const next = () => setI((p) => (p + 1) % REVIEWS.length);

  return (
    <section id="voices" className="bg-background py-24 md:py-36">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <Reveal>
          <p className="font-heading text-[10px] md:text-xs tracking-eyebrow uppercase text-muted-foreground">
            — Community Voices —
          </p>
        </Reveal>

        <Reveal delay={120}>
          <div className="mt-10 md:mt-14 min-h-[320px] md:min-h-[280px] flex flex-col justify-center">
            <p className="font-heading text-xs tracking-widest mb-6 text-foreground/70">
              {"★".repeat(r.rating)}
            </p>
            <blockquote
              key={i}
              className="font-editorial italic text-2xl md:text-4xl leading-[1.3] text-foreground animate-fade-up"
            >
              “{r.q}”
            </blockquote>

            <div className="mt-10 flex items-center justify-center gap-4">
              <div className="h-12 w-12 rounded-full bg-foreground text-background flex items-center justify-center font-heading text-[11px] tracking-widest">
                {r.initials}
              </div>
              <div className="text-left">
                <p className="font-heading text-[11px] tracking-eyebrow uppercase">
                  {r.name}
                </p>
                <p className="font-heading text-[10px] tracking-eyebrow uppercase text-muted-foreground">
                  {r.place}
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="mt-10 flex items-center justify-center gap-8">
          <button
            aria-label="Previous review"
            onClick={prev}
            className="h-11 w-11 flex items-center justify-center border hairline rounded-full transition-colors hover:bg-foreground hover:text-background hover:border-foreground"
          >
            <ArrowLeft size={16} strokeWidth={1} />
          </button>
          <span className="font-heading text-xs tracking-widest tabular-nums">
            {String(i + 1).padStart(2, "0")} / {String(REVIEWS.length).padStart(2, "0")}
          </span>
          <button
            aria-label="Next review"
            onClick={next}
            className="h-11 w-11 flex items-center justify-center border hairline rounded-full transition-colors hover:bg-foreground hover:text-background hover:border-foreground"
          >
            <ArrowRight size={16} strokeWidth={1} />
          </button>
        </div>
      </div>
    </section>
  );
}
