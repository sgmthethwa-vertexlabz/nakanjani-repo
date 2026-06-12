import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X, User, ShoppingBag, Search, Heart } from "lucide-react";
import { useCart, useWishlist } from "@/lib/store";
import { SearchOverlay } from "./SearchOverlay";

const NAV: { label: string; to: "/shop" | "/collections" | "/journal" | "/about" | "/community" | "/contact" }[] = [
  { label: "Shop", to: "/shop" },
  { label: "Collections", to: "/collections" },
  { label: "Journal", to: "/journal" },
  { label: "About", to: "/about" },
  { label: "Community", to: "/community" },
  { label: "Contact", to: "/contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState(false);
  const cart = useCart();
  const wish = useWishlist();

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      <header
        className="fixed inset-x-0 top-9 z-50 bg-white text-foreground border-b"
        style={{ borderColor: "#e5e5e5" }}
      >
        <div className="mx-auto flex h-16 max-w-[1600px] items-center justify-between px-5 md:h-20 md:px-10">
          <div className="flex items-center gap-1">
            <button
              aria-label="Open menu"
              onClick={() => setOpen(true)}
              className="flex h-10 w-10 items-center justify-center -ml-2 transition-opacity hover:opacity-60"
            >
              <Menu strokeWidth={1} size={22} />
            </button>
            <button
              aria-label="Search"
              onClick={() => setSearch(true)}
              className="hidden md:flex h-10 w-10 items-center justify-center transition-opacity hover:opacity-60"
            >
              <Search strokeWidth={1} size={20} />
            </button>
          </div>

          <Link to="/" className="font-display text-xl md:text-2xl tracking-luxe select-none">
            NAKANJANI
          </Link>

          <div className="flex items-center gap-1 -mr-2">
            <button
              aria-label="Search"
              onClick={() => setSearch(true)}
              className="flex md:hidden h-10 w-10 items-center justify-center transition-opacity hover:opacity-60"
            >
              <Search strokeWidth={1} size={20} />
            </button>
            <Link to="/wishlist" aria-label="Wishlist" className="relative hidden md:flex h-10 w-10 items-center justify-center transition-opacity hover:opacity-60">
              <Heart strokeWidth={1} size={20} />
              {wish.count > 0 && (
                <span className="absolute top-1.5 right-1.5 text-[9px] font-heading tracking-widest">
                  {wish.count}
                </span>
              )}
            </Link>
            <Link to="/account" aria-label="Account" className="hidden md:flex h-10 w-10 items-center justify-center transition-opacity hover:opacity-60">
              <User strokeWidth={1} size={20} />
            </Link>
            <Link to="/cart" aria-label="Shopping bag" className="relative flex h-10 w-10 items-center justify-center transition-opacity hover:opacity-60">
              <ShoppingBag strokeWidth={1} size={20} />
              <span className="absolute top-1.5 right-1.5 text-[9px] font-heading tracking-widest">
                {cart.count}
              </span>
            </Link>
          </div>
        </div>
      </header>

      <SearchOverlay open={search} onClose={() => setSearch(false)} />

      <div
        className={`fixed inset-0 z-[70] transition-opacity duration-500 ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="absolute inset-0 bg-black/40" onClick={() => setOpen(false)} />
        <aside
          className={`absolute inset-y-0 left-0 w-full max-w-md bg-background text-foreground flex flex-col transition-transform duration-700 ease-[cubic-bezier(0.77,0,0.175,1)] ${
            open ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex h-16 md:h-20 items-center justify-between px-5 md:px-10 border-b hairline">
            <span className="font-heading text-xs tracking-eyebrow uppercase">Menu</span>
            <button
              aria-label="Close menu"
              onClick={() => setOpen(false)}
              className="h-10 w-10 -mr-2 flex items-center justify-center transition-opacity hover:opacity-60"
            >
              <X strokeWidth={1} size={22} />
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto px-5 md:px-10 py-10 md:py-14">
            <ul className="space-y-5 md:space-y-7">
              {NAV.map((item, i) => (
                <li
                  key={item.label}
                  className="overflow-hidden"
                  style={{
                    animation: open
                      ? `nk-fade-up 0.9s cubic-bezier(0.22,0.61,0.36,1) ${0.12 + i * 0.07}s both`
                      : "none",
                  }}
                >
                  <Link
                    to={item.to}
                    onClick={() => setOpen(false)}
                    className="block font-display text-4xl md:text-6xl tracking-wide hover:translate-x-2 transition-transform duration-500"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-12 pt-8 border-t hairline grid grid-cols-2 gap-4 text-sm">
              <Link onClick={() => setOpen(false)} to="/wishlist" className="font-heading text-[10px] tracking-eyebrow uppercase flex items-center gap-2 hover:opacity-60">
                <Heart size={14} strokeWidth={1} /> Wishlist
              </Link>
              <Link onClick={() => setOpen(false)} to="/account" className="font-heading text-[10px] tracking-eyebrow uppercase flex items-center gap-2 hover:opacity-60">
                <User size={14} strokeWidth={1} /> Account
              </Link>
              <Link onClick={() => setOpen(false)} to="/cart" className="font-heading text-[10px] tracking-eyebrow uppercase flex items-center gap-2 hover:opacity-60">
                <ShoppingBag size={14} strokeWidth={1} /> Bag ({cart.count})
              </Link>
              <Link onClick={() => setOpen(false)} to="/faq" className="font-heading text-[10px] tracking-eyebrow uppercase hover:opacity-60">
                FAQ
              </Link>
            </div>
          </nav>

          <div className="px-5 md:px-10 py-8 border-t hairline space-y-3 text-xs font-heading tracking-eyebrow uppercase">
            <p>Nationwide Shipping · South Africa</p>
            <a href="mailto:hello@nakanjani.co.za" className="block text-muted-foreground normal-case tracking-normal font-sans hover:text-foreground">
              hello@nakanjani.co.za
            </a>
          </div>
        </aside>
      </div>
    </>
  );
}
