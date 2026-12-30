import { describeStageTags, type TagPin } from '~/test/thronesTags'

/**
 * The house tags of stage 1 (#2026): season 1 and _A Game of Thrones_, from
 * the inventory's "Stage 1 tags"
 * (`docs/content-provenance/game-of-thrones-factions.md`). The checks are
 * shared by every stage (`describeStageTags`).
 */

/** Where a member joins: on no list before, current from the pin. */
const JOINS: TagPin[] = [
  { id: 'eddard-stark', faction: 'house-stark', episode: 1, chapter: 2 },
  // Her house by marriage: the story calls her Catelyn Stark.
  { id: 'catelyn-stark', faction: 'house-stark', episode: 1, chapter: 3 },
  {
    id: 'robert-baratheon',
    faction: 'house-baratheon',
    episode: 1,
    chapter: 5,
  },
  // The house opens with him (a lowered gate).
  { id: 'theon-greyjoy', faction: 'house-greyjoy', episode: 1, chapter: 2 },
  {
    id: 'daenerys-targaryen',
    faction: 'house-targaryen',
    episode: 1,
    chapter: 4,
  },
  { id: 'jaime-lannister', faction: 'kingsguard', episode: 1, chapter: 5 },
  // Birth houses (owner, 2026-12-28): Jaime's from his gate, Benjen's too.
  { id: 'jaime-lannister', faction: 'house-lannister', episode: 1, chapter: 5 },
  { id: 'benjen-stark', faction: 'house-stark', episode: 1, chapter: 6 },
  // Born Tullies, from House Tully's gate: an entry of its own for each.
  { id: 'catelyn-stark', faction: 'house-tully', episode: 6, chapter: 8 },
  { id: 'lysa-arryn', faction: 'house-tully', episode: 6, chapter: 35 },
  // Born a Targaryen, once he tells Jon so.
  { id: 'aemon', faction: 'house-targaryen', episode: 9, chapter: 61 },
  // Sworn at the Wall: he leaves House Stark at the same pin.
  { id: 'jon-snow', faction: 'nights-watch', episode: 3, chapter: 20 },
  { id: 'janos-slynt', faction: 'city-watch', episode: 4, chapter: 28 },
  { id: 'lysa-arryn', faction: 'house-arryn', episode: 5, chapter: 35 },
  { id: 'loras-tyrell', faction: 'house-tyrell', episode: 5, chapter: 30 },
  // A sellsword with no house until he takes Tyrion's side.
  { id: 'bronn', faction: 'house-lannister', episode: 6, chapter: 41 },
  // From the Hound to a white cloak.
  { id: 'sandor-clegane', faction: 'kingsguard', episode: 8, chapter: 58 },
  { id: 'walder-frey', faction: 'house-frey', episode: 9, chapter: 60 },
  // Records the show opens in later seasons, the books in the first.
  { id: 'roose-bolton', faction: 'house-bolton', episode: 14, chapter: 54 },
  { id: 'boros-blount', faction: 'kingsguard', episode: 19, chapter: 34 },
  { id: 'edmure-tully', faction: 'house-tully', episode: 23, chapter: 72 },
  // Only the books have him.
  {
    id: 'harwin',
    faction: 'house-stark',
    episode: 1,
    chapter: 2,
    source: 'chapter',
  },
]

/** Where a member leaves: current one count before, former from the pin. */
const LEAVES: TagPin[] = [
  { id: 'jon-snow', faction: 'house-stark', episode: 3, chapter: 20 },
  // Dismissed from the Kingsguard: "Formerly of the Kingsguard".
  { id: 'barristan-selmy', faction: 'kingsguard', episode: 8, chapter: 58 },
  { id: 'sandor-clegane', faction: 'house-lannister', episode: 8, chapter: 58 },
  // His death.
  { id: 'eddard-stark', faction: 'house-stark', episode: 9, chapter: 66 },
]

/** Met as deserters: on no list before, former from their first entry. */
const MET_AS_FORMER: TagPin[] = [
  { id: 'stiv', faction: 'nights-watch', episode: 6, chapter: 38 },
  { id: 'wallen', faction: 'nights-watch', episode: 6, chapter: 38 },
]

describeStageTags('the house tags of stage 1', {
  joins: JOINS,
  leaves: LEAVES,
  metAsFormer: MET_AS_FORMER,
})
