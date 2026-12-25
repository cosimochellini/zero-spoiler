import { describe, expect, it } from 'vitest'

import type { LocalizedText } from '~/data/types'
import { type FactionUnit, readerOf } from '~/test/factionMembers'
import { recordIn } from '~/test/gates'
import { loadedSeries } from '~/test/series'

/**
 * The affiliations and roles of the Water Seven saga's characters that #2012
 * adds, moves or rewords: each scene in each medium, and the line before and
 * from it, in Italian and English. Who is in which group is pinned in
 * `./onePieceFactions.test`.
 */

const { archive } = loadedSeries('one-piece')

/** A line in Italian and in English. */
type Line = [italian: string, english: string]

interface Step {
  chapter: number
  /** None where the anime does not tell the step. */
  episode?: number
  /** None where nothing was told before. */
  from?: Line
  id: string
  to: Line
}

const DOCK_ONE: Line = [
  'Galley-La Company, caposquadra del Dock 1',
  'Galley-La Company, foreman of Dock One',
]
const FOREMAN: Line = ['Caposquadra del Dock 1', 'Foreman of Dock One']
const FRANKY_FAMILY: Line = ['Franky Family', 'Franky Family']
const SISTERS: Line = [
  'Sorelle della Franky Family',
  'Sisters of the Franky Family',
]
const DISMANTLER: Line = [
  'Smantellatore della Franky Family',
  'Franky Family dismantler',
]
const FRANKY: Line = [
  'Franky Family, capo; un tempo allievo di Tom',
  'Franky Family, boss; once Tom’s apprentice',
]
const ROBIN: Line = [
  'Ha lasciato i Pirati di Cappello di Paglia; un tempo studiosa di Ohara',
  'Left the Straw Hat Pirates; once a scholar of Ohara',
]
const SPANDINE: Line = [
  'Cipher Pol 9, capo vent’anni prima',
  'Cipher Pol 9, chief twenty years earlier',
]
const STRAW_HATS: Line = ['Pirati di Cappello di Paglia', 'Straw Hat Pirates']

const YARD = { episode: 248, chapter: 357 }

const AFFILIATIONS: Step[] = [
  {
    id: 'yokozuna',
    ...YARD,
    to: [
      'Un tempo animale domestico di Tom’s Workers',
      'Once the pet of Tom’s Workers',
    ],
  },
  {
    id: 'iceburg',
    ...YARD,
    from: [
      'Galley-La Company, presidente e sindaco di Water Seven',
      'Galley-La Company, president and mayor of Water Seven',
    ],
    to: [
      'Galley-La Company, presidente e sindaco di Water Seven; un tempo allievo di Tom',
      'Galley-La Company, president and mayor of Water Seven; once Tom’s apprentice',
    ],
  },
  {
    id: 'kokoro',
    ...YARD,
    from: [
      'Stazione Shift, capostazione del treno del mare',
      'Shift Station, station master of the sea train',
    ],
    to: [
      'Stazione Shift, capostazione del treno del mare; un tempo segretaria di Tom’s Workers',
      'Shift Station, station master of the sea train; once secretary of Tom’s Workers',
    ],
  },
  {
    id: 'franky',
    ...YARD,
    from: ['Franky Family, capo', 'Franky Family, boss'],
    to: FRANKY,
  },
  { id: 'franky', episode: 322, chapter: 437, from: FRANKY, to: STRAW_HATS },
  {
    id: 'corgi',
    episode: 253,
    chapter: 362,
    from: ['Governo Mondiale, funzionario', 'World Government, official'],
    to: [
      'Governo Mondiale, capo della sicurezza sul treno del mare',
      'World Government, head of security aboard the sea train',
    ],
  },
  {
    id: 'nico-robin',
    episode: 275,
    chapter: 392,
    from: [
      'Ha lasciato i Pirati di Cappello di Paglia',
      'Left the Straw Hat Pirates',
    ],
    to: ROBIN,
  },
  { id: 'nico-robin', episode: 278, chapter: 398, from: ROBIN, to: STRAW_HATS },
  { id: 'spandine', episode: 276, chapter: 394, to: SPANDINE },
  {
    id: 'spandine',
    episode: 301,
    chapter: 419,
    from: SPANDINE,
    to: [
      'Cipher Pol 9, ex capo; padre di Spandam',
      'Cipher Pol 9, former chief; Spandam’s father',
    ],
  },
  {
    id: 'paulie',
    chapter: 488,
    from: DOCK_ONE,
    to: [
      'Galley-La Company, vicepresidente',
      'Galley-La Company, vice president',
    ],
  },
  {
    id: 'kiwi-and-mozu',
    chapter: 654,
    from: FRANKY_FAMILY,
    to: [
      'Vecchio bar di Blueno, bariste; ex membri della Franky Family',
      'Blueno’s old bar, barkeepers; former members of the Franky Family',
    ],
  },
  {
    id: 'zambai',
    chapter: 657,
    from: FRANKY_FAMILY,
    to: [
      'Galley-La Company; ex membro della Franky Family',
      'Galley-La Company; former member of the Franky Family',
    ],
  },
]

const ROLES: Step[] = [
  {
    id: 'paulie',
    chapter: 488,
    from: FOREMAN,
    to: ['Vicepresidente della Galley-La', 'Vice president of Galley-La'],
  },
  {
    id: 'kiwi-and-mozu',
    chapter: 654,
    from: SISTERS,
    to: ['Bariste', 'Barkeepers'],
  },
  {
    id: 'zambai',
    chapter: 657,
    from: DISMANTLER,
    to: ['Smantellatore della Galley-La', 'Galley-La dismantler'],
  },
]

const CASES = [
  ...AFFILIATIONS.map((step) => ({ ...step, field: 'affiliation' as const })),
  ...ROLES.map((step) => ({ ...step, field: 'role' as const })),
].flatMap(({ chapter, episode, ...step }) => {
  const inChapters = { ...step, gate: chapter, unit: 'chapter' as const }
  return episode === undefined ? inChapters : (
      [{ ...step, gate: episode, unit: 'episode' as const }, inChapters]
    )
})

const latest = (
  id: string,
  field: 'affiliation' | 'role',
  [unit, count]: [FactionUnit, number],
): unknown =>
  archive.latestOf(readerOf(archive, unit, count), recordIn(archive, id), field)

const line = (text?: Line): LocalizedText | undefined =>
  text === undefined ? undefined : { it: text[0], en: text[1] }

describe('the affiliations and roles of the Water Seven saga’s characters', () => {
  it.each(CASES)(
    'change the $field of $id at $unit $gate, not before',
    ({ field, from, gate, id, to, unit }) => {
      expect(latest(id, field, [unit, gate - 1])).toStrictEqual(line(from))
      expect(latest(id, field, [unit, gate])).toStrictEqual(line(to))
    },
  )

  // Three cover stories the anime does not adapt.
  it.each([
    ['paulie', DOCK_ONE, FOREMAN],
    ['kiwi-and-mozu', FRANKY_FAMILY, SISTERS],
    ['zambai', FRANKY_FAMILY, DISMANTLER],
  ])('keep %s in the anime where its own episodes leave them', (...pin) => {
    const [id, affiliation, role] = pin
    const end: [FactionUnit, number] = ['episode', 1180]

    expect(latest(id, 'affiliation', end)).toStrictEqual(line(affiliation))
    expect(latest(id, 'role', end)).toStrictEqual(line(role))
  })
})
