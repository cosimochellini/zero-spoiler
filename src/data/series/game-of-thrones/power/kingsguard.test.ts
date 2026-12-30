import { describe, expect, it } from 'vitest'

import { BODIES } from '~/data/series/game-of-thrones/power'
import type { Bookmark } from '~/lib/progress/episode'
import { powerPage } from '~/server/archive/power.server'
import { readerFor } from '~/server/archive/reader.server'
import { seatsOf, U, V } from '~/test/power'
import { loadedSeries } from '~/test/series'

import { KINGSGUARD } from './kingsguard'

const THRONES = loadedSeries('game-of-thrones')

/** The Kingsguard's seats at a bookmark: holder ids, `vacant` or `unknown`. */
const guardAt = (bookmark: Bookmark): string[] | undefined =>
  seatsOf(THRONES, 'kingsguard', bookmark)

/** Which description version (its index) the page sends at a bookmark. */
function versionAt(bookmark: Bookmark): number {
  const sent = powerPage(
    readerFor(THRONES.archive, bookmark, 'en'),
  ).bodies.find(({ id }) => id === 'kingsguard')?.description

  return KINGSGUARD.description.findIndex(({ value }) => value.en === sent)
}

/**
 * The seats in their order: the Lord Commander, then the sworn brothers'
 * seats as the story tells them, each with the knight first named in it.
 */
const COMMAND = [U, 'jaime-lannister']
const BARRISTAN = ['barristan-selmy', 'jaime-lannister']

// The books, seat by seat.
const MERYN = [...BARRISTAN, 'meryn-trant']
const BOROS = [...MERYN, 'boros-blount']
const MANDON = [...BOROS, 'mandon-moore']
// Preston Greenfield's record opens at 92: the seat waits unnamed for it.
const DISMISSED = [
  'jaime-lannister',
  'sandor-clegane',
  'meryn-trant',
  'boros-blount',
  'mandon-moore',
  U,
  'arys-oakheart',
]
const DRAWBRIDGE = DISMISSED.with(5, 'preston-greenfield')
const RIOT = DISMISSED.with(5, V)
const SWORN_IN = RIOT.with(3, 'osmund-kettleblack').with(5, 'balon-swann')
const DESERTED = SWORN_IN.with(1, V)
const LORAS = DESERTED.with(1, 'loras-tyrell')
const DROWNED = LORAS.with(4, V)
const RESTORED = DROWNED.with(4, 'boros-blount')
const GREENBLOOD = RESTORED.with(6, V)
const STRONG = GREENBLOOD.with(6, 'robert-strong')

// The show, which never names a seventh knight.
const SHOW_DISMISSED = DISMISSED.slice(0, 3)
const BLACKWATER = ['jaime-lannister', V, 'meryn-trant', 'boros-blount', V]
const WEDDING = [...BLACKWATER, U]
const BRAAVOS = WEDDING.with(2, V)
const GREAT_SEPT = BRAAVOS.with(0, V)
const NO_ONE = GREAT_SEPT.with(2, 'gregor-clegane')
const FALLEN = NO_ONE.with(2, V)

describe('the Kingsguard', () => {
  it.each([
    [4, undefined],
    [5, COMMAND],
    [15, COMMAND],
    [16, BARRISTAN],
    [29, BARRISTAN],
    [30, MERYN],
    [33, MERYN],
    [34, BOROS],
    [51, BOROS],
    [52, MANDON],
    [57, MANDON],
    [58, DISMISSED],
    [91, DISMISSED],
    [92, DRAWBRIDGE],
    [114, DRAWBRIDGE],
    [115, RIOT],
    [122, RIOT],
    [123, SWORN_IN],
    [135, SWORN_IN],
    [136, DESERTED],
    [138, DESERTED],
    [139, LORAS],
    [140, LORAS],
    [141, DROWNED],
    [155, DROWNED],
    [156, RESTORED],
    [246, RESTORED],
    [247, GREENBLOOD],
    [336, GREENBLOOD],
    [337, STRONG],
    [344, STRONG],
  ])('seat at chapter %i what the books have told', (chapter, seats) => {
    expect(guardAt({ mode: 'chapter', chapter })).toStrictEqual(seats)
  })

  it.each([
    [1, COMMAND],
    [2, COMMAND],
    [3, BARRISTAN],
    [7, BARRISTAN],
    [8, SHOW_DISMISSED],
    [18, SHOW_DISMISSED],
    // Mandon Moore is named and killed in the same episode.
    [19, BLACKWATER],
    // The show never fills the deserter's seat or Mandon's by name.
    [20, BLACKWATER],
    [30, BLACKWATER],
    // Named once, never shown: the seat stands with no one named.
    [31, WEDDING],
    [49, WEDDING],
    [50, BRAAVOS],
    [55, BRAAVOS],
    [56, GREAT_SEPT],
    [57, GREAT_SEPT],
    [58, NO_ONE],
    // Season 7 (#2574) names no knight and no Lord Commander.
    [60, NO_ONE],
    [61, NO_ONE],
    [67, NO_ONE],
    [71, NO_ONE],
    // Past episode 60, only a death changes a seat: Gregor's at 72.
    [72, FALLEN],
    [73, FALLEN],
  ])('seat at episode %i what the show has told', (episode, seats) => {
    expect(guardAt({ mode: 'episode', episode })).toStrictEqual(seats)
  })

  it.each([
    [{ mode: 'chapter', chapter: 5 }, 0],
    [{ mode: 'chapter', chapter: 57 }, 0],
    [{ mode: 'chapter', chapter: 58 }, 1],
    [{ mode: 'chapter', chapter: 344 }, 1],
    [{ mode: 'episode', episode: 1 }, 0],
    [{ mode: 'episode', episode: 7 }, 0],
    [{ mode: 'episode', episode: 8 }, 1],
    [{ mode: 'episode', episode: 73 }, 1],
  ] satisfies [Bookmark, number][])(
    'describe the body at %j with version %i',
    (bookmark, version) => {
      expect(versionAt(bookmark)).toBe(version)
    },
  )

  // The epic's order (#2504): the throne and its council, the Kingsguard,
  // the Night's Watch, the Lords Paramount.
  it('stands before the Night’s Watch in the list', () => {
    const ids = BODIES.map(({ id }) => id)

    expect(ids).toContain('nights-watch')
    expect(ids.indexOf('kingsguard')).toBe(ids.indexOf('nights-watch') - 1)
  })

  it.each([
    {
      locale: 'en',
      name: 'Kingsguard',
      lead: 'Lord Commander',
      brother: 'Sworn brother',
    },
    {
      locale: 'it',
      name: 'Guardia reale',
      lead: 'Lord Comandante',
      brother: 'Confratello giurato',
    },
  ] as const)(
    'names the body and titles every seat in $locale',
    ({ locale, name, lead, brother }) => {
      const body = powerPage(
        readerFor(THRONES.archive, { mode: 'chapter', chapter: 344 }, locale),
      ).bodies.find(({ id }) => id === 'kingsguard')

      expect(body?.name).toBe(name)
      expect(body?.seats.map(({ title }) => title)).toStrictEqual([
        lead,
        ...Array.from({ length: 6 }, () => brother),
      ])
    },
  )
})
