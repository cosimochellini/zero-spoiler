import { describe, expect, it } from 'vitest'

import { wholeCake } from '~/data/series/one-piece/records/whole-cake'
import { gateCases, opened, recordIds } from '~/test/gates'
import { ONE_PIECE_LOADED } from '~/test/series'

import { readerFor } from './reader.server'

const { archive } = ONE_PIECE_LOADED

// Filed gates checked against the One Piece Wiki's first appearances.
// A name or the facts on the record can come later than the first appearance.
const RECORDS = [
  { id: 'jack', episode: 757, chapter: 809 },
  { id: 'wanda', episode: 754, chapter: 806 },
  { id: 'carrot', episode: 753, chapter: 807 },
  { id: 'inuarashi', episode: 758, chapter: 808 },
  { id: 'pedro', episode: 757, chapter: 810 },
  { id: 'nekomamushi', episode: 761, chapter: 813 },
  { id: 'raizo', episode: 768, chapter: 824 },
  { id: 'vinsmoke-reiju', episode: 784, chapter: 826 },
  { id: 'vito', episode: 785, chapter: 830 },
  { id: 'praline', episode: 790, chapter: 830 },
  { id: 'charlotte-pudding', episode: 786, chapter: 831 },
  { id: 'charlotte-linlin', episode: 786, chapter: 831 },
  { id: 'charlotte-perospero', episode: 795, chapter: 834 },
  { id: 'charlotte-cracker', episode: 796, chapter: 835 },
  { id: 'charlotte-brulee', episode: 792, chapter: 834 },
  { id: 'stussy', episode: 830, chapter: 860 },
  { id: 'morgans', episode: 830, chapter: 860 },
  { id: 'vinsmoke-judge', episode: 793, chapter: 837 },
  { id: 'vinsmoke-ichiji', episode: 800, chapter: 839 },
  { id: 'vinsmoke-niji', episode: 800, chapter: 839 },
  { id: 'vinsmoke-yonji', episode: 784, chapter: 826 },
  { id: 'charlotte-katakuri', episode: 825, chapter: 860 },
  { id: 'vinsmoke-sora', episode: 819, chapter: 852 },
  { id: 'charlotte-chiffon', episode: 795, chapter: 834 },
  { id: 'charlotte-smoothie', episode: 812, chapter: 854 },
  { id: 'charlotte-oven', episode: 827, chapter: 864 },
  { id: 'charlotte-daifuku', episode: 826, chapter: 864 },
  { id: 'charlotte-mont-dor', episode: 811, chapter: 855 },
  { id: 'streusen', episode: 830, chapter: 867 },
  { id: 'carmel', episode: 836, chapter: 866 },
  { id: 'gerd', episode: 836, chapter: 866 },
  { id: 'jarul', episode: 836, chapter: 866 },
  { id: 'donquixote-mjosgard', episode: 886, chapter: 907 },
  { id: 'belo-betty', episode: 880, chapter: 905 },
  { id: 'morley', episode: 880, chapter: 905 },
  { id: 'karasu', episode: 880, chapter: 905 },
  { id: 'lindbergh', episode: 880, chapter: 905 },
  { id: 'ryokugyu', episode: 882, chapter: 905 },
  { id: 'sterry', episode: 883, chapter: 906 },
  { id: 'im', episode: 889, chapter: 908 },
  { id: 'sheepshead', episode: 739, chapter: 795 },
  { id: 'edward-weevil', episode: 751, chapter: 802 },
  { id: 'zou', episode: 752, chapter: 803 },
  { id: 'bakkin', episode: 752, chapter: 802 },
  { id: 'zunesha', episode: 755, chapter: 806 },
  { id: 'shishilian', episode: 758, chapter: 808 },
  { id: 'gotti', episode: 783, chapter: 825 },
  { id: 'whole-cake-island', episode: 786, chapter: 827 },
  { id: 'cacao-island', episode: 786, chapter: 827 },
  { id: 'randolph', episode: 792, chapter: 832 },
  { id: 'pound', episode: 797, chapter: 836 },
  { id: 'charlotte-opera', episode: 806, chapter: 843 },
  { id: 'zeus', episode: 806, chapter: 843 },
  { id: 'prometheus', episode: 806, chapter: 843 },
  { id: 'amande', episode: 809, chapter: 845 },
  { id: 'napoleon', episode: 816, chapter: 853 },
  { id: 'lu-feld', episode: 830, chapter: 860 },
  { id: 'charlotte-compote', episode: 831, chapter: 861 },
  { id: 'jorul', episode: 836, chapter: 866 },
  { id: 'charlotte-nusstorte', episode: 855, chapter: 882 },
  { id: 'charlotte-flampe', episode: 867, chapter: 892 },
  { id: 'mary-geoise', episode: 879, chapter: 903 },
  { id: 'gion', episode: 887, chapter: 907 },
  { id: 'tokikake', episode: 887, chapter: 907 },
]

describe('the Whole Cake saga', () => {
  it('files exactly these records', () => {
    expect(recordIds(wholeCake.entries)).toStrictEqual(recordIds(RECORDS))
  })

  it.each(gateCases(RECORDS, archive.series))(
    'opens $id and its drawing at $unit $gate in $locale, never before',
    ({ id, before, reached, locale }) => {
      expect(opened(id, readerFor(archive, before, locale))).toBe(false)
      expect(opened(id, readerFor(archive, reached, locale))).toBe(true)
    },
  )
})
