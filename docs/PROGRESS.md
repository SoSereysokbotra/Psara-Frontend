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
- **Phase F1 implemented (uncommitted in the working tree; owner visual review done, commit awaiting owner's go-ahead):**
  - Core UI primitives in `src/components/ui/` (`Button`, `Input`, `Select`, `Checkbox`, `Dialog`, `Card`, `Badge`, `StatusBadge`, `FeedbackBanner`, `Table`, `Pagination`, `Price`, `Skeleton`, `EmptyState`, `ErrorState`, `ImagePlaceholder`, `Icon`)
  - Shared components in `src/components/shared/` (`SiteHeader`, `SiteFooter`, `LanguageSwitch`)
  - Shared area layouts in `src/components/layouts/` (`ShopLayout`, `AccountLayout`, `AuthLayout`, `SellerLayout`, `AdminLayout`)
  - Dev-only `/styleguide` page (`src/app/styleguide/page.tsx`)
  - **Visual review 2026-12-16** (headless Chrome, `/styleguide` at 375 / 768 / 1280 px, English and Khmer): no horizontal overflow, header/menu/select/long Khmer text all render correctly. One bug found and fixed: `<Price />` in Khmer caused a React hydration mismatch because Node and Chrome format `km-KH` currency differently (`$18.50` vs `18.50$`); `src/lib/money.ts` now formats money with a fixed `en-US` pattern so server and browser output match in both languages.

## Not started

- Phase F3 (next after F1 approval per Q-5): Discovery pages — Homepage (`/`), Product Listing (`/products`), Product Detail (`/products/[idOrSlug]`), Store Directory (`/stores`), Store Page (`/stores/[idOrSlug]`)
- Phase F2: Auth & Account pages
- Phase F4: Cart

## Checked against the backend (read-only, 2026-12-16)

- `D:\Psara\Psara-Backend` gateway `application.yml` still has no catalog/store/cart routes (`ISS-019` open in `docs/agent/ISSUES.md`). Discovery pages will call `/api/v1/...` through `src/lib/api/client.ts` and fall back to contract-matched sample data in `src/mocks/` for UI review (rule F-21, Q-6).

## Next step

Owner confirms: (1) commit Phase F1, and (2) start **Phase F3 — Page 1: Homepage (`/`)**. Then build the remaining discovery pages one at a time, waiting for owner approval after each page.
