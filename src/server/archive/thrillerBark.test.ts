import { describe, expect, it } from 'vitest'

import { thrillerBark } from '~/data/series/one-piece/records/thriller-bark'
import { gateCases, opened, recordIds } from '~/test/gates'
import { ONE_PIECE_LOADED } from '~/test/series'

import { readerFor } from './reader.server'

const { archive } = ONE_PIECE_LOADED

// Filed gates checked against the One Piece Wiki's first appearances.
// A name or the facts on the record can come later than the first appearance.
const RECORDS = [
  { id: 'florian-triangle', episode: 337, chapter: 442 },
  { id: 'brook', episode: 339, chapter: 443 },
  { id: 'perona', episode: 343, chapter: 449 },
  { id: 'lola', episode: 345, chapter: 455 },
  { id: 'gecko-moria', episode: 349, chapter: 455 },
  { id: 'absalom', episode: 343, chapter: 449 },
  { id: 'hogback', episode: 340, chapter: 452 },
  { id: 'victoria-cindry', episode: 342, chapter: 452 },
  { id: 'ryuma', episode: 345, chapter: 462 },
  { id: 'oars', episode: 358, chapter: 472 },
  { id: 'yorki', episode: 380, chapter: 489 },
  { id: 'hildon', episode: 339, chapter: 444 },
  { id: 'cerberus-thriller-bark', episode: 339, chapter: 444 },
  { id: 'buhichuck', episode: 341, chapter: 447 },
  { id: 'thriller-bark', episode: 343, chapter: 449 },
  { id: 'kumashi', episode: 345, chapter: 449 },
  { id: 'john', episode: 345, chapter: 455 },
  { id: 'jigoro', episode: 346, chapter: 452 },
  { id: 'tararan', episode: 349, chapter: 456 },
  { id: 'gyoro-nin-and-bao', episode: 350, chapter: 486 },
  { id: 'risky-brothers', episode: 370, chapter: 475 },
  { id: 'spoil', episode: 375, chapter: 483 },
]

describe('the Thriller Bark saga', () => {
  it('files exactly these records', () => {
    expect(recordIds(thrillerBark.entries)).toStrictEqual(recordIds(RECORDS))
  })

  it.each(gateCases(RECORDS, archive.series))(
    'opens $id and its drawing at $unit $gate in $locale, never before',
    ({ id, before, reached, locale }) => {
      expect(opened(id, readerFor(archive, before, locale))).toBe(false)
      expect(opened(id, readerFor(archive, reached, locale))).toBe(true)
    },
  )
})
