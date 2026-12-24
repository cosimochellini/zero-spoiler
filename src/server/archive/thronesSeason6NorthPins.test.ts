import { describe, expect, it } from 'vitest'

import type { LocalizedText } from '~/data/types'
import type { Bookmark } from '~/lib/progress/episode'
import { gateCases, recordIn, sidesOf, type Unit } from '~/test/gates'
import { loadedSeries } from '~/test/series'

import { placePage } from './placePage.server'
import { readerFor } from './reader.server'

const { archive } = loadedSeries('game-of-thrones')

/** A step's two texts. */
interface Text {
  en: string
  it: string
}

/** Where a row sits, and the one medium that tells it. */
interface Placed {
  chapter: number
  episode: number
  id: string
  source: Unit
}

/**
 * The earlier Winterfell and North records' waiting pins written in the sixth
 * stage (#1985, the inventory's section 3): each step at the episode or
 * chapter that tells it, by hand from the wikis, never read from the archive.
 * The other number only orders the step. `before` is the role the same reader
 * has one count earlier.
 */
const ROLES: (Placed & Text & { before: string })[] = [
  // The Prince of Winterfell: the books' own bride.
  {
    id: 'ramsay-snow',
    before: 'Ramsay Bolton, Roose Bolton’s legitimised son',
    en: 'Ramsay Bolton, husband of Jeyne Poole, passed off as Arya Stark',
    it: 'Ramsay Bolton, marito di Jeyne Poole, fatta passare per Arya Stark',
    episode: 60,
    chapter: 309,
    source: 'chapter',
  },
  // Theon I: Theon sees that she is with child.
  {
    id: 'walda-frey',
    before: 'Roose Bolton’s wife',
    en: 'Roose Bolton’s wife, expecting a child',
    it: 'Moglie di Roose Bolton, in attesa di un figlio',
    episode: 51,
    chapter: 323,
    source: 'chapter',
  },
  // "Home".
  {
    id: 'walda-frey',
    before: 'Roose Bolton’s wife',
    en: 'Roose Bolton’s wife, killed with her newborn son',
    it: 'Moglie di Roose Bolton, uccisa con il figlio appena nato',
    episode: 52,
    chapter: 344,
    source: 'episode',
  },
  // Reek I: both Walders serve Ramsay at the Dreadfort.
  {
    id: 'big-walder-frey',
    before: 'Ward at Winterfell',
    en: 'Squire to Ramsay Bolton',
    it: 'Scudiero di Ramsay Bolton',
    episode: 53,
    chapter: 284,
    source: 'chapter',
  },
  {
    id: 'little-walder-frey',
    before: 'Ward at Winterfell',
    en: 'Squire to Ramsay Bolton',
    it: 'Scudiero di Ramsay Bolton',
    episode: 53,
    chapter: 284,
    source: 'chapter',
  },
  // "Battle of the Bastards".
  {
    id: 'smalljon-umber',
    before: 'Son of Greatjon Umber',
    en: 'Lord of Last Hearth, fallen fighting for the Boltons',
    it: 'Lord dell’Ultimo Focolare, caduto combattendo per i Bolton',
    episode: 59,
    chapter: 344,
    source: 'episode',
  },
  {
    id: 'wolkan',
    before: 'Maester in House Bolton’s service',
    en: 'Maester in House Bolton’s service until its defeat',
    it: 'Maestro al servizio di Casa Bolton fino alla sua sconfitta',
    episode: 59,
    chapter: 344,
    source: 'episode',
  },
  // "The Winds of Winter".
  {
    id: 'robett-glover',
    before: 'Member of House Glover',
    en: 'Master of Deepwood Motte, sworn to Jon Snow, King in the North',
    it: 'Signore di Deepwood Motte, fedele a Jon Snow, Re del Nord',
    episode: 60,
    chapter: 344,
    source: 'episode',
  },
]

/**
 * The places the stage reaches again, each visit by a string of its English
 * and its Italian text. The Dreadfort's, filed at 30 / 284 in both media, is
 * confirmed in the last test.
 */
const VISITS: (Placed & Text)[] = [
  // Davos II.
  {
    id: 'white-harbor',
    en: 'the Freys have got there before him',
    it: 'i Frey sono arrivati prima di lui',
    episode: 53,
    chapter: 287,
    source: 'chapter',
  },
  // Reek II.
  {
    id: 'moat-cailin',
    en: 'The ironborn surrender',
    it: 'Gli uomini di ferro si arrendono',
    episode: 53,
    chapter: 292,
    source: 'chapter',
  },
  // Reek III.
  {
    id: 'barrowton',
    en: 'to Lady Barbrey Dustin',
    it: 'da lady Barbrey Dustin',
    episode: 55,
    chapter: 304,
    source: 'chapter',
  },
  // "The Broken Man".
  {
    id: 'bear-island',
    en: 'She promises sixty-two men',
    it: 'Lei promette sessantadue uomini',
    episode: 57,
    chapter: 344,
    source: 'episode',
  },
  // "Battle of the Bastards".
  {
    id: 'winterfell',
    en: 'The Stark banners return to Winterfell',
    it: 'Gli stendardi degli Stark tornano a Grande Inverno',
    episode: 59,
    chapter: 344,
    source: 'episode',
  },
]

/** The other medium's last count, past every number that orders a row. */
function otherCeiling(source: Unit): Bookmark {
  return source === 'episode' ?
      { mode: 'chapter', chapter: archive.series.chapterCeiling }
    : { mode: 'episode', episode: archive.series.episodeCeiling }
}

/** The role a reader at this bookmark sees on this record. */
function roleAt(id: string, bookmark: Bookmark): LocalizedText | undefined {
  const value = archive.latestOf(
    readerFor(archive, bookmark, 'en'),
    recordIn(archive, id),
    'role',
  )
  return typeof value === 'object' ? value : undefined
}

/** A field a reader at this bookmark sees on this record. */
function fieldAt(
  id: string,
  field: 'affiliation' | 'status',
  bookmark: Bookmark,
): unknown {
  return archive.latestOf(
    readerFor(archive, bookmark, 'en'),
    recordIn(archive, id),
    field,
  )
}

/**
 * Every pin this issue writes, as the archive holds it: a one-medium step's
 * other number opens nothing, so only these rows hold it in its order.
 */
const FILED: (Placed & { field: 'affiliation' | 'role' | 'status' })[] = [
  ...ROLES.map((row) => ({ ...row, field: 'role' as const })),
  {
    id: 'sansa-stark',
    field: 'status',
    // Ordered at Theon I (323), like her flight's story (#1974).
    episode: 51,
    chapter: 323,
    source: 'episode',
  },
  {
    id: 'wolkan',
    field: 'affiliation',
    episode: 59,
    chapter: 344,
    source: 'episode',
  },
]

/** A place's whole page for a reader at this bookmark. */
function placeAt(
  id: string,
  bookmark: Bookmark,
  locale: 'en' | 'it' = 'en',
): string {
  return JSON.stringify(
    placePage(id, readerFor(archive, bookmark, locale)) ?? null,
  )
}

describe.each(
  ROLES.flatMap((step) =>
    sidesOf(step, archive.series).map((side) => ({
      ...step,
      ...side,
      was: step.before,
    })),
  ),
)(
  '$id: role “$en” by $unit',
  ({ before, en, id, it: italian, reached, source, was }) => {
    it('at its pin, not one before', () => {
      expect(roleAt(id, before)?.en).toBe(was)
      expect(roleAt(id, reached)).toStrictEqual({ en, it: italian })
    })

    it('never in the other medium', () => {
      expect(roleAt(id, otherCeiling(source))?.en).not.toBe(en)
    })
  },
)

describe('the pins as filed', () => {
  it.each(FILED)(
    'files $id’s $field step at episode $episode and chapter $chapter',
    ({ chapter, episode, field, id, source }) => {
      // The written chapter too: a record's gate would hide an earlier one.
      const filed = archive
        .datedOf(recordIn(archive, id), field)
        .map((step) => ({ chapter: step.chapter, ...step.gate }))

      expect(filed).toContainEqual({
        chapter,
        revealedAtEpisode: episode,
        revealedAtChapter: chapter,
        source,
      })
    },
  )

  it.each(VISITS)(
    'files $id’s visit at episode $episode and chapter $chapter',
    ({ chapter, episode, id, source }) => {
      const visits = archive.placeDossierOf(recordIn(archive, id))?.visits ?? []

      expect(visits).toContainEqual(
        expect.objectContaining({ episode, chapter, source }),
      )
    },
  )
})

describe('Sansa after the leap', () => {
  it.each([
    { bookmark: { mode: 'episode', episode: 50 }, status: 'captured' },
    { bookmark: { mode: 'episode', episode: 51 }, status: 'alive' },
    // The books never hold her at Winterfell.
    { bookmark: { mode: 'chapter', chapter: 318 }, status: 'alive' },
    { bookmark: { mode: 'chapter', chapter: 344 }, status: 'alive' },
  ] as const)('is $status at $bookmark', ({ bookmark, status }) => {
    expect(fieldAt('sansa-stark', 'status', bookmark)).toBe(status)
  })
})

describe('Wolkan after the Boltons', () => {
  it.each([
    { episode: 58, en: 'House Bolton', it: 'Casa Bolton' },
    {
      episode: 59,
      en: 'Formerly of House Bolton',
      it: 'Un tempo di Casa Bolton',
    },
  ])('is “$en” at episode $episode', ({ episode, ...text }) => {
    expect(
      fieldAt('wolkan', 'affiliation', { mode: 'episode', episode }),
    ).toStrictEqual(text)
  })
})

describe('the places the stage reaches again', () => {
  it.each(gateCases(VISITS, archive.series))(
    'tells $id by $unit in $locale at its pin, not one before',
    ({ before, id, locale, reached, ...texts }) => {
      expect(placeAt(id, before, locale)).not.toContain(texts[locale])
      expect(placeAt(id, reached, locale)).toContain(texts[locale])
    },
  )

  it.each(VISITS)(
    'never tells $id “$en” in the other medium',
    ({ en, id, source }) => {
      expect(placeAt(id, otherCeiling(source))).not.toContain(en)
    },
  )

  it('keeps the Dreadfort’s visit at 30 and Reek I in both media', () => {
    const text = 'gives him a new name: Reek'

    expect(
      placeAt('dreadfort', { mode: 'episode', episode: 29 }),
    ).not.toContain(text)
    expect(placeAt('dreadfort', { mode: 'episode', episode: 30 })).toContain(
      text,
    )
    expect(
      placeAt('dreadfort', { mode: 'chapter', chapter: 283 }),
    ).not.toContain(text)
    expect(placeAt('dreadfort', { mode: 'chapter', chapter: 284 })).toContain(
      text,
    )
  })
})
