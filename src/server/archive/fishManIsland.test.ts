import { describe, expect, it } from 'vitest'

import { fishManIsland } from '~/data/series/one-piece/records/fish-man-island'
import { gateCases, opened, recordIds } from '~/test/gates'
import { ONE_PIECE_LOADED } from '~/test/series'

import { readerFor } from './reader.server'

const { archive } = ONE_PIECE_LOADED

// Filed gates checked against the One Piece Wiki's first appearances.
// A name or the facts on the record can come later than the first appearance.
const RECORDS = [
  { id: 'caribou', episode: 519, chapter: 602 },
  { id: 'coribou', episode: 519, chapter: 602 },
  { id: 'demalo-black', episode: 521, chapter: 601 },
  { id: 'hammond', episode: 527, chapter: 610 },
  { id: 'shyarly', episode: 529, chapter: 612 },
  { id: 'ankoro', episode: 525, chapter: 606 },
  { id: 'vander-decken-ix', episode: 529, chapter: 615 },
  { id: 'surume', episode: 526, chapter: 615 },
  { id: 'wadatsumi', episode: 526, chapter: 615 },
  { id: 'fish-man-island', episode: 526, chapter: 607 },
  { id: 'hody-jones', episode: 530, chapter: 611 },
  { id: 'fish-man-district', episode: 527, chapter: 608 },
  { id: 'neptune', episode: 530, chapter: 611 },
  { id: 'fukaboshi', episode: 529, chapter: 616 },
  { id: 'ryuboshi', episode: 529, chapter: 616 },
  { id: 'manboshi', episode: 529, chapter: 616 },
  { id: 'shirahoshi', episode: 531, chapter: 618 },
  { id: 'hyouzou', episode: 529, chapter: 610 },
  { id: 'zeo', episode: 539, chapter: 620 },
  { id: 'daruma', episode: 539, chapter: 620 },
  { id: 'ikaros-much', episode: 530, chapter: 620 },
  { id: 'dosun', episode: 538, chapter: 620 },
  { id: 'megalo', episode: 530, chapter: 611 },
  { id: 'den', episode: 535, chapter: 616 },
  { id: 'minister-of-the-right', episode: 532, chapter: 613 },
  { id: 'otohime', episode: 540, chapter: 626 },
  { id: 'fisher-tiger', episode: 540, chapter: 620 },
  { id: 'aladine', episode: 543, chapter: 628 },
  { id: 'minister-of-the-left', episode: 544, chapter: 626 },
  { id: 'pekoms', episode: 571, chapter: 653 },
  { id: 'baron-tamago', episode: 571, chapter: 653 },
  { id: 'bobbin', episode: 571, chapter: 653 },
]

describe('the Fish-Man Island saga', () => {
  it('files exactly these records', () => {
    expect(recordIds(fishManIsland.entries)).toStrictEqual(recordIds(RECORDS))
  })

  it.each(gateCases(RECORDS, archive.series))(
    'opens $id and its drawing at $unit $gate in $locale, never before',
    ({ id, before, reached, locale }) => {
      expect(opened(id, readerFor(archive, before, locale))).toBe(false)
      expect(opened(id, readerFor(archive, reached, locale))).toBe(true)
    },
  )
})
