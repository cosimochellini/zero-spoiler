/** One medium's count, or `null` where that medium has not told it. */
type Count = null | number

/**
 * The wizarding world of the second story (#2679), by hand: the chapter, the
 * episode and the film each record opens at.
 */
export const WIZARDING_WORLD_RECORDS: [string, number, Count, Count][] = [
  ['james-potter', 1, 1, 1],
  ['lily-potter', 1, 1, 1],
  ['miranda-goshawk', 5, null, null],
  ['cornelius-fudge', 5, null, 2],
  ['madam-malkin', 5, 2, 1],
  ['bill-weasley', 6, 2, null],
  ['charlie-weasley', 6, 2, 1],
  ['mr-granger', 21, 2, 2],
  ['mrs-granger', 21, 2, 2],
  ['the-burrow', 20, 1, 2],
  ['flourish-and-blotts', 21, null, 1],
  ['quality-quidditch-supplies', 21, null, 1],
  ['mr-mason', 18, null, 2],
  ['mrs-mason', 18, null, 2],
  ['mafalda-hopkirk', 19, null, null],
  ['molly-weasley', 20, null, 2],
  ['arthur-weasley', 20, null, 2],
  ['lucius-malfoy', 20, null, 2],
  ['celestina-warbeck', 20, null, null],
  ['perkins', 20, null, null],
  ['mortlake', 20, null, null],
  ['mundungus-fletcher', 20, null, null],
  ['mr-borgin', 21, null, null],
  ['knockturn-alley', 21, null, 2],
  ['borgin-and-burkes', 21, null, 2],
  ['hetty-bayliss', 22, null, 2],
  ['angus-fleet', 22, null, 2],
  ['ogden', 23, null, null],
  ['gladys-gudgeon', 24, null, null],
  ['veronica-smethley', 24, null, null],
  ['madam-nettles', 25, null, null],
  ['warlock-prod', 25, null, null],
]

/** Each person's affiliation and state, which open with the record. */
export const WIZARDING_WORLD_FACTS: [string, string, string][] = [
  ['james-potter', 'The Potter family', 'deceased'],
  ['lily-potter', 'The Potter family', 'deceased'],
  ['miranda-goshawk', 'None known', 'unknown'],
  ['cornelius-fudge', 'Ministry of Magic', 'alive'],
  ['madam-malkin', 'Her shop in Diagon Alley', 'alive'],
  ['bill-weasley', 'The Weasley family', 'alive'],
  ['charlie-weasley', 'The Weasley family', 'alive'],
  ['mr-granger', 'The Granger family', 'alive'],
  ['mrs-granger', 'The Granger family', 'alive'],
  ['mr-mason', 'The Mason family', 'alive'],
  ['mrs-mason', 'The Mason family', 'alive'],
  ['mafalda-hopkirk', 'Ministry of Magic', 'alive'],
  ['molly-weasley', 'The Weasley family', 'alive'],
  ['arthur-weasley', 'Ministry of Magic', 'alive'],
  ['lucius-malfoy', 'The Malfoy family', 'alive'],
  ['celestina-warbeck', 'None known', 'alive'],
  ['perkins', 'Ministry of Magic', 'alive'],
  ['mortlake', 'None known', 'alive'],
  ['mundungus-fletcher', 'None known', 'alive'],
  ['mr-borgin', 'Borgin and Burkes', 'alive'],
  ['hetty-bayliss', 'None known', 'alive'],
  ['angus-fleet', 'None known', 'alive'],
  ['ogden', 'None known', 'unknown'],
  ['gladys-gudgeon', 'None known', 'alive'],
  ['veronica-smethley', 'None known', 'alive'],
  ['madam-nettles', 'None known', 'alive'],
  ['warlock-prod', 'None known', 'alive'],
]

/** Characters whose cards and stories come with #2687 and #2688. */
export const UNWRITTEN = new Set([
  'dobby',
  'gilderoy-lockhart',
  ...WIZARDING_WORLD_FACTS.map(([id]) => id),
])
