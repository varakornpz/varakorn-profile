# Worklog

## Purpose

A work journal for this repo. It records work done here — by humans or agents — that git history alone cannot fully tell: the reasons behind decisions, verification results, and things that were proposed but rejected.

## Format

- One file per day, named `YYYY-MM-DD.md` (e.g. `2026-12-05.md`).
- Within a file, each task uses a heading `### <task name>` followed by bullets covering:
  - What was done
  - Verification results
  - Related commit hashes
  - Who executed it and who reviewed it, with the model (e.g. "executed by GLM-5.3-Flash subagent, reviewed and committed by GLM-5.3 orchestrator")

## Rules

- Keep entries short, factual, and specific. Do not guess or speculate.
- Write entries in English.

## Ownership

The orchestrator/supervisor of each session appends entries after the work is completed and passes review.
