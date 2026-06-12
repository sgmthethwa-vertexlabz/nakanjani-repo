import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { SiteLayout } from "@/components/nakanjani/SiteLayout";
import { PageHero } from "@/components/nakanjani/PageHero";
import { ProductCard } from "@/components/nakanjani/ProductCard";
import { PRODUCTS } from "@/data/products";
import { COLLECTIONS } from "@/data/collections";
import { CATEGORIES } from "./shop.$category";

const SORTS = ["Featured", "Price: Low to High", "Price: High to Low", "A — Z"] as const;
type Sort = (typeof SORTS)[number];

export const Route = createFileRoute("/shop/")({
  head: () => ({
    meta: [
      { title: "Shop — NAKANJANI · The Complete Archive" },
      { name: "description", content: "Shop the complete NAKANJANI archive — Standard Core tees and hoodies, Mid-Tier Exclusive tailoring, and numbered Artistry pieces." },
      { property: "og:title", content: "Shop — NAKANJANI" },
      { property: "og:description", content: "The complete archive: Core, Mid-Tier, Artistry." },
      { property: "og:url", content: "https://nakanjani-atelier.lovable.app/shop" },
    ],
    links: [{ rel: "canonical", href: "https://nakanjani-atelier.lovable.app/shop" }],
  }),
  component: ShopPage,
});

function ShopPage() {
  const [sort, setSort] = useState<Sort>("Featured");
  const [q, setQ] = useState("");

  const list = useMemo(() => {
    let out = [...PRODUCTS];
    if (q.trim()) {
      const s = q.trim().toLowerCase();
      out = out.filter((p) => p.name.toLowerCase().includes(s) || p.tags.some((t) => t.includes(s)));
    }
    switch (sort) {
      case "Price: Low to High": out.sort((a, b) => a.price - b.price); break;
      case "Price: High to Low": out.sort((a, b) => b.price - a.price); break;
      case "A — Z": out.sort((a, b) => a.name.localeCompare(b.name)); break;
    }
    return out;
  }, [sort, q]);

  return (
    <SiteLayout>
      <PageHero eyebrow="Atelier" title="Shop" sub="The full archive — Core to Couture." compact />

      <section className="mx-auto max-w-[1600px] px-6 md:px-10 py-6 md:py-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between mb-5">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search pieces…"
            className="w-full md:max-w-sm bg-transparent border-b hairline focus:border-foreground outline-none py-3 text-sm placeholder:text-muted-foreground transition-colors"
          />
          <div className="flex items-center gap-3">
            <span className="font-heading text-[10px] tracking-eyebrow uppercase text-muted-foreground">Sort</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              className="bg-transparent border-b hairline focus:border-foreground outline-none py-2 text-sm font-heading tracking-widest uppercase"
            >
              {SORTS.map((s) => <option key={s}>{s}</option>)}
            </select>
          </div>
        </div>

        <div className="no-scrollbar -mx-6 px-6 md:mx-0 md:px-0 overflow-x-auto mb-6 md:mb-8">
          <div className="flex items-center gap-2 md:gap-3 min-w-max">
            <Link
              to="/shop"
              className="font-heading text-[10px] tracking-eyebrow uppercase px-5 py-3 border hairline rounded-full bg-foreground text-background border-foreground transition-colors duration-500"
            >
              All
            </Link>
            {CATEGORIES.map((c) => (
              <Link
                key={c.slug}
                to="/shop/$category"
                params={{ category: c.slug }}
                className="font-heading text-[10px] tracking-eyebrow uppercase px-5 py-3 border hairline rounded-full hover:bg-foreground hover:text-background hover:border-foreground transition-colors duration-500"
              >
                {c.label}
              </Link>
            ))}
          </div>
        </div>


        {list.length === 0 ? (
          <div className="py-20 text-center">
            <p className="font-editorial italic text-xl text-foreground/70">No pieces match this filter.</p>
            <button onClick={() => { setQ(""); }} className="mt-6 font-heading text-[10px] tracking-eyebrow uppercase border-b hairline pb-1 hover:opacity-60">
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 md:gap-8">
            {list.map((p, i) => <ProductCard key={p.slug} p={p} index={i} />)}
          </div>
        )}

        <div className="mt-20 text-center">
          <p className="font-heading text-[10px] tracking-eyebrow uppercase text-muted-foreground">— By Collection —</p>
          <div className="mt-6 flex flex-wrap gap-3 justify-center">
            {COLLECTIONS.map((c) => (
              <Link key={c.slug} to="/collections/$slug" params={{ slug: c.slug }} className="font-heading text-[10px] tracking-eyebrow uppercase px-5 py-3 border hairline rounded-full hover:bg-foreground hover:text-background hover:border-foreground transition-colors">
                {c.title}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
