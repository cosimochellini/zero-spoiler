import { describeStageTags, type TagPin } from '~/test/thronesTags'

/**
 * The house tags of stage 5 (#2030): season 5 and _A Feast for Crows_, from
 * the inventory's "Stage 5 tags"
 * (`docs/content-provenance/game-of-thrones-factions.md`). The checks are
 * shared by every stage (`describeStageTags`).
 */

/** Where a member joins: on no list before, current from the pin. */
const JOINS: TagPin[] = [
  // Sworn to the Faith Militant, keeping his birth house.
  {
    id: 'lancel-lannister',
    faction: 'faith-militant',
    episode: 44,
    chapter: 262,
  },
  { id: 'doran-martell', faction: 'house-martell', episode: 44, chapter: 228 },
  { id: 'areo-hotah', faction: 'house-martell', episode: 46, chapter: 228 },
  // Oberyn's eldest bastard daughter, whose text names the Sand Snakes
  // beside the house (owner, 2026-12-29).
  { id: 'obara-sand', faction: 'sand-snakes', episode: 44, chapter: 228 },
  // A wife, with her husband's house and her own by birth.
  { id: 'walda-frey', faction: 'house-bolton', episode: 45, chapter: 304 },
  { id: 'walda-frey', faction: 'house-frey', episode: 45, chapter: 304 },
  // Told at its chapter, in stage 5; the show meets him a season later.
  { id: 'euron-greyjoy', faction: 'house-greyjoy', episode: 55, chapter: 244 },
  // Only the show has them.
  {
    id: 'olly',
    faction: 'nights-watch',
    episode: 43,
    chapter: 279,
    source: 'episode',
  },
  {
    id: 'denys-mallister',
    faction: 'nights-watch',
    episode: 42,
    chapter: 222,
    source: 'episode',
  },
  {
    id: 'trystane-martell',
    faction: 'house-martell',
    episode: 46,
    chapter: 247,
    source: 'episode',
  },
  // Only the books have them.
  {
    id: 'nymeria-sand',
    faction: 'sand-snakes',
    episode: 42,
    chapter: 228,
    source: 'chapter',
  },
  {
    id: 'arianne-martell',
    faction: 'house-martell',
    episode: 42,
    chapter: 228,
    source: 'chapter',
  },
  {
    id: 'genna-lannister',
    faction: 'house-lannister',
    episode: 57,
    chapter: 259,
    source: 'chapter',
  },
  {
    id: 'emmon-frey',
    faction: 'house-frey',
    episode: 57,
    chapter: 259,
    source: 'chapter',
  },
]

/** Where a member leaves: current one count before, former from the pin. */
const LEAVES: TagPin[] = [
  // His death at Castle Black, both his sides.
  { id: 'aemon', faction: 'nights-watch', episode: 47, chapter: 261 },
  { id: 'aemon', faction: 'house-targaryen', episode: 47, chapter: 261 },
  // Stabbed at Castle Black, the show's alone: the books leave him presumed
  // dead in the next stage. The brothers who stab him stay of the Watch
  // (owner, 2026-12-29).
  {
    id: 'jon-snow',
    faction: 'nights-watch',
    episode: 50,
    chapter: 341,
    source: 'episode',
  },
  // Beheaded by Jon, the show's alone; the books' Janos dies in the next
  // stage.
  {
    id: 'janos-slynt',
    faction: 'nights-watch',
    episode: 43,
    chapter: 279,
    source: 'episode',
  },
  // Her death at Winterfell, the show's alone, whose record she is.
  {
    id: 'myranda',
    faction: 'house-bolton',
    episode: 50,
    chapter: 323,
    source: 'episode',
  },
  // Their deaths, in the show alone.
  {
    id: 'shireen-baratheon',
    faction: 'house-baratheon',
    episode: 49,
    chapter: 344,
    source: 'episode',
  },
  {
    id: 'stannis-baratheon',
    faction: 'house-baratheon',
    episode: 50,
    chapter: 344,
    source: 'episode',
  },
  {
    id: 'meryn-trant',
    faction: 'kingsguard',
    episode: 50,
    chapter: 344,
    source: 'episode',
  },
  // His death in Dorne, in the books alone.
  {
    id: 'arys-oakheart',
    faction: 'kingsguard',
    episode: 8,
    chapter: 247,
    source: 'chapter',
  },
  // A deserter in Braavos, books only: "No allegiance".
  {
    id: 'dareon',
    faction: 'nights-watch',
    episode: 42,
    chapter: 252,
    source: 'chapter',
  },
  // Lord of Stokeworth in the books alone: "House Stokeworth".
  {
    id: 'bronn',
    faction: 'house-lannister',
    episode: 44,
    chapter: 262,
    source: 'chapter',
  },
]

describeStageTags('the house tags of stage 5', {
  joins: JOINS,
  leaves: LEAVES,
  metAsFormer: [],
})
