import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SiteLayout } from "@/components/nakanjani/SiteLayout";
import { PageHero } from "@/components/nakanjani/PageHero";
import { ProductCard } from "@/components/nakanjani/ProductCard";
import { Reveal } from "@/components/nakanjani/Reveal";
import { COLLECTIONS } from "@/data/collections";
import { PRODUCTS } from "@/data/products";

export const Route = createFileRoute("/collections")({
  head: () => ({
    meta: [
      { title: "The Trilogy Collections — NAKANJANI" },
      { name: "description", content: "Three registers of the house: Standard Core, Mid-Tier Exclusive, and Artistry Archive. The complete NAKANJANI trilogy." },
      { property: "og:title", content: "The Trilogy Collections — NAKANJANI" },
      { property: "og:description", content: "Three registers. One house. Core, Exclusive, Archive." },
      { property: "og:url", content: "https://nakanjani-atelier.lovable.app/collections" },
    ],
    links: [{ rel: "canonical", href: "https://nakanjani-atelier.lovable.app/collections" }],
  }),
  component: CollectionsPage,
});

function CollectionsPage() {
  const featured = PRODUCTS.filter((p) => p.isBestSeller || p.isLimited).slice(0, 4);
  return (
    <SiteLayout>
      <PageHero eyebrow="The Trilogy" title="Collections" sub="Three registers. One house." />

      <section className="mx-auto max-w-[1600px] px-6 md:px-10 py-20 md:py-32 space-y-24 md:space-y-36">
        {COLLECTIONS.map((c, i) => (
          <Reveal key={c.slug}>
            <article className={`grid md:grid-cols-2 gap-10 md:gap-16 items-center ${i % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""}`}>
              <Link to="/collections/$slug" params={{ slug: c.slug }} className="block group">
                <div className="relative overflow-hidden bg-muted aspect-[4/5]">
                  <img src={c.image} alt={c.title} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,0.61,0.36,1)] group-hover:scale-[1.05]" />
                  <span className="absolute top-4 left-4 font-heading text-[10px] tracking-eyebrow uppercase text-white drop-shadow">{c.n} / 03</span>
                </div>
              </Link>
              <div>
                <p className="font-heading text-[10px] tracking-eyebrow uppercase text-muted-foreground">— {c.sub} —</p>
                <h2 className="mt-5 font-display text-4xl md:text-6xl tracking-wide leading-none">{c.title}</h2>
                <p className="mt-7 font-editorial italic text-lg md:text-xl text-foreground/75 max-w-md">{c.longStory}</p>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Link to="/collections/$slug" params={{ slug: c.slug }} className="font-heading text-[10px] tracking-eyebrow uppercase inline-flex items-center gap-2 border-b hairline pb-2 hover:opacity-60">
                    View Collection <ArrowRight size={14} strokeWidth={1} />
                  </Link>
                  <span className="font-heading text-[10px] tracking-eyebrow uppercase text-muted-foreground">{c.priceRange}</span>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </section>

      <section className="border-t hairline mx-auto max-w-[1600px] px-6 md:px-10 py-20 md:py-32">
        <div className="flex items-end justify-between mb-12">
          <h3 className="font-display text-4xl md:text-6xl tracking-wide">Featured</h3>
          <Link to="/shop" className="font-heading text-[10px] tracking-eyebrow uppercase border-b hairline pb-1 hover:opacity-60">Shop All</Link>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 md:gap-8">
          {featured.map((p, i) => <ProductCard key={p.slug} p={p} index={i} />)}
        </div>
      </section>
    </SiteLayout>
  );
}
