/**
 * The third story (#2734): the chapter, the episode and the film each record
 * opens at, `null` where one has not told it.
 */
export const THIRD_RECORDS: [
  id: string,
  chapter: number,
  episode: null | number,
  film: null | number,
][] = [
  ['sirius-black', 1, null, 3],
  ['remus-lupin', 40, null, 3],
  ['sybill-trelawney', 41, null, 3],
]

/** Each dated step of its characters, and what it says. */
export const THIRD_STEPS: [
  id: string,
  field: 'affiliation' | 'role' | 'status',
  chapter: number,
  episode: null | number,
  film: null | number,
  told: string,
][] = [
  ['sirius-black', 'role', 1, null, 3, 'Wizard'],
  ['sirius-black', 'role', 1, null, null, 'Owner of a flying motorbike'],
  ['sirius-black', 'role', 38, null, 3, 'Prisoner escaped from Azkaban'],
  [
    'sirius-black',
    'role',
    45,
    null,
    3,
    'Harry’s godfather, escaped from Azkaban',
  ],
  [
    'sirius-black',
    'role',
    54,
    null,
    3,
    'Harry’s godfather, wanted for crimes he did not commit',
  ],
  ['sirius-black', 'affiliation', 1, null, 3, 'None known'],
  ['sirius-black', 'status', 1, null, 3, 'alive'],
  ['remus-lupin', 'role', 40, null, 3, 'Defence Against the Dark Arts teacher'],
  [
    'remus-lupin',
    'role',
    52,
    null,
    3,
    'Defence Against the Dark Arts teacher, and a werewolf',
  ],
  [
    'remus-lupin',
    'role',
    57,
    null,
    3,
    'Former Defence Against the Dark Arts teacher, and a werewolf',
  ],
  ['remus-lupin', 'affiliation', 40, null, 3, 'Hogwarts'],
  ['remus-lupin', 'affiliation', 57, null, 3, 'None. He has left Hogwarts'],
  ['remus-lupin', 'status', 40, null, 3, 'alive'],
  ['sybill-trelawney', 'affiliation', 41, null, 3, 'Hogwarts'],
  ['sybill-trelawney', 'status', 41, null, 3, 'alive'],
]

/** Its characters, whose cards and stories come with #2744 and #2745. */
export const THIRD_CAST = new Set([
  'sirius-black',
  'remus-lupin',
  'sybill-trelawney',
])
