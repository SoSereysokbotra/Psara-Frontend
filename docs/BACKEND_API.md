# What the backend can do today

> **Checked:** 2026-12-16, backend commit `ce25643`. The exact fields are in `contracts/openapi/`. If this page and the contract differ, the contract is right. To check the backend itself, use only `D:\Psara\Psara-Backend` (read only; see `AGENTS.md`).

## Ready to use

These are built and tested in the backend. Use the `/api/v1` addresses.

| Area | What works | Main addresses | Service port |
|---|---|---|---|
| Account | Register buyer or seller, verify email, login, logout, forgot and reset password, Google and Telegram login, own profile | `/api/v1/auth/…` | 8082 |
| Addresses | List, add, edit, delete, set default | `/api/v1/addresses` | 8082 |
| Wishlist | List, add, remove, merge after login | `/api/v1/wishlist` | 8082 |
| Admin: users | List users, change a user's status | `/api/v1/admin/users` | 8082 |
| Products | List with search, filters and sorting; product detail; image; categories | `/api/v1/products`, `/api/v1/categories` | 8084 |
| Stores | Store list, store page, store categories and collections; sellers can **view** their own stores | `/api/v1/sellers/stores`, `/api/v1/sellers/my-stores`, `/api/v1/store-categories/…`, `/api/v1/store-collections/…` | 8085 |
| Cart | View, add, change quantity, remove, clear | `/api/v1/cart` | 8086 |

## Not built yet

Checkout and orders, payment, creating or editing stores and products, photo upload, reviews, payouts, promotions, in-store sales (POS), support, notifications in the website, and reports.

Don't build working pages for these yet. [`USER_FLOWS.md`](USER_FLOWS.md) section 9 shows the planned order.

## Problem: the gateway is not ready

The gateway (port 8080) is the backend's front door, and the website must use only the gateway. Today:

- **Products, stores and cart** don't reach the new services through it.
- **Account, addresses, wishlist and admin users** reach the new service only when `GATEWAY_AUTH_ROUTE_ENABLED=true`. It is off by default.

The backend must fix this first (Q-6). Don't work around it by calling the service ports from website code.

## Rules of the API

**Login**
- The backend sets two `httpOnly` cookies: `khmercraft_access` (15 minutes) and `khmercraft_refresh` (7 days). Don't rename them.
- Login also returns the token in its answer, for older clients. The website ignores it and never stores it.
- When the 15 minutes are over, call `POST /api/v1/auth/refresh` once, then repeat the request. If that fails, the user logs in again. Don't send several refresh calls at the same time: using an old refresh token again ends the whole login.
- Requests that change data and use the login cookie need an allowed website address (`Origin`). The gateway allows only `http://localhost:4200` by default, so for Next.js the backend needs `CORS_ALLOWED_ORIGINS=http://localhost:3000`.

**Money**
- Prices in `/api/v1` look like `{ "amount": "12.50", "currency": "USD" }`. The amount is text, so don't do calculations with it.
- If the backend can't get product data, prices and totals in the cart can be `null`. Show "price not available", never `0`.

**Lists**
- Pages start at 1. The product list gives 12 items by default, and 60 at most.
- Product and store lists in `/api/v1` return `items`, `page`, `limit`, `total` and `hasNext`.

**Errors**
- `/api/v1` errors contain `status`, `code`, `title` and `detail`. Use `code` to choose the translated message (F-25).
- `401`: login needed. `403`: wrong role. `404`: not found, **or** it belongs to someone else. `429`: too many requests; wait for the time in `Retry-After`.

**Request limit**
- The gateway allows 300 requests in 15 minutes for each client address by default. When Next.js loads data on the server, all visitors may look like one address and share that limit (Q-7).
