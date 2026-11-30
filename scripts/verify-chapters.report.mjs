// What `./verify-chapters.mjs` prints: one markdown table per verdict, the
// chapter verdicts then the episode ones, after the list of the book chapter
// pages the Firecrawl cache lacks for a series read in books (Game of
// Thrones). Kept apart so the script stays readable.
import { notCachedLine } from './awoiaf-cache.mjs'

export const EPISODE_ONLY = 'episode only'
export const CHAPTER_ONLY = 'chapter only'

/** @typedef {{ id: string, kind: string, filed: number, episode: number, page?: string, wiki?: number, wikiEpisode?: number, verdict: string, episodeVerdict: string }} Row */

/**
 * A markdown table of the rows one filter keeps, under a heading.
 * @param {string} title The heading.
 * @param {Row[]} rows The rows to list.
 * @param {(row: Row) => (number | string | undefined)[]} cells The three columns after kind and record.
 * @returns {string} The heading and the table, or a one-line "none".
 */
function table(title, rows, cells) {
  const heading = `### ${title} (${String(rows.length)})`
  if (rows.length === 0) {
    return `${heading}\n\nnone`
  }

  const lines = rows.map(
    (row) =>
      `| ${[row.kind, row.id, ...cells(row)].map((cell = '—') => String(cell)).join(' | ')} |`,
  )

  return `${heading}\n\n| kind | record | filed | wiki | page |\n| --- | --- | ---: | ---: | --- |\n${lines.join('\n')}`
}

/**
 * The list of the book chapter pages the cache lacks, under a heading.
 * @param {string[]} missing The pages.
 * @returns {string} The heading and one line per page, or a one-line "none".
 */
function uncachedList(missing) {
  const lines = missing.map((page) => `- ${notCachedLine(page)}`)

  return `### not cached (${String(missing.length)})\n\n${lines.length === 0 ? 'none' : lines.join('\n')}`
}

/**
 * The whole report, and whether the run fails: on a record too low,
 * unresolved or off its pin, or on a book chapter page the cache lacks.
 * @param {Row[]} rows One row per record.
 * @param {{ thrones: boolean, missing: string[] }} run Whether the series reads its show on a wiki of its own, and the book chapter pages the cache lacks.
 * @returns {{ text: string, wrong: boolean }} The report and the verdict.
 */
export function reportOf(rows, { thrones, missing }) {
  const failures = ['too low', 'unresolved', 'pin mismatch']
  const wrong =
    missing.length > 0
    || rows.some((row) =>
      failures.some(
        (failure) => row.verdict === failure || row.episodeVerdict === failure,
      ),
    )
  // A table a series never fills is left out, unless the series reads its
  // show on a wiki of its own.
  const shown = (
    /** @type {string[]} */ verdicts,
    /** @type {'verdict' | 'episodeVerdict'} */ field,
  ) =>
    verdicts.filter(
      (verdict) => thrones || rows.some((row) => row[field] === verdict),
    )
  const verdicts = [
    ...failures,
    'equal',
    'kept',
    ...shown([EPISODE_ONLY], 'verdict'),
  ]
  const episodeVerdicts = [
    'too low',
    'kept',
    'pin mismatch',
    ...shown(['unresolved', CHAPTER_ONLY], 'episodeVerdict'),
  ]
  const tables = verdicts.map((verdict) =>
    table(
      verdict,
      rows.filter((row) => row.verdict === verdict),
      (row) => [row.filed, row.wiki, row.page],
    ),
  )
  const episodes = episodeVerdicts.map((verdict) =>
    table(
      `episode ${verdict}`,
      rows.filter((row) => row.episodeVerdict === verdict),
      (row) => [row.episode, row.wikiEpisode, row.page],
    ),
  )
  const uncached = thrones ? [uncachedList(missing)] : []

  return { text: [...uncached, ...tables, ...episodes].join('\n\n'), wrong }
}
