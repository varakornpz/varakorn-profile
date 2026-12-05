# AGENTS.md

## Project Overview

Personal portfolio website of varakornpz — a single-page portfolio built with Next.js 16 (App Router).
Deploy target is Vercel (see "Deploy on Vercel" in README.md).

## Stack

- Next.js 16.5.0 (App Router, `src/app/`, Turbopack by default), React 19.3.1, TypeScript 5.9.3
- Tailwind CSS 3.4.19, react-icons 5.7.0
- ESLint 10 with `eslint-config-next` (flat config `eslint.config.mjs`)

## Package Manager

- Bun is the only package manager; `bun.lock` is the single lockfile.
- Never run `npm install` / `yarn` / `pnpm install`, and never create `package-lock.json`, `yarn.lock`, or `pnpm-lock.yaml`.

## Commands

- `bun run dev` — dev server on http://localhost:3000
- `bun run build` — production build
- `bun run start` — run the production build
- `bun run lint` — ESLint
- `bun x tsc --noEmit` — typecheck

## Quality Gate

Before finishing any task, both must pass:

- `bun run lint`: zero errors and zero warnings.
- `bun x tsc --noEmit`: no type errors.

There is no test suite; lint + typecheck are the verification.

## Worklog

- After each task passes review, the orchestrator records it as one work instance per file: `worklog/YYYY-MM-DD-HHMM.md` (time = when the task completed; on a same-minute collision append the occurrence number, e.g. `...-1215-2.md`), following the format in `worklog/README.md`.

## Code Conventions

- Pages in `src/app/` must have a default export (`export default function ...`).
- Components are PascalCase (`ContactList.tsx`); keep default exports at the end of the file.
- Follow the Rules of Hooks strictly: call hooks (e.g. `useState`, `useEffect`) only at the top level of React components.
- Style with Tailwind utility classes in `className`; the bento theme's shared classes (`card`, `tag`, `muted`, `slabel`, `vlink`) live in the inline `<style>` block at the top of `page.tsx` — reuse them instead of re-specifying colors.

## Design Language

Refined over 11 review rounds; keep these decisions when touching the UI.

- Tokens: background `#0A0A0A` · cards `#18181B` with border `#27272A` · foreground `#FAFAFA` · muted `#A1A1AA` · accent emerald `#34D399` · hover emerald `#6EE7B7` · radius 24px · font Inter (`next/font` in `layout.tsx`, exposed as `--font-inter` and used via `var(--font-inter)`).
- Home background: a faint grid aligned to the content column edges, fading out below the hero, over a soft neutral top light and fine grain (CSS only, static, no color tint); it lives on `.rbento` and `.rbento::before` in `page.tsx`.
- Quiet chrome: one bright element per page; everything else stays muted.
- Hover scale only on interactive cards (`a.card`, `scale(1.02)`) — never on static cards or chips.
- Stack chips carry a status dot: `now` = emerald `#34D399`, `past` = `#52525B`; sort `now` first with a stable sort at render, and keep the legend above the grid.
- External links use the `IoMdOpen` icon at `1em` with `aria-hidden`.
- Social links are GitHub, LinkedIn and Email (copy button) only.

## Structure

- `src/app/` — routes and page-level components. The site is one page: `page.tsx` holds hero → `01 · About` → `02 · Stack` → `03 · Projects` → footer.
- `src/app/ContactList.tsx` — the only client island (`'use client'`): copy-email button with clipboard write and status reset.
- `src/app/about/page.tsx`, `src/app/project/page.tsx` — `redirect("/")`; old URLs keep working, content lives on the home page.
- `src/app/layout.tsx` — root layout, metadata, Inter via `next/font`; `src/app/not-found.tsx` — themed 404.
- There is no `src/app/components/`.
- `public/` — static assets (project images, SVG icons).

## Git

- Default branch is `main` (there is no `master`).
- Commit messages: short, lowercase, imperative (e.g. "add techstack section to projectcard").

## Subagents

- On the OpenCode Go provider (`opencode-go`), always dispatch subagent work to `opencode-go/deepseek-v4.1-flash` (DeepSeek V4.1 Flash 1017), unless explicitly instructed otherwise.

## Do Not Touch

- Generated files: `.next/`, `node_modules/`, `next-env.d.ts`, `tsconfig.tsbuildinfo`.
- Do not edit `bun.lock` unless the task directly changes dependencies.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
