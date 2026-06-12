import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "./Reveal";
import { ProductCard } from "./ProductCard";
import { PRODUCTS } from "@/data/products";

const NEW = PRODUCTS.filter((p) => p.isNew).slice(0, 4);
const FALLBACK = PRODUCTS.slice(0, 4);
const ITEMS = NEW.length >= 4 ? NEW : [...NEW, ...FALLBACK].slice(0, 4);

export function NewArrivals() {
  return (
    <section id="new-arrivals" className="bg-background border-t hairline py-20 md:py-28">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10 md:mb-14">
          <div>
            <Reveal>
              <p className="font-heading text-[10px] md:text-xs tracking-eyebrow uppercase text-muted-foreground">
                — Just Released —
              </p>
            </Reveal>
            <Reveal delay={120}>
              <h2 className="mt-4 font-display text-4xl md:text-6xl lg:text-7xl tracking-wide leading-none">
                New Arrivals
              </h2>
            </Reveal>
          </div>
          <Reveal delay={200}>
            <Link
              to="/shop/new-arrivals"
              className="font-heading text-[10px] tracking-eyebrow uppercase inline-flex items-center gap-2 border-b hairline pb-2 hover:opacity-60 self-start md:self-end"
            >
              Shop All New <ArrowUpRight size={14} strokeWidth={1} />
            </Link>
          </Reveal>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 md:gap-8">
          {ITEMS.map((p, i) => (
            <ProductCard key={p.slug} p={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
