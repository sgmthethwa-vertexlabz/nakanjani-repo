import { useRef } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { Reveal } from "./Reveal";
import { COLLECTIONS } from "@/data/collections";

export function Collections() {
  const scroller = useRef<HTMLDivElement>(null);

  const scrollBy = (dir: 1 | -1) => {
    const el = scroller.current;
    if (!el) return;
    const card = el.querySelector("[data-card]") as HTMLElement | null;
    const dist = card ? card.offsetWidth + 24 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * dist, behavior: "smooth" });
  };

  return (
    <section id="collections" className="relative bg-background py-24 md:py-36">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-14 md:mb-20">
          <div>
            <Reveal>
              <p className="font-heading text-[10px] md:text-xs tracking-eyebrow uppercase text-muted-foreground">
                — The Trilogy —
              </p>
            </Reveal>
            <Reveal delay={120}>
              <h2 className="mt-5 font-display text-5xl md:text-7xl lg:text-8xl tracking-wide leading-none">
                Collections
              </h2>
            </Reveal>
          </div>
          <div className="hidden md:flex items-center gap-3">
            <button aria-label="Previous" onClick={() => scrollBy(-1)} className="h-12 w-12 flex items-center justify-center border hairline rounded-full transition-colors hover:bg-foreground hover:text-background hover:border-foreground">
              <ArrowLeft size={18} strokeWidth={1} />
            </button>
            <button aria-label="Next" onClick={() => scrollBy(1)} className="h-12 w-12 flex items-center justify-center border hairline rounded-full transition-colors hover:bg-foreground hover:text-background hover:border-foreground">
              <ArrowRight size={18} strokeWidth={1} />
            </button>
          </div>
        </div>
      </div>

      <div
        ref={scroller}
        className="no-scrollbar flex overflow-x-auto snap-x snap-mandatory scroll-pl-6 md:scroll-pl-10 gap-6 md:gap-8 px-6 md:px-10 pb-2"
        style={{ scrollSnapType: "x mandatory" }}
      >
        {COLLECTIONS.map((c, i) => (
          <article key={c.slug} data-card className="snap-start shrink-0 w-[82%] sm:w-[58%] md:w-[42%] lg:w-[31%]">
            <Reveal delay={i * 120}>
              <Link to="/collections/$slug" params={{ slug: c.slug }} className="group block">
                <div className="relative overflow-hidden bg-muted aspect-[3/4]">
                  <img
                    src={c.image}
                    alt={c.title}
                    loading="lazy"
                    width={1200}
                    height={1600}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,0.61,0.36,1)] group-hover:scale-[1.04]"
                  />
                  <span className="absolute top-4 left-4 font-heading text-[10px] tracking-eyebrow uppercase text-white/90 drop-shadow">
                    {c.n} / 03
                  </span>
                </div>

                <div className="pt-6 md:pt-8">
                  <p className="font-heading text-[10px] tracking-eyebrow uppercase text-muted-foreground">
                    {c.sub}
                  </p>
                  <h3 className="mt-3 font-display text-3xl md:text-4xl tracking-wide">
                    {c.title}
                  </h3>
                  <p className="mt-4 font-editorial italic text-lg text-foreground/75 leading-relaxed max-w-md">
                    {c.purpose}
                  </p>

                  <ul className="mt-5 space-y-1.5">
                    {c.signatures.slice(0, 3).map((s) => (
                      <li
                        key={s}
                        className="font-heading text-[10px] tracking-eyebrow uppercase text-muted-foreground flex items-center gap-2"
                      >
                        <span className="h-px w-3 bg-foreground/30" />
                        {s}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex items-center justify-between border-t hairline pt-5">
                    <span className="font-heading text-xs tracking-widest uppercase text-foreground/80">
                      {c.priceRange}
                    </span>
                    <span className="group/btn inline-flex items-center gap-2 font-heading text-[11px] tracking-eyebrow uppercase">
                      Explore Chapter
                      <ArrowRight size={14} strokeWidth={1} className="transition-transform duration-500 group-hover/btn:translate-x-1" />
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          </article>
        ))}
        <div className="shrink-0 w-6 md:w-10" aria-hidden />
      </div>
    </section>
  );
}
