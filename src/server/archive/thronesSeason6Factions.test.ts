import { describeStageTags, type TagPin } from '~/test/thronesTags'

/**
 * The house tags of stage 6 (#2031): season 6 and _A Dance with Dragons_,
 * from the inventory's "Stage 6 tags"
 * (`docs/content-provenance/game-of-thrones-factions.md`). The checks are
 * shared by every stage (`describeStageTags`).
 */

/** Where a member joins: on no list before, current from the pin. */
const JOINS: TagPin[] = [
  // Only the books have them.
  {
    id: 'robert-strong',
    faction: 'kingsguard',
    episode: 50,
    chapter: 337,
    source: 'chapter',
  },
  // A wildling who swears his vows north of the Wall.
  {
    id: 'leathers',
    faction: 'nights-watch',
    episode: 56,
    chapter: 311,
    source: 'chapter',
  },
  {
    id: 'quentyn-martell',
    faction: 'house-martell',
    episode: 51,
    chapter: 278,
    source: 'chapter',
  },
  {
    id: 'harry-strickland',
    faction: 'golden-company',
    episode: 59,
    chapter: 333,
    source: 'chapter',
  },
  // Only the show has him: the Boltons' maester, whose text names the house.
  {
    id: 'wolkan',
    faction: 'house-bolton',
    episode: 51,
    chapter: 344,
    source: 'episode',
  },
  // She stays a Sand Snake when the women take Dorne. Stage 5 (#2030) tags
  // her gate, 44, which this pin then follows.
  {
    id: 'obara-sand',
    faction: 'sand-snakes',
    episode: 53,
    chapter: 344,
    source: 'episode',
  },
]

/** Where a member leaves: current one count before, former from the pin. */
const LEAVES: TagPin[] = [
  // Jon's watch is ended, in the show alone: back from the dead at 52, he
  // leaves the Night's Watch at 53.
  {
    id: 'jon-snow',
    faction: 'nights-watch',
    episode: 53,
    chapter: 344,
    source: 'episode',
  },
  // The brothers who stab Jon, hanged in the show alone (owner,
  // 2026-12-29: the mutiny itself ends no membership).
  {
    id: 'alliser-thorne',
    faction: 'nights-watch',
    episode: 53,
    chapter: 344,
    source: 'episode',
  },
  {
    id: 'bowen-marsh',
    faction: 'nights-watch',
    episode: 53,
    chapter: 344,
    source: 'episode',
  },
  {
    id: 'othell-yarwyck',
    faction: 'nights-watch',
    episode: 53,
    chapter: 344,
    source: 'episode',
  },
  // Out of the Kingsguard, in the show alone; he keeps House Lannister.
  {
    id: 'jaime-lannister',
    faction: 'kingsguard',
    episode: 56,
    chapter: 344,
    source: 'episode',
  },
  // Ellaria's text names Dorne alone once she takes it.
  {
    id: 'ellaria-sand',
    faction: 'house-martell',
    episode: 53,
    chapter: 344,
    source: 'episode',
  },
  // A text that says he has left.
  {
    id: 'wolkan',
    faction: 'house-bolton',
    episode: 59,
    chapter: 344,
    source: 'episode',
  },
  // Their deaths, in the show alone.
  {
    id: 'balon-greyjoy',
    faction: 'house-greyjoy',
    episode: 52,
    chapter: 189,
    source: 'episode',
  },
  {
    id: 'roose-bolton',
    faction: 'house-bolton',
    episode: 52,
    chapter: 344,
    source: 'episode',
  },
  {
    id: 'osha',
    faction: 'house-stark',
    episode: 54,
    chapter: 344,
    source: 'episode',
  },
  {
    id: 'hodor',
    faction: 'house-stark',
    episode: 55,
    chapter: 344,
    source: 'episode',
  },
  {
    id: 'brynden-tully',
    faction: 'house-tully',
    episode: 58,
    chapter: 264,
    source: 'episode',
  },
  {
    id: 'rickon-stark',
    faction: 'house-stark',
    episode: 59,
    chapter: 344,
    source: 'episode',
  },
  {
    id: 'ramsay-snow',
    faction: 'house-bolton',
    episode: 59,
    chapter: 344,
    source: 'episode',
  },
  {
    id: 'margaery-tyrell',
    faction: 'house-tyrell',
    episode: 60,
    chapter: 344,
    source: 'episode',
  },
  {
    id: 'tommen-baratheon',
    faction: 'house-baratheon',
    episode: 60,
    chapter: 344,
    source: 'episode',
  },
  {
    id: 'walder-frey',
    faction: 'house-frey',
    episode: 60,
    chapter: 344,
    source: 'episode',
  },
  // His death in the epilogue, in both media.
  {
    id: 'kevan-lannister',
    faction: 'house-lannister',
    episode: 60,
    chapter: 344,
  },
  // Their deaths, in the books alone at this stage.
  {
    id: 'janos-slynt',
    faction: 'nights-watch',
    episode: 43,
    chapter: 279,
    source: 'chapter',
  },
  {
    id: 'little-walder-frey',
    faction: 'house-frey',
    episode: 50,
    chapter: 323,
    source: 'chapter',
  },
  {
    id: 'quentyn-martell',
    faction: 'house-martell',
    episode: 58,
    chapter: 342,
    source: 'chapter',
  },
]

/** Where a former member comes back: former before, current from the pin. */
const REJOINS: TagPin[] = [
  // Back from the dead at Castle Black, the show's alone, still a brother
  // by his text.
  {
    id: 'jon-snow',
    faction: 'nights-watch',
    episode: 52,
    chapter: 344,
    source: 'episode',
  },
  // House Stark again as he leaves the Watch; House Stark alone (owner,
  // 2026-12-28: a birth house never tells a later parentage).
  {
    id: 'jon-snow',
    faction: 'house-stark',
    episode: 53,
    chapter: 344,
    source: 'episode',
  },
]

describeStageTags('the house tags of stage 6', {
  joins: JOINS,
  leaves: LEAVES,
  // Lothar Frey and Walder Rivers, opened and killed at 60 in the show, are
  // books members since stage 3: `MEMBERS` pins them.
  metAsFormer: [],
  rejoins: REJOINS,
})
