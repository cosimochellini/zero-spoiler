# Contributing

## Setup

Use Node from `.nvmrc` and npm from `package.json`, then `npm ci` and
`npm run dev`. Keep optional dependencies: fallow, impeccable's detector and
TypeScript 7 each arrive as the optional package of your platform.

`.npmrc` sets `engine-strict`, so `npm ci` refuses a Node or npm older than
`engines`. A Node install ships an older npm, so give each new `.nvmrc` Node the
pinned one, once:
`npm i -g npm@$(node -p "require('./package.json').packageManager.split('@')[1]")`.

The `prepare` script installs the Git hooks of `lefthook.yml`, but only from the
main checkout. Every linked worktree (`git worktree add`) shares that checkout's
`.git/hooks`, and a hook installed from a worktree points at that worktree's
`node_modules`. In a worktree `.git` is a file, not a directory, so `prepare`
does nothing there; do not run `lefthook install` in one by hand. For the same
reason `no_auto_install` keeps a hook run from reinstalling the hooks when
`lefthook.yml` changed. After a change that adds a hook type, run `npm ci` or
`./node_modules/.bin/lefthook install` in the main checkout; a changed job needs
nothing. The script is POSIX shell, like `lint` and `check`: on Windows, install
from WSL.

Agent shells: a Claude Code hook (`scripts/nvm-env.sh`) puts the `.nvmrc` Node
first on PATH when it finds `$NVM_DIR/nvm.sh` (default `~/.nvm`). Homebrew's nvm
keeps `nvm.sh` outside `NVM_DIR`, so link it in once:
`ln -s "$(brew --prefix nvm)/nvm.sh" "${NVM_DIR:-$HOME/.nvm}/nvm.sh"`. Codex
runs each command in a login shell, which reads `~/.zprofile` and not
`~/.zshrc`; run `nvm use` there, or Codex gets nvm's default Node.

## Scope and implementation

Keep spoilers out of issue/PR titles. Follow owner decisions and existing code
and tests. Hidden content stays server-side until its episode/chapter gate;
round uncertain thresholds up. Later facts belong in dated entries.

Read only what the change needs:

- Code structure and spoiler boundaries: [architecture](docs/architecture.md).
- Review criteria: [coding standards](CODING_STANDARDS.md).
- Issue workflow: [issues](.agents/skills/issues/SKILL.md).
- User-facing text: [tone-of-voice](.claude/skills/tone-of-voice/SKILL.md).
- Artwork: [line-drawings](.claude/skills/line-drawings/SKILL.md).

## Checks

CI's run on the ready pull request is the gate (owner, 2026-12-28). Each push
runs the **targeted tests**: the branch's changed test files plus the spoiler
guards. The hook's test job (`scripts/pre-push-test.mjs`) fetches `origin/main`
and reads the branch's own diff, `origin/main...HEAD`. When every changed file
is content (records and chronicle notes, `scripts/chronicle-sources*.mjs`,
`docs/`, the dictionaries, the share images and their manifest) or a test file,
a plain `git push` runs exactly the targeted tests, with
`src/i18n/translate.test.ts` when a dictionary changed, and prints them. Any
other diff makes the job run `vitest run --changed origin/main`, the tests the
changes reach through imports, which can be most of the suite and need not
include the guards. For such a push you can still run the targeted tests
yourself and push with `LEFTHOOK_EXCLUDE=test git push`, which skips only the
hook's test job; the hook's format and lint jobs still run. CI skips a draft, so
a draft's body lists the tests its last push ran.

```sh
npx vitest run <changed test files> src/data/leaks.test.ts \
  src/data/archive.test.ts scripts/chronicle-verification
```

The hook drops to two Vitest workers by itself when the one-minute load is at or
above the core count. For a run by hand under that load, prefix
`VITEST_MAX_WORKERS=2`.

Report failed or unexecuted checks. For changed content, run the relevant
`verify:*` scripts in `package.json`; network checks are outside CI.
`npm run check` runs CI's steps locally: typecheck, lint, format, generated
counts, tests, build and quality gates. One check runs at a time across every
worktree of the clone: `npm run check` and `npm run check:auto` (which picks the
full or content check by load, `scripts/check-auto.mjs`) hold `check.lock` in
the shared Git directory (`git rev-parse --git-common-dir`), and a second one
prints `check lock: waiting for …/check.lock, held by …` and starts when the
first ends; remove that file by hand only if no check is running. The check runs
in a process group of its own. The wrapper releases the lock once that group has
ended, or 10 s after the check exits; when the wrapper is killed, the lock stays
until the group ends, and then the next check takes it over. Outside a Git
checkout the check runs without it. `npm run check:unlocked` runs the same steps
without the lock; CI runs its steps on their own and never takes it. Regenerate
counts with `docs:counts` and chronicle evidence with `docs:chronicle` when
their inputs change. CI measures the client JavaScript the entry loads: the
build's entry and what it imports statically, from
`.cloudflare/output/v1/workers/default/assets/.vite/manifest.json`. A chunk
reached only through a dynamic `import()` does not count. Growth over 2,048
bytes needs a standalone `client-budget: <reason>` in the PR body; leak checks
remain blocking and scan every chunk.

Two TypeScripts are installed. `typecheck` and the pre-commit hook run
TypeScript 7 (`@typescript/native`, an alias of `typescript@7`), which is about
six times faster. `typescript` stays on 6 for the tools that load its JS API,
which TypeScript 7 no longer has: typescript-eslint peers `typescript <6.1.0`,
and `@eslint-react`, unicorn and others import it. Both install a `tsc`, so call
the one you mean by its path under `node_modules/`.

`gate:design` serves the build and scans its pages with impeccable's detector at
390 and 1440 px wide. It needs Chrome, Chromium or Edge; set
`IMPECCABLE_BROWSER` to the executable when the detector does not find one. Fix
a finding in the page. A rule the house style contradicts is waived in the
shared `.impeccable/config.json` with a reason and a glob of page addresses,
since a scan of rendered pages has no source files:

```sh
npx impeccable ignores add-value skipped-heading "*" \
  --file "http://127.0.0.1:*/*/*/places/*" --reason "…"
```

`**` as the glob waives the rule on every page. The gate fails on a waiver with
no reason, on a `"*"` with no glob (the detector never applies one), on a
wildcard inside `{}`, and on one that matches no finding any more, so remove a
waiver in the change that fixes its page. A waiver that states the house style
is kept for good: start its reason with `Permanent: ` and the gate lets it match
nothing. The gate prints `no sample for …` for a series or page type it scans
with no entry in `SAMPLES` (`scripts/design-gate.samples.mjs`), and fails when a
page type named there leaves the sitemap. The detector loads `DESIGN.md` only
for a local file, never for a page address, so the gate also saves each page's
server markup beside a copy of `DESIGN.md` and scans the copies at 1440 px for
the `design-system-*` rules. It fails on a font outside the tokens on a text
element, and on a text, background, border or outline colour outside them; a
canary page in an off-token font and colour must be flagged or the gate cannot
vouch for the scan. It does not see `box-shadow`, SVG `fill` and `stroke`,
gradients, text-decoration, accent or caret colours, pseudo-elements, or the
font of an `input` or `select`. The radius rule is advisory, and the type-size
rule never fires on a rendered page. What the browser builds after hydration,
most of the characters, places, fruits and abilities indexes, is outside this
scan; the gate prints those pages. Keep each `fontFamily` in `DESIGN.md` on one
line, or the detector does not read it. A browser default counts: style a
control's `color`, `borderColor` or `outlineColor` from the tokens even when it
is invisible. The gate reads neither `.impeccable/config.local.json` nor ignore
comments, and it refuses a page that carries `data-impeccable-ignore`.
`.gate/design.json` lists every raw finding, waived or not.

## Archive and drawing verification

- **One Piece data:** compare base/head `npm run --silent archive:table` dumps;
  compare mappings separately. For dated additions/removals, dump with
  `-- --dated-only`, sort both with `LC_ALL=C`, then use `comm -13` /
  `comm -23`, preserving duplicates. Report intentional changes.
- **Behavior-preserving archive/server refactors:** run `npm run archive:parity`
  in head. It dumps every payload in head and in a temporary worktree at the
  merge-base with `origin/main`, which it removes, compares them line by line
  without saving them, and exits 0 when they are identical. Exit 1 prints, per
  payload, the count of identical and different lines and one truncated sample
  of the first change; exit 2 is a wrong flag, a failed setup or dump, no line
  compared, or Ctrl-C. Only a SIGKILL of the command leaves the base behind:
  remove it with `git worktree remove --force <$TMPDIR/archive-parity-*/base>`,
  the path written out, then delete its `archive-parity-*` folder. Pass
  `-- --series <slug>` for another series, `--skip <payload>` to leave out a
  payload the change alters, `--bookmarks <file.json>` to hold both to the
  base's bookmarks, `--base <ref>` for another base and `--base-dir <path>` to
  reuse a base worktree with dependencies installed. `archive:table` covers One
  Piece only.
- **Site changes:** build, `npm start` (`vite preview`) on a free port, never
  `vite dev`, whose StyleX layer order differs; then check the affected flow in
  Chrome with local `puppeteer-core`, running inside the worktree. Set the
  series cookie; check before/at changed episode and chapter gates. Capture
  visual evidence and close browser/preview. Docs/tooling need no browser flow
  or parity run; `npm run check` itself still needs Chrome, for `gate:design`.
- **Drawings:** inspect `npm run art:sheet -- <id>` output. For character
  redrawings, build and run `npm run art:shots -- [--series <slug>] <id>`;
  inspect the gate screenshots. Keep generated evidence out of commits.

## Sources and rights

Fill the PR template's sources/rights and AI-help fields, using “none” where
inapplicable. Follow [license scope](LICENSE-SCOPE.md) and, for adapted text,
[source terms](LICENSE-SCOPE.md#source-terms-and-adaptations) and
[public credits](docs/source-credits.md); required credit opens with the text.
Check facts on lawful sources, write independently and record wiki URLs or
chapter/page or episode/timestamp. Commit no series scans, frames, dialogue,
subtitles or reference images; use no unofficial manga/anime links. Research
quotations: at most two, each at most 12 words and 80 characters. Draw original
paths by eye, never trace; mark unviewed references for human verification. What
a drawing may show follows the line-drawings skill. Send rights claims/deadlines
to the owner through the legal page's contact process.

## Delivery and agents

Use Conventional Commit titles, at most 100 characters. Fill
`.github/pull_request_template.md` with verification evidence. Issue PRs are
**drafts** with `Closes #N`; leave merging to the owner, or to the orchestrator
the owner asked to land them (`.agents/skills/landing-prs/SKILL.md`). A change
to a chronicle story, a record’s gate, summary or log, or a dated step is
verified before its PR opens: `.agents/skills/filing-records/SKILL.md`,
“Chronicles”.

Codex: invoke `$issue-implementer` with the issue number. Claude: delegate to
the `issue-implementer` subagent. Both use the
[shared workflow](.agents/skills/issue-implementer/SKILL.md); referenced
Markdown skills can be read directly in either tool.

## Authoring relationship selections

A dossier’s `relationships` timeline contains complete editorial selections of
at most five distinct character ids, in the order the cards should appear. A
reached entry replaces the whole list; it is not a patch or a ranking inferred
from appearances. An empty list explicitly clears the selection. An absent field
means no relationship content has been authored.

Author a new selection only when a verified story event justifies changing the
people, their order or their wording. Carry the latest selection forward across
sagas indefinitely when nothing changes. Repeat unchanged entries when retaining
a person in a new selection; their identical consecutive wording does not add a
history stage. Earlier reached stages remain available for selected people,
including someone removed and later selected again. Unselected people have no
cards or history in the response.

Pin each selection to verified episode/chapter thresholds, behind the owner,
every selected person and the relationship fact itself. An entry without
`source` reaches both media, so both the episode and the chapter must show its
wording; a `source: 'episode'` or `source: 'chapter'` entry needs only its own
medium. For each medium the entry reaches, the evidence is its episode or
chapter page, or a character page citing it. When the media tell a bond
differently, give each medium its own link inside its own `source` entry
(`kiteGon` in the chapter entry, `kiteGonEpisode` in the episode one). Each
source resolves its own latest applicable selection. Keep directed perspectives
independent and write original IT/EN type and explanation text. Four or five
people is a target, never a quota. Self-links, duplicate ids, non-character
targets and invalid dates fail the data checks.

Entries without `source` are episode↔chapter anchors: run
`npm run archive:parity -- --series <slug> --skip loadRelationships --bookmarks base.json`.

## Recording provenance

Evidence is data, not prose files. `docs/content-provenance/sources.json` pins
every wiki revision read: add entries, never rewrite earlier ones. Its keys are
sorted, and `scripts/provenance-pin.test.mjs` fails on a key out of order. Two
branches whose pins land far apart in that order touch different lines, and
GitHub merges them. Two pins that land between the same neighbours, or the same
page pinned at two revisions, still conflict: keep main's `sources.json` and
rerun `npm run provenance:pin` for the branch's pages, or keep both sides'
entries, each at its sorted place.

`npm run provenance:pin -- --series <slug> "Title" ["Title" …]` does the adding.
A title already pinned from that wiki, or one that redirects to a pinned page,
keeps its key and revision; any other title is read at its latest revision and
inserted at its key's sorted place. A title pinned under several keys reuses the
plainest (`en-Chapter_433.json` over `issue815-en-Chapter_433.json`), the lowest
key between equally plain ones. The file is re-read just before writing, so
another session's pins survive. Each title prints its key and the cached
wikitext under `.gate/wiki/<slug>/revisions/` to read; `--dry-run` writes
nothing to `sources.json`. New keys are `en-<Title>.json` for One Piece (with
`-<revision>` when another title already holds that key) and
`hxh-en-<Title>-<revision>.json` for Hunter x Hunter. Game of Thrones pins from
two wikis: the Game of Thrones Wiki (the show, the default) as
`got-en-<Title>-<revision>.json`, and with `--wiki books` the Ice and Fire Wiki
as `iaf-en-<Title>-<revision>.json`; a title pinned from one is never reused for
the other. The script never reads A Wiki of Ice and Fire, which refuses scripted
requests (#1009). The latest revision a title was read at is cached under
`.gate/wiki/<slug>/latest/`; delete that file to read it afresh. Game of Thrones
keeps both cache folders one level deeper, per wiki:
`.gate/wiki/game-of-thrones/episodes/` for the show and
`.gate/wiki/game-of-thrones/books/` for the books. The archive gate test holds a
floor on the source count, so nothing else needs bumping. Beside it, each ledger
below is checked by `src/data/provenance.test.ts`, which describes every series
once and runs the same checks over all of them:

- `one-piece-relationships.json` lists every archived One Piece character once:
  under `authored`, with the `sources.json` key of their character revision or
  no key, under `omitted`, with the reason, or under `pending`, with the issue
  that will author it. A test fails when a timeline has no entry, a key is
  stale, or an entry's episode or chapter page is not pinned. A one-source
  entry's other number only orders it and needs no page.
- `hunter-x-hunter.json` and `game-of-thrones.json` list, per record id, the
  pages read (`sources`) and the checks nobody has made yet (`unverified`).
  Every archived record has an entry; one marked `pending: true` is research for
  a record not filed yet. Episode and chapter pages follow from the record's
  gates and are not listed. Each series' allowed hosts sit in
  `src/data/provenance.test.ts`, beside the rulings that allow them.
- `hunter-x-hunter-relationships.json` lists every archived Hunter x Hunter
  character once: under `authored`, with the `hxh-` keys of the wiki revisions
  read, under `omitted`, with the reason, or under `pending`, with the issue
  that will author it (filed later, not deliberately omitted). Each entry's
  `Episode N (2011)` and `Chapter N` page must be pinned from the Hunter x
  Hunter wiki; a One Piece page of the same title is no evidence, and the
  reverse holds too.
- `game-of-thrones-relationships.json` lists every archived Game of Thrones
  character once: under `authored`, under `omitted`, with the reason, or under
  `pending`, with the issue that will author it. An authored entry's `sources`
  holds the `got-` and `iaf-` keys of the revisions read; each key must be
  pinned from the wiki its prefix names, so a page of the same title on the
  other wiki is no evidence. The A Wiki of Ice and Fire pages read stay URLs in
  the entry's `unpinned`, with its `reason`: that site refuses scripted
  requests, and #1009 closed with a reader of the Firecrawl cache
  (`scripts/awoiaf-cache.mjs`), which keeps no revision ids. That host alone may
  appear there.

The same test reads every other file in `docs/content-provenance/` and fails on
a `?oldid=` URL from a series' wiki that `sources.json` does not pin at that
revision, under that title when the URL names a page; a language path such as
`/it/wiki/` stays a plain URL, as Italian Wikipedia does.
`npm run provenance:pin` pins only a page's latest revision, or keeps one
already pinned, so an older revision you read needs its `sources.json` entry
added by hand in the same shape, at its key's sorted place, since the test fails
on a key out of order; cite the pinned revision instead only if you read that
one.

The wiki is read for facts only; no passages, dialogue, frames or scans enter
the repository. A decision the data cannot show, such as a gate delayed behind
an endpoint, a source-only entry or a deliberate omission, is a short comment
beside the entry. A removed card does not claim the bond ended, and no romance
or reciprocity is inferred.
