/**
 * Service layer entry point.
 *
 * UI code should import from `@/services` only — never from `@/data/*`
 * directly. To connect a real backend, set VITE_API_BASE_URL and replace
 * the stub branches inside each service with real HTTP/GraphQL calls.
 */
export * from "./http";
export { productsService } from "./products";
export { collectionsService } from "./collections";
export { cartService } from "./cart";
export { checkoutService } from "./checkout";
export { accountService } from "./account";
export { searchService } from "./search";
