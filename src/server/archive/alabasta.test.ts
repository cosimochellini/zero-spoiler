import { describe, expect, it } from 'vitest'

import { alabasta } from '~/data/series/one-piece/records/alabasta'
import { gateCases, opened, recordIds } from '~/test/gates'
import { ONE_PIECE_LOADED } from '~/test/series'

import { readerFor } from './reader.server'

const { archive } = ONE_PIECE_LOADED

// Filed gates checked against the One Piece Wiki's first appearances.
// A name or the facts on the record can come later than the first appearance.
const RECORDS = [
  { id: 'laboon', episode: 62, chapter: 105 },
  { id: 'crocus', episode: 62, chapter: 105 },
  { id: 'twin-cape', episode: 62, chapter: 105 },
  { id: 'mr-9', episode: 63, chapter: 107 },
  { id: 'igaram', episode: 64, chapter: 114 },
  { id: 'miss-monday', episode: 64, chapter: 114 },
  { id: 'karoo', episode: 65, chapter: 114 },
  { id: 'whisky-peak', episode: 64, chapter: 107 },
  { id: 'mr-5', episode: 66, chapter: 114 },
  { id: 'miss-valentine', episode: 66, chapter: 114 },
  { id: 'nefertari-vivi', episode: 67, chapter: 114 },
  { id: 'mr-3', episode: 70, chapter: 120 },
  { id: 'miss-goldenweek', episode: 70, chapter: 120 },
  { id: 'dorry', episode: 71, chapter: 116 },
  { id: 'brogy', episode: 71, chapter: 116 },
  { id: 'little-garden', episode: 70, chapter: 115 },
  { id: 'wapol', episode: 79, chapter: 133 },
  { id: 'bon-clay', episode: 78, chapter: 133 },
  { id: 'dalton', episode: 80, chapter: 135 },
  { id: 'mr-11', episode: 79, chapter: 130 },
  { id: 'drum-island', episode: 80, chapter: 134 },
  { id: 'kureha', episode: 82, chapter: 136 },
  { id: 'tony-tony-chopper', episode: 83, chapter: 134 },
  { id: 'hiluluk', episode: 85, chapter: 143 },
  { id: 'chess', episode: 87, chapter: 147 },
  { id: 'kuromarimo', episode: 87, chapter: 147 },
  { id: 'mr-13', episode: 91, chapter: 155 },
  { id: 'miss-friday', episode: 91, chapter: 155 },
  { id: 'crocodile', episode: 92, chapter: 155 },
  { id: 'alubarna', episode: 92, chapter: 161 },
  { id: 'nefertari-cobra', episode: 93, chapter: 160 },
  { id: 'portgas-d-ace', episode: 95, chapter: 159 },
  { id: 'matsuge', episode: 97, chapter: 162 },
  { id: 'kohza', episode: 100, chapter: 164 },
  { id: 'pell', episode: 100, chapter: 167 },
  { id: 'chaka', episode: 100, chapter: 167 },
  { id: 'mr-1', episode: 103, chapter: 170 },
  { id: 'miss-doublefinger', episode: 103, chapter: 170 },
  { id: 'mr-4', episode: 103, chapter: 170 },
  { id: 'miss-merry-christmas', episode: 103, chapter: 170 },
  { id: 'toto', episode: 103, chapter: 163 },
  { id: 'rainbase', episode: 105, chapter: 168 },
  { id: 'hasami', episode: 111, chapter: 179 },
  { id: 'lassoo', episode: 113, chapter: 184 },
  { id: 'tsumegeri-guards', episode: 120, chapter: 196 },
  { id: 'mr-7', episode: 125, chapter: 206 },
  { id: 'miss-fathers-day', episode: 125, chapter: 206 },
  { id: 'hina', episode: 128, chapter: 217 },
  { id: 'terracotta', episode: 128, chapter: 213 },
  { id: 'nico-robin', episode: 130, chapter: 218 },
]

describe('the Alabasta saga', () => {
  it('files exactly these records', () => {
    expect(recordIds(alabasta.entries)).toStrictEqual(recordIds(RECORDS))
  })

  it.each(gateCases(RECORDS, archive.series))(
    'opens $id and its drawing at $unit $gate in $locale, never before',
    ({ id, before, reached, locale }) => {
      expect(opened(id, readerFor(archive, before, locale))).toBe(false)
      expect(opened(id, readerFor(archive, reached, locale))).toBe(true)
    },
  )
})
