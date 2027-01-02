import { describe, expect, it } from 'vitest'

import { type Locale, LOCALES } from '~/i18n/locales'
import {
  casesOf,
  describeStageTags,
  standing,
  type TagPin,
} from '~/test/thronesTags'

/**
 * The house tags of stage 8 (#2659): season 8, episodes 68 to 73, the show's
 * alone, from the inventory's "Stage 8 tags"
 * (`docs/content-provenance/game-of-thrones-factions.md`). Chapter 344 only
 * orders each pin. The checks are shared by every stage (`describeStageTags`);
 * this stage also reads each change in both locales, and asks a reader of
 * the books at 344, who meets none of it.
 */

/** Where a member joins: on no list before, current from the pin. */
const JOINS: TagPin[] = [
  // His record opens with "House Lannister", "Winterfell" (68).
  {
    id: 'eddie',
    faction: 'house-lannister',
    episode: 68,
    chapter: 344,
    source: 'episode',
  },
  // Daenerys legitimizes him as a Baratheon, "The Last of the Starks" (71).
  {
    id: 'gendry',
    faction: 'house-baratheon',
    episode: 71,
    chapter: 344,
    source: 'episode',
  },
  // King Bran's Kingsguard, "The Iron Throne" (73): Brienne as its Lady
  // Commander, Podrick knighted into it.
  {
    id: 'brienne-of-tarth',
    faction: 'kingsguard',
    episode: 73,
    chapter: 344,
    source: 'episode',
  },
  {
    id: 'podrick-payne',
    faction: 'kingsguard',
    episode: 73,
    chapter: 344,
    source: 'episode',
  },
]

/** Where a member leaves: current one count before, former from the pin. */
const LEAVES: TagPin[] = [
  // The Battle of Winterfell, "The Long Night" (70).
  {
    id: 'theon-greyjoy',
    faction: 'house-greyjoy',
    episode: 70,
    chapter: 344,
    source: 'episode',
  },
  {
    id: 'eddison-tollett',
    faction: 'nights-watch',
    episode: 70,
    chapter: 344,
    source: 'episode',
  },
  // The fall of King's Landing, "The Bells" (72).
  {
    id: 'cersei-lannister',
    faction: 'house-lannister',
    episode: 72,
    chapter: 344,
    source: 'episode',
  },
  {
    id: 'jaime-lannister',
    faction: 'house-lannister',
    episode: 72,
    chapter: 344,
    source: 'episode',
  },
  {
    id: 'euron-greyjoy',
    faction: 'house-greyjoy',
    episode: 72,
    chapter: 344,
    source: 'episode',
  },
  {
    id: 'gregor-clegane',
    faction: 'kingsguard',
    episode: 72,
    chapter: 344,
    source: 'episode',
  },
  // "The Iron Throne" (73): Daenerys's death, and the three who leave a
  // side: Jon sent to the Night's Watch, Samwell made Grand Maester, Bronn
  // made Lord of Highgarden, the last two in King Bran's service.
  {
    id: 'daenerys-targaryen',
    faction: 'house-targaryen',
    episode: 73,
    chapter: 344,
    source: 'episode',
  },
  {
    id: 'jon-snow',
    faction: 'house-stark',
    episode: 73,
    chapter: 344,
    source: 'episode',
  },
  {
    id: 'samwell-tarly',
    faction: 'nights-watch',
    episode: 73,
    chapter: 344,
    source: 'episode',
  },
  {
    id: 'bronn',
    faction: 'house-lannister',
    episode: 73,
    chapter: 344,
    source: 'episode',
  },
]

/** Where a former member comes back: former before, current from the pin. */
const REJOINS: TagPin[] = [
  // He reaches Castle Black and dons the black again, "The Iron Throne" (73).
  {
    id: 'jon-snow',
    faction: 'nights-watch',
    episode: 73,
    chapter: 344,
    source: 'episode',
  },
]

describeStageTags('the house tags of stage 8', {
  joins: JOINS,
  leaves: LEAVES,
  metAsFormer: [],
  rejoins: REJOINS,
})

/**
 * Where each changed member stands for a reader of the books at chapter 344,
 * the books' end, from the books' own story: no season-8 change reaches it.
 */
const AT_CHAPTER_344: [string, string, 'current' | 'former' | null][] = [
  // No books record, or no books membership.
  ['eddie', 'house-lannister', null],
  ['gendry', 'house-baratheon', null],
  ['brienne-of-tarth', 'kingsguard', null],
  ['podrick-payne', 'kingsguard', null],
  ['gregor-clegane', 'kingsguard', null],
  // Alive, or not known dead, where the books stop.
  ['theon-greyjoy', 'house-greyjoy', 'current'],
  ['eddison-tollett', 'nights-watch', 'current'],
  ['cersei-lannister', 'house-lannister', 'current'],
  ['jaime-lannister', 'house-lannister', 'current'],
  ['euron-greyjoy', 'house-greyjoy', 'current'],
  ['daenerys-targaryen', 'house-targaryen', 'current'],
  ['samwell-tarly', 'nights-watch', 'current'],
  // The books' Jon left House Stark for the Watch at chapter 20 and never
  // left the Watch; Bronn's books side became House Stokeworth at 262.
  ['jon-snow', 'house-stark', 'former'],
  ['jon-snow', 'nights-watch', 'current'],
  ['bronn', 'house-lannister', 'former'],
]

/** A row, and the locale it is read in. */
type InLocale<T> = T & { locale: Locale }

/** A row once for each locale. */
function inLocales<T extends object>(row: T): InLocale<T>[] {
  return LOCALES.map((locale) => ({ ...row, locale }))
}

describe('the house tags of stage 8, in each locale and in the books', () => {
  const expectations = {
    joins: [null, 'current'],
    leaves: ['current', 'former'],
    rejoins: ['former', 'current'],
  } as const
  const rows = (
    [
      ['joins', JOINS],
      ['leaves', LEAVES],
      ['rejoins', REJOINS],
    ] as const
  ).flatMap(([kind, pins]) =>
    casesOf(pins).flatMap((side) => inLocales({ ...side, kind })),
  )

  it.each(rows)(
    'show $id on $faction as the $kind table says at $unit $gate in $locale',
    ({ before, faction, id, kind, locale, reached }) => {
      const [was, is] = expectations[kind]

      expect(standing({ faction, id }, before, locale)).toBe(was)
      expect(standing({ faction, id }, reached, locale)).toBe(is)
    },
  )

  it.each(
    AT_CHAPTER_344.flatMap(([id, faction, expected]) =>
      inLocales({ expected, faction, id }),
    ),
  )(
    'leave $id on $faction as the books have it at chapter 344 in $locale',
    ({ expected, faction, id, locale }) => {
      expect(
        standing({ faction, id }, { mode: 'chapter', chapter: 344 }, locale),
      ).toBe(expected)
    },
  )
})
