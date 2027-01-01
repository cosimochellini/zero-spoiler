---
name: filing-records
description: Checklist for filing a record set, an arc's new characters and places, with the hidden tests, scripts and docs each addition touches. Load it before you file records, add dated steps to returning characters, write chronicle stories, or review such a pull request.
---

# Filing records

A record set is one arc's new characters and places, plus the dated steps it adds to characters filed earlier. Its models are PRs #829, #839, #926 and #943. The paths are Hunter x Hunter's; `<hxh>` is `src/data/series/hunter-x-hunter`. Drawings follow the `line-drawings` skill and prose the `tone-of-voice` skill. Chronicles and relationships are authored in issues of their own, but every new character still enters the relationship registry here (step 6). A record set carries dated steps, so its PR opens through the pipeline in [Chronicles](#chronicles).

Every record has a **gate**: the episode and chapter at which it opens.

## 1. Records and dossiers

- File the records in the arc's module, `<hxh>/records/<arc>.ts`: `entries` for the records, `dossiers` for the characters' facts. A new module loads only once `<hxh>/sagas.ts` lists it, as an arc of its own or merged into its arc's entry, as `zoldyck` is into the Hunter Exam.
- A returning character gets new dated steps in the dossier that already holds him, in the module that first filed him. The test `files each dossier once, and only for a character` in `src/data/archive.test.ts` fails on a second dossier.
- **Continuing a stage** (Game of Thrones, from stage 2 on): a returning character's new steps go past the old stage's ceiling in the module that first filed it (`season-1.ts`, `season-2.ts`, …), and a character the relationship registry lists under `omitted` as not reached in the old stage moves to `authored` in `docs/content-provenance/game-of-thrones-relationships.json` when the new stage writes its relationships.
- Export the arc's places from the same module as `<ARC>_PLACES` and spread them in `<hxh>/places.ts`, as `trick-tower.ts` and `heavens-arena.ts` do. Prose under `records/` is in the archive gate's prose check; a place file anywhere else needs its own line in `EXTRA` in `scripts/archive-gate.mjs`.
- A new place type goes in the `form` union in `<hxh>/records/saga.ts` and in `forms` in `<hxh>/placeWords.ts`, with both labels.
- A Game of Thrones place is filed with its map point in `src/data/series/game-of-thrones/map/points.ts`, placed by eye inside its dossier region's outline (open water for `the-seas`); `map/points.test.ts` holds it. A new `region` word also needs its land in `map/regions.ts` (`line-drawings`, `game-of-thrones.md`): the table is typed by the word, and `map/regions.test.ts` pins the list.
- Every record gets its own drawing, keyed by its id, in `<hxh>/art/<arc>.ts` and spread in `<hxh>/art/index.ts`. The test `gives every record the drawing made for it` in `src/data/series/index.test.ts` holds `visual.art === id`.

Done when every new character has an entry and a dossier, every place an entry and a place dossier, every record a drawing, and `./node_modules/.bin/vitest run src/data` passes.

## 2. Gates

These are the owner's rulings, so Claude and Codex file the same record at the same gate.

A phase issue gives a work window of chapters and an inventory of candidates. Every candidate ends in the phase's **inventory**, `docs/content-provenance/<series>-<arc>-phase-N.md` (`hunter-x-hunter-chimera-ant-phase-3.md` is the model), as filed with its gates, pending with its naming scene, or omitted with its reason.

A record's gate in each medium is the first chapter or episode with an **explicit naming signal** (owner, 2026-11-26, #1145): the name said in a speech balloon, including when someone addresses the listener ("Naipei, come here!"), or printed beside the character in a caption or introduction box. In an episode, the same is a spoken line or an on-screen caption; a title card counts as a caption. In a book chapter, it is the name in quoted dialogue. A thought balloon, a nickname that differs from the record's name ("Dog" is not "Dogman"), narration, cast lists and images alone never count; that medium waits for its next explicit naming signal. The English-wiki synopsis finds the scene. When it cannot tell a balloon from a thought or a caption from narration, the owner checks the scene, and the inventory records the answer as owner-accepted, with the chapter (or chapter range, or episode). Gates filed before 2026-11-26 stay as they are: resting on a printed thought is not on its own a reason to reopen one, but a review can still reopen a gate that is wrong on other grounds, such as the wrong chapter or the wrong character. Cite the chapter and the episode. The PR lists the lower narration-only points as owner checks.

### Candidates

- Wiki first appearances and cast lists only name candidates. An unnamed appearance is a floor, never a gate.
- A candidate from an earlier phase whose name is first said inside the window is filed in this phase.
- Characters only mentioned and never seen are omitted, with the reason in the inventory. So are wiki descriptors, collectives and species labels.
- A place is filed only when the story visits it; regions and countries only mentioned are omitted. Game of Thrones also files a place both media name in a season and its book without visiting it, gated at its first naming in each medium, with `filedHere: []` (owner, #1035); a region stays a region, not a record. Its gate is the first explicit naming signal in the window, even before the visit (Mandai City, named as the rendezvous at chapter 243 / episode 102, visited at 256 / 108). A place named in an earlier arc opens at its first visit (Meteor City, named at 102 / 24, opens at 224 / 96).
- Pending means the name is first said after the window, and the inventory cites that scene. A candidate left unchecked is not pending. (This is not the relationship registry's `pending` of §6.)

### Names in two media

- A name only one medium gives makes a source-only record: `source: 'chapter'` or `'episode'` (`Source` in `src/lib/progress/spoiler.ts`). Its other number only orders it.
- A record both media tell whose media tell different stories of it keeps one record: `episodeLog` beside `log` gives the show its own log, a place's `filedHereIn` names the one medium it meets the record in, and each one-medium step carries its `source`. An entry only the books tell keeps its own episode, which only orders it, even below the record's show gate (Tyene Sand, #2599). With no bookmark such a page is drawn in the books, as before the show's side opened.
- A character renamed after the window is filed under the name and id they have inside it. The id is in the URL, so it never carries the later name.
- A record the anime introduces under another name, never saying the manga's, stays one record filed under the manga's name: `episodeName: { name, chapter }`, with the chapter where the manga says the anime's name too (Hagya, introduced in the episodes as Leol, a name the manga gives him at chapter 240). `Entity` in `src/data/types.ts` documents it.
- A record whose two gates are too far out of step to say how far a chapter reaches into the anime gets `unanchored: true`. That is a pair whose episode adapts a chapter far from the record's own: Komugi, episode 103 / chapter 257, where episode 103 adapts chapter 244; Hagya, 106 / 192, where episode 106 adapts chapters 251–252. A timeline takes one entry per episode, so when one episode tells what the manga splits across chapters (episode 101 tells Ikalgo's chapters 238 and 241), each medium gets its own dated entry in the dossier, with its `source`. Neither a `source` entry nor an `unanchored` record vouches for a pair in the chapter table (`vouches` in `src/data/chapterTable.ts`).
- A record whose name is an ordinary word gets `commonWord: true`; one whose name is said before its record opens gets `nameSaidAt`. Records that share a name, such as a place named like its arc, share both facts. A fact no text needs fails too. Both rules are tests in `src/data/leaks.test.ts`: `give records that share a name the same name facts` and `need every name fact for some text to pass`.
- The leak scan reads a character's short names too: each word of its name, "Oden" for Kozuki Oden, except a word another character's name holds (Kozuki, Charlotte, Saint), a word under three letters (an initial, "Mr."), a lowercase word and a roman numeral. `shortNames` on the record adjusts them: `add` a name its own does not hold (Fujitora for Issho), `drop` a word a text uses for something else, an ordinary word or another person ("Lyanna" is also Eddard's sister), with a one-line comment giving the reason. A short name said before its record opens is rewritten out of the text, or opened with `nameSaidAt` when both media say it there. A dropped word no text needs fails `need every short name a record drops for some text to pass`.
- A name the story says before the record opens, an epithet or the short name of an arc or a place, goes in `add` with a gate of its own: `{ episode, chapter, name }`, the first pair where both media say it, or a later one when the sources leave the first unsure (Whitebeard at 94/157 for Edward Newgate at 151/234, Wano at 345/462 for its arc). Pin it in `GATED_NAMES` in `src/data/leaks.test.ts`. Arcs and places get no short names unless you `add` them. A gate opened early that no text needs fails `need every gate a short name opens early for some text to pass`; file that name as a plain string.
- The scan covers only the names somebody files: an alias, a disguise or a real name nobody puts in `shortNames` is not searched. When a record gets an epithet that is a name, file it.
- A name that tells, only after the record opens, who someone is or which family they belong to goes in `add` with its later gate too: a disguise, a real name, a family (Joker at 599/673 for Donquixote Doflamingo at 151/233, #2286). The gate is the pair that ties the name to the person, not the first that says it: Joker is a broker nobody has identified from 592/666. Reword an earlier text that says the name. Where too many true texts need it, keep the earlier gate, say beside the record which stretch the scan does not guard, and pin the tie on its dated step (Reek in `season-1.ts`). The scan then holds every text to it, the record's own included. When one medium never says the name, give it the number past that medium's end (Stoneheart at episode 74, chapter 268).

### Facts

- Write the summary, role, log and first facts for the gate: what a reader knows there. Anything later is a dated step. Facts whose manga chapter is past the window wait for the next phase.
- A status timeline opens at the record's gate. Every later change is its own entry with its `chapter:` pinned (`pins every change of status to the chapter that tells it` in `src/data/archive.test.ts`).
- The first status and affiliation step pins `chapter:` too, whenever the derived table would open it after the record: the record's own chapter when both media tell the value there, or the chapter that tells it. When the sources leave it unsure, it waits for the later pair. A value that names another record waits for that record. A first step told later than its record goes in `TOLD_LATER` in `src/server/archive/firstSteps.test.ts` (#2279).
- A Hunter x Hunter Nen type (`nen`) opens where the story first shows the character using Nen, as `unknown`, not at the gate, and the type follows at the chapter and episode that tell it. Every entry, the first included, pins `chapter:` (`files a Nen type only where it changes, every entry pinned` in `src/data/archive.test.ts`). A type told only outside the story (a databook, a game) is not filed.
- A Nen ability is a record of its own (`kind: 'ability'`, #923), opened where the story first shows it, with the Nen type only if the story has told it by then. Who uses it is a dated `ability` entry on the user's dossier, by ability id, like a fruit on `devilFruit`: every entry pins `chapter:` and opens no earlier than the ability, and every ability has at least one (`src/data/abilities.test.ts`). The series declares `'ability'` in its `kinds` once the first ability is filed (#924).
- A role the story changes (an applicant who becomes a Hunter) is filed as dated steps instead of one text: `role: [{ episode, chapter, value }, …]`, the first step at the record's gate, every later one with its `chapter:` pinned (`opens a dated role on its record and pins every change to a chapter`). `passedExam` in `<hxh>/records/saga.ts` builds an exam passer's two steps.

Done when every gate cites its explicit naming signal in each medium, every candidate is in the inventory, and `src/data/leaks.test.ts` and `src/data/archive.test.ts` pass.

## 3. Hidden tests

- `src/test/fog.test.ts`, `the place words of a series that labels its own`:
  - the `Terraferma` row lists every mainland place by id; add each new one;
  - add an English and an Italian row for each new form label, as `its tower label` does.
- `scripts/archive-gate.test.mjs`, `reads the shipped dictionaries, keeping only the words they do not hold`: the exact list of HxH place-word canaries. A new region or form id or label goes in, in table order, when it holds a space or a hyphen or has 8+ characters (`DISTINCT_WORD` in `scripts/archive-gate.mjs`) and no shipped dictionary contains it.

Done when `./node_modules/.bin/vitest run src/test scripts/archive-gate.test.mjs` passes.

## 4. Name scripts

Both scripts read the wikis over the network and are not part of `npm run check`.

- `scripts/verify-names.mjs` (its tables in `scripts/verify-names.tables.mjs`): add each new character to `ITALIAN_TITLES`, as `Page#Section` for a section of an Italian Wikipedia list page, and each new place to `PLACE_ITALIAN_TITLES` in `scripts/verify-names.places.mjs`. A place whose name differs from its page only by a place word (`Isola di`, `Villaggio di`, `Arcipelago`, ` Island`) needs no row, once its English page links the Italian one. A name kept after a hand check found no page goes in `NAMES_KEPT`, or `PLACE_NAMES_KEPT` for a place.
- `scripts/verify-chapters.mjs`: add to `TITLES` only a record whose English name is not its wiki page title.

Done when `npm run verify:chapters -- --series hunter-x-hunter` reports nothing too low and nothing unresolved, and `npm run verify:names -- --series hunter-x-hunter` passes every new name. Failures already on main are named as such in the PR.

## 5. Archive

In `<hxh>/archive.ts`:

- `leads['<arc>-arc']`: the arc's cast row.

The payload sweep derives its bookmarks itself: both sides, gate−1 and gate, of every record and every step of its timelines (`gatesOf` in `src/data/sweep.ts`). Add no number by hand. A name fact (`nameSaidAt`, `episodeName`) is not among them: the leak scan in `src/data/leaks.test.ts` holds it, and the payload sweep checks an `episodeName` only at bookmarks another gate puts there.

The home page ranks the arc's leads by chronicle mentions and falls back to `newcomersOf` in `src/server/archive/home.server.ts`, the leads first shelved in this arc. Returning leads show there only once the arc's chronicles exist; state that in the PR.

Done when the leads list is in the file.

## 6. Provenance

Add one key per new record to `docs/content-provenance/hunter-x-hunter.json`: `sources` for the pages read, `unverified` for every page, timestamp or Italian dub form not viewed. A record already there with `pending: true` (researched but unfiled) loses the flag when it is filed. A returning character's key gains the pages of each new step.

Add every new character to `docs/content-provenance/hunter-x-hunter-relationships.json` under `pending`, keyed to the issue that will author its relationships (`"zushi": "#947"`), or under `omitted` with a reason when it has none to author. `CONTRIBUTING.md`, "Recording provenance", has the rules.

A new character with no story yet (in One Piece only an arc lead in `leads.ts` or a holder, current or past, of a seat on the Ranks page; its bit parts may go untold: owner, 2026-12-16, #2073), a death with no new drawing, a featured character with no status or under four stories, an arc lead no story of that arc names (`leadsNamed`, waived as `"<arc>:<id>"`), or an arc that stops filing a field its earlier arcs file (Nen types, abilities) fails `src/data/coverage.test.ts` until it is filled or waived in `docs/content-provenance/coverage.json` with the issue that fills it, under the series and the rule (`"hunter-x-hunter": { "chronicle": { "zushi": "#947" } }`). Drop the waiver in the PR that fills the gap; a waiver left behind fails too.

Done when `src/data/provenance.test.ts`, `src/data/coverage.test.ts` and `src/server/archive/hunterRelationships.test.ts` pass and every new character is in both relationship files.

## 7. The arc's server test

Write `src/server/archive/<arc>.test.ts` on the model of `heavensArena.test.ts` and `zoldyck.test.ts` in the same folder:

- each record closed, with no drawing, at gate−1 and open at the gate, for both units and both locales;
- each dated step, status, affiliation or role, before and at its pin;
- the arc's leads.

Every expected gate, medium and drawing comes from the test's own pins (`CODING_STANDARDS.md`, Review rules).

Done when the test passes, and moving one gate or pin down by one makes it fail.

## 8. Docs

- `npm run docs:counts` rewrites the counts block of `docs/architecture.md`, records through dated steps, linked origins and visits; `gate:docs` fails without it. Check that every changed line is one this PR meant to change; it does not count role, epithet, bounty or other dated steps one by one.
- Update the Hunter x Hunter coverage paragraph under `## Series and routing` in `docs/architecture.md`.
- Update the Hunter x Hunter line under "What's inside" in `README.md` when its coverage or a rounded number changes.

**Test and push** as `CONTRIBUTING.md`, Checks says.

Done when the targeted tests pass and the PR body lists them.

## 9. Probe a built page

Run `npm run build && npm start` and take the port it prints. A `?ep=N` or `?ch=N` link answers 302 and sets the bookmark cookie (`src/lib/progress/linkBookmark.ts`), so follow it with a cookie jar and quote the URL:

```sh
curl -sL -c jar.txt -b jar.txt "http://localhost:$PORT/hunter-x-hunter/en/characters/zushi?ep=26"
```

Done when each new record is closed at gate−1 and open at the gate, in both units, and the PR's Evidence lists the pages probed.

## 10. Review

A reviewer of a record set checks:

- every new gate cites an explicit naming signal in each medium, and the PR lists each lower narration-only point as an owner check;
- `source`, `episodeName` and `unanchored` follow §2;
- every inventory candidate is filed, pending with its naming scene, or omitted with its reason;
- the "Done when" of §1–§9 holds.

Done when every finding names the rule it breaks.

## Chronicles

Every PR that adds or changes a chronicle story, a record's gate, summary or log, or a dated step (any timeline entry: status, role, affiliation, power, relationships, redrawing, seat) runs this pipeline, in order (owner, 2026-12-21). Any other PR goes straight to the review rounds of `landing-prs`.

1. **Write** the dated steps as in §2, and the stories in `src/data/series/<series>/records/<arc>.chronicle.ts`, in the `tone-of-voice` voice, each with its note in `scripts/chronicle-sources*.mjs` (`chronicle-sources.mjs` for One Piece, a character with no key there in `chronicle-sources-2.mjs`, since the first file is at react-doctor’s source-length limit (a character keyed in the first keeps its notes there), `chronicle-sources-hxh.mjs` for Hunter x Hunter, `chronicle-sources-potter.mjs` for Harry Potter (the Dursleys and the students in `chronicle-sources-potter-students.mjs`), `chronicle-sources-got-5.mjs` and `chronicle-sources-got-6.mjs` for Game of Thrones' fifth and sixth stages, and `chronicle-sources-got-7.mjs` for the seventh and eighth together (`chronicle-sources-got.mjs` holds the first four, and no two files may share a key), researched as in [Game of Thrones research](#game-of-thrones-research)), and **assemble** them: wiring, tests, `npm run docs:chronicle`. Reread every text and step against the [recurring findings](#recurring-findings).
2. **Push** the branch, with no PR yet: an open PR reads as finished and can merge before the corrections.
3. **Verify** the pushed SHA: one or more `chronicle-verifier` subagents (`.claude/agents/chronicle-verifier.md`), split by record, each given the branch and its base, the SHA, its record ids and the owner's rulings from the issue. Its checks and severities live in that file. An implementer that cannot launch subagents stops here and returns the branch, the SHA, the record ids (with every id whose derived pair moved in the `archive:table` comparison, old and new pair), the worktree path and a drafted PR body (mutations, checks, sources); its orchestrator runs the verifiers, and the issue stays `status:in-progress` meanwhile. A contributor who cannot run one opens no PR and asks the maintainer, on the issue, to run it on the pushed branch.
4. **Correct**: apply every finding, or state the reason it stands, and draft an "Independent verifier corrections" section listing each one. A fact fix covers its siblings: every story and relationship card the verifier's sibling search lists gets the same fix in this PR. Every sibling already merged, story or card, is listed in the PR body under “Follow-up to #N”, N the PR that merged it. Then regenerate the docs, rerun the targeted tests and the mutations of any moved gate, update the drafted body, and push. Whoever applies the corrections opens the PR.
5. **Open the draft PR** against `main`, with `Closes #N` and that section in the body (the template lacks it), leave it unmerged, then run the review rounds of `landing-prs`.

An orchestrator's brief gives the issue, the scratch folder, whether a plan comes first and, for records work, the record ids. The implementer creates the branch unless one is given. A brief carries no lessons and no owner decisions: a lesson belongs in this section and a decision in the issue, where the next session finds them.

Done when the opened PR's body lists every verifier finding with its fix or reason, and every merged sibling under its follow-up heading.

### Recurring findings

The verifiers found these in PR after PR. In a text or record with a `source`, only that medium's page counts.

- **The last sentence is early.** It tells the outcome of the scene, which one medium gives an episode or a chapter later. Check it alone, against the Episode page and the Chapter page of the filed pair. If one lacks it, cut it or file the story at the pair that tells it: a shot, a fall or a choice is filed at its result.
- **A role, title or name before its step**, plain words included: "the captain" before the `role` step that says so.
- **A death implied before `deceased`**: "what they did to Tom" holds where "killed Tom" does not.
- **A hidden identity named early.** Until the reveal, tell a disguise from the witnesses' side: "someone unseen", "the man who can coat their ship".
- **A beat only one medium shows**, in a text with no `source`. Check adjectives, props, motives and who acts, as well as events; keep what both pages tell, or give each medium its own entry with its `source`.
- **A record's summary or log that says more than its gate.** It opens with the record, so it meets the same checks as a story there: nothing from a later scene, nothing from one medium alone.
- **A relationship card carried past its truth.** A snapshot is the whole page, so each card stays until the owner's next snapshot in that medium, and longer when that one repeats it. `npm run --silent archive:cards -- --series <slug> <owner id>...` prints every card with its counts and the snapshots it is carried into: read each to the last count it shows. In a Game of Thrones relationship test, a `HeldRow` (`src/test/thronesRelationships.ts`), run by `checkHeld`, pins what a card says and no longer says from a count on. Its words and counts come from the scene, never from the listing. A misspelt old text passes for ever: when the old words are on the card before the row's count, assert them one count before, as `ENDED` does in `thronesRelationships.test.ts`.
- **A note that rests on a transcript or subtitles** (#725). Cite the source as `CONTRIBUTING.md` (Sources and rights) says; a fact only a transcript gives is cut.
- **Two texts under one title at one gate.** Share one text, or change a title. Two sides of one scene are pinned in `SAME_SCENE_GROUPS` (`src/data/archive.test.ts`).
- **One scene under two titles at one gate.** Give every telling the same `event` key (`Story`), when it is the same moment with the same outcome and the first one filed leaves out no event another tells. The arc and home pages then show it once. In doubt, no key. Add the key and its tellers to `KEYED_SCENES` in `src/test/keyedScenes.ts`.

## Game of Thrones research

A Game of Thrones record, step or chronicle story is checked against these sources.

- **Book facts**: the Ice and Fire Wiki, through its API: `https://iceandfire.fandom.com/api.php?action=parse&page=<Page>&prop=wikitext&format=json`.
  - Chapter pages are titled by the POV character and the Roman numeral of that character's chapter (`Eddard I - A Game of Thrones`); a prologue is `Prologue - <Book>`. Their `chapter_number` is the chapter's place in its own book, the prologue first (sometimes as a word, `One`): the site chapter is the book's start plus `chapter_number` minus 1 (`Arya I - A Clash of Kings`, 2, is site 75).
  - Book 1's chapter pages stop around site chapter 33, and the later books' coverage varies, so ask for the title and read what comes back. Where no chapter page exists, read the character pages and the episode page's list of the chapters it adapts.
- **Show facts**: the Game of Thrones Wiki, through the same API on `gameofthrones.fandom.com`. A citation `{{Ref|GOT105}}` is season 1, episode 5. Each episode page lists the book chapters it adapts.
- **Order for a wiki fact**: stop at the first source that holds it.
  1. The shared cache: `grep -ril <name> <main checkout>/.gate/firecrawl/` (the main checkout, also from a worktree).
  2. The Ice and Fire and Game of Thrones Wiki APIs above.
  3. The Firecrawl tool, when the session has it (the owner's one exception), on the chapter or character page, with `formats: ["markdown"]`, never `query` (5 credits a page against 1). Its daily credits run out quickly; when it fails, the pin goes on the unverified list.

  A hook (`scripts/firecrawl-hook.mjs`) saves each scraped page in the cache, hands back its path to grep, and refuses a second paid fetch of it. It saves a page too large to show inline too, from the file Claude Code wrote it to.
- **A Wiki of Ice and Fire** refuses scripted requests; never retry or route around the block with proxies or archive mirrors. Read its pages (`A_Game_of_Thrones-Chapter_N`) only through the cache or the Firecrawl tool.
- **`npm run verify:chapters -- --series game-of-thrones`** reads the books from A Wiki of Ice and Fire's chapter pages in that cache, never from the network (`scripts/awoiaf-cache.mjs`). A record's book floor is the first chapter page whose character, place, house or event lists link its page: its English name, or its `TITLES` entry in `scripts/verify-chapters.tables.mjs`, plus any `BOOK_ALIASES`. The script lists each chapter page the cache lacks as `not cached: <page>`; fetch those with the Firecrawl tool and run it again. `npm run cache:awoiaf` prints that list alone, from the books in `src/lib/progress/series.ts`: take the pages to fetch from it, not from a hand count of chapters.
- **Site chapter numbers**: every book's prologue counts, and books 1 to 5 start at site chapters 1, 74, 144, 226 and 272. A Wiki of Ice and Fire's "Chapter N" of a book is that book's start plus N: site N+1 in book 1, site 74+N in book 2, site 144+N in book 3. An epilogue is its book's last site chapter (`last` in `src/lib/progress/series.ts`).
- **Stages**: stage 1 is season 1 and book 1 (episodes 1–10, site chapters 1–73), stage 2 season 2 and book 2 (11–20, 74–143), stage 3 season 3 and *A Storm of Swords* through chapter 52, Arya XI (21–30, 144–196), stage 4 season 4 and that book's chapters 53–81, Tyrion VI to the epilogue (31–40, 197–225), stage 5 season 5 and the whole of *A Feast for Crows*, prologue to chapter 45 (41–50, 226–271), and stage 6 season 6 and the whole of *A Dance with Dragons*, prologue to epilogue (51–60, 272–344), which finishes the books. Stages 7 and 8 are seasons 7 and 8 (episodes 61–67 and 68–73), show only: every record and step is `source: 'episode'`, chapter 344 only orders them, and so each story (#2763): the new cast's stories go in `records/season-N.chronicle.ts`, their notes in `scripts/chronicle-sources-got-7.mjs`, and their pins in `thronesSeasonNChronicle.test.ts`. Stages 1 to 7 are filed; stage 8 is being filed under #2631. Each season's module is `records/season-N.ts`, with its heading and `SEASON_N_PLACES`, and its cast row is `LEADS_BY_SEASON['season-N']` in `game-of-thrones/archive.ts`. A Game of Thrones character's Italian page or kept name goes in its stage's table: `scripts/verify-names.thrones.mjs` for stages 1–2, `verify-names.thrones-stageN.mjs` for stage N after them.
- **Past the books**: seasons 7 and 8 (episodes 61–73) get chronicles, show-only, and a book reader at 344 meets none of them (owner, 2027-01-01, #2763, reversing #2075). A returning character's stories go in the chronicle module of the season that first filed them.
- **Unconfirmed pins**: a pin no source confirms takes the safe later chapter, and goes under `unverified` in `docs/content-provenance/game-of-thrones.json` and in the PR body.

Done when every Game of Thrones pin cites the page that confirms it, or is on the unverified list.
