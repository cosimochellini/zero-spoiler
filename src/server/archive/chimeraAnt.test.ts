import { describe, expect, it } from 'vitest'

import { REDRAWINGS } from '~/data/series/hunter-x-hunter/art'
import { chimeraAnt } from '~/data/series/hunter-x-hunter/records/chimera-ant'
import { type Locale, LOCALES } from '~/i18n/locales'
import type { Bookmark } from '~/lib/progress/episode'
import { leaksOf } from '~/test/fog'
import {
  bookmarkAt as at,
  gateCases,
  opened,
  recordIds,
  recordIn,
  stageMissedAt,
} from '~/test/gates'
import { loadedSeries } from '~/test/series'

import { characterPage, drawingsFor } from './pages.server'
import { placePage } from './placePage.server'
import { type Reader, readerFor } from './reader.server'
import { relationshipsOf } from './relationships.server'

const series = loadedSeries('hunter-x-hunter')
const { archive } = series

interface Row {
  chapter: number
  episode: number
  id: string
  place: boolean
  source?: 'chapter' | 'episode'
}

const RECORDS: Row[] = [
  { id: 'spinner-clow', episode: 77, chapter: 186, place: false },
  { id: 'banana-kavaro', episode: 77, chapter: 186, place: false },
  { id: 'monta-yuras', episode: 77, chapter: 186, place: false },
  { id: 'stick-dinner', episode: 77, chapter: 186, place: false },
  { id: 'ngl', episode: 78, chapter: 188, place: true },
  { id: 'neferpitou', episode: 84, chapter: 198, place: false },
]
/**
 * Chimera Ant phase 2 (#1021): every record at the first chapter and episode
 * whose synopsis names it. A record one medium alone names opens only for
 * that medium's readers; its other number only orders it.
 */
const PHASE_TWO: Row[] = [
  { id: 'lin-koshi', episode: 77, chapter: 186, place: false },
  { id: 'podungo-lapoy', episode: 77, chapter: 186, place: false },
  { id: 'wong', episode: 77, chapter: 187, place: false, source: 'episode' },
  { id: 'kurt', episode: 77, chapter: 187, place: false, source: 'episode' },
  { id: 'haruna', episode: 77, chapter: 187, place: false, source: 'episode' },
  { id: 'gyro', episode: 78, chapter: 203, place: false },
  { id: 'pekuba', episode: 79, chapter: 189, place: false, source: 'episode' },
  { id: 'reina', episode: 80, chapter: 189, place: false },
  { id: 'balda', episode: 80, chapter: 190, place: false },
  { id: 'peggy', episode: 79, chapter: 189, place: false, source: 'chapter' },
  { id: 'zazan', episode: 84, chapter: 189, place: false },
  { id: 'pike', episode: 80, chapter: 190, place: false, source: 'chapter' },
  { id: 'cheetu', episode: 79, chapter: 192, place: false },
  { id: 'rammot', episode: 79, chapter: 192, place: false },
  { id: 'hagya', episode: 106, chapter: 192, place: false },
  { id: 'yunju', episode: 79, chapter: 193, place: false },
  { id: 'baro', episode: 83, chapter: 195, place: false, source: 'chapter' },
  { id: 'morel-mackernasey', episode: 86, chapter: 199, place: false },
  { id: 'palm-siberia', episode: 86, chapter: 200, place: false },
  { id: 'knov', episode: 86, chapter: 200, place: false },
  { id: 'knuckle-bine', episode: 86, chapter: 200, place: false },
  { id: 'shoot-mcmahon', episode: 86, chapter: 200, place: false },
  { id: 'shaiapouf', episode: 86, chapter: 202, place: false },
  { id: 'menthuthuyoupi', episode: 86, chapter: 202, place: false },
  { id: 'baital', episode: 88, chapter: 205, place: false, source: 'chapter' },
  { id: 'colt', episode: 92, chapter: 214, place: false },
  { id: 'meruem', episode: 92, chapter: 215, place: false },
  // Filed for the ranks page (#1447).
  { id: 'chimera-ant-queen', episode: 77, chapter: 187, place: false },
  // The manga alone names it, at chapter 186; episode 76 only orders it.
  {
    id: 'kakin-empire',
    episode: 76,
    chapter: 186,
    place: true,
    source: 'chapter',
  },
  { id: 'dr-lee', episode: 92, chapter: 215, place: false, source: 'chapter' },
  { id: 'chimera-ant-nest', episode: 78, chapter: 188, place: true },
  { id: 'd2-manufacturing-plant', episode: 82, chapter: 192, place: true },
  { id: 'republic-of-east-gorteau', episode: 92, chapter: 216, place: true },
  {
    id: 'royal-palace-of-east-gorteau',
    episode: 93,
    chapter: 216,
    place: true,
  },
  {
    id: 'republic-of-rokario',
    episode: 93,
    chapter: 218,
    place: true,
    source: 'chapter',
  },
  {
    id: 'doli-city',
    episode: 93,
    chapter: 218,
    place: true,
    source: 'chapter',
  },
  {
    id: 'pata-city',
    episode: 93,
    chapter: 218,
    place: true,
    source: 'chapter',
  },
  {
    id: 'tri-orb-hotel',
    episode: 94,
    chapter: 220,
    place: true,
    source: 'chapter',
  },
]
const UNITS = ['episode', 'chapter'] as const
const PHASE_THREE: Row[] = [
  { id: 'meleoron', episode: 98, chapter: 241, place: false },
  { id: 'meteor-city', episode: 96, chapter: 224, place: true },
  { id: 'peijin', episode: 116, chapter: 243, place: true },
  { id: 'mandai-city', episode: 102, chapter: 243, place: true },
  { id: 'bihorn', episode: 97, chapter: 227, place: false, source: 'chapter' },
  { id: 'flutter', episode: 100, chapter: 235, place: false },
  { id: 'pell', episode: 96, chapter: 226, place: false, source: 'episode' },
  { id: 'luonton-city', episode: 100, chapter: 235, place: true },
  { id: 'komugi', episode: 103, chapter: 257, place: false },
  { id: 'remora', episode: 101, chapter: 238, place: false, source: 'chapter' },
  { id: 'tsukuma', episode: 96, chapter: 224, place: false, source: 'chapter' },
  { id: 'ikalgo', episode: 101, chapter: 238, place: false },
  { id: 'welfin', episode: 104, chapter: 246, place: false },
  { id: 'bloster', episode: 104, chapter: 246, place: false },
  { id: 'bizeff', episode: 135, chapter: 250, place: false },
]

const PHASE_FOUR: Row[] = [
  {
    id: 'taragetter',
    episode: 110,
    chapter: 261,
    place: false,
    source: 'chapter',
  },
]

const PHASE_FIVE: Row[] = [
  { id: 'ming-jol-ik', episode: 135, chapter: 315, place: false },
]

const OPENING = [
  ...RECORDS,
  ...PHASE_TWO,
  ...PHASE_THREE,
  ...PHASE_FOUR,
  ...PHASE_FIVE,
]
const CASES = gateCases(OPENING, archive.series)

describe('the Chimera Ant records', () => {
  it('files exactly these records', () => {
    expect(recordIds(chimeraAnt.entries)).toStrictEqual(recordIds(OPENING))
  })
})
/** The records one medium alone names, asked in the other medium. */
const UNNAMED = [
  ...PHASE_TWO,
  ...PHASE_THREE,
  ...PHASE_FOUR,
  ...PHASE_FIVE,
].flatMap((record) =>
  record.source === undefined ?
    []
  : LOCALES.map((locale) => ({
      ...record,
      locale,
      unit: record.source === 'chapter' ? 'episode' : 'chapter',
    })),
)

describe.each(CASES)('$id in $locale by $unit', (row) => {
  it('opens the record and drawing at its named scene, never before', () => {
    const before = readerFor(archive, row.before, row.locale)
    const reached = readerFor(archive, row.reached, row.locale)

    expect(opened(row.id, before)).toBe(false)
    expect(opened(row.id, reached)).toBe(true)
  })
})

describe.each(UNNAMED)('$id in $locale by $unit', (row) => {
  it('never opens for a reader of the medium that does not name it', () => {
    const far = row.unit === 'chapter' ? 340 : 148
    const reader = readerFor(archive, at(row.unit, far), row.locale)

    expect(opened(row.id, reader)).toBe(false)
  })
})

/** A character's status as a reader at a bookmark sees it. */
function statusAt(
  id: string,
  bookmark: Bookmark,
  locale: (typeof LOCALES)[number],
): string | undefined {
  return archive.latestOf(
    readerFor(archive, bookmark, locale),
    recordIn(archive, id),
    'status',
  )
}

/** A death filed after its record opens: the status turns at its pin. */
const DEATHS = [
  { id: 'kite', episode: 85, chapter: 199 },
  { id: 'ponzu', episode: 80, chapter: 190 },
  { id: 'pokkle', episode: undefined, chapter: 198 },
  { id: 'pekuba', episode: 80, chapter: undefined },
  { id: 'yunju', episode: 82, chapter: undefined },
  { id: 'peggy', episode: undefined, chapter: 213 },
  { id: 'chimera-ant-queen', episode: 92, chapter: 215 },
  { id: 'rammot', episode: 94, chapter: 219 },
  { id: 'cheetu', episode: 117, chapter: 278 },
  { id: 'neferpitou', episode: 131, chapter: 307 },
  { id: 'menthuthuyoupi', episode: 133, chapter: 310 },
  { id: 'shaiapouf', episode: 135, chapter: 314 },
  { id: 'meruem', episode: 135, chapter: 318 },
  { id: 'netero', episode: 126, chapter: 298 },
  { id: 'komugi', episode: 148, chapter: 339 },
  { id: 'flutter', episode: 110, chapter: 262 },
].flatMap(({ id, episode, chapter }) =>
  [
    { unit: 'episode' as const, gate: episode },
    { unit: 'chapter' as const, gate: chapter },
  ].flatMap(({ unit, gate }) =>
    gate === undefined ?
      []
    : LOCALES.map((locale) => ({ id, unit, gate, locale })),
  ),
)

describe.each(DEATHS)(
  '$id in $locale by $unit',
  ({ id, unit, gate, locale }) => {
    it('dies at the pin that tells it, never before', () => {
      expect(statusAt(id, at(unit, gate - 1), locale)).not.toBe('deceased')
      expect(statusAt(id, at(unit, gate), locale)).toBe('deceased')
    })
  },
)

/** One dated field of one character. */
interface StepRef {
  field: 'affiliation' | 'relationships' | 'role' | 'status'
  id: string
}

/** A dated step as one string a reader at a bookmark sees, in its locale. */
function stepAt(
  { id, field }: StepRef,
  bookmark: Bookmark,
  locale: Locale,
): string | undefined {
  const reader = readerFor(archive, bookmark, locale)
  const character = recordIn(archive, id)
  if (field === 'status') {
    return archive.latestOf(reader, character, field)
  }
  if (field === 'relationships') {
    return archive
      .latestOf(reader, character, field)
      ?.map(({ character: other, type }) => `${other}: ${type[locale]}`)
      .join(', ')
  }
  return archive.latestOf(reader, character, field)?.[locale]
}

/** One hand-pinned step; `only` names the one unit that tells it. */
interface Step {
  chapter: number
  episode: number
  field: 'affiliation' | 'relationships' | 'role' | 'status'
  id: string
  only?: 'chapter' | 'episode'
  value: Record<Locale, string> | string
}

/**
 * Every dated relationship, affiliation, status and role step of the
 * records Chimera Ant phase 2 filed (#1043, #1047), of Neferpitou (phase 1)
 * and of the Queen and Zazan's turn to queen (#1447),
 * each pinned by hand to the episode and chapter that tell it, so moving one
 * later by a unit fails (#1230). A step that sits on its record's own gate
 * cannot show an earlier move, because a record never opens before its gate;
 * its gate−1 half only repeats that the record is closed. The values are the
 * steps' own, in each locale; `only` holds a one-medium step, or one a later
 * step of the same number hides, to the unit where it shows. Steps another
 * test in this file already pins at both sides (the deaths, the captivity, the
 * dated roles, affiliations and relationships below) are left out.
 */
const PHASE_TWO_STEPS: Step[] = [
  {
    id: 'chimera-ant-queen',
    field: 'relationships',
    episode: 92,
    chapter: 215,
    value: {
      it: 'colt: Comandante di divisione, meruem: Figlio',
      en: 'colt: Squadron Leader, meruem: Son',
    },
  },
  {
    id: 'zazan',
    field: 'role',
    episode: 96,
    chapter: 224,
    value: { it: 'Regina autoproclamata', en: 'Self-proclaimed queen' },
  },
  {
    id: 'palm-siberia',
    field: 'affiliation',
    episode: 86,
    chapter: 200,
    value: { it: 'Allieva di Nobu', en: 'Knov’s student' },
  },
  {
    id: 'palm-siberia',
    field: 'relationships',
    episode: 86,
    chapter: 200,
    value: {
      it: 'knov: Maestro, gon-freecss: Alleato',
      en: 'knov: Teacher, gon-freecss: Ally',
    },
  },
  {
    id: 'palm-siberia',
    field: 'relationships',
    episode: 93,
    chapter: 218,
    value: {
      it: 'knov: Maestro, gon-freecss: Appuntamento',
      en: 'knov: Teacher, gon-freecss: Date',
    },
  },
  {
    id: 'palm-siberia',
    field: 'role',
    episode: 86,
    chapter: 200,
    value: { it: 'Allieva di Nobu', en: 'Knov’s student' },
  },
  {
    id: 'palm-siberia',
    field: 'status',
    episode: 86,
    chapter: 200,
    value: 'alive',
  },
  {
    id: 'knov',
    field: 'affiliation',
    episode: 86,
    chapter: 200,
    value: {
      it: 'Associazione Hunter, squadra di Netero',
      en: 'Hunter Association, Netero’s team',
    },
  },
  {
    id: 'knov',
    field: 'affiliation',
    episode: 140,
    chapter: 325,
    value: {
      it: 'Associazione Hunter; organizza le cure per Gon',
      en: 'Hunter Association; arranges care for Gon',
    },
  },
  {
    id: 'knov',
    field: 'relationships',
    episode: 86,
    chapter: 200,
    value: {
      it: 'palm-siberia: Allieva, netero: Capo della squadra, morel-mackernasey: Compagno di squadra',
      en: 'palm-siberia: Student, netero: Team leader, morel-mackernasey: Teammate',
    },
  },
  {
    id: 'knov',
    field: 'role',
    episode: 86,
    chapter: 200,
    value: { it: 'Hunter', en: 'Hunter' },
  },
  {
    id: 'knov',
    field: 'role',
    episode: 140,
    chapter: 325,
    value: {
      it: 'Hunter incaricato di preparare una stanza per Gon',
      en: 'Hunter preparing a room for Gon',
    },
  },
  { id: 'knov', field: 'status', episode: 86, chapter: 200, value: 'alive' },
  {
    id: 'morel-mackernasey',
    field: 'affiliation',
    episode: 86,
    chapter: 199,
    value: {
      it: 'Associazione Hunter, squadra di Netero',
      en: 'Hunter Association, Netero’s team',
    },
  },
  {
    id: 'morel-mackernasey',
    field: 'affiliation',
    episode: 140,
    chapter: 325,
    value: {
      it: 'Associazione Hunter; organizza le cure per Gon',
      en: 'Hunter Association; arranges care for Gon',
    },
  },
  {
    id: 'morel-mackernasey',
    field: 'relationships',
    episode: 86,
    chapter: 200,
    value: {
      it: 'netero: Capo della squadra, knov: Compagno di squadra, knuckle-bine: Allievo, shoot-mcmahon: Allievo',
      en: 'netero: Team leader, knov: Teammate, knuckle-bine: Student, shoot-mcmahon: Student',
    },
  },
  {
    id: 'morel-mackernasey',
    field: 'relationships',
    episode: 92,
    chapter: 215,
    value: {
      it: 'netero: Capo della squadra, knov: Compagno di squadra, knuckle-bine: Allievo, shoot-mcmahon: Allievo, colt: Formichimera protetta',
      en: 'netero: Team leader, knov: Teammate, knuckle-bine: Student, shoot-mcmahon: Student, colt: Ant he protects',
    },
  },
  {
    id: 'morel-mackernasey',
    field: 'role',
    episode: 86,
    chapter: 199,
    value: { it: 'Hunter', en: 'Hunter' },
  },
  {
    id: 'morel-mackernasey',
    field: 'role',
    episode: 141,
    chapter: 326,
    value: { it: 'Hunter a una stella', en: 'Single-Star Hunter' },
  },
  {
    id: 'morel-mackernasey',
    field: 'status',
    episode: 86,
    chapter: 199,
    value: 'alive',
  },
  {
    id: 'knuckle-bine',
    field: 'affiliation',
    episode: 86,
    chapter: 200,
    value: { it: 'Allievo di Morau', en: 'Morel’s student' },
  },
  {
    id: 'knuckle-bine',
    field: 'affiliation',
    episode: 91,
    chapter: 214,
    value: { it: 'Squadra di Netero in NGL', en: 'Netero’s team in NGL' },
  },
  {
    id: 'knuckle-bine',
    field: 'relationships',
    episode: 86,
    chapter: 200,
    value: {
      it: 'morel-mackernasey: Maestro, shoot-mcmahon: Compagno',
      en: 'morel-mackernasey: Teacher, shoot-mcmahon: Partner',
    },
  },
  {
    id: 'knuckle-bine',
    field: 'relationships',
    episode: 91,
    chapter: 214,
    value: {
      it: 'morel-mackernasey: Maestro, shoot-mcmahon: Compagno, gon-freecss: Rivale',
      en: 'morel-mackernasey: Teacher, shoot-mcmahon: Partner, gon-freecss: Rival',
    },
  },
  {
    id: 'knuckle-bine',
    field: 'status',
    episode: 86,
    chapter: 200,
    value: 'alive',
  },
  {
    id: 'shoot-mcmahon',
    field: 'affiliation',
    episode: 86,
    chapter: 200,
    value: { it: 'Allievo di Morau', en: 'Morel’s student' },
  },
  {
    id: 'shoot-mcmahon',
    field: 'affiliation',
    episode: 91,
    chapter: 214,
    value: { it: 'Squadra di Netero in NGL', en: 'Netero’s team in NGL' },
  },
  {
    id: 'shoot-mcmahon',
    field: 'relationships',
    episode: 86,
    chapter: 200,
    value: {
      it: 'morel-mackernasey: Maestro, knuckle-bine: Compagno',
      en: 'morel-mackernasey: Teacher, knuckle-bine: Partner',
    },
  },
  {
    id: 'shoot-mcmahon',
    field: 'relationships',
    episode: 91,
    chapter: 214,
    value: {
      it: 'morel-mackernasey: Maestro, knuckle-bine: Compagno, killua: Avversario',
      en: 'morel-mackernasey: Teacher, knuckle-bine: Partner, killua: Opponent',
    },
  },
  {
    id: 'shoot-mcmahon',
    field: 'relationships',
    episode: 95,
    chapter: 222,
    value: {
      it: 'morel-mackernasey: Maestro, knuckle-bine: Compagno, killua: Avversario, kite: Prigioniero',
      en: 'morel-mackernasey: Teacher, knuckle-bine: Partner, killua: Opponent, kite: Captive',
    },
  },
  {
    id: 'shoot-mcmahon',
    field: 'status',
    episode: 86,
    chapter: 200,
    value: 'alive',
  },
  // Episode 78 never ties him to NGL; his past at episode 80 does (#1234).
  {
    id: 'gyro',
    field: 'affiliation',
    episode: 80,
    chapter: 204,
    only: 'episode',
    value: { it: 'NGL', en: 'NGL' },
  },
  {
    id: 'gyro',
    field: 'role',
    episode: 78,
    chapter: 203,
    only: 'episode',
    value: { it: 'Capo degli uomini armati', en: 'Leader of the gunmen' },
  },
  {
    id: 'gyro',
    field: 'role',
    episode: 80,
    chapter: 204,
    only: 'episode',
    value: { it: 'Capo nascosto di NGL', en: 'Hidden ruler of NGL' },
  },
  {
    id: 'gyro',
    field: 'role',
    episode: 78,
    chapter: 203,
    only: 'chapter',
    value: { it: 'Capo nascosto di NGL', en: 'Hidden ruler of NGL' },
  },
  {
    id: 'gyro',
    field: 'affiliation',
    episode: 78,
    chapter: 203,
    only: 'chapter',
    value: {
      it: 'Formichimera che ha lasciato la regina',
      en: 'Chimera Ant who left the Queen',
    },
  },
  { id: 'gyro', field: 'status', episode: 78, chapter: 203, value: 'alive' },
  {
    id: 'dr-lee',
    field: 'affiliation',
    episode: 92,
    chapter: 215,
    only: 'chapter',
    value: { it: 'Medici chiamati da Netero', en: 'Doctors Netero calls in' },
  },
  {
    id: 'dr-lee',
    field: 'relationships',
    episode: 92,
    chapter: 215,
    only: 'chapter',
    value: {
      it: 'colt: Donatore respinto, netero: Chi la fa chiamare',
      en: 'colt: Donor she turns down, netero: Calls her in',
    },
  },
  {
    id: 'dr-lee',
    field: 'status',
    episode: 92,
    chapter: 215,
    only: 'chapter',
    value: 'alive',
  },
  {
    id: 'lin-koshi',
    field: 'affiliation',
    episode: 77,
    chapter: 186,
    value: { it: 'Squadra di ricerca', en: 'Survey team' },
  },
  {
    id: 'lin-koshi',
    field: 'relationships',
    episode: 77,
    chapter: 186,
    value: { it: 'kite: Compagno di ricerca', en: 'kite: Survey teammate' },
  },
  {
    id: 'lin-koshi',
    field: 'status',
    episode: 77,
    chapter: 186,
    value: 'alive',
  },
  {
    id: 'podungo-lapoy',
    field: 'affiliation',
    episode: 77,
    chapter: 186,
    value: { it: 'Squadra di ricerca', en: 'Survey team' },
  },
  {
    id: 'podungo-lapoy',
    field: 'relationships',
    episode: 77,
    chapter: 186,
    value: { it: 'kite: Compagno di ricerca', en: 'kite: Survey teammate' },
  },
  {
    id: 'podungo-lapoy',
    field: 'relationships',
    episode: 77,
    chapter: 187,
    only: 'chapter',
    value: {
      it: 'kite: Compagno di ricerca, monta-yuras: Compagno di ricerca',
      en: 'kite: Survey teammate, monta-yuras: Survey teammate',
    },
  },
  {
    id: 'podungo-lapoy',
    field: 'status',
    episode: 77,
    chapter: 186,
    value: 'alive',
  },
  {
    id: 'wong',
    field: 'affiliation',
    episode: 77,
    chapter: 187,
    only: 'episode',
    value: { it: 'Committente della ricerca', en: 'Survey client' },
  },
  {
    id: 'wong',
    field: 'relationships',
    episode: 77,
    chapter: 187,
    only: 'episode',
    value: { it: 'kite: Hunter che ingaggia', en: 'kite: Hunter he hires' },
  },
  {
    id: 'wong',
    field: 'status',
    episode: 77,
    chapter: 187,
    only: 'episode',
    value: 'alive',
  },
  {
    id: 'kurt',
    field: 'affiliation',
    episode: 77,
    chapter: 187,
    only: 'episode',
    value: { it: 'La sua famiglia', en: 'His family' },
  },
  {
    id: 'kurt',
    field: 'relationships',
    episode: 77,
    chapter: 187,
    only: 'episode',
    value: { it: 'haruna: Madre', en: 'haruna: Mother' },
  },
  {
    id: 'kurt',
    field: 'relationships',
    episode: 80,
    chapter: 189,
    only: 'episode',
    value: {
      it: 'haruna: Madre, reina: Sorella minore',
      en: 'haruna: Mother, reina: Younger sister',
    },
  },
  {
    id: 'kurt',
    field: 'status',
    episode: 77,
    chapter: 187,
    only: 'episode',
    value: 'deceased',
  },
  {
    id: 'kurt',
    field: 'role',
    episode: 77,
    chapter: 187,
    only: 'episode',
    value: { it: 'Fratello maggiore', en: 'Older brother' },
  },
  // Back as Colt, in the anime alone (#1326).
  {
    id: 'kurt',
    field: 'role',
    episode: 92,
    chapter: 215,
    only: 'episode',
    value: {
      it: 'Rinato come formichimera, chiamato Coluto',
      en: 'Reborn as a Chimera Ant called Colt',
    },
  },
  {
    id: 'kurt',
    field: 'status',
    episode: 92,
    chapter: 215,
    only: 'episode',
    value: 'alive',
  },
  {
    id: 'reina',
    field: 'affiliation',
    episode: 80,
    chapter: 189,
    value: { it: 'La sua famiglia', en: 'Her family' },
  },
  {
    id: 'reina',
    field: 'relationships',
    episode: 80,
    chapter: 189,
    only: 'episode',
    value: {
      it: 'kurt: Fratello maggiore, haruna: Madre',
      en: 'kurt: Older brother, haruna: Mother',
    },
  },
  {
    id: 'reina',
    field: 'role',
    episode: 80,
    chapter: 189,
    value: { it: 'Sorella minore', en: 'Younger sister' },
  },
  {
    id: 'reina',
    field: 'role',
    episode: 136,
    chapter: 315,
    only: 'chapter',
    value: {
      it: 'Rinata come formichimera, chiamata Shidore',
      en: 'Reborn as a Chimera Ant called Shidore',
    },
  },
  {
    id: 'reina',
    field: 'role',
    episode: 136,
    chapter: 315,
    only: 'episode',
    value: { it: 'Rinata come formichimera', en: 'Reborn as a Chimera Ant' },
  },
  {
    id: 'reina',
    field: 'status',
    episode: 80,
    chapter: 189,
    value: 'deceased',
  },
  {
    id: 'haruna',
    field: 'affiliation',
    episode: 77,
    chapter: 187,
    only: 'episode',
    value: { it: 'La sua famiglia', en: 'Her family' },
  },
  {
    id: 'haruna',
    field: 'relationships',
    episode: 77,
    chapter: 187,
    only: 'episode',
    value: { it: 'kurt: Figlio', en: 'kurt: Son' },
  },
  {
    id: 'haruna',
    field: 'relationships',
    episode: 80,
    chapter: 189,
    only: 'episode',
    value: {
      it: 'kurt: Figlio, reina: Figlia',
      en: 'kurt: Son, reina: Daughter',
    },
  },
  {
    id: 'haruna',
    field: 'status',
    episode: 77,
    chapter: 187,
    only: 'episode',
    value: 'alive',
  },
  {
    id: 'pekuba',
    field: 'affiliation',
    episode: 79,
    chapter: 189,
    only: 'episode',
    value: { it: 'Spedizione di Pockul', en: 'Pokkle’s expedition' },
  },
  {
    id: 'pekuba',
    field: 'relationships',
    episode: 79,
    chapter: 189,
    only: 'episode',
    value: {
      it: 'pokkle: Capo della spedizione, ponzu: Compagna di spedizione',
      en: 'pokkle: Expedition leader, ponzu: Expedition teammate',
    },
  },
  {
    id: 'pekuba',
    field: 'status',
    episode: 79,
    chapter: 189,
    only: 'episode',
    value: 'alive',
  },
  {
    id: 'balda',
    field: 'affiliation',
    episode: 80,
    chapter: 190,
    value: { it: 'Spedizione di Pockul', en: 'Pokkle’s expedition' },
  },
  {
    id: 'balda',
    field: 'relationships',
    episode: 80,
    chapter: 190,
    value: {
      it: 'pokkle: Capo della spedizione',
      en: 'pokkle: Expedition leader',
    },
  },
  {
    id: 'balda',
    field: 'status',
    episode: 80,
    chapter: 190,
    value: 'deceased',
  },
  {
    id: 'cheetu',
    field: 'affiliation',
    episode: 79,
    chapter: 192,
    value: {
      it: 'Formichimere, al servizio della regina',
      en: 'Chimera Ants, serving the Queen',
    },
  },
  {
    id: 'cheetu',
    field: 'affiliation',
    episode: 92,
    chapter: 216,
    value: {
      it: 'Nessuna: ha lasciato il formicaio',
      en: 'None: he has left the nest',
    },
  },
  {
    id: 'cheetu',
    field: 'relationships',
    episode: 94,
    chapter: 220,
    value: {
      it: 'morel-mackernasey: Hunter che gli tende un agguato, knuckle-bine: Hunter che gli tende un agguato',
      en: 'morel-mackernasey: Hunter who ambushes him, knuckle-bine: Hunter who ambushes him',
    },
  },
  {
    id: 'cheetu',
    field: 'relationships',
    episode: 95,
    chapter: 221,
    value: {
      it: 'morel-mackernasey: Hunter che gli tende un agguato, knuckle-bine: Hunter che gli lascia addosso il suo Nen',
      en: 'morel-mackernasey: Hunter who ambushes him, knuckle-bine: Hunter who leaves his Nen on him',
    },
  },
  {
    id: 'cheetu',
    field: 'role',
    episode: 79,
    chapter: 192,
    value: { it: 'Comandante di divisione', en: 'Squadron Leader' },
  },
  {
    id: 'cheetu',
    field: 'role',
    episode: 92,
    chapter: 216,
    value: { it: 'Ex comandante di divisione', en: 'Former Squadron Leader' },
  },
  {
    id: 'cheetu',
    field: 'role',
    episode: 93,
    chapter: 218,
    value: { it: 'Assassino in fuga', en: 'Killer on the run' },
  },
  { id: 'cheetu', field: 'status', episode: 79, chapter: 192, value: 'alive' },
  {
    id: 'peggy',
    field: 'affiliation',
    episode: 79,
    chapter: 189,
    only: 'chapter',
    value: {
      it: 'Formichimere, al servizio della regina',
      en: 'Chimera Ants, serving the Queen',
    },
  },
  {
    id: 'peggy',
    field: 'relationships',
    episode: 79,
    chapter: 192,
    only: 'chapter',
    value: {
      it: 'cheetu: Altro comandante di divisione',
      en: 'cheetu: Fellow Squadron Leader',
    },
  },
  {
    id: 'peggy',
    field: 'relationships',
    episode: 92,
    chapter: 214,
    only: 'chapter',
    value: {
      it: 'cheetu: Altro comandante di divisione, colt: Altro comandante di divisione',
      en: 'cheetu: Fellow Squadron Leader, colt: Fellow Squadron Leader',
    },
  },
  {
    id: 'peggy',
    field: 'status',
    episode: 79,
    chapter: 189,
    only: 'chapter',
    value: 'alive',
  },
  {
    id: 'shaiapouf',
    field: 'affiliation',
    episode: 86,
    chapter: 202,
    value: { it: 'Guardia della regina', en: 'Queen’s guard' },
  },
  {
    id: 'shaiapouf',
    field: 'affiliation',
    episode: 91,
    chapter: 213,
    value: { it: 'Guardia del re', en: 'King’s guard' },
  },
  {
    id: 'shaiapouf',
    field: 'relationships',
    episode: 86,
    chapter: 202,
    value: {
      it: 'neferpitou: Altra guardia reale',
      en: 'neferpitou: Fellow Royal Guard',
    },
  },
  {
    id: 'shaiapouf',
    field: 'relationships',
    episode: 88,
    chapter: 206,
    value: {
      it: 'neferpitou: Altra guardia reale, menthuthuyoupi: Altra guardia reale',
      en: 'neferpitou: Fellow Royal Guard, menthuthuyoupi: Fellow Royal Guard',
    },
  },
  {
    id: 'shaiapouf',
    field: 'relationships',
    episode: 92,
    chapter: 215,
    value: {
      it: 'neferpitou: Altra guardia reale, menthuthuyoupi: Altra guardia reale, meruem: Re che serve',
      en: 'neferpitou: Fellow Royal Guard, menthuthuyoupi: Fellow Royal Guard, meruem: King he serves',
    },
  },
  {
    id: 'shaiapouf',
    field: 'status',
    episode: 86,
    chapter: 202,
    value: 'alive',
  },
  {
    id: 'menthuthuyoupi',
    field: 'affiliation',
    episode: 86,
    chapter: 202,
    value: { it: 'Guardia della regina', en: 'Queen’s guard' },
  },
  {
    id: 'menthuthuyoupi',
    field: 'affiliation',
    episode: 91,
    chapter: 213,
    value: { it: 'Guardia del re', en: 'King’s guard' },
  },
  {
    id: 'menthuthuyoupi',
    field: 'relationships',
    episode: 88,
    chapter: 206,
    value: {
      it: 'neferpitou: Altra guardia reale, shaiapouf: Altra guardia reale',
      en: 'neferpitou: Fellow Royal Guard, shaiapouf: Fellow Royal Guard',
    },
  },
  {
    id: 'menthuthuyoupi',
    field: 'relationships',
    episode: 92,
    chapter: 215,
    value: {
      it: 'neferpitou: Altra guardia reale, shaiapouf: Altra guardia reale, meruem: Re che serve',
      en: 'neferpitou: Fellow Royal Guard, shaiapouf: Fellow Royal Guard, meruem: King he serves',
    },
  },
  {
    id: 'menthuthuyoupi',
    field: 'status',
    episode: 86,
    chapter: 202,
    value: 'alive',
  },
  {
    id: 'colt',
    field: 'affiliation',
    episode: 92,
    chapter: 214,
    only: 'chapter',
    value: {
      it: 'Formichimere, al servizio della regina',
      en: 'Chimera Ants, serving the Queen',
    },
  },
  {
    id: 'colt',
    field: 'affiliation',
    episode: 92,
    chapter: 215,
    value: {
      it: 'Sotto la protezione di Morau',
      en: 'Under Morel’s protection',
    },
  },
  {
    id: 'colt',
    field: 'relationships',
    episode: 92,
    chapter: 214,
    only: 'chapter',
    value: {
      it: 'peggy: Altro comandante di divisione, morel-mackernasey: Hunter da cui va',
      en: 'peggy: Fellow Squadron Leader, morel-mackernasey: Hunter he goes to',
    },
  },
  {
    id: 'colt',
    field: 'relationships',
    episode: 92,
    chapter: 215,
    only: 'chapter',
    value: {
      it: 'peggy: Altro comandante di divisione, morel-mackernasey: Hunter che giura di proteggerlo',
      en: 'peggy: Fellow Squadron Leader, morel-mackernasey: Hunter who swears to protect him',
    },
  },
  {
    id: 'colt',
    field: 'relationships',
    episode: 92,
    chapter: 215,
    only: 'episode',
    value: {
      it: 'morel-mackernasey: Hunter che giura di proteggerlo, kurt: La sua vita da umano',
      en: 'morel-mackernasey: Hunter who swears to protect him, kurt: His human life',
    },
  },
  { id: 'colt', field: 'status', episode: 92, chapter: 214, value: 'alive' },
  {
    id: 'meruem',
    field: 'affiliation',
    episode: 92,
    chapter: 215,
    value: {
      it: 'Formichimere, con le sue guardie reali',
      en: 'Chimera Ants, with his Royal Guards',
    },
  },
  {
    id: 'meruem',
    field: 'relationships',
    episode: 92,
    chapter: 215,
    value: {
      it: 'neferpitou: Guardia reale, shaiapouf: Guardia reale, menthuthuyoupi: Guardia reale',
      en: 'neferpitou: Royal Guard, shaiapouf: Royal Guard, menthuthuyoupi: Royal Guard',
    },
  },
  { id: 'meruem', field: 'status', episode: 92, chapter: 215, value: 'alive' },
  {
    id: 'zazan',
    field: 'affiliation',
    episode: 84,
    chapter: 189,
    value: { it: 'Formichimere', en: 'Chimera Ants' },
  },
  {
    id: 'zazan',
    field: 'affiliation',
    episode: 92,
    chapter: 216,
    value: {
      it: 'Formichimere, lontano dal nido',
      en: 'Chimera Ants, away from the nest',
    },
  },
  {
    id: 'zazan',
    field: 'relationships',
    episode: 84,
    chapter: 190,
    only: 'chapter',
    value: {
      it: 'pokkle: Hunter che cattura, pike: Capitano della sua divisione',
      en: 'pokkle: Hunter she captures, pike: Officer in her squad',
    },
  },
  {
    id: 'zazan',
    field: 'relationships',
    episode: 84,
    chapter: 190,
    only: 'episode',
    value: {
      it: 'pokkle: Hunter che cattura',
      en: 'pokkle: Hunter she captures',
    },
  },
  { id: 'zazan', field: 'status', episode: 84, chapter: 189, value: 'alive' },
  {
    id: 'pike',
    field: 'affiliation',
    episode: 80,
    chapter: 190,
    only: 'chapter',
    value: {
      it: 'Formichimere, divisione di Zazan',
      en: 'Chimera Ants, Zazan’s squad',
    },
  },
  {
    id: 'pike',
    field: 'relationships',
    episode: 84,
    chapter: 190,
    only: 'chapter',
    value: {
      it: 'zazan: Comandante di divisione, pokkle: Hunter che affronta',
      en: 'zazan: Squadron Leader, pokkle: Hunter he fights',
    },
  },
  {
    id: 'pike',
    field: 'status',
    episode: 80,
    chapter: 190,
    only: 'chapter',
    value: 'alive',
  },
  {
    id: 'hagya',
    field: 'affiliation',
    episode: 106,
    chapter: 192,
    value: { it: 'Formichimere', en: 'Chimera Ants' },
  },
  {
    id: 'hagya',
    field: 'relationships',
    episode: 106,
    chapter: 214,
    only: 'chapter',
    value: {
      it: 'colt: Altro comandante di divisione',
      en: 'colt: Fellow Squadron Leader',
    },
  },
  {
    id: 'hagya',
    field: 'role',
    episode: 106,
    chapter: 192,
    value: { it: 'Comandante di divisione', en: 'Squadron Leader' },
  },
  { id: 'hagya', field: 'status', episode: 106, chapter: 192, value: 'alive' },
  {
    id: 'rammot',
    field: 'affiliation',
    episode: 79,
    chapter: 192,
    value: { it: 'Formichimere', en: 'Chimera Ants' },
  },
  {
    id: 'rammot',
    field: 'relationships',
    episode: 81,
    chapter: 192,
    value: {
      it: 'killua: Ragazzo su cui vuole vendicarsi',
      en: 'killua: Boy he wants revenge on',
    },
  },
  {
    id: 'rammot',
    field: 'relationships',
    episode: 84,
    chapter: 198,
    value: {
      it: 'killua: Ragazzo su cui vuole vendicarsi, neferpitou: Guardia reale',
      en: 'killua: Boy he wants revenge on, neferpitou: Royal Guard',
    },
  },
  {
    id: 'rammot',
    field: 'relationships',
    episode: 92,
    chapter: 214,
    value: {
      it: 'killua: Ragazzo su cui vuole vendicarsi, neferpitou: Guardia reale, colt: Comandante di divisione',
      en: 'killua: Boy he wants revenge on, neferpitou: Royal Guard, colt: Squadron Leader',
    },
  },
  {
    id: 'rammot',
    field: 'relationships',
    episode: 94,
    chapter: 219,
    value: {
      it: 'killua: Avversario che lo uccide, neferpitou: Guardia reale, colt: Comandante di divisione',
      en: 'killua: Opponent who kills him, neferpitou: Royal Guard, colt: Squadron Leader',
    },
  },
  { id: 'rammot', field: 'status', episode: 79, chapter: 192, value: 'alive' },
  {
    id: 'yunju',
    field: 'affiliation',
    episode: 79,
    chapter: 193,
    value: { it: 'Formichimere', en: 'Chimera Ants' },
  },
  {
    id: 'yunju',
    field: 'relationships',
    episode: 82,
    chapter: 193,
    value: {
      it: 'kite: Hunter che lo uccide',
      en: 'kite: Hunter who kills him',
    },
  },
  {
    id: 'yunju',
    field: 'status',
    episode: 79,
    chapter: 193,
    only: 'episode',
    value: 'alive',
  },
  {
    id: 'yunju',
    field: 'status',
    episode: 82,
    chapter: 193,
    value: 'deceased',
  },
  {
    id: 'baro',
    field: 'affiliation',
    episode: 83,
    chapter: 195,
    only: 'chapter',
    value: {
      it: 'Formichimere, divisione di Hagya',
      en: 'Chimera Ants, Hagya’s squad',
    },
  },
  {
    id: 'baro',
    field: 'relationships',
    episode: 83,
    chapter: 195,
    only: 'chapter',
    value: {
      it: 'gon-freecss: Avversario che lo uccide',
      en: 'gon-freecss: Opponent who kills him',
    },
  },
  {
    id: 'baro',
    field: 'status',
    episode: 83,
    chapter: 195,
    only: 'chapter',
    value: 'deceased',
  },
  {
    id: 'baital',
    field: 'affiliation',
    episode: 88,
    chapter: 205,
    only: 'chapter',
    value: { it: 'Formichimere', en: 'Chimera Ants' },
  },
  {
    id: 'baital',
    field: 'relationships',
    episode: 88,
    chapter: 205,
    only: 'chapter',
    value: {
      it: 'morel-mackernasey: Hunter che lo isola',
      en: 'morel-mackernasey: Hunter who cuts him off',
    },
  },
  {
    id: 'baital',
    field: 'status',
    episode: 88,
    chapter: 205,
    only: 'chapter',
    value: 'missing',
  },
  {
    id: 'neferpitou',
    field: 'affiliation',
    episode: 84,
    chapter: 198,
    value: { it: 'Guardia della regina', en: 'Queen’s guard' },
  },
  {
    id: 'neferpitou',
    field: 'affiliation',
    episode: 91,
    chapter: 213,
    value: { it: 'Guardia del re', en: 'King’s guard' },
  },
  {
    id: 'neferpitou',
    field: 'relationships',
    episode: 84,
    chapter: 198,
    value: {
      it: 'pokkle: Hunter di cui sonda il cervello',
      en: 'pokkle: Hunter whose brain they probe',
    },
  },
  {
    id: 'neferpitou',
    field: 'relationships',
    episode: 86,
    chapter: 202,
    value: {
      it: 'kite: Hunter che uccide, shaiapouf: Altra guardia reale, pokkle: Hunter di cui sonda il cervello',
      en: 'kite: Hunter they kill, shaiapouf: Fellow Royal Guard, pokkle: Hunter whose brain they probe',
    },
  },
  {
    id: 'neferpitou',
    field: 'relationships',
    episode: 92,
    chapter: 215,
    value: {
      it: 'meruem: Re che serve, shaiapouf: Altra guardia reale, kite: Hunter che uccide, pokkle: Hunter di cui sonda il cervello',
      en: 'meruem: King they serve, shaiapouf: Fellow Royal Guard, kite: Hunter they kill, pokkle: Hunter whose brain they probe',
    },
  },
  {
    id: 'neferpitou',
    field: 'status',
    episode: 84,
    chapter: 198,
    value: 'alive',
  },
]

describe.each(
  PHASE_TWO_STEPS.flatMap((step) =>
    LOCALES.flatMap((locale) =>
      UNITS.filter((unit) => step.only === undefined || step.only === unit).map(
        (unit) => ({ ...step, locale, unit }),
      ),
    ),
  ),
)(
  '$id’s $field at $episode / $chapter in $locale by $unit',
  ({ id, field, episode, chapter, value, locale, unit }) => {
    it('shows the step at its pin, never before', () => {
      const gate = unit === 'chapter' ? chapter : episode
      const expected = typeof value === 'string' ? value : value[locale]

      expect(stepAt({ id, field }, at(unit, gate - 1), locale)).not.toBe(
        expected,
      )
      expect(stepAt({ id, field }, at(unit, gate), locale)).toBe(expected)
    })
  },
)

/** Gyro's whole page for an episode reader, as one string. */
function gyroAt(episode: number, locale: Locale): string {
  const reader = readerFor(archive, at('episode', episode), locale)

  expect(opened('gyro', reader)).toBe(true)

  return JSON.stringify(characterPage('gyro', reader))
}

describe('Gyro before the anime ties him to NGL', () => {
  // Episode 78 tells only his gunmen; his past at episode 80 makes him NGL's
  // ruler (#1234). His summary, log and episode-78 story are frozen texts no
  // step replaces, so the whole page is asked.
  it.each(LOCALES)(
    'names no NGL on his page until episode 80 in %s',
    (locale) => {
      expect(gyroAt(79, locale)).not.toContain('NGL')
      expect(gyroAt(80, locale)).toContain('NGL')
    },
  )
})

describe.each([
  { id: 'chimera-ant-queen', episode: 92, chapter: 215 },
  { id: 'neferpitou', episode: 131, chapter: 307 },
  { id: 'menthuthuyoupi', episode: 133, chapter: 310 },
  { id: 'meruem', episode: 135, chapter: 318 },
  { id: 'cheetu', episode: 117, chapter: 278 },
  { id: 'netero', episode: 126, chapter: 298 },
  { id: 'komugi', episode: 148, chapter: 339 },
  { id: 'flutter', episode: 110, chapter: 262 },
])('$id’s death drawing', ({ id, episode, chapter }) => {
  it.each(LOCALES)('changes at the death in %s', (locale) => {
    for (const unit of UNITS) {
      const gate = unit === 'episode' ? episode : chapter
      const read = (count: number): ReturnType<typeof drawingsFor> =>
        drawingsFor([id], readerFor(archive, at(unit, count), locale))

      expect(read(gate)[id]).toBeDefined()
      expect(read(gate)).not.toStrictEqual(read(gate - 1))
    }
  })
})

describe('the Chimera Ant stages of the Hunter Exam records', () => {
  it.each([
    // Netero's bodhisattva strikes Pitou away (#1329).
    { id: 'netero', episode: 111, chapter: 264 },
    // Killua's Godspeed (#1329).
    { id: 'killua', episode: 119, chapter: 281 },
    // Gon's adult form, and its end when he is next seen (#1329).
    { id: 'gon-freecss', episode: 131, chapter: 305 },
    { id: 'gon-freecss', episode: 136, chapter: 316 },
  ])('changes $id’s drawing at $episode / $chapter', (stage) => {
    expect(stageMissedAt(archive, stage.id, stage)).toStrictEqual([])
  })

  it.each(LOCALES)(
    'gives Gon back his Rock drawing after the adult form, in %s',
    (locale) => {
      for (const unit of UNITS) {
        const read = (count: number): ReturnType<typeof drawingsFor> =>
          drawingsFor(
            ['gon-freecss'],
            readerFor(archive, at(unit, count), locale),
          )

        expect(read(unit === 'episode' ? 136 : 316)).toStrictEqual(
          read(unit === 'episode' ? 65 : 145),
        )
      }
    },
  )
})

describe.each([
  { id: 'welfin', episode: 115, chapter: 276 },
  { id: 'welfin', episode: 134, chapter: 313 },
  { id: 'meleoron', episode: 102, chapter: 242 },
  { id: 'cheetu', episode: 103, chapter: 245 },
  { id: 'ikalgo', episode: 111, chapter: 263 },
  { id: 'ikalgo', episode: 115, chapter: 273 },
  { id: 'ikalgo', episode: 118, chapter: 279 },
  { id: 'bloster', episode: 118, chapter: 279 },
])(
  '$id’s drawing at episode $episode / chapter $chapter',
  ({ id, episode, chapter }) => {
    // Powers, Welfin's lost hair and Ikalgo's disguise in Flutter's body (#1328).
    it.each(LOCALES)('changes at its stage in %s', (locale) => {
      for (const unit of UNITS) {
        const gate = unit === 'episode' ? episode : chapter
        const read = (count: number): ReturnType<typeof drawingsFor> =>
          drawingsFor([id], readerFor(archive, at(unit, count), locale))

        expect(read(gate)[id]).toBeDefined()
        expect(read(gate)).not.toStrictEqual(read(gate - 1))
      }
    })
  },
)

/** Pokkle's drawing at a bookmark. */
function pokkleAt(
  unit: 'chapter' | 'episode',
  count: number,
  locale: Locale,
): ReturnType<typeof drawingsFor> {
  return drawingsFor(['pokkle'], readerFor(archive, at(unit, count), locale))
}

describe('Pokkle’s Rainbow and death drawings', () => {
  it.each(LOCALES)(
    'shows Rainbow at its pin, never before, in %s',
    (locale) => {
      // Episode 79 shows his aura arrows; the manga first does in chapter 190.
      for (const [unit, gate] of [
        ['episode', 79],
        ['chapter', 190],
      ] as const) {
        expect(pokkleAt(unit, gate, locale)).toHaveProperty('pokkle')
        expect(pokkleAt(unit, gate, locale)).not.toStrictEqual(
          pokkleAt(unit, gate - 1, locale),
        )
      }
    },
  )

  it.each(LOCALES)(
    'lays the arrow down in chapter 198 only, in %s',
    (locale) => {
      // The 2011 anime leaves his death out: an episode reader keeps Rainbow.
      expect(pokkleAt('chapter', 198, locale)).not.toStrictEqual(
        pokkleAt('chapter', 197, locale),
      )
      expect(pokkleAt('episode', 148, locale)).toStrictEqual(
        pokkleAt('episode', 79, locale),
      )
    },
  )

  it.each(LOCALES)(
    'leaves an episode reader with him captured, in %s',
    (locale) => {
      // His death is the manga's alone: no episode files it.
      expect(statusAt('pokkle', at('episode', 148), locale)).toBe('captured')
      expect(statusAt('pokkle', at('chapter', 198), locale)).toBe('deceased')
    },
  )
})

describe('the palace’s damage drawing', () => {
  // Youpi's blast takes out the foot of the central tower: ch 278, ep 117.
  it.each(LOCALES)('changes at the blast in %s', (locale) => {
    const id = 'royal-palace-of-east-gorteau'
    for (const [unit, gate] of [
      ['episode', 117],
      ['chapter', 278],
    ] as const) {
      const read = (count: number): ReturnType<typeof drawingsFor> =>
        drawingsFor([id], readerFor(archive, at(unit, count), locale))

      expect(read(gate)[id]).toBeDefined()
      expect(read(gate)).not.toStrictEqual(read(gate - 1))
    }
  })
})

// The stages #1326 adds, each where its medium tells it: the drawing at the
// gate differs from the one a unit before.
const REDRAWN = [
  { id: 'palm-siberia', unit: 'episode', gate: 94, change: 'crystal ball' },
  { id: 'palm-siberia', unit: 'chapter', gate: 220, change: 'crystal ball' },
  { id: 'palm-siberia', unit: 'episode', gate: 123, change: 'reborn' },
  { id: 'palm-siberia', unit: 'episode', gate: 124, change: 'Black Widow' },
  { id: 'palm-siberia', unit: 'chapter', gate: 293, change: 'Black Widow' },
  { id: 'knov', unit: 'chapter', gate: 202, change: 'portal' },
  { id: 'morel-mackernasey', unit: 'chapter', gate: 202, change: 'rabbits' },
  { id: 'knuckle-bine', unit: 'episode', gate: 90, change: 'A.P.R.' },
  { id: 'knuckle-bine', unit: 'chapter', gate: 210, change: 'A.P.R.' },
  { id: 'shoot-mcmahon', unit: 'episode', gate: 90, change: 'hands' },
  { id: 'shoot-mcmahon', unit: 'chapter', gate: 211, change: 'hands' },
  { id: 'gyro', unit: 'chapter', gate: 204, change: 'hooded coat' },
  { id: 'kurt', unit: 'episode', gate: 92, change: 'back as Colt' },
  {
    id: 'republic-of-east-gorteau',
    unit: 'episode',
    gate: 117,
    change: 'broken tower',
  },
  {
    id: 'republic-of-east-gorteau',
    unit: 'chapter',
    gate: 278,
    change: 'broken tower',
  },
] as const

/** A record's drawing as a reader at the bookmark sees it. */
function drawnAt(
  id: string,
  bookmark: Bookmark,
  locale: Locale,
): ReturnType<typeof drawingsFor>[string] | undefined {
  return drawingsFor([id], readerFor(archive, bookmark, locale))[id]
}

describe('the first Chimera Ant redraw stages (#1326)', () => {
  it.each(REDRAWN)(
    'redraws $id at $unit $gate: $change',
    ({ id, unit, gate }) => {
      for (const locale of LOCALES) {
        expect(drawnAt(id, at(unit, gate), locale)).toBeDefined()
        expect(drawnAt(id, at(unit, gate), locale)).not.toStrictEqual(
          drawnAt(id, at(unit, gate - 1), locale),
        )
      }
    },
  )

  it.each(LOCALES)('keeps each stage to its medium in %s', (locale) => {
    // Chapter 293 shows the rebirth and Black Widow both: it reads Black
    // Widow, as episode 124 does.
    expect(drawnAt('palm-siberia', at('chapter', 293), locale)).toStrictEqual(
      drawnAt('palm-siberia', at('episode', 124), locale),
    )
    // Gyro's coat is the manga's alone.
    expect(drawnAt('gyro', at('episode', 148), locale)).toStrictEqual(
      drawnAt('gyro', at('episode', 78), locale),
    )

    // Kurt's record is the anime's alone: no manga reader opens it.
    const mangaReader = readerFor(archive, at('chapter', 340), locale)

    expect(opened('kurt', mangaReader)).toBe(false)
  })
})

// The Nen #2148, #2152 and #2157 keep out of first drawings, each stroke
// found by its literal path: the two rabbits Morel's smoke forms and the
// four strokes of Knov's portal (edge, inner ring, hatching, symbols),
// chapter 202, which episode 86, each record's own, adapts; Flutter's
// dragonflies, chapter 237, in episode 100, his own. Each of these is
// filed once per medium, and so is Hagya's Rental Pod, chapter 248, which
// episode 104 adapts before his record opens at 106 (#2377). Zazan's
// Queen Shot (96/224) and Pike's Love Shower (chapter 227, his record the
// manga's) are one stage each. Each mark leaves again with the death that
// redraws the record.
const RABBIT =
  'M-9 0 Q-13 -10 -4 -13 Q2 -18 6 -14 Q9 -10 4 -8 Q3 -3 6 0 Z M1 -16 L-2 -27 Q0 -29 3 -17 M3 -16 L6 -26 Q8 -26 6 -15'
const PORTAL = [
  'M80 168 a36 10 0 1 0 72 0 a36 10 0 1 0 -72 0',
  'M90 168 a26 6 0 1 0 52 0 a26 6 0 1 0 -52 0',
  'M100 170 l6 -4 M110 172 l8 -6 M122 172 l8 -6 M132 170 l4 -3',
  'M78 166 l3 -3 l3 3 M88 178 h5 M104 182 l2 -4 l2 4 M126 182 v-4 h4 M142 178 l4 -2 M152 168 v-4 M146 158 l-4 -1 M122 157 h4 M100 158 l3 -2 M84 160 h-3',
]
const DRAGONFLIES =
  'M14 30 l14 -7 M19 27.5 q-4 -6 -8 -3 M19 27.5 q2 -7 6 -6 M98 24 l14 -7 M103 21.5 q-4 -6 -8 -3 M103 21.5 q2 -7 6 -6 M120 36 l14 -7 M125 33.5 q-4 -6 -8 -3 M125 33.5 q2 -7 6 -6'
const QUEEN_SHOT =
  'M146 106 l8 -5 M147 120 h9 M145 134 l8 5 M130 140 l3 8 M106 150 l-3 7'
const LOVE_SHOWER = [
  'M80 88 C56 100 34 130 26 170 M80 88 C104 100 126 130 134 170',
  'M80 88 C72 120 68 146 66 172 M80 88 V174 M80 88 C88 120 92 146 94 172',
  'M52 112 Q80 122 108 112 M36 142 Q80 156 124 142',
]
const RENTAL_POD = [
  'M8 0 H52 Q60 0 60 8 V88 Q60 96 52 96 H8 Q0 96 0 88 V8 Q0 0 8 0 Z',
  'M14 -3 C13 -16 18 -28 14 -43 L19.3 -38 L24.6 -44 L30 -39 L35.3 -45 L40.6 -40 L46 -45 C50 -30 45 -16 46 -3 Z',
  'M12 10 H48 Q51 10 51 13 V55 Q51 58 48 58 H12 Q9 58 9 55 V13 Q9 10 12 10 Z',
]
const ch = (count: number): Bookmark => at('chapter', count)
const ep = (count: number): Bookmark => at('episode', count)
const NEN_SHOWN = [
  {
    id: 'morel-mackernasey',
    paths: [RABBIT, RABBIT],
    before: [ch(199), ch(200), ch(201)],
    shown: [ch(202), ep(86)],
    // Smoky Jail redraws his smoke (#2171).
    after: [ch(270), ep(113)],
    stages: ['86/202 episode', '86/202 chapter', '113/270'],
  },
  {
    id: 'knov',
    paths: PORTAL,
    before: [ch(200), ch(201)],
    shown: [ch(202), ep(86)],
    after: [],
    stages: ['86/202 episode', '86/202 chapter'],
  },
  {
    id: 'flutter',
    paths: [DRAGONFLIES],
    before: [ch(235), ch(236)],
    shown: [ch(237), ep(100)],
    after: [ch(262), ep(110)],
    stages: ['100/237 episode', '100/237 chapter', '110/262'],
  },
  {
    id: 'zazan',
    paths: [QUEEN_SHOT],
    before: [ch(189), ch(223), ep(84), ep(95)],
    shown: [ch(224), ep(96)],
    after: [ch(229), ep(97)],
    stages: ['96/224', '97/229'],
  },
  {
    id: 'hagya',
    paths: RENTAL_POD,
    before: [ch(192), ch(247)],
    shown: [ch(248), ch(253), ep(106)],
    after: [ch(254), ep(107)],
    stages: ['106/248 episode', '106/248 chapter', '107/254'],
  },
  {
    id: 'pike',
    paths: LOVE_SHOWER,
    before: [ch(190), ch(226)],
    shown: [ch(227)],
    after: [ch(228)],
    stages: ['97/227 chapter', '97/228 chapter'],
  },
] as const

describe('Nen drawn from the pair that shows it (#2148, #2152, #2157, #2377)', () => {
  it.each(NEN_SHOWN)('files $id’s stages', ({ id, stages }) => {
    expect(
      REDRAWINGS[id]?.map(({ chapter, episode, source }) =>
        [[episode, chapter].join('/'), source].filter(Boolean).join(' '),
      ),
    ).toStrictEqual(stages)
  })

  it.each(NEN_SHOWN)(
    'draws $id’s Nen from its stage only',
    ({ id, paths, before, shown, after }) => {
      const all = new Set<string>(paths)
      const drawn = [...paths].toSorted((a, b) => a.localeCompare(b))

      for (const locale of LOCALES) {
        const marks = (bookmark: Bookmark): string[] | undefined =>
          drawnAt(id, bookmark, locale)
            ?.map((stroke) => stroke.d)
            .filter((d) => all.has(d))
            .toSorted((a, b) => a.localeCompare(b))

        for (const bookmark of before) {
          expect(marks(bookmark)).toStrictEqual([])
        }
        for (const bookmark of after) {
          expect(marks(bookmark)).toStrictEqual([])
        }
        for (const bookmark of shown) {
          expect(marks(bookmark)).toStrictEqual(drawn)
        }
      }
    },
  )
})

// Flutter's texts name his dragonflies only once chapter 237 shows them
// (#2157): his page at chapters 235–236 (the record opens at episode 100,
// which adapts 237 too) has no word for them, and the Hagya card that
// tells of them opens at chapter 237 in the manga and episode 106 in the
// anime, which meets Hagya only there.
const DRAGONFLY_WORD = /dragonfl|libellul/iu

describe('Flutter’s dragonflies in his texts (#2157)', () => {
  it.each(LOCALES)(
    'keeps them off his page and cards before chapter 237 in %s',
    (locale) => {
      for (const bookmark of [ch(235), ch(236)]) {
        const reader = readerFor(archive, bookmark, locale)
        const page = characterPage('flutter', reader)
        const cards = archive.latestOf(
          reader,
          recordIn(archive, 'flutter'),
          'relationships',
        )

        expect(page).toBeDefined()
        expect(JSON.stringify(page)).not.toMatch(DRAGONFLY_WORD)
        expect(JSON.stringify(cards ?? [])).not.toMatch(DRAGONFLY_WORD)
      }
    },
  )

  it.each(LOCALES)(
    'names them on his Hagya card from its gate in %s',
    (locale) => {
      for (const bookmark of [ch(237), ep(106)]) {
        const card = archive
          .latestOf(
            readerFor(archive, bookmark, locale),
            recordIn(archive, 'flutter'),
            'relationships',
          )
          ?.find(({ character }) => character === 'hagya')

        expect(card?.summary[locale]).toMatch(DRAGONFLY_WORD)
      }
    },
  )
})

describe('Chimera Ant captives', () => {
  it.each(['knuckle-bine', 'meleoron'])('gates the captivity of %s', (id) => {
    for (const locale of LOCALES) {
      for (const [unit, capture, free] of [
        ['chapter', 308, 316],
        ['episode', 132, 136],
      ] as const) {
        expect(statusAt(id, at(unit, capture - 1), locale)).toBe('alive')
        expect(statusAt(id, at(unit, capture), locale)).toBe('captured')
        expect(statusAt(id, at(unit, free - 1), locale)).toBe('captured')
        expect(statusAt(id, at(unit, free), locale)).toBe('alive')
      }
    }
  })
})

describe('Chimera Ant reincarnations', () => {
  it.each([
    { id: 'kite', chapter: 316 },
    { id: 'reina', chapter: 315 },
  ])('opens the new life of $id only at the reveal', ({ id, chapter }) => {
    for (const locale of LOCALES) {
      for (const unit of UNITS) {
        const gate = unit === 'chapter' ? chapter : 136

        expect(statusAt(id, at(unit, gate - 1), locale)).toBe('deceased')
        expect(statusAt(id, at(unit, gate), locale)).toBe('alive')
      }
    }
  })
})

describe('Chimera Ant phase four boundary', () => {
  it.each(LOCALES)(
    'keeps the phase five rescue out at the mixed episode in %s',
    (locale) => {
      const king = recordIn(archive, 'meruem')
      const read = (count: number): string => {
        const reader = readerFor(archive, at('episode', count), locale)
        return JSON.stringify({
          status: archive.latestOf(reader, king, 'status'),
          relationships: archive.latestOf(reader, king, 'relationships'),
          art: drawingsFor(['meruem'], reader),
        })
      }

      expect(read(127)).toStrictEqual(read(126))
    },
  )
})

describe('Chimera Ant dated facts', () => {
  it.each(
    CASES.filter(
      ({ id, place }) => !place && RECORDS.some((record) => record.id === id),
    ),
  )(
    'opens the relationship with Kite for $id in $locale by $unit',
    ({ id, locale, unit, episode, chapter }) => {
      const character = recordIn(archive, id)
      const episodeGate = id === 'neferpitou' ? 85 : episode
      // Neferpitou's row with Kite opens at the kill, chapter 199.
      const chapterGate = id === 'neferpitou' ? 199 : chapter
      const gate = unit === 'chapter' ? chapterGate : episodeGate
      const related = (count: number): boolean =>
        relationshipsOf(
          character,
          readerFor(archive, at(unit, count), locale),
        ).some(({ person }) => person.id === 'kite')

      expect(related(gate - 1)).toBe(false)
      expect(related(gate)).toBe(true)
    },
  )

  it.each(
    LOCALES.flatMap((locale) => [
      { locale, unit: 'episode', gate: 77 },
      { locale, unit: 'chapter', gate: 186 },
    ]),
  )(
    'dates Kite’s survey affiliation in $locale by $unit',
    ({ locale, unit, gate }) => {
      const kite = recordIn(archive, 'kite')
      const affiliation = (count: number): string | undefined =>
        archive.latestOf(
          readerFor(archive, at(unit, count), locale),
          kite,
          'affiliation',
        )?.[locale]

      expect(affiliation(gate - 1)).not.toMatch(/ricerca|survey/u)
      expect(affiliation(gate)).toMatch(/ricerca|survey/u)
    },
  )

  it.each(
    LOCALES.flatMap((locale) => [
      { locale, unit: 'episode', gate: 97 },
      { locale, unit: 'chapter', gate: 229 },
    ]),
  )('dates Zazan’s death in $locale by $unit', ({ locale, unit, gate }) => {
    const zazan = recordIn(archive, 'zazan')
    const status = (count: number): string | undefined =>
      archive.latestOf(
        readerFor(archive, at(unit, count), locale),
        zazan,
        'status',
      )

    expect(status(gate - 1)).toBe('alive')
    expect(status(gate)).toBe('deceased')

    const drawn = (count: number): unknown => {
      const reader = readerFor(archive, at(unit, count), locale)
      return drawingsFor(['zazan'], reader)
    }

    expect(drawn(gate)).not.toStrictEqual(drawn(gate - 1))
  })

  it.each([
    {
      id: 'knov',
      episode: 106,
      chapter: 251,
      role: {
        it: 'Hunter ritirato dall’assalto',
        en: 'Hunter withdrawn from the assault',
      },
    },
    {
      id: 'palm-siberia',
      episode: 106,
      chapter: 252,
      role: { it: 'Infiltrata nel palazzo', en: 'Palace infiltrator' },
    },
    {
      id: 'palm-siberia',
      episode: 123,
      chapter: 293,
      role: {
        it: 'Hunter trasformata in formichimera',
        en: 'Hunter transformed into a Chimera Ant',
      },
    },
    {
      id: 'knov',
      episode: 120,
      chapter: 286,
      role: {
        it: 'Hunter addetto all’evacuazione',
        en: 'Hunter evacuating the wounded',
      },
    },
    {
      id: 'gon-freecss',
      episode: 136,
      chapter: 316,
      role: { it: 'Hunter ricoverato in ospedale', en: 'Hospitalized Hunter' },
    },
    {
      id: 'netero',
      episode: 135,
      chapter: 318,
      role: {
        it: 'Ex presidente dell’Associazione Hunter',
        en: 'Former Chairman of the Hunter Association',
      },
    },
    {
      id: 'kite',
      episode: 136,
      chapter: 316,
      role: {
        it: 'Hunter rinato come formichimera',
        en: 'Hunter reborn as a Chimera Ant',
      },
    },
    {
      id: 'gon-freecss',
      episode: 131,
      chapter: 306,
      role: {
        it: 'Hunter trasformato dal Nen',
        en: 'Hunter transformed by Nen',
      },
    },
  ])(
    'reveals the changed role for $id at its scene',
    ({ id, episode, chapter, role }) => {
      const character = recordIn(archive, id)
      for (const locale of LOCALES) {
        for (const unit of ['episode', 'chapter'] as const) {
          const gate = unit === 'episode' ? episode : chapter
          const read = (count: number): string | undefined =>
            archive.latestOf(
              readerFor(archive, at(unit, count), locale),
              character,
              'role',
            )?.[locale]

          expect(read(gate - 1)).not.toBe(role[locale])
          expect(read(gate)).toBe(role[locale])
        }
      }
    },
  )

  it.each(LOCALES)(
    'changes Pike’s status and art at chapter 228 in %s',
    (locale) => {
      const pike = recordIn(archive, 'pike')
      const before = readerFor(archive, at('chapter', 227), locale)
      const reached = readerFor(archive, at('chapter', 228), locale)

      expect(archive.latestOf(before, pike, 'status')).toBe('alive')
      expect(archive.latestOf(reached, pike, 'status')).toBe('deceased')
      expect(drawingsFor(['pike'], reached)['pike']).not.toStrictEqual(
        drawingsFor(['pike'], before)['pike'],
      )
    },
  )

  it.each(LOCALES)('dates Leol’s name and death in %s', (locale) => {
    const hagya = recordIn(archive, 'hagya')
    const read = (chapter: number): Reader =>
      readerFor(archive, at('chapter', chapter), locale)
    const before = read(253)
    const reached = read(254)

    expect(archive.latestOf(read(239), hagya, 'role')?.[locale]).not.toContain(
      'Leol',
    )
    expect(archive.latestOf(read(240), hagya, 'role')?.[locale]).toContain(
      'Leol',
    )
    expect(archive.latestOf(before, hagya, 'status')).toBe('alive')
    expect(archive.latestOf(reached, hagya, 'status')).toBe('deceased')
    expect(drawingsFor(['hagya'], reached)['hagya']).not.toStrictEqual(
      drawingsFor(['hagya'], before)['hagya'],
    )
  })

  it.each(LOCALES)('dates Leol’s death in the anime in %s', (locale) => {
    const before = readerFor(archive, at('episode', 106), locale)
    const reached = readerFor(archive, at('episode', 107), locale)
    const leol = recordIn(archive, 'hagya')

    expect(archive.latestOf(before, leol, 'status')).toBe('alive')
    expect(archive.latestOf(reached, leol, 'status')).toBe('deceased')
    expect(drawingsFor(['hagya'], reached)['hagya']).not.toStrictEqual(
      drawingsFor(['hagya'], before)['hagya'],
    )
  })

  it('stores the chapter the manga names Leol, 240', () => {
    expect(recordIn(archive, 'hagya').episodeName?.chapter).toBe(240)
  })

  it('holds Leol as fog in a payload until each reader reaches it', () => {
    const leaks = leaksOf(series)
    const payload = { name: 'Leol' }

    expect(leaks(payload, at('chapter', 239))).toContain('hagya')
    expect(leaks(payload, at('chapter', 240))).toStrictEqual([])
    expect(leaks(payload, at('episode', 105))).toContain('hagya')
    expect(leaks(payload, at('episode', 106))).toStrictEqual([])
  })

  it('holds Hagya as fog for an episode reader, who never hears it', () => {
    const leaks = leaksOf(series)
    const payload = { name: 'Hagya' }

    expect(leaks(payload, at('chapter', 192))).toStrictEqual([])
    expect(leaks(payload, at('episode', 106))).toContain('hagya')
    expect(leaks(payload, at('episode', 148))).toContain('hagya')
    // A page drawn with no bookmark says the filed name, held to his episode.
    expect(
      leaks(payload, at('episode', 106), { drawnFor: null }),
    ).toStrictEqual([])
  })

  it.each(LOCALES)('uses the name told by each medium in %s', (locale) => {
    const anime = readerFor(archive, at('episode', 106), locale)
    const manga = readerFor(archive, at('chapter', 192), locale)

    expect(anime.archive.getCharacter('hagya')?.name[locale]).toBe('Leol')
    expect(
      anime.archive.characters.find(({ id }) => id === 'hagya')?.name[locale],
    ).toBe('Leol')
    expect(
      anime.archive.bookSections
        .flatMap(({ characters }) => characters)
        .find(({ id }) => id === 'hagya')?.name[locale],
    ).toBe('Leol')
    expect(manga.archive.getCharacter('hagya')?.name[locale]).toBe('Hagya')
    expect(
      readerFor(archive, at('chapter', 254), locale).archive.getCharacter(
        'hagya',
      )?.name[locale],
    ).toBe('Hagya')
    // Neither copy carries the other medium's name.
    expect(manga.archive.getCharacter('hagya')).not.toHaveProperty(
      'episodeName',
    )
    expect(anime.archive.getCharacter('hagya')).not.toHaveProperty(
      'episodeName',
    )
  })

  it.each(['gon-freecss', 'killua'])(
    'dates the operation assignment for %s',
    (id) => {
      const character = recordIn(archive, id)
      for (const locale of LOCALES) {
        for (const [unit, gate] of [
          ['episode', 95],
          ['chapter', 223],
        ] as const) {
          const read = (count: number): string | undefined =>
            archive.latestOf(
              readerFor(archive, at(unit, count), locale),
              character,
              'affiliation',
            )?.[locale]

          expect(read(gate - 1)).not.toMatch(/Neferpit/u)
          expect(read(gate)).toMatch(/Neferpit/u)
        }
      }
    },
  )

  it.each([
    {
      id: 'morel-mackernasey',
      field: 'affiliation',
      episode: 95,
      chapter: 223,
    },
    { id: 'knuckle-bine', field: 'affiliation', episode: 95, chapter: 223 },
    { id: 'shoot-mcmahon', field: 'affiliation', episode: 95, chapter: 223 },
    { id: 'cheetu', field: 'affiliation', episode: 100, chapter: 235 },
    {
      id: 'palm-siberia',
      field: 'affiliation',
      episode: 95,
      chapter: 223,
      source: 'chapter',
    },
    { id: 'cheetu', field: 'role', episode: 100, chapter: 235 },
    { id: 'ikalgo', field: 'affiliation', episode: 107, chapter: 255 },
    { id: 'ikalgo', field: 'role', episode: 107, chapter: 255 },
    { id: 'kite', field: 'role', episode: 93, chapter: 217 },
    { id: 'meleoron', field: 'role', episode: 100, chapter: 241 },
    { id: 'ikalgo', field: 'affiliation', episode: 101, chapter: 241 },
    ...[214, 216, 234].map((chapter) => ({
      id: 'hagya',
      field: 'affiliation' as const,
      episode: 106,
      chapter,
      source: 'chapter' as const,
    })),
    { id: 'netero', field: 'affiliation', episode: 95, chapter: 223 },
    { id: 'knov', field: 'affiliation', episode: 95, chapter: 223 },
  ] as const)('dates the $field step of $id at its scene', (row) => {
    const character = recordIn(archive, row.id)
    // A one-source step is asked in its own unit only.
    const gates = (
      [
        ['episode', row.episode],
        ['chapter', row.chapter],
      ] as const
    ).filter(([unit]) => !('source' in row) || row.source === unit)
    for (const locale of LOCALES) {
      for (const [unit, gate] of gates) {
        const read = (count: number): string | undefined =>
          archive.latestOf(
            readerFor(archive, at(unit, count), locale),
            character,
            row.field,
          )?.[locale]

        expect(read(gate), `${unit} ${String(gate)}`).not.toBe(read(gate - 1))
      }
    }
  })

  it.each([
    { id: 'morel-mackernasey', episode: 107, chapter: 254 },
    { id: 'meruem', episode: 103, chapter: 257 },
    { id: 'meruem', episode: 108, chapter: 258 },
    { id: 'neferpitou', episode: 109, chapter: 259 },
    { id: 'flutter', episode: 100, chapter: 237, source: 'chapter' },
    { id: 'flutter', episode: 101, chapter: 238 },
    { id: 'flutter', episode: 106, chapter: 252, source: 'episode' },
    { id: 'ikalgo', episode: 101, chapter: 241 },
    { id: 'ikalgo', episode: 107, chapter: 255 },
    { id: 'meleoron', episode: 100, chapter: 241, source: 'episode' },
    { id: 'meleoron', episode: 102, chapter: 242 },
    { id: 'morel-mackernasey', episode: 121, chapter: 289 },
    { id: 'knuckle-bine', episode: 121, chapter: 289 },
    { id: 'menthuthuyoupi', episode: 121, chapter: 289 },
    { id: 'ikalgo', episode: 119, chapter: 283 },
    { id: 'ikalgo', episode: 123, chapter: 296 },
    { id: 'palm-siberia', episode: 124, chapter: 294 },
    { id: 'netero', episode: 126, chapter: 298 },
    { id: 'meruem', episode: 126, chapter: 298 },
    { id: 'gyro', episode: 123, chapter: 296 },
    { id: 'meruem', episode: 128, chapter: 299 },
    { id: 'meruem', episode: 135, chapter: 318 },
    { id: 'komugi', episode: 135, chapter: 318 },
  ] as const)(
    'changes the relationships of $id at $episode / $chapter',
    (row) => {
      const character = recordIn(archive, row.id)
      // A one-source step is asked in its own unit only.
      const gates = (
        [
          ['episode', row.episode],
          ['chapter', row.chapter],
        ] as const
      ).filter(([unit]) => !('source' in row) || row.source === unit)
      for (const locale of LOCALES) {
        for (const [unit, gate] of gates) {
          const read = (count: number): string => {
            const reader = readerFor(archive, at(unit, count), locale)
            const value = archive.latestOf(reader, character, 'relationships')
            return JSON.stringify(value ?? [])
          }

          expect(read(gate), `${unit} ${String(gate)}`).not.toBe(read(gate - 1))
        }
      }
    },
  )

  it.each(LOCALES)(
    'adds Peggy to Meleoron’s relationships at chapter 242 in %s',
    (locale) => {
      const meleoron = recordIn(archive, 'meleoron')
      const read = (chapter: number): string[] =>
        (
          archive.latestOf(
            readerFor(archive, at('chapter', chapter), locale),
            meleoron,
            'relationships',
          ) ?? []
        ).map(({ character }) => character)

      expect(read(241)).not.toContain('peggy')
      expect(read(242)).toContain('peggy')
    },
  )

  it.each(LOCALES)('opens Pell already dead in %s', (locale) => {
    const reader = readerFor(archive, at('episode', 96), locale)

    expect(archive.latestOf(reader, recordIn(archive, 'pell'), 'status')).toBe(
      'deceased',
    )
  })

  it('lists the Chimera Ant arc leads', () => {
    expect(archive.leads['chimera-ant-arc']).toStrictEqual([
      'kite',
      'gon-freecss',
      'killua',
      'neferpitou',
      'netero',
      'knov',
      'morel-mackernasey',
      'palm-siberia',
      'knuckle-bine',
      'shoot-mcmahon',
      'colt',
      'meruem',
      'komugi',
      'ikalgo',
      'welfin',
      'shaiapouf',
      'menthuthuyoupi',
    ])
  })
})

// The stages #1330 and #2171 add or redraw, each at its true pair: the drawing there
// differs from the one a unit before, in both media and each locale.
describe.each([
  { id: 'neferpitou', episode: 86, chapter: 200, change: 'Doctor Blythe' },
  { id: 'neferpitou', episode: 88, chapter: 222, change: 'puppeteer' },
  { id: 'neferpitou', episode: 111, chapter: 264, change: 'Terpsichora' },
  { id: 'neferpitou', episode: 131, chapter: 307, change: 'death' },
  { id: 'shaiapouf', episode: 104, chapter: 246, change: 'cocoon' },
  { id: 'shaiapouf', episode: 109, chapter: 259, change: 'scales' },
  { id: 'shaiapouf', episode: 118, chapter: 279, change: 'bugs' },
  { id: 'shaiapouf', episode: 120, chapter: 284, change: 'Beelzebub' },
  { id: 'shaiapouf', episode: 135, chapter: 314, change: 'death' },
  { id: 'morel-mackernasey', episode: 113, chapter: 270, change: 'jail' },
  { id: 'palm-siberia', episode: 128, chapter: 301, change: 'Wink Blue' },
  { id: 'menthuthuyoupi', episode: 91, chapter: 213, change: 'wings' },
  { id: 'menthuthuyoupi', episode: 117, chapter: 278, change: 'rage blast' },
  { id: 'meruem', episode: 128, chapter: 301, change: 'wings' },
  { id: 'zazan', episode: 97, chapter: 229, change: 'torn tail' },
  { id: 'hagya', episode: 107, chapter: 254, change: 'death' },
  { id: 'yunju', episode: 82, chapter: 193, change: 'death' },
])('$id at episode $episode / chapter $chapter', ({ change, ...pin }) => {
  it(`shows the ${change} stage at its pin, never before`, () => {
    expect(stageMissedAt(archive, pin.id, pin)).toStrictEqual([])
  })
})

describe('the Kakin Empire', () => {
  it('is absent for an anime reader, not covered', () => {
    expect(
      placePage(
        'kakin-empire',
        readerFor(archive, { mode: 'episode', episode: 148 }, 'en'),
      ),
    ).toBeUndefined()
  })
})
