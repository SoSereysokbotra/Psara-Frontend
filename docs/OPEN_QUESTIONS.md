# Open questions

Only the owner answers these. When one is answered, write the answer and the date in the last column.

| # | Question | Needed before | Answer |
|---|---|---|---|
| Q-1 | Which colors does Psara use? | Any page | White and black, with gray if needed. The brand color comes later. (2026-12-16) |
| Q-8 | Which English and Khmer fonts does Psara use? | First page | Inter for English, Noto Sans Khmer for Khmer. (2026-12-16) |
| Q-2 | Is there a logo, or should one be designed? | Header | Use a clean "Psara" text wordmark in the header for now until a logo file is provided. (2026-12-16) |
| Q-3 | What makes Psara different from other marketplaces? | Homepage | Authentic Cambodian stores and crafts in one marketplace. (2026-12-16) |
| Q-4 | Which language does a first-time visitor see: Khmer or English? | First page | English (`en`) by default, with a switch to Khmer (`km`). (2026-12-16) |
| Q-5 | Which pages come first? | Planning | Discovery first (Homepage, Products, Stores), then Auth/Account, then Cart. (2026-12-16) |
| Q-6 | The gateway doesn't pass products, stores or cart to the new services yet (backend issue ISS-019). May the backend add this? | Pages with real products, stores or cart | Yes — backend should route `/api/v1` for catalog, store and cart through the gateway (`:8080`), enable `GATEWAY_AUTH_ROUTE_ENABLED=true`, and set `CORS_ALLOWED_ORIGINS=http://localhost:3000`. Until ready, frontend uses `/styleguide` and contract-matched mocks (`src/mocks/`). (Owner delegated, 2026-12-16) |
| Q-7 | The gateway's request limit may treat all visitors as one when Next.js loads pages on the server (see `BACKEND_API.md`). How should the backend handle this? | Going live | Next.js SSR forwards client IP headers (`X-Forwarded-For`) and caches public catalog/store reads (60 s); backend gateway should trust the SSR proxy header or provide a dedicated SSR rate-limit bucket/key. (Owner delegated, 2026-12-16) |
