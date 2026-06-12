# Services

API abstraction layer. The UI calls these services instead of touching
data files or `fetch` directly.

## Wiring a real backend

1. Add `VITE_API_BASE_URL=https://api.example.com` to `.env`.
2. In each service file, the `hasRemoteApi` branch is already in place —
   adjust the URL paths / payload shape to match your endpoints.
3. For auth, extend `src/services/http.ts` to attach an `Authorization`
   header from wherever you store the session token.

## Services

| Service             | File              | Notes                                  |
| ------------------- | ----------------- | -------------------------------------- |
| `productsService`   | `products.ts`     | list, getBySlug, related               |
| `collectionsService`| `collections.ts`  | list, getBySlug                        |
| `cartService`       | `cart.ts`         | localStorage today, REST-ready         |
| `checkoutService`   | `checkout.ts`     | createSession / getSession             |
| `accountService`    | `account.ts`      | me, signIn, signOut, orders            |
| `searchService`     | `search.ts`       | query                                  |

All services return typed promises so they slot directly into TanStack
Query (`useQuery({ queryKey, queryFn: () => productsService.list() })`).
