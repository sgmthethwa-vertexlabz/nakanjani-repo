import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { Heart, ShoppingBag, Truck, RotateCcw, Ruler, X } from "lucide-react";
import { SiteLayout } from "@/components/nakanjani/SiteLayout";
import { ProductCard } from "@/components/nakanjani/ProductCard";
import { Reveal } from "@/components/nakanjani/Reveal";
import { getProduct, relatedProducts, formatZAR, PRODUCTS, type Product } from "@/data/products";
import { useCart, useWishlist } from "@/lib/store";

const RECENT_KEY = "nk:recent:v1";

export const Route = createFileRoute("/product/$slug")({
  loader: ({ params }) => {
    const p = getProduct(params.slug);
    if (!p) throw notFound();
    return { product: p };
  },
  head: ({ loaderData, params }) => {
    const p = loaderData?.product;
    if (!p) return { meta: [{ title: "Product — NAKANJANI" }] };
    const url = `https://nakanjani-atelier.lovable.app/product/${params.slug}`;
    return {
      meta: [
        { title: `${p.name} — NAKANJANI` },
        { name: "description", content: p.description },
        { property: "og:title", content: `${p.name} — NAKANJANI` },
        { property: "og:description", content: p.description },
        { property: "og:image", content: p.images[0] },
        { property: "og:url", content: url },
        { property: "og:type", content: "product" },
        { property: "product:price:amount", content: String(p.price) },
        { property: "product:price:currency", content: "ZAR" },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            name: p.name,
            description: p.description,
            image: p.images,
            sku: p.slug,
            brand: { "@type": "Brand", name: "NAKANJANI" },
            offers: {
              "@type": "Offer",
              url,
              priceCurrency: "ZAR",
              price: p.price,
              availability: "https://schema.org/InStock",
              itemCondition: "https://schema.org/NewCondition",
            },
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Shop", item: "https://nakanjani-atelier.lovable.app/shop" },
              { "@type": "ListItem", position: 2, name: p.collectionSlug.replace(/-/g, " "), item: `https://nakanjani-atelier.lovable.app/collections/${p.collectionSlug}` },
              { "@type": "ListItem", position: 3, name: p.name, item: url },
            ],
          }),
        },
      ],
    };
  },
  component: ProductPage,
  notFoundComponent: () => {
    const { slug } = Route.useParams();
    return (
      <SiteLayout>
        <div className="py-32 text-center">
          <h1 className="font-display text-4xl">Piece not found</h1>
          <p className="mt-4 font-editorial italic text-foreground/70">"{slug}" is no longer in the archive.</p>
          <Link to="/shop" className="mt-6 inline-block font-heading text-[10px] tracking-eyebrow uppercase border-b hairline pb-1 hover:opacity-60">Browse Shop →</Link>
        </div>
      </SiteLayout>
    );
  },
  errorComponent: ({ error }) => (
    <SiteLayout>
      <div className="py-32 text-center">
        <p className="font-editorial italic">{error.message}</p>
      </div>
    </SiteLayout>
  ),
});

function ProductPage() {
  const data = Route.useLoaderData() as { product: Product };
  const p = data.product;
  const cart = useCart();
  const wish = useWishlist();
  const saved = wish.has(p.slug);
  const [size, setSize] = useState(p.sizes[2]);
  const [qty, setQty] = useState(1);
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState(false);
  const [pos, setPos] = useState({ x: 50, y: 50 });
  const [sizeOpen, setSizeOpen] = useState(false);
  const [recent, setRecent] = useState<Product[]>([]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const raw = JSON.parse(localStorage.getItem(RECENT_KEY) ?? "[]") as string[];
      setRecent(raw.filter((s) => s !== p.slug).map(getProduct).filter(Boolean) as Product[]);
      const next = [p.slug, ...raw.filter((s) => s !== p.slug)].slice(0, 8);
      localStorage.setItem(RECENT_KEY, JSON.stringify(next));
    } catch {}
  }, [p.slug]);

  const related = relatedProducts(p, 4).length ? relatedProducts(p, 4) : PRODUCTS.filter((x) => x.slug !== p.slug).slice(0, 4);

  return (
    <SiteLayout>
      <section className="mx-auto max-w-[1600px] px-6 md:px-10 pt-10 md:pt-16 pb-32 md:pb-24">
        <nav className="font-heading text-[10px] tracking-eyebrow uppercase text-muted-foreground mb-8">
          <Link to="/shop" className="hover:text-foreground">Shop</Link>
          <span className="mx-2">/</span>
          <Link to="/collections/$slug" params={{ slug: p.collectionSlug }} className="hover:text-foreground">{p.collectionSlug.replace(/-/g, " ")}</Link>
          <span className="mx-2">/</span>
          <span className="text-foreground">{p.name}</span>
        </nav>

        <div className="grid lg:grid-cols-[1.2fr_1fr] gap-10 md:gap-16">
          <div>
            <div
              className="relative aspect-[3/4] overflow-hidden bg-muted cursor-zoom-in"
              onMouseEnter={() => setZoom(true)}
              onMouseLeave={() => setZoom(false)}
              onMouseMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                setPos({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
              }}
            >
              <img
                src={p.images[active]}
                alt={p.name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500"
                style={zoom ? { transform: `scale(1.8)`, transformOrigin: `${pos.x}% ${pos.y}%` } : undefined}
              />
            </div>
            <div className="mt-4 grid grid-cols-4 gap-3">
              {p.images.map((src, i) => (
                <button key={i} onClick={() => setActive(i)} className={`relative aspect-square overflow-hidden bg-muted border ${i === active ? "border-foreground" : "hairline"}`}>
                  <img src={src} alt={`${p.name} ${i + 1}`} className="absolute inset-0 w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          <div className="lg:sticky lg:top-32 self-start">
            {p.edition && <p className="font-heading text-[10px] tracking-eyebrow uppercase text-muted-foreground">{p.edition}</p>}
            <h1 className="mt-3 font-display text-4xl md:text-6xl tracking-wide leading-none">{p.name}</h1>
            <p className="mt-5 font-heading text-lg tracking-widest">{formatZAR(p.price)}</p>
            {p.stockNote && <p className="mt-2 font-heading text-[10px] tracking-eyebrow uppercase text-muted-foreground">{p.stockNote}</p>}

            <p className="mt-8 font-editorial italic text-lg text-foreground/80 leading-relaxed">{p.story}</p>
            <p className="mt-4 text-sm font-light text-foreground/75">{p.description}</p>

            <div className="mt-8">
              <div className="flex items-center justify-between mb-3">
                <p className="font-heading text-[10px] tracking-eyebrow uppercase">Size</p>
                <button onClick={() => setSizeOpen(true)} className="font-heading text-[10px] tracking-eyebrow uppercase inline-flex items-center gap-1 hover:opacity-60">
                  <Ruler size={12} strokeWidth={1} /> Size Guide
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {p.sizes.map((s) => (
                  <button key={s} onClick={() => setSize(s)} className={`min-w-[3.5rem] py-3 px-4 border font-heading text-xs tracking-widest transition-colors ${size === s ? "bg-foreground text-background border-foreground" : "hairline hover:border-foreground"}`}>{s}</button>
                ))}
              </div>
            </div>

            <div className="mt-6 flex items-center gap-4">
              <div className="inline-flex items-center border hairline">
                <button onClick={() => setQty(Math.max(1, qty - 1))} className="h-12 w-12 hover:bg-foreground/5">−</button>
                <span className="w-12 text-center font-heading tracking-widest">{qty}</span>
                <button onClick={() => setQty(qty + 1)} className="h-12 w-12 hover:bg-foreground/5">+</button>
              </div>
              <button
                onClick={() => wish.toggle(p.slug)}
                className={`h-12 w-12 border hairline flex items-center justify-center transition-colors ${saved ? "bg-foreground text-background border-foreground" : "hover:border-foreground"}`}
                aria-label="Wishlist"
              >
                <Heart size={16} strokeWidth={1} fill={saved ? "currentColor" : "none"} />
              </button>
            </div>

            <div className="mt-4 hidden md:flex flex-col gap-3">
              <button onClick={() => cart.add(p.slug, size, qty)} className="h-14 bg-foreground text-background font-heading text-xs tracking-eyebrow uppercase flex items-center justify-center gap-3 hover:bg-background hover:text-foreground border border-foreground transition-colors">
                <ShoppingBag size={16} strokeWidth={1} /> Add To Bag
              </button>
              <Link to="/checkout" onClick={() => cart.add(p.slug, size, qty)} className="h-12 border hairline font-heading text-[10px] tracking-eyebrow uppercase flex items-center justify-center hover:bg-foreground hover:text-background hover:border-foreground transition-colors">
                Buy Now
              </Link>
            </div>

            <dl className="mt-10 divide-y hairline border-t hairline">
              {p.specs.map((s) => (
                <div key={s.label} className="py-3 flex justify-between text-sm">
                  <dt className="font-heading text-[10px] tracking-eyebrow uppercase text-muted-foreground">{s.label}</dt>
                  <dd className="font-light">{s.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 grid grid-cols-2 gap-4 text-sm">
              <div className="flex items-start gap-3">
                <Truck size={18} strokeWidth={1} className="shrink-0 mt-0.5" />
                <div>
                  <p className="font-heading text-[10px] tracking-eyebrow uppercase">Shipping</p>
                  <p className="font-light text-foreground/70 text-xs mt-1">Free over R1,000 · 2–4 days</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <RotateCcw size={18} strokeWidth={1} className="shrink-0 mt-0.5" />
                <div>
                  <p className="font-heading text-[10px] tracking-eyebrow uppercase">Returns</p>
                  <p className="font-light text-foreground/70 text-xs mt-1">14 days · unworn pieces</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t hairline">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10 py-16 md:py-24">
          <div className="flex items-end justify-between mb-10">
            <h2 className="font-display text-3xl md:text-5xl tracking-wide">You May Also Love</h2>
            <Link to="/shop" className="font-heading text-[10px] tracking-eyebrow uppercase border-b hairline pb-1 hover:opacity-60">Shop All</Link>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 md:gap-8">
            {related.map((r, i) => <ProductCard key={r.slug} p={r} index={i} />)}
          </div>
        </div>
      </section>

      {recent.length > 0 && (
        <section className="border-t hairline">
          <div className="mx-auto max-w-[1600px] px-6 md:px-10 py-16 md:py-24">
            <h2 className="font-display text-3xl md:text-5xl tracking-wide mb-10">Recently Viewed</h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 md:gap-8">
              {recent.slice(0, 4).map((r, i) => <ProductCard key={r.slug} p={r} index={i} />)}
            </div>
          </div>
        </section>
      )}

      {/* Sticky mobile add to bag */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-background border-t hairline p-3 flex gap-3">
        <button onClick={() => cart.add(p.slug, size, qty)} className="flex-1 h-12 bg-foreground text-background font-heading text-[10px] tracking-eyebrow uppercase">
          Add {formatZAR(p.price * qty)}
        </button>
        <Link to="/checkout" onClick={() => cart.add(p.slug, size, qty)} className="flex-1 h-12 border border-foreground font-heading text-[10px] tracking-eyebrow uppercase flex items-center justify-center">
          Buy Now
        </Link>
      </div>

      {/* Size guide modal */}
      {sizeOpen && (
        <div className="fixed inset-0 z-[90] bg-black/50 flex items-end md:items-center justify-center p-4" onClick={() => setSizeOpen(false)}>
          <div className="bg-background w-full max-w-2xl border hairline" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between p-5 border-b hairline">
              <h3 className="font-display text-2xl tracking-wide">Size Guide</h3>
              <button onClick={() => setSizeOpen(false)} className="hover:opacity-60" aria-label="Close"><X size={20} strokeWidth={1} /></button>
            </div>
            <div className="p-5">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b hairline font-heading text-[10px] tracking-eyebrow uppercase text-muted-foreground">
                    <th className="text-left py-3">Size</th><th className="py-3">Chest (cm)</th><th className="py-3">Length (cm)</th><th className="py-3">Sleeve (cm)</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["XS", 96, 68, 22],
                    ["S", 102, 70, 23],
                    ["M", 108, 72, 24],
                    ["L", 114, 74, 25],
                    ["XL", 120, 76, 26],
                    ["XXL", 126, 78, 27],
                  ].map((r) => (
                    <tr key={String(r[0])} className="border-b hairline text-center">
                      <td className="py-3 text-left font-heading tracking-widest">{r[0]}</td><td>{r[1]}</td><td>{r[2]}</td><td>{r[3]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-5 font-editorial italic text-foreground/70 text-sm">Our cuts run boxy. Size down for a closer fit.</p>
            </div>
          </div>
        </div>
      )}
    </SiteLayout>
  );
}
