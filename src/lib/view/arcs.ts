/**
 * What a page is allowed to know about the arcs (#1997): the shapes the
 * arcs' index and an arc's own page draw, beside the record shapes they
 * build on (`./records`).
 */

import type {
  CharacterView,
  ChronicleEntry,
  CoveredRecord,
  DocumentHead,
  PageUnit,
  RecordView,
  Slot,
  StorySubject,
} from '~/lib/view/records'

/**
 * Where an arc runs in the reader's unit, both ends inclusive: absolute
 * episodes, or chapters for a manga reader. No `last` for the last arc the
 * unit tells, which runs on.
 */
export interface ArcSpan {
  first: number
  last?: number
}

/**
 * An open arc as its tile draws it. No span when the reader's unit has none
 * for it.
 */
export interface ArcTileView extends RecordView {
  span?: ArcSpan
}

/**
 * An open arc as its page draws it: the tile, its saga and the sentence.
 * `saga` is `null` for a saga that holds the arc alone under its own name
 * (each of Hunter x Hunter's, and One Piece's Wano), as an index title is
 * (#2001).
 */
export interface ArcView extends ArcTileView {
  saga: null | string
  summary: string
}

/**
 * One saga's open arcs. `title` is `null` for a saga that holds a single arc
 * under its own name (each of Hunter x Hunter's), which would say it twice.
 * A title, as the places page's saga picks have (`SagaPick`), not a `name`:
 * a saga is no record, and is named once one of its arcs is open.
 */
export interface ArcSagaView {
  arcs: ArcTileView[]
  title: null | string
}

/**
 * The arcs' index: the open arcs saga by saga, in the reader's order, and
 * every covered arc in one list for one fog block, so no saga is named
 * before one of its arcs opens.
 */
export interface ArcIndexView {
  covered: CoveredRecord[]
  /**
   * The arc the reader's bookmark is in: the last open one. Absent with no
   * bookmark, which is in no arc.
   */
  current?: string
  /** How many arcs have a page, open or not, in the reader's source. */
  filed: number
  sagas: ArcSagaView[]
}

/**
 * What first appears in an open arc (#1998), each list the open entries in
 * the reader's order, and every covered entry of every list in one, for one
 * fog block. An entry counts in the reader's unit: a manga reader's list can
 * differ from an anime viewer's, as the stretches do. A record the reader's
 * source does not tell is in no list and no count.
 */
export interface ArcBands {
  covered: CoveredRecord[]
  /** The characters whose first appearance lies in the arc's stretch. */
  debuts: CharacterView[]
  /** The places filed under the arc; a season's, those first seen in it. */
  places: RecordView[]
  /**
   * The devil fruits (One Piece) or Nen abilities (Hunter x Hunter) first
   * named or shown in the stretch; none for a series that files neither.
   */
  powers: RecordView[]
  /** The chronicle stories told in the stretch, up to the bookmark (#1999). */
  stories: ArcStories
  /**
   * Drawn with no bookmark at the end of the demo, past the arc's own first
   * appearance where its header stands (#2043): the banner says how far.
   */
  demo?: true
}

/**
 * One story told in an arc: a chronicle entry, and every character whose
 * chronicle tells it. Stories several chronicles file at one gate under one
 * event key, or one English title without a key, are one event: the first one
 * filed is sent, with all of them. The key itself is never sent.
 */
export interface ArcStory extends ChronicleEntry {
  subjects: StorySubject[]
}

/**
 * The stories told in an open arc that the reader has reached, in story
 * order: the first few whole, and how many more the reader's button asks for
 * (`loadArcStories`). Only reached stories are counted: a story past the
 * bookmark is in neither, so this is no count of fog.
 */
export interface ArcStories {
  entries: ArcStory[]
  rest: number
}

/**
 * An arc's own page: the record, or its handle under fog. Its bands are sent
 * apart (`loadArcBands`, #2043).
 */
export interface ArcDetail extends PageUnit {
  slot: Slot<ArcView>
}

/** What an arc's page is sent: its head and the page. */
export interface ArcPage {
  detail: ArcDetail
  head: DocumentHead
}
