import { describe, expect, it } from 'vitest'

import { elbaf } from '~/data/series/one-piece/records/elbaf'
import { gateCases, opened, recordIds } from '~/test/gates'
import { ONE_PIECE_LOADED } from '~/test/series'

import { readerFor } from './reader.server'

const { archive } = ONE_PIECE_LOADED

// Filed gates checked against the One Piece Wiki's first appearances.
// A name or the facts on the record can come later than the first appearance.
const RECORDS = [
  { id: 'iscat', episode: 1158, chapter: 1128 },
  { id: 'road', episode: 1159, chapter: 1129 },
  { id: 'elbaf-island', episode: 1160, chapter: 1130 },
  { id: 'warland', episode: 1160, chapter: 1130 },
  { id: 'loki', episode: 1160, chapter: 1130 },
  { id: 'goldberg', episode: 1161, chapter: 1131 },
  { id: 'sun-world', episode: 1162, chapter: 1132 },
  { id: 'ange', episode: 1164, chapter: 1134 },
  { id: 'ripley', episode: 1164, chapter: 1134 },
  { id: 'stansen', episode: 1165, chapter: 1135 },
  { id: 'colon', episode: 1165, chapter: 1135 },
  { id: 'biblo', episode: 1165, chapter: 1135 },
  { id: 'manmayer-gunko', episode: 1166, chapter: 1137 },
  { id: 'harald', episode: 1167, chapter: 1137 },
  { id: 'figarland-shamrock', episode: 1167, chapter: 1137 },
  { id: 'cerberus', episode: 1168, chapter: 1138 },
  { id: 'scopper-gaban', episode: 1169, chapter: 1139 },
  { id: 'shepherd-sommers', episode: 1170, chapter: 1143 },
  { id: 'rimoshifu-killingham', episode: 1170, chapter: 1143 },
  { id: 'ragnir', episode: 1171, chapter: 1141 },
  { id: 'kiba', episode: 1172, chapter: 1142 },
  { id: 'wolf-elbaph', episode: 1172, chapter: 1142 },
  { id: 'blade', episode: 1172, chapter: 1142 },
]

describe('the Elbaph saga', () => {
  it('files exactly these records', () => {
    expect(recordIds(elbaf.entries)).toStrictEqual(recordIds(RECORDS))
  })

  it.each(gateCases(RECORDS, archive.series))(
    'opens $id and its drawing at $unit $gate in $locale, never before',
    ({ id, before, reached, locale }) => {
      expect(opened(id, readerFor(archive, before, locale))).toBe(false)
      expect(opened(id, readerFor(archive, reached, locale))).toBe(true)
    },
  )
})
