import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SiteLayout } from "@/components/nakanjani/SiteLayout";
import { PageHero } from "@/components/nakanjani/PageHero";
import { ProductCard } from "@/components/nakanjani/ProductCard";
import { PRODUCTS, type Product } from "@/data/products";

type CategorySlug =
  | "new-arrivals"
  | "best-sellers"
  | "t-shirts"
  | "hoodies"
  | "limited-edition"
  | "archive";

interface CategoryDef {
  slug: CategorySlug;
  label: string;
  title: string;
  eyebrow: string;
  sub: string;
  description: string;
  filter: (p: Product) => boolean;
  sort?: (a: Product, b: Product) => number;
}

export const CATEGORIES: CategoryDef[] = [
  {
    slug: "new-arrivals",
    label: "New Arrivals",
    title: "NEW ARRIVALS",
    eyebrow: "Latest Release",
    sub: "Recently released pieces from the Nakanjani archive.",
    description:
      "Each new arrival enters the archive as part of a larger narrative. Released slowly, with intention.",
    filter: (p) => !!p.isNew,
    sort: (a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0),
  },
  {
    slug: "best-sellers",
    label: "Best Sellers",
    title: "BEST SELLERS",
    eyebrow: "House Favourites",
    sub: "The pieces most worn by the Nakanjani circle.",
    description:
      "Returned to season after season. The garments that have come to define the house.",
    filter: (p) => !!p.isBestSeller,
  },
  {
    slug: "t-shirts",
    label: "T-Shirts",
    title: "T-SHIRTS",
    eyebrow: "Cotton Studies",
    sub: "Heavyweight tees printed and finished in South Africa.",
    description:
      "The Nakanjani tee — a study in weight, drape and quiet narrative. Cut from combed cotton, printed at home.",
    filter: (p) => p.category === "tee",
  },
  {
    slug: "hoodies",
    label: "Hoodies",
    title: "HOODIES",
    eyebrow: "Brushed Fleece",
    sub: "Considered hooded silhouettes for the everyday wardrobe.",
    description:
      "Brushed-loop interiors, garment-dyed exteriors, engineered to outlast the trend cycle.",
    filter: (p) => p.category === "hoodie",
  },
  {
    slug: "limited-edition",
    label: "Limited Edition",
    title: "LIMITED EDITION",
    eyebrow: "Released in Measured Quantity",
    sub: "Limited garments released in measured quantities.",
    description:
      "Numbered, signed, archived. Once a release closes, the piece returns to the archive — never reprinted.",
    filter: (p) => !!p.isLimited,
  },
  {
    slug: "archive",
    label: "Archive",
    title: "ARCHIVE",
    eyebrow: "The Permanent Collection",
    sub: "Treasures from earlier chapters of the house.",
    description:
      "Historic and collectible pieces preserved in the Nakanjani archive. Hand-finished and individually numbered.",
    filter: (p) => p.tier === "archive",
  },
];

const findCategory = (slug: string) => CATEGORIES.find((c) => c.slug === slug);

export const Route = createFileRoute("/shop/$category")({
  loader: ({ params }) => {
    const cat = findCategory(params.category);
    if (!cat) throw notFound();
    return { cat };
  },
  head: ({ params }) => {
    const cat = findCategory(params.category);
    const title = cat ? `${cat.label} — NAKANJANI` : "Shop — NAKANJANI";
    const desc = cat?.sub ?? "Shop the NAKANJANI archive.";
    const url = `https://nakanjani-atelier.lovable.app/shop/${params.category}`;
    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        { property: "og:url", content: url },
        { property: "og:type", content: "website" },
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  component: CategoryPage,
});

function CategoryPage() {
  const { cat } = Route.useLoaderData();
  const items = PRODUCTS.filter(cat.filter);
  const sorted = cat.sort ? [...items].sort(cat.sort) : items;
  const others = CATEGORIES.filter((c) => c.slug !== cat.slug);

  return (
    <SiteLayout>
      <PageHero eyebrow={cat.eyebrow} title={cat.title} sub={cat.sub} compact />

      <section className="mx-auto max-w-[1600px] px-6 md:px-10 py-6 md:py-8">
        <div className="no-scrollbar -mx-6 px-6 md:mx-0 md:px-0 overflow-x-auto mb-6 md:mb-8">
          <div className="flex items-center gap-2 md:gap-3 min-w-max">
            <Link
              to="/shop"
              className="font-heading text-[10px] tracking-eyebrow uppercase px-5 py-3 border hairline rounded-full hover:bg-foreground hover:text-background hover:border-foreground transition-colors duration-500"
            >
              All
            </Link>
            {CATEGORIES.map((c) => (
              <Link
                key={c.slug}
                to="/shop/$category"
                params={{ category: c.slug }}
                className={`font-heading text-[10px] tracking-eyebrow uppercase px-5 py-3 border hairline rounded-full transition-colors duration-500 ${
                  c.slug === cat.slug
                    ? "bg-foreground text-background border-foreground"
                    : "hover:bg-foreground hover:text-background hover:border-foreground"
                }`}
              >
                {c.label}
              </Link>
            ))}
          </div>
        </div>

        {sorted.length === 0 ? (
          <div className="py-20 text-center">
            <p className="font-editorial italic text-xl text-foreground/70">
              This chapter is between releases.
            </p>
            <Link
              to="/shop"
              className="mt-6 inline-block font-heading text-[10px] tracking-eyebrow uppercase border-b hairline pb-1 hover:opacity-60"
            >
              Browse the full archive
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 md:gap-8">
            {sorted.map((p, i) => (
              <ProductCard key={p.slug} p={p} index={i} />
            ))}
          </div>
        )}

        <div className="mt-24 max-w-2xl mx-auto text-center border-t hairline pt-16">
          <p className="font-heading text-[10px] tracking-eyebrow uppercase text-muted-foreground">
            — On {cat.label} —
          </p>
          <p className="mt-6 font-editorial italic text-xl md:text-2xl leading-relaxed text-foreground/80">
            {cat.description}
          </p>
        </div>

        <div className="mt-24">
          <p className="font-heading text-[10px] tracking-eyebrow uppercase text-muted-foreground text-center">
            — Explore Other Collections —
          </p>
          <div className="mt-10 grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
            {others.map((c) => (
              <Link
                key={c.slug}
                to="/shop/$category"
                params={{ category: c.slug }}
                className="group block border hairline p-8 md:p-10 hover:bg-foreground hover:text-background transition-colors duration-500"
              >
                <p className="font-heading text-[10px] tracking-eyebrow uppercase text-muted-foreground group-hover:text-background/70">
                  {c.eyebrow}
                </p>
                <h3 className="mt-3 font-display text-2xl md:text-3xl tracking-wide">
                  {c.label}
                </h3>
                <p className="mt-3 font-editorial italic text-sm text-foreground/70 group-hover:text-background/80">
                  {c.sub}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
