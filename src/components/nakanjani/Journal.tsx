import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "./Reveal";
import { ARTICLES } from "@/data/journal";

const POSTS = ARTICLES.slice(0, 4);

export function Journal() {
  return (
    <section id="journal" className="bg-background py-24 md:py-36">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-14 md:mb-20">
          <div>
            <Reveal>
              <p className="font-heading text-[10px] md:text-xs tracking-eyebrow uppercase text-muted-foreground">
                — Editorial —
              </p>
            </Reveal>
            <Reveal delay={120}>
              <h2 className="mt-5 font-display text-5xl md:text-7xl lg:text-8xl tracking-wide leading-none">
                The Journal
              </h2>
            </Reveal>
          </div>
          <Reveal delay={200}>
            <Link to="/journal" className="btn-luxe btn-luxe-ghost-hover self-start md:self-end">
              All Stories
            </Link>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {POSTS.map((p, i) => (
            <Reveal key={p.slug} delay={i * 100}>
              <Link to="/journal/$slug" params={{ slug: p.slug }} className="group block">
                <div className="relative overflow-hidden bg-muted aspect-[4/5]">
                  <img
                    src={p.image}
                    alt={p.title}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,0.61,0.36,1)] group-hover:scale-[1.05]"
                  />
                  <span className="absolute top-4 left-4 font-heading text-[10px] tracking-eyebrow uppercase text-white">
                    {p.category}
                  </span>
                </div>
                <div className="pt-6">
                  <h3 className="font-display text-2xl md:text-3xl tracking-wide leading-tight">
                    {p.title}
                  </h3>
                  <div className="mt-5 pt-4 border-t hairline flex items-center justify-between">
                    <span className="font-heading text-[10px] tracking-eyebrow uppercase text-muted-foreground">
                      {p.date}
                    </span>
                    <span className="font-heading text-[10px] tracking-eyebrow uppercase inline-flex items-center gap-2">
                      Read <ArrowUpRight size={12} strokeWidth={1} />
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
