import { apiFetch, hasRemoteApi } from "./http";

export interface User {
  id: string;
  email: string;
  fullName?: string;
}

export interface Order {
  id: string;
  createdAt: string;
  total: number;
  status: "pending" | "paid" | "shipped" | "delivered" | "cancelled";
}

export const accountService = {
  async me(): Promise<User | null> {
    if (hasRemoteApi) {
      try { return await apiFetch<User>("/account/me"); } catch { return null; }
    }
    return null;
  },
  async signIn(_email: string, _password: string): Promise<User> {
    if (hasRemoteApi) {
      return apiFetch<User>("/account/sign-in", {
        method: "POST",
        body: JSON.stringify({ email: _email, password: _password }),
      });
    }
    throw new Error("Authentication is not yet connected.");
  },
  async signOut(): Promise<void> {
    if (hasRemoteApi) await apiFetch("/account/sign-out", { method: "POST" });
  },
  async orders(): Promise<Order[]> {
    if (hasRemoteApi) return apiFetch<Order[]>("/account/orders");
    return [];
  },
};
