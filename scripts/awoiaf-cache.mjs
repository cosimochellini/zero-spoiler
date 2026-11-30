// A Wiki of Ice and Fire's chapter pages, read only from the Firecrawl cache:
// the book side of `npm run verify:chapters -- --series game-of-thrones`
// (#1009, owner ruling 2026-11-29).
//
// - The site answers scripts with a Cloudflare challenge, and nothing here
//   asks it anything: no fetch, no proxy, no mirror. A page is read from the
//   `.gate/firecrawl/` folder the Firecrawl hook fills (`./firecrawl-hook.mjs`,
//   whose `cacheDir` finds the main checkout's folder from a worktree too, and
//   whose `FIRECRAWL_CACHE_DIR` overrides it). A page the cache lacks is
//   reported as "not cached", to be fetched with the Firecrawl tool.
// - A chapter page lists who appears and who is mentioned, and the places,
//   houses and events it names. Those lists are what this reads: the synopsis,
//   the "Terms" list, the notes and the site's navigation are left out.
// - Each link is kept as its target page (`Lady_(direwolf)` reads `Lady
//   (direwolf)`), whatever its text says, so a link written "Reek" to the page
//   `Ramsay Snow` counts for Ramsay Snow.
// - Run alone (`npm run cache:awoiaf`), it lists every chapter page the cache
//   lacks, from the books in `src/lib/progress/series.ts`, and exits 1 if
//   any is missing: the list to fetch with the Firecrawl tool.
import { existsSync, readFileSync } from 'node:fs'
import path from 'node:path'
import process from 'node:process'

import { ROOT, seriesOrExit } from './archive-loader.mjs'
import { cacheDir, pageKey } from './firecrawl-hook.mjs'
import { isMain } from './is-main.mjs'

/** @typedef {{ number: number, first: number, last: number }} Book */
/** @typedef {{ chapters: Map<number, string[]>, missing: Map<number, string> }} BookLinks */

/** Where every page of the wiki lives. */
const AWOIAF = 'https://awoiaf.westeros.org/index.php/'

/** Each book's page name on the wiki, by book number. */
const BOOK_PAGES = [
  'A_Game_of_Thrones',
  'A_Clash_of_Kings',
  'A_Storm_of_Swords',
  'A_Feast_for_Crows',
  'A_Dance_with_Dragons',
]

/**
 * The wiki page of one absolute chapter: the book's first chapter is its
 * prologue, its last an epilogue when the book has one (A Storm of Swords and
 * A Dance with Dragons), and its first plus N is its `Chapter_N`.
 * @param {number} chapter The absolute chapter.
 * @param {Book[]} books The series' books.
 * @returns {string | undefined} The page name (`A_Game_of_Thrones-Chapter_1`), or nothing past the books.
 */
export function chapterPageOf(chapter, books) {
  const book = books.find(
    ({ first, last }) => first <= chapter && chapter <= last,
  )
  const name = BOOK_PAGES[(book?.number ?? 0) - 1]
  if (book === undefined || name === undefined) {
    return
  }

  if (chapter === book.first) {
    return `${name}-Prologue`
  }

  const number = chapter - book.first

  return chapter === book.last && EPILOGUES.has(book.number) ?
      `${name}-Epilogue`
    : `${name}-Chapter_${String(number)}`
}

/** The books whose last chapter is an epilogue, by number. */
const EPILOGUES = new Set([3, 5])

/** The headings of the sections a chapter page lists its names under. */
const LIST_HEADING = /charact|place|mention|house|event|object/iu

/** The labels of the lists that name someone or something in the chapter. */
const LIST_LABEL = /appear|mention|place|house|event|object|ship|charact/iu

/** A list label: `**Appearing:**`, `**Terms**`; a bold link is no label. */
const LABEL = /\*\*(?<label>[A-Z][^*[\]]*)\*\*/gu

/**
 * A link to a page of the wiki, the target up to its section, its title or
 * the end of the URL; a title can hold brackets (`Lady_(direwolf)`), so the
 * link's own closing bracket is taken off by `targetOf`.
 */
const LINK =
  /\]\(https:\/\/awoiaf\.westeros\.org\/index\.php\/(?<target>[^\s"#]+)/gu

/**
 * A link's target up to the link's own closing bracket, which a link with
 * no title leaves on it with whatever follows (`Lady_(direwolf))<br>-`).
 * @param {string} target The target as matched.
 * @returns {string} The target.
 */
function targetOf(target) {
  let depth = 0
  for (const [index, char] of [...target].entries()) {
    depth += Number(char === '(') - Number(char === ')')
    if (depth < 0) {
      return target.slice(0, index)
    }
  }

  return target
}

/** A namespace no person, place, house or event is filed in. */
const NAMESPACE = /^(?:File|Category|Special|Template|Help|Image):/u

/**
 * A link target as a page title: `_` is a space and `%27` an apostrophe.
 * @param {string} target The target as the URL writes it.
 * @returns {string} The title.
 */
export function titleOf(target) {
  let title = target
  try {
    title = decodeURIComponent(target)
  } catch {
    // A stray `%` stays as written.
  }

  return title.replaceAll('_', ' ').trim()
}

/**
 * Every page a chapter page's lists link, in order, each once: the lists of
 * who appears and who is mentioned, and of the places, houses and events
 * named, whether the page sets them out as a table of labelled cells or as a
 * bulleted list under a heading.
 * @param {string} markdown The chapter page, as Firecrawl keeps it.
 * @returns {string[]} The linked pages' titles.
 */
export function chapterLinksOf(markdown) {
  const sections = markdown.split(/^## /mu).slice(1)
  const lists = sections.flatMap((section) => {
    const [heading = '', ...body] = section.split('\n')
    if (!LIST_HEADING.test(heading)) {
      return []
    }

    return labelled(heading, body.join('\n'))
  })
  const titles = lists.flatMap((list) =>
    list
      .matchAll(LINK)
      .map(({ groups }) => targetOf(groups?.['target'] ?? ''))
      .filter((target) => !NAMESPACE.test(target))
      .map((target) => titleOf(target))
      .toArray(),
  )

  const unique = new Set(titles)

  return unique.values().toArray()
}

/**
 * The parts of one section whose label names a list this reads: the text
 * after each `**Label:**`, the text before the first one under the section's
 * heading.
 * @param {string} heading The section's heading.
 * @param {string} body The section's text.
 * @returns {string[]} The parts kept.
 */
function labelled(heading, body) {
  const marks = body.matchAll(LABEL).toArray()
  const parts = [
    { label: heading, text: body.slice(0, marks[0]?.index ?? body.length) },
    ...marks.map((mark, index) => ({
      label: mark.groups?.['label'] ?? '',
      text: body.slice(
        (mark.index ?? 0) + mark[0].length,
        marks[index + 1]?.index ?? body.length,
      ),
    })),
  ]

  return parts
    .filter(({ label }) => LIST_LABEL.test(label) && !/^terms/iu.test(label))
    .map(({ text }) => text)
}

/**
 * The cache folder: the main checkout's `.gate/firecrawl/`, or the one
 * `FIRECRAWL_CACHE_DIR` names.
 * @param {NodeJS.ProcessEnv} [env] The environment.
 * @returns {string} The folder.
 */
export function firecrawlCache(env = process.env) {
  return cacheDir(env, ROOT)
}

/**
 * The line that reports a page the cache lacks.
 * @param {string} page The page name.
 * @returns {string} The line.
 */
export function notCachedLine(page) {
  return `not cached: ${AWOIAF}${page}; fetch it with the Firecrawl tool`
}

/**
 * Every chapter page's links, from chapter 1 up to the ceiling, read from the
 * cache; a page the cache lacks is listed apart and never fetched.
 * @param {number} ceiling The last chapter.
 * @param {Book[]} books The series' books.
 * @param {string} [directory] The cache folder.
 * @returns {BookLinks} Chapter to its links, and chapter to each page the cache lacks.
 */
export function cachedChapterLinks(
  ceiling,
  books,
  directory = firecrawlCache(),
) {
  /** @type {BookLinks} */
  const read = { chapters: new Map(), missing: new Map() }
  for (let chapter = 1; chapter <= ceiling; chapter += 1) {
    const page = chapterPageOf(chapter, books)
    if (page === undefined) {
      continue
    }

    // fallow-ignore-next-line security-sink -- the cache folder and a page key, which holds only [\w.-] characters, so it cannot leave the folder
    const file = path.join(directory, `${pageKey(AWOIAF + page)}.md`)
    if (existsSync(file)) {
      read.chapters.set(chapter, chapterLinksOf(readFileSync(file, 'utf8')))
    } else {
      read.missing.set(chapter, page)
    }
  }

  return read
}

/**
 * The report of the chapter pages the cache lacks: one `not cached` line
 * each, then how many of the books' pages it holds.
 * @param {BookLinks} read Every cached chapter's links, and the chapters the cache lacks.
 * @returns {string} The report.
 */
export function missingReportOf({ chapters, missing }) {
  const total = chapters.size + missing.size
  const lines = missing
    .values()
    .map((page) => notCachedLine(page))
    .toArray()

  return [
    ...lines,
    `${String(chapters.size)} of ${String(total)} chapter pages cached`,
  ].join('\n')
}

if (isMain(import.meta)) {
  const { archive } = await seriesOrExit(['--series', 'game-of-thrones'])
  const { books = [], chapterCeiling } = archive.series
  const read = cachedChapterLinks(chapterCeiling, books)

  console.log(missingReportOf(read))
  process.exitCode = read.missing.size > 0 ? 1 : 0
}
