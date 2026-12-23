import { describe, expect, it } from 'vitest'

import { egghead } from '~/data/series/one-piece/records/egghead'
import { gateCases, opened, recordIds } from '~/test/gates'
import { ONE_PIECE_LOADED } from '~/test/series'

import { readerFor } from './reader.server'

const { archive } = ONE_PIECE_LOADED

// Filed gates checked against the One Piece Wiki's first appearances.
// A name or the facts on the record can come later than the first appearance.
const RECORDS = [
  { id: 'egghead-island', episode: 1090, chapter: 1061 },
  { id: 'hibari', episode: 1090, chapter: 1061 },
  { id: 'prince-grus', episode: 1090, chapter: 1061 },
  { id: 'doll', episode: 1090, chapter: 1061 },
  { id: 'shaka', episode: 1091, chapter: 1062 },
  { id: 'lilith', episode: 1091, chapter: 1062 },
  { id: 'atlas', episode: 1091, chapter: 1062 },
  { id: 's-shark', episode: 1095, chapter: 1065 },
  { id: 'edison', episode: 1095, chapter: 1065 },
  { id: 'pythagoras', episode: 1095, chapter: 1065 },
  { id: 'york', episode: 1095, chapter: 1065 },
  { id: 'vegapunk', episode: 1096, chapter: 1066 },
  { id: 's-bear', episode: 1098, chapter: 1068 },
  { id: 's-snake', episode: 1099, chapter: 1069 },
  { id: 's-hawk', episode: 1099, chapter: 1069 },
  { id: 'jaygarcia-saturn', episode: 1105, chapter: 1073 },
  { id: 'kujaku', episode: 1113, chapter: 1080 },
  { id: 'ahiru', episode: 1116, chapter: 1082 },
  { id: 'ushiano', episode: 1116, chapter: 1082 },
  { id: 'jiron', episode: 1116, chapter: 1082 },
  { id: 'gambo', episode: 1116, chapter: 1082 },
  { id: 'nefertari-lili', episode: 1118, chapter: 1084 },
  { id: 'figarland-garling', episode: 1120, chapter: 1086 },
  { id: 'marcus-mars', episode: 1120, chapter: 1086 },
  { id: 'topman-warcury', episode: 1120, chapter: 1086 },
  { id: 'ethanbaron-v-nusjuro', episode: 1120, chapter: 1086 },
  { id: 'shepherd-ju-peter', episode: 1120, chapter: 1086 },
  { id: 'bluegrass', episode: 1128, chapter: 1094 },
  // Captioned by the anime at 1128 (chapter 1094), named in the manga at 1108.
  { id: 'pomsky', episode: 1128, chapter: 1108 },
  { id: 'ginny', episode: 1129, chapter: 1095 },
  { id: 'clapp', episode: 1129, chapter: 1095 },
  { id: 'bekori', episode: 1131, chapter: 1097 },
  { id: 'conney', episode: 1133, chapter: 1099 },
  { id: 'bulldog', episode: 1133, chapter: 1099 },
  { id: 'alpha', episode: 1134, chapter: 1100 },
  { id: 'red-king', episode: 1141, chapter: 1107 },
  { id: 'hound', episode: 1142, chapter: 1108 },
  { id: 'guillotine', episode: 1142, chapter: 1108 },
  { id: 'tosa', episode: 1142, chapter: 1108 },
  { id: 'urban', episode: 1142, chapter: 1108 },
  { id: 'joy-boy', episode: 1148, chapter: 1115 },
  { id: 'emet', episode: 1151, chapter: 1119 },
]

describe('the Egghead saga', () => {
  it('files exactly these records', () => {
    expect(recordIds(egghead.entries)).toStrictEqual(recordIds(RECORDS))
  })

  it.each(gateCases(RECORDS, archive.series))(
    'opens $id and its drawing at $unit $gate in $locale, never before',
    ({ id, before, reached, locale }) => {
      expect(opened(id, readerFor(archive, before, locale))).toBe(false)
      expect(opened(id, readerFor(archive, reached, locale))).toBe(true)
    },
  )
})
