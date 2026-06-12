import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { toast } from "sonner";
import { getProduct } from "@/data/products";

export interface CartLine {
  slug: string;
  size: string;
  qty: number;
}

interface CartCtx {
  lines: CartLine[];
  count: number;
  subtotal: number;
  add: (slug: string, size: string, qty?: number) => void;
  update: (slug: string, size: string, qty: number) => void;
  remove: (slug: string, size: string) => void;
  clear: () => void;
}

interface WishCtx {
  items: string[];
  has: (slug: string) => boolean;
  toggle: (slug: string) => void;
  remove: (slug: string) => void;
  count: number;
}

const Cart = createContext<CartCtx | null>(null);
const Wish = createContext<WishCtx | null>(null);

const CART_KEY = "nk:cart:v1";
const WISH_KEY = "nk:wish:v1";

function safeParse<T>(raw: string | null, fb: T): T {
  if (!raw) return fb;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fb;
  }
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [wish, setWish] = useState<string[]>([]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    setLines(safeParse<CartLine[]>(localStorage.getItem(CART_KEY), []));
    setWish(safeParse<string[]>(localStorage.getItem(WISH_KEY), []));
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    localStorage.setItem(CART_KEY, JSON.stringify(lines));
  }, [lines]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    localStorage.setItem(WISH_KEY, JSON.stringify(wish));
  }, [wish]);

  const add = useCallback((slug: string, size: string, qty = 1) => {
    setLines((prev) => {
      const i = prev.findIndex((l) => l.slug === slug && l.size === size);
      if (i >= 0) {
        const next = [...prev];
        next[i] = { ...next[i], qty: next[i].qty + qty };
        return next;
      }
      return [...prev, { slug, size, qty }];
    });
    const p = getProduct(slug);
    toast.success("Added to bag", { description: p ? `${p.name} · ${size}` : undefined });
  }, []);

  const update = useCallback((slug: string, size: string, qty: number) => {
    setLines((prev) =>
      prev
        .map((l) => (l.slug === slug && l.size === size ? { ...l, qty: Math.max(0, qty) } : l))
        .filter((l) => l.qty > 0),
    );
  }, []);

  const remove = useCallback((slug: string, size: string) => {
    setLines((prev) => prev.filter((l) => !(l.slug === slug && l.size === size)));
    toast("Removed from bag");
  }, []);

  const clear = useCallback(() => setLines([]), []);

  const cartValue = useMemo<CartCtx>(() => {
    const count = lines.reduce((s, l) => s + l.qty, 0);
    const subtotal = lines.reduce((s, l) => {
      const p = getProduct(l.slug);
      return s + (p ? p.price * l.qty : 0);
    }, 0);
    return { lines, count, subtotal, add, update, remove, clear };
  }, [lines, add, update, remove, clear]);

  const wishValue = useMemo<WishCtx>(() => {
    return {
      items: wish,
      count: wish.length,
      has: (slug) => wish.includes(slug),
      toggle: (slug) => {
        setWish((prev) => {
          if (prev.includes(slug)) {
            toast("Removed from wishlist");
            return prev.filter((s) => s !== slug);
          }
          toast.success("Saved to wishlist");
          return [...prev, slug];
        });
      },
      remove: (slug) => setWish((prev) => prev.filter((s) => s !== slug)),
    };
  }, [wish]);

  return (
    <Cart.Provider value={cartValue}>
      <Wish.Provider value={wishValue}>{children}</Wish.Provider>
    </Cart.Provider>
  );
}

export function useCart() {
  const c = useContext(Cart);
  if (!c) throw new Error("useCart outside StoreProvider");
  return c;
}
export function useWishlist() {
  const w = useContext(Wish);
  if (!w) throw new Error("useWishlist outside StoreProvider");
  return w;
}
