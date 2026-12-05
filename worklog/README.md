# Worklog

## Purpose

A work journal for this repo. It records work done here — by humans or agents — that git history alone cannot fully tell: the reasons behind decisions, verification results, and things that were proposed but rejected.

## Naming

- One file per work instance (one completed task = one file), named `YYYY-MM-DD-HHMM.md` (e.g. `2026-12-05-1202.md`).
- The time is when the task completed (the moment the entry is written after review).
- If two work instances complete in the same minute, the first file has no suffix; later ones append the occurrence number: `-2`, `-3`, … (e.g. `2026-12-05-1202-2.md`).
- If the exact time is unknown, use the best available anchor and disclose the approximation in the entry.

## Format

- Each file starts with a heading `# <task name>` followed by bullets covering:
  - What was done
  - Verification results
  - Related commit hashes
  - Who executed it and who reviewed it, with the model (e.g. "executed by GLM-5.3-Flash subagent, reviewed and committed by GLM-5.3 orchestrator")

## Rules

- Keep entries short, factual, and specific. Do not guess or speculate.
- Write entries in English.

## Current Backlog

- Component name `ProjectCaed` misspelled in `src/app/project/ProjectCard.tsx`
- `README.md` is still the create-next-app template (mentions npm/yarn although bun is used)
- Tailwind 3 → 4 migration (deferred by the staged-upgrade plan)
- TypeScript 5 → 7 upgrade (deferred by the staged-upgrade plan)

## Ownership

The orchestrator/supervisor of each session appends entries after the work is completed and passes review.
