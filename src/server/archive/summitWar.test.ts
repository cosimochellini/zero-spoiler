import { describe, expect, it } from 'vitest'

import { DRAWINGS, REDRAWINGS } from '~/data/series/one-piece/art'
import { summitWar } from '~/data/series/one-piece/records/summit-war'
import type { Bookmark } from '~/lib/progress/episode'
import { opDrawingsFor } from '~/test/archive'
import { gateCases, opened, recordIds } from '~/test/gates'
import { ONE_PIECE_LOADED } from '~/test/series'

import { readerFor } from './reader.server'

const { archive } = ONE_PIECE_LOADED

// Filed gates checked against the One Piece Wiki's first appearances.
// A name or the facts on the record can come later than the first appearance.
const RECORDS = [
  { id: 'trafalgar-law', episode: 392, chapter: 498 },
  { id: 'eustass-kid', episode: 392, chapter: 498 },
  { id: 'boa-hancock', episode: 410, chapter: 516 },
  { id: 'jinbe', episode: 430, chapter: 528 },
  { id: 'camie', episode: 386, chapter: 493 },
  { id: 'pappag', episode: 386, chapter: 493 },
  { id: 'duval', episode: 391, chapter: 497 },
  { id: 'shakky', episode: 392, chapter: 498 },
  { id: 'silvers-rayleigh', episode: 398, chapter: 504 },
  { id: 'killer', episode: 392, chapter: 498 },
  { id: 'bepo', episode: 392, chapter: 498 },
  { id: 'scratchmen-apoo', episode: 392, chapter: 498 },
  { id: 'basil-hawkins', episode: 392, chapter: 498 },
  { id: 'x-drake', episode: 392, chapter: 498 },
  { id: 'urouge', episode: 392, chapter: 498 },
  { id: 'capone-bege', episode: 392, chapter: 498 },
  { id: 'jewelry-bonney', episode: 392, chapter: 498 },
  { id: 'saint-charloss', episode: 396, chapter: 502 },
  { id: 'borsalino', episode: 401, chapter: 510 },
  { id: 'sentomaru', episode: 403, chapter: 511 },
  { id: 'boa-sandersonia', episode: 412, chapter: 521 },
  { id: 'boa-marigold', episode: 412, chapter: 521 },
  { id: 'marguerite', episode: 409, chapter: 518 },
  { id: 'nyon', episode: 412, chapter: 522 },
  { id: 'magellan', episode: 425, chapter: 530 },
  { id: 'hannyabal', episode: 425, chapter: 530 },
  { id: 'shiki', episode: 425, chapter: 962 },
  { id: 'emporio-ivankov', episode: 438, chapter: 537 },
  { id: 'inazuma', episode: 438, chapter: 541 },
  { id: 'shiryu', episode: 445, chapter: 543 },
  { id: 'jesus-burgess', episode: 151, chapter: 234 },
  { id: 'van-augur', episode: 151, chapter: 234 },
  { id: 'doc-q', episode: 151, chapter: 234 },
  { id: 'laffitte', episode: 151, chapter: 234 },
  { id: 'sabaody-archipelago', episode: 390, chapter: 496 },
  { id: 'catarina-devon', episode: 484, chapter: 576 },
  { id: 'vasco-shot', episode: 484, chapter: 576 },
  { id: 'san-juan-wolf', episode: 484, chapter: 576 },
  { id: 'avalo-pizarro', episode: 484, chapter: 576 },
  { id: 'sakazuki', episode: 463, chapter: 556 },
  { id: 'jozu', episode: 463, chapter: 556 },
  { id: 'vista', episode: 462, chapter: 561 },
  { id: 'squard', episode: 462, chapter: 558 },
  { id: 'little-oars-jr', episode: 466, chapter: 560 },
  { id: 'tsuru', episode: 461, chapter: 556 },
  { id: 'momonga', episode: 410, chapter: 523 },
  { id: 'curly-dadan', episode: 493, chapter: 582 },
  { id: 'sabo', episode: 497, chapter: 585 },
  { id: 'portgas-d-rouge', episode: 493, chapter: 582 },
  { id: 'rosward', episode: 394, chapter: 501 },
  { id: 'shalria', episode: 394, chapter: 501 },
  { id: 'disco', episode: 395, chapter: 501 },
  { id: 'jean-bart', episode: 399, chapter: 505 },
  { id: 'sweet-pea', episode: 409, chapter: 515 },
  { id: 'aphelandra', episode: 409, chapter: 515 },
  { id: 'kikyo', episode: 410, chapter: 516 },
  { id: 'amazon-lily', episode: 410, chapter: 516 },
  { id: 'bacura', episode: 412, chapter: 518 },
  { id: 'heracles', episode: 420, chapter: 524 },
  { id: 'domino', episode: 422, chapter: 526 },
  { id: 'impel-down', episode: 422, chapter: 525 },
  { id: 'saldeath', episode: 431, chapter: 530 },
  { id: 'sadi', episode: 432, chapter: 531 },
  { id: 'minotaurus', episode: 433, chapter: 532 },
  { id: 'marineford', episode: 459, chapter: 550 },
  { id: 'doma', episode: 460, chapter: 551 },
  { id: 'lacroix', episode: 464, chapter: 555 },
  { id: 'whitey-bay', episode: 465, chapter: 556 },
  { id: 'atmos', episode: 465, chapter: 556 },
  { id: 'blenheim', episode: 482, chapter: 573 },
  { id: 'salome', episode: 484, chapter: 575 },
  { id: 'bluejam', episode: 495, chapter: 584 },
  { id: 'porchemy', episode: 495, chapter: 584 },
  { id: 'dogra', episode: 503, chapter: 588 },
  { id: 'haredas', episode: 508, chapter: 592 },
  { id: 'kong', episode: 511, chapter: 594 },
]

/** Jozu's strokes at a bookmark. */
const jozuAt = (bookmark: Bookmark): unknown =>
  opDrawingsFor(['jozu'], bookmark, 'en')['jozu']

describe('the Summit War saga', () => {
  it('files exactly these records', () => {
    expect(recordIds(summitWar.entries)).toStrictEqual(recordIds(RECORDS))
  })

  it.each(gateCases(RECORDS, archive.series))(
    'opens $id and its drawing at $unit $gate in $locale, never before',
    ({ id, before, reached, locale }) => {
      expect(opened(id, readerFor(archive, before, locale))).toBe(false)
      expect(opened(id, readerFor(archive, reached, locale))).toBe(true)
    },
  )

  it.each<{ after: Bookmark; before: Bookmark; unit: string }>([
    {
      unit: 'episode 478',
      before: { mode: 'episode', episode: 477 },
      after: { mode: 'episode', episode: 478 },
    },
    {
      unit: 'chapter 569',
      before: { mode: 'chapter', chapter: 568 },
      after: { mode: 'chapter', chapter: 569 },
    },
  ])('draws Jozu without his right arm from $unit (#2264)', (gate) => {
    expect(REDRAWINGS['jozu']).toHaveLength(1)
    expect(jozuAt(gate.before)).toBe(DRAWINGS.jozu)
    expect(jozuAt(gate.after)).toBe(REDRAWINGS['jozu']?.[0]?.value)
  })
})
