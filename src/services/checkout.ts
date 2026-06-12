import { apiFetch, hasRemoteApi } from "./http";
import type { CartLine } from "./cart";

export interface CheckoutAddress {
  fullName: string;
  email: string;
  phone?: string;
  line1: string;
  line2?: string;
  city: string;
  region: string;
  postalCode: string;
  country: string;
}

export interface CheckoutPayload {
  lines: CartLine[];
  shipping: CheckoutAddress;
  billing?: CheckoutAddress;
  notes?: string;
}

export interface CheckoutSession {
  id: string;
  status: "pending" | "paid" | "failed";
  redirectUrl?: string;
}

export const checkoutService = {
  async createSession(payload: CheckoutPayload): Promise<CheckoutSession> {
    if (hasRemoteApi) {
      return apiFetch<CheckoutSession>("/checkout/sessions", {
        method: "POST",
        body: JSON.stringify(payload),
      });
    }
    // Stub: pretend the order was accepted.
    return { id: `local_${Date.now()}`, status: "pending" };
  },

  async getSession(id: string): Promise<CheckoutSession> {
    if (hasRemoteApi) return apiFetch<CheckoutSession>(`/checkout/sessions/${id}`);
    return { id, status: "pending" };
  },
};
