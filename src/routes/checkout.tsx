import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Check, Lock, ArrowRight } from "lucide-react";
import { SiteLayout } from "@/components/nakanjani/SiteLayout";
import { PageHero } from "@/components/nakanjani/PageHero";
import { useCart } from "@/lib/store";
import { getProduct, formatZAR } from "@/data/products";

export const Route = createFileRoute("/checkout")({
  head: () => ({ meta: [{ title: "Checkout — NAKANJANI" }] }),
  component: CheckoutPage,
});

const STEPS = ["Shipping", "Delivery", "Payment"] as const;
type Step = (typeof STEPS)[number];

const DELIVERY = [
  { id: "standard", label: "Nationwide Standard", note: "2–4 working days", price: 99 },
  { id: "express", label: "Express Courier", note: "1–2 working days · major centres", price: 199 },
  { id: "collect", label: "Atelier Collection", note: "Durban · by appointment", price: 0 },
];

const PAYMENT = ["Ozow", "PayFast", "Yoco", "EFT", "Visa", "Mastercard"];

function CheckoutPage() {
  const cart = useCart();
  const navigate = useNavigate();
  const [step, setStep] = useState<Step>("Shipping");
  const [delivery, setDelivery] = useState(DELIVERY[0]);
  const [payment, setPayment] = useState("Ozow");

  const shipping = cart.subtotal >= 1000 && delivery.id === "standard" ? 0 : delivery.price;
  const total = cart.subtotal + shipping;

  const next = () => {
    if (step === "Shipping") setStep("Delivery");
    else if (step === "Delivery") setStep("Payment");
    else {
      cart.clear();
      toast.success("Order placed", { description: "We've sent confirmation to your email." });
      navigate({ to: "/account" });
    }
  };

  if (cart.lines.length === 0) {
    return (
      <SiteLayout>
        <PageHero eyebrow="Checkout" title="Empty Bag" sub="Add a piece to begin checkout." />
        <div className="py-20 text-center">
          <Link to="/shop" className="font-heading text-[10px] tracking-eyebrow uppercase border-b hairline pb-1 hover:opacity-60">Browse Shop →</Link>
        </div>
      </SiteLayout>
    );
  }

  return (
    <SiteLayout>
      <PageHero eyebrow="Secure" title="Checkout" sub="Shipping · Delivery · Payment" />

      <section className="mx-auto max-w-[1300px] px-6 md:px-10 py-12 md:py-20">
        <div className="flex items-center justify-center gap-3 md:gap-6 mb-12">
          {STEPS.map((s, i) => {
            const idx = STEPS.indexOf(step);
            const done = i < idx;
            const active = s === step;
            return (
              <div key={s} className="flex items-center gap-3">
                <div className={`h-8 w-8 rounded-full border hairline flex items-center justify-center text-[10px] font-heading tracking-widest ${active ? "bg-foreground text-background border-foreground" : done ? "bg-foreground text-background border-foreground" : ""}`}>
                  {done ? <Check size={12} strokeWidth={1.5} /> : i + 1}
                </div>
                <span className={`font-heading text-[10px] tracking-eyebrow uppercase ${active ? "" : "text-muted-foreground"}`}>{s}</span>
                {i < STEPS.length - 1 && <span className="hidden md:block w-12 h-px bg-foreground/15" />}
              </div>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-[1fr_380px] gap-12 md:gap-16">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              next();
            }}
            className="space-y-10"
          >
            {step === "Shipping" && (
              <div>
                <h2 className="font-display text-3xl md:text-4xl tracking-wide mb-6">Shipping Address</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  {["Full Name", "Email", "Phone", "Address", "City", "Postal Code", "Province"].map((l) => (
                    <label key={l} className={`block ${l === "Address" ? "md:col-span-2" : ""}`}>
                      <span className="font-heading text-[10px] tracking-eyebrow uppercase text-muted-foreground">{l}</span>
                      <input required className="mt-2 w-full bg-transparent border-b hairline focus:border-foreground outline-none py-3 text-sm" />
                    </label>
                  ))}
                </div>
              </div>
            )}

            {step === "Delivery" && (
              <div>
                <h2 className="font-display text-3xl md:text-4xl tracking-wide mb-6">Delivery Method</h2>
                <div className="space-y-3">
                  {DELIVERY.map((d) => {
                    const active = delivery.id === d.id;
                    return (
                      <button key={d.id} type="button" onClick={() => setDelivery(d)} className={`w-full text-left p-5 border hairline flex items-center justify-between transition-colors ${active ? "border-foreground bg-foreground/[0.03]" : ""}`}>
                        <div>
                          <p className="font-heading text-xs tracking-widest uppercase">{d.label}</p>
                          <p className="mt-1 font-editorial italic text-foreground/70">{d.note}</p>
                        </div>
                        <span className="font-heading text-sm tracking-widest">{d.price === 0 ? "Free" : formatZAR(d.price)}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {step === "Payment" && (
              <div className="space-y-8">
                <div>
                  <h2 className="font-display text-3xl md:text-4xl tracking-wide mb-6">Billing Information</h2>
                  <label className="block">
                    <span className="font-heading text-[10px] tracking-eyebrow uppercase text-muted-foreground">Billing address is the same as shipping</span>
                    <select className="mt-2 w-full bg-transparent border-b hairline focus:border-foreground outline-none py-3 text-sm font-heading uppercase tracking-widest">
                      <option>Use shipping address</option>
                      <option>Add new billing address</option>
                    </select>
                  </label>
                </div>
                <div>
                  <h2 className="font-display text-3xl md:text-4xl tracking-wide mb-6 flex items-center gap-3"><Lock size={20} strokeWidth={1} /> Secure Payment</h2>
                  <div className="grid grid-cols-3 gap-3">
                    {PAYMENT.map((m) => {
                      const active = payment === m;
                      return (
                        <button key={m} type="button" onClick={() => setPayment(m)} className={`p-4 border hairline font-heading text-xs tracking-widest uppercase transition-colors ${active ? "bg-foreground text-background border-foreground" : "hover:border-foreground"}`}>
                          {m}
                        </button>
                      );
                    })}
                  </div>
                  <p className="mt-4 font-heading text-[10px] tracking-eyebrow uppercase text-muted-foreground">All payments are processed over TLS via PCI-compliant gateways.</p>
                </div>
              </div>
            )}

            <div className="flex items-center justify-between pt-6 border-t hairline">
              {step !== "Shipping" ? (
                <button type="button" onClick={() => setStep(step === "Payment" ? "Delivery" : "Shipping")} className="font-heading text-[10px] tracking-eyebrow uppercase border-b hairline pb-1 hover:opacity-60">← Back</button>
              ) : (
                <Link to="/cart" className="font-heading text-[10px] tracking-eyebrow uppercase border-b hairline pb-1 hover:opacity-60">← Back to Bag</Link>
              )}
              <button className="h-14 px-8 bg-foreground text-background font-heading text-xs tracking-eyebrow uppercase inline-flex items-center gap-3 hover:bg-background hover:text-foreground border border-foreground transition-colors">
                {step === "Payment" ? "Place Order" : "Continue"} <ArrowRight size={16} strokeWidth={1} />
              </button>
            </div>
          </form>

          <aside className="border hairline p-6 md:p-8 h-fit lg:sticky lg:top-32">
            <h2 className="font-display text-2xl tracking-wide">Order Summary</h2>
            <div className="mt-5 divide-y hairline">
              {cart.lines.map((l) => {
                const p = getProduct(l.slug);
                if (!p) return null;
                return (
                  <div key={l.slug + l.size} className="py-3 flex items-center gap-3">
                    <div className="relative w-14 h-16 shrink-0 bg-muted overflow-hidden">
                      <img src={p.images[0]} alt={p.name} className="absolute inset-0 w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 text-sm">
                      <p className="font-display tracking-wide">{p.name}</p>
                      <p className="font-heading text-[10px] tracking-eyebrow uppercase text-muted-foreground">{l.size} · Qty {l.qty}</p>
                    </div>
                    <span className="font-heading text-xs tracking-widest">{formatZAR(p.price * l.qty)}</span>
                  </div>
                );
              })}
            </div>
            <div className="mt-5 space-y-2 text-sm pt-4 border-t hairline">
              <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span>{formatZAR(cart.subtotal)}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Shipping</span><span>{shipping === 0 ? "Free" : formatZAR(shipping)}</span></div>
              <div className="flex justify-between pt-3 border-t hairline font-heading tracking-widest uppercase"><span>Total</span><span>{formatZAR(total)}</span></div>
            </div>
            <p className="mt-5 font-heading text-[10px] tracking-eyebrow uppercase text-muted-foreground">Free shipping on orders over R1,000</p>
          </aside>
        </div>
      </section>
    </SiteLayout>
  );
}
