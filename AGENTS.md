# AGENTS.md — Psara website

> Mandatory for every AI agent and person working in this project.

**Psara** is an online marketplace for Cambodian stores. Buyers shop, sellers run their stores, and admins manage the platform. This project is the **website only**. The backend is a separate Java project.

## Read first, in this order

1. This file
2. [`FRONTEND_STANDARDS.md`](FRONTEND_STANDARDS.md): the rules F-1 to F-51. All are mandatory.
3. [`docs/PROGRESS.md`](docs/PROGRESS.md): what is done, and what is next
4. [`docs/OPEN_QUESTIONS.md`](docs/OPEN_QUESTIONS.md): what the owner has not decided yet
5. [`docs/BACKEND_API.md`](docs/BACKEND_API.md): before any work that uses data
6. [`docs/USER_FLOWS.md`](docs/USER_FLOWS.md): the part for the page you are building

## Decided

- Next.js (App Router), React, TypeScript, Tailwind CSS
- Khmer and English; phone first
- Psara's design is new and original. Don't copy the old KhmerCraft website or any other website.

## Checking the backend

**The backend is in one folder only: `D:\Psara\Psara-Backend`.** When you need to check anything about the backend, look there and nowhere else.

| You want to know | Look in `D:\Psara\Psara-Backend` at |
|---|---|
| Addresses and data fields | `contracts/openapi/` |
| Example answers | `contracts/fixtures/` |
| What is finished, and what is next | `docs/agent/HANDOFF.md`, `docs/agent/PROGRESS.md` |
| How errors, lists and money work | `docs/architecture/API_CONTRACT_STRATEGY.md` |
| Login and security | `docs/architecture/SECURITY_ARCHITECTURE.md` |
| Business rules | `spring-boot-microservices-migration.md`, sections 19 and 20 |

- **Read only.** Never change, run or delete anything there.
- **Never open `.env` files** there. They contain passwords.
- **Don't use any other folder**, such as `D:\Java + Microservice` or `D:\khmer-craft-share`.
- **If the folder is missing, stop and tell the owner.** Don't search for it, and don't guess what the backend does.
- If the backend differs from this project's documents, the backend is right. Tell the owner, then update the documents here.

## Never

- **Don't write code, install packages or create setup files until the owner clearly asks for code.** For now, this project is documents only.
- **Don't guess.** If the design, text or behavior is not written down, ask the owner, with two or three choices and a recommendation.
- Don't hardcode colors, texts, addresses or settings.
- Don't create a component that already exists.
- Don't invent an endpoint, a field or a feature.
- Don't edit the backend project or the files in `contracts/openapi/`. Only refresh the copies.
- Don't write passwords, keys or tokens in the code or in documents.
- Don't commit, push or publish unless the owner asks.
- Don't start the next page until the owner has seen the current one.

## Working with the owner

Use short, simple English and explain technical words. Show the result in the browser or as a picture when possible.

## Before you stop

1. Run the checks that exist, and report the real result.
2. Go through the questions at the end of `FRONTEND_STANDARDS.md`.
3. Update `docs/PROGRESS.md`: what you did, what is not finished, and the next step.
4. Add new questions to `docs/OPEN_QUESTIONS.md`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
