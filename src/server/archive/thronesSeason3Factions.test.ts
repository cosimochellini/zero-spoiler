import { describeStageTags, type TagPin } from '~/test/thronesTags'

/**
 * The house tags of stage 3 (#2028): season 3 and _A Storm of Swords_ through
 * Arya XI, from the inventory's "Stage 3 tags"
 * (`docs/content-provenance/game-of-thrones-factions.md`). The checks are
 * shared by every stage (`describeStageTags`).
 */

/** Where a member joins: on no list before, current from the pin. */
const JOINS: TagPin[] = [
  { id: 'olenna-tyrell', faction: 'house-tyrell', episode: 22, chapter: 150 },
  { id: 'roslin-frey', faction: 'house-frey', episode: 26, chapter: 179 },
  // The show meets them a season later, at the same chapter.
  { id: 'oberyn-martell', faction: 'house-martell', episode: 31, chapter: 182 },
  // Oberyn's paramour: her text names House Martell (owner check).
  { id: 'ellaria-sand', faction: 'house-martell', episode: 32, chapter: 182 },
  // Only the show has him.
  {
    id: 'martyn-lannister',
    faction: 'house-lannister',
    episode: 23,
    chapter: 164,
    source: 'episode',
  },
  // Only the books have them.
  {
    id: 'megga-tyrell',
    faction: 'house-tyrell',
    episode: 22,
    chapter: 150,
    source: 'chapter',
  },
  {
    id: 'ryman-frey',
    faction: 'house-frey',
    episode: 29,
    chapter: 193,
    source: 'chapter',
  },
  {
    id: 'small-paul',
    faction: 'nights-watch',
    episode: 21,
    chapter: 144,
    source: 'chapter',
  },
  // A captain of Roose Bolton's men, whose text names the house.
  {
    id: 'steelshanks-walton',
    faction: 'house-bolton',
    episode: 27,
    chapter: 181,
    source: 'chapter',
  },
  // Robert's bastard, whose text names his father's house (owner check).
  {
    id: 'edric-storm',
    faction: 'house-baratheon',
    episode: 28,
    chapter: 180,
    source: 'chapter',
  },
]

/** Where a member leaves: current one count before, former from the pin. */
const LEAVES: TagPin[] = [
  // Their deaths at the Twins.
  { id: 'robb-stark', faction: 'house-stark', episode: 29, chapter: 195 },
  { id: 'catelyn-stark', faction: 'house-tully', episode: 29, chapter: 195 },
  // His death, in the show alone.
  {
    id: 'martyn-lannister',
    faction: 'house-lannister',
    episode: 25,
    chapter: 164,
    source: 'episode',
  },
  // His death beyond the Wall, in the books alone.
  {
    id: 'small-paul',
    faction: 'nights-watch',
    episode: 21,
    chapter: 162,
    source: 'chapter',
  },
  // Mutiny ends membership, as desertion does (owner, 2026-12-28): the show's
  // mutineer at Craster's Keep, and the books' own.
  {
    id: 'rast',
    faction: 'nights-watch',
    episode: 24,
    chapter: 177,
    source: 'episode',
  },
  {
    id: 'dirk',
    faction: 'nights-watch',
    episode: 24,
    chapter: 177,
    source: 'chapter',
  },
  // Of the Brotherhood Without Banners, in the books alone.
  {
    id: 'harwin',
    faction: 'house-stark',
    episode: 22,
    chapter: 161,
    source: 'chapter',
  },
]

/** Met dead: on no list before, former from their first entry. */
const MET_AS_FORMER: TagPin[] = [
  {
    id: 'aegon-frey',
    faction: 'house-frey',
    episode: 29,
    chapter: 195,
    source: 'chapter',
  },
]

describeStageTags('the house tags of stage 3', {
  joins: JOINS,
  leaves: LEAVES,
  metAsFormer: MET_AS_FORMER,
})
