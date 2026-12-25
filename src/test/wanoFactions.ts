import type { SagaFactionPins } from './factionMembers'

/**
 * What the Wano saga's characters add to One Piece's factions (#2017), against
 * pins taken from `docs/content-provenance/one-piece-factions-wano.md`: their
 * own groups, and their part in the groups filed before.
 */
export const WANO_FACTIONS: SagaFactionPins = {
  gates: [
    ['mt-atama-thieves', 912, 917],
    ['kyoshiro-family', 920, 927],
    ['orochi-oniwabanshu', 925, 931],
    ['rocks-pirates', 958, 957],
    ['hyogoro-family', 960, 960],
    ['shimotsuki-family', 965, 953],
  ],
  members: {
    'mt-atama-thieves': [['ashura-doji', [912, 1025], [924, 1008]]],
    'kyoshiro-family': [['kyoshiro', [921], [933]]],
    'orochi-oniwabanshu': [
      ['shinobu', [972, 974], [970, 972]],
      ['daikoku', [928, 995], [933, 986]],
      ['raijin', [928, 995], [933, 986]],
      ['fujin', [928, 995], [933, 986]],
      ['fukurokuju', [934, 995], [943, 986]],
    ],
    'rocks-pirates': [
      ['edward-newgate', [958, 958], [957, 957]],
      ['john', [958, 958], [957, 957]],
      ['rocks-d-xebec', [958, 958], [957, 957]],
    ],
    'hyogoro-family': [['hyogoro', [960, 971], [960, 969]]],
    'shimotsuki-family': [
      ['ryuma', [1046, 1046], [1023, 1023]],
      ['gyukimaru', [965], [953]],
      ['shimotsuki-yasuie', [965, 965], [953, 953]],
      ['shimotsuki-ushimaru', [965, 965], [962, 962]],
      ['shimotsuki-kozaburo', [1060, 1060], [1033, 1033]],
    ],
    'roger-pirates': [
      ['shanks', [966, 969], [966, 968]],
      ['buggy', [966, 969], [966, 968]],
      ['crocus', [966, 969], [966, 968]],
      ['inuarashi', [966, 968], [966, 967]],
      ['nekomamushi', [966, 968], [966, 967]],
      ['kozuki-oden', [960, 960], [960, 960]],
      ['kozuki-toki', [966, 966], [966, 966]],
    ],
    'kozuki-family': [
      ['inuarashi', [768], [817]],
      ['nekomamushi', [768], [817]],
      ['raizo', [768], [817]],
      ['kiku', [909], [919]],
      ['ashura-doji', [950, 1025], [950, 1008]],
      ['kozuki-hiyori', [910], [920]],
      ['shinobu', [974], [972]],
      ['kawamatsu', [936], [946]],
      ['kozuki-oden', [960, 960], [960, 960]],
      ['denjiro', [960], [960]],
      ['kozuki-sukiyaki', [960], [960]],
    ],
    'nine-red-scabbards': [
      ['inuarashi', [936], [939]],
      ['nekomamushi', [936], [939]],
      ['kiku', [936], [939]],
      ['ashura-doji', [936, 1025], [939, 1008]],
      ['kawamatsu', [936], [946]],
      ['denjiro', [960], [960]],
    ],
    'whitebeard-pirates': [
      ['inuarashi', [964, 966], [964, 966]],
      ['nekomamushi', [964, 966], [964, 966]],
      ['kozuki-oden', [960, 960], [960, 960]],
      ['kozuki-toki', [966, 966], [966, 966]],
      ['izo', [970, 1068], [971, 1041]],
    ],
    'beasts-pirates': [
      ['holdem', [901], [915]],
      ['speed', [904, 906], [917, 918]],
      ['dobon', [919], [926]],
      ['daikoku', [995], [986]],
      ['raijin', [995], [986]],
      ['fujin', [995], [986]],
      ['alpacaman', [929], [934]],
      ['daifugo', [929], [935]],
      ['babanuki', [930], [935]],
      ['solitaire', [930], [935]],
      ['fukurokuju', [995, 1025], [986, 1008]],
      ['bao-huang', [985], [979]],
      ['hatcha', [987], [981]],
      ['hotei', [995], [986]],
      ['fuga', [1055], [1030]],
    ],
    'ninja-pirate-mink-samurai-alliance': [['hyogoro', [937], [940]]],
    'kurozumi-family': [['kazenbo', [1055], [1030]]],
    'cp0': [
      ['maha', [1068], [1041]],
      ['guernica', [1080, 1080], [1053, 1053]],
    ],
  },
  redrawn: {
    'mt-atama-thieves': [
      [912, 921],
      [912, 921],
    ],
  },
}
