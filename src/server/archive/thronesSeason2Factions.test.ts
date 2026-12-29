import { describeStageTags, type TagPin } from '~/test/thronesTags'

/**
 * The house tags of stage 2 (#2027): season 2 and _A Clash of Kings_, from
 * the inventory's "Stage 2 tags"
 * (`docs/content-provenance/game-of-thrones-factions.md`). The checks are
 * shared by every stage (`describeStageTags`).
 */

/** Where a member joins: on no list before, current from the pin. */
const JOINS: TagPin[] = [
  {
    id: 'stannis-baratheon',
    faction: 'house-baratheon',
    episode: 11,
    chapter: 74,
  },
  // Her house by marriage, in the books' prologue; the show meets her later.
  {
    id: 'selyse-baratheon',
    faction: 'house-baratheon',
    episode: 25,
    chapter: 74,
  },
  { id: 'asha-greyjoy', faction: 'house-greyjoy', episode: 12, chapter: 98 },
  { id: 'margaery-tyrell', faction: 'house-tyrell', episode: 13, chapter: 96 },
  { id: 'qhorin-halfhand', faction: 'nights-watch', episode: 15, chapter: 117 },
  { id: 'eddison-tollett', faction: 'nights-watch', episode: 20, chapter: 87 },
  // A wildling captive who now keeps the Stark boys (deferred from stage 1).
  { id: 'osha', faction: 'house-stark', episode: 16, chapter: 124 },
  // Records the show opens in later seasons, the books in this one.
  { id: 'ramsay-snow', faction: 'house-bolton', episode: 30, chapter: 140 },
  // Only the books have them.
  {
    id: 'cleos-frey',
    faction: 'house-frey',
    episode: 11,
    chapter: 81,
    source: 'chapter',
  },
  {
    id: 'jacelyn-bywater',
    faction: 'city-watch',
    episode: 12,
    chapter: 82,
    source: 'chapter',
  },
  // Named to the Kingsguard in Tyrion XI, in Preston Greenfield's and Boros
  // Blount's places. Balon's row was deferred from stage 1.
  {
    id: 'balon-swann',
    faction: 'kingsguard',
    episode: 18,
    chapter: 123,
    source: 'chapter',
  },
  {
    id: 'osmund-kettleblack',
    faction: 'kingsguard',
    episode: 18,
    chapter: 123,
    source: 'chapter',
  },
  // Filed with the ranks page's Kingsguard (#2507).
  {
    id: 'preston-greenfield',
    faction: 'kingsguard',
    episode: 12,
    chapter: 92,
    source: 'chapter',
  },
  {
    id: 'garlan-tyrell',
    faction: 'house-tyrell',
    episode: 20,
    chapter: 139,
    source: 'chapter',
  },
  // Only the show gives him the Watch; chapter 82 only orders it.
  {
    id: 'bronn',
    faction: 'city-watch',
    episode: 12,
    chapter: 82,
    source: 'episode',
  },
]

/** Where a member leaves: current one count before, former from the pin. */
const LEAVES: TagPin[] = [
  // Exiled to the Wall, a black brother only from his arrival (stage 4).
  { id: 'janos-slynt', faction: 'city-watch', episode: 12, chapter: 82 },
  // Tywin takes the Watch back from him, the show's alone.
  {
    id: 'bronn',
    faction: 'city-watch',
    episode: 20,
    chapter: 141,
    source: 'episode',
  },
  // Deaths.
  { id: 'yoren', faction: 'nights-watch', episode: 13, chapter: 93 },
  {
    id: 'renly-baratheon',
    faction: 'house-baratheon',
    episode: 15,
    chapter: 107,
  },
  { id: 'qhorin-halfhand', faction: 'nights-watch', episode: 20, chapter: 142 },
  { id: 'luwin', faction: 'house-stark', episode: 20, chapter: 143 },
  // He walks away from the Blackwater: "No allegiance".
  { id: 'sandor-clegane', faction: 'kingsguard', episode: 19, chapter: 136 },
  // Dismissed from the Kingsguard in the books alone: "House Blount".
  {
    id: 'boros-blount',
    faction: 'kingsguard',
    episode: 19,
    chapter: 123,
    source: 'chapter',
  },
]

/** Met as they leave: on no list before, former from their first entry. */
const MET_AS_FORMER: TagPin[] = [
  // Dead in the prologue that opens him, in both media.
  { id: 'cressen', faction: 'house-baratheon', episode: 11, chapter: 74 },
]

describeStageTags('the house tags of stage 2', {
  joins: JOINS,
  leaves: LEAVES,
  metAsFormer: MET_AS_FORMER,
})
