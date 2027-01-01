<p align="center">
  <img src="docs/media/hero-banner.svg" alt="Zero Spoiler: a gold bookmark cuts a row of entries. Luffy, Gon and Eddard are drawn before it; the entries after it are under fog." width="900">
</p>

<h1 align="center">Zero Spoiler</h1>

<p align="center">
  <strong>The wiki without spoilers for One Piece, Hunter x Hunter, Game of Thrones and Harry Potter.</strong>
  <br>
  Set a bookmark at the last episode or chapter you reached. Every entry after it stays under fog.
</p>

<p align="center">
  <a href="https://zerospoiler.app/en"><strong>Open the wiki</strong></a>
  ·
  <a href="CONTRIBUTING.md">Contribute</a>
  ·
  <a href="docs/architecture.md">How it works</a>
</p>

<p align="center">
  <a href="https://github.com/cosimochellini/zero-spoiler/actions/workflows/ci.yml"><img src="https://github.com/cosimochellini/zero-spoiler/actions/workflows/ci.yml/badge.svg?branch=main" alt="CI"></a>
  <a href="https://github.com/cosimochellini/zero-spoiler/releases/latest"><img src="https://img.shields.io/github/v/release/cosimochellini/zero-spoiler?sort=semver&display_name=tag&label=release" alt="Latest release"></a>
  <a href="https://github.com/cosimochellini/zero-spoiler/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22"><img src="https://img.shields.io/github/issues/cosimochellini/zero-spoiler/good%20first%20issue?label=good%20first%20issues&color=7057ff" alt="Good first issues"></a>
  <a href="LICENSE-SCOPE.md"><img src="https://img.shields.io/badge/software_license-MIT-informational" alt="Software license: MIT"></a>
  <a href="https://fallow.tools/docs/explanations/health/"><img src="https://raw.githubusercontent.com/cosimochellini/zero-spoiler/badges/badge.svg" alt="Fallow health score"></a>
</p>

## Same page, two bookmarks

Look up one character on a normal wiki and the sidebar tells you who dies and
who betrays whom. Here you set a bookmark, and every entry after it is under
fog, with its name, drawing and text left out.

| Bookmark at episode 45                                                                                                                                                  | Bookmark at episode 650                                                                                                                                                                   |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| <img src="docs/media/fog-before.png" alt="One Piece's main characters at episode 45: nine are drawn and named, and the 27 after them are one block of fog" width="420"> | <img src="docs/media/fog-after.png" alt="The same crop at episode 650: the entries under fog are open, named and drawn, and six of the first nine show their later drawings" width="420"> |

The fog is not a blur in the browser. The server leaves entries under fog out of
the page you receive. The
[architecture notes](docs/architecture.md#fog-on-the-server) show it on the live
site.

## What's inside

- **One Piece**, from the first episode to the latest arc: about 540 characters,
  130 devil fruits and 40 places. The Ranks page shows who holds the ranks in
  about fifteen groups, such as the Emperors and the Marines. When filler is
  close, the landing page warns you, and the Filler episodes page lists every
  one. Each arc has a page with the characters, places and devil fruits that
  first appear in it. More than a hundred factions, such as the Straw Hat
  Pirates, have a page with their current and former members.
- **Hunter x Hunter**, from the Hunter Exam to Kakin, up to its latest chapter:
  about 330 characters, 120 Nen abilities and 40 places. The abilities page
  groups the Nen abilities by Nen type. The Ranks page shows who holds the ranks
  in five groups, such as the Hunter Association. Each arc has a page with the
  characters, places and Nen abilities that first appear in it. Each of about
  ten factions, such as the Phantom Troupe, has a page with its current and
  former members.
- **Game of Thrones**, the first seven seasons and all five books, with the
  eighth season being filed: about 300 characters and 140 places. Each season of
  the show has a page with the characters and places that first appear in it.
  Eighteen factions, the great houses and groups such as the Night's Watch, have
  a page with their current and former members, in the show or in the books.
- **Harry Potter**, the first three stories: books 1 to 3, films 1 to 3, and the
  first two episodes of the HBO show. The fourth story, book 4 and film 4, is
  being filed. So far there are 175 characters, 49 places and the four houses.
  You can set your bookmark by book, by film or by episode, and an entry your
  version has not told stays hidden.

Every entry has its own line drawing, made for this project, except the newest
Game of Thrones and Harry Potter entries, which show a placeholder until theirs
is drawn; there is no official artwork. Some are redrawn from the episode or
chapter in which the story changes them. Search finds only the entries you have
reached. Each series counts in its own units (episodes, seasons, chapters, books
or films), and the wiki is in English and Italian.

|                                                                                                                                                                                                                                               |                                                                                                                                                                                                      |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| <img src="docs/media/landing-one-piece.png" alt="One Piece's landing page at episode 650: the Dressrosa arc with its drawing" width="420"><br>One Piece at episode 650: the arc you are in.                                                   | <img src="docs/media/landing-hunter-x-hunter.png" alt="Hunter x Hunter's landing page at episode 12: the Hunter Exam arc with its drawing" width="420"><br>Hunter x Hunter at episode 12.            |
| <img src="docs/media/landing-game-of-thrones.png" alt="Game of Thrones' landing page with no bookmark: a dial through the first season and the first book" width="420"><br>Game of Thrones with no bookmark: a dial through the first season. | <img src="docs/media/bookmark-dialog.png" alt="The bookmark dialog at episode 650, counting by episode, season or chapter" width="420"><br>The bookmark dialog: count by episode, season or chapter. |

## Contribute

The most useful contributions need no code:

- **A wrong episode or chapter.** An entry that opens too early is a spoiler,
  the one bug this project cannot ship. Open a
  [content issue](https://github.com/cosimochellini/zero-spoiler/issues/new?template=content.yml)
  with a source.
- **A redrawing.** Some characters change during the story, and their drawing
  should change with them. Each one is a
  [good first issue](https://github.com/cosimochellini/zero-spoiler/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22)
  with a checklist.

[CONTRIBUTING.md](CONTRIBUTING.md) covers setup, checks, sources and pull
requests.

## Stack

React 19 · TanStack Start (SSR) · StyleX · TypeScript `strict` · Vite · Vitest ·
Cloudflare Workers. Seven runtime dependencies, each pinned to an exact version.

## License

[MIT](LICENSE) © 2026 Cosimo Chellini, for the software and original technical
documentation; [LICENSE-SCOPE.md](LICENSE-SCOPE.md) says what it leaves out.
This is an unofficial fan project, not endorsed by the rights holders of One
Piece, Hunter x Hunter, Game of Thrones or Harry Potter. Credits, the rights
contact, privacy and sources are on the
[legal page](https://zerospoiler.app/en/legal).
