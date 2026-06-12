import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Minus, Plus, X, ArrowRight } from "lucide-react";
import { toast } from "sonner";
import { SiteLayout } from "@/components/nakanjani/SiteLayout";
import { PageHero } from "@/components/nakanjani/PageHero";
import { useCart } from "@/lib/store";
import { getProduct, formatZAR } from "@/data/products";

export const Route = createFileRoute("/cart")({
  head: () => ({ meta: [{ title: "Bag — NAKANJANI" }] }),
  component: CartPage,
});

function CartPage() {
  const cart = useCart();
  const [promo, setPromo] = useState("");
  const [discount, setDiscount] = useState(0);

  const applyPromo = () => {
    if (promo.trim().toUpperCase() === "WELCOME10") {
      setDiscount(Math.round(cart.subtotal * 0.1));
      toast.success("Promo applied — 10% off");
    } else if (promo.trim()) {
      toast.error("Invalid promo code");
    }
  };

  const shipping = cart.subtotal === 0 ? 0 : cart.subtotal >= 1000 ? 0 : 99;
  const total = Math.max(0, cart.subtotal - discount) + shipping;

  return (
    <SiteLayout>
      <PageHero eyebrow="The Atelier" title="Your Bag" sub={cart.count === 0 ? "Your bag is empty." : `${cart.count} piece${cart.count > 1 ? "s" : ""} selected.`} />

      <section className="mx-auto max-w-[1400px] px-6 md:px-10 py-16 md:py-24">
        {cart.lines.length === 0 ? (
          <div className="text-center py-20">
            <Link to="/shop" className="inline-flex items-center gap-3 font-heading text-[10px] tracking-eyebrow uppercase border-b hairline pb-2 hover:opacity-60">
              Start Shopping <ArrowRight size={14} strokeWidth={1} />
            </Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-[1fr_400px] gap-12 md:gap-20">
            <div className="divide-y hairline">
              {cart.lines.map((l) => {
                const p = getProduct(l.slug);
                if (!p) return null;
                return (
                  <div key={l.slug + l.size} className="flex gap-5 py-6">
                    <Link to="/product/$slug" params={{ slug: p.slug }} className="relative shrink-0 w-24 h-32 md:w-32 md:h-40 overflow-hidden bg-muted">
                      <img src={p.images[0]} alt={p.name} className="absolute inset-0 w-full h-full object-cover" />
                    </Link>
                    <div className="flex-1 flex flex-col">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          {p.edition && <p className="font-heading text-[10px] tracking-eyebrow uppercase text-muted-foreground">{p.edition}</p>}
                          <Link to="/product/$slug" params={{ slug: p.slug }} className="block mt-1 font-display text-xl md:text-2xl tracking-wide hover:opacity-60 transition-opacity">{p.name}</Link>
                          <p className="mt-1 font-heading text-[10px] tracking-eyebrow uppercase text-muted-foreground">Size · {l.size}</p>
                        </div>
                        <button aria-label="Remove" onClick={() => cart.remove(l.slug, l.size)} className="text-muted-foreground hover:text-foreground transition-colors">
                          <X size={18} strokeWidth={1} />
                        </button>
                      </div>
                      <div className="mt-auto pt-4 flex items-end justify-between">
                        <div className="flex items-center border hairline">
                          <button aria-label="Decrease" onClick={() => cart.update(l.slug, l.size, l.qty - 1)} className="h-10 w-10 flex items-center justify-center hover:bg-foreground hover:text-background transition-colors"><Minus size={12} strokeWidth={1} /></button>
                          <span className="w-10 text-center font-heading text-sm">{l.qty}</span>
                          <button aria-label="Increase" onClick={() => cart.update(l.slug, l.size, l.qty + 1)} className="h-10 w-10 flex items-center justify-center hover:bg-foreground hover:text-background transition-colors"><Plus size={12} strokeWidth={1} /></button>
                        </div>
                        <span className="font-heading text-sm tracking-widest">{formatZAR(p.price * l.qty)}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <aside className="border hairline p-6 md:p-8 h-fit lg:sticky lg:top-32">
              <h2 className="font-display text-2xl md:text-3xl tracking-wide">Order Summary</h2>
              <div className="mt-6 space-y-3 text-sm">
                <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span>{formatZAR(cart.subtotal)}</span></div>
                {discount > 0 && <div className="flex justify-between"><span className="text-muted-foreground">Promo</span><span>− {formatZAR(discount)}</span></div>}
                <div className="flex justify-between"><span className="text-muted-foreground">Shipping</span><span>{shipping === 0 ? "Free" : formatZAR(shipping)}</span></div>
                <div className="flex justify-between pt-4 border-t hairline font-heading tracking-widest uppercase text-base"><span>Total</span><span>{formatZAR(total)}</span></div>
              </div>

              <div className="mt-6">
                <p className="font-heading text-[10px] tracking-eyebrow uppercase mb-2">Promo Code</p>
                <div className="flex gap-2">
                  <input value={promo} onChange={(e) => setPromo(e.target.value)} placeholder="WELCOME10" className="flex-1 bg-transparent border hairline px-3 py-3 text-sm outline-none focus:border-foreground" />
                  <button onClick={applyPromo} className="px-4 border hairline font-heading text-[10px] tracking-eyebrow uppercase hover:bg-foreground hover:text-background hover:border-foreground transition-colors">Apply</button>
                </div>
              </div>

              <Link to="/checkout" className="mt-8 h-14 bg-foreground text-background font-heading text-xs tracking-eyebrow uppercase flex items-center justify-center gap-3 hover:bg-background hover:text-foreground border border-foreground transition-colors">
                Proceed To Checkout <ArrowRight size={16} strokeWidth={1} />
              </Link>
              <Link to="/shop" className="mt-3 h-12 border hairline font-heading text-[10px] tracking-eyebrow uppercase flex items-center justify-center hover:bg-foreground hover:text-background hover:border-foreground transition-colors">
                Continue Shopping
              </Link>
            </aside>
          </div>
        )}
      </section>
    </SiteLayout>
  );
}
