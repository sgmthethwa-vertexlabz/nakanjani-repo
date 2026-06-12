
# Nakanjani — Full Ecommerce Expansion Plan

Goal: turn the current homepage prototype into a connected luxury fashion-house site where every link, button, icon and CTA resolves to a real, designed page. Keep the editorial aesthetic (black/white/neutral, display + editorial typography, generous whitespace, soft reveals).

## Scope — pages to build

All routes live under `src/routes/` using TanStack flat dot-naming. Each gets its own `head()` metadata and a real designed component (no `PlaceholderPage`).

| Route | File | Purpose |
|---|---|---|
| `/collections` | `collections.tsx` | Full collections index (Trilogy + filters + featured) |
| `/collections/$slug` | `collections.$slug.tsx` | Collection detail w/ story + product grid |
| `/shop` | `shop.tsx` | Master shop w/ search, filters, sort, grid |
| `/product/$slug` | `product.$slug.tsx` | Product detail w/ gallery, sizes, qty, related |
| `/about` | `about.tsx` | Brand story, philosophy, origin, craft, founder |
| `/journal` | `journal.tsx` | Editorial blog index (featured + grid + categories) |
| `/journal/$slug` | `journal.$slug.tsx` | Article template w/ hero, body, share, related |
| `/community` | `community.tsx` | Gallery, looks, customer stories, IG feed |
| `/contact` | `contact.tsx` | Form + email/phone/hours + map + FAQ preview |
| `/faq` | `faq.tsx` | Categorised accordion FAQ |
| `/cart` | `cart.tsx` | Cart summary, qty, promo, totals |
| `/checkout` | `checkout.tsx` | Shipping + delivery + SA payment options |
| `/account` | `account.tsx` | Tabs: login/register/orders/addresses/wishlist/profile |
| `/wishlist` | `wishlist.tsx` | Saved products, move-to-cart, remove |
| `/search` | `search.tsx` | Site-wide results (products + collections + journal) |
| `/policies/returns`, `/policies/privacy`, `/policies/terms` | one shared template | Legal pages |

Each existing placeholder route (`/gallery`, `/story`, `/account`, `/cart`, `/contact`, `/journal`, `/collections`) gets replaced with a real designed page.

## Shared data

Create lightweight in-memory catalogs under `src/data/`:
- `products.ts` — typed product list (slug, name, price R, tier, sizes, images, story).
- `collections.ts` — Trilogy + collection slugs, hero copy, product slugs.
- `journal.ts` — articles (slug, title, eyebrow, hero, body paragraphs, author, date).
- `faq.ts` — categorised Q&A.

Cart + wishlist live in localStorage via two context providers (`CartProvider`, `WishlistProvider`) mounted in `__root.tsx`. Header badges read counts from these contexts.

## Functional interactions (frontend-only, no backend)

- Add to Cart / Buy Now → updates cart, shows toast, Buy Now navigates to `/checkout`.
- Wishlist toggle → updates wishlist context, toast.
- Quantity steppers, size selector, remove, promo (visual validation).
- Newsletter → captures email, toasts "You're on the list".
- Contact form → Zod validation, toast on submit.
- Search input in Header → opens search overlay → navigates to `/search?q=…`.
- Social, email (`mailto:`), phone (`tel:`), address (Google Maps link) — real `href`s.

## Navigation wiring

- Header: add Shop, Collections, Journal, About, Contact, Community + icons (Search, Wishlist, Account, Cart). Permanent white maintained.
- Footer: every link in every column points to a real route. Replace all `href="#"`.
- Homepage CTAs rewired: Explore Collections→/collections, Discover Story→/about, View Piece/Product→/product/$slug, Shop Collection→/collections/$slug, Read Article→/journal/$slug, Join The Circle→newsletter handler.

## Design system continuity

- Reuse `Reveal`, `AnnouncementBar`, `Header`, `Footer`, hairline borders, `font-display/heading/editorial`.
- New shared building blocks in `src/components/nakanjani/`:
  - `PageHero.tsx` (eyebrow + display title + editorial sub)
  - `ProductCard.tsx`, `ProductGrid.tsx`, `FilterChips.tsx`
  - `ArticleCard.tsx`
  - `CartContext.tsx`, `WishlistContext.tsx`, `useToast` integration
  - `SearchOverlay.tsx`
- All pages built mobile-first with the same max-width container (`max-w-[1600px] px-6 md:px-10`).

## Out of scope (explicit)

- No real payment processing — checkout is a designed flow that ends in a confirmation toast/section.
- No real auth — account login/register are styled forms with client-side validation only.
- No CMS — journal/products are static TS data.
- No Lovable Cloud / DB changes.

## Delivery order

1. Data files + Cart/Wishlist contexts + Header/Footer rewire.
2. Shop, Collections, Collection detail, Product detail.
3. Cart, Checkout, Wishlist, Account, Search.
4. About, Journal index, Journal article, Community, Contact, FAQ, Policies.
5. Rewire homepage CTAs + replace existing placeholder routes.

Result: a fully navigable luxury ecommerce experience with no dead ends, preserving the current aesthetic.
