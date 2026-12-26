import type { Faction } from '~/lib/view/faction'
import type {
  CharacterView,
  CoveredRecord,
  DocumentHead,
  PageUnit,
  RecordView,
  Slot,
  WaypointView,
} from '~/lib/view/records'

/**
 * The factions' index (#2005): the open factions in the reader's order, the
 * covered ones, and how many there are either way.
 */
export interface FactionIndexView {
  covered: CoveredRecord[]
  filed: number
  open: RecordView[]
}

/** A faction's members at one bookmark, each list in the reader's order. */
export interface FactionMembers {
  covered: CoveredRecord[]
  current: CharacterView[]
  former: CharacterView[]
}

/** What stands under an open faction's stage: its members and its ranks. */
export interface FactionBands extends FactionMembers {
  /**
   * Drawn with no bookmark at the end of the demo, past the point the header
   * stands at, as an arc page's bands are (#2043).
   */
  demo?: true
  /** The reader's ranks page lists the faction, with a seat not under fog. */
  ranks?: true
}

/** What a faction's page is sent: its head, and the record or its handle. */
export interface FactionPage {
  detail: PageUnit & { slot: Slot<WaypointView> }
  head: DocumentHead
}

/**
 * Every faction, keyed so a faction added to the union does not compile until
 * it is listed here: the server prints a group only if it is one of these
 * (`~/server/archive/printed.server`).
 */
export const FACTIONS = new Set<string>(
  Object.keys({
    'alabasta-kingdom': true,
    'alabasta-rebel-army': true,
    'alvida-pirates': true,
    'arlong-pirates': true,
    'baroque-works': true,
    'barrels-pirates': true,
    'barto-club': true,
    'beasts-pirates': true,
    'beautiful-pirates': true,
    'bellamy-pirates': true,
    'big-mom-pirates': true,
    'black-cat-pirates': true,
    'black-drum-kingdom': true,
    'blackbeard-pirates': true,
    'bliking-pirates': true,
    'bluejam-pirates': true,
    'bonney-pirates': true,
    'buggy-pirates': true,
    'buggys-delivery': true,
    'caribou-pirates': true,
    'charlotte-family': true,
    'chinjao-family': true,
    'cp0': true,
    'cp8': true,
    'cp9': true,
    'cross-guild': true,
    'dadan-family': true,
    'davy-family': true,
    'donquixote-pirates': true,
    'drake-pirates': true,
    'dressrosa-kingdom': true,
    'drum-kingdom': true,
    'elbaph-royal-family': true,
    'emperors': true,
    'fallen-monk-pirates': true,
    'figarland-family': true,
    'fire-tank-pirates': true,
    'five-elders': true,
    'flying-pirates': true,
    'foxy-pirates': true,
    'franky-family': true,
    'funk-brothers': true,
    'galley-la': true,
    'germa-66': true,
    'giant-warrior-pirates': true,
    'goa-kingdom': true,
    'gods-army': true,
    'happo-navy': true,
    'hawkins-pirates': true,
    'heart-pirates': true,
    'hyogoro-family': true,
    'independent': true,
    'inuarashi-musketeers': true,
    'kid-pirates': true,
    'knights-of-god': true,
    'kozuki-family': true,
    'krieg-pirates': true,
    'kuja-pirates': true,
    'kuja-tribe': true,
    'kurozumi-family': true,
    'kyoshiro-family': true,
    'maelstrom-spider-pirates': true,
    'marines': true,
    'masira-pirates': true,
    'mokomo-dukedom': true,
    'mt-atama-thieves': true,
    'nefertari-family': true,
    'neo-mads': true,
    'new-fish-man-pirates': true,
    'new-giant-warrior-pirates': true,
    'nine-red-scabbards': true,
    'ninja-pirate-mink-samurai-alliance': true,
    'on-air-pirates': true,
    'orochi-oniwabanshu': true,
    'prodence-kingdom': true,
    'punk-hazard-laboratory': true,
    'red-hair-pirates': true,
    'revolutionary-army': true,
    'riku-family': true,
    'rocks-pirates': true,
    'roger-pirates': true,
    'rolling-pirates': true,
    'rosy-life-riders': true,
    'rumbar-pirates': true,
    'ryugu-kingdom': true,
    'saruyama-alliance': true,
    'scholars-of-ohara': true,
    'shandia': true,
    'sheeps-house': true,
    'shimotsuki-family': true,
    'shoujou-pirates': true,
    'sorbet-kingdom': true,
    'spade-pirates': true,
    'ssg': true,
    'straw-hat-grand-fleet': true,
    'straw-hat-pirates': true,
    'sun-pirates': true,
    'super-spot-billed-duck-squad': true,
    'supernovae': true,
    'sword': true,
    'thriller-bark-pirates': true,
    'thriller-bark-victims-association': true,
    'toms-workers': true,
    'tontatta': true,
    'underworld-emperors': true,
    'usopp-pirates': true,
    'vinsmoke-family': true,
    'walrus-school': true,
    'warlords': true,
    'whale-forest-guardians': true,
    'white-berets': true,
    'whitebeard-pirates': true,
    'world-government': true,
    'world-nobles': true,
    'xxx-gym-alliance': true,
    'yonta-maria-grand-fleet': true,
  } satisfies Record<Faction, true>),
)
