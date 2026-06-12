import { COLLECTIONS, getCollection, type CollectionDef } from "@/data/collections";
import { apiFetch, hasRemoteApi } from "./http";

export const collectionsService = {
  async list(): Promise<CollectionDef[]> {
    if (hasRemoteApi) return apiFetch<CollectionDef[]>("/collections");
    return COLLECTIONS;
  },
  async getBySlug(slug: string): Promise<CollectionDef | null> {
    if (hasRemoteApi) return apiFetch<CollectionDef>(`/collections/${slug}`);
    return getCollection(slug) ?? null;
  },
};
