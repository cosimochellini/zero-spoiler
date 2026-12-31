import { describe, expect, it } from 'vitest'

import { arcTableOf } from '~/data/arcs'
import { DRAWINGS } from '~/data/series/game-of-thrones/art'
import { archiveIn } from '~/data/source'
import { loadedSeries } from '~/test/series'
import { reader } from '~/test/thrones'

import { arcPage } from './arcs.server'
import { homePage } from './home.server'

const { archive } = loadedSeries('game-of-thrones')

/**
 * Every season with records: its heading's drawing and tint, and the last
 * episode and chapter of its stage, where a reader is still in it. Each
 * season draws its own landmark for the home page's frame (#1601); the
 * archive holds a season's drawing once it files a record (#1740). Seasons
 * 7 and 8 are the show's alone (#2548, #2631), so they have no chapter: a
 * book reader at 344 is still in season 6.
 */
const SEASONS = [
  { id: 'season-1', tint: 'ocher', episode: 10, chapter: 73 },
  { id: 'season-2', tint: 'red', episode: 20, chapter: 143 },
  { id: 'season-3', tint: 'ocher', episode: 30, chapter: 196 },
  { id: 'season-4', tint: 'wine', episode: 40, chapter: 225 },
  { id: 'season-5', tint: 'teal', episode: 50, chapter: 271 },
  { id: 'season-6', tint: 'vermilion', episode: 60, chapter: 344 },
  { id: 'season-7', tint: 'wine', episode: 67 },
  { id: 'season-8', tint: 'ice', episode: 73 },
] as const

/**
 * Where each season's heading opens: in episodes, the season's first in the
 * show's table, ten a season through season 6 (Game of Thrones Wiki, "List
 * of Game of Thrones episodes"), whatever its first record (#2065); in
 * chapters, its first record in the books, unchanged by #2065.
 */
const OPENINGS = [
  { id: 'season-1', episode: 1, chapter: 1 },
  { id: 'season-2', episode: 11, chapter: 74 },
  { id: 'season-3', episode: 21, chapter: 144 },
  { id: 'season-4', episode: 31, chapter: 197 },
  { id: 'season-5', episode: 41, chapter: 226 },
  { id: 'season-6', episode: 51, chapter: 278 },
  { id: 'season-7', episode: 61, chapter: 344 },
  { id: 'season-8', episode: 68, chapter: 344 },
] as const

/** Each season after the first, its first episode and the season before. */
const TURNS = OPENINGS.slice(1).map(({ episode, id }, at) => ({
  before: OPENINGS[at]?.id,
  episode,
  id,
}))

/** The heading a show reader's signal book shelves a character under. */
function shelfOf(id: string): string | undefined {
  const sections = archiveIn(archive, 'episode').bookSections
  const ids = sections.map(({ characters }) => characters.map((c) => c.id))
  return sections[ids.findIndex((shelved) => shelved.includes(id))]?.arc.id
}

describe('the seasons’ headings', () => {
  it('lists every season that files a record', () => {
    expect(
      archive.sagas
        .filter(({ entries }) => entries.length > 0)
        .map(({ heading }) => heading?.id),
    ).toStrictEqual(SEASONS.map(({ id }) => id))
  })

  it.each(SEASONS)('heads $id with its own drawing', ({ id, tint }) => {
    expect(archive.arcs.find((arc) => arc.id === id)).toMatchObject({
      visual: { art: id, tint },
    })
    expect(archive.drawings[id]).toStrictEqual(DRAWINGS[id])
  })

  it.each(
    SEASONS.flatMap((season) => {
      const { episode, id, tint } = season

      // A season the show alone tells has no last chapter.
      return [
        { count: episode, id, tint, unit: 'episode' as const },
        ...('chapter' in season ?
          [{ count: season.chapter, id, tint, unit: 'chapter' as const }]
        : []),
      ]
    }),
  )(
    'frames a reader at the last $unit of $id in it',
    ({ count, id, tint, unit }) => {
      expect(homePage(reader(unit, count)).saga.visual).toStrictEqual({
        strokes: DRAWINGS[id],
        tint,
      })
    },
  )

  it('opens each heading at its season’s first episode and its first chapter', () => {
    expect(
      archive.arcs.map(({ id, revealedAtChapter, revealedAtEpisode }) => ({
        id,
        episode: revealedAtEpisode,
        chapter: revealedAtChapter,
      })),
    ).toStrictEqual(OPENINGS)
  })

  it.each(TURNS)(
    'puts a show reader in $id at its first episode, not the one before',
    ({ before, episode, id }) => {
      const table = arcTableOf(archiveIn(archive, 'episode'))

      expect(table.at('episode', episode - 1)?.id).toBe(before)
      expect(table.at('episode', episode)?.id).toBe(id)
    },
  )

  it('shelves the records of season 5’s first episode under season 5', () => {
    // "The Wars to Come" (episode 41) is where Bowen Marsh, Rhaegal and
    // Viserion, filed in earlier seasons' modules, first appear; season 5's
    // own first record is at episode 42.
    expect(
      ['bowen-marsh', 'rhaegal', 'viserion'].map((id) => shelfOf(id)),
    ).toStrictEqual(['season-5', 'season-5', 'season-5'])
  })

  it('frames a show reader at episode 40 in season 4 and at 41 in season 5', () => {
    expect(homePage(reader('episode', 40)).saga.visual).toStrictEqual({
      strokes: DRAWINGS['season-4'],
      tint: 'wine',
    })
    expect(homePage(reader('episode', 41)).saga.visual).toStrictEqual({
      strokes: DRAWINGS['season-5'],
      tint: 'teal',
    })
  })
})

describe('the seventh season’s heading, the show’s alone', () => {
  // Season 7 files only show records (#2548), so its heading is the show's:
  // a book reader at the last chapter is still framed in season 6 and has
  // no season-7 page (#2551).
  it('frames a book reader at chapter 344 in season 6, with no season-7 page', () => {
    const r = reader('chapter', 344)

    expect(homePage(r).saga.visual).toStrictEqual({
      strokes: DRAWINGS['season-6'],
      tint: 'vermilion',
    })
    expect(arcPage('season-7', r)).toBeUndefined()
  })

  it('frames a show reader at episode 60 in season 6 and at 61 in season 7', () => {
    expect(homePage(reader('episode', 60)).saga.visual).toStrictEqual({
      strokes: DRAWINGS['season-6'],
      tint: 'vermilion',
    })
    expect(homePage(reader('episode', 61)).saga.visual).toStrictEqual({
      strokes: DRAWINGS['season-7'],
      tint: 'wine',
    })
    expect(
      arcPage('season-7', reader('episode', 60))?.detail.slot.open,
    ).not.toBe(true)
    expect(arcPage('season-7', reader('episode', 61))?.detail.slot.open).toBe(
      true,
    )
  })
})

describe('the eighth season’s cast row', () => {
  // Every season-8 lead, in the order `LEADS_BY_SEASON` files them, pinned
  // in one place: the Winterfell, Long Night, King's Landing, road south and
  // aftermath groups' (#2639, #2643, #2647, #2651, #2655).
  it('lists the leads of every group that has filed', () => {
    expect(archive.leads['season-8']).toStrictEqual([
      'jon-snow',
      'daenerys-targaryen',
      'jaime-lannister',
      'brienne-of-tarth',
      'arya-stark',
      'night-king',
      'cersei-lannister',
      'euron-greyjoy',
      'varys',
      'missandei',
      'bran-stark',
      'tyrion-lannister',
      'sansa-stark',
    ])
  })
})

describe('the eighth season’s heading, the show’s alone', () => {
  // Season 8 files only show records (#2631), so its heading is the show's:
  // a book reader at the last chapter is still framed in season 6 and has
  // no season-8 page. Its first record is at episode 68 (#2647).
  it('frames a book reader at chapter 344 in season 6, with no season-8 page', () => {
    const r = reader('chapter', 344)

    expect(homePage(r).saga.visual).toStrictEqual({
      strokes: DRAWINGS['season-6'],
      tint: 'vermilion',
    })
    expect(arcPage('season-8', r)).toBeUndefined()
  })

  it('frames a show reader at episode 67 in season 7 and at 68 in season 8', () => {
    expect(homePage(reader('episode', 67)).saga.visual).toStrictEqual({
      strokes: DRAWINGS['season-7'],
      tint: 'wine',
    })
    expect(homePage(reader('episode', 68)).saga.visual).toStrictEqual({
      strokes: DRAWINGS['season-8'],
      tint: 'ice',
    })
    expect(
      arcPage('season-8', reader('episode', 67))?.detail.slot.open,
    ).not.toBe(true)
    expect(arcPage('season-8', reader('episode', 68))?.detail.slot.open).toBe(
      true,
    )
  })
})
