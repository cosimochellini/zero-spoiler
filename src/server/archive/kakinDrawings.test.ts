import { describe, expect, it } from 'vitest'

import { LOCALES } from '~/i18n/locales'
import type { Bookmark } from '~/lib/progress/episode'
import { loadedSeries } from '~/test/series'

import { drawingsFor } from './pages.server'
import { readerFor } from './reader.server'

const { archive } = loadedSeries('hunter-x-hunter')

// Every stage of chapters 340–420 (#1154, #1156, #1158), at the chapter the
// wiki gives it.
const STAGES = [
  { id: 'musse', chapter: 366, change: 'first' },
  { id: 'rihan', chapter: 374, change: 'first' },
  { id: 'onior', chapter: 378, change: 'first' },
  { id: 'keeney', chapter: 381, change: 'first' },
  { id: 'shikaku', chapter: 382, change: 'first' },
  { id: 'sumidori', chapter: 386, change: 'first' },
  { id: 'yokotani', chapter: 394, change: 'first' },
  { id: 'pariston-hill', chapter: 340, change: 'allegiance to Beyond' },
  { id: 'ging-freecss', chapter: 347, change: 'remote punch' },
  { id: 'saiyu', chapter: 348, change: 'spy for Beyond' },
  { id: 'nasubi-hui-guo-rou', chapter: 349, change: 'beast' },
  { id: 'chrollo', chapter: 353, change: 'disguise' },
  { id: 'hisoka', chapter: 356, change: 'presumed death' },
  { id: 'hisoka', chapter: 357, change: 'return' },
  { id: 'shalnark', chapter: 357, change: 'death' },
  { id: 'kortopi', chapter: 357, change: 'death' },
  { id: 'momoze-hui-guo-rou', chapter: 361, change: 'beast' },
  { id: 'hanzo', chapter: 361, change: 'bodyguard’s suit' },
  { id: 'halkenburg-hui-guo-rou', chapter: 361, change: 'beast' },
  { id: 'sayird', chapter: 361, change: 'beast gone' },
  { id: 'benjamin-hui-guo-rou', chapter: 362, change: 'beast' },
  { id: 'izunavi', chapter: 362, change: 'bodyguard’s suit' },
  { id: 'camilla-hui-guo-rou', chapter: 362, change: 'beast' },
  { id: 'zhang-lei-hui-guo-rou', chapter: 362, change: 'beast' },
  { id: 'tserriednich-hui-guo-rou', chapter: 362, change: 'beast' },
  { id: 'tubeppa-hui-guo-rou', chapter: 362, change: 'beast' },
  { id: 'tyson-hui-guo-rou', chapter: 362, change: 'beast' },
  { id: 'luzurus-hui-guo-rou', chapter: 362, change: 'beast' },
  { id: 'sale-sale-hui-guo-rou', chapter: 362, change: 'beast' },
  { id: 'vincent', chapter: 364, change: 'death' },
  { id: 'bill', chapter: 364, change: 'Ken' },
  { id: 'tserriednich-hui-guo-rou', chapter: 366, change: 'aura' },
  { id: 'oito-hui-guo-rou', chapter: 367, change: 'Little Eye' },
  { id: 'oito-hui-guo-rou', chapter: 369, change: 'Little Eye ended' },
  { id: 'marayam-hui-guo-rou', chapter: 366, change: 'beast' },
  { id: 'momoze-hui-guo-rou', chapter: 368, change: 'death' },
  { id: 'hanzo', chapter: 372, change: 'Hanzo Skill 4' },
  { id: 'benjamin-hui-guo-rou', chapter: 373, change: 'Benjamin Baton' },
  { id: 'camilla-hui-guo-rou', chapter: 373, change: 'Cat’s Name' },
  { id: 'musse', chapter: 373, change: 'death' },
  { id: 'fugetsu-hui-guo-rou', chapter: 374, change: 'door' },
  { id: 'zhang-lei-hui-guo-rou', chapter: 374, change: 'coin' },
  { id: 'myuhan', chapter: 376, change: 'death' },
  { id: 'neon-nostrade', chapter: 377, change: 'presumed death' },
  { id: 'illumi', chapter: 377, change: 'Phantom Troupe' },
  { id: 'sale-sale-hui-guo-rou', chapter: 381, change: 'beast eaten' },
  { id: 'rihan', chapter: 381, change: 'Predator' },
  { id: 'sale-sale-hui-guo-rou', chapter: 382, change: 'death' },
  { id: 'halkenburg-hui-guo-rou', chapter: 382, change: 'bow' },
  { id: 'kacho-hui-guo-rou', chapter: 383, change: 'death and beast' },
  { id: 'keeney', chapter: 383, change: 'death' },
  { id: 'tserriednich-hui-guo-rou', chapter: 385, change: 'Laplace Devil' },
  { id: 'theta', chapter: 385, change: 'brand' },
  { id: 'hinrigh', chapter: 390, change: 'Biohazard' },
  { id: 'bill', chapter: 388, change: 'Erigeron' },
  { id: 'shikaku', chapter: 386, change: 'death' },
  { id: 'luini', chapter: 393, change: 'death' },
  { id: 'sarasa', chapter: 397, change: 'death' },
  { id: 'terebellum', chapter: 399, change: 'Sweet Home' },
  { id: 'yokotani', chapter: 399, change: 'LSDF' },
  { id: 'beyond-netero', chapter: 401, change: 'curse' },
  { id: 'longhi', chapter: 401, change: 'Moonlight Act' },
  { id: 'balsamilco', chapter: 403, change: 'Halkenburg’s possession' },
  { id: 'halkenburg-hui-guo-rou', chapter: 404, change: 'death' },
  { id: 'bonolenov', chapter: 405, change: 'Metamorphosen' },
  { id: 'lynch-fullbokko', chapter: 405, change: 'death' },
  { id: 'quorolle', chapter: 405, change: 'trench coat' },
  { id: 'sodom', chapter: 405, change: 'white coat' },
  { id: 'morena', chapter: 408, change: 'Carnival Orphan' },
  { id: 'borksen', chapter: 410, change: 'Heil-Ly' },
  { id: 'woble-hui-guo-rou', chapter: 412, change: 'missing' },
  { id: 'furykov', chapter: 415, change: 'Combo Master' },
  { id: 'fukataki', chapter: 416, change: 'death' },
  { id: 'balsamilco', chapter: 417, change: 'himself again' },
]

/** A character's status as a reader at a bookmark sees it. */
function statusAt(
  id: string,
  bookmark: Bookmark,
  locale: (typeof LOCALES)[number],
): string | undefined {
  const character = archive.getCharacter(id)
  if (character === undefined) {
    throw new Error(`Missing character ${id}`)
  }
  return archive.latestOf(
    readerFor(archive, bookmark, locale),
    character,
    'status',
  )
}

function inChapter(chapter: number): Bookmark {
  return { mode: 'chapter', chapter }
}

function inEpisode(episode: number): Bookmark {
  return { mode: 'episode', episode }
}

/** One record's drawing at a bookmark, or nothing while it is closed. */
function drawingAt(
  id: string,
  bookmark: Bookmark,
  locale: (typeof LOCALES)[number],
): ReturnType<typeof drawingsFor>[string] | undefined {
  return drawingsFor([id], readerFor(archive, bookmark, locale))[id]
}

describe('Chrollo’s disguise', () => {
  it.each(LOCALES)('ends with the fight, in %s', (locale) => {
    // A temporary costume: from chapter 357 he is in his coat again, his
    // first drawing, and never before.
    const coat = drawingAt('chrollo', inChapter(352), locale)

    expect(drawingAt('chrollo', inChapter(357), locale)).toStrictEqual(coat)
    expect(drawingAt('chrollo', inChapter(356), locale)).not.toStrictEqual(coat)
  })
})

describe('Salé-salé’s beast', () => {
  it.each(LOCALES)('is gone when Predator eats it, in %s', (locale) => {
    // Chapter 381 is his first drawing again; the beast showed from 362.
    const first = drawingAt('sale-sale-hui-guo-rou', inChapter(361), locale)

    expect(
      drawingAt('sale-sale-hui-guo-rou', inChapter(381), locale),
    ).toStrictEqual(first)
  })
})

describe('Hisoka’s presumed death', () => {
  it.each(LOCALES)('is filed at its stage’s chapter, in %s', (locale) => {
    expect(statusAt('hisoka', inChapter(355), locale)).toBe('alive')
    expect(statusAt('hisoka', inChapter(356), locale)).toBe('presumed-dead')
    expect(statusAt('hisoka', inChapter(357), locale)).toBe('alive')
    expect(statusAt('hisoka', inEpisode(148), locale)).toBe('alive')
  })
})

describe('Neon’s presumed death', () => {
  it.each(LOCALES)('is filed at its stage’s chapter, in %s', (locale) => {
    expect(statusAt('neon-nostrade', inChapter(376), locale)).toBe('alive')
    expect(statusAt('neon-nostrade', inChapter(377), locale)).toBe(
      'presumed-dead',
    )
    expect(statusAt('neon-nostrade', inEpisode(148), locale)).toBe('alive')
  })
})

// The Election's reveal stages, shown in both media (#2162): Cross Game at
// episode 138 / chapter 321, pinned at Mizaistom's chapter, and Priest Staff.
const ELECTION_STAGES = [
  { id: 'mizaistom-nana', episode: 138, chapter: 326, change: 'Cross Game' },
  { id: 'saiyu', episode: 139, chapter: 321, change: 'Priest Staff' },
]

describe.each(ELECTION_STAGES)(
  '$id’s $change drawing',
  ({ id, episode, chapter }) => {
    it.each(LOCALES)('changes at its pair, never before, in %s', (locale) => {
      expect(drawingAt(id, inEpisode(episode), locale)).not.toStrictEqual(
        drawingAt(id, inEpisode(episode - 1), locale),
      )
      expect(drawingAt(id, inChapter(chapter), locale)).not.toStrictEqual(
        drawingAt(id, inChapter(chapter - 1), locale),
      )
    })
  },
)

describe('Kakin redrawings', () => {
  it.each(STAGES.filter(({ change }) => change !== 'first'))(
    'pins $id’s $change stage at the anime ceiling',
    ({ id, chapter }) => {
      const steps = archive.timelines.find(
        (row) => row.owner.id === id && row.field === 'redrawing',
      )?.timeline
      expect(steps).toContainEqual(
        expect.objectContaining({ episode: 148, chapter, source: 'chapter' }),
      )
    },
  )
})

describe.each(STAGES)('$id’s $change drawing', ({ id, chapter }) => {
  it.each(LOCALES)('changes at its chapter, never before, in %s', (locale) => {
    expect(drawingAt(id, inChapter(chapter), locale)).toBeDefined()
    expect(drawingAt(id, inChapter(chapter), locale)).not.toStrictEqual(
      drawingAt(id, inChapter(chapter - 1), locale),
    )
  })

  it.each(LOCALES)('never reaches an anime reader, in %s', (locale) => {
    // The anime ends at episode 148 before Kakin: a returning record keeps
    // the drawing it had, and a Kakin record stays closed.
    const last = drawingAt(id, inEpisode(148), locale)

    expect(last).toStrictEqual(drawingAt(id, inEpisode(147), locale))
    expect(last).not.toStrictEqual(drawingAt(id, inChapter(chapter), locale))
  })
})
