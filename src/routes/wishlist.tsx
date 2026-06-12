import { createFileRoute, Link } from "@tanstack/react-router";
import { Heart } from "lucide-react";
import { SiteLayout } from "@/components/nakanjani/SiteLayout";
import { PageHero } from "@/components/nakanjani/PageHero";
import { ProductCard } from "@/components/nakanjani/ProductCard";
import { useWishlist } from "@/lib/store";
import { getProduct } from "@/data/products";

export const Route = createFileRoute("/wishlist")({
  head: () => ({ meta: [{ title: "Wishlist — NAKANJANI" }] }),
  component: WishlistPage,
});

function WishlistPage() {
  const wish = useWishlist();
  const items = wish.items.map(getProduct).filter(Boolean) as NonNullable<ReturnType<typeof getProduct>>[];

  return (
    <SiteLayout>
      <PageHero eyebrow="Saved" title="Wishlist" sub={items.length === 0 ? "Nothing saved — yet." : `${items.length} piece${items.length > 1 ? "s" : ""} held for you.`} />

      <section className="mx-auto max-w-[1600px] px-6 md:px-10 py-16 md:py-24">
        {items.length === 0 ? (
          <div className="text-center py-20 border hairline">
            <Heart size={28} strokeWidth={1} className="mx-auto opacity-50" />
            <p className="mt-4 font-editorial italic text-xl text-foreground/70">Save pieces you love and find them here.</p>
            <Link to="/shop" className="mt-6 inline-block font-heading text-[10px] tracking-eyebrow uppercase border-b hairline pb-1 hover:opacity-60">Browse Shop →</Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 md:gap-8">
            {items.map((p, i) => <ProductCard key={p.slug} p={p} index={i} />)}
          </div>
        )}
      </section>
    </SiteLayout>
  );
}
