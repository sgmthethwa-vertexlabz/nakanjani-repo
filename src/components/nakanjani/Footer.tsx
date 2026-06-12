import { Link } from "@tanstack/react-router";
import { ShoppingBag, ShieldCheck, Truck, RotateCcw, Instagram, Facebook, Youtube } from "lucide-react";

type Path =
  | "/shop"
  | "/collections"
  | "/journal"
  | "/about"
  | "/contact"
  | "/community"
  | "/faq"
  | "/wishlist"
  | "/account"
  | "/cart"
  | "/policies/returns"
  | "/policies/privacy"
  | "/policies/terms";

const COLS: { title: string; links: { label: string; to: Path }[] }[] = [
  {
    title: "Shop",
    links: [
      { label: "New Arrivals", to: "/shop" },
      { label: "Best Sellers", to: "/shop" },
      { label: "Wishlist", to: "/wishlist" },
      { label: "Cart", to: "/cart" },
    ],
  },
  {
    title: "Collections",
    links: [
      { label: "Standard Core", to: "/collections" },
      { label: "Mid-Tier Exclusive", to: "/collections" },
      { label: "Artistry Archive", to: "/collections" },
      { label: "All Collections", to: "/collections" },
    ],
  },
  {
    title: "About",
    links: [
      { label: "The House", to: "/about" },
      { label: "Our Story", to: "/about" },
      { label: "Journal", to: "/journal" },
      { label: "Community", to: "/community" },
    ],
  },
  {
    title: "Service",
    links: [
      { label: "Contact", to: "/contact" },
      { label: "FAQ", to: "/faq" },
      { label: "Returns Policy", to: "/policies/returns" },
      { label: "Account", to: "/account" },
    ],
  },
];

const SOCIAL = [
  { label: "Instagram", href: "https://instagram.com", Icon: Instagram },
  { label: "Facebook", href: "https://facebook.com", Icon: Facebook },
  { label: "YouTube", href: "https://youtube.com", Icon: Youtube },
];

const PAYMENTS = ["Ozow", "PayFast", "Yoco", "Visa", "Mastercard", "EFT"];

export function Footer() {
  return (
    <footer id="footer" className="bg-background text-foreground border-t hairline">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10 pt-20 md:pt-28">
        <Link to="/" className="flex items-center gap-6 group">
          <ShoppingBag size={32} strokeWidth={1} className="shrink-0" />
          <h2 className="font-display text-[18vw] md:text-[14vw] leading-none tracking-[0.04em] transition-opacity group-hover:opacity-70">
            NAKANJANI
          </h2>
        </Link>
      </div>

      <div className="mx-auto max-w-[1600px] px-6 md:px-10 mt-16 md:mt-24 grid grid-cols-2 md:grid-cols-6 gap-10 md:gap-8 pb-12">
        {COLS.map((c) => (
          <div key={c.title}>
            <h4 className="font-heading text-[10px] tracking-eyebrow uppercase mb-5 text-muted-foreground">
              {c.title}
            </h4>
            <ul className="space-y-3">
              {c.links.map((l) => (
                <li key={l.label}>
                  <Link
                    to={l.to}
                    className="text-sm font-light hover:translate-x-1 inline-block transition-transform duration-500"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <h4 className="font-heading text-[10px] tracking-eyebrow uppercase mb-5 text-muted-foreground">
            Contact
          </h4>
          <ul className="space-y-3 text-sm font-light">
            <li>
              <a href="https://maps.google.com/?q=Durban+South+Africa" target="_blank" rel="noreferrer" className="hover:underline">
                Durban, South Africa
              </a>
            </li>
            <li>
              <a href="mailto:hello@nakanjani.co.za" className="hover:underline">
                hello@nakanjani.co.za
              </a>
            </li>
            <li>
              <a href="tel:+27315550100" className="hover:underline">
                +27 31 555 0100
              </a>
            </li>
            <li className="text-muted-foreground">Mon — Sat · 09:00 – 18:00</li>
          </ul>
        </div>

        <div>
          <h4 className="font-heading text-[10px] tracking-eyebrow uppercase mb-5 text-muted-foreground">
            Follow
          </h4>
          <ul className="space-y-3">
            {SOCIAL.map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm font-light inline-flex items-center gap-2 hover:translate-x-1 transition-transform duration-500"
                >
                  <Icon size={14} strokeWidth={1} />
                  {label}
                </a>
              </li>
            ))}
            <li>
              <Link to="/journal" className="text-sm font-light hover:translate-x-1 inline-block transition-transform duration-500">
                Journal
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t hairline">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10 py-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="grid grid-cols-3 gap-4">
            {[
              { Icon: ShieldCheck, label: "Secure Payments" },
              { Icon: Truck, label: "Nationwide Shipping" },
              { Icon: RotateCcw, label: "Easy Returns" },
            ].map(({ Icon, label }) => (
              <div key={label} className="flex items-center gap-3">
                <Icon size={18} strokeWidth={1} />
                <span className="font-heading text-[10px] tracking-eyebrow uppercase text-muted-foreground">
                  {label}
                </span>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap md:justify-end gap-2">
            {PAYMENTS.map((m) => (
              <span key={m} className="font-heading text-[10px] tracking-eyebrow uppercase px-3 py-2 border hairline">
                {m}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t hairline">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10 py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <p className="font-heading text-[10px] tracking-eyebrow uppercase text-muted-foreground">
            © Nakanjani 2026 — Durban · Johannesburg · Cape Town
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-2 font-heading text-[10px] tracking-eyebrow uppercase text-muted-foreground">
            <Link to="/policies/privacy" className="hover:text-foreground transition-colors">Privacy Policy</Link>
            <Link to="/policies/terms" className="hover:text-foreground transition-colors">Terms & Conditions</Link>
            <Link to="/policies/returns" className="hover:text-foreground transition-colors">Returns</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
