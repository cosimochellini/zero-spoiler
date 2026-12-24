import { describe, expect, it } from 'vitest'

import { KAKIN_PHASE_1 } from '~/data/series/hunter-x-hunter/records/kakin-phase-1'
import { KAKIN_PLACE_ENTRIES } from '~/data/series/hunter-x-hunter/records/kakin-places'
import type { Field } from '~/data/types'
import { LOCALES } from '~/i18n/locales'
import { opened, recordIds, recordIn } from '~/test/gates'
import { loadedSeries } from '~/test/series'

import { homePage } from './home.server'
import { characterPage, drawingsFor, relationshipsPage } from './pages.server'
import { payloadsFor } from './payloads.server'
import { placePage } from './placePage.server'
import { readerFor } from './reader.server'

const archive = loadedSeries('hunter-x-hunter').archive

// Expected dates come from the named scenes in the phase inventory, not the records.
const GATES: [string, number][] = [
  ['beyond-netero', 340],
  ['golem', 347],
  ['benjamin-hui-guo-rou', 349],
  ['camilla-hui-guo-rou', 349],
  ['zhang-lei-hui-guo-rou', 349],
  ['tserriednich-hui-guo-rou', 343],
  ['tubeppa-hui-guo-rou', 349],
  ['tyson-hui-guo-rou', 349],
  ['luzurus-hui-guo-rou', 349],
  ['sale-sale-hui-guo-rou', 349],
  ['halkenburg-hui-guo-rou', 349],
  ['kacho-hui-guo-rou', 349],
  ['fugetsu-hui-guo-rou', 349],
  ['momoze-hui-guo-rou', 349],
  ['marayam-hui-guo-rou', 349],
  ['woble-hui-guo-rou', 349],
  ['izunavi', 350],
  ['unma-hui-guo-rou', 349],
  ['duazul-hui-guo-rou', 349],
  ['tang-zhao-li-hui-guo-rou', 349],
  ['katrono-hui-guo-rou', 349],
  ['swinko-swinko-hui-guo-rou', 349],
  ['seiko-hui-guo-rou', 349],
  ['zigg-zoldyck', 344],
  ['curly', 346],
  ['mark', 345],
  // #1141: the owner-checked naming scenes of the deferred candidates.
  ['nasubi-hui-guo-rou', 340],
  ['marione', 343],
  ['usamen', 343],
  ['pairo', 344],
  ['muherr', 346],
  ['pekotero', 346],
  ['mascher', 347],
  ['nugui', 349],
  // The arc's places, named in its opening chapters.
  ['dark-continent', 340],
  ['black-whale', 342],
]
const PINS: [string, Field, number][] = [
  ['beyond-netero', 'status', 341],
  ['gon-freecss', 'role', 344],
  ['gon-freecss', 'role', 345],
  ['leorio-paradinight', 'role', 343],
  ['leorio-paradinight', 'affiliation', 343],
  ['leorio-paradinight', 'epithet', 346],
  ['kurapika', 'role', 343],
  ['kurapika', 'affiliation', 343],
  ['kurapika', 'epithet', 346],
  ['kurapika', 'role', 350],
  ['hisoka', 'role', 351],
  ['hisoka', 'epithet', 351],
  ['hisoka', 'affiliation', 351],
  ['hisoka', 'affiliation', 357],
  ['ging-freecss', 'role', 340],
  ['ging-freecss', 'affiliation', 340],
  ['ging-freecss', 'role', 347],
  ['ging-freecss', 'affiliation', 347],
  ['shalnark', 'status', 357],
  ['kortopi', 'status', 357],
  ['chrollo', 'role', 351],
  ['cheadle-yorkshire', 'role', 340],
  ['pariston-hill', 'affiliation', 340],
  ['saiyu', 'affiliation', 348],
  // Relationship steps: Beyond's 341 selection, the 349 roster, a 350 hire.
  ['beyond-netero', 'relationships', 341],
  ['benjamin-hui-guo-rou', 'relationships', 349],
  ['unma-hui-guo-rou', 'relationships', 349],
  ['tyson-hui-guo-rou', 'relationships', 350],
  ['beyond-netero', 'relationships', 340],
  ['izunavi', 'relationships', 350],
  ['momoze-hui-guo-rou', 'relationships', 350],
  ['marayam-hui-guo-rou', 'relationships', 350],
  ['woble-hui-guo-rou', 'relationships', 350],
  ['golem', 'relationships', 347],
  ['zigg-zoldyck', 'relationships', 344],
  ['curly', 'relationships', 346],
  ['mark', 'relationships', 345],
  ['nasubi-hui-guo-rou', 'relationships', 349],
  ['usamen', 'relationships', 346],
  ['muherr', 'relationships', 347],
  ['oito-hui-guo-rou', 'relationships', 350],
]

// #1141: each new selection's targets at its first chapter, from the scenes.
const SELECTIONS: { chapter: number; id: string; targets: string[] }[] = [
  { id: 'nasubi-hui-guo-rou', chapter: 340, targets: ['beyond-netero'] },
  { id: 'marione', chapter: 343, targets: ['beyond-netero', 'ging-freecss'] },
  { id: 'usamen', chapter: 343, targets: ['beyond-netero', 'ging-freecss'] },
  { id: 'pairo', chapter: 344, targets: ['kurapika'] },
  {
    id: 'muherr',
    chapter: 346,
    targets: ['beyond-netero', 'ging-freecss', 'pariston-hill'],
  },
  { id: 'pekotero', chapter: 346, targets: ['beyond-netero', 'ging-freecss'] },
  {
    id: 'mascher',
    chapter: 347,
    targets: ['beyond-netero', 'ging-freecss', 'muherr', 'marione'],
  },
  {
    id: 'nugui',
    chapter: 349,
    targets: ['nasubi-hui-guo-rou', 'tserriednich-hui-guo-rou'],
  },
  {
    id: 'oito-hui-guo-rou',
    chapter: 350,
    targets: ['nasubi-hui-guo-rou', 'woble-hui-guo-rou', 'kurapika'],
  },
]

const ANIME_HIDDEN = [...GATES.map(([id]) => id), 'kakin-empire']

describe('Kakin phase 1’s records', () => {
  it('files exactly these records', () => {
    expect(
      recordIds([...KAKIN_PHASE_1.entries, ...KAKIN_PLACE_ENTRIES]),
    ).toStrictEqual(recordIds(GATES.map(([id]) => ({ id }))))
  })
})

describe.each(LOCALES)('Kakin phase 1 in %s', (locale) => {
  const read = (chapter: number): ReturnType<typeof readerFor> =>
    readerFor(archive, { mode: 'chapter', chapter }, locale)

  it.each(GATES)('opens %s and its drawing at chapter %i', (id, chapter) => {
    expect(opened(id, read(chapter - 1))).toBe(false)
    expect(opened(id, read(chapter))).toBe(true)
  })

  it.each(SELECTIONS)(
    'gates $id’s selection at chapter $chapter',
    ({ id, chapter, targets }) => {
      expect(relationshipsPage(id, read(chapter - 1))).toStrictEqual([])
      expect(
        relationshipsPage(id, read(chapter)).map(({ person }) => person.id),
      ).toStrictEqual(targets)
    },
  )

  it.each(['benjamin-hui-guo-rou', 'unma-hui-guo-rou'])(
    'links %s to the king at the roster',
    (id) => {
      expect(
        relationshipsPage(id, read(349)).map(({ person }) => person.id),
      ).toContain('nasubi-hui-guo-rou')
    },
  )

  it.each(PINS)('pins %s %s at chapter %i', (id, field, chapter) => {
    const owner = recordIn(archive, id)

    const expected = {
      revealedAtEpisode: 148,
      revealedAtChapter: chapter,
      source: 'chapter',
    }

    expect(
      archive
        .reachedOf(read(chapter - 1), owner, field)
        .map(({ gate }) => gate),
    ).not.toContainEqual(expected)
    expect(
      archive.reachedOf(read(chapter), owner, field).map(({ gate }) => gate),
    ).toContainEqual(expected)
  })

  it('preserves anime and season readers at the end of the anime', () => {
    for (const bookmark of [
      { mode: 'episode', episode: 148 },
      { mode: 'season', season: 6, episode: 12 },
    ] as const) {
      const reader = readerFor(archive, bookmark, locale)
      for (const [id] of GATES) {
        expect(characterPage(id, reader)).toBeUndefined()
        expect(drawingsFor([id], reader)).toStrictEqual({})
      }

      expect(homePage(reader).saga.id).toBe('election-arc')

      for (const [id, field] of PINS) {
        const owner = recordIn(archive, id)

        expect(
          archive
            .reachedOf(reader, owner, field)
            .some(
              ({ gate }) =>
                gate.source === 'chapter' && gate.revealedAtChapter >= 340,
            ),
        ).toBe(false)
      }
    }
  })

  it('does not send any Kakin character ID in anime payloads', () => {
    for (const { keys, run } of payloadsFor(archive)) {
      const payloadKeys = keys?.() ?? ['']
      for (const key of payloadKeys) {
        const payload = JSON.stringify(
          run({ mode: 'episode', episode: 148 }, locale, key),
        )
        for (const id of ANIME_HIDDEN) {
          expect(payload).not.toContain(JSON.stringify(id))
        }
      }
    }
  })

  it.each(['dark-continent', 'black-whale'])(
    'keeps the place %s from anime readers',
    (id) => {
      expect(
        placePage(
          id,
          readerFor(archive, { mode: 'episode', episode: 148 }, locale),
        ),
      ).toBeUndefined()
    },
  )

  it('opens Pairo already dead, in the flashback that names him', () => {
    expect(
      archive.latestOf(read(344), recordIn(archive, 'pairo'), 'status'),
    ).toBe('deceased')
  })

  it('opens the arc and registers its leads', () => {
    expect(homePage(read(339)).saga.id).toBe('election-arc')
    expect(homePage(read(340)).saga.id).toBe('kakin-arc')
    expect(archive.leads['kakin-arc']).toContain('beyond-netero')
    expect(archive.leads['kakin-arc']).toContain('kurapika')
  })
})
