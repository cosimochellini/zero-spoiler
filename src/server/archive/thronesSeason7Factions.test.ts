import { describeStageTags, type TagPin } from '~/test/thronesTags'

/**
 * The house tags of stage 7 (#2573): season 7, episodes 61 to 67, the show's
 * alone, from the inventory's "Stage 7 tags"
 * (`docs/content-provenance/game-of-thrones-factions.md`). Chapter 344 only
 * orders each pin. The checks are shared by every stage (`describeStageTags`).
 */

/** Where a member leaves: current one count before, former from the pin. */
const LEAVES: TagPin[] = [
  // Euron kills her at sea, "Stormborn" (62).
  {
    id: 'obara-sand',
    faction: 'sand-snakes',
    episode: 62,
    chapter: 344,
    source: 'episode',
  },
  // She drinks the poison Jaime brings her, "The Queen's Justice" (63).
  {
    id: 'olenna-tyrell',
    faction: 'house-tyrell',
    episode: 63,
    chapter: 344,
    source: 'episode',
  },
  // He dies holding off the dead so that Jon escapes, "Beyond the Wall"
  // (66): both his memberships end there.
  {
    id: 'benjen-stark',
    faction: 'nights-watch',
    episode: 66,
    chapter: 344,
    source: 'episode',
  },
  {
    id: 'benjen-stark',
    faction: 'house-stark',
    episode: 66,
    chapter: 344,
    source: 'episode',
  },
]

/** Met as former members: on no list before, former from the pin. */
const MET_AS_FORMER: TagPin[] = [
  // Both open dead at "The Dragon and the Wolf" (67), each in a birth house.
  {
    id: 'lyanna-stark',
    faction: 'house-stark',
    episode: 67,
    chapter: 344,
    source: 'episode',
  },
  {
    id: 'rhaegar-targaryen',
    faction: 'house-targaryen',
    episode: 67,
    chapter: 344,
    source: 'episode',
  },
]

describeStageTags('the house tags of stage 7', {
  joins: [],
  leaves: LEAVES,
  metAsFormer: MET_AS_FORMER,
})
