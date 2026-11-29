import { describe, expect, it } from 'vitest'

import { LOCALES } from '~/i18n/locales'
import type { Bookmark } from '~/lib/progress/episode'
import { opened, recordIn } from '~/test/gates'
import { loadedSeries } from '~/test/series'

import { characterPage, drawingsFor, relationshipsPage } from './pages.server'
import { type Reader, readerFor } from './reader.server'

const { archive } = loadedSeries('hunter-x-hunter')

// Independent expectations from the naming scenes, not the implementation.
const CHARACTERS = [
  ['ken-i-wang', 379],
  ['cashew', 379],
  ['keeney', 381],
  // #1143: the owner-checked naming scenes of the deferred candidates.
  ['babimyna', 371],
  ['tuffdy', 372],
  ['nagmum', 372],
  ['giuliano', 372],
  ['orau', 372],
  ['theta', 374],
  ['wolfe', 376],
  ['sun-bin', 377],
  ['brocco-li', 378],
  ['luini', 378],
  ['ittoku', 379],
  ['tsudonke', 380],
  ['mizuri', 380],
  ['yushohi', 381],
  ['gantai', 383],
  ['tamazo', 383],
  ['ridge', 383],
] as const

// #1143: records filed later whose gate moves to a scene in this window;
// their first relationships stay at the later chapters that tell them.
const MOVED = [
  { id: 'cleapatro', chapter: 371 },
  { id: 'coventoba', chapter: 374 },
  { id: 'hinrigh', chapter: 378 },
  { id: 'morena', chapter: 378 },
]

// #1143: the status each new record opens with at its gate. Hanzo kills
// Tuffdy in the chapter that names him; Wolfe died at 373.
const OPENING_STATUSES = [
  { id: 'tuffdy', chapter: 372, status: 'deceased' },
  { id: 'wolfe', chapter: 376, status: 'deceased' },
  { id: 'babimyna', chapter: 371, status: 'alive' },
  { id: 'luini', chapter: 378, status: 'alive' },
]

// #1143: a selection's targets at its gate, from the scenes.
const SELECTIONS = [
  {
    id: 'tuffdy',
    chapter: 372,
    targets: ['momoze-hui-guo-rou', 'hanzo', 'nagmum'],
  },
  {
    id: 'wolfe',
    chapter: 376,
    targets: ['camilla-hui-guo-rou', 'furykov', 'benjamin-hui-guo-rou'],
  },
  {
    id: 'luini',
    chapter: 378,
    targets: ['morena', 'nobunaga', 'phinks', 'feitan'],
  },
  { id: 'theta', chapter: 374, targets: ['tserriednich-hui-guo-rou'] },
  { id: 'ridge', chapter: 383, targets: ['basho', 'luzurus-hui-guo-rou'] },
]

// Deaths dated in this window, new and returning records alike.
const DEATHS = [
  ['keeney', 383],
  ['myuhan', 376],
  ['sale-sale-hui-guo-rou', 382],
  ['kacho-hui-guo-rou', 383],
] as const

const CASES = CHARACTERS.map(([id, chapter]) => ({ id, chapter }))

describe.each(LOCALES)('Kakin phase 3 in %s', (locale) => {
  const read = (bookmark: Bookmark): Reader =>
    readerFor(archive, bookmark, locale)

  it.each(CASES)(
    'opens $id and its drawing at chapter $chapter',
    ({ id, chapter }) => {
      const before = read({ mode: 'chapter', chapter: chapter - 1 })
      const reached = read({ mode: 'chapter', chapter })

      expect(opened(id, before)).toBe(false)
      expect(opened(id, reached)).toBe(true)
    },
  )

  it.each(CASES)(
    'opens $id’s dated facts only at its naming gate',
    ({ id, chapter }) => {
      const owner = recordIn(archive, id)
      const before = read({ mode: 'chapter', chapter: chapter - 1 })
      const reached = read({ mode: 'chapter', chapter })
      for (const field of ['affiliation', 'status'] as const) {
        expect(archive.reachedOf(before, owner, field)).toStrictEqual([])
        expect(archive.reachedOf(reached, owner, field)).toHaveLength(1)
      }
    },
  )

  it.each(MOVED)(
    'opens $id and its drawing at chapter $chapter',
    ({ id, chapter }) => {
      expect(opened(id, read({ mode: 'chapter', chapter: chapter - 1 }))).toBe(
        false,
      )
      expect(opened(id, read({ mode: 'chapter', chapter }))).toBe(true)
    },
  )

  it.each(OPENING_STATUSES)(
    'opens $id as $status at chapter $chapter',
    ({ id, chapter, status }) => {
      const owner = recordIn(archive, id)

      expect(
        archive.latestOf(
          read({ mode: 'chapter', chapter: chapter - 1 }),
          owner,
          'status',
        ),
      ).toBeUndefined()
      expect(
        archive.latestOf(read({ mode: 'chapter', chapter }), owner, 'status'),
      ).toBe(status)
    },
  )

  it.each(SELECTIONS)(
    'selects $id’s targets at chapter $chapter',
    ({ id, chapter, targets }) => {
      expect(
        relationshipsPage(id, read({ mode: 'chapter', chapter: chapter - 1 })),
      ).toStrictEqual([])
      expect(
        relationshipsPage(id, read({ mode: 'chapter', chapter })).map(
          ({ person }) => person.id,
        ),
      ).toStrictEqual(targets)
    },
  )

  describe.each<Bookmark>([
    { mode: 'episode', episode: 148 },
    { mode: 'season', season: 6, episode: 12 },
  ])('anime bookmark $mode', (bookmark) => {
    it.each([...CASES, ...MOVED])('omits $id from the anime', ({ id }) => {
      const reader = read(bookmark)

      expect(characterPage(id, reader)).toBeUndefined()
      expect(drawingsFor([id], reader)).toStrictEqual({})
    })
  })

  it('opens Keeney’s escape-plan relationship at chapter 383', () => {
    const owner = recordIn(archive, 'keeney')

    expect(
      archive.reachedOf(
        read({ mode: 'chapter', chapter: 382 }),
        owner,
        'relationships',
      ),
    ).toStrictEqual([])
    expect(
      archive.reachedOf(
        read({ mode: 'chapter', chapter: 383 }),
        owner,
        'relationships',
      ),
    ).toHaveLength(1)
  })

  it('adds Vergei’s Nen teacher only at chapter 375', () => {
    const owner = recordIn(archive, 'vergei')
    const before = archive.latestOf(
      read({ mode: 'chapter', chapter: 374 }),
      owner,
      'relationships',
    )
    const reached = archive.latestOf(
      read({ mode: 'chapter', chapter: 375 }),
      owner,
      'relationships',
    )

    expect(before?.map(({ character: id }) => id)).toStrictEqual(['kurapika'])
    expect(reached?.map(({ character: id }) => id)).toStrictEqual([
      'biscuit-krueger',
      'kurapika',
    ])
  })

  it.each(DEATHS)(
    'files %s as deceased only from chapter %i',
    (id, chapter) => {
      const owner = recordIn(archive, id)
      const before = read({ mode: 'chapter', chapter: chapter - 1 })
      const reached = read({ mode: 'chapter', chapter })

      expect(archive.latestOf(before, owner, 'status')).not.toBe('deceased')
      expect(archive.latestOf(reached, owner, 'status')).toBe('deceased')
    },
  )

  it('adds Illumi’s Troupe membership only at chapter 377', () => {
    const owner = recordIn(archive, 'illumi')
    const before = archive.latestOf(
      read({ mode: 'chapter', chapter: 376 }),
      owner,
      'affiliation',
    )
    const reached = archive.latestOf(
      read({ mode: 'chapter', chapter: 377 }),
      owner,
      'affiliation',
    )
    const anime = archive.latestOf(
      read({ mode: 'episode', episode: 148 }),
      owner,
      'affiliation',
    )

    expect(before?.en).not.toContain('Phantom Troupe')
    expect(reached?.en).toContain('Phantom Troupe')
    expect(anime?.en).not.toContain('Phantom Troupe')
  })
})
