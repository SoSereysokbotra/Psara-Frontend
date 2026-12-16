# Progress

**Last updated:** 2026-12-16

## Done

- Framework chosen: Next.js (16.5.1 App Router), React (19.3.1), TypeScript (5.9.3 strict), Tailwind CSS (v4)
- Colors for now: white, black and gray only (`src/styles/tokens.css`, Tailwind default palette disabled)
- Fonts: Inter for English, Noto Sans Khmer for Khmer (`src/app/layout.tsx`)
- Rules written: `FRONTEND_STANDARDS.md`
- Backend information collected: `docs/BACKEND_API.md`, `docs/USER_FLOWS.md`, `contracts/`
- Open questions answered: Q-1, Q-4 (`en` default), Q-5 (Discovery first after `/styleguide`), Q-6 & Q-7 (delegated decisions recorded), Q-8
- **Phase F0 complete:**
  - Initialized Git (no commits made) and Next.js + Tailwind v4 + ESLint + `openapi-typescript`
  - Created `src/styles/tokens.css`, `src/config/{env,site,routes,limits}.ts`, `src/messages/{en,km}.json`
  - Created `src/lib/{i18n,money,date}.ts`, `src/lib/api/client.ts`, `src/instrumentation.ts`, and generated OpenAPI types in `src/lib/api/generated/`
  - Set up automated checks (`pnpm typecheck`, `pnpm lint`, `pnpm test:i18n`, `pnpm check:standards`, `pnpm build`)

## Not started

- Phase F1: `src/components/ui/`, `src/components/shared/`, shared area layouts, `/styleguide`, and browser/accessibility screenshot tests
- Phase F3 (next after F1 per Q-5): Discovery pages (Homepage, Products, Stores)
- Phase F2: Auth & Account pages
- Phase F4: Cart

## Next step

Start **Phase F1**: build the basic UI components (`Button`, `Input`, `Select`, `Checkbox`, `Dialog`, `Card`, `Badge`, `StatusBadge`, `Table`, `Pagination`, `Price`, `Skeleton`, `EmptyState`, `ErrorState`, `Icon`), shared layouts, and the dev-only `/styleguide` page (pending owner answers for Q-2 logo and package approval for `lucide-react` and `@playwright/test` + `@axe-core/playwright` per rule F-33).
