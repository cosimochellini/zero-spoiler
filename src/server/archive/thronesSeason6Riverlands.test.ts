import { describe, expect, it } from 'vitest'

import type { Entity } from '~/data/types'
import { type Locale, LOCALES } from '~/i18n/locales'
import type { Bookmark } from '~/lib/progress/episode'
import { LOADED_SERIES } from '~/test/series'

import { characterPage } from './pages.server'
import { type Reader, readerFor } from './reader.server'

const series = LOADED_SERIES.find(({ slug }) => slug === 'game-of-thrones')
if (series === undefined) {
  throw new Error('Season 6 tests require Game of Thrones')
}
const { archive } = series

type Unit = 'chapter' | 'episode'

/** A text in both locales. */
interface Text {
  en: string
  it: string
}

/**
 * Every role step the group adds to an earlier record (#1959), by its English
 * and Italian text. The group files no new record, and each step is one
 * medium's alone: its other number only orders it.
 */
const STEPS: (Text & {
  chapter: number
  episode: number
  id: string
  source: Unit
})[] = [
  {
    id: 'theon-greyjoy',
    en: 'On his way home to the Iron Islands',
    it: 'In viaggio verso casa, alle Isole di Ferro',
    episode: 52,
    chapter: 323,
    source: 'episode',
  },
  {
    id: 'theon-greyjoy',
    en: 'Back at Pyke, backing his sister to succeed their father',
    it: 'Tornato a Pyke, sostiene la sorella nella successione al padre',
    episode: 54,
    chapter: 334,
    source: 'episode',
  },
  {
    id: 'theon-greyjoy',
    en: 'Fled from the Iron Islands with his sister',
    it: 'Fuggito dalle Isole di Ferro con la sorella',
    episode: 55,
    chapter: 298,
    source: 'episode',
  },
  {
    id: 'jaime-lannister',
    en: 'At the head of the Lannister army besieging Riverrun',
    it: 'Alla guida dell’esercito Lannister che assedia Delta delle Acque',
    episode: 57,
    chapter: 259,
    source: 'episode',
  },
  {
    id: 'jaime-lannister',
    en: 'At the head of the Lannister army, after Riverrun’s surrender',
    it: 'Alla guida dell’esercito Lannister, ha ottenuto la resa di Delta delle Acque',
    episode: 58,
    chapter: 270,
    source: 'episode',
  },
  {
    id: 'jaime-lannister',
    en: 'At the head of the Lannister army, back in King’s Landing',
    it: 'Alla guida dell’esercito Lannister, tornato ad Approdo del Re',
    episode: 60,
    chapter: 344,
    source: 'episode',
  },
  {
    id: 'jaime-lannister',
    en: 'Lord Commander of the Kingsguard, who ended the siege of Raventree Hall',
    it: 'Lord Comandante della Guardia reale, ha posto fine all’assedio di Raventree Hall',
    episode: 58,
    chapter: 320,
    source: 'chapter',
  },
  {
    id: 'jaime-lannister',
    en: 'Lord Commander of the Kingsguard, missing in the riverlands',
    it: 'Lord Comandante della Guardia reale, scomparso nelle Terre dei Fiumi',
    episode: 56,
    chapter: 326,
    source: 'chapter',
  },
  {
    id: 'bronn',
    en: 'Knight back from Dorne, in Jaime’s service',
    it: 'Cavaliere tornato da Dorne, al servizio di Jaime',
    episode: 51,
    chapter: 344,
    source: 'episode',
  },
  {
    id: 'bronn',
    en: 'Knight riding with Jaime and the Lannister army',
    it: 'Cavaliere al seguito di Jaime e dell’esercito Lannister',
    episode: 57,
    chapter: 259,
    source: 'episode',
  },
  {
    id: 'walder-frey',
    en: 'Lord of the Crossing, who has lost Riverrun',
    it: 'Signore del Guado, ha perso Delta delle Acque',
    episode: 55,
    chapter: 344,
    source: 'episode',
  },
  {
    id: 'walder-frey',
    en: 'Lord of the Crossing, with Riverrun back in Frey hands',
    it: 'Signore del Guado, con Delta delle Acque di nuovo in mano ai Frey',
    episode: 58,
    chapter: 270,
    source: 'episode',
  },
  {
    id: 'sandor-clegane',
    en: 'Survivor of the massacre of the community that took him in',
    it: 'Sopravvissuto al massacro della comunità che lo aveva accolto',
    episode: 57,
    chapter: 344,
    source: 'episode',
  },
  {
    id: 'sandor-clegane',
    en: 'Asked to join the Brotherhood Without Banners',
    it: 'Invitato a unirsi alla Fratellanza senza vessilli',
    episode: 58,
    chapter: 344,
    source: 'episode',
  },
  {
    id: 'brynden-tully',
    en: 'Knight of House Tully, who has retaken Riverrun',
    it: 'Cavaliere di Casa Tully, ha ripreso Delta delle Acque',
    episode: 55,
    chapter: 344,
    source: 'episode',
  },
  {
    id: 'brynden-tully',
    en: 'Knight of House Tully, fallen at Riverrun’s surrender',
    it: 'Cavaliere di Casa Tully, caduto alla resa di Delta delle Acque',
    episode: 58,
    chapter: 264,
    source: 'episode',
  },
  {
    id: 'brienne-of-tarth',
    en: 'Sworn sword of Sansa Stark, leaving Riverrun without the Tullys',
    it: 'Spada giurata di Sansa Stark, ripartita da Delta delle Acque senza i Tully',
    episode: 58,
    chapter: 344,
    source: 'episode',
  },
  {
    id: 'brienne-of-tarth',
    en: 'Come to Jaime Lannister, saying she has found Sansa Stark',
    it: 'Ha raggiunto Jaime Lannister e dice di aver trovato Sansa Stark',
    episode: 58,
    chapter: 320,
    source: 'chapter',
  },
  {
    id: 'asha-greyjoy',
    en: 'Ironborn captain, set on succeeding her father',
    it: 'Capitana degli uomini di ferro, decisa a succedere al padre',
    episode: 52,
    chapter: 227,
    source: 'episode',
  },
  {
    id: 'asha-greyjoy',
    en: 'Ironborn captain, fled with much of the Iron Fleet',
    it: 'Capitana degli uomini di ferro, fuggita con gran parte della Flotta di Ferro',
    episode: 55,
    chapter: 298,
    source: 'episode',
  },
]

/**
 * Every status step the group adds, with the value before it; `other` is the
 * status a show reader has at the episode that only orders it.
 */
const STATUS_STEPS: {
  before: string
  chapter: number
  episode: number
  id: string
  other: string
  source: Unit
  value: string
}[] = [
  // She rides to Jaime at Pennytree (Jaime I).
  {
    id: 'brienne-of-tarth',
    before: 'captured',
    value: 'alive',
    episode: 58,
    chapter: 320,
    source: 'chapter',
    other: 'alive',
  },
  // Kevan tells Cersei that he has not been seen since (Cersei I).
  {
    id: 'jaime-lannister',
    before: 'alive',
    value: 'missing',
    episode: 56,
    chapter: 326,
    source: 'chapter',
    other: 'alive',
  },
]

/** The sixth stage's last episode and chapter (#1937). */
const EDGE = { episode: 60, chapter: 344 }

/**
 * What each stepped card shows at every bookmark of the stage, by medium: the
 * role from each number on, up to the next. No card keeps a role past the
 * step that ends it. The Greyjoys' from episode 57 are Meereen's (#1955).
 */
const SWEEP: { id: string; roles: [number, string][]; unit: Unit }[] = [
  {
    id: 'theon-greyjoy',
    unit: 'episode',
    roles: [
      [51, 'Leapt from the walls of Winterfell with Ramsay’s wife'],
      [52, 'On his way home to the Iron Islands'],
      [54, 'Back at Pyke, backing his sister to succeed their father'],
      [55, 'Fled from the Iron Islands with his sister'],
      [57, 'At his sister’s side, bound for Meereen with the Iron Fleet'],
      [59, 'At his sister’s side, allied with Daenerys Targaryen'],
    ],
  },
  {
    id: 'asha-greyjoy',
    unit: 'episode',
    roles: [
      [51, 'Ironborn captain'],
      [52, 'Ironborn captain, set on succeeding her father'],
      [55, 'Ironborn captain, fled with much of the Iron Fleet'],
      [57, 'Ironborn captain, bound for Meereen with the Iron Fleet'],
      [59, 'Ironborn captain, allied with Daenerys Targaryen'],
    ],
  },
  {
    id: 'jaime-lannister',
    unit: 'episode',
    roles: [
      [51, 'Lord Commander of the Kingsguard'],
      [56, 'Dismissed from the Kingsguard, sent to retake Riverrun'],
      [57, 'At the head of the Lannister army besieging Riverrun'],
      [58, 'At the head of the Lannister army, after Riverrun’s surrender'],
      [60, 'At the head of the Lannister army, back in King’s Landing'],
    ],
  },
  {
    id: 'jaime-lannister',
    unit: 'chapter',
    roles: [
      [
        272,
        'Lord Commander of the Kingsguard, at Riverrun after its surrender',
      ],
      [
        320,
        'Lord Commander of the Kingsguard, who ended the siege of Raventree Hall',
      ],
      [326, 'Lord Commander of the Kingsguard, missing in the riverlands'],
    ],
  },
  {
    id: 'brienne-of-tarth',
    unit: 'episode',
    roles: [
      [51, 'Sworn sword of Sansa Stark'],
      [55, 'Sworn sword of Sansa Stark, sent to Riverrun'],
      [58, 'Sworn sword of Sansa Stark, leaving Riverrun without the Tullys'],
    ],
  },
  {
    id: 'brienne-of-tarth',
    unit: 'chapter',
    roles: [
      [272, 'Sent by Jaime Lannister to find Sansa Stark'],
      [320, 'Come to Jaime Lannister, saying she has found Sansa Stark'],
    ],
  },
  {
    id: 'brynden-tully',
    unit: 'episode',
    roles: [
      [51, 'Knight of House Tully'],
      [55, 'Knight of House Tully, who has retaken Riverrun'],
      [57, 'Knight of House Tully, holding Riverrun against a siege'],
      [58, 'Knight of House Tully, fallen at Riverrun’s surrender'],
    ],
  },
  {
    id: 'walder-frey',
    unit: 'episode',
    roles: [
      [51, 'Lord of the Crossing and of Riverrun'],
      [55, 'Lord of the Crossing, who has lost Riverrun'],
      [58, 'Lord of the Crossing, with Riverrun back in Frey hands'],
    ],
  },
  {
    id: 'bronn',
    unit: 'episode',
    roles: [
      [51, 'Knight back from Dorne, in Jaime’s service'],
      [57, 'Knight riding with Jaime and the Lannister army'],
    ],
  },
  {
    id: 'sandor-clegane',
    unit: 'episode',
    roles: [
      [51, 'Deserter from the Kingsguard'],
      [57, 'Survivor of the massacre of the community that took him in'],
      [58, 'Asked to join the Brotherhood Without Banners'],
    ],
  },
]

function at(unit: Unit, count: number): Bookmark {
  return unit === 'chapter' ?
      { mode: 'chapter', chapter: count }
    : { mode: 'episode', episode: count }
}

/** A reader at this count of this unit, in this locale. */
function reader(unit: Unit, count: number, locale: Locale = 'en'): Reader {
  return readerFor(archive, at(unit, count), locale)
}

/** The other medium. */
function other(source: Unit): Unit {
  return source === 'episode' ? 'chapter' : 'episode'
}

/** The reader of the other medium at its last count. */
function otherAtTheEnd(source: Unit, locale: Locale = 'en'): Reader {
  return source === 'episode' ?
      reader('chapter', archive.series.chapterCeiling, locale)
    : reader('episode', archive.series.episodeCeiling, locale)
}

/** A row pinned in both units. */
interface Pinned {
  chapter: number
  episode: number
}

/** A row's count in its unit. */
function countOf(row: Pinned, unit: Unit): number {
  return unit === 'chapter' ? row.chapter : row.episode
}

function character(id: string): Entity {
  const record = archive.getCharacter(id)
  if (record === undefined) {
    throw new Error(`Missing ${id} fixture`)
  }
  return record
}

/** Whether this record's page for this reader names this whole string. */
function shows(id: string, view: Reader, text: string): boolean {
  // A page names a role as a whole string of its own.
  return JSON.stringify(characterPage(id, view) ?? null).includes(
    JSON.stringify(text),
  )
}

/** This record's status for this reader. */
function statusOf(id: string, view: Reader): unknown {
  return archive.latestOf(view, character(id), 'status')
}

describe('the sixth season’s Riverlands and Iron Islands steps', () => {
  // The other number only orders a step, so no reader's page pins it.
  it.each(STEPS)(
    'files “$en” on $id at episode $episode and chapter $chapter',
    ({ id, en, it: italian, episode, chapter, source }) => {
      const role = archive.dossierOf(character(id))?.role
      const step =
        Array.isArray(role) ?
          role.find(({ value }) => value.en === en)
        : undefined

      expect(step).toStrictEqual({
        episode,
        chapter,
        source,
        value: { it: italian, en },
      })
    },
  )

  it.each(STATUS_STEPS)(
    'files “$value” on $id at episode $episode and chapter $chapter',
    ({ id, value, episode, chapter, source }) => {
      const status = archive.dossierOf(character(id))?.status

      expect(status).toContainEqual({ episode, chapter, source, value })
    },
  )
})

describe.each(STEPS)(
  '$id: “$en” by $source',
  ({ id, en, it: italian, source, ...step }) => {
    const pin = countOf(step, source)

    it.each([
      { locale: 'en' as const, text: en },
      { locale: 'it' as const, text: italian },
    ])('at its pin, not one before, in $locale', ({ locale, text }) => {
      expect(shows(id, reader(source, pin - 1, locale), text)).toBe(false)
      expect(shows(id, reader(source, pin, locale), text)).toBe(true)
    })

    // Not at the number that only orders it, not at the stage's edge, not
    // at that medium's last count.
    it.each([
      { locale: 'en' as const, text: en },
      { locale: 'it' as const, text: italian },
    ])('never to a reader of the other medium, in $locale', (row) => {
      const unit = other(source)

      for (const view of [
        reader(unit, countOf(step, unit), row.locale),
        reader(unit, EDGE[unit], row.locale),
        otherAtTheEnd(source, row.locale),
      ]) {
        expect(shows(id, view, row.text)).toBe(false)
      }
    })
  },
)

describe.each(STATUS_STEPS)(
  '$id: status “$value” by $source',
  ({ id, before, value, source, other: kept, ...step }) => {
    const pin = countOf(step, source)

    it.each(LOCALES)('at its pin, not one before, in %s', (locale) => {
      expect(statusOf(id, reader(source, pin - 1, locale))).toBe(before)
      expect(statusOf(id, reader(source, pin, locale))).toBe(value)
    })

    it('leaves the other medium as it has it', () => {
      const unit = other(source)
      const view = reader(unit, countOf(step, unit))

      expect(statusOf(id, view)).toBe(kept)
    })
  },
)

describe('every card through the stage', () => {
  it.each(SWEEP)('$id by $unit shows each role in turn', (row) => {
    const { id, roles, unit } = row
    const first = unit === 'episode' ? 51 : 272

    for (let count = first; count <= EDGE[unit]; count += 1) {
      const now = roles.findLast(([from]) => from <= count)?.[1]

      const role = archive.latestOf(reader(unit, count), character(id), 'role')

      expect(role, `${unit} ${String(count)}`).toMatchObject({ en: now })
    }
  })

  // Statuses filed by earlier stages, on which the steps here rest.
  it.each([
    { id: 'sandor-clegane', pin: 57, before: 'presumed-dead', value: 'alive' },
    { id: 'brynden-tully', pin: 58, before: 'alive', value: 'deceased' },
  ])('$id turns $value at episode $pin, with the role', (row) => {
    expect(statusOf(row.id, reader('episode', row.pin - 1))).toBe(row.before)

    for (let count = row.pin; count <= EDGE.episode; count += 1) {
      expect(statusOf(row.id, reader('episode', count))).toBe(row.value)
    }
  })

  it('tells nothing of Sandor Clegane’s season 6 before episode 57', () => {
    const before = reader('episode', 56)

    expect(statusOf('sandor-clegane', before)).toBe('presumed-dead')
    expect(
      shows('sandor-clegane', before, 'Deserter from the Kingsguard'),
    ).toBe(true)
    expect(archive.leads['season-6']).not.toContain('sandor-clegane')
  })
})

describe('the season’s leads', () => {
  it('lists the group’s leads in the season-6 row', () => {
    expect(archive.leads['season-6']).toStrictEqual(
      expect.arrayContaining([
        'jaime-lannister',
        'brynden-tully',
        'asha-greyjoy',
        'euron-greyjoy',
      ]),
    )
  })
})
