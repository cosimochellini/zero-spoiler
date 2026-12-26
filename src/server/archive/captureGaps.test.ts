import { byString } from 'sort-es'
import { describe, expect, it } from 'vitest'

import { recordIn } from '~/test/gates'
import { loadedSeries } from '~/test/series'

const { archive } = loadedSeries('one-piece')

/** Each status step as value, episode, chapter and the media that tell it. */
function statusOf(owner: string): (number | string)[][] {
  return archive
    .datedOf(recordIn(archive, owner), 'status')
    .map(({ gate, value }) => [
      value,
      gate.revealedAtEpisode,
      gate.revealedAtChapter,
      gate.source ?? 'both',
    ])
}

/**
 * Crocodile's seastone cage in Rain Dinners (#2160): all five fall in at
 * chapter 169, page 7, which episode 106 adapts, and Mr. 3's wax key opens it
 * at chapter 176, in episode 109.
 */
const CAGED = ['monkey-d-luffy', 'roronoa-zoro', 'nami', 'usopp', 'smoker']
const CAUGHT = ['captured', 106, 169, 'both']
const FREED = ['alive', 109, 176, 'both']

describe('the Rain Dinners cage', () => {
  it.each(CAGED)('holds %s from 106/169 to 109/176', (owner) => {
    const steps = statusOf(owner).filter(
      ([, episode]) => Number(episode) >= 100 && Number(episode) <= 115,
    )

    expect(steps).toStrictEqual([CAUGHT, FREED])
  })
})

describe('Buggy’s cage at Orange Town', () => {
  // Nami hands Luffy over at the end of chapter 9, episode 5. Zoro carries him
  // off still locked in; Mohji's lion breaks the cage in 12 / 6 (#2168).
  it('holds Luffy from 5/9 to 6/12', () => {
    const steps = statusOf('monkey-d-luffy').filter(
      ([, episode]) => Number(episode) < 100,
    )

    expect(steps).toStrictEqual([
      ['alive', 1, 1, 'both'],
      ['captured', 5, 9, 'both'],
      ['alive', 6, 12, 'both'],
    ])
  })
})

describe('Vivi at the casino', () => {
  // Miss All Sunday takes her to Crocodile in chapter 170, episode 106. She
  // gets out of the room in 174 / 108 (#2168).
  it('is held from 106/170 to 108/174', () => {
    const steps = statusOf('nefertari-vivi').filter(
      ([, episode]) => Number(episode) > 76 && Number(episode) < 1000,
    )

    expect(steps).toStrictEqual([
      ['captured', 106, 170, 'both'],
      ['alive', 108, 174, 'both'],
    ])
  })
})

describe('Ace’s release at Marineford', () => {
  // Luffy unlocks his cuffs with Mr. 3's wax key as the scaffold falls:
  // chapter 571, episode 480. He dies in 574 / 483 (#2168).
  it('frees him at 480/571, before his death', () => {
    expect(statusOf('portgas-d-ace')).toStrictEqual([
      ['alive', 95, 159, 'both'],
      ['imprisoned', 378, 486, 'both'],
      ['alive', 480, 571, 'both'],
      ['deceased', 483, 574, 'both'],
    ])
  })
})

describe('Luffy in the Udon mine', () => {
  // Kaido has him locked up in a cell in chapter 924, episode 916. Episode
  // 918 already shows him at hard labour; chapter 926 shows it from page 10.
  // The prisoners take the mine in chapter 949, episode 949 (#2235).
  it('is captured, then imprisoned, until the mine falls', () => {
    const steps = statusOf('monkey-d-luffy').filter(
      ([, episode]) => Number(episode) > 843 && Number(episode) < 1070,
    )

    expect(steps).toStrictEqual([
      ['captured', 916, 924, 'both'],
      ['imprisoned', 918, 926, 'both'],
      ['alive', 949, 949, 'both'],
    ])
  })
})

describe('the holds at Whole Cake Island and Onigashima', () => {
  // The army takes Luffy and Nami at the end of chapter 846, episode 811, and
  // Jinbe burns their book in 852 / 819. Galette binds Luffy, Sanji and Reiju
  // in 871 / 842 and the chateau falls in 872 / 843. The homies hold Nami and
  // Carrot from 985 / 993 to 987 / 996 (#2256).
  const LIBRARY = [
    ['captured', 811, 846, 'both'],
    ['alive', 819, 852, 'both'],
  ]
  const ROOF = [
    ['captured', 842, 871, 'both'],
    ['alive', 843, 872, 'both'],
  ]
  const HOMIES = [
    ['captured', 993, 985, 'both'],
    ['alive', 996, 987, 'both'],
  ]

  it.each([
    { owner: 'monkey-d-luffy', held: [...LIBRARY, ...ROOF] },
    { owner: 'nami', held: [...LIBRARY, ...HOMIES] },
    { owner: 'sanji', held: ROOF },
  ])('holds $owner, and frees them each time', ({ held, owner }) => {
    const steps = statusOf(owner).filter(
      ([, episode]) => Number(episode) > 700 && Number(episode) < 1000,
    )

    expect(steps.slice(0, held.length)).toStrictEqual(held)
  })
})

describe('the prisoners of Thriller Bark', () => {
  // Zombies carry Nami, Usopp and Chopper off in a coffin in chapter 451,
  // episode 344, and drop it in the same chapter, episode 345. The General
  // Zombies take Luffy in 452 / 346, and 453 / 347 tells that Sanji and Zoro
  // are held too. Usopp wakes all three on the Sunny in 458 / 353 (#2312).
  const COFFIN = [
    ['captured', 344, 451, 'both'],
    ['alive', 345, 451, 'both'],
  ]
  // Absalom carries Nami off in chapter 457, episode 351. Sanji has her from
  // 463 / 358 and beats him off in 464 / 359; he takes her again in 469 / 364
  // and she knocks him out in 471 / 366 (#2294).
  const ABSALOM = [
    ['captured', 351, 457, 'both'],
    ['alive', 359, 464, 'both'],
    ['captured', 364, 469, 'both'],
    ['alive', 366, 471, 'both'],
  ]
  const VANISHED = [
    ['captured', 347, 453, 'both'],
    ['alive', 353, 458, 'both'],
  ]

  it.each([
    { owner: 'nami', held: [...COFFIN, ...ABSALOM] },
    { owner: 'usopp', held: COFFIN },
    { owner: 'tony-tony-chopper', held: COFFIN },
    {
      owner: 'monkey-d-luffy',
      held: [
        ['captured', 346, 452, 'both'],
        ['alive', 353, 458, 'both'],
      ],
    },
    { owner: 'sanji', held: VANISHED },
    { owner: 'roronoa-zoro', held: VANISHED },
  ])('holds $owner, then frees them', ({ held, owner }) => {
    const steps = statusOf(owner).filter(
      ([, episode]) => Number(episode) > 109 && Number(episode) < 580,
    )

    expect(steps).toStrictEqual(held)
  })
})

describe('the prisoners of Totto Land', () => {
  // Brûlée shows Chopper in her mirror in chapter 836, episode 797, and he is
  // out in 849 / 815. Big Mom holds Brook from 853 / 820 to 855 / 823.
  // Perospero's candy binds the Vinsmokes in 864 / 834 and Sanji breaks it in
  // 865 / 835 (#2294).
  const TABLE = [
    ['captured', 834, 864, 'both'],
    ['alive', 835, 865, 'both'],
  ]

  it.each([
    {
      owner: 'tony-tony-chopper',
      held: [
        ['captured', 797, 836, 'both'],
        ['alive', 815, 849, 'both'],
      ],
    },
    {
      owner: 'brook',
      held: [
        ['captured', 820, 853, 'both'],
        ['alive', 823, 855, 'both'],
      ],
    },
  ])('holds $owner, then frees them', ({ held, owner }) => {
    const steps = statusOf(owner).filter(
      ([, episode]) => Number(episode) > 700 && Number(episode) < 1000,
    )

    expect(steps).toStrictEqual(held)
  })

  // The galette holds Reiju until 819, so the table starts after it.
  it.each([
    { owner: 'vinsmoke-judge', held: TABLE },
    { owner: 'vinsmoke-reiju', held: TABLE },
    { owner: 'vinsmoke-ichiji', held: TABLE },
    { owner: 'vinsmoke-niji', held: TABLE },
    { owner: 'vinsmoke-yonji', held: TABLE },
  ])('binds $owner at the table', ({ held, owner }) => {
    const steps = statusOf(owner).filter(
      ([, episode]) => Number(episode) > 819 && Number(episode) < 842,
    )

    expect(steps).toStrictEqual(held)
  })
})

describe('the prisoners of Punk Hazard', () => {
  // Gassed on the Sunny in chapter 656, episode 580, and out of the cell in
  // 657 / 582. Rock and Scotch hold Nami from 666 / 592 to 667 / 593. The cage
  // holds six from 673 / 599 to 677 / 603 (#2294).
  const CELL = [
    ['captured', 580, 656, 'both'],
    ['alive', 582, 657, 'both'],
  ]
  const BROTHERS = [
    ['captured', 592, 666, 'both'],
    ['alive', 593, 667, 'both'],
  ]
  const CAGE = [
    ['captured', 599, 673, 'both'],
    ['alive', 603, 677, 'both'],
  ]

  it.each([
    { owner: 'nami', held: [...CELL, ...BROTHERS] },
    {
      owner: 'sanji',
      held: [
        ...CELL,
        ['captured', 640, 712, 'both'],
        ['alive', 641, 712, 'both'],
      ],
    },
    { owner: 'tony-tony-chopper', held: CELL },
    { owner: 'franky', held: [...CELL, ...CAGE] },
    { owner: 'monkey-d-luffy', held: CAGE },
    { owner: 'nico-robin', held: CAGE },
    {
      owner: 'trafalgar-law',
      held: [
        ...CAGE,
        // Doflamingo takes him to the palace in chapter 730, episode 662, and
        // Pica throws him out of it in 745 / 680 (#2315).
        ['captured', 662, 730, 'both'],
        ['alive', 680, 745, 'both'],
      ],
    },
    { owner: 'smoker', held: CAGE },
    { owner: 'tashigi', held: CAGE },
  ])('holds $owner, then frees them', ({ held, owner }) => {
    const steps = statusOf(owner).filter(
      ([, episode]) => Number(episode) > 392 && Number(episode) < 700,
    )

    expect(steps).toStrictEqual(held)
  })
})

describe('the scenes several prisoners share', () => {
  // Each scene is one text, whoever's page it is on (#1999).
  it.each([
    {
      en: 'Into a coffin',
      at: [344, 451],
      owners: ['nami', 'usopp', 'tony-tony-chopper'],
    },
    {
      en: 'Two clumsy squirrels',
      at: [345, 451],
      owners: ['nami', 'usopp', 'tony-tony-chopper'],
    },
    {
      en: 'Gone one at a time',
      at: [347, 453],
      owners: ['sanji', 'roronoa-zoro'],
    },
    {
      en: 'A swordswoman with plenty of meat',
      at: [353, 458],
      owners: ['monkey-d-luffy', 'sanji', 'roronoa-zoro'],
    },
    {
      en: 'Gas on the Sunny',
      at: [580, 656],
      owners: ['nami', 'sanji', 'tony-tony-chopper', 'franky'],
    },
    {
      en: 'A head in the cell',
      at: [582, 657],
      owners: ['nami', 'sanji', 'tony-tony-chopper', 'franky'],
    },
    {
      en: 'Joker’s real name',
      at: [599, 673],
      owners: [
        'monkey-d-luffy',
        'nico-robin',
        'franky',
        'trafalgar-law',
        'smoker',
        'tashigi',
        'caesar-clown',
        'monet',
        'vergo',
      ],
    },
    {
      en: 'Ordinary chains',
      at: [603, 677],
      owners: [
        'monkey-d-luffy',
        'nico-robin',
        'franky',
        'trafalgar-law',
        'smoker',
        'tashigi',
      ],
    },
  ])('tells “$en” once, to all its owners', ({ at, en, owners }) => {
    const told = archive.stories.filter(({ story }) => story.title.en === en)

    expect(
      told.map(({ character }) => character.id).toSorted(byString()),
    ).toStrictEqual(owners.toSorted(byString()))
    const texts = new Set(told.map(({ story }) => story.body.en))
    expect(texts.size).toBe(1)
    for (const { gate } of told) {
      expect([gate.revealedAtEpisode, gate.revealedAtChapter]).toStrictEqual(at)
    }
  })
})

describe('Zoro at Shells Town', () => {
  // Tied to the post on Helmeppo's month-long terms from his gate, and off it
  // where Luffy brings back his swords: chapter 6, episode 3.
  it('opens imprisoned and is freed at 3/6', () => {
    expect(statusOf('roronoa-zoro').slice(0, 2)).toStrictEqual([
      ['imprisoned', 2, 3, 'both'],
      ['alive', 3, 6, 'both'],
    ])
  })
})

describe('the stories that tell a capture', () => {
  it.each([
    { owner: 'monkey-d-luffy', en: 'Handed over to Buggy', at: [5, 9] },
    { owner: 'monkey-d-luffy', en: 'The dog that ate the key', at: [6, 12] },
    { owner: 'nefertari-vivi', en: 'Taken to Crocodile', at: [106, 170] },
    { owner: 'nefertari-vivi', en: 'Out of the flooding room', at: [108, 174] },
    { owner: 'mr-3', en: 'A way out made of wax', at: [109, 176] },
    {
      owner: 'portgas-d-ace',
      en: 'A new name among the Seven',
      at: [378, 486],
    },
    { owner: 'portgas-d-ace', en: 'Out of the shackles', at: [480, 571] },
    { owner: 'portgas-d-ace', en: 'Side by side', at: [481, 572] },
    { owner: 'monkey-d-luffy', en: 'The VIP room is a trap', at: [106, 169] },
    { owner: 'monkey-d-luffy', en: 'The first punch at Kaido', at: [916, 924] },
    {
      owner: 'monkey-d-luffy',
      en: 'A dumpling for five blocks',
      at: [918, 926],
    },
    { owner: 'monkey-d-luffy', en: 'Udon falls', at: [949, 949] },
    { owner: 'roronoa-zoro', en: 'Locked in with a Marine', at: [106, 169] },
    { owner: 'nami', en: 'The guest Crocodile is waiting for', at: [106, 169] },
    { owner: 'usopp', en: 'Water, then a cage', at: [106, 169] },
    { owner: 'smoker', en: 'In the cage with the pirates', at: [106, 169] },
    { owner: 'smoker', en: 'Saved by a pirate', at: [109, 176] },
    { owner: 'monkey-d-luffy', en: 'Taken by the army', at: [811, 846] },
    { owner: 'nami', en: 'Taken by the army', at: [811, 846] },
    { owner: 'monkey-d-luffy', en: 'The Prisoner Library', at: [819, 852] },
    { owner: 'nami', en: 'The Prisoner Library', at: [819, 852] },
    { owner: 'jinbe', en: 'The Prisoner Library', at: [819, 852] },
    { owner: 'monkey-d-luffy', en: 'Held on the roof', at: [842, 871] },
    { owner: 'sanji', en: 'Held on the roof', at: [842, 871] },
    {
      owner: 'monkey-d-luffy',
      en: 'Out of the falling castle',
      at: [843, 872],
    },
    { owner: 'sanji', en: 'Out of the falling castle', at: [843, 872] },
    {
      owner: 'monkey-d-luffy',
      en: 'One suit of armour too many',
      at: [346, 452],
    },
    { owner: 'nami', en: 'Taken by the invisible man', at: [351, 457] },
    { owner: 'nami', en: 'In Sanji’s arms', at: [359, 464] },
    { owner: 'nami', en: 'Gone again', at: [364, 469] },
    { owner: 'nami', en: 'The wedding Lola interrupts', at: [366, 471] },
    { owner: 'nami', en: 'Taken in Franky’s body', at: [592, 666] },
    { owner: 'nami', en: 'Law in the way', at: [593, 667] },
    { owner: 'sanji', en: 'The assassin', at: [640, 712] },
    { owner: 'sanji', en: 'Violet’s memories', at: [641, 712] },
    // Violet hands over the map in chapter 713, episode 643: a chapter after
    // she frees him.
    { owner: 'violet', en: 'A map for Sanji', at: [643, 713] },
    { owner: 'trafalgar-law', en: 'Carried to the palace', at: [662, 730] },
    { owner: 'trafalgar-law', en: 'Thrown out with the rest', at: [680, 745] },
    { owner: 'tony-tony-chopper', en: 'Inside the mirror', at: [797, 836] },
    {
      owner: 'tony-tony-chopper',
      en: 'Prisoners in the Mirro-World',
      at: [815, 849],
    },
    { owner: 'brook', en: 'In Big Mom’s hands', at: [820, 853] },
    { owner: 'brook', en: 'Brook’s double', at: [823, 855] },
    { owner: 'brook', en: 'A copy in his skull', at: [824, 855] },
    { owner: 'nami', en: 'Caught', at: [993, 985] },
    { owner: 'nami', en: 'Free again', at: [996, 987] },
  ])('opens $owner’s “$en” at $at.0/$at.1', ({ at, en, owner }) => {
    const story = archive
      .datedOf(recordIn(archive, owner), 'chronicle')
      .find(({ value }) => value.title.en === en)

    expect(story?.gate).toStrictEqual({
      revealedAtEpisode: at[0],
      revealedAtChapter: at[1],
    })
  })
})

describe('Who’s-Who’s hideout', () => {
  // On the covers alone (#2448): the two are silhouettes at 1139 and shown
  // held at 1140. At 1145 Yamato has freed them.
  it.each(['ulti', 'page-one'])(
    'holds %s from chapter 1140 to 1145, never in the anime',
    (owner) => {
      expect(statusOf(owner).slice(1)).toStrictEqual([
        ['captured', 1180, 1140, 'chapter'],
        ['alive', 1180, 1145, 'chapter'],
      ])
    },
  )
})
