import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Reveal } from "./Reveal";

const NOTES = [
  {
    body:
      "We do not design for seasons. We design for the long, quiet life of an object — the way a garment learns the shoulder of its owner, the way it carries language across years.",
    source: "From the atelier journal",
    place: "Durban",
  },
  {
    body:
      "Nakanjani means 'by any means'. It is not a slogan. It is a posture — the patient insistence that a piece of cotton can hold a whole sentence of culture if you sit with it long enough.",
    source: "On the name",
    place: "Founder's note",
  },
  {
    body:
      "South African luxury is not imported. It is woven from the streets that raised us, the languages spoken in our houses, the colours of a Durban afternoon — and then quietened down until only the intent remains.",
    source: "Manifesto fragment",
    place: "Archive N°01",
  },
];

export function NakanjaniNotes() {
  const [i, setI] = useState(0);
  const n = NOTES[i];
  const prev = () => setI((p) => (p - 1 + NOTES.length) % NOTES.length);
  const next = () => setI((p) => (p + 1) % NOTES.length);

  return (
    <section id="notes" className="bg-background py-24 md:py-36 border-t hairline">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <Reveal>
          <p className="font-heading text-[10px] md:text-xs tracking-eyebrow uppercase text-muted-foreground">
            — Nakanjani Notes —
          </p>
        </Reveal>

        <Reveal delay={120}>
          <div className="mt-12 md:mt-16 min-h-[320px] flex flex-col justify-center">
            <blockquote
              key={i}
              className="font-editorial italic text-2xl md:text-4xl leading-[1.3] text-foreground animate-fade-up"
            >
              "{n.body}"
            </blockquote>

            <div className="mt-10 font-heading text-[10px] tracking-eyebrow uppercase text-muted-foreground">
              {n.source} · {n.place}
            </div>
          </div>
        </Reveal>

        <div className="mt-10 flex items-center justify-center gap-8">
          <button
            aria-label="Previous note"
            onClick={prev}
            className="h-11 w-11 flex items-center justify-center border hairline rounded-full transition-colors hover:bg-foreground hover:text-background hover:border-foreground"
          >
            <ArrowLeft size={16} strokeWidth={1} />
          </button>
          <span className="font-heading text-xs tracking-widest tabular-nums">
            {String(i + 1).padStart(2, "0")} / {String(NOTES.length).padStart(2, "0")}
          </span>
          <button
            aria-label="Next note"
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
