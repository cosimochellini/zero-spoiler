import { byString } from 'sort-es'
import { describe, expect, it } from 'vitest'

import { DRAWINGS, REDRAWINGS } from '~/data/series/game-of-thrones/art'
import type { Entity, LocalizedText } from '~/data/types'
import type { Bookmark } from '~/lib/progress/episode'
import type { CharacterStatus } from '~/lib/view/records'
import { type Pin, sidesOf } from '~/test/gates'
import { loadedSeries } from '~/test/series'

import { drawingOf } from './project.server'
import { readerFor } from './reader.server'

const { archive } = loadedSeries('game-of-thrones')

/** Season 8 is the show's alone; its chapter, the books' last, only orders it. */
const CHAPTER = 344

/** The show's last episode, where every card must still hold. */
const FINALE = 73

/** A book reader at the books' last chapter, who reaches no season-8 step. */
const BOOKS_END: Bookmark = { mode: 'chapter', chapter: CHAPTER }

/**
 * The season-8 steps of characters filed in stages 1 to 7 (#2633, epic
 * #2631), each at the episode whose Game of Thrones Wiki synopsis tells it,
 * by hand, never read from the archive. Every one is the show's alone. The
 * inventory is `docs/content-provenance/game-of-thrones-season-8-earlier-records.md`.
 */
const STEPS: {
  en: string
  episode: number
  field: 'affiliation' | 'role'
  id: string
  it: string
}[] = [
  {
    id: 'asha-greyjoy',
    field: 'role',
    episode: 68,
    en: 'Ironborn captain, freed by her brother Theon',
    it: 'Capitana degli uomini di ferro, liberata dal fratello Theon',
  },
  {
    id: 'bronn',
    field: 'role',
    episode: 68,
    en: 'Knight hired by Cersei to kill her brothers',
    it: 'Cavaliere assoldato da Cersei per uccidere i fratelli di lei',
  },
  {
    id: 'brienne-of-tarth',
    field: 'role',
    episode: 68,
    en: 'Sworn sword of Sansa Stark, back at Winterfell',
    it: 'Spada giurata di Sansa Stark, tornata a Grande Inverno',
  },
  {
    id: 'daenerys-targaryen',
    field: 'role',
    episode: 68,
    en: 'Queen come to Winterfell with Jon Snow',
    it: 'Regina giunta a Grande Inverno con Jon Snow',
  },
  {
    id: 'jaime-lannister',
    field: 'role',
    episode: 68,
    en: 'Come to Winterfell alone to fight the dead',
    it: 'Giunto da solo a Grande Inverno per combattere i morti',
  },
  {
    id: 'jon-snow',
    field: 'role',
    episode: 68,
    en: 'Former King in the North, told he is Rhaegar Targaryen’s son',
    it: 'Ex Re del Nord, venuto a sapere di essere figlio di Rhaegar Targaryen',
  },
  {
    id: 'podrick-payne',
    field: 'role',
    episode: 68,
    en: 'At Winterfell with Brienne of Tarth',
    it: 'A Grande Inverno con Brienne di Tarth',
  },
  {
    id: 'robett-glover',
    field: 'role',
    episode: 68,
    en: 'Master of Deepwood Motte, who held back from the muster at Winterfell',
    it: 'Signore di Deepwood Motte, rimasto fuori dall’adunata di Grande Inverno',
  },
  {
    id: 'sandor-clegane',
    field: 'role',
    episode: 68,
    en: 'Come to Winterfell with Jon Snow and Daenerys',
    it: 'Giunto a Grande Inverno con Jon Snow e Daenerys',
  },
  {
    id: 'sansa-stark',
    field: 'role',
    episode: 68,
    en: 'Lady of Winterfell',
    it: 'Signora di Grande Inverno',
  },
  {
    id: 'theon-greyjoy',
    field: 'role',
    episode: 68,
    en: 'His sister’s rescuer, bound for Winterfell',
    it: 'Salvatore della sorella, diretto a Grande Inverno',
  },
  {
    id: 'tormund',
    field: 'role',
    episode: 68,
    en: 'Wildling chief, come south with Eastwatch’s survivors',
    it: 'Capo dei bruti, sceso a sud con i superstiti di Forte Orientale',
  },
  {
    id: 'varys',
    field: 'role',
    episode: 68,
    en: 'Adviser to Daenerys',
    it: 'Consigliere di Daenerys',
  },
  {
    id: 'brienne-of-tarth',
    field: 'role',
    episode: 69,
    en: 'Sworn sword of Sansa Stark, knighted by Jaime Lannister',
    it: 'Spada giurata di Sansa Stark, nominata cavaliere da Jaime Lannister',
  },
  {
    id: 'jaime-lannister',
    field: 'role',
    episode: 69,
    en: 'Spared at Winterfell by Daenerys, on Brienne’s word',
    it: 'Risparmiato da Daenerys a Grande Inverno, sulla parola di Brienne',
  },
  {
    id: 'theon-greyjoy',
    field: 'role',
    episode: 69,
    en: 'Come back to Winterfell to fight for the Starks',
    it: 'Tornato a Grande Inverno a combattere per gli Stark',
  },
  {
    id: 'arya-stark',
    field: 'role',
    episode: 70,
    en: 'Home at Winterfell, where she killed the Night King',
    it: 'Tornata a Grande Inverno, dove ha ucciso il Re della Notte',
  },
  {
    id: 'melisandre',
    field: 'role',
    episode: 70,
    en: 'Red priestess, come back to Winterfell for the battle',
    it: 'Sacerdotessa rossa, tornata a Grande Inverno per la battaglia',
  },
  {
    id: 'arya-stark',
    field: 'role',
    episode: 71,
    en: 'Gone south with Sandor Clegane to kill Cersei',
    it: 'Partita verso sud con Sandor Clegane per uccidere Cersei',
  },
  {
    id: 'asha-greyjoy',
    field: 'role',
    episode: 71,
    en: 'Ironborn captain who has retaken the Iron Islands',
    it: 'Capitana degli uomini di ferro, ha riconquistato le Isole di Ferro',
  },
  {
    id: 'bronn',
    field: 'role',
    episode: 71,
    en: 'Knight promised Highgarden by Tyrion',
    it: 'Cavaliere a cui Tyrion ha promesso Alto Giardino',
  },
  {
    id: 'daenerys-targaryen',
    field: 'role',
    episode: 71,
    en: 'Queen back on Dragonstone',
    it: 'Regina tornata a Roccia del Drago',
  },
  {
    id: 'gendry',
    field: 'role',
    episode: 71,
    en: 'Lord of Storm’s End, made a Baratheon by Daenerys',
    it: 'Lord di Capo Tempesta, legittimato come Baratheon da Daenerys',
  },
  {
    id: 'jaime-lannister',
    field: 'role',
    episode: 71,
    en: 'Gone from Winterfell to return to Cersei',
    it: 'Ripartito da Grande Inverno per tornare da Cersei',
  },
  {
    id: 'sandor-clegane',
    field: 'role',
    episode: 71,
    en: 'Gone south to settle things with his brother Gregor',
    it: 'Partito verso sud per fare i conti con il fratello Gregor',
  },
  {
    id: 'tormund',
    field: 'role',
    episode: 71,
    en: 'Wildling chief, taking the free folk home beyond the Wall',
    it: 'Capo dei bruti, diretto con il popolo libero verso casa, oltre la Barriera',
  },
  {
    id: 'arya-stark',
    field: 'role',
    episode: 72,
    en: 'Survivor of the burning of King’s Landing',
    it: 'Sopravvissuta all’incendio di Approdo del Re',
  },
  {
    id: 'daenerys-targaryen',
    field: 'role',
    episode: 72,
    en: 'Queen who burned King’s Landing',
    it: 'Regina che ha dato alle fiamme Approdo del Re',
  },
  {
    id: 'arya-stark',
    field: 'role',
    episode: 73,
    en: 'Sailing west of Westeros',
    it: 'In viaggio per mare a ovest di Westeros',
  },
  {
    id: 'bran-stark',
    field: 'role',
    episode: 73,
    en: 'Bran the Broken, King of the Andals and the First Men',
    it: 'Bran lo Spezzato, re degli Andali e dei Primi Uomini',
  },
  {
    id: 'brienne-of-tarth',
    field: 'role',
    episode: 73,
    en: 'Lady Commander of King Bran’s Kingsguard',
    it: 'Lady Comandante della Guardia reale di re Bran',
  },
  {
    id: 'bronn',
    field: 'role',
    episode: 73,
    en: 'Lord of Highgarden and master of coin',
    it: 'Lord di Alto Giardino e maestro del conio',
  },
  {
    id: 'davos-seaworth',
    field: 'role',
    episode: 73,
    en: 'Knight on King Bran’s small council',
    it: 'Cavaliere nel Concilio ristretto di re Bran',
  },
  {
    id: 'drogon',
    field: 'role',
    episode: 73,
    en: 'Daenerys’s dragon, flown away with her body',
    it: 'Drago di Daenerys, volato via con il corpo di lei',
  },
  {
    id: 'edmure-tully',
    field: 'role',
    episode: 73,
    en: 'Son of Lord Hoster Tully, among the lords in the Dragonpit',
    it: 'Figlio di lord Hoster Tully, tra i lord riuniti nella Fossa del Drago',
  },
  {
    id: 'grey-worm',
    field: 'role',
    episode: 73,
    en: 'Commander of the Unsullied, sailed for Naath',
    it: 'Comandante degli Immacolati, salpato per Naath',
  },
  {
    id: 'jon-snow',
    field: 'role',
    episode: 73,
    en: 'Brother of the Night’s Watch again, gone beyond the Wall with the free folk',
    it: 'Di nuovo confratello dei Guardiani della notte, andato oltre la Barriera con il popolo libero',
  },
  {
    id: 'podrick-payne',
    field: 'role',
    episode: 73,
    en: 'Knight in King Bran’s service',
    it: 'Cavaliere al servizio di re Bran',
  },
  {
    id: 'samwell-tarly',
    field: 'role',
    episode: 73,
    en: 'Grand Maester on King Bran’s small council',
    it: 'Gran Maestro nel Concilio ristretto di re Bran',
  },
  {
    id: 'sansa-stark',
    field: 'role',
    episode: 73,
    en: 'Queen in the North',
    it: 'Regina del Nord',
  },
  {
    id: 'tormund',
    field: 'role',
    episode: 73,
    en: 'Wildling chief, gone beyond the Wall with Jon Snow',
    it: 'Capo dei bruti, andato oltre la Barriera con Jon Snow',
  },
  {
    id: 'tyrion-lannister',
    field: 'affiliation',
    episode: 73,
    en: 'King Bran’s service, born into House Lannister',
    it: 'Al servizio di re Bran, nato in Casa Lannister',
  },
  {
    id: 'tyrion-lannister',
    field: 'role',
    episode: 73,
    en: 'Hand of the King to Bran',
    it: 'Primo Cavaliere di re Bran',
  },
  {
    id: 'ellaria-sand',
    field: 'role',
    episode: 72,
    en: 'Taken prisoner by Queen Cersei',
    it: 'Fatta prigioniera dalla regina Cersei',
  },
  {
    id: 'gilly',
    field: 'role',
    episode: 73,
    en: 'Craster’s daughter, Samwell Tarly’s partner',
    it: 'Figlia di Craster, compagna di Samwell Tarly',
  },
  {
    id: 'wolkan',
    field: 'role',
    episode: 73,
    en: 'Maester of Winterfell, serving Queen Sansa',
    it: 'Maestro di Grande Inverno, al servizio della regina Sansa',
  },
]

/** The status steps, at the episode that tells each. */
const STATUS_STEPS: { episode: number; id: string; value: CharacterStatus }[] =
  [
    { id: 'asha-greyjoy', episode: 68, value: 'alive' },
    { id: 'ned-umber', episode: 68, value: 'deceased' },
    { id: 'lyanna-mormont', episode: 70, value: 'deceased' },
    { id: 'night-king', episode: 70, value: 'deceased' },
    { id: 'edmure-tully', episode: 73, value: 'alive' },
  ]

/** The drawings that change with a death, at the death's episode. */
const STAGES: { episode: number; id: keyof typeof DRAWINGS }[] = [
  { id: 'ned-umber', episode: 68 },
  { id: 'lyanna-mormont', episode: 70 },
  { id: 'night-king', episode: 70 },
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

// Each death adds one stage and no other: the drawing before it is the
// record's first, and the stage is its only redrawing.
describe.each(STAGES)('the death drawing of $id', ({ episode, id }) => {
  it('follows the first drawing, as its only stage', () => {
    expect(
      strokesAt(id, { mode: 'episode', episode: episode - 1 }),
    ).toStrictEqual(JSON.stringify(DRAWINGS[id]))
    expect(REDRAWINGS[id]).toHaveLength(1)
    expect(REDRAWINGS[id]?.[0]?.episode).toBe(episode)
  })
})

/**
 * Each record's last step of a field in the tables, which nothing later
 * replaces: the card a show reader still sees at the finale, which must
 * hold there.
 */
const LAST = STEPS.filter((step, index) =>
  STEPS.slice(index + 1).every(
    ({ field, id }) => id !== step.id || field !== step.field,
  ),
)

describe('a show reader at the finale', () => {
  it.each(LAST)('still sees $id’s $field “$en”', ({ en, field, id }) => {
    expect(latest(id, field, { mode: 'episode', episode: FINALE })?.en).toBe(en)
  })
})

describe('a book reader at chapter 344', () => {
  it.each(STEPS)('never gets $id’s $field “$en”', ({ en, field, id }) => {
    expect(latest(id, field, BOOKS_END)?.en).not.toBe(en)
  })

  // Edmure and Asha are captive in the books, so neither book reader sees
  // the show's freedom; the dead are alive there or never filed.
  it.each(STATUS_STEPS)('never gets $id $value', ({ id, value }) => {
    expect(statusAt(id, BOOKS_END)).not.toBe(value)
  })

  it.each(STAGES)('never gets $id’s season-8 drawing', ({ episode, id }) => {
    expect(strokesAt(id, BOOKS_END)).not.toBe(
      strokesAt(id, { mode: 'episode', episode }),
    )
  })
})

/**
 * Season-8 entries these records filed before this sweep, by hand: the
 * deaths of Theon, Melisandre, Varys, Sandor, Jaime and Daenerys, each with
 * its drawing, and Bronn's drawing as Lord of Highgarden. Every other entry
 * of theirs dated in episodes 68 to 73 is one of the tables above.
 */
const EARLIER = [
  'theon-greyjoy status 70',
  'theon-greyjoy redrawing 70',
  'melisandre status 70',
  'melisandre redrawing 70',
  'varys status 72',
  'varys redrawing 72',
  'sandor-clegane status 72',
  'sandor-clegane redrawing 72',
  'jaime-lannister status 72',
  'jaime-lannister redrawing 72',
  'daenerys-targaryen status 73',
  'daenerys-targaryen redrawing 73',
  'bronn redrawing 73',
]

/**
 * Season-8 affiliation entries the stage's factions child (#2659) filed after
 * this sweep, each pinned on both sides in `thronesSeason8Factions.test.ts`.
 */
const FACTIONS = [
  'gendry affiliation 71',
  'brienne-of-tarth affiliation 73',
  'bronn affiliation 73',
  'jon-snow affiliation 73',
  'podrick-payne affiliation 73',
  'samwell-tarly affiliation 73',
]

/** The fields the reverse check reads. */
const FIELDS = ['role', 'affiliation', 'status', 'redrawing'] as const

/** A record's entries dated in season 8, as `id field episode`. */
function seasonEightEntries(id: string): string[] {
  const owner = character(id)
  return FIELDS.flatMap((field) =>
    archive
      .datedOf(owner, field)
      .filter((entry) => entry.episode > 67 && entry.episode <= FINALE)
      .map((entry) => `${id} ${field} ${String(entry.episode)}`),
  )
}

describe('the season-8 entries of the stepped records', () => {
  it('are exactly the tables, and the entries filed before and after them', () => {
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
      ...FACTIONS,
    ]

    expect(ids).toHaveLength(29)
    expect(
      ids.flatMap((id) => seasonEightEntries(id)).toSorted(byString()),
    ).toStrictEqual(expected.toSorted(byString()))
  })
})
