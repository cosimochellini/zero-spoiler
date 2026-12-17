import { describe, expect, it } from 'vitest'

import { eastBlue } from '~/data/series/one-piece/records/east-blue'
import { gateCases, opened, recordIds } from '~/test/gates'
import { loadedSeries } from '~/test/series'

import { readerFor } from './reader.server'

const { archive } = loadedSeries('one-piece')

// East Blue filing gates, checked against the One Piece Wiki debut floors.
// Some names and the facts in their records come later than first sight.
const RECORDS = [
  { id: 'monkey-d-luffy', episode: 1, chapter: 1 },
  { id: 'koby', episode: 1, chapter: 2 },
  { id: 'alvida', episode: 1, chapter: 2 },
  { id: 'gold-roger', episode: 1, chapter: 1 },
  { id: 'roronoa-zoro', episode: 2, chapter: 3 },
  { id: 'shells-town', episode: 2, chapter: 3 },
  { id: 'helmeppo', episode: 2, chapter: 3 },
  { id: 'morgan', episode: 2, chapter: 4 },
  { id: 'rika', episode: 2, chapter: 4 },
  { id: 'shanks', episode: 4, chapter: 1 },
  { id: 'foosha-village', episode: 4, chapter: 1 },
  { id: 'makino', episode: 4, chapter: 1 },
  { id: 'benn-beckman', episode: 4, chapter: 1 },
  { id: 'lucky-roux', episode: 4, chapter: 1 },
  { id: 'yasopp', episode: 9, chapter: 25 },
  { id: 'higuma', episode: 4, chapter: 1 },
  { id: 'buggy', episode: 5, chapter: 9 },
  { id: 'nami', episode: 5, chapter: 9 },
  { id: 'orange-town', episode: 5, chapter: 8 },
  { id: 'mohji', episode: 6, chapter: 21 },
  { id: 'chouchou', episode: 6, chapter: 12 },
  { id: 'richie', episode: 6, chapter: 21 },
  { id: 'cabaji', episode: 7, chapter: 21 },
  { id: 'boodle', episode: 7, chapter: 15 },
  { id: 'usopp', episode: 9, chapter: 23 },
  { id: 'syrup-village', episode: 9, chapter: 23 },
  { id: 'kaya', episode: 9, chapter: 24 },
  { id: 'kuro', episode: 12, chapter: 28 },
  { id: 'jango', episode: 10, chapter: 26 },
  { id: 'merry', episode: 13, chapter: 31 },
  { id: 'ninjin-piiman-and-tamanegi', episode: 9, chapter: 23 },
  { id: 'buchi', episode: 13, chapter: 32 },
  { id: 'sham', episode: 13, chapter: 32 },
  { id: 'going-merry', episode: 18, chapter: 41 },
  { id: 'gaimon', episode: 18, chapter: 22 },
  { id: 'kuina', episode: 19, chapter: 53 },
  { id: 'johnny', episode: 19, chapter: 43 },
  { id: 'yosaku', episode: 20, chapter: 43 },
  { id: 'sanji', episode: 20, chapter: 43 },
  { id: 'baratie', episode: 20, chapter: 43 },
  { id: 'zeff', episode: 20, chapter: 46 },
  { id: 'gin', episode: 21, chapter: 47 },
  { id: 'fullbody', episode: 20, chapter: 43 },
  { id: 'carne', episode: 21, chapter: 45 },
  { id: 'patty', episode: 21, chapter: 45 },
  { id: 'don-krieg', episode: 22, chapter: 50 },
  { id: 'pearl', episode: 25, chapter: 58 },
  { id: 'dracule-mihawk', episode: 24, chapter: 50 },
  { id: 'arlong', episode: 31, chapter: 71 },
  { id: 'cocoyasi-village', episode: 32, chapter: 71 },
  { id: 'hatchan', episode: 31, chapter: 74 },
  { id: 'kuroobi', episode: 36, chapter: 75 },
  { id: 'chew', episode: 33, chapter: 75 },
  { id: 'nojiko', episode: 32, chapter: 77 },
  { id: 'genzo', episode: 32, chapter: 77 },
  { id: 'bell-mere', episode: 34, chapter: 78 },
  { id: 'nezumi', episode: 36, chapter: 84 },
  { id: 'momoo', episode: 38, chapter: 82 },
  { id: 'loguetown', episode: 45, chapter: 96 },
  { id: 'smoker', episode: 49, chapter: 97 },
  { id: 'tashigi', episode: 49, chapter: 99 },
  { id: 'monkey-d-dragon', episode: 314, chapter: 432 },
  { id: 'lord-of-the-coast', episode: 504, chapter: 589 },
]
const CASES = gateCases(RECORDS, archive.series)

describe('the East Blue records', () => {
  it('files exactly these records', () => {
    expect(recordIds(eastBlue.entries)).toStrictEqual(recordIds(RECORDS))
  })
})

describe.each(CASES)('$id in $locale by $unit', (row) => {
  it('opens the record and drawing at its filing gate, never before', () => {
    const before = readerFor(archive, row.before, row.locale)
    const reached = readerFor(archive, row.reached, row.locale)

    expect(opened(row.id, before)).toBe(false)
    expect(opened(row.id, reached)).toBe(true)
  })
})
