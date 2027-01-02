/**
 * The sixth story (#2852): the chapter, the episode and the film each record
 * opens at, `null` where one has not told it.
 */
export const SIXTH_RECORDS: [
  id: string,
  chapter: number,
  episode: null | number,
  film: null | number,
][] = [
  ['horace-slughorn', 136, null, 6],
  ['romilda-vane', 139, null, 6],
  ['cormac-mclaggen', 139, null, 6],
  ['merope-gaunt', 142, null, null],
  ['fenrir-greyback', 134, null, 6],
]

/** Each dated step of its characters, and what it says. */
export const SIXTH_STEPS: [
  id: string,
  field: 'affiliation' | 'role' | 'status',
  chapter: number,
  episode: null | number,
  film: null | number,
  told: string,
][] = [
  [
    'horace-slughorn',
    'role',
    136,
    null,
    6,
    'Retired teacher who agrees to go back to Hogwarts',
  ],
  ['horace-slughorn', 'role', 140, null, 6, 'Potions teacher'],
  ['horace-slughorn', 'affiliation', 136, null, 6, 'Hogwarts'],
  [
    'horace-slughorn',
    'affiliation',
    139,
    null,
    6,
    'Hogwarts, and the Slug Club',
  ],
  ['horace-slughorn', 'status', 136, null, 6, 'alive'],
  ['romilda-vane', 'role', 139, null, 6, 'Hogwarts student'],
  [
    'romilda-vane',
    'role',
    150,
    null,
    6,
    'Student whose love potion Ron took by mistake',
  ],
  ['romilda-vane', 'affiliation', 139, null, 6, 'Hogwarts'],
  ['romilda-vane', 'affiliation', 143, null, 6, 'Gryffindor'],
  ['romilda-vane', 'status', 139, null, 6, 'alive'],
  ['cormac-mclaggen', 'role', 139, null, 6, 'Hogwarts student'],
  [
    'cormac-mclaggen',
    'role',
    151,
    null,
    null,
    'Student who played as Gryffindor Keeper in Ron’s place',
  ],
  ['cormac-mclaggen', 'affiliation', 139, null, 6, 'The Slug Club'],
  [
    'cormac-mclaggen',
    'affiliation',
    143,
    null,
    6,
    'Gryffindor, and the Slug Club',
  ],
  ['cormac-mclaggen', 'status', 139, null, 6, 'alive'],
  [
    'merope-gaunt',
    'role',
    142,
    null,
    null,
    'Marvolo Gaunt’s daughter, and Lord Voldemort’s mother',
  ],
  [
    'merope-gaunt',
    'role',
    145,
    null,
    null,
    'Lord Voldemort’s mother, who died an hour after he was born',
  ],
  ['merope-gaunt', 'affiliation', 142, null, null, 'The Gaunt family'],
  ['merope-gaunt', 'status', 142, null, null, 'deceased'],
  ['fenrir-greyback', 'role', 134, null, 6, 'Follower of Lord Voldemort'],
  [
    'fenrir-greyback',
    'role',
    148,
    null,
    null,
    'Werewolf who serves Lord Voldemort, and who bit Remus Lupin',
  ],
  [
    'fenrir-greyback',
    'role',
    161,
    null,
    null,
    'Werewolf who wounded Bill Weasley',
  ],
  ['fenrir-greyback', 'affiliation', 134, null, 6, 'Lord Voldemort'],
  ['fenrir-greyback', 'status', 134, null, 6, 'alive'],
]

/** Its characters, whose cards and stories come with #2864 and #2865. */
export const SIXTH_CAST = new Set([
  'horace-slughorn',
  'romilda-vane',
  'cormac-mclaggen',
  'merope-gaunt',
  'fenrir-greyback',
])
