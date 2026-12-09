import type { Reveal } from '~/data/reveal'
import type { Gated } from '~/lib/progress/spoiler'
import type { AbilityNen, NenType } from '~/lib/view/facts'
import type { FillerKind } from '~/lib/view/filler'
import type { BodyKind } from '~/lib/view/power'
import type { FruitForm, FruitLook, Stroke } from '~/lib/view/records'

import type {
  Dated,
  Entity,
  LocalizedText,
  SeriesArchive,
  Timeline,
  Vocabulary,
} from './types'

/**
 * The features only some series have, as optional slices of their archive
 * (`SeriesArchive.features`): One Piece's devil fruits, ships, filler guide
 * and factions, Hunter x Hunter's Nen abilities, and both series' bodies of
 * power. A series' description says which it has
 * (`Series.features`, and the `fruit` and `ship` kinds), and a data test
 * holds the two together.
 *
 * The server is one for every series, so it reads an archive through
 * `withFeatures`, which fills a slice a series does not have with empty lists
 * and lookups that find nothing: a page of a feature the series lacks is
 * empty rather than a crash, and no series files a no-op of its own.
 */

/**
 * The dossier timelines of a feature: a bounty (One Piece's, in Berry) and the
 * devil fruits a character ate, by id rather than by name: one entry may carry
 * two, because one episode may say two. The name the page prints is the
 * fruit record's own, so the two can never drift. One Piece narrows the ids
 * to the fruits it files. Hunter x Hunter's Nen type opens only for a
 * character the story has shown using Nen, as `unknown` until the episode
 * and chapter that tell the type; a row that opened at the threshold would
 * say that a Nen user is coming. A Hunter x Hunter character's abilities
 * are ids of ability records, like the fruits: each user opens at the later
 * of its entry and the character, and a data test holds that no entry opens
 * before the ability it names.
 */
export interface FeatureTimelines {
  ability?: Timeline<string[]>
  bounty?: Timeline<number>
  devilFruit?: Timeline<string[]>
  nen?: Timeline<NenType>
}

/**
 * The log entry for a ship.
 *
 * Its own shape rather than a `PlaceDossier` with `form: 'ship'`. A ship lies
 * in no one sea and has no landmark to look for, so those words would be
 * wrong on it; and unlike a port, a ship has a story of its own, which is
 * what `fate` holds. The other fields obey the ship's threshold, like a
 * port's.
 */
export interface ShipDossier {
  /** Who made her, as a viewer at the threshold has been told it. */
  builder: LocalizedText
  /**
   * The place the crew receives her at: a `place` record's id, named
   * outright, because it opens no later than the ship (a data test holds it).
   */
  launched: string
  /** The log entry proper: two or three sentences, safe at the threshold. */
  log: LocalizedText
  /**
   * Where the ship stands, from her threshold on. The page prints the latest
   * entry the reader has reached, and the first entry is at the threshold,
   * so the row is there from the start and its arrival announces nothing.
   */
  fate: Timeline<LocalizedText>
  /**
   * The places she reaches, each with the episode and the chapter at which
   * she is there or coming in, as checked against the wiki. A place opens
   * no earlier than her arrival in either unit (a data test holds it):
   * opened sooner, the tile would tell a reader where she goes next. The
   * page shows only those the reader has reached, because a covered tile's
   * episode would say how long she lasts.
   */
  ports?: Arrival[]
}

/** A place a ship reaches, and when she is first there or coming in. */
export interface Arrival {
  chapter: number
  episode: number
  place: string
}

/**
 * A fruit drawn again, and what the new drawing shows: the real fruit, or
 * the power as an awakening changes it. The fruit's page names each drawing
 * by it; the first drawing is always the fruit and its power.
 */
export interface FruitRedrawing extends Dated<Stroke[]> {
  look: Exclude<FruitLook, 'power'>
}

/** An eater relation gated by the fact that names it. */
export interface Eater {
  entity: Entity
  gate: Gated
}

/** One numbered episode or unnumbered entry of an optional filler guide. */
export type FillerEntry = (
  { after: number; released: string } | { episode: number }
) & {
  chapter: number
  kind: FillerKind
  summary: LocalizedText
  title: LocalizedText
}

/** A named run of episodes in a filler guide. */
export interface FillerArc {
  first: number
  last: number
  name: LocalizedText
}

/** The devil fruits: the records, their kinds, their redrawings, their eaters. */
export interface FruitFeature {
  eatersOf: (id: string) => Eater[]
  fruitFormOf: (entity: Entity) => FruitForm | undefined
  /** A fruit's longer entry, frozen at its gate like the summary. */
  fruitLogOf: (entity: Entity) => LocalizedText | undefined
  fruitRedrawn: Record<string, FruitRedrawing[]>
  fruits: Entity[]
  fruitsOfForm: (form: FruitForm) => Entity[]
  getFruit: (id: string) => Entity | undefined
}

/**
 * Hunter x Hunter's Nen abilities: the records, the Nen type each was given
 * by its threshold (none when the story had not told it), and their users.
 */
export interface AbilityFeature {
  abilities: Entity[]
  abilityNenOf: (entity: Entity) => AbilityNen | undefined
  getAbility: (id: string) => Entity | undefined
  usersOf: (id: string) => Eater[]
}

/** The ships: the records and their log entries. */
export interface ShipFeature {
  getShip: (id: string) => Entity | undefined
  shipDossierOf: (entity: Entity) => ShipDossier | undefined
  ships: Entity[]
}

/** The filler guide, and the last episode it knows to have aired. */
export interface FillerFeature {
  filler: FillerEntry[]
  fillerArcs: FillerArc[]
  lastAired: number
}

/** The groups a character stands with for one reader, by the latest entry. */
export interface FactionFeature<V extends Vocabulary = Vocabulary> {
  factionsOf: (at: Reveal, owner: Entity) => undefined | V['group'][]
}

/**
 * A change of a seat's holder: the character who sits in it from then on, or
 * `null` once it is vacant. Always at a true chapter as well as an episode,
 * because a seat changing hands is the fact a chapter reader is waiting on.
 */
export interface Holding extends Dated<null | string> {
  chapter: number
}

/**
 * One version of what a body is, as the story tells it at that point: a short
 * text with no name in it, always at a true chapter as well as an episode.
 */
export interface Description extends Dated<LocalizedText> {
  chapter: number
}

/** One seat of a body: its title and who has held it. */
export interface Seat {
  /**
   * Holders in timeline order; the first entry is no earlier than the seat
   * (a data test holds it). The latest holding reached by its own gate, the
   * seat's and the body's decides the seat; the character's gate only
   * decides whether the holder is named, else the seat is fogged. So every
   * holding is dated where the story tells the change.
   */
  holders: Holding[]
  title: LocalizedText
  /**
   * When the story says the seat exists. A body's count is a fact too, so a
   * seat is counted from here; before its first holder opens it is a seat
   * with no one named in it.
   */
  told: Gated
}

/**
 * A group that holds power, gated at the chapter that first names it. Its id
 * is one of the series' groups (One Piece's `Faction`, Hunter x Hunter's
 * bodies), so a body and an affiliation tag never name the same group twice,
 * and the label printed is the group's own (`ListedSeries.groups`).
 */
export interface PowerBody<V extends Vocabulary = Vocabulary> extends Gated {
  /**
   * What the group is, under its name on the ranks page: one to three
   * versions, a new one only at a turning point that changes what the group
   * is (never a change of holder, which the seats show). The first opens
   * with the body; each opens at the later of the body's gate and its own,
   * and the reader sees the latest one reached, in their medium.
   */
  description: [Description, ...Description[]]
  /** When the story ends the body; its seats then stay as they stood. */
  ended?: Gated
  id: V['group']
  kind: BodyKind
  seats: Seat[]
}

/** The bodies of power, in the order the page lists them. */
export interface PowerFeature<V extends Vocabulary = Vocabulary> {
  bodies: PowerBody<V>[]
}

/** The feature slices a series has; the rest are left out. */
export interface Features<V extends Vocabulary = Vocabulary> {
  abilities?: AbilityFeature
  factions?: FactionFeature<V>
  filler?: FillerFeature
  fruits?: FruitFeature
  power?: PowerFeature<V>
  ships?: ShipFeature
}

/** An archive as the server reads it: its core, and every slice filled. */
export type ReaderArchive<V extends Vocabulary = Vocabulary> = AbilityFeature
  & FactionFeature<V>
  & FillerFeature
  & FruitFeature
  & Omit<SeriesArchive<V>, 'features'>
  & PowerFeature<V>
  & ShipFeature

const none = (): undefined => undefined
const empty = (): never[] => []

/**
 * An archive with every feature slice it lacks filled with nothing: no fruits,
 * no ships, no filler guide (aired to the series' last episode), no factions,
 * no bodies of power, no abilities.
 */
export function withFeatures<V extends Vocabulary>(
  archive: SeriesArchive<V>,
): ReaderArchive<V> {
  const { features, ...core } = archive

  return {
    ...core,
    ...(features.fruits ?? {
      eatersOf: empty,
      fruitFormOf: none,
      fruitLogOf: none,
      fruitRedrawn: {},
      fruits: [],
      fruitsOfForm: empty,
      getFruit: none,
    }),
    ...(features.ships ?? { getShip: none, shipDossierOf: none, ships: [] }),
    ...(features.filler ?? {
      filler: [],
      fillerArcs: [],
      lastAired: core.series.episodeCeiling,
    }),
    ...(features.factions ?? { factionsOf: none }),
    ...(features.power ?? { bodies: [] }),
    ...(features.abilities ?? {
      abilities: [],
      abilityNenOf: none,
      getAbility: none,
      usersOf: empty,
    }),
  }
}
