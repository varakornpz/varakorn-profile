# AGENTS.md

## Project Overview

Personal portfolio website of varakornpz built with Next.js 14 (App Router).
Deploy target is Vercel (see "Deploy on Vercel" in README.md).

## Stack

- Next.js 14.1.3 (App Router, `src/app/`), React 18, TypeScript 5
- Tailwind CSS 3, react-icons 5
- ESLint 8 with `eslint-config-next` (see `.eslintrc.json`)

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
- Components are PascalCase (`Navbar.tsx`, `CustomLink.tsx`); keep default exports at the end of the file.
- Follow the Rules of Hooks strictly: call hooks (e.g. `usePathname`) only at the top level of React components.
- Style with Tailwind utility classes in `className`; avoid inline CSS.

## Structure

- `src/app/` — routes and page-level components (`/`, `/project`; `/about` exists but is not linked in the navbar).
- `src/app/components/` — shared components (`Navbar`, `CustomLink`).
- `public/` — static assets (images, SVG icons).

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
