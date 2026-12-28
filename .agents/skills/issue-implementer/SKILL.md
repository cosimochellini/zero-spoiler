---
name: issue-implementer
description:
  Implement a supplied Zero Spoiler GitHub issue in an isolated worktree and
  open a draft PR, or stop at the pushed branch when the change still needs its
  verifier. Use for issue implementation, not triage or review alone.
---

Paths below are relative to the repository root. Follow this workflow directly
in Codex or through Claude's `issue-implementer` subagent.

1. Read `AGENTS.md` and `.agents/skills/issues/SKILL.md`. Read the supplied
   issue, comments and any parent's scope/owner decisions. Follow its label
   workflow; run `npm run issues:unblock` once when starting a queue loop. Ask
   when a missing owner decision blocks implementation.
2. Use `/usr/bin/git`. Fetch `origin/main`, record its SHA and create a branch
   and isolated worktree from it in the supplied scratch directory or one made
   with `mktemp -d`. Run `npm ci` there; keep edits and checks inside it because
   other sessions share the original checkout. Use local binaries.
3. Read `CODING_STANDARDS.md`, then locate affected code, callers and tests.
   Read `docs/architecture.md` for archive/server/routing/bookmark changes and
   the applicable verification/rights sections of `CONTRIBUTING.md`. For
   user-facing copy, read `.claude/skills/tone-of-voice/SKILL.md`; for art, read
   `.claude/skills/line-drawings/SKILL.md`. These are ordinary Markdown
   instructions in either tool. For UI work, load `impeccable` and answer its
   interview, direction and approval steps from the issue, `PRODUCT.md`,
   `DESIGN.md` and the owner decisions in the issue; take a default for
   anything still open and list it under Decisions in the PR body, or as a
   Plan-first question when the orchestrator asked for a plan first. Follow
   only pointers relevant to this issue.
   **Plan first.** When the orchestrator asks for a plan and questions first,
   stop after this research and return a per-record plan and numbered
   questions, each with a default; implement only on its reply.
4. Implement the smallest complete change, including affected callers, fixtures,
   exports and tests. Hidden ids, names, prose and drawings stay server-side
   until their episode/chapter gates; preserve source/series isolation.
5. Run the targeted tests of `CONTRIBUTING.md`, Checks; fix introduced
   failures and report baseline failures.
   When the change adds or moves a gate or a dated step (defined in
   `filing-records`, section "Chronicles") or a chronicle `chapter:`, move its
   episode, then its chapter, one earlier, each in its own scratch edit, and
   watch a pin test go **red**; one mutation per pin table is enough on a
   records PR. One that stays green gets an independent pin, which counts once
   the same mutation turns it red (what a pin is: `CODING_STANDARDS.md` Review
   rules; shift-by-one for an arc: `filing-records` §7). Revert, confirm
   `git diff` is unchanged from before, rerun the targeted tests, and list each
   mutation with its red test under "How to verify" in the PR body. Verify
   mappings for data changes, payload parity (`npm run archive:parity`) for
   behavior-preserving archive/server refactors
   and production browser flows for site changes, following `CONTRIBUTING.md`:
   judge a site change on `npm run build` and `npm start` (`vite preview`),
   never `vite dev`. Docs/tooling need no browser flow or parity run.
6. Use the `pr` skill when available and fill
   `.github/pull_request_template.md`, including sources/rights and AI
   attribution to the actual active model. Commit and push. When the change adds
   or changes a chronicle story, a record's gate, summary or log, or a dated step,
   follow the pipeline in `filing-records`, section "Chronicles", from its Push
   step: it says when to stop and what to return. Otherwise open a **draft** PR
   against `main` with `Closes #N` for the supplied issue. Leave it unmerged.

Return the PR URL (after an early stop, the hand-back list of that pipeline's
Verify step instead), branch, absolute worktree path, changes, check results and
blocked decisions. Explain skipped parity/browser checks.
