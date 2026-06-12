import { PRODUCTS, type Product } from "@/data/products";
import { apiFetch, hasRemoteApi } from "./http";

export const searchService = {
  async query(q: string, limit = 20): Promise<Product[]> {
    if (!q.trim()) return [];
    if (hasRemoteApi) {
      return apiFetch<Product[]>(`/search?q=${encodeURIComponent(q)}&limit=${limit}`);
    }
    const needle = q.toLowerCase();
    return PRODUCTS.filter((p) =>
      p.name.toLowerCase().includes(needle) ||
      p.description.toLowerCase().includes(needle) ||
      p.tags.some((t) => t.toLowerCase().includes(needle)),
    ).slice(0, limit);
  },
};
