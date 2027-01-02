# Architecture

Zero Spoiler is a React / TanStack Start app with StyleX, built by Vite for
Cloudflare Workers. The old Netlify address only redirects to the new domain
(`netlify.toml`). Versions and commands live in `package.json`.

The Worker runs on Workers Free, where Cloudflare kills a request over 10 ms of
CPU. `.github/workflows/worker-cpu.yml` opens an issue on any day it does
(#775). The Worker's global scope is timed apart (up to 1 s, charged to no
request), so the Worker build ends its entry by evaluating every other server
chunk there, the series archives included (`startupChunks` in `vite.config.ts`,
#2213). `gate:archive` checks the chunk graph before that line is appended; at
runtime every chunk is evaluated at startup.

## Code map

| Path                                     | Responsibility                                                                       |
| ---------------------------------------- | ------------------------------------------------------------------------------------ |
| `src/data/`                              | Server-only archive types, reveal rules, ordering and dated facts.                   |
| `src/data/series/index.ts`               | Registry and lazy archive loading; the only boundary that imports individual series. |
| `src/data/series/<series>/`              | Each series' records, dossiers, drawings and editorial rules.                        |
| `src/server/api.ts`                      | Request-facing server functions.                                                     |
| `src/server/archive/`                    | Filter and project archives into reader payloads.                                    |
| `src/lib/progress/`                      | Public series metadata, bookmark validation and conversions.                         |
| `src/lib/view/`                          | Client-safe payload types and view helpers.                                          |
| `src/routes/`, `src/components/`         | File routes and React UI.                                                            |
| `src/i18n/`, `src/server/copy.server.ts` | Shared translations and server-loaded series copy.                                   |
| `src/styles/`                            | StyleX tokens, series themes and global CSS.                                         |
| `scripts/`                               | Verification, generated documentation and quality gates.                             |

## Spoiler contract

Requests read the selected series' bookmark cookie, load its archive, then use
`readerFor` (`src/server/archive/reader.server.ts`) to keep the archive,
bookmark, source and locale together. `reveal` and dated-field gates decide what
opens. The server returns localized text and drawing strokes only after their
gates.

- Covered records contain only an opaque handle, kind and episode/chapter
  thresholds. Hidden ids, names, prose, links and drawings stay out of payloads,
  HTML, metadata and client chunks. A blurred real record is still a leak.
- Handles belong to a series and its source-filtered archive. Preserve deployed
  One Piece ordinals; other series use their own prefixes.
- Episode and season bookmarks read anime thresholds; chapter bookmarks read
  manga thresholds. Records exclusive to the other source are absent, including
  from counts and handles. Facts exclusive to it stay closed
  (`src/data/source.ts`). Film bookmarks, on a series with films, read film
  thresholds; a record or fact with no film number is absent for them. On a
  record both media tell, the episode copy reads `episodeLog` as its `log` and
  the chapter copy keeps the books' `log`; a place's `filedHereIn` names the one
  medium it meets such a record in. An entry only the books tell keeps its own
  episode, which only orders it: the record's show gate does not reach a book
  reader (`gateOf` in `src/data/chapterTable.ts`).
- Without a bookmark, `reveal` opens no records. Onboarding receives the series'
  bounded demo, with every record and dated fact inside both limits. Trial
  cookies are restricted to that demo and yield to a saved bookmark. The hub's
  tour (`loadTour`, `src/server/archive/tour.server.ts`, #1703) reads the same
  demo for a few picked records of each series, with no cookie, and past it
  sends covered records only.
- A record page and a list drawn with no bookmark are the one other exception,
  and what they open reads no request header but the cookies: a search engine
  and a person get the same records (#1430). The places map's orientation is the
  one thing the `User-Agent` decides (below). `pageReader`
  (`src/server/archive/reader.server.ts`) draws a record page at the record's
  own first appearance (an arc's and a faction's page too), and a list
  (characters, places, a region's page, fruits, abilities, ranks, the filler
  guide, the arcs' and the factions' indexes) at the end of the demo. An arc
  page's bands and stories, and a faction page's members, stand at the later of
  the two (`bandOf`, #2043): the demo's end once the demo has reached the arc,
  else the arc's own first appearance. Each is drawn with `revealAt`
  (`src/data/reveal.ts`): what a reader at the point's episode and one at its
  chapter would both see. The reader keeps the null bookmark and the
  null-bookmark archive copy, so its handles are the ones “Show anyway”
  resolves. A record of one source only is in no such copy, so its page is drawn
  as a reader of its source sees it at its own threshold in that source (#1431),
  the other unit's number, which only orders it, left out. Its reader keeps the
  null bookmark and is handed that source's copy, whose handles carry the source
  (`c:1a`, `hunter-x-hunter:e:1a`; `markedCopy` in
  `src/server/archive/handle.server.ts`). With no bookmark, “Show anyway”
  resolves a marked handle in the copy it names (`liftReader`); under a bookmark
  a marked handle is no handle and fails closed. A page about a record only the
  manga or the books tell says so (`detail.unit`), and the browser prints its
  thresholds, and opens the bookmark form, in chapters. A record both media tell
  whose log is each medium's own (`episodeLog` beside `log`, #2599) is drawn the
  same way, in the books (`pageSourceOf` in `src/data/features.ts`): the null
  copy leaves it out and never serves either log. Lists keep the null copy. A
  bookmark or a trial gets its own reader, unchanged. Each such payload says so
  (`reads: 'page'`, `reads: 'list'` for a list keyed by a word that is no record
  id, or `reads: 'band'` for an arc's or a faction page's bands, in
  `src/server/archive/payloads.server.ts`, hence its `drawnAt`), and the leak
  sweep reads every key of it with no bookmark, in both locales, held to both of
  its points, or, for a record of one source only, to the one bookmark of its
  source at its threshold (`heldTo` in `src/test/visitor.ts`, with pins beside
  it in `visitor.test.ts`).
- An open record page ends with its first appearance (#1828, `debutOf` in
  `src/server/archive/debut.server.ts`): the arc (a season in Game of Thrones)
  and its summary, the places that file the record, the seats it holds and up to
  eight characters first seen in the same arc, each as it stands at the record's
  own threshold in the reader's unit (`debutReader`), whatever the bookmark.
  With no bookmark it is the page's own point, counted in the earlier medium:
  the one whose arc at the record's point both media have reached, which the
  band's lede names. A covered page sends none. `payloads.test.ts` holds every
  record's at its gate, one point earlier and at the unit's last bookmark, and
  checks its arc; `debut.test.ts` pins a page per series.
- Every record page (a character, place, ship, fruit, ability, arc or faction)
  is built by `recordPage` (`src/server/archive/recordPage.server.ts`, #2053):
  its head, its slot and, only while the reader sees the record, its extras
  (log, facts, chronicle, chart, drawings, visits, natives, history, saga,
  debut). A covered page gets the covered defaults written once there
  (`COVERED`) and shows only its unit and, on a place, its index and total.
  `recordPage.test.ts` holds every record page of every series, one unit before
  its record, to exactly that.
- Drawings, search aliases, relationships, place labels and source credits use
  the same gates as prose. Later information belongs in dated entries.
- A record's social pictures (`public/og/`, [Social pictures](#social-pictures))
  are the one exception: static files at addresses built from its slug, so
  anyone who asks for one gets it. The sitemap lists the page and the square of
  every record, of both sources and of one. They hold the first drawing, and the
  name and line of the page a link preview fetches with no bookmark: the record
  at its own first appearance, as both an anime viewer and a manga reader see it
  (Hagya's card says Hagya, not the anime's Leol), or, for a record of one
  source only, as that source's reader sees it at its own threshold. No page
  under fog names them. The fog is an editorial promise kept by the pages, not
  access control.
- Personalized HTML and archive responses stay out of shared caches. Deferred
  drawings and lists are filtered server-side too; results belong to the
  bookmark they were fetched for. A plain answer names the bookmark it was read
  at (`x-bookmark`). One asked for after the page came (deferred drawings, the
  fruit album, the rest of a chronicle or of an arc's stories) goes through
  `src/lib/pageAnswer.ts`: read at another bookmark than the page's, or not
  naming one, it is refused as a failed call is, since the cookie moves before
  the page does (#2401, #2405).

### Fog on the server

The fog is not a blur over the full page. Ask for a character a reader at
episode 100 has not met (checked on 2026-11-20 against a local build,
`npm run build && npm start`):

```sh
curl -s -b 'zs_one-piece=100' https://zerospoiler.app/one-piece/en/characters/trafalgar-law \
  | grep -c 'Trafalgar Law'
# 0

curl -s -b 'zs_one-piece=100' https://zerospoiler.app/one-piece/en/characters/trafalgar-law \
  | grep -o '<title>[^<]*</title>'
# <title>A character under fog | One Piece | Zero Spoiler</title>
```

With `Cookie: zs_one-piece=650` the title is
`Trafalgar Law | One Piece | Zero Spoiler`. With no cookie at all it is the same
title: the page shows Law as he stands at his first appearance, episode 392,
under a banner that says so (`pageReader`, above). The server reads the bookmark
before it builds the page. An entry the reader has not reached is sent as its
kind, two thresholds and an opaque handle, with no name, no id and no text:

```mermaid
flowchart LR
  A["Request + zs_one-piece cookie"] --> B["Loader calls a server function"]
  B --> C["reveal(bookmark).sees() per record, on the server"]
  C --> D["Revealed records, in the route's locale"]
  C --> E["Covered records: two thresholds and an opaque handle"]
  D --> F["HTML, and a payload with nothing else in it"]
  E --> F
```

The landing page for a visitor with no bookmark also carries the series’ demo:
One Piece through Enies Lobby, the Hunter Exam or the first season of Game of
Thrones, so its dial can open and cover those entries in the browser, and
nothing past it.

The two landings, the onboarding and the home page, are a chunk each, because
the loader sends one of them (#1573). The loader fetches the one it chose
(`preloadLanding`), so the server renders it whole: a render that suspended
would send the page's empty fallback first and the page after it, where every
reader and crawler is meant to get one document. The route's `head` preloads
that chunk and what it imports, the way the root's does for the language's copy,
and hydration, which has no loader, waits on that preload.

The archive is never compiled into the client bundle, and `gate:archive` fails
if any of it gets there. Search, drawings and links follow the same rule. The
fog is an editorial promise, not access control: the social pictures above, a
shared link from someone further ahead, “Show anyway” and a record page opened
with no bookmark (drawn at the record's own first appearance) can all open an
entry early ([Security](#security), [Series and routing](#series-and-routing)).

## Relationship selections

`CharacterDossier.relationships` uses complete dated snapshots of at most five
people in editorial order. The server chooses the latest reached snapshot in the
reader’s source/unit and carries it forward without saga-based resets. Only its
selected people are projected; each retains their earlier reached history,
deduplicating unchanged consecutive wording. Removed people and future
selections contribute no cards, counts or placeholders. A later re-selection
restores the pair’s reached history. Both endpoints and each snapshot are gated
before names or text reach the client; perspectives remain directed.

Character pages in every series show reached relationships or omit the section
entirely, including while it loads. The cohort inventories account for every
archived One Piece and Hunter x Hunter character through authored selections or
documented deliberate omissions; characters filed later wait under `pending`
with the issue that will author them
(`docs/content-provenance/one-piece-relationships.json`,
`docs/content-provenance/hunter-x-hunter-relationships.json`). The Game of
Thrones inventory accounts for every archived character through authored
selections or documented deliberate omissions; a character filed later waits
under `pending` with the issue that will author it
(`docs/content-provenance/game-of-thrones-relationships.json`). Harry Potter’s
keeps the same account
(`docs/content-provenance/harry-potter-relationships.json`); a film reader gets
only the snapshots that name a film. No relationships are inferred. Character
archive-order navigation and nearby recommendations have been retired, and so
has the place page's previous and next stop; a place's map names the reached
places around it instead. The fruit rails remain.

The authoring contract and provenance requirements are in
[Contributing](../CONTRIBUTING.md#authoring-relationship-selections). Selection
and wording share the existing timeline; no separate client selection API
exists.

## Security

SSR security headers, including the per-request nonce CSP, are set in
`src/security-headers.ts`; static asset headers cannot protect SSR documents. On
the dev server only, the policy also admits `http://localhost:*` for
impeccable's live-mode helper; a production build drops the allowance. Server
functions use the CSRF middleware in `src/start.ts` and read progress from
request cookies, never a client-supplied bookmark.

Fog prevents accidental spoilers, not deliberate access: “Show anyway” reveals a
record by handle, and a record's own page, opened with no saved or trial
bookmark, shows it as it stands at its first appearance, or, told by one source
only, as that source's reader sees it at its own threshold (#1431). No content
or fog decision reads the `User-Agent`: a crawler and a person with no bookmark
are sent the same records, because answering a crawler differently is cloaking
(#1430). The one exception is layout: the places map and a region's map are
drawn upright for a phone (`Mobi` in the `User-Agent`, or `Sec-CH-UA-Mobile`,
with a `Vary` header; `servedOrientation` in
`src/routes/$series/$locale/places/-served.ts`, read by the places route and the
region route), never with more or less open. See
`src/lib/progress/requestBookmark.ts` and `pageReader` in
`src/server/archive/reader.server.ts`.

## Series and routing

All four series are open to readers. Hunter x Hunter files the verified Hunter
Exam coverage through episode 26 / chapter 43, including the manga's chapter-one
characters introduced later by the anime, the Heavens Arena characters and place
up to episode 34 / chapter 59 (#896), and Yorknew City through episode 58 /
chapter 119 (#900): the Nostrade household and bodyguards, the twelve Phantom
Troupe members, five Shadow Beasts, Zepile, Zenji, Noko (manga-only, #1702) and
five places. Greed Island recruitment (#1016) and arrival/training through
chapter 141 (#1017) add verified named characters and visited places, with
source-only records where the naming evidence reaches only one medium. Alliances
and the Bomber revelations through chapter 159 (#1018) add source-verified names
and visited places; the finale and the full candidate audit (#1019) close the
arc. Of the 31 candidates the audit left unnamed, #1032 files Michael, named at
the intercom in chapter 148 (manga-only), and records an owner-ruled exclusion
with the missing evidence for the other 30. Greed Island chronicles cover every
character filed through #1019 and returning characters’ events through episode
75 / chapter 185 (#906), preserving the records’ source restrictions. Chimera
Ant phase 1 (#1020) adds the opening survey team records, a Royal Guard and NGL.
Phase 2 (#1021), through episode 95 / chapter 222, adds the extermination team
and its students, the rest of the survey team, the NGL villagers, the King, the
other Royal Guards and the Squadron Leaders named so far, and eight visited
places, each at the first chapter and episode whose synopsis names it, with
source-only records where only one medium does. Phase 3 (#1022), through episode
109 / chapter 260, adds the Squadron Leaders, captains and soldiers named on the
road to the palace (Ikalgo, Meleoron, Welfin, Bloster, Flutter, Remora, Pell,
Bihorn), Komugi, Bizeff and Tsukuma, and four visited places, Meteor City at the
Troupe's visit in chapter 224 / episode 96 rather than at its earlier mentions.
Hagya keeps one record: the anime, which never says his manga name, opens it as
Leol at episode 106 (`Entity.episodeName`), and the manga gives the name in his
role at chapter 240. Phase 4 (#1023) covers the palace assault through chapter
298, adds Taragetter in the manga, and opens Peijin in the anime at episode 116.
Phase 5 (#1024) files the finale through chapter 318 and episode 136, with the
full cast reconciliation in the phase 5 inventory. The Chimera Ant Queen, left
out of the phases as a title, is filed for the ranks page (#1447), where she
holds the Chimera Ants' top seat. Chimera Ant chronicles (#910) cover all 46
newly filed characters and 17 returning characters through episode 136 / chapter
318, with 255 bilingual timeline entries and source-specific versions, plus four
for the Chimera Ant Queen (#2080). Election (#912) files named characters and
visited places through chapter 339 and episode 148, drawn in #913 with five
stages (three deaths, two ability reveals). Election chronicles (#914) add 91
bilingual stories for all 28 new characters and 15 returning characters, with
separate source restrictions for anime-only records and scenes, and a manga-only
item trade. Kakin (#916) is manga-only and files in five phases; phase 1 (#1134)
covers chapters 340–357 and phase 2 (#1135) chapters 358–370 and phase 3 (#1136)
chapters 371–383, phase 4 (#1137) chapters 384–400 and phase 5 (#1138) chapters
401–420, the last published. Phases 1 and 2 are drawn in #1154, with 22
manga-only stages through chapter 370 (eleven princes' Guardian Spirit Beasts,
four deaths, four returning records' reveals, Hisoka's return, and Chrollo's
disguise and its end); phases 3 and 4 are drawn in #1156, with 14 more stages
through chapter 400 (eight abilities first shown, five deaths or presumed
deaths, Kacho's with her beast taking her form, and Salé-salé's lost beast);
phase 5 is drawn in #1158, with 9 more stages through chapter 420 (four reveals
of identity or allegiance, two abilities first shown, and three deaths). Kakin
chronicles for chapters 340–370 (#1155) add 99 manga-only stories for the 45
characters filed there and 20 returning characters; all sit at episode 148, so
the home ledger and the uniqueness test key a story by its chapter as well.
Chapters 371–400 (#1157) add 120 more for the 40 characters filed there and 44
returning ones, and chapters 401–420 (#1159) 84 for the 22 filed there and 37
returning ones. #1141 files eight phase-1 names at the scenes the owner checked
(Nasubi at 340 through Nugui at 349), with their drawings and 11 stories, moves
Oito to 350 with a story there, and files the Kakin Empire at chapter 186,
manga-only. The candidates whose naming it left unverified are resolved by the
stack of #1142–#1144. #1142 files four phase-2 names (Woody at 359 through
Kurton at 361) and moves Bill, Vergei, Balsamilco, Hashito and Sakata to their
earlier naming scenes. #1143 files seventeen phase-3 names (Babimyna at 371
through Ridge at 383) and moves Cleapatro, Coventoba, Hinrigh and Morena to
their earlier naming scenes. #1144 files twelve phase-4 names (Salkov at 386,
ten of the guards at 389 and Connelly at 393), moves Kanjidol to 386, and adds
Luini's death at 393 and Theta's brand at 385 as stages. #2080 writes the
stories those twelve lacked (19, manga-only), with Noko's (manga-only, chapter
64), Michael's (manga-only, chapter 148) and four for the Chimera Ant Queen
through her death at 92 / 215, so every Hunter x Hunter character now has a
chronicle. Gyro is unanchored at 78 / 203. Silva, Killua's father, is named in
episode 24 but in chapter 95 in the manga, so his record is unanchored at 24 /
95 (#834), as is Chrollo, shown from chapter 71 but named in the episodes only
from 53 and filed at 54 / 71 (#900); Kikyo is named only in credits and
supplements, and Hishita only in chapter 329 (#912). Every Hunter Exam character
has a chronicle (#762); the Heavens Arena characters get theirs in #898. Records
are not added from unnamed appearances or supplemental names.

A Hunter x Hunter character's Nen type is a dated field of its own (`nen`,
`Series.features.nen`, #922), shown as a row of the character's facts in the
series' words. It opens only for a character the story has shown using Nen, as
"not yet known", and every entry is pinned to its true chapter, the first one
included, because it does not open at the record's gate. The Heavens Arena cast
is filed: Water Divination and Wing's lesson tell Gon's, Killua's, Zushi's,
Wing's, Hisoka's, Gido's and Kastro's types at chapter 60 / episode 35; Sadaso
and Riehlvelt stay "not yet known". Greed Island files its cast's in #2094:
Biscuit is told a Transmuter in the manga alone (chapter 158), and Binolt,
Genthru, Razor, Tsezguerra and the returning Kalluto stay "not yet known".
Chimera Ant files its first chapters' cast in #2095, through chapter 222: Water
Divination tells Rammot's (Enhancer) and Neferpitou's (Specialist) at chapter
198, Palm is told an Enhancer (chapter 200) and Shoot a Manipulator (chapter
212); Kite, Pokkle, Knov, Morel, Knuckle, Colt and Netero stay "not yet known".
#2146 files chapters 223–260: Zazan, Bonolenov, Pike (in the manga alone),
Flutter, Ikalgo, Meleoron, Cheetu, Shaiapouf, Hagya and Komugi stay "not yet
known", and so does Meruem, whose row is the anime's (episode 108). #2147 files
chapters 261–318: Menthuthuyoupi (112/267), Welfin (115/276) and Bloster
(118/279) open as "not yet known", and Meruem gets the manga's own "not yet
known" row at chapter 267, beside the anime's at episode 108. The Election files
its cast's in #2096: Killua guesses Leorio is an Emitter (chapter 326 / episode
141), and Gel, Gotoh, Illumi, Tsubone, Amane and Canary stay "not yet known".
Kakin files its first chapters' cast in #2097, through chapter 370, in the manga
alone: Sayird is told an Emitter (chapter 361), and Mizaistom and Saiyu (from
the Election's chapter 321, episodes 138 and 139), Marione, Golem, Vincent,
Bill, Musse, Tserriednich, Oito and Furykov stay "not yet known". #2162 files
chapters 371–383: Tserriednich is told a Specialist (chapter 376), and Babimyna,
Hanzo, Tuffdy, Benjamin, Camilla, Morena, Luini, Rihan, Yushohi, Shikaku and
Halkenburg stay "not yet known"; it also gives Melody her Yorknew row (episode
44 / chapter 77). #2173 covers chapters 384–420. Bill and Shikaku gain their
types at 388, Luini at 393, Morena at 408 and Furykov at 413. #2154 checked
every character with no row and files the seventeen left out, and moves Ging's
to Yorknew City (38 / 66) and Phinks's to chapter 90, the anime's staying at
episode 96. Only Squala (chapter 68) and Bille (chapter 394) are told a type, in
the manga.

Hunter x Hunter files the named personal Nen abilities shown in Heavens Arena
and Yorknew City at their own gates (#924), those of Greed Island (#2094,
#2154), those Chimera Ant first shows through chapter 222 (#2095), through
chapter 260 (#2146) and through chapter 318 (#2147), those of the Election
(#2096), and those Kakin first shows through chapter 370 (#2097), 383 (#2162)
and 420 (#2173), with the two the Election shows before Kakin names them.

A Nen ability is a record kind of its own (`ability`, #923), Hunter x Hunter's
answer to the devil fruits. It opens at its own threshold, where the story first
shows it, and keeps the Nen type the story has told by then
(`Features.abilities`, `abilityNenOf`); a type told later is not filed, and an
ability with none has no type row. Its users are read off the characters' dated
`ability` entries, like a fruit's eaters: each opens at the later of its entry
and the character, and a covered user is dropped rather than slotted, so no tile
or page counts one. Every entry is pinned to a chapter and opens no earlier than
its ability (`src/data/abilities.test.ts`), and a character's page links only
the abilities the reader has reached. The abilities page has a plate per Nen
type of the open abilities, a plate of the open ones with no type told, and one
fog band for every covered ability, so a band never says a covered ability's
type; an ability's own page is its stage and its reached users.
`hasPage(series, 'abilities')` follows `kinds.includes('ability')`, and Hunter x
Hunter declares the kind for its Heavens Arena, Yorknew City (#924), Greed
Island (#2094), Chimera Ant (#2095, #2146, #2147), Election (#2096) and Kakin
(#2097, #2162) abilities. The synthetic records in `src/test/abilities.ts` also
exercise the ability pages and their user gates.

Harry Potter is open to readers (#2588), filed in #2576: one wiki with three
bookmarks, the seven books, the eight films and the HBO show. It is the first
series with films (`BookmarkSeries.films`): a record or a dated step says after
which film it is safe (`revealedAtFilm`, `film`), and one with no film is never
sent to a film reader. A thing two of the three media tell names the one that
has not told it yet (`untold`), and no reader of that medium is sent it. It
files the first story, headed by its own `heading`: 25 characters, ten places
and the four houses, as factions. Every one of those characters has relationship
cards (#2585) and a chronicle (#2586). The people #2679 to #2682 add under it
have theirs from #2687 and #2688, those of the third story from #2744 and #2745,
those of the fourth from #2793 and #2794, and those of the fifth from #2824 and
#2825. The second story (#2674) has its two leads (#2677), its families, shops
and officials (#2679), Hogwarts’ staff and ghosts (#2680), the students (#2681)
and the creatures (#2682), each with its own drawing (#2683 to #2686). The third
(#2734) has its three leads (#2736), the wizarding world and Hogsmeade (#2738),
Hogwarts (#2739) and the creatures (#2740), each with its own drawing (#2741 to
#2743). The fourth (#2779) has its six leads (#2781), the World Cup (#2783), the
Ministry and the press (#2784), Hogwarts (#2785), the tournament (#2786) and the
last characters (#2787), each with its own drawing (#2788 to #2792). The fifth
(#2810) has its five leads (#2812), the Order and its headquarters (#2814), a
family and the portraits (#2815), the Ministry and the hospital (#2816),
Hogwarts (#2817) and the last characters (#2818), each with its own drawing
(#2819 to #2823). The sixth (#2852) is being filed: its five leads first
(#2854), then the Ministry, the press and the shops (#2856), Hogwarts (#2857),
names from the past (#2858) and the last characters (#2859). Until their
drawings (#2860 to #2863) its entries show a placeholder. What an earlier story
already names is filed with that story, in its `-later`, `-overlooked` or
`-omitted` module. Harry Potter files no arc page, rank or map. Its inventories
are `docs/content-provenance/harry-potter-first-story.md`, and
`harry-potter-second-story.md`, `harry-potter-third-story.md`,
`harry-potter-fourth-story.md`, `harry-potter-fifth-story.md` and
`harry-potter-sixth-story.md` beside it. The dial of its landing page offers
films as a third unit.

Game of Thrones is open to readers (#856), filed in #849: its description (the
show's seasons, the five books, the season 1 / first-book demo), its copy, its
red theme and its hub crown (#850). It files no arcs: each season module is
headed by its own `heading`, and a season with no record is left out of the
engine's sagas until its records land. A heading's drawing, keyed `season-N` in
`art/seasons.ts`, is the season's landmark, which the home page's frame draws
for the season the reader is in (#1601). Season 1 files the main cast of the
season and of _A Game of Thrones_ (#852): 63 characters, the six direwolves
among them, each gated where it appears and is named in each medium, with every
dated step pinned to both an episode and an absolute chapter; Ros, whom only the
show has, is `source: 'episode'`. #1006 adds the 60 recurring characters of
Winterfell, King's Landing, the Vale and the Riverlands, bit parts left out:
those only one medium names in the stage are `source`-only, and those the other
medium meets in a later season or book keep that later gate. #1007 adds 16 of
the Night's Watch and #1008 nine of Daenerys's storyline, by the same rules.
Season 2 and _A Clash of Kings_ (#1455) file by cast group: King's Landing and
the Blackwater (#1463) adds seven characters, one the show's alone and six the
books', drawn in #1470, and the stage's dated steps of eleven season-1
characters, kept in `season-1.ts`. Stannis, Renly and the stormlands (#1464) add
twelve, one the books' alone, three with the show's later gate, and Loras
Tyrell's stage-2 role steps. Robb's war, the Riverlands and Harrenhal (#1465)
adds nine, two the show's alone, four the books' and three both media's, with
the stage's steps of eight season-1 characters. Winterfell and the Iron Islands
(#1466) adds fifteen, seven the books' alone, Asha Greyjoy filed under the
books' name with the show's Yara as her `episodeName`, and the stage's steps of
Theon, Bran, Rickon and Osha. The Wall and beyond (#1467) adds twelve, seven of
them the books' alone, with drawn in #1474, and stage-2 steps on Jon Snow and
Samwell Tarly. Essos and Qarth (#1468) adds ten: two the show's alone, four the
books', and Xaro and the three dragons in both, the dragons' show gates past the
stage (#852). The owner's rulings of 2026-11-22 add Arstan Whitebeard, books
only, and move the book gates of Xaro and Pyat Pree from chapter 86 to 114;
Quaithe opens at 86, where she introduces herself (#1477). The ranks page's
Kingsguard (#2507) later adds Ser Preston Greenfield, the books' alone, at
chapter 92. The series opened before its drawings: Eddard, Jon, Daenerys and
Tyrion have their own, with seven stages: Eddard's death and Ice melted, Jon's
death, return and true name, and Daenerys's fire and death from the drawing
audit (#1292), the Winterfell household's are in `art/winterfell.ts` (#854),
with 25 stages after the drawing audit (#1285), the southern cast's are in
`art/south.ts` (#1051), with forty, sixteen of them the later looks and deaths
of #1286, eighteen from the drawing audit (#1287) and Gendry's lost helm
(#1716), and the Night's Watch's and Essos cast's are in `art/wall.ts` and
`art/essos.ts` (#1052), with twenty, four of them the deaths of Jeor, Aemon,
Alliser and Yoren from the drawing audit (#1290), six from the drawing audit
(#1296) and four those of Jorah, Irri, Doreah and Rakharo (#1292), and thirteen
more of the Watch's in `art/wall.ts` (#1295), with ten, the places' are in
`art/places.ts` (#1053), with sixteen stages for the damage and rebuilding later
seasons and books give (#1236), Blackwater Bay's burned fleet and the House of
the Undying burning among them (#1489), the northern household's are in
`art/north.ts` (#1054), with fifteen, twelve of them the deaths, Roose Bolton's
allegiance and Jeyne Poole's false identity from the drawing audit (#1288), the
Vale cast's are in `art/vale.ts` (#1055), with two, the King's Landing cast's
are in `art/court.ts` (#1056), with thirteen, twelve of them from the drawing
audit (#1289), and the Riverlands cast's are in `art/riverlands.ts` (#1057),
with ten: six of them the deaths later seasons and books give (#1242), and the
Blackfish's death, Jaqen's coin and Pod's axe from the drawing audit (#1290).
Every stage-1 and stage-2 character has its own drawing (the stage-2 casts in
#1470–#1475), and the drawing tests hold the series like any other. Its places
are the 23 a scene of the season or the book is set in (#853) and those both
name without visiting it (#1035: the North's five in #1248, nine of the
Riverlands, the Westerlands and the Vale in #1249, five of the south and the
seas in #1250, Essos's ten in #1251), and eight visited places #853 left out
(#1252), each filed in one of the realms, the Iron Islands, the Reach and the
seas among them, beyond the Wall or Essos, with no arc: `PlaceDossier.arc` is
optional, and an arcless series prints no arc row. Darry and six of #1252's
places are the book's alone, and the Kingswood the show's. The demo shows the
places the first ten episodes reach, and covers in its tail the four the show
first visits in later seasons. Its chronicles cover the Essos cast of the first
stage (#1360), 89 stories for 18 characters, the Night's Watch cast (#1363), 88
stories for 22, the King's Landing, riverlands and Vale cast (#1362), 228
stories for 65, and the Winterfell and northern cast (#1361), 160 stories for
39, in `records/season-1.chronicle.ts`: a story both media tell the same way
holds at an episode and a chapter, and one only a single medium tells, or tells
its own way, carries `source`, so it never reaches a reader of the other. Their
notes are in `scripts/chronicle-sources-got.mjs` (the fifth stage's in
`scripts/chronicle-sources-got-5.mjs`, the sixth's in
`scripts/chronicle-sources-got-6.mjs`, the seventh's and eighth's in
`scripts/chronicle-sources-got-7.mjs`), and the chronicle lede is the series'
own copy, since a story starts at an episode or a chapter. The second stage,
season 2 and _A Clash of Kings_ (episodes 11–20, site chapters 74–143), was
filed under #1455. `records/season-2.ts` holds its heading, the characters filed
by cast group above and, in `SEASON_2_PLACES`, the 15 places a scene of the
stage is set in (#1469), three of them the book's alone and the Garden of Bones
the show's, and the 11 places both media name in the stage and neither visits,
plus the Crag, which the show visits and the book only names (#1252), all filed
by #1476 with no one at them; the five places season 1 filed as named only and
the stage visits (Dragonstone, Pyke, the Gods Eye, Harrenhal, Qarth) keep their
records and take the visit as a dated `visits` entry. A character an earlier
season filed takes its new dated steps in that season's module, and the demo
stays at stage 1. The third stage, season 3 and _A Storm of Swords_ through
chapter 52, Arya XI (episodes 21–30, site chapters 144–196), was filed under
#1626 in `records/season-3.ts` and its `SEASON_3_PLACES`. Its Essos cast (#1639)
adds seven, two of them the books' alone, Grazdan mo Eraz filed under the books'
name with the show's Razdal mo Eraz as his `episodeName`, drawn in #1647, with
stage-3 steps on Daenerys and the show's on Barristan Selmy, and the season's
drawing, the Fist of the First Men. King's Landing (#1634) adds six characters:
Olenna Tyrell, Margaery's three cousins, the books' alone, and Oberyn Martell
and Ellaria Sand, whose show gates are in season 4 (#852), with the stage's
steps of six earlier characters. Every stage-3 character is drawn by its drawing
child (#1631): King's Landing in `court.ts` (#1642), Robb's war and the
Riverlands in `riverlands.ts` (#1643), Essos in `essos.ts` (#1647), Arya's group
in `brotherhood.ts` (#1644), the Jaime, Brienne and Harrenhal cast, Qyburn and
Steelshanks Walton, in `riverlands.ts` (#1645), the Wall and beyond in `wall.ts`
and `wildlings.ts` (#1646), the Dragonstone cast, Axell and Alester Florent and
Edric Storm, in `stormlands.ts` (#1648) and Bran's road and Theon, Myranda, in
`north.ts` (#1649). Robb's war and the Riverlands (#1635) adds ten characters,
five the books' alone, one the show's and four both media's, with the stage's
steps of three season-1 characters. The Wall and beyond (#1638) adds eleven
characters, eight of them the books' alone: Mance Rayder, Tormund and Orell,
Styr, Dalla, Val and Jarl from Mance's host, and Small Paul and three mutineers
of Craster's Keep, with the stage's steps of Jon Snow, Rast, Chett, Ygritte and
Gilly. Arya, the Brotherhood and the Hound (#1636) adds eight outlaws and their
allies, all the books' alone (Anguy is in the show but never named in the pages
read), with the stage's steps of seven earlier characters, drawn in #1644.
Jaime, Brienne and Harrenhal (#1637) adds two characters, one both media's and
one the books' alone, with the stage's steps of five earlier records.
Dragonstone (#1640) adds three, all the books' alone (Axell and Alester Florent,
Edric Storm), with stage-3 steps on Davos Seaworth. Bran's road and Theon
(#1641) adds Myranda, the show's alone, moves Ramsay Snow's show gate to episode
30, where his name is first said, and adds the stage's steps of Bran, Osha and
Theon, Bran's passing beyond the Wall keeping its later book chapter (#852). The
stage's places (#1630) are the 13 a scene of the stage is set in: Astapor and
Yunkai in both media, ten the book's alone, and the Nightfort, which the show
visits and the book only names (#1252), and the 7 both media name and neither
visits, each with its own drawing; Harrenhal, the Fist of the First Men,
Craster's Keep, the Dreadfort and Flea Bottom take the stage's changes as dated
`visits` entries, and Harrenhal, the Fist, Astapor and Yunkai a drawing stage,
and Maidenpool a books-only one. The stage's drawing audit (#1667) redraws
Castamere as a ruin and Meereen as its Great Pyramid, and adds Meereen's taking
and the show's bombardment of it, Last Hearth overrun in the show, Missandei
freed, Brienne's empty stand in the show, Theon's escape, and Steelshanks
Walton's book gate at 181. The fourth stage, season 4 and the book's chapters
53–81, Tyrion VI to the epilogue (episodes 31–40, site chapters 197–225), was
filed under #1739 in `records/season-4.ts` and its `SEASON_4_PLACES`. The
heading's drawing, the two swords made from Ice, is in `art/seasons.ts`, and
`game-of-thrones/archive.ts` leaves a season's heading drawing out of the
archive until the season files a record. King's Landing (#1747) adds Taena
Merryweather, the books' alone and the stage's first record in the books, with
the stage's steps of Tyrion Lannister (accused, condemned and fled), Tommen
(king), Margaery Tyrell and Bronn; Joffrey's, Tywin's and Shae's deaths were
filed with their season-1 records.

Dorne's visitors (#1748) file no record of their own: they step Oberyn Martell
(judge at Tyrion's trial, then his champion) and Ser Gregor Clegane (the queen's
champion), and give Qyburn the queen's service at episode 40, which the books
tell only in Cersei II of _A Feast for Crows_ (site chapter 233, #852).

The Eyrie (#1749) adds Oswell Kettleblack, the books' alone, with the stage's
steps of Sansa Stark (fled and hidden in the Vale as Alayne, by medium), Petyr
Baelish and Lysa Arryn (wed), and Marillion (accused, in the books); Lysa's
death was filed with her season-1 record. Lothor Brune waits for stage 5, where
a quote first names him.

Arya and the Hound (#1750) file no record of their own either: Arya Stark leaves
the Hound and boards a ship bound for Braavos at episode 40 and site chapter
218, which ends her captivity. Sandor Clegane's fate at that pair and the deaths
of Polliver and the Tickler at the inn were filed with their earlier records;
Rorge and Biter stay the books' alone (#1490).

Brienne, Pod and Jaime's road (#1751) file no record of their own either: they
send Brienne of Tarth to find Sansa at episode 34 and chapter 216, with the
books' arrest between Jaime VII and IX, start Podrick Payne's road with her,
which the books tell in Brienne II of _A Feast for Crows_ (site chapter 235,
#852), and turn Steelshanks Walton's escort back to the Dreadfort.

Essos and Meereen (#1754) add Oznak zo Pahl, the books' alone, with the stage's
steps of Daenerys Targaryen (ruling Meereen), Jorah Mormont (banished) and Ser
Barristan Selmy (in Daenerys's service, in the books). Arstan Whitebeard keeps
his own record, and a books-only role step at site chapter 201 says who he is
(#1619). Hizdahr zo Loraq, Brown Ben Plumm and Meereen's petitioners wait for an
explicit naming signal.

The Dreadfort (#1753) files no record of its own: its new names are given by a
lawful source only past the stage. It legitimises Ramsay Snow as Ramsay Bolton
at episode 38 and chapter 216, gives Theon Greyjoy the name Reek, Game of
Thrones' first `epithet`, and his embassy to Moat Cailin, and gives Myranda
Ramsay's bed and House Bolton in the show. Ramsay and Theon keep the id and name
they open with.

The Wall and beyond (#1752) adds Karl Tanner, the show's alone and the stage's
first record in the show until #2601 filed Sally at 33; Coldhands and Cotter
Pyke, the books' alone; the Three-Eyed Raven, filed under the books' "three-eyed
crow" with his show name for an episode reader and his book gate in _A Dance
with Dragons_ (#852); and Mag the Mighty, filed in `records/season-3.ts` because
his book gate is stage 3's. It steps Mance Rayder (captured), Tormund (captured,
in the show), Val and the Lord of Bones (captured, in the books), Jon Snow (held
in an ice cell in the books, Lord Commander at site chapter 223 and episode 42),
Alliser Thorne (acting Lord Commander, in the show), Janos Slynt (a brother at
Castle Black), Gilly, and Bran's party at Craster's Keep and in the cave. Styr
stays the books' alone: no line read says his name on screen.

The stage's places (#1743) add the Saltpans, where the books' Arya finds her
ship, and three places both media name and neither visits, each with its own
drawing: Naath, Barrowton and Sunspear, the last in the new region Dorne.
Meereen (reached and taken), Mole's Town (raided), Castle Black and the Wall
(attacked) take dated `visits` entries beside their earlier drawing stages;
Braavos and Craster's Keep (raided and burned, with a drawing stage) take
show-only ones, and the Fingers a books-only one.

The stage's drawing audit (#1779) redraws Karl Tanner's cup plainly as a skull,
the three-eyed crow's roots as a throne, Oznak zo Pahl's scales, Barrowton's
barrow, Tommen's crown and Arstan's sword. It splits Mag the Mighty's death into
the show's shut gate and the books' wrenched one, and adds show-only deaths at
their gates for Lommy, Mandon Moore and Amory Lorch, and Barristan Selmy's sword
back on its rack in the show at episode 23.

The fifth stage, season 5 and the whole of _A Feast for Crows_, prologue to
chapter 45 (episodes 41–50, site chapters 226–271), was filed under #1834 in
`records/season-5.ts` and its `SEASON_5_PLACES`; _A Dance with Dragons_ (site
chapters 272–344) waits for stage 6. The heading's drawing, the Titan of
Braavos, is in `art/seasons.ts` and stayed out of the archive until the season
filed its first record (#1835). The King's Landing group (#1842) files records
in both media: the High Sparrow at episode 43 and chapter 262, and eight
book-only members of Cersei's court from chapter 233, so the heading opens in
both. Its inventory is
`docs/content-provenance/game-of-thrones-season-5-kings-landing.md`. Paxter
Redwyne (242, books only) is filed later with the Iron Throne's ranks (#2506),
master of ships from 326.

The Dorne group (#1843) files Doran Martell and Obara Sand in both media
(episode 44, chapter 228), Areo Hotah (46, 228) and Tyene Sand (63 / 228,
`unanchored`, #2599); Trystane Martell in the show alone (46); and Arianne
Martell and Nymeria Sand (228) and Gerold Dayne (247) in the books alone. Its
drawings are in `art/dorne.ts` (#1851). `dorneRedrawn` stages Doran's pact (49 /
266, the books') and his chair (51, the show's), Areo Hotah's longaxe (51),
Trystane's sword (51), Obara's spear (62) and Tyene's daggers (63), each show
stage the show's alone. Its inventory is
`docs/content-provenance/game-of-thrones-season-5-dorne.md`.

The Braavos group (#1844) files Arya's people in the city: the waif (book-only,
chapter 248), the captain Ternesio Terys (book-only, chapter 232) and Brusco
(episode 49, chapter 260, `unanchored`, a different man in each medium). It
steps Arya through the temple to her blindness (42 / 232 to 50 / 260), and gives
Jaqen, Meryn Trant and Mace Tyrell their show-only steps in Braavos. Its
drawings are in `art/braavos.ts` (#1852), with Arya's costume as a shellfish
seller and its end (48 / 260, 50 / 260) among her stages in `art/winterfell.ts`.
Its inventory is `docs/content-provenance/game-of-thrones-season-5-braavos.md`.

The Winterfell group (#1846) files Walda Frey (episode 45; book chapter 304,
Reek III of _A Dance with Dragons_, a later threshold kept) and Lothor Brune
(book-only, chapter 236). It steps Sansa through Petyr's plan by medium: the
books' match with Harrold Hardyng at 267, the show's wedding to Ramsay at 46,
ordered at The Prince of Winterfell (309). Theon (43 / 309, 50 / 323) and
Stannis's march (45 / 314) keep their book pins past the stage, and the Vale
lords get their book steps of Alayne I. Its drawings (#1854) are Walda's in
`art/north.ts` and Lothor's in `art/vale.ts`, with Marillion's end in the books
(chapter 249) among the Vale's stages. Its inventory is
`docs/content-provenance/game-of-thrones-season-5-winterfell.md`.

The Meereen group (#1847) files Hizdahr zo Loraq in both media, at episode 44
and at chapter 274, _A Dance with Dragons_' Daenerys I, a later book threshold
kept (#852). Daenerys's season-5 story is _A Dance with Dragons_' in the books,
so its shared steps on Daenerys, Hizdahr and Drogon keep their book pins there
(302, 324), and the show-only steps of episodes 49 and 50 are ordered by the
chapters those episodes adapt. Hizdahr's drawing is in `art/essos.ts` (#1855);
its one stage is his show-only death at 49, ordered at 324. Its inventory is
`docs/content-provenance/game-of-thrones-season-5-meereen.md`.

The Wall group (#1845) files Olly (episode 43) and Denys Mallister (episode 42)
for the show, and for the books Xhondo (chapter 252), the novice Pate (chapter
226), Archmaester Marwyn and Alleras (chapter 271). It steps Sam and Gilly as
they leave the Wall for Oldtown (50 / 231) and Sam at the Citadel in the books
(271), gives Aemon and Dareon their book-only steps on the voyage, and Alliser
Thorne and Tormund their show-only ones. Its drawings are in `art/wall.ts`
(Olly, Denys Mallister) and `art/oldtown.ts` (Sam's road to Oldtown) (#1853);
its stages are Xhondo's ruined cloak (261, the books') and Olly's and Alliser
Thorne's daggers at the mutiny (50), the show's alone. Its inventory is
`docs/content-provenance/game-of-thrones-season-5-wall.md`.

The road group (#1848) files no new record: the show's slaver and buyer are
named only in the credits and the synopses, and the books' road is _A Dance with
Dragons_'. It steps Tyrion from Pentos to the slave market (41 to 47), and Jorah
from the day he seizes Tyrion (43), each step whose book side is in _A Dance
with Dragons_ kept at that chapter (277 to 319), so a book reader at 271 still
sees Tyrion a fugitive. From episode 48 the show's alone: Tyrion becomes
Daenerys's adviser and helps run Meereen, Jorah fights in the great pit and
rides out with Daario, and Varys joins Tyrion at 50 (48 to 50). Varys vanishes
from the Red Keep (41 / 229), and in both media he is off the council once
Qyburn replaces him (42 / 243). Its inventory is
`docs/content-provenance/game-of-thrones-season-5-tyrion-and-varyss-road.md`.

The Riverlands and Iron Islands group (#1849) files Euron Greyjoy in both media
(episode 55, chapter 244, `unanchored`; the show's later threshold kept, #852),
and for the books Hyle Hunt and Nimble Dick (chapter 240) and Genna Lannister,
Emmon Frey and Daven Lannister (chapter 259). It steps Brienne, Podrick and
Catelyn through the Brotherhood's capture by medium, Jaime, Edmure, Brynden,
Jeyne Westerling and Addam Marbrand through the siege of Riverrun, and Asha and
Victarion through the kingsmoot; every book step past the stage's episodes is
ordered by the episode whose "In the books" list names its chapter. Its
inventory is
`docs/content-provenance/game-of-thrones-season-5-riverlands-and-iron-islands.md`.

The stage's places (#1838) add the places a scene is set in and one that both
media name and neither visits, each with its own drawing and a point on the map:
the House of Black and White and the Water Gardens in both media; Hardhome in
the show alone until stage 6 (#1984) opens its books' side at Jon VIII (311);
Castle Stokeworth in the show alone; in the books alone Pebbleton, Hammerhorn,
Old Wyk and Ten Towers in the Iron Islands, Duskendale, Hayford, Sow's Horn and
the Whispers in the Crownlands, Shandystone and the Greenblood in Dorne, the
Shield Islands and the Quiet Isle; and, named only, the Rhoyne. Braavos takes a
shared visit, Volantis and Valyria show-only ones, and Oldtown, the Citadel and
Sunspear books-only ones. Its inventory is
`docs/content-provenance/game-of-thrones-season-5-places.md`.

The sixth stage, season 6 and the whole of _A Dance with Dragons_, prologue to
epilogue (episodes 51–60, site chapters 272–344), was filed under #1937 in
`records/season-6.ts` and its `SEASON_6_PLACES`. It finishes the books; seasons
7 and 8 are later, show-only stages. The heading's drawing, a weirwood heart
tree, is in `art/seasons.ts` and stayed out of the archive until the season
filed its first record (#1938). The stage's chronicle notes are in
`scripts/chronicle-sources-got-6.mjs`.

The stage's places (#1941) add the places a scene is set in for the first time,
each with its own drawing and a point on the map. Season 6 names none of the new
places it visits on screen, so all nine are the books' alone: Ghoyan Drohe,
Chroyane, Selhorys and Volon Therys down the Rhoyne, Sisterton on the Three
Sisters, Raventree Hall and Pennytree in the Riverlands, the Isle of Cedars and
Griffin's Roost. Its inventory is
`docs/content-provenance/game-of-thrones-season-6-places.md`.

The search for the places both media only name (#2110, under the owner's ruling
in #2074) files none: season 6 names on screen only the Jade Sea and Castle
Cerwyn among places no stage has filed, regions and places inside a filed place
aside, and no chapter of _A Dance with Dragons_ names either in a Place row or a
synopsis. The same inventory lists each candidate with its reason.

Its King's Landing group (#1945) files the first characters, Unella in both
media and the books' Robert Strong. Unella is the show's first season-6 record,
so the heading opens for show readers at episode 51; #1946 draws them, with the
High Sparrow's death and Cersei's crowning, both the show's alone.

Its Wall group (#1947) files six records, all the books' alone, from Jon's
chapters: Wun Weg Wun Dar Wun and Leathers (311), Alys Karstark, Sigorn and Ser
Patrek of King's Mountain (321) and Gerrick Kingsblood (341); #1948 draws them,
with Patrek's death and Olly's hanging as stages. Black Jack Bulwer (300, books
only) is filed later with the Night's Watch ranks (#2508), dead at 303. It steps
Val and Cotter Pyke in the books, and in the show Jon's return to House Stark
and his crown, Edd's command of Castle Black, Davos's and Tormund's service with
Jon, Melisandre's banishment and Olly's hanging. Its inventory is
`docs/content-provenance/game-of-thrones-season-6-wall.md`.

Its Braavos group (#1953) files Lady Crane, the show's alone (55, ordered at
344); #1954 draws her, with her death (58) as a stage. It steps Arya's role in
both media: her sight given back (53 / 317), the books' acolyte (336), and in
the show the actress she is sent to kill, her break with the temple, her return
to her name and her revenge at the Twins. Its inventory is
`docs/content-provenance/game-of-thrones-season-6-braavos.md`.

Its Winterfell and North group (#1949) files three records of each medium's
alone. The show's are Wolkan (51), Harald Karstark (53) and Lyanna Mormont (57).
The books' are Wylla Manderly (301), Barbrey Dustin (304) and Arnolf Karstark
(284). #1950 draws them in `north.ts`, with Walda's and Harald's ends in the
show and Arnolf's pact with the Boltons in the books. It steps the Bolton
household, Sansa, Brienne, Theon, Rickon and Osha in the show, and in the books
Jeyne Poole's road from Moat Cailin to Stannis's camp, Davos and Robett Glover
at White Harbor, Lord Wyman, Asha's capture and Stannis's march. The check of
the earlier records (#1985) adds the held-back steps and first visits to five
northern places. Its inventory is
`docs/content-provenance/game-of-thrones-season-6-north.md`.

Its group beyond the Wall (#1951) files the show's Night King, and steps Bran,
Benjen, Coldhands and the three-eyed crow; #1952 draws the Night King and the
crow's show-only death. Its inventory is
`docs/content-provenance/game-of-thrones-season-6-beyond-the-wall.md`.

Its Meereen group (#1955) files Khal Moro, the show's alone (51, ordered at
344), and three records the books have alone: the Tattered Prince (297), Skahaz
mo Kandaq (295) and Quentyn Martell (278), all four drawn by #1956. In the show
it steps Daenerys's captivity among the Dothraki and her return at their head,
Tyrion as her Hand, Varys's errand to Westeros, Jorah's search for a cure,
Daario's charge in Meereen, Grey Worm and Missandei at her side again and the
Greyjoys' alliance; in the books, Ser Barristan as the queen's Hand, Hizdahr's
arrest and Jhogo as a hostage. Its inventory is
`docs/content-provenance/game-of-thrones-season-6-meereen.md`. The waiting pins
of the earlier seasons (#1988) add, in the books, Ser Barristan's Queensguard
(274), Daenerys's wedding to Hizdahr (315) and his reign without her (327 and
342), Daario as a hostage (322) and Grey Worm on the ruling council (342); in
both media, the Dothraki finding Daenerys (50 / 343); and Meereen's two sieges
as visits.

Its group on Tyrion's road (#1957) files ten records, all the books' alone:
Griff, Haldon and Duck (280), Lemore (294), Young Griff (296), the widow of the
waterfront (299), Moqorro (305), Yezzan zo Qaggaz (319), Ben Plumm (329) and
Harry Strickland (333); #1958 draws them in `art/road.ts`, with Griff's true
name (290), Yezzan's death (332) and Moqorro's new robe (335) as stages. A
person the books first show under another name keeps that name and id; who it is
comes as a dated step. It steps Tyrion and Jorah into the Second Sons in the
books (329 and 338). Its inventory is
`docs/content-provenance/game-of-thrones-season-6-tyrions-road.md`. The waiting
pins of the earlier seasons (#1989) add, in the books, Tyrion's capture in
Selhorys (294) and two visits to Volantis (278 and 299); the show's own visit
(43) is now ordered at 294.

Its Riverlands and Iron Islands group (#1959) files no new record: no quoted
line read names the show's septon Ray or the books' Hoster Blackwood. It steps
Theon, Yara, Jaime, Bronn, Brienne, Brynden Tully, Walder Frey and Sandor
Clegane in the show, and in the books Jaime and Brienne through Jaime's one
chapter (320) and the report of Cersei I (326). Its inventory is
`docs/content-provenance/game-of-thrones-season-6-riverlands-and-iron-islands.md`.
The check of the earlier records (#1990) rewords Euron's opening role to hold
after his crowning, steps Edmure in the show (58 and 60) and Rolph Spicer,
Harwin and Bronn in the books (270, 161 and 262), and adds the siege and the
surrender of Riverrun as visits in both media.

Its Dorne and Reach group (#1961) files Randyll Tarly, in season 2 where his
book gate falls (56 / 96); #1962 draws him, with Doran's, Areo's and Trystane's
deaths in the show as stages. In the show it steps Ellaria's rise in Dorne with
Obara and the deaths it brings, Olenna's alliance, and Sam's and Gilly's road by
Horn Hill to the Citadel; in the books, the errands Prince Doran gives the Sand
Snakes and Ser Balon's hunt for Gerold Dayne. The check of the earlier records
(#1991) adds the show's first visits to Horn Hill (56), Oldtown and the Citadel
(60), and rewords Myrcella's shared role at 49 / 310. Its inventory is
`docs/content-provenance/game-of-thrones-season-6-dorne-and-the-reach.md`.

The seventh stage, season 7 (episodes 61–67), was filed under #2548 in
`records/season-7.ts` and its `SEASON_7_PLACES`. It is the first stage past the
books, so every record and step it files is the show's alone
(`source: 'episode'`), with chapter 344 only to order it, and so are its
chronicles (#2763). The heading's drawing, a ship at sea, is in `art/seasons.ts`
and stayed out of the archive until the season filed its first record (#2549).
Every record is the show's, so its heading is too: a book reader never meets it,
and chapter 344 stays season 6's.

The stage's places (#2551) add the one place season 7 first visits and names:
the Dragonpit, named by a soldier in episode 61 and visited at the summit of
episode 67, with its own drawing and a point on the map. Casterly Rock,
Highgarden and Eastwatch, filed as named only, take their first visits (63, 63
and 65) as show-only `visits` entries. Its inventory is
`docs/content-provenance/game-of-thrones-season-7-places.md`.

Its Dragonstone group (#2555) files no new character. Qhono and Harrag, its only
unfiled named characters, stay pending: no page read shows either name said
aloud or in a caption. Its inventory is
`docs/content-provenance/game-of-thrones-season-7-dragonstone.md`.

Its King's Landing group (#2558) files no new character either. Tycho Nestoris,
its only unfiled named newcomer, stays pending: no page read shows his name said
aloud or in a caption. Its inventory is
`docs/content-provenance/game-of-thrones-season-7-kings-landing.md`.

Its Oldtown and Citadel group (#2564) files no new character either; Weyland is
filed later as a named corpse (#2601, below). Ebrose, its only unfiled newcomer
seen in more than one episode, stayed pending there; #2655 files him at 73,
where Sam names him (below). Its inventory is
`docs/content-provenance/game-of-thrones-season-7-oldtown.md`.

Its Beyond the Wall group (#2567) files no new character. The wight hunt's and
Eastwatch's named characters, the Night King and Viserion are filed already; the
garrison, the hunt's captured wight and the White Walkers of 66 and 67 have no
name of their own. Its inventory is
`docs/content-provenance/game-of-thrones-season-7-beyond-the-wall.md`.

Its Winterfell and North group (#2561) files Ned Umber at 61, where Jon calls
him forward to swear fealty, and Lyanna Stark and Rhaegar Targaryen at 67, where
Bran names them both as Jon's parents and sees their wedding. #2562 draws them
in `art/north.ts`: Ned's shield and sword, Lyanna's crown of winter roses and
Rhaegar's silver hair. Season 7's Winterfell and North chronicles (#2767) give
Ned Umber his story and name the season's leads, so `coverage.json` waives only
Lyanna's and Rhaegar's stories. Its inventory is
`docs/content-provenance/game-of-thrones-season-7-north.md`.

Its war in the south group (#2570) files Dickon Tarly at 62, where he gives
Jaime his name at Cersei's court, with his death at 65. #2571 draws him in
`art/oldtown.ts` beside his father: the Tarly standard, burnt from 65. The
season's chronicles come with #2763; until then `coverage.json` waives his
stories and the leads no story names. Harrag and three of the Lannister soldiers
Arya meets stay pending. Its inventory is
`docs/content-provenance/game-of-thrones-season-7-south.md`.

Two named corpses (#2601) follow the owner's ruling that a corpse named on
screen counts as a character. Weyland, the maester the archmaester names over
his body at the Citadel, opens dead at 61. Sally, the farmer's daughter Arya and
the Hound meet in season 4, is filed in `season-4.ts` at 33, where her father
names her, with her death at 61, where the Brotherhood find her body. #2565
draws Weyland in `art/oldtown.ts`, his body under a sheet with a maester's
chain, and #2568 draws Sally in `art/riverlands.ts`, a pot of rabbit stew that
is cold and empty from 61. With them no record showed the placeholder bust any
more, and `PERSON` was removed until the eighth stage. `coverage.json` waives
Weyland's stories under #2763; #2605 wrote Sally's season-4 story.

Its sweep (#2550) adds season-7 steps, the show's alone, to 23 characters filed
earlier, with drawing stages for Obara's death (62) and Randyll's (65). The
stage's factions child (#2573) tags Lyanna and Rhaegar with their birth houses.

The eighth and last stage, season 8 (episodes 68–73), is being filed under #2631
in `records/season-8.ts` and its `SEASON_8_PLACES`. Like season 7 it is the
show's alone (`source: 'episode'`), with chapter 344 only to order it, and so
are its chronicles (#2763). The heading's drawing, snow over Winterfell, is in
`art/seasons.ts` and has been in the archive since the season's first record
(#2632, #2647).

Its Winterfell group (#2639), Winterfell before the battle (68–70), files no new
character. Qhono, Teela and Fergus, its only unfiled named newcomers, stay
pending: no page read shows their names said aloud or in a caption, and Teela's
comes only from the subtitles, transcripts and credits. Its inventory is
`docs/content-provenance/game-of-thrones-season-8-winterfell.md`. Its chronicles
(#2771) are returning characters' stories at 68 and 69, in the modules that
first filed them; they name every season-8 lead, so `coverage.json` waives no
`leadsNamed`. Episode 70 is the Long Night's (#2772).

The stage's places (#2635) file no new place: every place season 8 shows is
already filed (Last Hearth as named only, the rest visited earlier), inside a
filed place, a road, or never named on screen (the Sunset Sea), so
`SEASON_8_PLACES` stays empty. Last Hearth, filed as named only, takes its first
visit (68) as a show-only `visits` entry in `season-3.ts`. Its inventory is
`docs/content-provenance/game-of-thrones-season-8-places.md`.

Its Long Night group (#2643), the battle of Winterfell (70), files no new
character. Martha, the episode's only First, is first named in 72, so the road
south and the fall (#2651) files her. Qhono dies in the battle with his name
said in no episode, as far as the pages read show. Its inventory is
`docs/content-provenance/game-of-thrones-season-8-long-night.md`.

Its King's Landing group (#2647), episodes 68–72, files the season's first
records, and so its heading, page and cast row: Eddie (68), a Lannister soldier
named in a woman's speech as burned by Drogon, and Alanna (72), a named corpse
(#2601) whose husband searches for her during the battle for the city. Each is
the show's alone, drawn in `art/court.ts`. Craya, Dirah and Nora stay pending:
no page read shows their names said aloud or in a caption, only in narration and
the credits. Harry Strickland stays the books' record alone. When filed, the
cast row (`LEADS_BY_SEASON['season-8']`) held the Winterfell, Long Night and
King's Landing groups' leads, all returning. Its inventory is
`docs/content-provenance/game-of-thrones-season-8-kings-landing.md`.

Its sweep (#2633) adds season-8 steps, the show's alone, to 29 characters filed
earlier, with drawing stages for the deaths of Ned Umber (68), Lyanna Mormont
and the Night King (70). The inventory is
`docs/content-provenance/game-of-thrones-season-8-earlier-records.md`.

Its road south and the fall group (#2651), episodes 71–72, files Martha, show
only, at 72 ("The Bells"), where Varys says her name on Dragonstone. #2652 draws
her in `art/south.ts`, Varys's songbird on a winter branch. Willa and Sarra, the
Winterfell feast's newcomers of 71, stay pending: their names come only from the
credits. It adds Varys and Missandei to the cast row. Its inventory is
`docs/content-provenance/game-of-thrones-season-8-road-south.md`.

The stage's stale-card sweep (#2634) rewords 93 season-7 cards on 39 owners that
season 8 makes untrue, each in a show-only snapshot at the episode that changes
it. Its inventory is
`docs/content-provenance/game-of-thrones-season-8-stale-cards.md`. A second
sweep (#2692) does the same for the cards from before season 7: 36 of them, on
31 owners. Its inventory is
`docs/content-provenance/game-of-thrones-season-8-older-cards.md`.

Its aftermath group (#2655), episode 73 ("The Iron Throne"), files Ebrose, show
only, at 73, where Sam names the archmaester at the small council; he was seen,
unnamed, at the Citadel from 61. #2656 draws him in `art/oldtown.ts`, his
history shut under a maester's chain; with Martha drawn, no record shows the
placeholder bust, and `PERSON` is gone from `art/index.ts`. The Prince of Dorne
and Lord Une, the episode's Firsts, are omitted: the show never says a name for
either. It adds Bran, Tyrion and Sansa to the cast row. Its inventory is
`docs/content-provenance/game-of-thrones-season-8-aftermath.md`.

The stage's factions child (#2659) tags Eddie with House Lannister, and adds the
season's changes of side for returning characters: Gendry joins House Baratheon
(71); at 73 Brienne and Podrick join the Kingsguard, Jon goes back to the
Night's Watch, and Samwell and Bronn leave their sides for King Bran's service.

Public metadata in `src/lib/progress/series.ts` holds cookies, ranges, seasons,
demo bounds, features and themes, without archive records. Pass the series to
bookmark conversions; shared code must not assume One Piece.

The registry separates all filed series (`SERIES` / `filedArchiveOf`, for tests,
gates and scripts) from reader-accessible ones (`OPEN_SERIES` / `archiveOf`). A
filed but closed series is announced by name, serves no archive and has no
sitemap entries. Shared engine and server modules use the registry rather than
importing a series directly. Optional slices are declared through features;
`hasPage` governs page availability, navigation and sitemap membership;
`readsPage` narrows the links to what a reader at a bookmark gets (below).

Arc pages (#1997) are one generic route each series declares
(`features.arcPages`, open for One Piece since #2000, Hunter x Hunter since
#2001 and Game of Thrones' seasons since #2002): `/{series}/{locale}/arcs`, the
open arcs saga by saga and every covered one in one fog block, and `/arcs/{id}`,
an arc's page. Every arc record has one, and no two of a series start together
in a unit. Game of Thrones files no arc record. Each of its seasons has a page
under its heading's id (`SeriesArchive.seasonPages`). The page opens at the
season's first episode in the show's table and runs over that season's episodes,
so season 5 is episodes 41–50. Its heading opens there too: a season heading's
episode is the table's (`headingEpisode`, #2065), its chapter its first
record's. A season page is show material: a book reader's copy (`~/data/source`)
has none, so the index and every season page are a 404 for that reader, and no
handle stands for one. A reader with no bookmark keeps them, gated in both units
as on every page he lands on: the index opens season 1, whose bands open to the
demo's end. Season pages come after the records in the handle table, so no
record's ordinal moves. A season lists the places first seen in it, since the
series files places under no arc. `arcTableOf` (`src/data/arcs.ts`) holds each
arc's saga and its stretch in each unit, from its start to the point before the
next arc, once per copy of the archive; the pages
(`src/server/archive/arcs.server.ts`) gate a few dozen arcs per request, and the
sitemap reads the same table. The table also answers which arc is at a point in
a unit (`at`, over `route`, every arc the unit tells, saga headings included;
the later of two that start together), for the home page, a record's debut, the
filler guide and the saga dialog. The arc pages are linked where a reader meets
arcs (#2003): the bar, after Places ("Arcs", "Seasons"); the home's fold, under
the arc it names ("Arc page"); a record's debut, whose arc name goes to its
page; and the welcome block. Every link names an arc already in the page,
reached by the reader, so its page is open to them. Whether a reader gets arc
pages at all is decided in the browser, from the public description and the
bookmark (`readsPage` in `src/lib/progress/series.ts`, read through
`useReadsPage`): Game of Thrones declares `arcPages: 'show'`, so a book reader
gets no link, the debut keeps the season's shelf on the characters page, and an
arc address is the plain 404. `src/server/archive/arcLinks.test.ts` holds that
answer to the server's copy. An arc page's title names the index too
(`arc.pageTitle`, "Enies Lobby | Arcs | One Piece"), because most arcs share
their name with a place, whose page the name alone titles (#2000). A saga that
holds one arc under its own name (each of Hunter x Hunter's, and One Piece's
Wano) is named neither on the index nor on that arc's page (#2001). An arc one
source alone tells (Hunter x Hunter's Kakin, manga only) is absent for a reader
of the other, as any record of one source: the index does not count it and its
address is the arc's not-found page. With no bookmark its page is drawn in
chapters at its own first appearance, and the sitemap lists it. An open arc's
page also lists what first appears in it (#1998): the characters whose threshold
lies in its stretch (`debutsIn`, the query a record page's debut asks too, with
no cap), the places filed under it, and the devil fruits or Nen abilities first
named or shown in the stretch, each counted in the reader's unit. Each list is
split at the bookmark and every covered entry of all three is one fog block. A
covered arc's page has no bands, and "Show anyway" lifts its header alone. The
bands come apart from the page (`loadArcBands`, awaited beside `loadArc`): with
no bookmark the header stands at the arc's own first appearance, and the bands,
the stories below them included, at the demo's end once the demo has reached the
arc in both units; past the demo, and for an arc one source alone tells, at the
arc's own first appearance (owner, 2026-12-13, #2043). The banner then says how
far the bands open (`visitor.arc`). Under the bands come the chronicle stories
told in the arc (#1999): every story the reader has reached whose gate lies in
the stretch, in the reader's unit, in story order; in a series with films, where
a film or an episode opens several chapters at once, the chapter breaks the tie
(`inTellingOrder`, #2586). Stories several chronicles file at the same gate
under the same `event` key (#2046), or without one the same English title, are
one event, sent once with every character whose chronicle tells it: the first
story filed is the one shown, and the subjects stand in the order filed. So
stories that share a title and gate must be one scene, with one shared text or a
group pinned in `SAME_SCENE_GROUPS` in `src/data/archive.test.ts` (#2136), and
stories that share a key must be one scene at one gate. The key never leaves the
server. The home page gathers its stories, and ranks its cast, by the same rule
(`eventsOf`, #2244, #2245). Markers resolve as on a character's chronicle. The
first five come with the page and the rest through `loadArcStories` on the
reader's click. A covered story is in no list and no count, as on a character's
page, so the fog block counts the bands alone.

Factions (#2005) are records of kind `faction`, whose id is the group's: the one
its members' affiliation entries tag (`Affiliation.factions`) and its body of
power has. `src/data/factions.test.ts` holds that the record's name is the
group's label and that no tag and no body opens before it. Hunter x Hunter files
eleven (#2020, `records/factions.ts`), five of them also bodies of power; its
rulings are in [the inventory](content-provenance/hunter-x-hunter-factions.md).
One Piece files every group but `independent`: the first 31 (#2006), with
[an inventory](content-provenance/one-piece-factions.md) of their own, and each
saga's in `<saga>.factions.ts`, as
[the East Blue's](content-provenance/one-piece-factions-east-blue.md) (#2009),
[the Alabasta saga's](content-provenance/one-piece-factions-alabasta.md)
(#2010), [the Skypiea saga's](content-provenance/one-piece-factions-skypiea.md)
(#2011),
[the Water Seven saga's](content-provenance/one-piece-factions-water-seven.md)
(#2012),
[the Thriller Bark saga's](content-provenance/one-piece-factions-thriller-bark.md)
(#2013),
[the Summit War saga's](content-provenance/one-piece-factions-summit-war.md)
(#2014),
[the Fish-Man Island saga's](content-provenance/one-piece-factions-fish-man-island.md)
(#2015),
[the Dressrosa saga's](content-provenance/one-piece-factions-dressrosa.md)
(#2016), [the Wano saga's](content-provenance/one-piece-factions-wano.md)
(#2017), [the Egghead saga's](content-provenance/one-piece-factions-egghead.md)
(#2018), [the Elbaph saga's](content-provenance/one-piece-factions-elbaf.md)
(#2019) and
[the Whole Cake Island saga's](content-provenance/one-piece-factions-whole-cake.md)
(#2420). Both open the pages (#2022, #2008). Game of Thrones files eighteen:
eleven houses, two sworn bodies and five other bodies, with gates and drawings
and the tags of all six stages and seasons 7 and 8
([its inventory](content-provenance/game-of-thrones-factions.md), #2024); each
stage tags their members (#2026 to #2031, #2573, #2659), and its pages are open
(#2032), worded "factions" because seven of the eighteen are no house. Filing
and opening are separate: a series lists `faction` in its `kinds` with its first
record, and `features.factionPages` opens `/{series}/{locale}/factions` and
`/{series}/{locale}/factions/{id}`, the link in the bar, the links from a
character's facts and the sitemap entries. The index sends the open factions and
one fog block, up to the end of the demo with no bookmark. (`features.factions`
is something else, the fruit album's faction view.) `factionMembers`
(`src/server/archive/factions.server.ts`) is the one reader of a faction's
members at a bookmark. Current: the latest affiliation entry reached tags the
group, or the character holds a seat of it by their own page's rule
(`seatsHeldBy`: a body that has ended seats no one). Former: whoever was and no
longer is, and the `deceased`; `presumed-dead` moves nobody, and a later status
other than `deceased` moves the dead back. Former too: whoever an entry tells
had already left (`Affiliation.formerFactions`), from that entry's gate on and
through the later ones. A tag or a seat of the group makes them current again
for as long as it lasts. Before that gate they are in no list and under no tile,
and the fruit album does not read the field. Covered: a character not reached
yet whose membership opens with their own record. One who joins, or is revealed,
later is absent from every list and count until then, since a covered tile's
threshold would tell who it is about. One whose record opens in several factions
at once is covered in one alone (`homeOf`), since the same handle and threshold
on two pages would tell that somebody is in both: the faction that opens last in
the reader's medium, on a tie the first in the order of the tags. The archive
fixes that choice, not the bookmark, so until that faction opens the character
is on no page and in no count. With no bookmark the medium is the episode. A
page sends its covered members only from two up, whoever else is listed
(`factionBands`): a single threshold under a faction's name would date its next
member. A faction's page is built as an arc's: the stage, a generic page under
fog whose "Show anyway" lifts the stage alone (`liftFaction`), and the members
apart (`loadFactionBands`, `reads: 'band'`), drawn with no bookmark at the
demo's end once the demo has reached the faction, else at the faction's own
first appearance; the banner says how far (`visitor.faction`). It lists the
current members, the former ones and one fog block, and draws no band for an
empty list. One Piece's and Game of Thrones' pages with nobody at all say so in
a line to a reader with a bookmark (`faction.nobody`), the same whether or not a
member is still to come: Game of Thrones' Iron Bank lists nobody at any point.
It links the faction's section of the ranks page when the series has one and it
lists the faction for the same reader (`powerPage`); Game of Thrones' factions
link theirs once their body is filed (#2506–#2509). The drawings past the first
few of each band come through `loadDrawings`, except with no bookmark past the
demo, where that call would not send the page's (#2385). A character's facts
link the factions they belong to now that the reader has opened (`factionLinks`,
the same rule): the affiliation line itself when it is a faction's name and
nothing more, else a row of their own; a seat leaves out its body's name when
that body is the one faction linked.

Content routes are `/<series>/<locale>/…`; `/<locale>` is the hub and hosts
legal/privacy pages. Unknown series and locales return 404. A 404 without a
route's own not-found page, and a record route of a section its series does not
declare, is drawn by `NotFoundPage` (`src/routes/-fallback.tsx`): in the series'
shell under `/<series>/<locale>`, where the root still reads the series for the
bookmark provider, and in the shared shell elsewhere. A render error below a
locale layout is drawn by `ErrorPage` in that layout's shell. An error in a
locale layout itself, a series' included, falls back to the shared shell. An
error in the root (its guard, the bookmark provider or that shared shell) is
`RootError` in `src/routes/__root.tsx`: the document, a heading, a sentence and
a reload link, with no bar or footer and without the dictionary. Legacy
locale-first content routes redirect under `/one-piece` before bookmark
parameters are read. `src/start.ts` handles shared-link bookmarks, legacy cookie
migration and the `/` redirect (cookie, then country, then `Accept-Language`)
before loaders. A link to a series page sets the bookmark: `?ep=650` for an
episode, `?s=2&ep=3` for an episode in a season, `?ch=1044` for a chapter, or
`?film=3` for a film on a series that has films. Links on the root, legal and
privacy pages set no bookmark. The link replaces the bookmark the reader had, so
a link from someone further ahead can open entries they have not reached.
`src/server.ts` is the Worker entry: it adds a `Link` header for the stylesheet
and the fonts the root route preloads, which Cloudflare replays as a
`103 Early Hints`.

### Chronicles

Hunter x Hunter and Game of Thrones must give every character a chronicle. One
Piece must give one to every arc lead (`leads.ts`, `archive.leads`) and to every
character who holds a seat on the Ranks page at any point (`features.power`);
its bit parts may go untold (owner, 2026-12-16, #2073). The `chronicle` rule of
`src/data/coverage.test.ts` holds both, and a gap is waived by character in
`docs/content-provenance/coverage.json` with the issue that fills it.

Game of Thrones' chronicles of seasons 7 and 8 (episodes 61–73) are the show's
alone, at their episode and at chapter 344, which only orders them, so a book
reader at 344 meets none (owner, 2027-01-01, #2763, reversing #2075).
`records/season-7.chronicle.ts` and `season-8.chronicle.ts` hold the new cast's
stories, which `chronicled` in `records/saga.ts` hands to each dossier; a
returning character's stay in the module that first filed them. Their notes are
in `scripts/chronicle-sources-got-7.mjs`. Until a season's stories are written,
`coverage.json` waives its gaps under #2763.

### Bookmark sync

A reader can keep one bookmark per series on several devices (#1560). "More
devices?" in the bookmark dialog ties the device to a record in Workers KV and
shows a link, `/<locale>/sync#<id>`, as a QR code and a copy button. The id is a
random UUID kept in the `zs_sync` cookie; it works as a bearer secret and never
goes in a path or a query string, which Workers Logs keep. The record,
`sync:<id>`, holds each series' bookmark cookie string, written with a one-year
`expirationTtl`.

`src/server.ts` runs `syncedFetch` (`src/server/sync/request.ts`) around Start.
It answers `POST /_serverFn/sync` (`create`, `push`, `read`, `join`; the
bookmarks and the id come from the request's cookies, only `read` and `join`
name an id in the body). On a full page load (`Sec-Fetch-Dest: document`) of a
synced device it reads the record, replaces each bookmark cookie in the request
before Start sees it, sets the same cookies on the response, and writes any
bookmark cookie the response sets (a shared link's) to the record. Server
functions and assets pass untouched. A synced device's save is pushed before the
pages are re-read (`BookmarkProvider`). Every page carries only the cookie check
(`src/lib/progress/synced.ts`); the endpoint client, the QR view, the QR encoder
and the copy (`src/i18n/dictionaries/sync.ts`) load in lazy chunks. A series
cleared on one device is kept as an empty value, so the others drop that cookie
on their next load; a joining device fills it with its own. A save is listed in
the session cookie `zs_sync_pending` before its push and comes off only once the
record has it: a full load that finds a listed series writes this device's value
to the record instead of reading the record's over it. Every value is checked
with `parseBookmark` on the way in and out, and a store that fails is skipped.
All of it talks to `SyncStore` (`src/server/sync/store.ts`); `kv.ts` is the only
module that knows the store is KV.

## Social pictures

An open record page's head points `og:image` at a wide card
(`/og/<series>/<locale>/<id>.png`, 1200×630: drawing, name, one line, site
name). Its JSON-LD and its sitemap entry point at a square icon
(`/og/<series>/<id>.png`, 600×600). A covered record page and every other page
of a series show that series' card (`/og/site/<series>/<locale>.png`: its hub
emblem, its name, a bookmark ribbon with placeholder tiles under fog after it,
and chips for what else follows the bookmark), and the hub's pages that carry
social tags show the hub's (`/og/site/<locale>.png`, with every open series'
tile); `siteImage` names them. `npm run og:images` draws every picture in
Chrome, on the developer's machine, once every face its text is set in has
loaded; it stops when one does not, rather than draw it in a fallback face
(#2476). They are committed under `public/og/` and served as static assets, so
the Worker never draws one. Each picture uses the record's first drawing, never
a redrawing, and prints the name and one line of the page a link preview fetches
with no bookmark (`pageReader`, drawn at the record's first appearance in both
media): a character's epithet, else its role; a fruit's type; an ability's Nen
type, else its kind; a place's form and region; a ship's or a faction's kind;
where an arc or a season runs (#2038), not its saga, whose name can tell what a
later arc holds. No word of a name is ever broken in two, except a compound at
its hyphen: a long one shrinks the name. So a card says what the page's title
says, the record's own name where the anime names it otherwise (Hagya, not Leol,
which the manga gives only at chapter 240), and `scripts/og-images.test.mjs`
holds the two equal for every such record and every record of one source only,
whose page and card are its source's reader's at the record's threshold. Re-run
the script after changing a record, a first drawing, a layout, a hub emblem, a
theme, a series' name, the site cards' words or a font. It draws only what
changed. `scripts/og-images.test.mjs` fails while a picture is missing, stale or
orphaned.

## Localization

Use `useT()` for shared dictionary keys and `useSeriesT()` for common series
keys. Feature-specific keys use `useSeriesT('<series>')`, guarded against
`undefined`, or `useSeriesOnlyT('<series>')` in components exclusive to that
series. Shared dictionaries contain no series-specific prose. Series
dictionaries stay server-side and reach only the relevant pages; Italian keys
are typed against English. A series' copy goes to every page at every bookmark,
so gated names do not belong in it: One Piece's faction labels live in
`src/i18n/dictionaries/one-piece/factions.ts` and reach a page only as the name
of an open faction record, on the faction pages and in a character's links to
them, with the fruit album group an open eater stands in, or, once a body of
power is met and one of its seats is held or vacant, as that body's name on the
ranks page and on the seat links of a character who holds one of its seats
(`seatsHeldBy`). Hunter x Hunter's group names live in
`src/i18n/dictionaries/hunter-x-hunter/groups.ts` and reach a page the first way
or the last. Game of Thrones' house and body names live in
`src/i18n/dictionaries/game-of-thrones/groups.ts` and reach a page the first way
or the last (#2032, #2505). These tables are a series' `groups` in the registry
(`src/data/series/index.ts`), read through `groupLabel`
(`src/server/archive/printed.server.ts`). One Piece's seas' names live in
`src/i18n/dictionaries/one-piece/seas.ts` and reach the places page only for the
regions its open stops open on the map ([Places map](#places-map)), and a
place's page or peek for its own sea. The shared dictionary is one chunk per
locale: the root route awaits the copy of the address's language in `beforeLoad`
(`localeOfPath`), for a locale route's page and for the not-found page of an
address no locale route matches, and the router awaits it before hydrating, so a
page downloads its own language only. The document's head preloads that chunk,
so it downloads beside the entry and not after it (#1575): Start's manifest
holds only static imports, so the build names the chunk (`preloadedChunks`,
`vite.config.ts`) and the root route's `head` reads it (`preloadChunk`,
`src/lib/chunks.ts`). What renders above a locale route (`<html lang>`, the
shared shell of a not-found page) reads the language from the root's context,
which lands with that copy, never from the router's location, which moves when a
navigation starts. A chunk that fails to load reloads the page once per tab and
address (a `sessionStorage` flag; without storage, no reload); a hovered link's
preload never reloads. If it fails again, a page that is hydrating deliberately
stays as the server rendered it, while a client-side navigation shows the root's
own error page, which needs no dictionary. The privacy notice
(`src/i18n/dictionaries/privacy.ts`) and the legal page's own copy (`legal.ts`,
beside it) ship with the legal page alone. Copy rules live in the
[tone-of-voice skill](../.claude/skills/tone-of-voice/SKILL.md).

## Places map

A series with `features.worldMap` (One Piece, Game of Thrones;
`src/lib/progress/series.ts`) draws a world map on its places page and on each
place's page. One engine draws every map (`SeaChart*`, `PlaceMap`,
`seaChartModel.ts`) and reads nothing of a series but its world, a `MapWorld`
(`src/components/mapWorld.ts`), one of two kinds:

- A `StaticWorld` carries its own regions, decor and route to the browser: One
  Piece's (`src/components/maps/one-piece/`), whose sea names its copy ships
  anyway. Its opening rule, `regionsFor` in `src/lib/view/chart.ts`, is read by
  the world and the archive alike.
- A `ServerRegionWorld` carries only the box, the fog's end, the season tints
  and the framing; its type forbids regions and decor, since a region's id or
  outline tells a reader where the story goes. Game of Thrones' is one
  (`src/components/maps/game-of-thrones/`).

Hunter x Hunter has no map for now (owner, 2026-12-01, #1732, #1733): its places
page is the index alone.

**Loading.** Each world is a chunk of its own (`WORLDS`,
`src/components/maps/index.ts`), so a reader downloads their own series' world
only. The places routes' `beforeLoad` (`beforePlacesLoad`, `places/-world.ts`)
loads it on the server and on a navigation, and the router's `hydrate` hook
before a places page hydrates. The head links the chunk as a `modulepreload`
(`withWorldPreload`; `MAP_CHUNKS`, `src/lib/chunks.ts`), as it does the
dictionary (#1575). A failed load is not cached and reloads the page once per
tab and address under its own flag (`zs-map-reloaded:`,
`src/lib/reloadOnce.ts`); a hovered link's preload never reloads.

**What the server sends.** A place's point stays on the server (`chartPointOf`
on the archive; Game of Thrones' in
`src/data/series/game-of-thrones/map/points.ts`) and leaves with an open stop
only. The archive's `regionsFor` opens the regions of the reached places'
`region` words; on Game of Thrones each word opens itself. For a server-region
world, `regionShapesFor` returns the polygons and label points of those regions
and no other (`namedRegionsOf`, `src/server/archive/places.server.ts`), each
named from the series' own place words for the reached places: `wordsOf` on the
places page, `regionNamesOf` (`printed.server.ts`) on a place's page. The sea
(`the-seas`) is named in the index's region picker and never drawn, because its
outline would trace every coast. One Piece's payloads carry no `regions`: its
names come from `seasOf`.

**A routeless world.** Game of Thrones' world has no `route`, so the engine
draws no leg, tail or origin. A covered place gets no stop on the map, only the
count under it, and the roving focus moves between open stops alone
(`SeaChartStops.tsx`). A place's map frames the place and its region's label
point, not its neighbours in the story (`placeFrame`); a sea place is framed
alone. With no route there are no stops to count, so the maps number places in
the series' own words: `useChartWords` on the places page (the stop labels, the
peek, the map's label and the count under it), `useBandWords` on a place's page.
Each series' copy words the number as `place.order`: One Piece's "Stop N of M",
"Place N of M" for Hunter x Hunter and Game of Thrones (#2076).

**What a place's map leaves out.** On a server-region world, a place's page
sends the part of the map its frame shows and no more (`inFrame`,
`placePage.server.ts`, #2394): the open places in the frame, and the open
regions whose bounds reach it, whole. The server and the browser read the frame
from one function (`placeFrame`, `src/lib/view/map.ts`), and the map never zooms
or pans, so nothing outside it can come into view. A margin of a tenth of the
frame's width keeps the edge of a dot that stands just outside, at any screen
width. That page and the places index send each outline as path data, not as
points: the hydration data writes a point as an object. A region's page keeps
the points, which the browser moves into its stretch. `placeFrame.test.ts` holds
the framed map to the whole one: all that shows is sent, and nothing the whole
map lacks. That the rest is left out is checked by size alone, on `winterfell`
and `pennytree`.

**The names on a place's map.** On a world with a route the reached stops in the
frame are named by the places page's own layout (`StopNames`), the page's own
first. A name with no clear place left that would cover one before it is left
out, and its place keeps its dot (#2408). A map that would leave out the stop
just before or after the page's own is laid again by how many stops away each
place is. The places page's chart, which zooms, writes every name. The layout
reads the reached stops and the frame alone, never a dot under fog.

Its boxes are in `rem`, and the browser measures the map in text pixels
(`useFrameWidth`), so a map at 200% text is laid out as one half as wide
(#2454). The server sends two layouts, a phone's for the usual text and for
200%, and a container query shows the one for the room there is until the
browser has measured the map, or for good with JavaScript off. Under 17.75rem
the names are drawn over the dots, since few spots are clear of them. On both
kinds of map the page's own dot is drawn after every other (#2416).
`PlaceMap.test.tsx` checks every open place and how many names each map leaves
out. On a routeless world the server chooses the names that fit and sends them
with the map (`names`, `fitNames` in `placeNames.server.ts`, #2402): the page's
own place always, then the regions, then the other places nearest first, each
right beside its dot; a place with no room keeps its dot alone. A name is chosen
when it stands clear of every other name and dot at every width the map is drawn
at, worked out from the length of its letters, so nothing is measured or chosen
in the browser, on hydration or with JavaScript off. The payload holds ids and
offsets: the words stay on the sent places and regions. A page with no `names`,
from an older server during a deploy, names every stop as a route's map does.

The page's own name with no room beside its dot stands at the nearest clear
spot, with a line to the dot. A region's name lies under the dots and moves
inside its region to cover fewer, never the page's own. CSS container queries in
`rem` do the rest: more names from 27.5rem, and under 17.75rem (a very narrow
map, or large text) the page's own name alone, on one line along the map's edge,
its letters smaller where the map is narrower than the name.
`placeNames.test.ts` checks every open place, in both media and languages.

**Region pages.** A world may set two flags (`mapWorld.ts`); only Game of
Thrones' sets them (owner, #1921). `placeNames: 'region-only'` writes no place's
name on the world map, no "you are here" and no season: only the regions' names,
while each place keeps its point, its peek and its label for a screen reader.
`regionPages: true` makes each drawn region's name a link (`RegionLinks`,
`SeaChartRegions.tsx`) and its outline a pointer's target (`SeaWorld`'s
`onRegion`), both to `/$series/$locale/places/regions/$region`; places sit above
both, and a pan that ends on an outline sends no click (`useHands`). The places
index's region headings link there too. The page (`regions/$region.tsx`,
`loadRegion`, `regionPage.server.ts`) is read as the places page is
(`reads: 'list'`, `pageReader` with no id): with no bookmark it is drawn at the
demo's end, so every region the places page links opens, for a first visit from
search and a crawler too, and a region word is never taken for a record's id. It
draws the region alone: the server sends that region's outline
(`namedRegionsOf`), its reached places (`stopOf`) and the stretch the map frames
(`crop`, `cropAround` in `src/lib/view/map.ts` over the outline, the label and
the places), and the browser draws that stretch as a world of its own
(`regionChartOf`, `src/components/regionChart.ts`) with `placeNames: 'places'`,
which names every place and leaves out "you are here" and the season. Fog fills
the rest of the stretch, and the page counts no place under fog: a covered place
carries no region, and a count per region would say how many places it still
holds. Under the map is the places index for that region alone. A region the
reader has not reached in their medium, the sea, which has no outline, and a
word no region has all answer the same `null`, so the not-found page is byte for
byte the same; a series whose world sets no `regionPages` answers 404 in the
route's `beforeLoad`. The sitemap lists a region's page in both locales where it
opens with no bookmark (#1933): `regionPagesOf`
(`src/server/seo/sitemap.server.ts`) reads the same rule from the archive, since
a route's chunk may load no projection, and `sitemap.test.ts` holds it to
`regionPage`. `regionPage.test.ts` pins each region at its first place's gate
and one bookmark earlier, in both units and locales, and the #993 sweep holds
what the page draws to the one region it sends.

**Cost.** Label placement is the map's costliest step. The server places names
for the orientation it serves only (#781): `namesOf` (`seaChartNames.ts`) reads
each orientation's scales on demand and keeps a placement by what it reads
(#779). `scalesOf` (`chartLabels.ts`) and `layoutLabels` (`chartLabelLayout.ts`)
are optimised and must give exactly the output of the plain algorithms:
`src/test/slowLabelLayout.ts` keeps the old layout as the reference their test
compares against.

**Spoiler contract.** No region, name, point or outline leaves the server before
the reader reaches a place in it, in their own unit, and a place one medium
alone has is absent for the other's reader. A covered place sends its handle,
kind and two thresholds. In `src/server/archive/`, `places.test.ts` pins each
region at its first place's gate and one bookmark earlier, in both units and
locales; `thronesMapPoints.test.ts` pins the points and the place pages; and the
#993 sweep in `payloads.test.ts` holds what the browser draws to what the server
sent. Only `game-of-thrones/archive.ts` imports the geometry
(`map/regions.test.ts`).

## Extending the archive boundary

- Describe a new server function once, as an entry of `ENDPOINTS` in
  `src/server/archive/payloads.server.ts`: its input (`src/server/inputs.ts`),
  the bookmark it reads (`reads`), its projection, whether it answers with
  `plain`, and the ids or handles the sweep asks it with (`keys`). Then add its
  wrapper to `src/server/api.ts`: one literal
  `createServerFn().validator(...).handler(...)` that serves the entry, because
  Start's compiler needs one per export. The sweep, the dump and the JSON
  round-trip checks read the same entry. A new entry goes at the end of the
  table, after the deployed ones, so One Piece's sweep and dump stay byte for
  byte: `loadArcs`, `loadArc` and `liftArc` (#1997), then `loadArcStories`
  (#1999), `loadArcBands` (#2043), and `loadFactions`, `loadFaction`,
  `loadFactionBands` and `liftFaction` (#2005), are the last.
- Register new prose outside a series' `records/` in its `EXTRA.prose` entry in
  `scripts/archive-gate.mjs` and in `textsOf` in `src/data/leaks.test.ts`, using
  the page's actual gate.
- The ranks page (`/{series}/{locale}/ranks`, `/power` until #1194, which
  `movedPageRedirect` in `src/lib/legacyRedirect.ts` answers with a 301 that
  keeps the query for every series with the page) draws the bodies of power. One
  Piece, Hunter x Hunter and Game of Thrones have it (`Series.features.power`).
  Hunter x Hunter's opened before its first body was filed (owner, #1442), and
  #1443 to #1447 file its bodies one by one: a reader sees a body once a seat of
  it is held or vacant, so with no bookmark the demo's end shows the Hunter
  Association's Chairman (#1443), and before a body opens the page says nothing
  is open. Game of Thrones' opened the same way, with no body (#2505); #2506 to
  #2509 file its four. The Iron Throne and its small council (#2506) and the
  Lords Paramount (#2509) are groups of the ranks page alone, each with a label
  and no faction record, so neither has a faction page. A holding, a seat's
  `told` or a body one medium alone tells carries `source` (`Dated.source`), as
  an affiliation step does: its gate carries it (`withFeatures`), so a reader of
  the other medium never reaches it and the holder before it stays, on the ranks
  page and on the holder's own page. A holding's source may only agree with its
  seat's and its body's (`soleSource`). `bodyFaults` in `src/test/power.ts`
  holds each medium's holders in their own order, so the show and the books may
  change a seat at different points; `powerMedia.test.ts` pins both sides. The
  bodies live one per module in `src/data/series/<folder>/power/`, listed in the
  order of the page in `src/data/series/<folder>/power.ts`. Seat titles are a
  word or two, so `scripts/archive-gate.power.mjs` looks for each module by its
  longest hyphenated holder id of 9 or more characters, or, when it seats none,
  by its longest English seat title of 12 or more, or, when no `value: '`
  appears anywhere in it (the Ten Dons, #1446), by its longest description, the
  same string as its description canary; a module with none of these is refused.
  `descriptionCanaries` adds a second canary per module, its longest quoted
  sentence of 60 or more characters, so every body needs a description of that
  length; `power/` is therefore left out of the prose-module test in
  `archive-gate.test.mjs`, which asks every other prose module to be an extra.
  `leaks.test.ts` scans each title as kind `seat` at the later of its body's
  gate and its seat's `told`, and each version of a body's `description` (one to
  three, a turning point each, shown under the body's name) as kind `about` at
  the later of the body's gate and its own; the page sends the latest one the
  bookmark reaches, in its medium. A version may name its own group, and another
  faction only where `leaks.test.ts` lists the pair with its reason (the Zodiacs
  in the Hunter Association's, the Phantom Troupe in the Ten Dons', One Piece's
  great powers in one another's); it names no other record. A character's page
  lists the seats they hold now (`seatsHeldBy` in
  `src/server/archive/power.server.ts`), read through the same `holderOf` as the
  ranks page, less a body that has ended; each links to its body's section
  (`powerAnchor`, `#ranks-{body}`). The page lists a body only once a seat of it
  is held or vacant at the bookmark; a body met with every seat under fog sends
  nothing, and `fogged: true` alone puts one line at the end of the page, with
  no count and no place in the order. `powerSweep.test.ts` runs the leak sweep
  over both, and holds the two equal, at both sides of every dated change of
  every body.
- New series need a registry entry and text kinds in `src/test/series.ts`.
  Follow an existing series for archive and copy wiring.
- Client code consumes `src/lib/view` types, never archive modules. ESLint,
  payload sweeps and `gate:archive` protect this boundary; keep all three.
- A server function's projections load with the function, never with a route.
  `gate:archive` walks the static imports of every runtime chunk of the server
  build except Start's server-function chunks (`?tss-serverfn-split`) and fails
  if one reaches such a chunk, `src/server/archive/`, `serve.server.ts`,
  `copy.server.ts` or `sources.server.ts`. It reads a chunk's modules from the
  line Rolldown writes before each (`//#region <id>` before Rolldown 1.4,
  `// <id>` since) and its source map's `sources`, because Rolldown gives some
  modules no region of their own. So every reached chunk but Start's virtual
  ones needs a readable map (`environments.ssr.build.sourcemap` in
  `vite.config.ts`); a missing or unreadable one leaves the gate unusable.

For verification commands and delivery rules, use
[CONTRIBUTING.md](../CONTRIBUTING.md#checks).

## The archive in numbers

Regenerate with `npm run docs:counts` after changing archive counts. `gate:docs`
checks this block, so a lost record, chronicle, redrawing, affiliation or status
step, linked origin or visit shows as a changed line. Other dated fields (role,
epithet, bounty and the like) are counted only as part of the timelines row.

<!-- Generated by `npm run docs:counts` from the archive. Do not edit by hand. -->

### `one-piece`

| Thing                     | Count                                                   |
| ------------------------- | ------------------------------------------------------- |
| Records                   | 860                                                     |
| Characters                | 539                                                     |
| Devil fruits              | 128                                                     |
| Factions                  | 115                                                     |
| Bodies of power           | 15, with 119 seats                                      |
| Arcs, places, ships       | 33 · 43 · 2                                             |
| Saga modules              | 12, plus one for the devil fruits                       |
| Line drawings             | 860, one per record, plus 478 redrawings of 267 records |
| Chronicle stories         | 1924, for 353 characters                                |
| Dated timelines           | 3012                                                    |
| Affiliation steps         | 1204                                                    |
| Status steps              | 947                                                     |
| Origins that link a place | 120                                                     |
| Later visits to places    | 14                                                      |

### `hunter-x-hunter`

| Thing                     | Count                                                   |
| ------------------------- | ------------------------------------------------------- |
| Records                   | 515                                                     |
| Characters                | 333                                                     |
| Nen abilities             | 120                                                     |
| Factions                  | 11                                                      |
| Bodies of power           | 5, with 61 seats                                        |
| Arcs, places              | 7 · 44                                                  |
| Saga modules              | 7                                                       |
| Line drawings             | 515, one per record, plus 195 redrawings of 128 records |
| Chronicle stories         | 1076, for 333 characters                                |
| Dated timelines           | 1724                                                    |
| Affiliation steps         | 512                                                     |
| Status steps              | 440                                                     |
| Origins that link a place | 11                                                      |
| Later visits to places    | 10                                                      |

### `game-of-thrones`

| Thing                  | Count                                                                                   |
| ---------------------- | --------------------------------------------------------------------------------------- |
| Records                | 504                                                                                     |
| Characters             | 348                                                                                     |
| Factions               | 18                                                                                      |
| Bodies of power        | 4, with 27 seats                                                                        |
| Places                 | 138                                                                                     |
| Saga modules           | 8                                                                                       |
| Line drawings          | 512, one per record and 8 for the seasons' headings, plus 315 redrawings of 226 records |
| Chronicle stories      | 3422, for 341 characters                                                                |
| Dated timelines        | 1766                                                                                    |
| Affiliation steps      | 445                                                                                     |
| Status steps           | 677                                                                                     |
| Later visits to places | 54                                                                                      |

### `harry-potter`

| Thing             | Count                                                                                 |
| ----------------- | ------------------------------------------------------------------------------------- |
| Records           | 523                                                                                   |
| Characters        | 430                                                                                   |
| Factions          | 4                                                                                     |
| Places            | 89                                                                                    |
| Saga modules      | 6                                                                                     |
| Line drawings     | 529, one per record and 6 for the seasons' headings, plus 62 redrawings of 51 records |
| Chronicle stories | 1266, for 360 characters                                                              |
| Dated timelines   | 1846                                                                                  |
| Affiliation steps | 545                                                                                   |
| Status steps      | 455                                                                                   |

<!-- End of the generated counts. -->
