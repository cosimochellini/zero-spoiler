import { describe, expect, it } from 'vitest'

import { recordIn } from '~/test/gates'
import { loadedSeries } from '~/test/series'

const { archive } = loadedSeries('one-piece')

// The Whole Cake Island stories and dated steps whose pair the re-sourcing to
// wiki pages set or moved (#2273), with the first dated entry that shows each.
const FACTS = [
  {
    owner: 'pound',
    field: 'chronicle',
    shows: 'Lola’s father',
    episode: 797,
    chapter: 836,
  },
  {
    owner: 'pound',
    field: 'chronicle',
    shows: 'Congratulations on your marriage',
    episode: 861,
    chapter: 887,
  },
  {
    owner: 'charlotte-opera',
    field: 'chronicle',
    shows: 'Burning cream',
    episode: 811,
    chapter: 846,
  },
  {
    owner: 'charlotte-opera',
    field: 'chronicle',
    shows: 'One bolt every five seconds',
    episode: 818,
    chapter: 851,
  },
  {
    owner: 'charlotte-opera',
    field: 'chronicle',
    shows: 'Years drawn out',
    episode: 844,
    chapter: 873,
  },
  {
    owner: 'prometheus',
    field: 'chronicle',
    shows: 'Water against the sun',
    episode: 846,
    chapter: 875,
  },
  {
    owner: 'zeus',
    field: 'chronicle',
    shows: 'Thunderclouds to eat',
    episode: 846,
    chapter: 875,
  },
  {
    owner: 'napoleon',
    field: 'chronicle',
    shows: 'Pieces of her soul',
    episode: 820,
    chapter: 853,
  },
  {
    owner: 'charlotte-linlin',
    field: 'chronicle',
    shows: 'Elbaph, sixty-three years ago',
    episode: 838,
    chapter: 868,
  },
  {
    owner: 'bobbin',
    field: 'chronicle',
    shows: 'In the army’s ranks',
    episode: 811,
    chapter: 846,
  },
  {
    owner: 'bobbin',
    field: 'chronicle',
    shows: 'One kick from Sanji',
    episode: 823,
    chapter: 855,
  },
  {
    owner: 'bobbin',
    field: 'chronicle',
    shows: 'A shot from the shadows',
    episode: 824,
    chapter: 856,
  },
  {
    owner: 'lu-feld',
    field: 'chronicle',
    shows: 'A carriage drawn by pigs',
    episode: 830,
    chapter: 860,
  },
  {
    owner: 'lu-feld',
    field: 'chronicle',
    shows: 'The chest on the ledge',
    episode: 841,
    chapter: 871,
  },
  {
    owner: 'charlotte-compote',
    field: 'chronicle',
    shows: 'Vito’s warning',
    episode: 831,
    chapter: 861,
  },
  {
    owner: 'jorul',
    field: 'chronicle',
    shows: 'Semla before the fast',
    episode: 836,
    chapter: 866,
  },
  {
    owner: 'jorul',
    field: 'chronicle',
    shows: 'Waterfall Beard falls',
    episode: 837,
    chapter: 867,
  },
  {
    owner: 'sheepshead',
    field: 'chronicle',
    shows: 'Samurai or ninja',
    episode: 757,
    chapter: 809,
  },
  {
    owner: 'sheepshead',
    field: 'chronicle',
    shows: 'Nothing but a report',
    episode: 772,
    chapter: 819,
  },
  {
    owner: 'edward-weevil',
    field: 'chronicle',
    shows: 'Revenge or inheritance',
    episode: 752,
    chapter: 802,
  },
  {
    owner: 'bakkin',
    field: 'chronicle',
    shows: 'The woman Whitebeard loved',
    episode: 752,
    chapter: 802,
  },
  {
    owner: 'wadatsumi',
    field: 'chronicle',
    shows: 'In the giant’s mouth',
    episode: 876,
    chapter: 901,
  },
  {
    owner: 'pound',
    field: 'affiliation',
    shows: 'Big Mom’s twenty-fifth ex-husband; father of Lola and Chiffon',
    episode: 857,
    chapter: 884,
  },
  {
    owner: 'charlotte-linlin',
    field: 'bounty',
    shows: '500000000',
    episode: 838,
    chapter: 868,
  },
  {
    owner: 'amande',
    field: 'affiliation',
    shows: 'Big Mom Pirates, minister of Nuts Island"',
    episode: 849,
    chapter: 877,
  },
  {
    owner: 'amande',
    field: 'affiliation',
    shows: 'Big Mom’s daughter',
    episode: 859,
    chapter: 885,
  },
  {
    owner: 'bobbin',
    field: 'status',
    shows: 'presumed-dead',
    episode: 827,
    chapter: 857,
  },
  {
    owner: 'bobbin',
    field: 'bounty',
    shows: '105500000',
    episode: 823,
    chapter: 855,
  },
  {
    owner: 'lu-feld',
    field: 'epithet',
    shows: 'God of Fortune',
    episode: 830,
    chapter: 860,
  },
  {
    owner: 'charlotte-compote',
    field: 'origin',
    shows: 'Totto Land',
    episode: 831,
    chapter: 861,
  },
  {
    owner: 'jorul',
    field: 'epithet',
    shows: 'Waterfall Beard',
    episode: 836,
    chapter: 866,
  },
  {
    owner: 'amande',
    field: 'relationships',
    shows: '"Captain"',
    episode: 809,
    chapter: 845,
  },
  {
    owner: 'amande',
    field: 'relationships',
    shows: 'Coordinator of the pursuit',
    episode: 849,
    chapter: 877,
  },
  {
    owner: 'edward-weevil',
    field: 'epithet',
    shows: 'Whitebeard Jr.',
    episode: 752,
    chapter: 802,
  },
  {
    owner: 'edward-weevil',
    field: 'bounty',
    shows: '480000000',
    episode: 752,
    chapter: 802,
  },
  {
    owner: 'shishilian',
    field: 'epithet',
    shows: 'Full Power',
    episode: 758,
    chapter: 808,
  },
  {
    owner: 'lu-feld',
    field: 'relationships',
    shows: 'about to open the Tamatebako',
    episode: 841,
    chapter: 871,
  },
  {
    owner: 'stussy',
    field: 'relationships',
    shows: '"Victim"',
    episode: 841,
    chapter: 871,
  },
  {
    owner: 'amande',
    field: 'relationships',
    shows: 'Mother and captain',
    episode: 859,
    chapter: 885,
  },
  {
    owner: 'amande',
    field: 'relationships',
    shows: 'Brother coordinating the pursuit',
    episode: 859,
    chapter: 885,
  },
] as const

describe('the re-sourced Whole Cake Island facts', () => {
  it.each(FACTS)(
    'opens $owner’s $field “$shows” at $episode/$chapter',
    ({ owner, field, shows, episode, chapter }) => {
      const first = archive
        .datedOf(recordIn(archive, owner), field)
        .find(({ value }) => JSON.stringify(value).includes(shows))

      expect(first?.gate).toMatchObject({
        revealedAtEpisode: episode,
        revealedAtChapter: chapter,
      })
    },
  )
})

type Step = [value: string, episode: number, chapter: number]

const STATUSES: [owner: string, steps: Step[]][] = [
  [
    'charlotte-opera',
    [
      ['alive', 806, 843],
      ['unknown', 844, 873],
    ],
  ],
  [
    'sheepshead',
    [
      ['unknown', 739, 795],
      ['alive', 772, 819],
      ['unknown', 774, 821],
    ],
  ],
]

describe('the re-sourced Whole Cake Island statuses', () => {
  it.each(STATUSES)('pins every status step $0 holds', (owner, steps) => {
    const pinned = archive
      .datedOf(recordIn(archive, owner), 'status')
      .map(({ gate, value }) => [
        value,
        gate.revealedAtEpisode,
        gate.revealedAtChapter,
      ])

    expect(pinned).toStrictEqual(steps)
  })
})

const FAMILY = new Set([
  'Mother and captain',
  'Brother coordinating the pursuit',
])

interface Pair {
  revealedAtChapter: number
  revealedAtEpisode: number
}

function isBeforeTheFamily({
  revealedAtChapter,
  revealedAtEpisode,
}: Pair): boolean {
  return revealedAtEpisode < 859 || revealedAtChapter < 885
}

// Chapter 885 confirms Amande as one of the Charlotte family: no card calls
// Big Mom her mother, or Mont-d’Or her brother, before it.
describe('Amande’s family cards', () => {
  it('never show before episode 859 and chapter 885', () => {
    const early = archive
      .datedOf(recordIn(archive, 'amande'), 'relationships')
      .filter(({ gate }) => isBeforeTheFamily(gate))
      .flatMap(({ value }) => value)
      .map(({ type }) => type.en)

    expect(early.length).toBeGreaterThan(0)
    expect(early.filter((type) => FAMILY.has(type))).toStrictEqual([])
  })
})
