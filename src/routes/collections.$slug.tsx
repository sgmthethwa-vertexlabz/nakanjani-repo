import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { SiteLayout } from "@/components/nakanjani/SiteLayout";
import { ProductCard } from "@/components/nakanjani/ProductCard";
import { Reveal } from "@/components/nakanjani/Reveal";
import { getCollection, COLLECTIONS, type CollectionDef } from "@/data/collections";
import { PRODUCTS, type Category } from "@/data/products";

const SORTS = ["Featured", "Price: Low to High", "Price: High to Low", "A — Z"] as const;
type Sort = (typeof SORTS)[number];

export const Route = createFileRoute("/collections/$slug")({
  loader: ({ params }) => {
    const c = getCollection(params.slug as CollectionDef["slug"]);
    if (!c) throw notFound();
    return { collection: c };
  },
  head: ({ loaderData, params }) => {
    const c = loaderData?.collection;
    if (!c) return { meta: [{ title: "Collection — NAKANJANI" }] };
    const url = `https://nakanjani-atelier.lovable.app/collections/${params.slug}`;
    return {
      meta: [
        { title: `${c.title} — NAKANJANI` },
        { name: "description", content: c.longStory },
        { property: "og:title", content: `${c.title} — NAKANJANI` },
        { property: "og:description", content: c.desc },
        { property: "og:image", content: c.image },
        { property: "og:url", content: url },
        { property: "og:type", content: "website" },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Collections", item: "https://nakanjani-atelier.lovable.app/collections" },
              { "@type": "ListItem", position: 2, name: c.title, item: url },
            ],
          }),
        },
      ],
    };
  },
  component: CollectionPage,
  notFoundComponent: () => (
    <SiteLayout>
      <div className="py-32 text-center">
        <h1 className="font-display text-4xl">Collection not found</h1>
        <Link to="/collections" className="mt-6 inline-block font-heading text-[10px] tracking-eyebrow uppercase border-b hairline pb-1">All Collections →</Link>
      </div>
    </SiteLayout>
  ),
  errorComponent: ({ error }) => (
    <SiteLayout>
      <div className="py-32 text-center"><p className="font-editorial italic">{error.message}</p></div>
    </SiteLayout>
  ),
});

const CATS: (Category | "all")[] = ["all", "tee", "hoodie", "crewneck", "overshirt"];

function CollectionPage() {
  const data = Route.useLoaderData() as { collection: CollectionDef };
  const c = data.collection;
  const [cat, setCat] = useState<(typeof CATS)[number]>("all");
  const [sort, setSort] = useState<Sort>("Featured");

  const items = useMemo(() => {
    let out = PRODUCTS.filter((p) => p.collectionSlug === c.slug);
    if (cat !== "all") out = out.filter((p) => p.category === cat);
    switch (sort) {
      case "Price: Low to High": out = [...out].sort((a, b) => a.price - b.price); break;
      case "Price: High to Low": out = [...out].sort((a, b) => b.price - a.price); break;
      case "A — Z": out = [...out].sort((a, b) => a.name.localeCompare(b.name)); break;
    }
    return out;
  }, [c.slug, cat, sort]);

  return (
    <SiteLayout>
      <section className="relative">
        <div className="relative h-[60vh] min-h-[440px] overflow-hidden bg-muted">
          <img src={c.image} alt={c.title} className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/40" />
          <div className="relative h-full flex items-end">
            <div className="mx-auto max-w-[1600px] w-full px-6 md:px-10 pb-14 md:pb-20 text-white">
              <p className="font-heading text-[10px] tracking-eyebrow uppercase opacity-80">— {c.n} / 03 · {c.sub} —</p>
              <h1 className="mt-5 font-display text-5xl md:text-8xl tracking-wide leading-none">{c.title}</h1>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b hairline">
        <div className="mx-auto max-w-[1100px] px-6 md:px-10 py-16 md:py-24">
          <Reveal>
            <p className="font-editorial italic text-xl md:text-2xl text-foreground/80 leading-relaxed">{c.longStory}</p>
          </Reveal>
          <div className="mt-10 grid grid-cols-3 gap-6 md:gap-10 text-center">
            <div><p className="font-display text-3xl md:text-4xl tracking-wide">{items.length}</p><p className="mt-2 font-heading text-[10px] tracking-eyebrow uppercase text-muted-foreground">Pieces</p></div>
            <div><p className="font-display text-3xl md:text-4xl tracking-wide">{c.priceRange.split(" ")[0]}</p><p className="mt-2 font-heading text-[10px] tracking-eyebrow uppercase text-muted-foreground">From</p></div>
            <div><p className="font-display text-3xl md:text-4xl tracking-wide">{c.n}</p><p className="mt-2 font-heading text-[10px] tracking-eyebrow uppercase text-muted-foreground">Tier</p></div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1600px] px-6 md:px-10 py-16 md:py-24">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-10">
          <div className="no-scrollbar overflow-x-auto">
            <div className="flex items-center gap-2 md:gap-3 min-w-max">
              {CATS.map((f) => (
                <button key={f} onClick={() => setCat(f)} className={`font-heading text-[10px] tracking-eyebrow uppercase px-5 py-3 border hairline rounded-full transition-colors ${cat === f ? "bg-foreground text-background border-foreground" : "hover:bg-foreground hover:text-background hover:border-foreground"}`}>
                  {f === "all" ? "All" : f}
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="font-heading text-[10px] tracking-eyebrow uppercase text-muted-foreground">Sort</span>
            <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="bg-transparent border-b hairline focus:border-foreground outline-none py-2 text-sm font-heading tracking-widest uppercase">
              {SORTS.map((s) => <option key={s}>{s}</option>)}
            </select>
          </div>
        </div>

        {items.length === 0 ? (
          <div className="text-center py-20 border hairline">
            <p className="font-editorial italic text-foreground/70">Nothing in this filter right now.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 md:gap-8">
            {items.map((p, i) => <ProductCard key={p.slug} p={p} index={i} />)}
          </div>
        )}

        <div className="mt-16 text-center">
          <p className="font-heading text-[10px] tracking-eyebrow uppercase text-muted-foreground">— Other Collections —</p>
          <div className="mt-5 flex flex-wrap gap-3 justify-center">
            {COLLECTIONS.filter((x) => x.slug !== c.slug).map((other) => (
              <Link key={other.slug} to="/collections/$slug" params={{ slug: other.slug }} className="font-heading text-[10px] tracking-eyebrow uppercase px-5 py-3 border hairline rounded-full hover:bg-foreground hover:text-background hover:border-foreground transition-colors">
                {other.title}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
