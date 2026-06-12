import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { SiteLayout } from "@/components/nakanjani/SiteLayout";
import { PageHero } from "@/components/nakanjani/PageHero";
import { useWishlist } from "@/lib/store";

export const Route = createFileRoute("/account")({
  head: () => ({ meta: [{ title: "Account — NAKANJANI" }] }),
  component: AccountPage,
});

const TABS = ["Sign In", "Register", "Orders", "Addresses", "Profile"] as const;
type Tab = (typeof TABS)[number];

function AccountPage() {
  const [tab, setTab] = useState<Tab>("Sign In");
  const wish = useWishlist();

  const handle = (label: string) => (e: React.FormEvent) => {
    e.preventDefault();
    toast.success(`${label} submitted`, { description: "This is a preview — real account flows arrive soon." });
  };

  return (
    <SiteLayout>
      <PageHero eyebrow="Members" title="Account" sub="The Circle — sign in, register, or review your orders." />

      <section className="mx-auto max-w-[1100px] px-6 md:px-10 py-12 md:py-20">
        <div className="no-scrollbar -mx-6 px-6 md:mx-0 md:px-0 overflow-x-auto mb-10">
          <div className="flex items-center gap-2 md:gap-3 min-w-max">
            {TABS.map((t) => (
              <button key={t} onClick={() => setTab(t)} className={`font-heading text-[10px] tracking-eyebrow uppercase px-5 py-3 border hairline rounded-full transition-colors ${tab === t ? "bg-foreground text-background border-foreground" : "hover:bg-foreground hover:text-background hover:border-foreground"}`}>
                {t}
              </button>
            ))}
            <Link to="/wishlist" className="font-heading text-[10px] tracking-eyebrow uppercase px-5 py-3 border hairline rounded-full hover:bg-foreground hover:text-background hover:border-foreground transition-colors">
              Wishlist ({wish.count})
            </Link>
          </div>
        </div>

        {tab === "Sign In" && (
          <form onSubmit={handle("Sign in")} className="max-w-md mx-auto space-y-5">
            <label className="block"><span className="font-heading text-[10px] tracking-eyebrow uppercase text-muted-foreground">Email</span><input required type="email" className="mt-2 w-full bg-transparent border-b hairline focus:border-foreground outline-none py-3 text-sm" /></label>
            <label className="block"><span className="font-heading text-[10px] tracking-eyebrow uppercase text-muted-foreground">Password</span><input required type="password" className="mt-2 w-full bg-transparent border-b hairline focus:border-foreground outline-none py-3 text-sm" /></label>
            <button className="w-full h-14 bg-foreground text-background font-heading text-xs tracking-eyebrow uppercase hover:bg-background hover:text-foreground border border-foreground transition-colors">Sign In</button>
            <button type="button" onClick={() => setTab("Register")} className="block mx-auto font-heading text-[10px] tracking-eyebrow uppercase text-muted-foreground hover:text-foreground">No account? Register →</button>
          </form>
        )}

        {tab === "Register" && (
          <form onSubmit={handle("Registration")} className="max-w-md mx-auto space-y-5">
            <label className="block"><span className="font-heading text-[10px] tracking-eyebrow uppercase text-muted-foreground">Full Name</span><input required className="mt-2 w-full bg-transparent border-b hairline focus:border-foreground outline-none py-3 text-sm" /></label>
            <label className="block"><span className="font-heading text-[10px] tracking-eyebrow uppercase text-muted-foreground">Email</span><input required type="email" className="mt-2 w-full bg-transparent border-b hairline focus:border-foreground outline-none py-3 text-sm" /></label>
            <label className="block"><span className="font-heading text-[10px] tracking-eyebrow uppercase text-muted-foreground">Password</span><input required type="password" minLength={8} className="mt-2 w-full bg-transparent border-b hairline focus:border-foreground outline-none py-3 text-sm" /></label>
            <button className="w-full h-14 bg-foreground text-background font-heading text-xs tracking-eyebrow uppercase hover:bg-background hover:text-foreground border border-foreground transition-colors">Join The Circle</button>
          </form>
        )}

        {tab === "Orders" && (
          <div className="text-center py-16 border hairline">
            <p className="font-editorial italic text-xl text-foreground/70">No orders yet.</p>
            <Link to="/shop" className="mt-6 inline-block font-heading text-[10px] tracking-eyebrow uppercase border-b hairline pb-1">Start Shopping →</Link>
          </div>
        )}

        {tab === "Addresses" && (
          <form onSubmit={handle("Address")} className="max-w-2xl mx-auto grid md:grid-cols-2 gap-4">
            {["Full Name", "Phone", "Address", "City", "Postal Code", "Province"].map((l) => (
              <label key={l} className="block">
                <span className="font-heading text-[10px] tracking-eyebrow uppercase text-muted-foreground">{l}</span>
                <input className="mt-2 w-full bg-transparent border-b hairline focus:border-foreground outline-none py-3 text-sm" />
              </label>
            ))}
            <button className="md:col-span-2 h-14 bg-foreground text-background font-heading text-xs tracking-eyebrow uppercase hover:bg-background hover:text-foreground border border-foreground transition-colors">Save Address</button>
          </form>
        )}

        {tab === "Profile" && (
          <form onSubmit={handle("Profile update")} className="max-w-md mx-auto space-y-5">
            <label className="block"><span className="font-heading text-[10px] tracking-eyebrow uppercase text-muted-foreground">Display Name</span><input className="mt-2 w-full bg-transparent border-b hairline focus:border-foreground outline-none py-3 text-sm" /></label>
            <label className="block"><span className="font-heading text-[10px] tracking-eyebrow uppercase text-muted-foreground">Email</span><input type="email" className="mt-2 w-full bg-transparent border-b hairline focus:border-foreground outline-none py-3 text-sm" /></label>
            <button className="w-full h-14 bg-foreground text-background font-heading text-xs tracking-eyebrow uppercase hover:bg-background hover:text-foreground border border-foreground transition-colors">Save Profile</button>
          </form>
        )}
      </section>
    </SiteLayout>
  );
}
