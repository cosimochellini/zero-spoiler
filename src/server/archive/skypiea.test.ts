import { describe, expect, it } from 'vitest'

import { skypiea } from '~/data/series/one-piece/records/skypiea'
import { gateCases, opened, recordIds, recordIn } from '~/test/gates'
import { ONE_PIECE_LOADED } from '~/test/series'

import { readerFor } from './reader.server'

const { archive } = ONE_PIECE_LOADED

// Filed gates checked against the One Piece Wiki's first appearances.
// A name or the facts on the record can come later than the first appearance.
const RECORDS = [
  { id: 'jaya', episode: 146, chapter: 222 },
  { id: 'masira', episode: 144, chapter: 222 },
  { id: 'shoujou', episode: 147, chapter: 226 },
  { id: 'bellamy', episode: 146, chapter: 224 },
  { id: 'roshio', episode: 146, chapter: 224 },
  { id: 'sarquiss', episode: 146, chapter: 224 },
  { id: 'montblanc-cricket', episode: 148, chapter: 229 },
  { id: 'marshall-d-teach', episode: 151, chapter: 234 },
  { id: 'bartholomew-kuma', episode: 151, chapter: 233 },
  { id: 'sengoku', episode: 151, chapter: 234 },
  { id: 'edward-newgate', episode: 151, chapter: 234 },
  { id: 'donquixote-doflamingo', episode: 151, chapter: 233 },
  { id: 'rockstar', episode: 151, chapter: 234 },
  { id: 'marco', episode: 316, chapter: 434 },
  { id: 'gan-fall', episode: 153, chapter: 241 },
  { id: 'pierre', episode: 153, chapter: 241 },
  { id: 'wyper', episode: 163, chapter: 249 },
  { id: 'kamakiri', episode: 163, chapter: 280 },
  { id: 'braham', episode: 164, chapter: 280 },
  { id: 'genbo', episode: 164, chapter: 280 },
  { id: 'laki', episode: 165, chapter: 280 },
  { id: 'aisa', episode: 163, chapter: 250 },
  { id: 'su', episode: 154, chapter: 240 },
  { id: 'upper-yard', episode: 154, chapter: 240 },
  { id: 'conis', episode: 155, chapter: 242 },
  { id: 'pagaya', episode: 155, chapter: 242 },
  { id: 'mckinley', episode: 156, chapter: 242 },
  { id: 'enel', episode: 167, chapter: 256 },
  { id: 'angel-island', episode: 158, chapter: 244 },
  { id: 'satori', episode: 160, chapter: 256 },
  { id: 'shura', episode: 162, chapter: 260 },
  { id: 'gedatsu', episode: 166, chapter: 254 },
  { id: 'ohm', episode: 166, chapter: 253 },
  { id: 'fuza', episode: 169, chapter: 260 },
  { id: 'yama', episode: 172, chapter: 261 },
  { id: 'holy', episode: 164, chapter: 251 },
  { id: 'shandia-chief', episode: 181, chapter: 275 },
  { id: 'montblanc-noland', episode: 187, chapter: 292 },
  { id: 'kalgara', episode: 187, chapter: 292 },
  { id: 'seto', episode: 187, chapter: 292 },
  { id: 'mousse', episode: 187, chapter: 288 },
  { id: 'nola', episode: 189, chapter: 292 },
]

describe('the Skypiea saga', () => {
  it('files exactly these records', () => {
    expect(recordIds(skypiea.entries)).toStrictEqual(recordIds(RECORDS))
  })

  it.each(gateCases(RECORDS, archive.series))(
    'opens $id and its drawing at $unit $gate in $locale, never before',
    ({ id, before, reached, locale }) => {
      expect(opened(id, readerFor(archive, before, locale))).toBe(false)
      expect(opened(id, readerFor(archive, reached, locale))).toBe(true)
    },
  )

  // #2335: Mousse's later chapter would have carried most of these to 288.
  it.each([
    ['bartholomew-kuma', 'A friar at the summons', 151, 234],
    ['mckinley', 'Why he served', 182, 279],
    ['enel', 'Rubber does not conduct', 183, 281],
    ['pierre', 'A shield of feathers', 185, 283],
    ['usopp', 'Carrying him off the Ark', 186, 285],
    ['sanji', 'The gear he broke', 186, 285],
    ['mckinley', 'People before luggage', 186, 286],
  ])(
    'opens %s’s “%s” at episode %i and chapter %i',
    (...[id, title, revealedAtEpisode, revealedAtChapter]) => {
      const story = archive
        .datedOf(recordIn(archive, id), 'chronicle')
        .find(({ value }) => value.title.en === title)

      expect(story?.gate).toStrictEqual({
        revealedAtEpisode,
        revealedAtChapter,
      })
    },
  )

  it('tells Enel’s birthplace at episode 182 and chapter 285', () => {
    expect(
      archive
        .datedOf(recordIn(archive, 'enel'), 'origin')
        .map(({ gate }) => gate),
    ).toStrictEqual([{ revealedAtEpisode: 182, revealedAtChapter: 285 }])
  })
})
