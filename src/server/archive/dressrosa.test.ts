import { describe, expect, it } from 'vitest'

import { dressrosa } from '~/data/series/one-piece/records/dressrosa'
import { gateCases, opened, recordIds } from '~/test/gates'
import { ONE_PIECE_LOADED } from '~/test/series'

import { readerFor } from './reader.server'

const { archive } = ONE_PIECE_LOADED

// Filed gates checked against the One Piece Wiki's first appearances.
// A name or the facts on the record can come later than the first appearance.
const RECORDS = [
  // Keep the conservative chapter that accompanied Fisher Tiger (#703).
  { id: 'koala', episode: 541, chapter: 626 },
  { id: 'kinemon', episode: 598, chapter: 672 },
  { id: 'punk-hazard', episode: 579, chapter: 655 },
  { id: 'brownbeard', episode: 584, chapter: 661 },
  { id: 'caesar-clown', episode: 588, chapter: 663 },
  { id: 'monet', episode: 587, chapter: 664 },
  { id: 'vergo', episode: 598, chapter: 672 },
  { id: 'momonosuke', episode: 609, chapter: 685 },
  { id: 'baby-5', episode: 608, chapter: 682 },
  { id: 'buffalo', episode: 618, chapter: 692 },
  { id: 'rebecca', episode: 634, chapter: 706 },
  { id: 'issho', episode: 634, chapter: 706 },
  { id: 'bartolomeo', episode: 635, chapter: 706 },
  { id: 'riku-doldo-iii', episode: 659, chapter: 727 },
  { id: 'trebol', episode: 629, chapter: 700 },
  { id: 'cavendish', episode: 634, chapter: 704 },
  { id: 'sai', episode: 633, chapter: 708 },
  { id: 'don-chinjao', episode: 633, chapter: 708 },
  // Gatz introduces Ideo and Hajrudin earlier in the anime (#386).
  { id: 'ideo', episode: 639, chapter: 715 },
  { id: 'blue-gilly', episode: 636, chapter: 708 },
  { id: 'elizabello-ii', episode: 633, chapter: 708 },
  { id: 'hajrudin', episode: 639, chapter: 714 },
  { id: 'bastille', episode: 647, chapter: 717 },
  { id: 'maynard', episode: 634, chapter: 708 },
  { id: 'hack', episode: 636, chapter: 708 },
  { id: 'violet', episode: 640, chapter: 712 },
  { id: 'sugar', episode: 663, chapter: 731 },
  { id: 'diamante', episode: 632, chapter: 702 },
  { id: 'pica', episode: 652, chapter: 722 },
  { id: 'senor-pink', episode: 635, chapter: 711 },
  { id: 'dellinger', episode: 635, chapter: 711 },
  { id: 'lao-g', episode: 635, chapter: 711 },
  { id: 'machvise', episode: 635, chapter: 711 },
  { id: 'jora', episode: 644, chapter: 714 },
  { id: 'orlumbus', episode: 636, chapter: 712 },
  { id: 'gladius', episode: 653, chapter: 723 },
  { id: 'leo', episode: 641, chapter: 711 },
  { id: 'kyros', episode: 675, chapter: 742 },
  { id: 'mansherry', episode: 693, chapter: 755 },
  { id: 'kanjuro', episode: 691, chapter: 755 },
  { id: 'donquixote-rosinante', episode: 704, chapter: 768 },
  { id: 'kaido', episode: 739, chapter: 795 },
  { id: 'mocha', episode: 591, chapter: 665 },
  { id: 'rock-and-scotch', episode: 592, chapter: 666 },
  { id: 'smiley', episode: 594, chapter: 673 },
  { id: 'dressrosa', episode: 629, chapter: 700 },
  { id: 'spartan', episode: 633, chapter: 704 },
  { id: 'kelly-funk', episode: 633, chapter: 704 },
  { id: 'bobby-funk', episode: 633, chapter: 704 },
  { id: 'dagama', episode: 633, chapter: 704 },
  { id: 'suleiman', episode: 633, chapter: 704 },
  { id: 'abdullah', episode: 633, chapter: 704 },
  { id: 'jeet', episode: 633, chapter: 704 },
  { id: 'boo', episode: 633, chapter: 708 },
  { id: 'gambia', episode: 634, chapter: 705 },
  { id: 'tank-lepanto', episode: 636, chapter: 707 },
  { id: 'gatz', episode: 638, chapter: 709 },
  { id: 'green-bit', episode: 639, chapter: 710 },
  { id: 'wicca', episode: 640, chapter: 711 },
  { id: 'ucy', episode: 644, chapter: 714 },
  { id: 'jean-ango', episode: 645, chapter: 715 },
  { id: 'scarlett', episode: 651, chapter: 742 },
  { id: 'kyuin', episode: 692, chapter: 755 },
  { id: 'trafalgar-lami', episode: 701, chapter: 762 },
  { id: 'donquixote-homing', episode: 702, chapter: 763 },
  { id: 'diez-barrels', episode: 704, chapter: 765 },
]

describe('the Dressrosa saga', () => {
  it('files exactly these records', () => {
    expect(recordIds(dressrosa.entries)).toStrictEqual(recordIds(RECORDS))
  })

  it.each(gateCases(RECORDS, archive.series))(
    'opens $id and its drawing at $unit $gate in $locale, never before',
    ({ id, before, reached, locale }) => {
      expect(opened(id, readerFor(archive, before, locale))).toBe(false)
      expect(opened(id, readerFor(archive, reached, locale))).toBe(true)
    },
  )
})
