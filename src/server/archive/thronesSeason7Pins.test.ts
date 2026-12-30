import { byString } from 'sort-es'
import { describe, expect, it } from 'vitest'

import type { Entity, LocalizedText } from '~/data/types'
import type { Bookmark } from '~/lib/progress/episode'
import type { CharacterStatus } from '~/lib/view/records'
import { type Pin, sidesOf } from '~/test/gates'
import { loadedSeries } from '~/test/series'

import { drawingOf } from './project.server'
import { readerFor } from './reader.server'

const { archive } = loadedSeries('game-of-thrones')

/** Season 7 is the show's alone; its chapter, the books' last, only orders it. */
const CHAPTER = 344

/** A book reader at the books' last chapter, who reaches no season-7 step. */
const BOOKS_END: Bookmark = { mode: 'chapter', chapter: CHAPTER }

/**
 * The season-7 steps of characters filed in stages 1 to 6 (#2550), each at
 * the episode whose Game of Thrones Wiki synopsis tells it, by hand, never
 * read from the archive. Every one is the show's alone.
 */
const STEPS: {
  en: string
  episode: number
  field: 'affiliation' | 'role'
  id: string
  it: string
}[] = [
  {
    id: 'bran-stark',
    field: 'role',
    episode: 61,
    en: 'The Three-Eyed Raven, come to Castle Black with Meera Reed',
    it: 'Il Corvo con tre occhi, giunto a Castello Nero con Meera Reed',
  },
  {
    id: 'brienne-of-tarth',
    field: 'role',
    episode: 61,
    en: 'Sworn sword of Sansa Stark, at Winterfell',
    it: 'Spada giurata di Sansa Stark, a Grande Inverno',
  },
  {
    id: 'daenerys-targaryen',
    field: 'role',
    episode: 61,
    en: 'Queen landed on Dragonstone',
    it: 'Regina sbarcata a Roccia del Drago',
  },
  {
    id: 'sandor-clegane',
    field: 'role',
    episode: 61,
    en: 'Riding north with the Brotherhood Without Banners',
    it: 'In viaggio verso nord con la Fratellanza senza vessilli',
  },
  {
    id: 'tormund',
    field: 'role',
    episode: 61,
    en: 'Wildling chief, sent to hold Eastwatch',
    it: 'Capo dei bruti, mandato a difendere Forte Orientale',
  },
  {
    id: 'varys',
    field: 'role',
    episode: 61,
    en: 'Adviser to Daenerys on Dragonstone',
    it: 'Consigliere di Daenerys a Roccia del Drago',
  },
  {
    id: 'wolkan',
    field: 'role',
    episode: 61,
    en: 'Maester of Winterfell, serving Jon Snow',
    it: 'Maestro di Grande Inverno, al servizio di Jon Snow',
  },
  {
    id: 'asha-greyjoy',
    field: 'role',
    episode: 62,
    en: 'Ironborn captain, her uncle Euron’s captive',
    it: 'Capitana degli uomini di ferro, prigioniera dello zio Euron',
  },
  {
    id: 'ellaria-sand',
    field: 'role',
    episode: 62,
    en: 'Euron Greyjoy’s captive, taken at sea',
    it: 'Prigioniera di Euron Greyjoy, catturata in mare',
  },
  {
    id: 'nymeria',
    field: 'role',
    episode: 62,
    en: 'Arya Stark’s direwolf, at the head of a wolf pack',
    it: 'Meta-lupa di Arya Stark, a capo di un branco di lupi',
  },
  {
    id: 'sansa-stark',
    field: 'role',
    episode: 62,
    en: 'Ruling the North while Jon Snow is away',
    it: 'Alla guida del Nord in assenza di Jon Snow',
  },
  {
    id: 'theon-greyjoy',
    field: 'role',
    episode: 62,
    en: 'Survivor of Euron’s attack on his sister’s fleet',
    it: 'Sopravvissuto all’attacco di Euron alla flotta della sorella',
  },
  {
    id: 'bran-stark',
    field: 'role',
    episode: 63,
    en: 'The Three-Eyed Raven, back at Winterfell',
    it: 'Il Corvo con tre occhi, tornato a Grande Inverno',
  },
  {
    id: 'ellaria-sand',
    field: 'role',
    episode: 63,
    en: 'Queen Cersei’s prisoner',
    it: 'Prigioniera della regina Cersei',
  },
  {
    id: 'euron-greyjoy',
    field: 'affiliation',
    episode: 63,
    en: 'House Greyjoy, allied with Queen Cersei',
    it: 'Casa Greyjoy, alleata della regina Cersei',
  },
  {
    id: 'euron-greyjoy',
    field: 'role',
    episode: 63,
    en: 'King of the Iron Islands, commander of Queen Cersei’s fleet',
    it: 'Re delle Isole di Ferro, comandante della flotta della regina Cersei',
  },
  {
    id: 'jaime-lannister',
    field: 'role',
    episode: 63,
    en: 'Commander of Queen Cersei’s armies',
    it: 'Comandante degli eserciti della regina Cersei',
  },
  {
    id: 'jorah-mormont',
    field: 'role',
    episode: 63,
    en: 'Knight cured of greyscale, going back to Daenerys',
    it: 'Cavaliere guarito dal morbo grigio, di ritorno da Daenerys',
  },
  {
    id: 'randyll-tarly',
    field: 'affiliation',
    episode: 63,
    en: 'House Tarly, fighting for Queen Cersei',
    it: 'Casa Tarly, schierata con la regina Cersei',
  },
  {
    id: 'randyll-tarly',
    field: 'role',
    episode: 63,
    en: 'Lord of Horn Hill, marching with the Lannister army',
    it: 'Lord di Collina del Corno, in marcia con l’esercito Lannister',
  },
  {
    id: 'arya-stark',
    field: 'role',
    episode: 64,
    en: 'Home at Winterfell, with Sansa and Bran',
    it: 'Tornata a Grande Inverno, con Sansa e Bran',
  },
  {
    id: 'gendry',
    field: 'role',
    episode: 65,
    en: 'Smith who has joined Jon Snow',
    it: 'Fabbro unitosi a Jon Snow',
  },
  {
    id: 'gilly',
    field: 'role',
    episode: 65,
    en: 'Craster’s daughter, gone from Oldtown with Samwell Tarly',
    it: 'Figlia di Craster, partita da Vecchia Città con Samwell Tarly',
  },
  {
    id: 'jorah-mormont',
    field: 'role',
    episode: 65,
    en: 'Knight back in Daenerys’s service',
    it: 'Cavaliere di nuovo al servizio di Daenerys',
  },
  {
    id: 'samwell-tarly',
    field: 'role',
    episode: 65,
    en: 'Brother of the Night’s Watch, gone from the Citadel with Gilly',
    it: 'Confratello dei Guardiani della notte, partito dalla Cittadella con Gilly',
  },
  {
    id: 'sandor-clegane',
    field: 'role',
    episode: 65,
    en: 'In Jon Snow’s party, gone beyond the Wall to capture a wight',
    it: 'Nel gruppo di Jon Snow, partito oltre la Barriera per catturare un non morto',
  },
  {
    id: 'brienne-of-tarth',
    field: 'role',
    episode: 66,
    en: 'Sworn sword of Sansa Stark, sent to King’s Landing in her place',
    it: 'Spada giurata di Sansa Stark, mandata al suo posto ad Approdo del Re',
  },
  {
    id: 'jon-snow',
    field: 'affiliation',
    episode: 66,
    en: 'House Stark, pledged to Daenerys Targaryen',
    it: 'Casa Stark, fedele a Daenerys Targaryen',
  },
  {
    id: 'viserion',
    field: 'role',
    episode: 66,
    en: 'Daenerys’s dragon, raised from the dead by the Night King',
    it: 'Drago di Daenerys, rianimato dal Re della Notte',
  },
  {
    id: 'daenerys-targaryen',
    field: 'role',
    episode: 67,
    en: 'Queen bound for Winterfell with Jon Snow',
    it: 'Regina diretta a Grande Inverno con Jon Snow',
  },
  {
    id: 'gilly',
    field: 'role',
    episode: 67,
    en: 'Craster’s daughter, at Winterfell with Samwell Tarly',
    it: 'Figlia di Craster, a Grande Inverno con Samwell Tarly',
  },
  {
    id: 'jaime-lannister',
    field: 'role',
    episode: 67,
    en: 'Gone from King’s Landing alone to fight the dead',
    it: 'Partito da solo da Approdo del Re per combattere i morti',
  },
  {
    id: 'samwell-tarly',
    field: 'role',
    episode: 67,
    en: 'Brother of the Night’s Watch, come to Winterfell',
    it: 'Confratello dei Guardiani della notte, giunto a Grande Inverno',
  },
  {
    id: 'theon-greyjoy',
    field: 'role',
    episode: 67,
    en: 'At the head of his sister’s surviving ironborn, set on saving her',
    it: 'A capo degli uomini di ferro superstiti della sorella, deciso a salvarla',
  },
  // Independent verifier corrections (#2550).
  {
    id: 'tormund',
    field: 'role',
    episode: 65,
    en: 'Wildling chief, gone beyond the Wall with Jon Snow to capture a wight',
    it: 'Capo dei bruti, partito oltre la Barriera con Jon Snow per catturare un non morto',
  },
  {
    id: 'tormund',
    field: 'role',
    episode: 67,
    en: 'Wildling chief, back on the Wall at Eastwatch',
    it: 'Capo dei bruti, di nuovo sulla Barriera a Forte Orientale',
  },
  {
    id: 'sandor-clegane',
    field: 'role',
    episode: 67,
    en: 'Come to King’s Landing with the wight captured beyond the Wall',
    it: 'Giunto ad Approdo del Re con il non morto catturato oltre la Barriera',
  },
]

/** Status steps: two deaths and two captures at sea, the show's alone. */
const STATUS_STEPS: { episode: number; id: string; value: CharacterStatus }[] =
  [
    { id: 'asha-greyjoy', episode: 62, value: 'captured' },
    { id: 'ellaria-sand', episode: 62, value: 'captured' },
    { id: 'obara-sand', episode: 62, value: 'deceased' },
    { id: 'randyll-tarly', episode: 65, value: 'deceased' },
  ]

/** The drawings that change with a death, at the death's episode. */
const STAGES: { episode: number; id: string }[] = [
  { id: 'obara-sand', episode: 62 },
  { id: 'randyll-tarly', episode: 65 },
]

/** The show's pin of a row: its episode, ordered by the books' last chapter. */
function pinOf(episode: number): Pin {
  return { episode, chapter: CHAPTER, source: 'episode' }
}

function character(id: string): Entity {
  const record = archive.getCharacter(id)
  if (record === undefined) {
    throw new Error(`Missing ${id} fixture`)
  }
  return record
}

/** The value of a field a reader at this bookmark sees on this record. */
function latest(
  id: string,
  field: 'affiliation' | 'role',
  bookmark: Bookmark,
): LocalizedText | undefined {
  const value = archive.latestOf(
    readerFor(archive, bookmark, 'en'),
    character(id),
    field,
  )
  return typeof value === 'object' ? value : undefined
}

/** The status a reader at this bookmark sees on this record. */
function statusAt(id: string, bookmark: Bookmark): unknown {
  return archive.latestOf(
    readerFor(archive, bookmark, 'en'),
    character(id),
    'status',
  )
}

/** The strokes of a record's drawing a reader at this bookmark sees. */
function strokesAt(id: string, bookmark: Bookmark): string {
  return JSON.stringify(
    drawingOf(character(id), readerFor(archive, bookmark, 'en')).strokes,
  )
}

describe.each(
  STEPS.flatMap((step) =>
    sidesOf(pinOf(step.episode), archive.series).map((side) => ({
      ...step,
      ...side,
    })),
  ),
)(
  '$id: $field “$en” by $unit',
  ({ before, en, field, id, it: italian, reached }) => {
    it('at its pin, not one before', () => {
      expect(latest(id, field, before)?.en).not.toBe(en)
      expect(latest(id, field, reached)).toStrictEqual({ en, it: italian })
    })
  },
)

describe.each(
  STATUS_STEPS.flatMap((step) =>
    sidesOf(pinOf(step.episode), archive.series).map((side) => ({
      ...step,
      ...side,
    })),
  ),
)('$id: $value by $unit', ({ before, id, reached, value }) => {
  it('at its pin, not one before', () => {
    expect(statusAt(id, before)).not.toBe(value)
    expect(statusAt(id, reached)).toBe(value)
  })
})

describe.each(
  STAGES.flatMap((stage) =>
    sidesOf(pinOf(stage.episode), archive.series).map((side) => ({
      ...stage,
      ...side,
    })),
  ),
)('the drawing of $id by $unit', ({ before, episode, id, reached }) => {
  it('changes at its pin, not one before', () => {
    expect(strokesAt(id, before)).toBe(
      strokesAt(id, { mode: 'episode', episode: episode - 2 }),
    )
    expect(strokesAt(id, reached)).not.toBe(strokesAt(id, before))
  })
})

describe('a book reader at chapter 344', () => {
  it.each(STEPS)('never gets $id’s $field “$en”', ({ en, field, id }) => {
    expect(latest(id, field, BOOKS_END)?.en).not.toBe(en)
  })

  // The books hold Asha captive too, Stannis's prisoner from The King's Prize
  // (chapter 314), so her show step is the show's alone but not its value.
  it.each(STATUS_STEPS.filter(({ id }) => id !== 'asha-greyjoy'))(
    'never gets $id $value',
    ({ id, value }) => {
      expect(statusAt(id, BOOKS_END)).not.toBe(value)
    },
  )

  it.each(STAGES)('never gets $id’s season-7 drawing', ({ episode, id }) => {
    expect(strokesAt(id, BOOKS_END)).not.toBe(
      strokesAt(id, { mode: 'episode', episode }),
    )
  })
})

/**
 * Season-7 entries these records filed before this sweep, by hand: Viserion's
 * death and its drawing (#1475), and Jon's drawing under the three-headed
 * dragon, for the truth of his birth told in "The Dragon and the Wolf". Every
 * other entry of theirs dated in episodes 61 to 67 is one of the tables
 * above.
 */
const EARLIER = [
  'viserion status 66',
  'viserion redrawing 66',
  'jon-snow redrawing 67',
]

/** The fields the reverse check reads. */
const FIELDS = ['role', 'affiliation', 'status', 'redrawing'] as const

/** A record's show entries dated in season 7, as `id field episode`. */
function seasonSevenEntries(id: string): string[] {
  const owner = character(id)
  return FIELDS.flatMap((field) =>
    archive
      .datedOf(owner, field)
      .filter(
        (entry) =>
          (entry.source ?? owner.source) !== 'chapter'
          && entry.episode > 60
          && entry.episode <= 67,
      )
      .map((entry) => `${id} ${field} ${String(entry.episode)}`),
  )
}

describe('the season-7 entries of the stepped records', () => {
  it('are exactly the tables, and the entries filed before them', () => {
    const ids = [
      ...new Set([...STEPS, ...STATUS_STEPS, ...STAGES].map(({ id }) => id)),
    ]
    const expected = [
      ...STEPS.map(
        ({ episode, field, id }) => `${id} ${field} ${String(episode)}`,
      ),
      ...STATUS_STEPS.map(
        ({ episode, id }) => `${id} status ${String(episode)}`,
      ),
      ...STAGES.map(({ episode, id }) => `${id} redrawing ${String(episode)}`),
      ...EARLIER,
    ]

    expect(ids).toHaveLength(23)
    expect(
      ids.flatMap((id) => seasonSevenEntries(id)).toSorted(byString()),
    ).toStrictEqual(expected.toSorted(byString()))
  })
})
