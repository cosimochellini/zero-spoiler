import { describe, expect, it } from 'vitest'

import type { LocalizedText } from '~/data/types'
import type { Bookmark } from '~/lib/progress/episode'
import { gateCases, recordIn, sidesOf, type Unit } from '~/test/gates'
import { loadedSeries } from '~/test/series'

import { placePage } from './placePage.server'
import { readerFor } from './reader.server'

const { archive } = loadedSeries('game-of-thrones')

/**
 * The earlier Dorne and Reach records' waiting pins checked in the sixth
 * stage (#1991, the inventory's section 9), by hand from the wikis, never
 * read from the archive.
 */

/**
 * The show's first visits: "Blood of My Blood" (56), which no chapter tells,
 * and "The Winds of Winter" (60), which lists Samwell V of A Feast for Crows
 * (site chapter 271).
 */
const VISITS: {
  chapter: number
  en: string
  episode: number
  id: string
  it: string
  source: Unit
}[] = [
  {
    id: 'horn-hill',
    en: 'Samwell Tarly brings Gilly and her baby to his family. Lord Randyll lets the two of them stay but turns his son out, and that night Samwell leaves with them both and the family sword.',
    it: 'Samwell Tarly porta Gilly e il bambino dalla sua famiglia. Lord Randyll accetta di tenere loro due ma caccia il figlio, e nella notte Samwell riparte con entrambi e con la spada di famiglia.',
    episode: 56,
    chapter: 344,
    source: 'episode',
  },
  {
    id: 'oldtown',
    en: 'Samwell Tarly and Gilly reach the city with her baby, as dozens of white ravens announce the winter.',
    it: 'Samwell Tarly e Gilly arrivano in città con il bambino, mentre decine di corvi bianchi annunciano l’inverno.',
    episode: 60,
    chapter: 271,
    source: 'episode',
  },
  {
    id: 'the-citadel',
    en: 'Samwell Tarly reports to train as a maester and is let into the library. Gilly and her baby have to stay outside.',
    it: 'Samwell Tarly si presenta per diventare maestro e viene ammesso alla biblioteca. Gilly e il bambino devono restare fuori.',
    episode: 60,
    chapter: 271,
    source: 'episode',
  },
]

/**
 * Myrcella called home: "The Dance of Dragons" (49) and The Watcher (310),
 * the step before it one medium's own.
 */
const CALLED_HOME = {
  chapter: 310,
  en: 'Princess called home to King’s Landing',
  episode: 49,
  it: 'Principessa richiamata ad Approdo del Re',
  was: {
    chapter: 'Princess scarred in a plot to crown her',
    episode: 'Princess sent to Dorne',
  },
}

/**
 * The status steps the section lists in the stage, with the value before
 * each: the Spear Tower emptied in The Watcher (310), the show's pardon in
 * "The Dance of Dragons" (49), Myrcella in "Mother's Mercy" (50), and the
 * body Summer finds in Bran I (276).
 */
const STATUSES: {
  chapter: number
  episode: number
  id: string
  source?: Unit
  value: string
  was: string
}[] = [
  {
    id: 'arianne-martell',
    episode: 49,
    chapter: 310,
    source: 'chapter',
    was: 'captured',
    value: 'alive',
  },
  {
    id: 'nymeria-sand',
    episode: 49,
    chapter: 310,
    source: 'chapter',
    was: 'captured',
    value: 'alive',
  },
  {
    id: 'tyene-sand',
    episode: 49,
    chapter: 310,
    source: 'chapter',
    was: 'captured',
    value: 'alive',
  },
  {
    id: 'obara-sand',
    episode: 49,
    chapter: 310,
    was: 'captured',
    value: 'alive',
  },
  {
    id: 'ellaria-sand',
    episode: 49,
    chapter: 310,
    source: 'episode',
    was: 'captured',
    value: 'alive',
  },
  {
    id: 'myrcella-baratheon',
    episode: 50,
    chapter: 344,
    source: 'episode',
    was: 'alive',
    value: 'deceased',
  },
  {
    id: 'ollo-lophand',
    episode: 35,
    chapter: 276,
    source: 'chapter',
    was: 'alive',
    value: 'deceased',
  },
]

/** The other medium's last count, past every number that orders a row. */
function otherCeiling(source: Unit): Bookmark {
  return source === 'episode' ?
      { mode: 'chapter', chapter: archive.series.chapterCeiling }
    : { mode: 'episode', episode: archive.series.episodeCeiling }
}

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

/** The role a reader at this bookmark sees on this record. */
function roleAt(id: string, bookmark: Bookmark): LocalizedText | undefined {
  const value = archive.latestOf(
    readerFor(archive, bookmark, 'en'),
    recordIn(archive, id),
    'role',
  )
  return typeof value === 'object' ? value : undefined
}

/** The status a reader at this bookmark sees on this record. */
function statusAt(id: string, bookmark: Bookmark): unknown {
  return archive.latestOf(
    readerFor(archive, bookmark, 'en'),
    recordIn(archive, id),
    'status',
  )
}

/** Every site chapter of the stage, 272 to 344. */
const STAGE_CHAPTERS = Array.from({ length: 73 }, (_, step) => 272 + step)

describe('the show’s first visits in the Reach', () => {
  it.each(gateCases(VISITS, archive.series))(
    'tells $id by $unit in $locale at its pin, not one before',
    ({ before, id, locale, reached, ...texts }) => {
      expect(placeAt(id, before, locale)).not.toContain(texts[locale])
      expect(placeAt(id, reached, locale)).toContain(texts[locale])
    },
  )

  it.each(VISITS)(
    'never tells $id’s to a reader of the books',
    ({ en, id, source }) => {
      expect(placeAt(id, otherCeiling(source))).not.toContain(en)
    },
  )

  it.each(VISITS)(
    'files $id’s at episode $episode, ordered by chapter $chapter',
    ({ chapter, episode, id, source }) => {
      const visits = archive.placeDossierOf(recordIn(archive, id))?.visits ?? []

      expect(visits).toContainEqual(
        expect.objectContaining({ episode, chapter, source }),
      )
    },
  )
})

describe('Myrcella called home', () => {
  it.each(sidesOf(CALLED_HOME, archive.series))(
    'changes her role by $unit at its pin, not one before',
    ({ before, reached, unit }) => {
      const { en, it: italian, was } = CALLED_HOME

      expect(roleAt('myrcella-baratheon', before)?.en).toBe(was[unit])
      expect(roleAt('myrcella-baratheon', reached)).toStrictEqual({
        en,
        it: italian,
      })
    },
  )
})

describe('the status steps the stage opens', () => {
  it.each(
    STATUSES.flatMap((step) =>
      sidesOf(step, archive.series).map((side) => ({ ...step, ...side })),
    ),
  )('$id is $value by $unit at its pin', ({ before, id, reached, ...step }) => {
    expect(statusAt(id, before)).toBe(step.was)
    expect(statusAt(id, reached)).toBe(step.value)
  })

  it.each(['myrcella-baratheon', 'doran-martell', 'areo-hotah'])(
    'leaves %s alive in every chapter of the stage',
    (id) => {
      const seen = STAGE_CHAPTERS.map((chapter) =>
        statusAt(id, { mode: 'chapter', chapter }),
      )

      expect(new Set(seen)).toStrictEqual(new Set(['alive']))
    },
  )

  it('keeps Arianne her father’s heir through the stage', () => {
    const seen = STAGE_CHAPTERS.map(
      (chapter) => roleAt('arianne-martell', { mode: 'chapter', chapter })?.en,
    )

    expect(new Set(seen)).toStrictEqual(new Set(['Prince Doran’s heir']))
  })
})
