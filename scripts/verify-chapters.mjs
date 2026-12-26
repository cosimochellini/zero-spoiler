// Checks every record's `revealedAtChapter` against the One Piece Wiki
// (onepiece.fandom.com), the way the episode thresholds were checked by hand:
// the infobox of a character, place or ship page carries `| first = [[Chapter
// N]]; [[Episode M]]`, an arc page renders `Manga Chapters: N-M`, and a fruit
// is named in the summary of the chapter that names it.
//
// The wiki's chapter is a floor, not the threshold itself: it is the first
// appearance, and a record is filed where it is named and seen, which can be
// later. So a chapter filed below the wiki's is wrong and the script fails on
// it; one filed above is kept and only listed, and whether it is the chapter
// that names the record is a reader's check, not this script's. For a fruit
// the floor rises to the first chapter whose wiki summary says who ate it or
// what it is (`namingChapterOf`, or `NAMED_AT` where that was checked by
// hand), because a fruit is filed where it is named, not where it is first
// used. A fruit's chapter is derived from the dossier
// entry that names it (`src/data/series/one-piece/entities.ts`), so a too-low fruit is
// fixed by pinning `chapter:` on that entry, not here.
//
// Episodes are read from the same line and fail the same way: a record
// filed below the wiki's first episode opens before the anime shows it,
// unless a hand check found the wiki late (`EPISODE_KEPT`, issue #175).
//
// Game of Thrones reads its two media from two sources. The books are A Wiki
// of Ice and Fire's chapter pages, read only from the Firecrawl cache and
// never fetched (`./awoiaf-cache.mjs`, #1009): a record's chapter floor is
// the first chapter page whose lists link its page. A page the cache lacks is
// listed as "not cached", to be fetched with the Firecrawl tool, and fails
// the run; a floor past it only bounds the first link from above, so a record
// filed below such a floor, and not below the missing page, is unresolved,
// not too low. The show is the Game of Thrones Wiki (`wiki.episodes` in the
// series list), whose infobox names the first episode by title (`| First =
// "[[Lord Snow]]"`), counted through `EPISODES`; a place page, whose infobox
// has none, is read from the citation on its opening name. A record one
// medium alone tells (`source`) is listed as such and not read on the
// other's source. Hunter x Hunter also checks only the declared medium for a
// scoped record. Game of Thrones' reading lives in
// `./verify-chapters.thrones.mjs`; a record a hand check keeps below the
// show's first episode, or where its page gives none, is in `EPISODE_KEPT`.
//
// Run it with `npm run verify:chapters`, or `npm run verify:chapters --
// --series <slug>` for a series of `src/data/series/index.ts` other than One
// Piece. It talks to the network, so it is not part of `npm run check` or CI;
// the wiki pages it reads are cached under `.gate/wiki/<slug>/` (`./wiki.mjs`)
// and never expire, so delete that folder to read the wiki afresh, for
// instance after new chapters come out.
import process from 'node:process'

import { seriesOrExit } from './archive-loader.mjs'
import { cachedChapterLinks } from './awoiaf-cache.mjs'
import { isMain } from './is-main.mjs'
import { abilityReadingOf } from './verify-chapters.abilities.mjs'
import {
  CHAPTER_ONLY,
  EPISODE_ONLY,
  reportOf,
} from './verify-chapters.report.mjs'
import {
  CHAPTER_KEPT,
  CHAPTER_LATE,
  EPISODE_KEPT,
  TITLES,
} from './verify-chapters.tables.mjs'
import { thronesSourceOf } from './verify-chapters.thrones.mjs'
import { chapterTexts, chapterTitles, fetchPage, wikiOf } from './wiki.mjs'

/** @typedef {import('./wiki.mjs').Page} Page */
/** @typedef {import('./wiki.mjs').Wiki} Wiki */

/**
 * The wiki pages a record is read from, in the order to try them. The English
 * edition's name is the page for most records; an arc page ends in `Arc`; a
 * fruit page is the Japanese name, which the Italian edition keeps.
 * @param {{ id: string, kind: string, name: { en: string, it: string } }} record The record.
 * @param {string} [slug] Its series.
 * @returns {string[][]} Alternatives, each a list of pages whose later chapter counts.
 */
export function titlesOf(record, slug = 'one-piece') {
  const known = TITLES[slug]?.[record.id]
  if (known !== undefined) {
    return [typeof known === 'string' ? [known] : [...known]]
  }

  const en = record.name.en.replaceAll('’', "'")
  if (record.kind === 'arc') {
    return [[/ (?:Arc|Saga)$/u.test(en) ? en : `${en} Arc`]]
  }

  if (record.kind === 'fruit') {
    return [[en], [japaneseNameOf(record.name)]]
  }

  // The archive writes "Riku family", the wiki's page "Riku Family".
  return [[en.replace(/ family$/u, ' Family')]]
}

/**
 * A fruit's wiki page from the two editions' names: the Italian edition keeps
 * the Japanese name (`Frutto Ushi Ushi`), the English one the model
 * (`Model: Bison`), and the wiki files every zoan under `Model:` whatever its
 * class.
 * @param {{ en: string, it: string }} name The record's names.
 * @returns {string} The page title.
 */
export function japaneseNameOf(name) {
  const japanese = name.it.replace(/^Frutto /u, '').split(',', 1)[0]
  const model = /Model: (?<model>[^,]+)$/u.exec(name.en)?.groups?.['model']

  return model === undefined ?
      `${japanese} no Mi`
    : `${japanese} no Mi, Model: ${model}`
}

/**
 * The chapter a page gives for its subject, by the kind of record it is.
 * @param {Page} page The parsed page.
 * @param {string} kind The record's kind.
 * @returns {number | undefined} The chapter, or nothing when the page has none.
 */
export function chapterOf(page, kind) {
  return numberOf(page, kind, {
    arc: [/Chapters?:(?<n>\d+)/u, /ChaptersChapters(?<n>\d+)/u],
    debut: /Debut:Chapter(?<n>\d+)/u,
    field: 'manga debut',
    line: storyChapterOf,
  })
}

/**
 * A number a page gives for its subject: an arc's from its rendered range,
 * by the first of the arc patterns that matches (One Piece's wiki writes
 * `Chapters: 69-95`, Hunter x Hunter's a label and `Chapters 1 - 43`),
 * anything else's from the infobox first line (One Piece's `first`, Hunter x
 * Hunter's `manga debut` or `anime debut`), or from the rendered debut when
 * the infobox is transcluded.
 * @param {Page} page The parsed page.
 * @param {string} kind The record's kind.
 * @param {{ arc: RegExp[], debut: RegExp, field: string, line: (first: string) => number | undefined }} read How to read each of the three, and the infobox field that gives a debut where no `first` line does.
 * @returns {number | undefined} The number, or nothing when the page has none.
 */
function numberOf(page, kind, read) {
  if (kind === 'arc') {
    const text = tagless(page.text)
    return read.arc
      .map((pattern) => numberAfter(pattern, text))
      .find((number) => number !== undefined)
  }

  const first = firstLineOf(page) ?? infoboxLineOf(page, read.field)

  return first === undefined ?
      numberAfter(read.debut, tagless(page.text))
    : read.line(first)
}

/**
 * The earliest chapter an infobox line names. A line can name several:
 * Shiki's `[[Chapter 0]]; [[Chapter 530]] (mentioned)`, Camie's
 * `[[Chapter 195]] ([[…|cover]])`. A cover story is a manga page a reader
 * has turned too, so it counts towards the floor; chapter 0 (the Strong
 * World tie-in) counts only when the line names nothing else. What the floor
 * cannot say is whether the record was named there.
 * @param {string} first The infobox line.
 * @returns {number | undefined} The chapter.
 */
function storyChapterOf(first) {
  const chapters = first
    .matchAll(/\[\[Chapter (?<n>\d+)\]\]/gu)
    .map((match) => Number(match.groups?.['n']))
    .toArray()
  const numbered = chapters.filter((chapter) => chapter > 0)

  return numbered.length === 0 ? chapters.at(0) : Math.min(...numbered)
}

/**
 * Fruits whose naming chapter was checked by hand because the chapter
 * summaries do not say it: a fruit named in a scene the summary paraphrases
 * (Gum-Gum, chapter 1, "named" Qref; Zou Zou, chapter 400, Funkfreed's
 * infobox; Wapu Wapu, chapter 1063, Augur's introduction; Momonosuke's
 * artificial fruit, chapter 684, its debut), or a fruit whose full name the
 * story never says, held at the chapter that shows the power and who has it
 * (Jack's Zou Zou class, chapter 810; Tama's Kibi Kibi, chapter 911, its
 * debut; the rule is in `src/data/series/one-piece/entities.ts`).
 * @type {Record<string, number>}
 */
const NAMED_AT = {
  'artificial-dragon-dragon-fruit': 684,
  'elephant-elephant-fruit': 400,
  'elephant-elephant-fruit-ancient-model-mammoth': 810,
  'gum-gum-fruit': 1,
  'millet-millet-fruit': 911,
  'warp-warp-fruit': 1063,
}

/** A naming verb: the chapter summary says who ate the fruit or what it is. */
const NAMING =
  /\b(?:ate|eaten|fed|reveal|explain|named?|identif|called|known as)/iu

/**
 * The first chapter whose wiki summary names a fruit in the same sentence as
 * a naming verb: "Enel's Devil Fruit is revealed to be the [[Goro Goro no
 * Mi]]" is chapter 266, while chapter 264 only says "a Logia type Devil
 * Fruit". The fruit pages do not label that moment the same way twice, so
 * the chapter pages are read instead. A summary can paraphrase a name the
 * story has not said yet, so a hit is a flag for a hand check, not a verdict.
 * @param {Map<number, string>} chapters Every chapter's wikitext.
 * @param {string} title The fruit's page title.
 * @returns {number | undefined} The chapter, or nothing.
 */
export function namingChapterOf(chapters, title) {
  // Only a bare link: `[[Gomu Gomu no Mi|inflated himself]]` is the summary
  // using the name, not the story saying it, and a model's link shares the
  // base fruit's prefix.
  const link = `[[${title}]]`
  const hit = chapters.entries().find(([, text]) => {
    return text
      .split(/\n|(?<=\.) /u)
      .some((sentence) => sentence.includes(link) && NAMING.test(sentence))
  })

  return hit?.[0]
}

/**
 * The episode a page gives for its subject, read the same way. A record whose
 * episode sits below it fails unless a hand check kept it (`EPISODE_KEPT`).
 * @param {Page} page The parsed page.
 * @param {string} kind The record's kind.
 * @returns {number | undefined} The episode, or nothing when the page has none.
 */
export function episodeOf(page, kind) {
  if (kind === 'arc') {
    only1999(page)
  }

  return numberOf(page, kind, {
    // The Hunter x Hunter Wiki gives the 1999 and the 2011 anime side by
    // side; the archive counts in the 2011 one (#749).
    arc: [
      /Episodes?:(?<n>\d+)/u,
      /Episodes(?<n>\d+)-\d+\(2011\)/u,
      /EpisodesEpisodes(?<n>\d+)/u,
    ],
    debut: /Debut:Chapter\d+;Episode(?<n>\d+)/u,
    field: 'anime debut',
    line: episodeIn,
  })
}

/**
 * Fails on an arc page that gives the 1999 anime's episodes and not the 2011
 * one's: read on, its first range would be the wrong anime's.
 * @param {Page} page The parsed page.
 * @returns {void}
 */
function only1999(page) {
  const text = tagless(page.text)
  if (/Episodes\d+-\d+\(1999\)/u.test(text) && !text.includes('(2011)')) {
    throw new Error(
      `${page.title}: the wiki gives the 1999 anime's episodes only, and the archive counts in the 2011 one`,
    )
  }
}

/**
 * Which way a record's episode disagrees with the wiki's first, if it does.
 * @param {string} id The record's id.
 * @param {number} episode The record's episode.
 * @param {number} [wikiEpisode] The wiki's first episode, if the page gives one.
 * @returns {'kept' | 'ok' | 'too low'} The verdict.
 */
export function episodeVerdictOf(id, episode, wikiEpisode) {
  if (wikiEpisode === undefined || episode >= wikiEpisode) {
    return 'ok'
  }

  return EPISODE_KEPT[id] === episode ? 'kept' : 'too low'
}

/**
 * One infobox field's value, when the page has it, up to the next field: the
 * Hunter x Hunter Wiki gives a debut as `| manga debut = [[Chapter 1]]` and
 * `| anime debut = …`, the 1998 OVA's and the 1999 anime's on that line and
 * the 2011 anime's after a `----` on the lines below.
 * @param {Page} page The parsed page.
 * @param {string} field The field.
 * @returns {string | undefined} The value, from the field's line on.
 */
function infoboxLineOf(page, field) {
  const lines = page.wikitext.split('\n')
  const from = lines.findIndex((line) =>
    line.replace(/^\s*\|\s*/u, '').startsWith(`${field} `),
  )
  if (from === -1) {
    return
  }
  const to = lines.findIndex(
    (line, index) => index > from && /^\s*(?:\||\}\})/u.test(line),
  )

  return lines.slice(from, to === -1 ? lines.length : to).join('\n')
}

/**
 * The episode a debut names: the 2011 anime's where the wiki gives several
 * anime side by side, never the 1998 OVA's or the 1999 anime's, which the
 * archive does not count in (#749); else the first one named.
 * @param {string} debut The infobox line or field.
 * @returns {number | undefined} The episode.
 */
function episodeIn(debut) {
  if (debut.includes('(2011)')) {
    return numberAfter(/Episode (?<n>\d+) \(2011\)/u, debut)
  }

  return /\((?:1998|1999)\)/u.test(debut) ? undefined : (
      numberAfter(/Episode (?<n>\d+)/u, debut)
    )
}

/**
 * The infobox line that gives the first appearance, when the page has one.
 * @param {Page} page The parsed page.
 * @returns {string | undefined} The line.
 */
function firstLineOf(page) {
  return page.wikitext
    .split('\n')
    .find((line) => /^\s*\|\s*first\s*=/u.test(line))
}

/**
 * Rendered HTML with every tag and every space taken out, so that a label
 * and its value sit next to each other whatever markup lies between.
 * @param {string} html The rendered page.
 * @returns {string} The bare text.
 */
function tagless(html) {
  let text = ''
  let depth = 0
  for (const char of html) {
    if (char === '<') {
      depth += 1
    } else if (char === '>') {
      depth = Math.max(0, depth - 1)
    } else if (depth === 0 && !/\s/u.test(char)) {
      text += char
    }
  }

  return text
}

/**
 * The first captured number, or nothing.
 * @param {RegExp} pattern A pattern with one numeric group named `n`.
 * @param {string} text Where to look.
 * @returns {number | undefined} The number.
 */
function numberAfter(pattern, text) {
  const match = pattern.exec(text)

  return match?.groups === undefined ? undefined : Number(match.groups['n'])
}

/** @typedef {{ page?: string, wiki?: number, gap?: number, wikiEpisode?: number, only?: 'chapter' | 'episode' }} Source */
/** @typedef {import('./awoiaf-cache.mjs').BookLinks} BookLinks */

/**
 * The chapter the wiki gives one record, trying each alternative in turn;
 * or, for a series whose show has a wiki of its own, what its two sources
 * say (`./verify-chapters.thrones.mjs`).
 * @param {{ id: string, kind: string, name: { en: string, it: string }, source?: 'chapter' | 'episode' }} record The record.
 * @param {{ chapters: Map<number, string>, wiki: Wiki, links?: BookLinks }} read Every chapter's wikitext, the wiki, and for a series read in books every cached chapter page's links.
 * @returns {Promise<Source>} The page(s) read and the chapter, or neither.
 */
async function sourceOf(record, { chapters, wiki, links }) {
  if (links !== undefined) {
    const titles = titlesOf(record, wiki.slug)[0] ?? []

    return thronesSourceOf(record, { links, wiki, titles })
  }

  const pages = await pagesOf(record, wiki)
  const source = wiki.slug === 'hunter-x-hunter' ? record.source : undefined
  return readingOf({ ...record, source }, pages, chapters)
}

/**
 * The wiki pages of one record: the first alternative of `titlesOf` whose
 * pages all exist.
 * @param {{ id: string, kind: string, name: { en: string, it: string } }} record The record.
 * @param {Wiki} wiki The series' wiki.
 * @returns {Promise<Page[] | undefined>} The pages, or nothing when none resolves.
 */
export async function pagesOf(record, wiki) {
  for (const titles of titlesOf(record, wiki.slug)) {
    const pages = await Promise.all(
      titles.map((title) => fetchPage(title, wiki)),
    )
    if (pages.every((page) => page !== undefined)) {
      return pages
    }
  }
}

/**
 * What the pages found for a record say, with a fruit's floor raised to the
 * first chapter whose summary names it, or the hand-checked one.
 * @param {{ id: string, kind: string, source?: 'chapter' | 'episode' }} record The record.
 * @param {Page[] | undefined} pages The pages read.
 * @param {Map<number, string>} chapters Every chapter's wikitext.
 * @returns {Source} The page(s) and the chapter, or neither.
 */
export function readingOf(record, pages, chapters) {
  const { kind, source } = record
  const scope = source === undefined ? {} : { only: source }
  if (pages === undefined) {
    return scope
  }

  const page = pages.map((page) => page.title).join(' + ')
  const episodes =
    source === 'chapter' ? [] : pages.map((page) => episodeOf(page, kind))
  const episode = episodes.length > 0
    && !episodes.includes(undefined) && { wikiEpisode: Math.max(...episodes) }
  if (source === 'episode') {
    return { ...scope, page, ...episode }
  }

  const chapter = chapterReadingOf(record, pages, chapters, page)

  return { ...scope, ...chapter, ...(chapter.wiki !== undefined && episode) }
}

/**
 * @param {{ id: string, kind: string }} record The record.
 * @param {Page[]} pages The pages read.
 * @param {Map<number, string>} chapters Every chapter's wikitext.
 * @param {string} page The joined page titles.
 * @returns {Pick<Source, 'page' | 'wiki'>} The pages and their chapter floor.
 */
function chapterReadingOf(record, pages, chapters, page) {
  const floors = pages.map((entry) => chapterOf(entry, record.kind))
  if (floors.includes(undefined)) {
    return { page }
  }

  const named =
    record.kind === 'fruit' ?
      (NAMED_AT[record.id] ?? namingChapterOf(chapters, pages[0].title))
    : undefined

  return {
    page: named === undefined ? page : `${page} (named ch ${String(named)})`,
    wiki: Math.max(...floors, named ?? 0),
  }
}

/**
 * Which way a record disagrees with its source, if it does. A floor past an
 * uncached chapter page (`gap`) may sit lower, since that page may link the
 * record first: a record filed below it but not below the gap is
 * unresolved.
 * @param {number} filed The record's chapter.
 * @param {Source} source What the wiki says.
 * @returns {'episode only' | 'equal' | 'kept' | 'too low' | 'unresolved'} The verdict.
 */
export function verdictOf(filed, source) {
  if (source.only === 'episode') {
    return EPISODE_ONLY
  }

  if (source.wiki === undefined) {
    return 'unresolved'
  }

  if (filed < source.wiki) {
    return source.gap === undefined || filed < source.gap ?
        'too low'
      : 'unresolved'
  }

  return filed === source.wiki ? 'equal' : 'kept'
}

/**
 * Which way a record's chapter stands (`verdictOf`), where a record whose
 * wiki page no chapter page links is kept after a hand check found its
 * chapter (`CHAPTER_KEPT`), and so is one filed below a first chapter that the
 * wiki dates late (`CHAPTER_LATE`).
 * @param {{ id: string, revealedAtChapter: number }} record The record.
 * @param {Source} source What the wiki says.
 * @returns {'episode only' | 'equal' | 'kept' | 'too low' | 'unresolved'} The verdict.
 */
export function chapterStandOf(record, source) {
  const verdict = verdictOf(record.revealedAtChapter, source)

  return (
      (verdict === 'unresolved'
        && source.wiki === undefined
        && CHAPTER_KEPT[record.id] === record.revealedAtChapter)
        || (verdict === 'too low'
          && CHAPTER_LATE[record.id] === record.revealedAtChapter)
    ) ?
      'kept'
    : verdict
}

/**
 * Which way a record's episode stands (`episodeVerdictOf`). A record the
 * books alone tell is listed apart; and where the show has a wiki of its own
 * (Game of Thrones), a page that gives no first episode is unresolved, since
 * the show is half of what that series checks, unless a hand check kept the
 * record at its episode (`EPISODE_KEPT`).
 * @param {{ id: string, revealedAtEpisode: number }} record The record.
 * @param {Source} source What the wikis say.
 * @param {boolean} apart Whether the show is read on a wiki of its own.
 * @returns {'chapter only' | 'kept' | 'ok' | 'too low' | 'unresolved'} The verdict.
 */
export function episodeStandOf(record, source, apart) {
  if (source.only === 'chapter') {
    return CHAPTER_ONLY
  }

  const { id, revealedAtEpisode } = record
  if (
    (apart || source.only === 'episode')
    && source.wikiEpisode === undefined
  ) {
    return EPISODE_KEPT[id] === revealedAtEpisode ? 'kept' : 'unresolved'
  }

  return episodeVerdictOf(id, revealedAtEpisode, source.wikiEpisode)
}

/** @typedef {import('./verify-chapters.report.mjs').Row} Row */

/**
 * Every record of a series against its page, in archive order.
 * @param {import('./archive-loader.mjs').Series} series The series.
 * @param {{ wiki?: Wiki, cache?: string }} [read] Its wiki and the Firecrawl cache folder, where not the usual ones (tests).
 * @returns {Promise<{ rows: Row[], thrones: boolean, missing: string[] }>} One row per record, whether the series reads its show on a wiki of its own, and the book chapter pages the Firecrawl cache lacks.
 */
export async function verify(series, { wiki = wikiOf(series), cache } = {}) {
  const { chapters, links } = await chaptersOf(series, wiki, cache)
  /** @type {Row[]} */
  const rows = []
  for (const record of series.archive.entities) {
    const source =
      record.kind === 'ability' ?
        await abilityReadingOf(record, wiki)
      : await sourceOf(record, { chapters, wiki, links })

    rows.push(rowOf(record, source, wiki.episodes !== undefined))
  }

  return {
    rows,
    thrones: wiki.episodes !== undefined,
    missing: links?.missing.values().toArray() ?? [],
  }
}

/**
 * What a series' chapters are read from: its wiki's chapter pages, or, for a
 * series read in books, the cached chapter pages' links.
 * @param {import('./archive-loader.mjs').Series} series The series.
 * @param {Wiki} wiki Its wiki.
 * @param {string | undefined} cache The Firecrawl cache folder, or the usual one.
 * @returns {Promise<{ chapters: Map<number, string>, links?: BookLinks }>} The chapters' wikitext, and the books' links.
 */
async function chaptersOf(series, wiki, cache) {
  const { books, chapterCeiling } = series.archive.series
  if (books === undefined) {
    return { chapters: await chapterTexts(chapterTitles(chapterCeiling), wiki) }
  }

  return {
    chapters: new Map(),
    links: cachedChapterLinks(chapterCeiling, books, cache),
  }
}

/**
 * One record's row: its numbers, what the wiki says and both verdicts.
 * @param {import('./archive-loader.mjs').Series['archive']['entities'][number]} record The record.
 * @param {Source} source What the wiki says.
 * @param {boolean} apart Whether the show is read on a wiki of its own.
 * @returns {Row} The row.
 */
function rowOf(record, source, apart) {
  return {
    id: record.id,
    kind: record.kind,
    filed: record.revealedAtChapter,
    episode: record.revealedAtEpisode,
    verdict: chapterStandOf(record, source),
    episodeVerdict: episodeStandOf(record, source, apart),
    ...source,
  }
}

if (isMain(import.meta)) {
  const { rows, ...run } = await verify(await seriesOrExit())
  const { text, wrong } = reportOf(rows, run)

  console.log(text)
  process.exitCode = wrong ? 1 : 0
}
