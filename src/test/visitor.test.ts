import { describe, expect, it } from 'vitest'

import type { Bookmark } from '~/lib/progress/episode'
import { loadedSeries } from '~/test/series'
import { drawnFor, heldTo } from '~/test/visitor'

/**
 * The bookmarks the sweep holds a record page drawn with no bookmark to,
 * pinned from the scenes rather than read off the records (#1410): both
 * points for a record both media tell, its own source's alone for one only
 * a single source tells (#1431). `heldTo` builds them with the helper the
 * page itself is drawn by, so these keep it honest.
 */
const PINS: { held: Bookmark[]; id: string; series: string }[] = [
  // One Piece, a place: Foosha Village opens chapter 1, "Romance Dawn", and
  // episode 4, "Luffy's Past! The Red-haired Shanks Appears!".
  {
    series: 'one-piece',
    id: 'foosha-village',
    held: [
      { mode: 'episode', episode: 4 },
      { mode: 'chapter', chapter: 1 },
    ],
  },
  // Hunter x Hunter, an ability: Gido sets Battle Waltz's tops spinning
  // against Gon in chapter 49 and episode 29 (2011).
  {
    series: 'hunter-x-hunter',
    id: 'battle-waltz',
    held: [
      { mode: 'episode', episode: 29 },
      { mode: 'chapter', chapter: 49 },
    ],
  },
  // Hunter x Hunter, a place of the manga alone: chapter 134's map names the
  // Shiso Tree; no anime scene does.
  {
    series: 'hunter-x-hunter',
    id: 'shiso-tree',
    held: [{ mode: 'chapter', chapter: 134 }],
  },
  // One Piece, an arc (#1997): Enies Lobby opens chapter 375 and episode
  // 264, as the One Piece Wiki's arc box gives them.
  {
    series: 'one-piece',
    id: 'enies-lobby-arc',
    held: [
      { mode: 'episode', episode: 264 },
      { mode: 'chapter', chapter: 375 },
    ],
  },
  // Hunter x Hunter, an arc of the manga alone: the Succession Contest opens
  // at chapter 340, which the 2011 anime never reached.
  {
    series: 'hunter-x-hunter',
    id: 'kakin-arc',
    held: [{ mode: 'chapter', chapter: 340 }],
  },
  // Game of Thrones, a season's page (#2002): season 5 starts in "The Wars
  // to Come" (episode 41) and A Feast for Crows' prologue (site chapter
  // 226), its first record in the books.
  {
    series: 'game-of-thrones',
    id: 'season-5',
    held: [
      { mode: 'episode', episode: 41 },
      { mode: 'chapter', chapter: 226 },
    ],
  },
  // Game of Thrones, a place of the books alone: the judgment at Castle
  // Darry, Eddard III (site chapter 17).
  {
    series: 'game-of-thrones',
    id: 'darry',
    held: [{ mode: 'chapter', chapter: 17 }],
  },
  // Game of Thrones, a place of the show alone: Robert's hunt in the
  // Kingswood, "A Golden Crown" (season 1, episode 6).
  {
    series: 'game-of-thrones',
    id: 'kingswood',
    held: [{ mode: 'episode', episode: 6 }],
  },
]

describe('the bookmarks a record page with no bookmark is held to', () => {
  it.each(PINS)('$id in $series', ({ held, id, series }) => {
    expect(
      heldTo(loadedSeries(series).archive, {
        bookmark: null,
        key: id,
        payload: { drawnAt: 'record' },
      }),
    ).toStrictEqual(held)
  })
})

// A record of one source only is drawn from that source's copy, at the one
// bookmark it is held to; any other with no bookmark, from the copy of none.
describe('the bookmark whose copy draws a record page with no bookmark', () => {
  it.each(PINS)('$id in $series', ({ held, id, series }) => {
    expect(
      drawnFor(loadedSeries(series).archive, {
        bookmark: null,
        key: id,
        payload: { drawnAt: 'record' },
      }),
    ).toStrictEqual(held.length === 1 ? held[0] : null)
  })
})

/**
 * The bookmarks an arc page's bands with no bookmark are held to (#2043):
 * the demo's end once the demo has reached the arc, else the arc's own
 * first appearance. One Piece's demo runs through episode 336 and chapter
 * 441, the end of the Water Seven saga (owner, 2026-11-28); Hunter x
 * Hunter's through the Hunter Exam, episode 26 (2011) and chapter 43.
 */
const BAND_PINS: { held: Bookmark[]; id: string; series: string }[] = [
  // Enies Lobby (ep 264, ch 375) is inside the demo.
  {
    series: 'one-piece',
    id: 'enies-lobby-arc',
    held: [
      { mode: 'episode', episode: 336 },
      { mode: 'chapter', chapter: 441 },
    ],
  },
  {
    series: 'hunter-x-hunter',
    id: 'hunter-exam-arc',
    held: [
      { mode: 'episode', episode: 26 },
      { mode: 'chapter', chapter: 43 },
    ],
  },
  // Thriller Bark opens episode 337 and chapter 442, one past the demo, as
  // the One Piece Wiki's arc box gives them.
  {
    series: 'one-piece',
    id: 'thriller-bark-arc',
    held: [
      { mode: 'episode', episode: 337 },
      { mode: 'chapter', chapter: 442 },
    ],
  },
  // Heavens Arena opens episode 27 (2011) and chapter 44.
  {
    series: 'hunter-x-hunter',
    id: 'heavens-arena-arc',
    held: [
      { mode: 'episode', episode: 27 },
      { mode: 'chapter', chapter: 44 },
    ],
  },
  // The Succession Contest, the manga's alone, at chapter 340.
  {
    series: 'hunter-x-hunter',
    id: 'kakin-arc',
    held: [{ mode: 'chapter', chapter: 340 }],
  },
  // Game of Thrones' season 1 is the demo, which ends at episode 10 and
  // chapter 73, the last of A Game of Thrones (#2002).
  {
    series: 'game-of-thrones',
    id: 'season-1',
    held: [
      { mode: 'episode', episode: 10 },
      { mode: 'chapter', chapter: 73 },
    ],
  },
  // Season 2 is past it: "The North Remembers" (episode 11) and A Clash of
  // Kings' prologue (site chapter 74).
  {
    series: 'game-of-thrones',
    id: 'season-2',
    held: [
      { mode: 'episode', episode: 11 },
      { mode: 'chapter', chapter: 74 },
    ],
  },
]

describe('the bookmarks an arc page’s bands with no bookmark are held to', () => {
  it.each(BAND_PINS)('$id in $series', ({ held, id, series }) => {
    expect(
      heldTo(loadedSeries(series).archive, {
        bookmark: null,
        key: id,
        payload: { drawnAt: 'band' },
      }),
    ).toStrictEqual(held)
  })
})
