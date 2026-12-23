import { describe, expect, it } from 'vitest'

import { wano } from '~/data/series/one-piece/records/wano'
import { gateCases, opened, recordIds } from '~/test/gates'
import { ONE_PIECE_LOADED } from '~/test/series'

import { readerFor } from './reader.server'

const { archive } = ONE_PIECE_LOADED

// Filed gates checked against the One Piece Wiki's first appearances.
// A name or the facts on the record can come later than the first appearance.
const RECORDS = [
  { id: 'kuri', episode: 893, chapter: 911 },
  { id: 'tama', episode: 893, chapter: 911 },
  { id: 'tenguyama-hitetsu', episode: 894, chapter: 913 },
  { id: 'kiku', episode: 899, chapter: 914 },
  { id: 'ashura-doji', episode: 910, chapter: 920 },
  { id: 'page-one', episode: 923, chapter: 929 },
  { id: 'kurozumi-orochi', episode: 921, chapter: 927 },
  { id: 'shinobu', episode: 912, chapter: 930 },
  { id: 'hyogoro', episode: 931, chapter: 935 },
  { id: 'queen', episode: 930, chapter: 935 },
  { id: 'king', episode: 923, chapter: 935 },
  { id: 'komurasaki', episode: 921, chapter: 933 },
  { id: 'toko', episode: 921, chapter: 933 },
  { id: 'kyoshiro', episode: 921, chapter: 933 },
  { id: 'shimotsuki-yasuie', episode: 939, chapter: 943 },
  { id: 'gyukimaru', episode: 934, chapter: 943 },
  { id: 'fukurokuju', episode: 934, chapter: 943 },
  { id: 'kawamatsu', episode: 936, chapter: 946 },
  { id: 'rocks-d-xebec', episode: 958, chapter: 957 },
  { id: 'kozuki-oden', episode: 960, chapter: 960 },
  { id: 'kozuki-toki', episode: 963, chapter: 966 },
  { id: 'kurozumi-higurashi', episode: 970, chapter: 969 },
  { id: 'kurozumi-semimaru', episode: 970, chapter: 969 },
  { id: 'izo', episode: 970, chapter: 971 },
  { id: 'ulti', episode: 982, chapter: 980 },
  { id: 'whos-who', episode: 982, chapter: 980 },
  { id: 'black-maria', episode: 982, chapter: 980 },
  { id: 'sasaki', episode: 982, chapter: 980 },
  { id: 'yamato', episode: 990, chapter: 983 },
  { id: 'bao-huang', episode: 985, chapter: 979 },
  { id: 'tsurujo', episode: 899, chapter: 914 },
  { id: 'holdem', episode: 901, chapter: 915 },
  { id: 'urashima', episode: 902, chapter: 915 },
  { id: 'speed', episode: 904, chapter: 917 },
  { id: 'flower-capital', episode: 909, chapter: 919 },
  { id: 'kozuki-hiyori', episode: 910, chapter: 920 },
  { id: 'udon', episode: 916, chapter: 924 },
  { id: 'onigashima', episode: 918, chapter: 925 },
  { id: 'dobon', episode: 919, chapter: 926 },
  { id: 'daikoku', episode: 928, chapter: 933 },
  { id: 'raijin', episode: 928, chapter: 933 },
  { id: 'fujin', episode: 928, chapter: 933 },
  { id: 'alpacaman', episode: 929, chapter: 934 },
  { id: 'daifugo', episode: 929, chapter: 935 },
  { id: 'babanuki', episode: 930, chapter: 935 },
  { id: 'solitaire', episode: 930, chapter: 935 },
  { id: 'shimotsuki-ushimaru', episode: 954, chapter: 962 },
  { id: 'denjiro', episode: 960, chapter: 960 },
  { id: 'kozuki-sukiyaki', episode: 960, chapter: 960 },
  { id: 'hatcha', episode: 987, chapter: 981 },
  { id: 'hotei', episode: 1023, chapter: 1006 },
  { id: 'fuga', episode: 1055, chapter: 1030 },
  { id: 'kazenbo', episode: 1055, chapter: 1030 },
  { id: 'shimotsuki-kozaburo', episode: 1060, chapter: 1033 },
  { id: 'maha', episode: 1068, chapter: 1041 },
  { id: 'guernica', episode: 1080, chapter: 1053 },
]

describe('the Wano saga', () => {
  it('files exactly these records', () => {
    expect(recordIds(wano.entries)).toStrictEqual(recordIds(RECORDS))
  })

  it.each(gateCases(RECORDS, archive.series))(
    'opens $id and its drawing at $unit $gate in $locale, never before',
    ({ id, before, reached, locale }) => {
      expect(opened(id, readerFor(archive, before, locale))).toBe(false)
      expect(opened(id, readerFor(archive, reached, locale))).toBe(true)
    },
  )
})
