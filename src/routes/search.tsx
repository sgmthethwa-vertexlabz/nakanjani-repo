import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo } from "react";
import { zodValidator, fallback } from "@tanstack/zod-adapter";
import { z } from "zod";
import { SiteLayout } from "@/components/nakanjani/SiteLayout";
import { PageHero } from "@/components/nakanjani/PageHero";
import { ProductCard } from "@/components/nakanjani/ProductCard";
import { PRODUCTS } from "@/data/products";
import { COLLECTIONS } from "@/data/collections";
import { ARTICLES } from "@/data/journal";

const schema = z.object({
  q: fallback(z.string(), "").default(""),
});

export const Route = createFileRoute("/search")({
  validateSearch: zodValidator(schema),
  head: () => ({ meta: [{ title: "Search — NAKANJANI" }] }),
  component: SearchPage,
});

function SearchPage() {
  const { q } = Route.useSearch();
  const navigate = Route.useNavigate();
  const s = q.trim().toLowerCase();

  const products = useMemo(() => (!s ? [] : PRODUCTS.filter((p) => p.name.toLowerCase().includes(s) || p.tags.some((t) => t.includes(s)))), [s]);
  const collections = useMemo(() => (!s ? [] : COLLECTIONS.filter((c) => c.title.toLowerCase().includes(s) || c.sub.toLowerCase().includes(s))), [s]);
  const articles = useMemo(() => (!s ? [] : ARTICLES.filter((a) => a.title.toLowerCase().includes(s) || a.excerpt.toLowerCase().includes(s))), [s]);
  const total = products.length + collections.length + articles.length;

  return (
    <SiteLayout>
      <PageHero eyebrow="Search" title={q ? `"${q}"` : "Search The Atelier"} sub={q ? `${total} result${total === 1 ? "" : "s"}` : "Search across products, collections and the journal."} />

      <section className="mx-auto max-w-[1600px] px-6 md:px-10 py-12 md:py-20">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const v = new FormData(e.currentTarget).get("q") as string;
            navigate({ search: { q: v ?? "" } });
          }}
          className="max-w-2xl mx-auto mb-16"
        >
          <input
            name="q"
            defaultValue={q}
            placeholder="Search pieces, stories…"
            className="w-full bg-transparent border-b border-foreground outline-none py-4 font-display text-2xl md:text-3xl placeholder:text-foreground/30"
            autoFocus
          />
        </form>

        {q && total === 0 && (
          <div className="text-center py-16 border hairline">
            <p className="font-editorial italic text-xl text-foreground/70">No results for "{q}"</p>
            <Link to="/shop" className="mt-6 inline-block font-heading text-[10px] tracking-eyebrow uppercase border-b hairline pb-1 hover:opacity-60">Browse Everything →</Link>
          </div>
        )}

        {collections.length > 0 && (
          <div className="mb-16">
            <h2 className="font-heading text-[10px] tracking-eyebrow uppercase text-muted-foreground mb-6">— Collections ({collections.length}) —</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {collections.map((c) => (
                <Link key={c.slug} to="/collections/$slug" params={{ slug: c.slug }} className="group block border hairline">
                  <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                    <img src={c.image} alt={c.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                  </div>
                  <div className="p-5">
                    <p className="font-heading text-[10px] tracking-eyebrow uppercase text-muted-foreground">{c.sub}</p>
                    <h3 className="mt-2 font-display text-2xl tracking-wide">{c.title}</h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {products.length > 0 && (
          <div className="mb-16">
            <h2 className="font-heading text-[10px] tracking-eyebrow uppercase text-muted-foreground mb-6">— Products ({products.length}) —</h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 md:gap-8">
              {products.map((p, i) => <ProductCard key={p.slug} p={p} index={i} />)}
            </div>
          </div>
        )}

        {articles.length > 0 && (
          <div className="mb-16">
            <h2 className="font-heading text-[10px] tracking-eyebrow uppercase text-muted-foreground mb-6">— Journal ({articles.length}) —</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {articles.map((a) => (
                <Link key={a.slug} to="/journal/$slug" params={{ slug: a.slug }} className="group block border hairline">
                  <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                    <img src={a.image} alt={a.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                  </div>
                  <div className="p-5">
                    <p className="font-heading text-[10px] tracking-eyebrow uppercase text-muted-foreground">{a.category}</p>
                    <h3 className="mt-2 font-display text-2xl tracking-wide">{a.title}</h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>
    </SiteLayout>
  );
}
