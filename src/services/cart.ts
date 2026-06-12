/**
 * Cart service.
 *
 * Current implementation persists to localStorage via the cart context in
 * `src/lib/store.tsx`. When a backend exists, replace these calls with
 * `apiFetch` to a `/cart` endpoint scoped to the current session/user.
 */
import { apiFetch, hasRemoteApi } from "./http";

export interface CartLine {
  slug: string;
  size: string;
  qty: number;
}

const KEY = "nk:cart:v1";

function read(): CartLine[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? "[]") as CartLine[];
  } catch {
    return [];
  }
}
function write(lines: CartLine[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEY, JSON.stringify(lines));
}

export const cartService = {
  async get(): Promise<CartLine[]> {
    if (hasRemoteApi) return apiFetch<CartLine[]>("/cart");
    return read();
  },
  async add(line: CartLine): Promise<CartLine[]> {
    if (hasRemoteApi) return apiFetch<CartLine[]>("/cart/items", { method: "POST", body: JSON.stringify(line) });
    const lines = read();
    const i = lines.findIndex((l) => l.slug === line.slug && l.size === line.size);
    if (i >= 0) lines[i].qty += line.qty;
    else lines.push(line);
    write(lines);
    return lines;
  },
  async update(slug: string, size: string, qty: number): Promise<CartLine[]> {
    if (hasRemoteApi) return apiFetch<CartLine[]>(`/cart/items/${slug}/${size}`, { method: "PATCH", body: JSON.stringify({ qty }) });
    const lines = read().map((l) => (l.slug === slug && l.size === size ? { ...l, qty } : l)).filter((l) => l.qty > 0);
    write(lines);
    return lines;
  },
  async remove(slug: string, size: string): Promise<CartLine[]> {
    if (hasRemoteApi) return apiFetch<CartLine[]>(`/cart/items/${slug}/${size}`, { method: "DELETE" });
    const lines = read().filter((l) => !(l.slug === slug && l.size === size));
    write(lines);
    return lines;
  },
  async clear(): Promise<void> {
    if (hasRemoteApi) { await apiFetch("/cart", { method: "DELETE" }); return; }
    write([]);
  },
};
