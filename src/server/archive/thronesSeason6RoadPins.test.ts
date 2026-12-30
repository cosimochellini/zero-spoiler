import { describe, expect, it } from 'vitest'

import type { LocalizedText } from '~/data/types'
import { LOCALES } from '~/i18n/locales'
import type { VisitView } from '~/lib/view/places'
import { recordIn, type Unit } from '~/test/gates'
import { loadedSeries } from '~/test/series'
import { reader } from '~/test/thrones'

import { placePage } from './placePage.server'

const { archive } = loadedSeries('game-of-thrones')

/** What a card says from this chapter on, until the next row of its record. */
interface CardRow {
  affiliation: string
  chapter: number
  role: string
  status: string
}

const LANNISTER = 'House Lannister'
const MORMONT = 'House Mormont, in exile'

/**
 * The whole cards a reader of the books has of the two travellers, from the
 * end of A Storm of Swords to the end of A Dance with Dragons (#1989, the
 * inventory's section 7): a row wherever a field changes, by hand from A Wiki
 * of Ice and Fire's chapter pages, never read from the archive. Site chapter
 * = 272 + the book's chapter.
 */
const CARDS: { id: string; rows: CardRow[] }[] = [
  {
    id: 'tyrion-lannister',
    rows: [
      // Tyrion XI of A Storm of Swords: Jaime frees him.
      {
        chapter: 221,
        role: 'Fugitive',
        status: 'alive',
        affiliation: LANNISTER,
      },
      // Tyrion II: Illyrio sends him on to the queen.
      {
        chapter: 277,
        role: 'Fugitive, on his way east to Daenerys Targaryen',
        status: 'alive',
        affiliation: LANNISTER,
      },
      // Tyrion VI: a man the chapter does not name takes him.
      {
        chapter: 294,
        role: 'A stranger’s captive, seized in Selhorys',
        status: 'captured',
        affiliation: LANNISTER,
      },
      // Tyrion VII: he tells his captor he knows who he is.
      {
        chapter: 299,
        role: 'Jorah Mormont’s captive',
        status: 'captured',
        affiliation: LANNISTER,
      },
      // Tyrion X: the auction.
      {
        chapter: 319,
        role: 'Slave, bought by the same master as Jorah Mormont',
        status: 'captured',
        affiliation: LANNISTER,
      },
      // Tyrion XI: the Second Sons' tents.
      {
        chapter: 329,
        role: 'Runaway slave, taken in by the Second Sons',
        status: 'alive',
        affiliation: LANNISTER,
      },
      // Tyrion XII: the company's register.
      {
        chapter: 338,
        role: 'Enlisted in the Second Sons, sellswords in Yunkai’s pay',
        status: 'alive',
        // Reworded to keep his birth house (#2031).
        affiliation: 'Second Sons, born into House Lannister',
      },
    ],
  },
  {
    id: 'jorah-mormont',
    rows: [
      // Daenerys VI of A Storm of Swords: she exiles him.
      {
        chapter: 215,
        role: 'Knight banished by Daenerys',
        status: 'alive',
        affiliation: MORMONT,
      },
      // Tyrion VII: the first chapter to name him as the captor.
      {
        chapter: 299,
        role: 'Knight banished by Daenerys, Tyrion Lannister’s captor',
        status: 'alive',
        affiliation: MORMONT,
      },
      // Tyrion X: sold after Tyrion.
      {
        chapter: 319,
        role: 'Slave, bought by the same master as Tyrion Lannister',
        status: 'captured',
        affiliation: MORMONT,
      },
      {
        chapter: 329,
        role: 'Runaway slave, taken in by the Second Sons with Tyrion Lannister',
        status: 'alive',
        affiliation: MORMONT,
      },
      {
        chapter: 338,
        role: 'Knight enlisted in the Second Sons, sellswords in Yunkai’s pay',
        status: 'alive',
        affiliation: 'Second Sons',
      },
    ],
  },
]

/** The role #1989 writes, the books' alone; the episode only orders it. */
const SEIZED = {
  episode: 54,
  chapter: 294,
  en: 'A stranger’s captive, seized in Selhorys',
  it: 'Prigioniero di uno sconosciuto, catturato a Selhorys',
}

/**
 * Every visit to Volantis: the show's, in "High Sparrow", and the books', in
 * The Merchant's Man and Tyrion VII. The other number only orders each.
 */
const VOLANTIS: {
  chapter: number
  en: string
  episode: number
  it: string
  source: Unit
}[] = [
  {
    episode: 42,
    chapter: 278,
    source: 'chapter',
    en: 'Quentyn Martell looks here for a ship to Meereen, posing as a wine merchant’s servant.',
    it: 'Quentyn Martell cerca qui una nave per Meereen, fingendosi il servo di un mercante di vino.',
  },
  {
    episode: 43,
    chapter: 294,
    source: 'episode',
    en: 'Tyrion Lannister and Varys stop here on the road to Meereen and walk the markets of the Long Bridge. In a brothel, Jorah Mormont seizes Tyrion.',
    it: 'Tyrion Lannister e Varys si fermano qui sulla strada per Meereen e attraversano i mercati del Ponte Lungo. In un bordello, Jorah Mormont cattura Tyrion.',
  },
  {
    episode: 55,
    chapter: 299,
    source: 'chapter',
    en: 'Jorah Mormont brings Tyrion Lannister here as his captive and looks for passage to Meereen. The widow of the waterfront points them to a ship.',
    it: 'Jorah Mormont porta qui Tyrion Lannister, suo prigioniero, e cerca un passaggio per Meereen. La vedova del porto indica loro una nave.',
  },
]

const EN = 'en' as const

/** The English text of a role or an affiliation. */
function english(text: LocalizedText | string | undefined): string | undefined {
  return typeof text === 'object' ? text.en : text
}

/** The card a reader of the books has of this character at this chapter. */
function cardAt(id: string, chapter: number): CardRow {
  const view = reader('chapter', chapter)
  const record = recordIn(archive, id)

  return {
    chapter,
    role: english(archive.latestOf(view, record, 'role')) ?? '',
    status: archive.latestOf(view, record, 'status') ?? '',
    affiliation: english(archive.latestOf(view, record, 'affiliation')) ?? '',
  }
}

/** The visits Volantis's page sends, oldest first. */
function visitsAt(
  unit: Unit,
  count: number,
  locale: (typeof LOCALES)[number] = EN,
): VisitView[] {
  const page = placePage('volantis', reader(unit, count, locale))
  if (page === undefined || !('detail' in page)) {
    throw new Error('Volantis has no place page')
  }

  return page.detail.visits
}

/** Their notes alone. */
function notesAt(
  unit: Unit,
  count: number,
  locale: (typeof LOCALES)[number],
): string[] {
  return visitsAt(unit, count, locale).map(({ note }) => note)
}

describe.each(CARDS)('the books’ card of $id', ({ id, rows }) => {
  it.each(rows)('reads “$role” from chapter $chapter', (row) => {
    const next = rows.find(({ chapter }) => chapter > row.chapter)
    const end = next === undefined ? 344 : next.chapter - 1

    for (let chapter = row.chapter; chapter <= end; chapter += 1) {
      expect(cardAt(id, chapter)).toStrictEqual({ ...row, chapter })
    }
  })
})

describe('Tyrion’s capture in Selhorys', () => {
  it('is filed for the books alone, in both locales', () => {
    const { episode, chapter, en, it: italian } = SEIZED
    const filed = archive.sagas.map(
      (saga) => saga.dossiers['tyrion-lannister']?.role,
    )

    expect(filed.flat()).toContainEqual({
      episode,
      chapter,
      source: 'chapter',
      value: { en, it: italian },
    })
  })

  it('is never a show reader’s role', () => {
    const record = recordIn(archive, 'tyrion-lannister')

    for (let episode = 40; episode <= 73; episode += 1) {
      const role = archive.latestOf(reader('episode', episode), record, 'role')

      expect(english(role)).not.toBe(SEIZED.en)
    }
  })
})

describe('the visits to Volantis', () => {
  it.each(VOLANTIS)(
    'shows the one at $episode / $chapter at its pin in its own medium, not one before',
    ({ source, ...row }) => {
      const pin = row[source]

      for (const locale of LOCALES) {
        expect(notesAt(source, pin - 1, locale)).not.toContain(row[locale])
        expect(notesAt(source, pin, locale)).toContain(row[locale])
      }
    },
  )

  it.each(['episode', 'chapter'] as const)(
    'sends a reader by %s that medium’s visits alone, to the end',
    (unit) => {
      const told = VOLANTIS.filter(({ source }) => source === unit)

      // The pair too: the ordering number opens nothing, so only this holds it.
      expect(
        visitsAt(unit, unit === 'episode' ? 73 : 344).map((visit) => ({
          episode: visit.revealedAtEpisode,
          chapter: visit.revealedAtChapter,
          en: visit.note,
        })),
      ).toStrictEqual(
        told.map(({ episode, chapter, en }) => ({ episode, chapter, en })),
      )
    },
  )
})
