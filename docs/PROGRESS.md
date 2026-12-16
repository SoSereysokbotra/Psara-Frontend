# Progress

**Last updated:** 2026-12-16

## Done

- Framework chosen: Next.js (16.5.1 App Router), React (19.3.1), TypeScript (5.9.3 strict), Tailwind CSS (v4)
- Colors for now: white, black and gray only (`src/styles/tokens.css`, Tailwind default palette disabled)
- Fonts: Inter for English, Noto Sans Khmer for Khmer (`src/app/layout.tsx`)
- Rules written: `FRONTEND_STANDARDS.md`
- Backend information collected: `docs/BACKEND_API.md`, `docs/USER_FLOWS.md`, `contracts/`
- Open questions answered: Q-1, Q-2 (clean "Psara" text wordmark for now), Q-4 (`en` default), Q-5 (Discovery first after `/styleguide`), Q-6 & Q-7 (delegated decisions recorded), Q-8
- **Phase F0 complete:** project scaffold, `tokens.css`, `config/*`, `messages/{en,km}.json`, `lib/*`, OpenAPI types (`lib/api/generated/*`), automated checks (`pnpm check`, `pnpm build`)
- **Phase F1 implemented and committed locally (`98ae043`, not pushed):**
  - Core UI primitives in `src/components/ui/` (`Button`, `Input`, `Select`, `Checkbox`, `Dialog`, `Card`, `Badge`, `StatusBadge`, `FeedbackBanner`, `Table`, `Pagination`, `Price`, `Skeleton`, `EmptyState`, `ErrorState`, `ImagePlaceholder`, `Icon`)
  - Shared components in `src/components/shared/` (`SiteHeader`, `SiteFooter`, `LanguageSwitch`)
  - Shared area layouts in `src/components/layouts/` (`ShopLayout`, `AccountLayout`, `AuthLayout`, `SellerLayout`, `AdminLayout`)
  - Dev-only `/styleguide` page (`src/app/styleguide/page.tsx`)
  - **Visual review 2026-12-16** (headless Chrome, `/styleguide` at 375 / 768 / 1280 px, English and Khmer): no horizontal overflow, header/menu/select/long Khmer text all render correctly. One bug found and fixed: `<Price />` in Khmer caused a React hydration mismatch because Node and Chrome format `km-KH` currency differently (`$18.50` vs `18.50$`); `src/lib/money.ts` now formats money with a fixed `en-US` pattern so server and browser output match in both languages.

- **Phase F3 — Page 1: Homepage (`/`) built and approved by owner (working tree, not committed yet):**
  - Server-rendered page in `src/app/page.tsx` with `ShopLayout`, Q-3 value proposition as title, `Shop products` / `Browse stores` actions, and three streamed sections (React `Suspense`): Shop by category, Popular products (`sort=popular`), Featured stores (sellers best-selling first, first 4).
  - Data modules call `/api/v1/categories`, `/api/v1/products`, `/api/v1/sellers` through `src/lib/api/client.ts` with 60 s revalidation (`publicReadOptions`) and fall back to contract-matched sample data in `src/mocks/` only when `NEXT_PUBLIC_USE_MOCKS=true` in development (`env.useMocks`; always off in production).
  - Feature components: product card/grid/skeleton/image (real image via `/api/v1/products/{idOrSlug}/image` when `hasImage`, otherwise `ImagePlaceholder`), category card/grid/skeleton, store card/grid/skeleton, and the three homepage sections with loading (`Skeleton`), empty (`EmptyState`), error (`ErrorState` + `RetryErrorState` retry via `router.refresh()`, message from error `code`) and success states. `src/app/loading.tsx` gives the route-level loading UI.
  - All new text added to both `en.json` and `km.json` (including singular/plural product count and empty-section copy).
  - **Visual review 2026-12-16** (headless Chrome, `/` at 375 / 768 / 1280 px, English and Khmer, compared with `/styleguide`): no horizontal overflow at any size. Found and fixed: "Out of stock" badge wrapped onto two lines on 375 px cards; product card footer now wraps and the badge stays on one line. Error state verified by running dev with `NEXT_PUBLIC_USE_MOCKS=false` (all three sections show translated error cards with working retry).
  - **Checks:** `pnpm check` passes (typecheck, lint, i18n test, standards: 62 files scanned); `pnpm build` passes (Next.js 16.5.1, routes `/`, `/_not-found`, `/styleguide`, all dynamic).

- **Phase F3 — Page 2: Product Listing (`/products`) built and approved by owner (working tree, not committed yet):**
  - Server-rendered page in `src/app/products/page.tsx` with `ShopLayout`, title/subtitle from translations, and a filter bar (`ProductFilters`, small client leaf) for search, category, subcategory (enabled after choosing a category), sort (`newest`, `price-low`, `price-high`, `rating`, `popular`), min price and max price. Filters are applied by navigating to `/products?…` so the URL is shareable and the results stay server-rendered (F-26). Invalid sort values fall back to `newest`, bad prices/pages are ignored, and a max price below min price shows a translated inline error.
  - URL params read: `search`, `category`, `subcategory`, `storeId`, `location`, `collection`, `priceMin`, `priceMax`, `sort`, `page` (`limit` fixed at `limits.productsPerPage` = 12). Unknown extra params are preserved on filter apply and pagination.
  - `ProductResults` (server) fetches `/api/v1/products` through `src/lib/api/client.ts` (60 s revalidation, mock fallback via `NEXT_PUBLIC_USE_MOCKS` in development only). Handles success (result count via `role="status"`, `ProductGrid`, `ProductPagination` below the grid), empty (`EmptyState` with a `Clear filters` link when filters are active), error (`RetryErrorState` using the backend error `code`) and loading (`ProductResultsSkeleton` via Suspense keyed by query; `src/app/products/loading.tsx` for route loading). If `/api/v1/categories` fails, the page still shows products and a translated warning banner above the results.
  - Query parsing and URL building live in `src/features/products/query.ts`; mocks in `src/mocks/catalog.ts` expanded to 18 contract-matched products so pagination (12 + 6) can be reviewed.
  - All new text added to both `en.json` and `km.json`.
  - **Visual review 2026-12-16** (headless Chrome, `/products` at 375 / 768 / 1280 px, English and Khmer, compared with `/styleguide` and the Homepage): no horizontal overflow. Checked default page 1, page 2 (`Showing 13–18 of 18`), filtered (`category=weaving&subcategory=silk&sort=price-low` → 4 items sorted low to high), empty search, and the error state (via `NEXT_PUBLIC_USE_MOCKS=false`). Found and fixed: filter form and results Suspense shared the same React `key` (dev console error "Encountered two children with the same key"); they now have distinct keys.
  - **Interaction test** (headless Chrome CDP): search "silk" + Apply → `?search=silk` with 4 results; min 100 / max 10 → inline price-range error and no navigation; Clear filters → `/products`; Next → `?page=2` (13–18); Previous → page 1; category `weaving` enables subcategory with Silk/Cotton, applying Silk → `?category=weaving&subcategory=silk` with 4 results.
  - **Checks:** `pnpm check` passes (typecheck, lint, i18n test, standards: 68 files scanned); `pnpm build` passes (Next.js 16.5.1, routes `/`, `/_not-found`, `/products`, `/styleguide`, all dynamic).

- **Phase F3 — Page 3: Product Detail (`/products/[idOrSlug]`) built (working tree, awaiting owner review before commit):**
  - Server-rendered page in `src/app/products/[idOrSlug]/page.tsx` (works with a product slug or UUID) using `ShopLayout`, product name as title and `category · subcategory` as subtitle, with a `Back to products` link. Data comes from `GET /api/v1/products/{idOrSlug}` through `src/lib/api/client.ts` (`publicReadOptions`, 60 s revalidation); `getProductDetail` in `src/features/products/api.ts` falls back to `mockProductDetail` in `src/mocks/catalog.ts` when `NEXT_PUBLIC_USE_MOCKS=true` in development.
  - `ProductDetailView` (server) shows price via `<Price>`, the compare-at price when the backend sends one, stock badge (`In stock` / `Out of stock`), rating summary from `rating`/`reviewCount` when reviews exist, a `Sold by` card (store name, seller, location), the description (paragraph breaks kept) and up to 4 related products from the response (section hidden when empty). No Add to cart / wishlist buttons yet (auth and cart are later phases; no dead buttons, rule F-51). Store name is plain text until the Store Page exists.
  - `ProductGallery` (small client leaf) shows the main photo with previous/next buttons, an `Image x of y` counter and option buttons for variants that carry their own photo; it falls back to `ImagePlaceholder` when a product has no photo. Main photo uses Next 16's `preload` and `object-contain` so photos are never stretched or cropped.
  - States: loading (`src/app/products/[idOrSlug]/loading.tsx` skeleton), error (`RetryErrorState` with the translated message for the backend error `code`), not found (404 / `PRODUCT_NOT_FOUND` calls `notFound()` → `src/app/products/[idOrSlug]/not-found.tsx` with `EmptyState` and `Back to products`), success.
  - `next.config.ts`: Next.js 16 blocks image optimization from local/private IPs by default; `images.dangerouslyAllowLocalIP` is now enabled outside production only so photos served by the local gateway (`localhost:8080`) work during local review (the config already allowed `http://localhost`).
  - All new text added to both `en.json` and `km.json` (`product.*`: gallery controls, options, original price, rating summary). The first mock product has the fixture's contract-shaped `compareAtPrice` (48.00 vs 42.00) so that path can be reviewed; mock products have no photos, so placeholders show by default.
  - **Visual review 2026-12-16** (headless Chrome, `/products/handwoven-silk-krama` at 375 / 768 / 1280 px in English and Khmer, compared with `/styleguide`, the Homepage and `/products`): no horizontal overflow. Checked in-stock product with compare-at price, out-of-stock product (`/products/raw-silk-table-runner`), unknown slug (not-found page in English and Khmer), error state (via `NEXT_PUBLIC_USE_MOCKS=false`), and the gallery with temporary local test photos and two options (temporary mock tweak and test images removed afterwards). Found and fixed: category label was shown twice (removed the repeat above the price); gateway photos on localhost failed to optimize under Next.js 16 until `dangerouslyAllowLocalIP` was enabled for development.
  - **Interaction test** (headless Chrome CDP): Next / Previous wrap to the correct photo and update the counter, alt text and active option (`Red`/`Blue`), option buttons switch the photo, `Back to products` navigates to `/products`, and a product card link opens `/products/<slug>`.
  - **Checks:** `pnpm check` passes (typecheck, lint, i18n test, standards: 74 files scanned); `pnpm build` passes (Next.js 16.5.1, routes `/`, `/_not-found`, `/products`, `/products/[idOrSlug]`, `/styleguide`, all dynamic).

- **Phase F3 — Page 4: Store Directory (`/stores`) & Page 5: Store Page (`/stores/[idOrSlug]`) built (working tree, awaiting owner review):**
  - Store Directory (`/stores`) in `src/app/stores/page.tsx` and `src/features/stores/components/store-directory.tsx`: server-rendered paginated directory (`GET /api/v1/sellers/stores`, 12 per page, `PagePagination`), handling loading (`src/app/stores/loading.tsx`), empty, empty-page, and error (`RetryErrorState` by error `code`) states.
  - Store Page (`/stores/[idOrSlug]`) in `src/app/stores/[idOrSlug]/page.tsx`, `loading.tsx`, `not-found.tsx`, and `src/features/stores/components/store-detail-view.tsx`: fetches `GET /api/v1/sellers/stores/{idOrSlug}`, `GET /api/v1/store-categories/stores/{idOrSlug}`, `GET /api/v1/store-collections/stores/{idOrSlug}`, and store products (`GET /api/v1/products?storeId=...` composed in `app/` to keep feature isolation F-17). Handles 404/`STORE_NOT_FOUND` (`notFound()`), error, empty products, and success states.
  - `src/mocks/stores.ts` and `src/mocks/catalog.ts` updated with store detail, categories, collections, and `storeId` filtering for local mock review.

- **Phase F2 — Page 1: Login (`/login`) built (working tree, awaiting owner review):**
  - `src/features/auth/api.ts`, `src/features/auth/schemas.ts`, and `src/mocks/auth.ts`: `POST /api/v1/auth/login` (`httpOnly` cookies only, rule F-34), `POST /api/v1/auth/logout`, `GET /api/v1/auth/me`, OAuth links (`/api/v1/auth/google`, `/api/v1/auth/telegram`), single form schema validation (F-28), safe `returnUrl` sanitization, and mock login (`buyer@psara.test` succeeds, `locked@psara.test` returns `423 ACCOUNT_LOCKED`, `inactive@psara.test` returns `403 ACCOUNT_INACTIVE`).
  - `src/app/login/page.tsx` and `src/features/auth/components/login-form.tsx` using `AuthLayout`, inline field errors, RFC 9457 error code banner (`FeedbackBanner`), `oauthError` banner, and English/Khmer translations (`en.json`, `km.json`).

- **Phase F2 — Page 2 & Page 3: Register (`/register`) & Verify Email (`/verify-email`) built (working tree, awaiting owner review):**
  - `registerBuyer` (`POST /api/v1/auth/register`), `verifyEmail` (`POST /api/v1/auth/verify-email`), `resendVerificationCode` (`POST /api/v1/auth/resend-code`), single form schemas (`validateRegisterForm`, `validateVerifyEmailForm`), and mock handlers (`buyer@psara.test` returns `409 EMAIL_IN_USE`; code `123456` verifies in mocks).
  - `src/app/register/page.tsx`, `src/features/auth/components/register-form.tsx`, `src/app/verify-email/page.tsx`, and `src/features/auth/components/verify-email-form.tsx` using `AuthLayout`, inline field errors, `FeedbackBanner` for API errors and resend confirmation, and English/Khmer translations.

- **Phase F2 — Forgot Password (`/forgot-password`) & Reset Password (`/reset-password`) built (working tree, awaiting owner review):**
  - `forgotPassword` (`POST /api/v1/auth/forgot-password`), `resetPassword` (`POST /api/v1/auth/reset-password`), single form schemas (`validateForgotPasswordForm`, `validateResetPasswordForm`), and mock reset (`token=expired` returns `400 INVALID_TOKEN`).
  - `src/app/forgot-password/page.tsx`, `src/features/auth/components/forgot-password-form.tsx`, `src/app/reset-password/page.tsx`, and `src/features/auth/components/reset-password-form.tsx` using `AuthLayout`, inline field errors, `FeedbackBanner`, and English/Khmer translations.

- **Phase F2 — Account Profile (`/account`) & Addresses (`/account/addresses`) built (working tree, awaiting owner review):**
  - `updateProfile` (`PATCH /api/v1/auth/me`), `changePassword` (`PATCH /api/v1/auth/change-password`), and address book CRUD (`GET/POST /api/v1/addresses`, `PATCH/DELETE /api/v1/addresses/{id}`, `POST /api/v1/addresses/{id}/default`) with contract-matched mocks in `src/mocks/auth.ts` and form schemas in `src/features/auth/schemas.ts`.
  - `src/app/account/page.tsx` + `src/features/auth/components/{profile-form,change-password-form}.tsx` using `AccountLayout`, redirecting unauthenticated users to `/login?returnUrl=/account`.
  - `src/app/account/addresses/page.tsx` + `src/features/auth/components/{address-book,address-form-card}.tsx` using `AccountLayout`, confirmation `Dialog` on delete, max 20 address guard, and English/Khmer translations.

- **Phase F2 — Wishlist (`/wishlist`) & Admin Users (`/admin/users`) built (working tree, awaiting owner review):**
  - `listWishlist`, `addToWishlist`, `removeFromWishlist`, `mergeWishlist` (`/api/v1/wishlist*`), plus `listAdminUsers` and `updateAdminUserStatus` (`/api/v1/admin/users*`) with contract-matched mocks in `src/mocks/auth.ts`.
  - `src/app/wishlist/page.tsx` + `wishlist-client.tsx` + `loading.tsx`: server-rendered authenticated wishlist with product enrichment, plus `localStorage` anonymous wishlist + automatic merge on login.
  - `src/app/admin/users/page.tsx` + `src/features/auth/components/admin-users-table.tsx` + `loading.tsx`: `AdminLayout`, search/role/status filters, `Table`, `PagePagination`, and suspend/reactivate confirmation `Dialog` with optional reason.

- **Phase F4 — Shopping Cart (`/cart`) & Add to Cart built (working tree, awaiting owner review):**
  - `src/features/cart/api.ts` and `src/mocks/cart.ts`: `getCart` (`GET /api/v1/cart`), `addCartItem` (`POST /api/v1/cart/items`), `updateCartItem` (`PATCH /api/v1/cart/items/{itemId}`), `removeCartItem` (`DELETE /api/v1/cart/items/{itemId}`), and `clearCart` (`DELETE /api/v1/cart/clear`).
  - `src/app/cart/page.tsx` + `src/features/cart/components/cart-view.tsx` + `loading.tsx`: server-priced totals (`subtotal`, `deliveryFee`, `total` via `<Price />`, zero client math F-22), quantity controls, item removal, clear-cart confirmation `Dialog`, empty state, and `401` redirect to `/login?returnUrl=/cart`.
  - `src/features/cart/components/add-to-cart-button.tsx` wired into `src/app/products/[idOrSlug]/page.tsx` via `ProductDetailView`'s `actions` slot (keeps feature isolation F-17).

- **Wave 1 Extras — Admin Login (`/admin/login`) & Seller Portal My Stores (`/seller`) built (working tree, awaiting owner review):**
  - `/admin/login` (`src/app/admin/login/page.tsx`) reuses `LoginForm` with `expectedRole="ADMIN"` (`admin@psara.test` in mock mode) and `/admin/users` redirects `401` to `/admin/login`.
  - `/seller` (`src/app/seller/page.tsx`, `loading.tsx`) uses `SellerLayout`, `listMyStores` (`GET /api/v1/sellers/my-stores`), and `listMyStoreCategories` (`GET /api/v1/store-categories/my-stores/{storeId}`) with contract-matched mocks in `src/mocks/stores.ts`.

## Not started

- **Wave 2 (Phases F5–F13):** Checkout & Orders (F5), ABA PayWay & Subscriptions (F6), Seller Setup & Products (F7), Reviews (F8), Payouts (F9), Promotions (F10), POS (F11), Support/Notifications/Admin (F12). Each starts after its backend phase (P5–P12) ships.

## Checked against the backend (read-only, 2026-12-16)

- `D:\Psara\Psara-Backend` gateway `application.yml` still has no catalog/store/cart routes (`ISS-019` open in `docs/agent/ISSUES.md`). Discovery pages will call `/api/v1/...` through `src/lib/api/client.ts` and fall back to contract-matched sample data in `src/mocks/` for UI review (rule F-21, Q-6).

## Not finished / notes

- All Phase F3 Discovery pages (`/`, `/products`, `/products/[idOrSlug]`, `/stores`, `/stores/[idOrSlug]`) are built and linked together. Product detail (`Sold by`) remains unlinked until `V1ProductDetailResponse` includes a store ID/slug.
- Live gateway still needs `ISS-019` routing before real data replaces the `src/mocks/` review data; `.env.local` has `NEXT_PUBLIC_USE_MOCKS=true` for local review only (`.env.example` defaults to `false`).

## Next step

All **Wave 1** phases (F0–F4: `/styleguide`, Discovery, Auth/Account/Wishlist/Admin Users, and Cart) are built! Owner reviews `/cart` and Add-to-Cart on `/products/[idOrSlug]` in English and Khmer, then let me know when you'd like to commit & push the Wave 1 pages. Wave 2 (**Phase F5: Checkout & Orders**) starts once backend **P5** is built.
