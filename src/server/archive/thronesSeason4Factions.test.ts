import { describeStageTags, type TagPin } from '~/test/thronesTags'

/**
 * The house tags of stage 4 (#2029): season 4 and _A Storm of Swords_ from
 * Tyrion VI to the epilogue, from the inventory's "Stage 4 tags"
 * (`docs/content-provenance/game-of-thrones-factions.md`). The checks are
 * shared by every stage (`describeStageTags`).
 */

/** Where a member joins: on no list before, current from the pin. */
const JOINS: TagPin[] = [
  // Of the Night's Watch from his arrival at the Wall, formerly of the City
  // Watch.
  { id: 'janos-slynt', faction: 'nights-watch', episode: 31, chapter: 213 },
  // Only the show has her: she rides out from the Dreadfort with Ramsay.
  {
    id: 'myranda',
    faction: 'house-bolton',
    episode: 32,
    chapter: 284,
    source: 'episode',
  },
  // Only the books have him: at the choosing of the Lord Commander.
  {
    id: 'cotter-pyke',
    faction: 'nights-watch',
    episode: 40,
    chapter: 222,
    source: 'chapter',
  },
  // A stage 2 correction (independent verifier): named to Joffrey's
  // Kingsguard in the books alone, keeping his birth house.
  {
    id: 'loras-tyrell',
    faction: 'kingsguard',
    episode: 20,
    chapter: 139,
    source: 'chapter',
  },
]

/** Where a member leaves: current one count before, former from the pin. */
const LEAVES: TagPin[] = [
  // Their deaths, in both media.
  {
    id: 'joffrey-baratheon',
    faction: 'house-baratheon',
    episode: 32,
    chapter: 204,
  },
  { id: 'lysa-arryn', faction: 'house-arryn', episode: 37, chapter: 224 },
  { id: 'lysa-arryn', faction: 'house-tully', episode: 37, chapter: 224 },
  {
    id: 'tywin-lannister',
    faction: 'house-lannister',
    episode: 40,
    chapter: 221,
  },
  // At Castle Black, the show's alone: the books' Grenn lives.
  {
    id: 'grenn',
    faction: 'nights-watch',
    episode: 39,
    chapter: 199,
    source: 'episode',
  },
  // Holding the gate at Castle Black, in the books alone, whose record he is.
  {
    id: 'donal-noye',
    faction: 'nights-watch',
    episode: 39,
    chapter: 208,
    source: 'chapter',
  },
  // The books' Rast, never a mutineer, dies a brother.
  {
    id: 'rast',
    faction: 'nights-watch',
    episode: 35,
    chapter: 199,
    source: 'chapter',
  },
]

/** Met dead: on no list before, former from their first entry. */
const MET_AS_FORMER: TagPin[] = [
  // Mutiny ends membership, as desertion does (owner, 2026-12-28): he opens
  // as the mutineers' leader, in the show alone.
  {
    id: 'karl-tanner',
    faction: 'nights-watch',
    episode: 34,
    chapter: 276,
    source: 'episode',
  },
]

describeStageTags('the house tags of stage 4', {
  joins: JOINS,
  leaves: LEAVES,
  metAsFormer: MET_AS_FORMER,
})
