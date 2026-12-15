import type { Locale } from '~/i18n/locales'
import { type Reader, readerFor } from '~/server/archive/reader.server'
import { bookmarkAt, type Unit } from '~/test/gates'
import { loadedSeries } from '~/test/series'

/**
 * The readers the Game of Thrones cast tests ask for, at a count of a unit
 * of the filed archive.
 */

const { archive } = loadedSeries('game-of-thrones')

/** A reader at this count of this unit, in this locale. */
export function reader(
  unit: Unit,
  count: number,
  locale: Locale = 'en',
): Reader {
  return readerFor(archive, bookmarkAt(unit, count), locale)
}

/** The reader of the other medium at its last count. */
export function otherAtTheEnd(source: Unit, locale: Locale = 'en'): Reader {
  return source === 'episode' ?
      reader('chapter', archive.series.chapterCeiling, locale)
    : reader('episode', archive.series.episodeCeiling, locale)
}
