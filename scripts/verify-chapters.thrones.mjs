// How `./verify-chapters.mjs` reads Game of Thrones, whose two media sit on
// two sources: the books on A Wiki of Ice and Fire's chapter pages, read only
// from the Firecrawl cache (`./awoiaf-cache.mjs`), the show on the Game of
// Thrones Wiki (`wiki.episodes`). Kept apart so the script stays readable.
//
// A record's book page is its English name, or its `TITLES` entry
// (`./verify-chapters.tables.mjs`): A Wiki of Ice and Fire's page title.
// The wiki cannot be asked for its redirects, so a page is matched on the
// links' targets; a chapter that links a record under another title is
// added to `BOOK_ALIASES`. Since nothing is fetched, "the page exists" is no
// longer asked: a page no cached chapter links is unresolved, with the
// reason in the page column. The Ice and Fire Wiki's `{{Ref}}` citations are
// no longer read; the chapter pages' lists alone set the floor.
import { BOOK_ALIASES, SHOW_TITLES } from './verify-chapters.thrones-titles.mjs'
import { fetchPage } from './wiki.mjs'

/** @typedef {import('./wiki.mjs').Wiki} Wiki */
/** @typedef {import('./awoiaf-cache.mjs').BookLinks} BookLinks */
/** @typedef {{ page?: string, wiki?: number, gap?: number, wikiEpisode?: number, only?: 'chapter' | 'episode' }} Source */

/**
 * The show's episodes in order, the absolute episode being the place in the
 * list plus one: the Game of Thrones Wiki's `Game of Thrones: Season 1` to
 * `Season 8`, the Title column of `==Episodes==` (read 2026-11-01), without
 * a page's disambiguator (`Garden of Bones (episode)`).
 */
const EPISODES = [
  // Season 1, episodes 1-10.
  'Winter Is Coming',
  'The Kingsroad',
  'Lord Snow',
  'Cripples, Bastards, and Broken Things',
  'The Wolf and the Lion',
  'A Golden Crown',
  'You Win or You Die',
  'The Pointy End',
  'Baelor',
  'Fire and Blood',
  // Season 2, 11-20.
  'The North Remembers',
  'The Night Lands',
  'What Is Dead May Never Die',
  'Garden of Bones',
  'The Ghost of Harrenhal',
  'The Old Gods and the New',
  'A Man Without Honor',
  'The Prince of Winterfell',
  'Blackwater',
  'Valar Morghulis',
  // Season 3, 21-30.
  'Valar Dohaeris',
  'Dark Wings, Dark Words',
  'Walk of Punishment',
  'And Now His Watch Is Ended',
  'Kissed by Fire',
  'The Climb',
  'The Bear and the Maiden Fair',
  'Second Sons',
  'The Rains of Castamere',
  'Mhysa',
  // Season 4, 31-40.
  'Two Swords',
  'The Lion and the Rose',
  'Breaker of Chains',
  'Oathkeeper',
  'First of His Name',
  'The Laws of Gods and Men',
  'Mockingbird',
  'The Mountain and the Viper',
  'The Watchers on the Wall',
  'The Children',
  // Season 5, 41-50.
  'The Wars To Come',
  'The House of Black and White',
  'High Sparrow',
  'Sons of the Harpy',
  'Kill the Boy',
  'Unbowed, Unbent, Unbroken',
  'The Gift',
  'Hardhome',
  'The Dance of Dragons',
  "Mother's Mercy",
  // Season 6, 51-60.
  'The Red Woman',
  'Home',
  'Oathbreaker',
  'Book of the Stranger',
  'The Door',
  'Blood of My Blood',
  'The Broken Man',
  'No One',
  'Battle of the Bastards',
  'The Winds of Winter',
  // Season 7, 61-67.
  'Dragonstone',
  'Stormborn',
  "The Queen's Justice",
  'The Spoils of War',
  'Eastwatch',
  'Beyond the Wall',
  'The Dragon and the Wolf',
  // Season 8, 68-73.
  'Winterfell',
  'A Knight of the Seven Kingdoms',
  'The Long Night',
  'The Last of the Starks',
  'The Bells',
  'The Iron Throne',
]

/**
 * The absolute episode an episode page's title is, with or without the
 * wiki's disambiguator.
 * @param {string} title The page title.
 * @returns {number | undefined} The episode, or nothing for another page.
 */
export function episodeNumberOf(title) {
  const index = EPISODES.indexOf(title.replace(/ \([^)]*\)$/u, '').trim())

  return index === -1 ? undefined : index + 1
}

/** The first episode of each season, by season. */
const SEASON_FIRSTS = [1, 11, 21, 31, 41, 51, 61, 68]

/**
 * The first episode a Game of Thrones Wiki page gives: the link of its
 * infobox's `| First = "[[Lord Snow]]"`, or, on the page of a character
 * seen in one episode, whose `First` is empty, of its `| Appearances =`.
 * A place's infobox has neither, so its first episode is the citation the
 * wiki puts on the name that opens the page (`'''Pentos'''{{Ref|GOT101}}`,
 * season 1, episode 1). That citation can date a first sight past an
 * earlier mention, so it can flag a record wrongly but never clear one
 * filed too early; a hand check keeps such a record (`EPISODE_KEPT`).
 * @param {string} wikitext The page.
 * @returns {number | undefined} The episode, or nothing when the page has none.
 */
export function firstEpisodeOf(wikitext) {
  const lines = wikitext.split('\n')
  const linkOf = (/** @type {RegExp} */ field) =>
    /\[\[(?<title>[^\]|]+)/u.exec(
      lines.find((entry) => field.test(entry)) ?? '',
    )?.groups?.['title']
  const link =
    linkOf(/^\s*\|\s*First\s*=/u) ?? linkOf(/^\s*\|\s*Appearances\s*=/u)

  return link === undefined ? leadEpisodeOf(wikitext) : episodeNumberOf(link)
}

/**
 * The episode the citation on a page's opening name gives: `{{Ref|GOT502}}`
 * is season 5, episode 2.
 * @param {string} wikitext The page.
 * @returns {number | undefined} The absolute episode, or nothing.
 */
function leadEpisodeOf(wikitext) {
  const cite = OPENING_CITE.exec(wikitext)?.groups ?? {}
  const first = SEASON_FIRSTS[Number(cite['season']) - 1]

  return first === undefined ? undefined : first + Number(cite['episode']) - 1
}

/** A bold name, then within the line the episode citation on it. */
const OPENING_CITE =
  /'''(?:[^'\n]|'(?!''))+'''[^\n{]{0,40}\{\{Ref\|GOT(?<season>\d)(?<episode>\d\d)\}\}/u

/**
 * A page title as a link is matched to it: an underscore is a space, the
 * case is folded and a leading "the" dropped. A record's English name says
 * "the Wall" and "the Haunted Forest" where A Wiki of Ice and Fire's pages
 * are `Wall` and `Haunted forest`, and the wiki redirects one spelling to the
 * other, which the cache cannot ask.
 * @param {string} title The title.
 * @returns {string} The key.
 */
function linkKeyOf(title) {
  return title
    .replaceAll('_', ' ')
    .replaceAll('’', "'")
    .trim()
    .toLowerCase()
    .replace(/^the /u, '')
}

/**
 * The first chapter whose page links one of a page's titles.
 * @param {Map<number, string[]>} chapters Every cached chapter's links, in order.
 * @param {string[]} titles The page's title and any other a link names it by.
 * @returns {number | undefined} The chapter, or nothing.
 */
export function linkingChapterOf(chapters, titles) {
  const wanted = new Set(titles.map((title) => linkKeyOf(title)))

  return chapters
    .entries()
    .find(([, links]) => links.some((link) => wanted.has(linkKeyOf(link))))?.[0]
}

/**
 * The book floor of a record's pages on A Wiki of Ice and Fire, the latest
 * of them for a paired record: the first cached chapter page linking each.
 * - A floor past a chapter the cache lacks only bounds the first link from
 *   above, since that page may link the record first. It comes with that
 *   chapter as `gap`, and `verdictOf` calls a record filed below it
 *   unresolved, not too low; one filed at or above it stands.
 * - A page no cached chapter links has no floor: the record is unresolved,
 *   and the page column says why.
 * @param {string[]} titles The record's pages there.
 * @param {BookLinks} links Every cached chapter's links, and the chapters the cache lacks.
 * @returns {Source} The pages read and the floor, or the pages and why there is none.
 */
export function bookSourceOf(titles, { chapters, missing }) {
  const page = titles.join(' + ')
  const floors = titles.map((title) =>
    linkingChapterOf(chapters, [title, ...(BOOK_ALIASES[title] ?? [])]),
  )
  if (floors.includes(undefined)) {
    const where =
      missing.size > 0 ? 'no cached chapter page' : 'no chapter page'

    return { page: `${page} (${where} links it)` }
  }

  const wiki = Math.max(.../** @type {number[]} */ (floors))
  const gap = missing.keys().find((chapter) => chapter < wiki)

  return gap === undefined ?
      { page, wiki }
    : { page: `${page} (chapter ${String(gap)} not cached)`, wiki, gap }
}

/**
 * The first episode of a record's page on the Game of Thrones Wiki, whose
 * title is the record's English name, or that name without its leading
 * "the" (`the Eyrie` is the page `Eyrie`).
 * @param {string} name The record's English name.
 * @param {Wiki} episodes The show's wiki.
 * @returns {Promise<Source>} The page read and the episode, or neither.
 */
async function showSourceOf(name, episodes) {
  const title = name.replaceAll('’', "'")
  const bare = title.replace(/^the /iu, '')
  const page =
    (await fetchPage(title, episodes))
    ?? (bare === title ? undefined : await fetchPage(bare, episodes))
  if (page === undefined) {
    return {}
  }

  const episode = firstEpisodeOf(page.wikitext)

  return {
    page: `${page.title} (show)`,
    ...(episode !== undefined && { wikiEpisode: episode }),
  }
}

/**
 * What the two sources say of one record, each medium left unread for a
 * record the other alone tells.
 * @param {{ id?: string, name: { en: string }, source?: 'chapter' | 'episode' }} record The record.
 * @param {{ links: BookLinks, wiki: Wiki, titles: string[] }} read Every cached chapter page's links, the series' wiki and the record's pages on A Wiki of Ice and Fire.
 * @returns {Promise<Source>} The pages read and the numbers found.
 */
export async function thronesSourceOf(record, read) {
  /** @type {Source} */
  const book =
    record.source === 'episode' ?
      { only: 'episode' }
    : bookSourceOf(read.titles, read.links)
  /** @type {Source} */
  const show =
    record.source === 'chapter' || read.wiki.episodes === undefined ?
      { only: 'chapter' }
    : await showSourceOf(
        SHOW_TITLES[record.id ?? ''] ?? record.name.en,
        read.wiki.episodes,
      )
  const pages = [book.page, show.page].filter((page) => page !== undefined)

  return {
    ...book,
    ...show,
    ...(pages.length > 0 && { page: pages.join(' / ') }),
  }
}
