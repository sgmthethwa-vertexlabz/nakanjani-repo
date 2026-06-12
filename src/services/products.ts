/**
 * Products service.
 *
 * Replace each function's body with `apiFetch` / GraphQL calls once a
 * backend is available. Signatures should remain stable so the UI does
 * not need to change.
 */
import { PRODUCTS, getProduct, relatedProducts, type Product } from "@/data/products";
import { apiFetch, hasRemoteApi } from "./http";

export interface ListProductsParams {
  category?: string;
  collectionSlug?: string;
  tag?: string;
  isNew?: boolean;
  isBestSeller?: boolean;
  isLimited?: boolean;
  limit?: number;
}

export const productsService = {
  async list(params: ListProductsParams = {}): Promise<Product[]> {
    if (hasRemoteApi) {
      const qs = new URLSearchParams(
        Object.entries(params).filter(([, v]) => v !== undefined).map(([k, v]) => [k, String(v)]),
      ).toString();
      return apiFetch<Product[]>(`/products${qs ? `?${qs}` : ""}`);
    }
    let out = PRODUCTS.slice();
    if (params.category) out = out.filter((p) => p.category === params.category);
    if (params.collectionSlug) out = out.filter((p) => p.collectionSlug === params.collectionSlug);
    if (params.tag) out = out.filter((p) => p.tags.includes(params.tag!));
    if (params.isNew) out = out.filter((p) => p.isNew);
    if (params.isBestSeller) out = out.filter((p) => p.isBestSeller);
    if (params.isLimited) out = out.filter((p) => p.isLimited);
    if (params.limit) out = out.slice(0, params.limit);
    return out;
  },

  async getBySlug(slug: string): Promise<Product | null> {
    if (hasRemoteApi) return apiFetch<Product>(`/products/${slug}`);
    return getProduct(slug) ?? null;
  },

  async related(slug: string, n = 4): Promise<Product[]> {
    if (hasRemoteApi) return apiFetch<Product[]>(`/products/${slug}/related?limit=${n}`);
    const p = getProduct(slug);
    return p ? relatedProducts(p, n) : [];
  },
};
