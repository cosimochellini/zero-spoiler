import { describe, expect, it } from 'vitest'

import { DRAWINGS, REDRAWINGS } from '~/data/series/game-of-thrones/art'
import { season6 } from '~/data/series/game-of-thrones/records/season-6'
import type { CharacterDossier, Entity } from '~/data/types'
import { LOCALES } from '~/i18n/locales'
import { sidesOf, slotOpen } from '~/test/gates'
import { loadedSeries } from '~/test/series'
import { otherAtTheEnd, reader } from '~/test/thrones'

import { characterPage } from './pages.server'
import { drawingOf } from './project.server'
import { type Reader, readerFor } from './reader.server'

const { archive } = loadedSeries('game-of-thrones')

/** A text in both locales. */
interface Text {
  en: string
  it: string
}

/**
 * Each record of the sixth stage's cast on Tyrion's road (#1957), as filed:
 * its gate, its opening role and its opening affiliation. All are the books'
 * alone; the episode only orders them.
 */
const RECORDS: {
  affiliation: Text
  chapter: number
  episode: number
  id: string
  role: Text
}[] = [
  {
    id: 'griff',
    episode: 52,
    chapter: 280,
    role: {
      en: 'Sellsword leading a party to Daenerys Targaryen',
      it: 'Mercenario a capo di un gruppo in viaggio verso Daenerys Targaryen',
    },
    affiliation: { en: 'Griff’s party', it: 'Gruppo di Griff' },
  },
  {
    id: 'haldon',
    episode: 52,
    chapter: 280,
    role: {
      en: 'Halfmaester of Griff’s party',
      it: 'Mezzo maestro del gruppo di Griff',
    },
    affiliation: { en: 'Griff’s party', it: 'Gruppo di Griff' },
  },
  {
    id: 'duck',
    episode: 52,
    chapter: 280,
    role: {
      en: 'Knight of Griff’s party',
      it: 'Cavaliere del gruppo di Griff',
    },
    affiliation: { en: 'Griff’s party', it: 'Gruppo di Griff' },
  },
  {
    id: 'lemore',
    episode: 54,
    chapter: 294,
    role: { en: 'Septa of Griff’s party', it: 'Septa del gruppo di Griff' },
    affiliation: { en: 'Griff’s party', it: 'Gruppo di Griff' },
  },
  {
    id: 'young-griff',
    episode: 54,
    chapter: 296,
    role: {
      en: 'Presented as Prince Aegon Targaryen, Rhaegar’s son',
      it: 'Presentato come il principe Aegon Targaryen, figlio di Rhaegar',
    },
    affiliation: {
      en: 'House Targaryen, by his own account',
      it: 'Casa Targaryen, a suo dire',
    },
  },
  {
    id: 'widow-of-the-waterfront',
    episode: 55,
    chapter: 299,
    role: {
      en: 'Businesswoman of Volantis, once a slave',
      it: 'Donna d’affari di Volantis, un tempo schiava',
    },
    affiliation: { en: 'Volantis', it: 'Volantis' },
  },
  {
    id: 'moqorro',
    episode: 55,
    chapter: 305,
    role: {
      en: 'Red priest sent to Daenerys Targaryen',
      it: 'Sacerdote rosso mandato in aiuto di Daenerys Targaryen',
    },
    affiliation: {
      en: 'Red temple of Volantis',
      it: 'Tempio rosso di Volantis',
    },
  },
  {
    id: 'yezzan-zo-qaggaz',
    episode: 57,
    chapter: 319,
    role: { en: 'Wise Master of Yunkai', it: 'Saggio Padrone di Yunkai' },
    affiliation: { en: 'Wise Masters', it: 'Saggi Padroni' },
  },
  {
    id: 'ben-plumm',
    episode: 58,
    chapter: 329,
    role: {
      en: 'Commander of the Second Sons, in Yunkai’s pay',
      it: 'Comandante dei Secondi Figli, al soldo di Yunkai',
    },
    affiliation: { en: 'Second Sons', it: 'Secondi Figli' },
  },
  {
    id: 'harry-strickland',
    episode: 59,
    chapter: 333,
    role: {
      en: 'Captain-general of the Golden Company',
      it: 'Capitano generale della Compagnia Dorata',
    },
    affiliation: { en: 'Golden Company', it: 'Compagnia Dorata' },
  },
]

/** A dated text, pinned in both units; the chapter alone opens it. */
/** `factions`: the houses an affiliation step is tagged with (#2031). */
type Step = Text & {
  chapter: number
  episode: number
  factions?: string[]
  id: string
}

/** Every later role, the two earlier records' included. */
const ROLE_STEPS: Step[] = [
  {
    id: 'griff',
    en: 'Jon Connington, exiled lord and former Hand of the King',
    it: 'Jon Connington, lord in esilio ed ex Primo Cavaliere del re',
    episode: 53,
    chapter: 290,
  },
  {
    id: 'griff',
    en: 'Jon Connington, exiled lord, back with the Golden Company',
    it: 'Jon Connington, lord in esilio, di nuovo con la Compagnia Dorata',
    episode: 54,
    chapter: 296,
  },
  {
    id: 'griff',
    en: 'Jon Connington, master of Griffin’s Roost again',
    it: 'Jon Connington, tornato padrone del Posatoio del Grifone',
    episode: 59,
    chapter: 333,
  },
  {
    id: 'haldon',
    en: 'Acting maester of Griffin’s Roost',
    it: 'Fa le veci del maestro al Posatoio del Grifone',
    episode: 59,
    chapter: 333,
  },
  {
    id: 'duck',
    en: 'First knight of Prince Aegon’s Kingsguard',
    it: 'Primo cavaliere della Guardia reale del principe Aegon',
    episode: 59,
    chapter: 333,
  },
  {
    id: 'lemore',
    en: 'Septa come to the stormlands with the Golden Company',
    it: 'Septa giunta nelle terre della tempesta con la Compagnia Dorata',
    episode: 59,
    chapter: 333,
  },
  {
    id: 'young-griff',
    en: 'Presented as Prince Aegon Targaryen, landed in the stormlands',
    it: 'Presentato come il principe Aegon Targaryen, sbarcato nelle terre della tempesta',
    episode: 59,
    chapter: 333,
  },
  {
    id: 'moqorro',
    en: 'Red priest, swept overboard in a storm',
    it: 'Sacerdote rosso, caduto in mare durante una tempesta',
    episode: 56,
    chapter: 312,
  },
  {
    id: 'moqorro',
    en: 'Red priest aboard the Iron Fleet',
    it: 'Sacerdote rosso a bordo della Flotta di Ferro',
    episode: 57,
    chapter: 328,
  },
  {
    id: 'yezzan-zo-qaggaz',
    en: 'Wise Master of Yunkai, ill with the bloody flux',
    it: 'Saggio Padrone di Yunkai, malato di dissenteria',
    episode: 58,
    chapter: 329,
  },
  {
    id: 'yezzan-zo-qaggaz',
    en: 'Wise Master of Yunkai',
    it: 'Saggio Padrone di Yunkai',
    episode: 59,
    chapter: 332,
  },
  {
    id: 'tyrion-lannister',
    en: 'Runaway slave, taken in by the Second Sons',
    it: 'Schiavo in fuga, accolto dai Secondi Figli',
    episode: 58,
    chapter: 329,
  },
  {
    id: 'tyrion-lannister',
    en: 'Enlisted in the Second Sons, sellswords in Yunkai’s pay',
    it: 'Arruolato nei Secondi Figli, mercenari al soldo di Yunkai',
    episode: 60,
    chapter: 338,
  },
  {
    id: 'jorah-mormont',
    en: 'Runaway slave, taken in by the Second Sons with Tyrion Lannister',
    it: 'Schiavo in fuga, accolto dai Secondi Figli con Tyrion Lannister',
    episode: 58,
    chapter: 329,
  },
  {
    id: 'jorah-mormont',
    en: 'Knight enlisted in the Second Sons, sellswords in Yunkai’s pay',
    it: 'Cavaliere arruolato nei Secondi Figli, mercenari al soldo di Yunkai',
    episode: 60,
    chapter: 338,
  },
]

/** Every later affiliation. */
const AFFILIATION_STEPS: Step[] = [
  {
    id: 'griff',
    en: 'House Connington, in exile',
    it: 'Casa Connington, in esilio',
    episode: 53,
    chapter: 290,
  },
  {
    id: 'griff',
    en: 'House Connington',
    it: 'Casa Connington',
    episode: 59,
    chapter: 333,
  },
  {
    id: 'duck',
    en: 'Prince Aegon’s Kingsguard',
    it: 'Guardia reale del principe Aegon',
    episode: 59,
    chapter: 333,
  },
  {
    id: 'tyrion-lannister',
    // Reworded to keep his birth house (#2031).
    en: 'Second Sons, born into House Lannister',
    it: 'Secondi Figli, nato in Casa Lannister',
    episode: 60,
    chapter: 338,
    factions: ['house-lannister'],
  },
  {
    id: 'jorah-mormont',
    en: 'Second Sons',
    it: 'Secondi Figli',
    episode: 60,
    chapter: 338,
  },
]

/** Every later status, with the value before it. */
const STATUS_STEPS: {
  before: string
  chapter: number
  episode: number
  id: string
  value: string
}[] = [
  {
    id: 'moqorro',
    before: 'alive',
    value: 'missing',
    episode: 56,
    chapter: 312,
  },
  {
    id: 'moqorro',
    before: 'missing',
    value: 'alive',
    episode: 57,
    chapter: 328,
  },
  {
    id: 'yezzan-zo-qaggaz',
    before: 'alive',
    value: 'deceased',
    episode: 59,
    chapter: 332,
  },
  {
    id: 'tyrion-lannister',
    before: 'captured',
    value: 'alive',
    episode: 58,
    chapter: 329,
  },
  {
    id: 'jorah-mormont',
    before: 'captured',
    value: 'alive',
    episode: 58,
    chapter: 329,
  },
]

/** The sixth stage's last episode and chapter (#1937). */
const EDGE = { episode: 60, chapter: 344 }

/** Each record in each locale. */
const RECORD_ROWS = RECORDS.flatMap((row) =>
  LOCALES.map((locale) => ({ ...row, locale })),
)

const byText = (a: string, b: string): number => a.localeCompare(b)

function character(id: string): Entity {
  const record = archive.getCharacter(id)
  if (record === undefined) {
    throw new Error(`Missing ${id} fixture`)
  }
  return record
}

/** This character's dossier, from the season that first filed it. */
function dossier(id: string): CharacterDossier {
  const filed = archive.sagas
    .map((saga) => saga.dossiers[id])
    .find((held) => held !== undefined)
  if (filed === undefined) {
    throw new Error(`Missing ${id} dossier`)
  }
  return filed
}

/** The last entry of this field a book reader holds at this chapter. */
function heldAt(
  id: string,
  field: 'affiliation' | 'role' | 'status',
  chapter: number,
): unknown {
  return archive.latestOf(reader('chapter', chapter), character(id), field)
}

/** This record's whole page for this reader. */
function pageOf(id: string, view: Reader): string {
  return JSON.stringify(characterPage(id, view) ?? null)
}

/** Whether this record's page for this reader names this whole string. */
function shows(id: string, view: Reader, text: string): boolean {
  // A page names a role as a whole string of its own.
  return pageOf(id, view).includes(JSON.stringify(text))
}

describe('the sixth season’s cast on Tyrion’s road', () => {
  it('files these records', () => {
    // Each cast group's test lists its own records; the season holds them
    // all.
    expect(season6.entries.map(({ id }) => id).toSorted(byText)).toStrictEqual(
      expect.arrayContaining(RECORDS.map(({ id }) => id).toSorted(byText)),
    )
  })

  // The episode never opens a book-only record, so only this pins it.
  it.each(RECORDS)(
    'files $id at episode $episode and chapter $chapter, the books’ alone',
    ({ id, episode, chapter }) => {
      expect(season6.entries.find((filed) => filed.id === id)).toMatchObject({
        revealedAtEpisode: episode,
        revealedAtChapter: chapter,
        source: 'chapter',
      })
    },
  )

  it.each(RECORD_ROWS)(
    'opens $id at chapter $chapter, not one before, in $locale',
    ({ id, chapter, locale }) => {
      expect(slotOpen(id, reader('chapter', chapter - 1, locale))).toBe(false)
      expect(slotOpen(id, reader('chapter', chapter, locale))).toBe(true)
      expect(slotOpen(id, reader('chapter', EDGE.chapter, locale))).toBe(true)
    },
  )

  it.each(RECORD_ROWS)(
    'draws $id at its gate in $locale, and not one before',
    ({ id, chapter, locale }) => {
      const strokes = JSON.stringify(
        drawingOf(character(id), reader('chapter', chapter, locale)).strokes,
      )

      expect(pageOf(id, reader('chapter', chapter - 1, locale))).not.toContain(
        strokes,
      )
      expect(pageOf(id, reader('chapter', chapter, locale))).toContain(strokes)
    },
  )

  it.each(RECORDS)('never opens $id to a reader of the show', ({ id }) => {
    expect(slotOpen(id, reader('episode', EDGE.episode))).toBe(false)
    expect(slotOpen(id, otherAtTheEnd('chapter'))).toBe(false)
  })

  it.each(RECORD_ROWS)(
    '$id opens alive with its role and affiliation in $locale',
    ({ id, role, affiliation, chapter, locale }) => {
      const view = reader('chapter', chapter, locale)

      expect(shows(id, view, role[locale])).toBe(true)
      expect(
        archive.latestOf(view, character(id), 'affiliation'),
      ).toStrictEqual(affiliation)
      expect(archive.latestOf(view, character(id), 'status')).toBe('alive')
    },
  )
})

describe.each([
  ...ROLE_STEPS.map((step) => ({ ...step, field: 'role' as const })),
  ...AFFILIATION_STEPS.map((step) => ({
    ...step,
    field: 'affiliation' as const,
  })),
])(
  '$id: $field “$en” at chapter $chapter',
  ({ id, en, it: italian, field, chapter, episode, factions }) => {
    it('at its pin, not one before', () => {
      expect(heldAt(id, field, chapter - 1)).not.toMatchObject({ en })
      expect(heldAt(id, field, chapter)).toStrictEqual({ en, it: italian })
    })

    it.each(LOCALES)('on the page from its pin, in %s', (locale) => {
      const text = locale === 'en' ? en : italian

      expect(shows(id, reader('chapter', chapter, locale), text)).toBe(true)
    })

    it('filed at its ordering episode, for the books alone', () => {
      expect(dossier(id)[field]).toContainEqual({
        episode,
        chapter,
        source: 'chapter',
        ...(factions !== undefined && { factions }),
        value: { en, it: italian },
      })
    })

    it.each(LOCALES)('never to a reader of the show, in %s', (locale) => {
      const text = locale === 'en' ? en : italian

      expect(shows(id, reader('episode', EDGE.episode, locale), text)).toBe(
        false,
      )
      expect(shows(id, otherAtTheEnd('chapter', locale), text)).toBe(false)
    })
  },
)

describe.each(STATUS_STEPS)(
  '$id: status “$value” at chapter $chapter',
  ({ id, before, value, episode, chapter }) => {
    it('at its pin, not one before', () => {
      expect(heldAt(id, 'status', chapter - 1)).toBe(before)
      expect(heldAt(id, 'status', chapter)).toBe(value)
    })

    it('filed at its ordering episode, for the books alone', () => {
      expect(dossier(id).status).toContainEqual({
        episode,
        chapter,
        source: 'chapter',
        value,
      })
    })
  },
)

describe('the names the party travels under', () => {
  /** Tyrion V of A Dance with Dragons, the first chapter to say them. */
  const TOLD = 290
  const HIDDEN = ['Connington', 'Aegon', 'Rhaegar']
  const PARTY = ['griff', 'haldon', 'duck', 'lemore', 'young-griff']

  it.each(PARTY.flatMap((id) => LOCALES.map((locale) => ({ id, locale }))))(
    'keeps them off $id’s page until they are told, in $locale',
    ({ id, locale }) => {
      for (let chapter = 272; chapter < TOLD; chapter += 1) {
        const page = pageOf(id, reader('chapter', chapter, locale))

        for (const name of HIDDEN) {
          expect(page).not.toContain(name)
        }
      }
    },
  )

  it('says who Griff is once it is told', () => {
    expect(pageOf('griff', reader('chapter', TOLD))).toContain('Connington')
  })

  // Each has a drawing of its own (#1958); its key, the record's id and its
  // name stay the ones the reader first meets.
  it.each([
    { id: 'griff', en: 'Griff', italian: 'Griff' },
    { id: 'young-griff', en: 'Young Griff', italian: 'Griff il Giovane' },
  ])('keeps $id under the name the reader meets', ({ id, en, italian }) => {
    expect(character(id).name).toStrictEqual({ en, it: italian })
    expect(character(id).visual.art).toBe(id)
  })
})

describe('the season’s leads', () => {
  it('lists the road’s leads in the season-6 row', () => {
    expect(archive.leads['season-6']).toStrictEqual(
      expect.arrayContaining(['griff', 'young-griff']),
    )
  })
})

/** Whether the drawings are keyed by this record id. */
function isArtId(id: string): id is keyof typeof DRAWINGS {
  return Object.hasOwn(DRAWINGS, id)
}

/** A record id the drawings are keyed by, or the table is wrong. */
function artId(id: string): keyof typeof DRAWINGS {
  if (!isArtId(id)) {
    throw new Error(`${id} has no drawing`)
  }
  return id
}

/**
 * The new records with a stage, by the stages this test pins (`STAGES`
 * below): who Griff is, and Yezzan's death.
 */
const STAGED = new Set<string>(['griff', 'moqorro', 'yezzan-zo-qaggaz'])

describe('the new records’ drawings', () => {
  it.each(RECORDS)('draws $id with its own drawing', ({ id }) => {
    // A drawing no other record shares: not the placeholder bust (#1958).
    const own = DRAWINGS[artId(id)]
    const sharers = Object.entries(DRAWINGS)
      .filter(([sharer, strokes]) => sharer !== id && strokes === own)
      .map(([sharer]) => sharer)

    expect(sharers).toStrictEqual([])
  })

  // No other step of the group changes how any of them looks: roles,
  // affiliations, Moqorro lost at sea and found, and the landing in the
  // stormlands leave the drawing as it is (#1958).
  it.each(RECORDS.filter(({ id }) => !STAGED.has(id)))(
    'keeps $id’s first drawing to the books’ last chapter',
    ({ id }) => {
      expect(REDRAWINGS[id]).toBeUndefined()
      expect(
        drawingOf(character(id), reader('chapter', EDGE.chapter)).strokes,
      ).toStrictEqual(DRAWINGS[artId(id)])
    },
  )
})

/**
 * Every stage the group's drawing child adds (#1958), pinned by hand, with
 * its index among the record's stages. All are the books' alone, so the
 * engine reads them by chapter, and the episode only orders them. Tyrion
 * works out who Griff is in Tyrion V of A Dance with Dragons (chapter 290),
 * ordered by episode 53 as his role step is; Yezzan's death is told in The
 * Spurned Suitor (chapter 332), ordered by episode 59 as his status is;
 * Moqorro's robe is made new from the Greyjoy sails in Victarion I (chapter
 * 335), ordered by episode 59.
 */
const STAGES: {
  chapter: number
  episode: number
  id: keyof typeof DRAWINGS
  index: number
  source: 'chapter'
}[] = [
  { id: 'griff', episode: 53, chapter: 290, source: 'chapter', index: 0 },
  { id: 'moqorro', episode: 59, chapter: 335, source: 'chapter', index: 0 },
  {
    id: 'yezzan-zo-qaggaz',
    episode: 59,
    chapter: 332,
    source: 'chapter',
    index: 0,
  },
]

describe('the stages this test pins', () => {
  it.each(STAGES)('gives $id the one stage this test pins', ({ id }) => {
    expect(REDRAWINGS[id]).toHaveLength(1)
  })
})

describe.each(
  STAGES.flatMap((stage) =>
    sidesOf(stage, archive.series).map((side) => ({ ...stage, ...side })),
  ),
)(
  '$id is redrawn by $unit at $episode/$chapter',
  ({ id, episode, chapter, source, index, before, reached }) => {
    it.each(LOCALES)('at its pin, not one before, in %s', (locale) => {
      const owner = character(id)
      const stage = REDRAWINGS[id]?.[index]

      expect(stage?.episode).toBe(episode)
      expect(stage?.chapter).toBe(chapter)
      // The row's medium is the one the engine reads for this stage.
      expect(owner.source ?? stage?.source).toBe(source)
      expect(
        drawingOf(owner, readerFor(archive, before, locale)).strokes,
      ).toStrictEqual(DRAWINGS[id])
      expect(
        drawingOf(owner, readerFor(archive, reached, locale)).strokes,
      ).toStrictEqual(stage?.value)
    })
  },
)
