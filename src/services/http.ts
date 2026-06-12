/**
 * HTTP client stub.
 *
 * Centralised place to wire a real REST or GraphQL backend later.
 * Set VITE_API_BASE_URL in .env when a backend is available; until then
 * services fall back to the in-memory data layer in `src/data/*`.
 */
export const API_BASE_URL =
  (import.meta.env.VITE_API_BASE_URL as string | undefined) ?? "";

export const hasRemoteApi = Boolean(API_BASE_URL);

export class ApiError extends Error {
  constructor(message: string, public status?: number) {
    super(message);
    this.name = "ApiError";
  }
}

export async function apiFetch<T>(path: string, init?: RequestInit): Promise<T> {
  if (!hasRemoteApi) {
    throw new ApiError("No API base URL configured (set VITE_API_BASE_URL).");
  }
  const res = await fetch(`${API_BASE_URL}${path}`, {
    headers: { "Content-Type": "application/json", ...(init?.headers ?? {}) },
    ...init,
  });
  if (!res.ok) throw new ApiError(await res.text(), res.status);
  return (await res.json()) as T;
}
