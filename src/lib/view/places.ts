/**
 * What a place's own page is allowed to know. Apart from `./records` only
 * for that file's length; the same seam, and the same rule: a place the
 * reader has not reached is its slot's handle and thresholds, and nothing
 * on this page places, names or draws it.
 */

import type { Gated } from '~/lib/progress/spoiler'
import type { ChartPoint } from '~/lib/view/chart'
import type { Debuted } from '~/lib/view/debut'
import type { MapPoint, MapRect, MapRegionView } from '~/lib/view/map'
import type {
  CoveredRecord,
  PageUnit,
  PlaceWordsView,
  PortView,
  RecordView,
  Searchable,
  ShipView,
  Slot,
  Stroke,
} from '~/lib/view/records'

/**
 * One stop the reader has reached, as the places page's chart and index draw
 * it: where it sits, and what the index groups, filters and searches it by.
 * Its sentence, facts and log are its own page's.
 */
export interface StopView extends RecordView, Searchable {
  /** Where it sits on the sea chart; `null` for a record not a place. */
  chart: ChartPoint | null
  /** Its form, one of the series' own words (`PlaceWords`). */
  form: string
  /** The saga it is filed under, by its place in route order, from 1. */
  saga: number
  /** Its region, one of the series' own words: a sea in One Piece. */
  sea: string
}

/** A saga the index can filter by: its place in route order, and its name. */
export interface SagaPick {
  number: number
  title: string
}

/** The places page. */
export interface PlacesView {
  /** The stops past the bookmark: a number and an episode each. */
  covered: CoveredRecord[]
  filed: number
  /** The stops the reader has reached, in their order. */
  open: StopView[]
  /**
   * The regions the open stops open on the world map, named, with their
   * outlines, for a series whose world takes its regions from the server
   * (`regionShapesFor` on its archive): those and no other. Absent for One
   * Piece, whose regions are its world's own.
   */
  regions?: MapRegionView[]
  /** The sagas the open stops are filed under, in route order. */
  sagas: SagaPick[]
  /** The ships the reader has reached, in their order. */
  ships: ShipView[]
  /**
   * One Piece's: the names of the seas the open stops open on the chart
   * (`regionsFor`), and of no other (#993); absent for a series that labels
   * its words itself.
   */
  seas?: Partial<Record<string, string>>
  /**
   * The labels of the words the open stops use, for a series that labels
   * its words itself; absent for One Piece.
   */
  words?: PlaceWordsView
}

/**
 * A region's own page (#1921): the region alone on the map, its reached
 * places named there, and the places list under it. Sent only once the
 * reader has reached a place filed under the region, in their own medium;
 * before that the page is not found, as for an id no region has.
 */
export interface RegionView {
  /**
   * The stretch of the world the map frames, in the world's box: the
   * region's outline and its places with a margin, worked out on the
   * server from the outline it sends.
   */
  crop: MapRect
  /** The reached places filed under the region, in the reader's order. */
  open: StopView[]
  /** The region, named, with its outline: the only one the page draws. */
  region: MapRegionView
  /** The sagas its open places are filed under, in route order. */
  sagas: SagaPick[]
  /** The labels of its open places' words, as on the places page. */
  words?: PlaceWordsView
}

/** One stop the reader has reached, as a place's map draws it. */
export interface RouteStopView {
  at: ChartPoint
  id: string
  /** Its name, written beside it: every stop on the route is open. */
  name: string
  /** Its sea, which opens a region of the chart; `null` with no dossier. */
  sea: null | string
  /** The saga it is filed under, by its place in route order, from 1. */
  saga: number
  /** Which of the reached ships sailed here (`sailedBy`); `null` for none. */
  ship: null | number
}

/** A name written only where the map is wide (`PlaceMapNames`). */
export interface WideName {
  wide?: true
}

/**
 * A place's name on a place's map: how far its middle stands off its stop's
 * point, in pixels at a 16 px root. The words are the stop's, in `route`.
 */
export interface PlaceNameView extends WideName {
  id: string
  x: number
  y: number
}

/** A region's name on a place's map; the words are in `regions`. */
export interface RegionNameView extends WideName {
  at: MapPoint
  id: string
}

/** The name of the place a map's page is about. */
export interface OwnNameView {
  /** Its spot off its dot, with a line to it; absent beside the dot. */
  at?: MapPoint
  /** The edge of a narrow map it is set along. */
  edge: 'bottom' | 'top'
  lines: string[]
  /** How wide it is on one line, in pixels at a 16 px root. */
  width: number
  x: number
  y: number
}

/** The names on a routeless map's stretch, and where each stands (#2402). */
export interface PlaceNamesView {
  own: OwnNameView
  places: PlaceNameView[]
  regions: RegionNameView[]
}

/**
 * The stretch of the sea chart a place's page draws: the route the reader
 * has sailed, cropped around this place. Only open stops have a point, so
 * a stop past the bookmark is one of the tail's dots, spaced evenly as on
 * the places page, and never where it lies.
 */
export interface PlaceChartView {
  /** How many stops are under fog: the dots on the tail. */
  fogged: number
  /** This place's index in `route`. */
  here: number
  /**
   * The names the map writes, chosen by the server (`placeNames.server`);
   * absent for a world with a route, which names every stop.
   */
  names?: PlaceNamesView
  /**
   * The regions the reached stops open, with their outlines, for a series
   * whose world takes its regions from the server, those the page's frame
   * shows alone (#2394); absent for One Piece.
   */
  regions?: MapRegionView[]
  /**
   * The stops the reader has reached, in their order: every one on a route,
   * and on a world with none those the page's frame shows (#2394).
   */
  route: RouteStopView[]
}

/**
 * One drawing a place has had, from its gate on: the first at the place's
 * own thresholds, each redrawing at the later of its own and the place's.
 */
export interface PlaceDrawing extends Gated {
  strokes: Stroke[]
}

/**
 * One time the story comes back to a place, from its gate on: the episode
 * and the chapter that show it, and a line on what brings it back.
 */
export interface VisitView extends Gated {
  note: string
}

/** A place's own page. */
export interface PlaceDetail extends Debuted, PageUnit {
  /** The map around the place; `null` while the place is under fog. */
  chart: null | PlaceChartView
  /**
   * Every drawing of the place the reader has reached, oldest first; the
   * last is the one the plate draws. Empty under fog and while only the
   * first is reached, so a drawing past the bookmark is never sent.
   */
  drawings: PlaceDrawing[]
  /** Zero-based, in the reader's order; the page prints it plus one. */
  index: number
  /**
   * The characters who come from the place, in the reader's order: only
   * those the reader has met whose origin entry naming it they have reached.
   * Empty under fog, and nobody past the bookmark is sent, not even counted.
   */
  natives: RecordView[]
  slot: Slot<PortView>
  total: number
  /**
   * Every later visit the reader has reached, oldest first. Empty under fog,
   * and a visit past the bookmark is never sent.
   */
  visits: VisitView[]
}

/**
 * A ship's own page: her entry and her drawings. No map: a ship is not a
 * stop.
 */
export interface ShipDetail extends Debuted, PageUnit {
  /** As a place's: every drawing reached, oldest first; empty under fog. */
  drawings: PlaceDrawing[]
  slot: Slot<ShipView>
}
