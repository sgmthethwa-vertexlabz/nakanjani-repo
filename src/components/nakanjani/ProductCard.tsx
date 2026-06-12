import { Link } from "@tanstack/react-router";
import { Heart, ShoppingBag } from "lucide-react";
import { formatZAR, type Product } from "@/data/products";
import { useCart, useWishlist } from "@/lib/store";
import { Reveal } from "./Reveal";

export function ProductCard({ p, index = 0 }: { p: Product; index?: number }) {
  const cart = useCart();
  const wish = useWishlist();
  const saved = wish.has(p.slug);

  return (
    <Reveal delay={index * 80}>
      <article className="group">
        <div className="relative overflow-hidden bg-muted aspect-[3/4]">
          <Link
            to="/product/$slug"
            params={{ slug: p.slug }}
            className="block absolute inset-0"
            aria-label={`View ${p.name}`}
          >
            <img
              src={p.images[0]}
              alt={p.name}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,0.61,0.36,1)] group-hover:scale-[1.05]"
            />
          </Link>

          {p.stockNote && (
            <span className="absolute top-3 left-3 font-heading text-[9px] tracking-eyebrow uppercase bg-background/95 text-foreground px-2.5 py-1.5">
              {p.stockNote}
            </span>
          )}

          <button
            aria-label={saved ? "Remove from wishlist" : "Add to wishlist"}
            onClick={(e) => {
              e.preventDefault();
              wish.toggle(p.slug);
            }}
            className={`absolute top-3 right-3 h-9 w-9 rounded-full flex items-center justify-center transition-colors duration-500 ${
              saved
                ? "bg-foreground text-background"
                : "bg-background/90 text-foreground hover:bg-foreground hover:text-background"
            }`}
          >
            <Heart size={14} strokeWidth={1} fill={saved ? "currentColor" : "none"} />
          </button>

          <div className="absolute inset-x-3 bottom-3 flex gap-2 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 pointer-events-none group-hover:pointer-events-auto">
            <Link
              to="/product/$slug"
              params={{ slug: p.slug }}
              className="flex-1 bg-background/95 text-foreground font-heading text-[9px] tracking-eyebrow uppercase py-3 hover:bg-foreground hover:text-background transition-colors flex items-center justify-center"
            >
              Quick View
            </Link>
            <button
              onClick={() => cart.add(p.slug, p.sizes[Math.floor(p.sizes.length / 2)], 1)}
              className="flex-1 bg-foreground text-background font-heading text-[9px] tracking-eyebrow uppercase py-3 hover:bg-background hover:text-foreground border border-foreground transition-colors flex items-center justify-center gap-2"
            >
              <ShoppingBag size={12} strokeWidth={1} />
              Add
            </button>
          </div>
        </div>

        <Link to="/product/$slug" params={{ slug: p.slug }} className="block pt-5">
          {p.edition && (
            <p className="font-heading text-[10px] tracking-eyebrow uppercase text-muted-foreground">
              {p.edition}
            </p>
          )}
          <div className="mt-2 flex items-start justify-between gap-3">
            <h3 className="font-display text-xl md:text-2xl tracking-wide">{p.name}</h3>
            <span className="font-heading text-sm tracking-widest shrink-0 mt-1">
              {formatZAR(p.price)}
            </span>
          </div>
        </Link>
      </article>
    </Reveal>
  );
}
