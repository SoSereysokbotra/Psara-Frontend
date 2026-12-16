# Frontend Standards — Psara website

> **Who this is for:** every person and AI agent that writes frontend code for Psara.
> **When to read it:** before the first edit, every session.
> **Tools:** Next.js (App Router), React, TypeScript, Tailwind CSS.
> **Code location:** the `src/` folder of this project.

## The main rule

> **Define it once. Give it a clear name. Use that name everywhere.**

If we change the main color, a button shape or a page address, we must edit **one place only**. If a change needs edits in many files, the code breaks this rule.

Rules are numbered (F-1, F-2 …) so a review can say "this breaks F-3".

---

## 1. No hardcoded values

**F-1. A value with a meaning must not be written directly in a page or component.** It is defined in its one home and used from there.

| Value | Its one home | Wrong | Right |
|---|---|---|---|
| Colors | `src/styles/tokens.css` | `#E11D48`, `bg-red-500` | `bg-primary` |
| Font sizes, spacing, corners, shadows, layers | `src/styles/tokens.css` | `text-[13px]`, `mt-[7px]`, `z-[999]` | `text-sm`, `mt-2`, `z-modal` |
| Text people read | `src/messages/en.json`, `km.json` | `<Button>Add to cart</Button>` | `<Button>{t('cart.add')}</Button>` |
| Page addresses | `src/config/routes.ts` | `href="/products/123"` | `href={routes.product(id)}` |
| Psara name, logo, contact, social links | `src/config/site.ts` | `"Psara"` in a page | `site.name` |
| Server addresses and settings | `src/config/env.ts` | `http://localhost:8080` | `env.apiUrl` |
| Page size, upload size, time limits | `src/config/limits.ts` | `limit: 12` | `limit: limits.productsPerPage` |
| Order, payment and store statuses | types made from the backend contract | `status === 'PAYED'` | a typed status, so a spelling mistake fails the build |
| Status label and color | one map per status, e.g. `orderStatusView` | `if (status === 'PAID') 'green'` in a page | `<StatusBadge status={status} />` |
| Icons | `src/components/ui/icon.tsx` | SVG code pasted in a page | `<Icon name="cart" />` |

**F-2. Only `src/config/env.ts` reads `process.env`.** If a required setting is missing, the app stops at start with a clear message. It never uses a hidden default.

**F-3. Plain layout words are allowed.** `flex`, `grid`, `w-full`, `hidden`, `0` and `1` carry no design decision, so they don't need a name.

---

## 2. Colors and design

> **For now, Psara uses only white, black and gray** (owner's decision, 2026-12-16). The brand color comes later. Don't add another color, and don't suggest one unless the owner asks.
>
> - White: page background. Black: main text and main buttons. Gray: lines, quiet text and soft backgrounds, only where needed.
> - Success, warning and error messages also use black and gray for now, so they always need an icon and clear words.
> - Still use the purpose names below. Then adding the brand color later is one edit in `tokens.css`.

**F-4. Colors have two levels.**

1. **Palette:** the real color values. Only `tokens.css` uses them.
2. **Purpose names:** what a color is *for*. Components use only these.

```css
/* src/styles/tokens.css — white, black and gray only for now */
@theme {
  --color-*: initial;              /* turn off Tailwind's ready-made colors */
}

:root {
  --palette-white: #ffffff;        /* level 1: the only place for real values */
  --palette-black: #111111;

  --primary: var(--palette-black);           /* level 2: the purpose */
  --on-primary: var(--palette-white);
}

@theme inline {
  --color-primary: var(--primary);           /* makes bg-primary, text-primary */
  --color-on-primary: var(--on-primary);     /* makes text-on-primary */
}
```

**F-5. Use this set of purpose names.** Add a new one only when no existing name fits.

| Purpose | Names |
|---|---|
| Main action | `primary`, `primary-hover`, `on-primary` |
| Backgrounds | `background`, `surface`, `surface-muted` |
| Text | `foreground`, `foreground-muted` |
| Lines and focus | `border`, `focus` |
| Messages | `success`, `warning`, `danger`, `info`, each with its `on-…` text color |

**F-6. Name a color by purpose, not by appearance.** Use `primary`, never `black`. The name stays true when the brand color is added.

**F-7. No one-off values.** Do not use Tailwind square brackets (`w-[347px]`) or `style={{…}}` for design. The exception is a value known only while running, such as a progress bar's width.

**F-8. Dark mode changes purpose names only.** Components must not contain separate dark colors.

---

## 3. No duplicated components

> **Each component lives in one file only. Every page that needs it imports that same file. Never create the same component again in a different file, even with a different name.**

**F-9. Search before you build.** Look in `components/ui`, then `components/shared`, then the feature folder. Build a new component only if nothing fits.

**F-10. Add a variant, don't make a copy.**

```tsx
// Wrong: three files that are almost the same
<RedButton />  <BigButton />  <DeleteButton />

// Right: one component with options
<Button variant="danger" size="lg" />
```

**F-11. Basic elements exist only once.** Button, Input, Select, Checkbox, Dialog, Card, Badge, Table, Pagination, Price, Skeleton, EmptyState and ErrorState live in `components/ui`. Pages don't style a raw `<button>` or `<input>`.

**F-12. Know when to share.** When something other than a basic element is needed a second time, move it to a shared place and use it in both. Don't share code just because it looks similar: if two things change for different reasons, keep them separate.

**F-13. One component, one job.** If it passes about 200 lines, or needs many true/false options, split it.

**F-14. Keep logic out of the design.** Components in `components/ui` only show what they receive. They don't call the backend and don't know what an order or a store is.

**F-15. Show every basic component on one page.** The `/styleguide` page, available in development only, shows every `ui` component with all its variants. A new `ui` component is added there in the same change.

---

## 4. Folders

```text
src/
├── app/                 pages and layouts only; small files that put features together
├── components/
│   ├── ui/              basic elements: Button, Input, Dialog …
│   └── shared/          used by many features: Header, Footer, LanguageSwitch …
├── features/            one folder per business area
│   ├── products/        components, hooks and data calls for products
│   ├── cart/
│   └── stores/
├── lib/                 tools: API client, money and date formatting
│   └── api/generated/   types made from the backend contract; never edited by hand
├── config/              env, routes, site, limits
├── messages/            en.json, km.json
└── styles/              tokens.css
```

**F-16. Imports go one way:** `app` → `features` → `components` → `lib` and `config`. A basic component never imports a feature.

**F-17. A feature doesn't reach inside another feature.** If two features need the same thing, move it to `components/shared` or `lib`.

**F-18. One naming style.** Files: `product-card.tsx`. Components: `ProductCard`. Hooks: `useCart`. Names say what the thing is: no `Card2`, `NewButton` or `temp`.

---

## 5. Working with the backend

**F-19. Types come from the contract.** Generate them from `contracts/openapi/*.yaml`, which are copies of the backend's contract files (see `contracts/README.md`). Never type an API response by hand.

**F-20. One API client.** Every call goes through `lib/api`, to the gateway, using the `/api/v1` addresses. No `fetch()` in a component.

**F-21. Don't invent backend data.** A screen uses only endpoints that exist in the contract. If one is missing, record it in `docs/OPEN_QUESTIONS.md`. Sample data is allowed during design, but only in one clearly named `mocks` folder, and never in the live website.

**F-22. The backend decides money.** The website never calculates a total, discount or delivery fee. It shows the numbers the backend sends, using `<Price />` only.

**F-23. One way to show dates.** Use the date tool in `lib`, which shows Cambodia time (`Asia/Phnom_Penh`).

**F-24. Every screen that loads data handles four cases:** loading, empty, error and success.

**F-25. Show errors by `code`.** Match the backend's error `code` to a translated message. Never show a raw server message to a customer.

**F-26. Load on the server by default.** Use `'use client'` only for parts that need clicks, typing or browser features, and keep those parts small.

---

## 6. TypeScript and forms

**F-27. Strict TypeScript.** No `any`, no `@ts-ignore`, and no unexplained `as` to silence an error.

**F-28. One set of rules per form.** Each form has one schema, which gives both its checks and its types. The backend still checks everything again.

**F-29. No dead code.** No commented-out code, unused files or forgotten `console.log`.

---

## 7. For every user

**F-30. Khmer and English together.** A new text is added to both files in the same change. Layouts must allow for longer text and for Khmer letters, which need more line height.

**F-31. Phone first.** Design for 375 px, then 768 px, then 1280 px.

**F-32. Everyone can use it.** Everything works with a keyboard, inputs have labels, images have descriptions, and text contrast meets WCAG AA. Color is never the only sign of a status.

**F-33. Keep it fast.** Use `next/image` for pictures. Ask before adding a new package; don't add one for something a few lines can do.

---

## 8. Security

**F-34. No login tokens in browser storage.** Login uses the backend's `httpOnly` cookies. Never put a token in `localStorage` or `sessionStorage`.

**F-35. No secrets in the website.** Everything starting with `NEXT_PUBLIC_` can be read by anyone.

**F-36. Hiding a button is not security.** The backend must refuse the action too.

**F-37. Don't insert raw HTML from users.** `dangerouslySetInnerHTML` is not allowed with user content.

---

## 9. Psara is original

**F-38. Build Psara's own design.** Don't copy code, page layouts, texts or images from the earlier KhmerCraft website or any other website. Learning from common patterns, such as a cart icon in the header, is fine.

---

## 10. Consistent, clean design, and no guessing

> **All pages must look and work like one website. When the design is not decided, AI asks the owner. It does not guess.**

**F-39. The same thing looks and works the same everywhere.**

| Situation | On every page |
|---|---|
| Main action | One `primary` button in each section; other buttons use a quieter variant |
| Delete or cancel something important | `danger` button, then a Dialog that asks to confirm |
| Wrong form input | Message under the field, using the same Input component |
| Loading, empty, error | `Skeleton`, `EmptyState`, `ErrorState` |
| Success message | The same message component, in the same place on the screen |
| Price, date, status | `<Price />`, the date tool, `<StatusBadge />` |

**F-40. Every page uses a shared page layout.** There is one layout for each area: shop, account, login, seller and admin. The layout sets the header, page width, title position and spacing. A page doesn't set its own.

**F-41. Use the same word for the same thing.** If one page says "Cart", no page says "Basket" or "Bag". This applies in Khmer and in English.

**F-42. AI must not guess the design.** Before building, look for the answer in this order: this document, the `/styleguide` page, then existing pages.

- If the answer is there, follow it exactly. Don't "improve" it.
- If it is not there, **stop and ask the owner**, with two or three choices and a recommendation. Don't invent a color, layout, text, animation or feature.

**F-43. A new design is approved first.** After the owner says yes, add it to `tokens.css`, `components/ui` or the shared layouts, show it on `/styleguide`, and only then use it in a page.

**F-44. Compare before finishing.** Look at the new page next to an existing page of the same area, at all three screen sizes. If they don't look like the same website, fix the new page. The change report names the page used for the comparison.

### Clean and professional

> **Psara looks calm, clear and trustworthy. Every item on a page has a reason to be there. If it doesn't help the user, remove it.**

**F-45. One page, one main goal.** The user understands what to do within a few seconds. The most important thing is the easiest to see, for example the photo, price and "Add to cart" on a product page.

**F-46. Keep the design limited.**

| Part | Limit |
|---|---|
| Colors | Mostly neutral backgrounds and text. The `primary` color (black for now) is for main actions and selected items. Only white, black and gray until the owner chooses a brand color. |
| Fonts | Inter for English and Noto Sans Khmer for Khmer. No other font. |
| Text sizes | At most four on one page |
| Corners, shadows, borders | Only the few steps in `tokens.css`. Don't put a border, a shadow and a background color on the same item. |
| Icons | One icon set, one line style. No emoji as icons. |

**F-47. Give content space.** Use the spacing steps from `tokens.css`. Related items are close together, and separate groups are further apart. Don't fill empty space just because it is empty.

**F-48. Line things up.** Items follow the page grid. Cards in one row have the same height, and their photos have the same shape. Numbers in tables line up on the right.

**F-49. Keep text short and real.** Use clear titles and button names that say what happens, such as "Place order", not "Submit". No "Lorem ipsum", no invented reviews, sales numbers or discounts.

**F-50. No messy effects.** No flashing items, sliding banners that move by themselves, pop-ups when a page opens, or decorative gradients. Movement is short, has a purpose, and respects the user's "reduce motion" setting.

**F-51. Nothing looks broken or unfinished.** No stretched photos, cut-off text, overlapping items, sideways scrolling, page jumps while loading, dead links or "coming soon" buttons. A missing photo shows the standard placeholder. Check long Khmer names, empty lists and large prices too.

---

## 11. How the rules are checked

People forget rules, so the computer checks what it can. These checks are set up **before the first real page** and run on every change.

| Check | Rules |
|---|---|
| TypeScript strict build | F-1 (statuses), F-19, F-27 |
| Tailwind's ready-made colors turned off | F-1, F-4 |
| Lint: no color codes, square-bracket values or text written in components | F-1, F-7, F-30 |
| Lint: import direction, no `fetch` or `process.env` outside their home | F-2, F-16, F-17, F-20 |
| Test: `en.json` and `km.json` have the same keys | F-30 |
| Duplicate-code and unused-code scan | F-9, F-10, F-29 |
| Screenshot tests of `/styleguide` and the main pages, to show unplanned design changes | F-39, F-40, F-44, F-51 |
| Component tests, accessibility tests, and browser tests at the three sizes | F-24, F-31, F-32 |

A computer cannot check F-41 to F-43 and F-45 to F-50 well, so the reviewer checks them.

Don't turn a check off to make a change pass. Fix the code, or ask the owner.

## 12. Questions before finishing a change

- [ ] Did I search for an existing component first?
- [ ] Does the page look and work like the other pages?
- [ ] Is the page clean: one main goal, enough space, everything lined up, nothing extra?
- [ ] Did I guess any design? If yes, ask the owner before finishing.
- [ ] Are all colors, texts, addresses and limits used by name?
- [ ] If the owner changes this value tomorrow, is it one edit?
- [ ] Is the text in both Khmer and English?
- [ ] Do loading, empty, error and success all look right?
- [ ] Does it work on a phone and with a keyboard?
- [ ] Do all checks pass?
