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
    'beasts-pirates': true,
    'bellamy-pirates': true,
    'big-mom-pirates': true,
    'black-cat-pirates': true,
    'black-drum-kingdom': true,
    'blackbeard-pirates': true,
    'bliking-pirates': true,
    'buggy-pirates': true,
    'buggys-delivery': true,
    'caribou-pirates': true,
    'cp0': true,
    'cp9': true,
    'cross-guild': true,
    'donquixote-pirates': true,
    'drum-kingdom': true,
    'emperors': true,
    'five-elders': true,
    'flying-pirates': true,
    'foxy-pirates': true,
    'franky-family': true,
    'galley-la': true,
    'giant-warrior-pirates': true,
    'gods-army': true,
    'independent': true,
    'knights-of-god': true,
    'kozuki-family': true,
    'krieg-pirates': true,
    'kuja-pirates': true,
    'kurozumi-family': true,
    'marines': true,
    'masira-pirates': true,
    'nefertari-family': true,
    'new-fish-man-pirates': true,
    'nine-red-scabbards': true,
    'ninja-pirate-mink-samurai-alliance': true,
    'punk-hazard-laboratory': true,
    'red-hair-pirates': true,
    'revolutionary-army': true,
    'roger-pirates': true,
    'rolling-pirates': true,
    'rumbar-pirates': true,
    'ryugu-kingdom': true,
    'saruyama-alliance': true,
    'scholars-of-ohara': true,
    'shandia': true,
    'shoujou-pirates': true,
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
    'usopp-pirates': true,
    'warlords': true,
    'white-berets': true,
    'whitebeard-pirates': true,
    'world-government': true,
  } satisfies Record<Faction, true>),
)
