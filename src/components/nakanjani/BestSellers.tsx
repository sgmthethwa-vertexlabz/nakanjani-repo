import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "./Reveal";
import { PRODUCTS, formatZAR } from "@/data/products";

const SELECTED = [
  PRODUCTS.find((p) => p.slug === "ivikela-mbuso-archive-tee")!,
  PRODUCTS.find((p) => p.slug === "ubuntu-overshirt")!,
  PRODUCTS.find((p) => p.slug === "isiqalo-hoodie")!,
].filter(Boolean);

const RECOMMENDED = [
  {
    p: PRODUCTS.find((x) => x.slug === "uthando-akuyona-tee")!,
    note:
      "Our most quietly chosen piece. The heavyweight tee that holds the first sentence of the house.",
  },
  {
    p: PRODUCTS.find((x) => x.slug === "indoda-crewneck")!,
    note:
      "A study in stillness — the crewneck we recommend for those just entering the world of NAKANJANI.",
  },
].filter((x) => x.p);

export function BestSellers() {
  return (
    <section
      id="house-recommends"
      className="bg-background py-28 md:py-40 border-t hairline"
    >
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <div className="grid md:grid-cols-12 gap-10 md:gap-16 mb-16 md:mb-24">
          <div className="md:col-span-5">
            <Reveal>
              <p className="font-heading text-[10px] md:text-xs tracking-eyebrow uppercase text-muted-foreground">
                — Curated —
              </p>
            </Reveal>
            <Reveal delay={120}>
              <h2 className="mt-6 font-display text-5xl md:text-7xl lg:text-8xl tracking-wide leading-[0.95]">
                The house
                <br />
                <span className="font-editorial italic font-light tracking-normal">
                  recommends
                </span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={220} className="md:col-span-6 md:col-start-7 self-end">
            <p className="font-editorial italic text-xl md:text-2xl leading-relaxed text-foreground/80 max-w-xl">
              Five garments the atelier returns to when asked, "where should I
              begin?" Not the most-sold — the most considered.
            </p>
          </Reveal>
        </div>

        {/* Selected — three editorial pieces */}
        <div className="grid md:grid-cols-3 gap-10 md:gap-14">
          {SELECTED.map((p, i) => (
            <Reveal key={p.slug} delay={i * 140}>
              <article className="group">
                <Link to="/product/$slug" params={{ slug: p.slug }} className="block">
                  <div className="relative overflow-hidden bg-muted aspect-[4/5]">
                    <img
                      src={p.images[0]}
                      alt={p.name}
                      loading="lazy"
                      width={1200}
                      height={1500}
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1600ms] ease-[cubic-bezier(0.22,0.61,0.36,1)] group-hover:scale-[1.05]"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-700" />
                    <span className="absolute bottom-5 right-5 h-11 w-11 rounded-full bg-white/0 group-hover:bg-white text-white group-hover:text-black flex items-center justify-center transition-all duration-500">
                      <ArrowUpRight size={16} strokeWidth={1} />
                    </span>
                  </div>

                  <p className="mt-8 font-heading text-[10px] tracking-eyebrow uppercase text-muted-foreground">
                    {p.edition ?? "House Piece"}
                  </p>
                  <h3 className="mt-3 font-display text-2xl md:text-3xl tracking-wide">
                    {p.name}
                  </h3>
                  <p className="mt-4 font-editorial italic text-base md:text-lg leading-relaxed text-foreground/75">
                    {p.story}
                  </p>
                  <div className="mt-6 pt-5 border-t hairline flex items-center justify-between">
                    <span className="font-heading text-xs tracking-widest">
                      {formatZAR(p.price)}
                    </span>
                    <span className="font-heading text-[10px] tracking-eyebrow uppercase inline-flex items-center gap-2 group/btn">
                      View Piece
                      <span className="block h-px w-6 bg-current transition-all duration-500 group-hover/btn:w-10" />
                    </span>
                  </div>
                </Link>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Divider */}
        <Reveal>
          <div className="my-20 md:my-28 flex items-center justify-center gap-6">
            <span className="h-px w-16 md:w-24 bg-foreground/20" />
            <span className="font-heading text-[10px] tracking-eyebrow uppercase text-muted-foreground">
              Also recommended
            </span>
            <span className="h-px w-16 md:w-24 bg-foreground/20" />
          </div>
        </Reveal>

        {/* House Recommendations — two pieces */}
        <div className="grid md:grid-cols-2 gap-10 md:gap-16">
          {RECOMMENDED.map((item, i) => (
            <Reveal key={item.p.slug} delay={i * 160}>
              <article className="group">
                <Link to="/product/$slug" params={{ slug: item.p.slug }} className="block">
                  <div className="relative overflow-hidden bg-muted aspect-[5/6]">
                    <img
                      src={item.p.images[0]}
                      alt={item.p.name}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1600ms] ease-[cubic-bezier(0.22,0.61,0.36,1)] group-hover:scale-[1.04]"
                    />
                  </div>

                  <div className="mt-8 grid md:grid-cols-[1fr_auto] gap-6 items-end">
                    <div>
                      <p className="font-heading text-[10px] tracking-eyebrow uppercase text-muted-foreground">
                        — A House Recommendation —
                      </p>
                      <h3 className="mt-3 font-display text-3xl md:text-4xl tracking-wide">
                        {item.p.name}
                      </h3>
                      <p className="mt-4 font-editorial italic text-base md:text-lg leading-relaxed text-foreground/75 max-w-md">
                        {item.note}
                      </p>
                    </div>
                    <span className="font-heading text-sm tracking-widest shrink-0">
                      {formatZAR(item.p.price)}
                    </span>
                  </div>
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
