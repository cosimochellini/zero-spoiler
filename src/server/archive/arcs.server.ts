import { byNumber, byValues } from 'sort-es'

import { arcTableOf, type PagedArc } from '~/data/arcs'
import { gateKey } from '~/data/reveal'
import type { Entity, FiledStory, SeriesArchive } from '~/data/types'
import type {
  ArcBands,
  ArcIndexView,
  ArcPage,
  ArcSagaView,
  ArcStory,
  ArcTileView,
  ArcView,
} from '~/lib/view/arcs'
import type { RecordView } from '~/lib/view/records'

import { characterName, CHRONICLE_OPEN, segmentsOf } from './chronicle.server'
import { debutsIn, firstIn, inSpan } from './debut.server'
import { handleOf } from './handle.server'
import type { HeadKeys } from './head.server'
import {
  characterOf,
  deferredOf,
  inlineFirst,
  recordOf,
} from './project.server'
import {
  atDemoEnd,
  bookmarkPosition,
  drawnAsList,
  type Reader,
} from './reader.server'
import { recordPage, type RecordPageOptions } from './recordPage.server'

/**
 * What the arcs' index and an arc's own page are allowed to know (#1997).
 * Every arc is gated as a record; the table of sagas and stretches is the
 * archive's (`arcTableOf`), so a page gates a few dozen arcs and walks
 * nothing else.
 */

/**
 * How many open tiles ship their drawings with them: a phone's first screen
 * and more. The rest come by id (`loadDrawings`).
 */
const INLINE_ARCS = 6

/**
 * How many tiles of an arc page's bands ship their drawings with them: the
 * debuts' first rows, and the first few of each other band. The rest come
 * by id (`loadDrawings`), where that call answers (`drawnAsList`).
 */
const INLINE_DEBUTS = 8
const INLINE_BAND = 3

/** What an arc's page calls itself, open and under fog. */
const ARC_HEAD: HeadKeys = {
  foggedDescription: 'arc.foggedDescription',
  foggedTitle: 'arc.foggedTitle',
  pageTitle: 'arc.pageTitle',
}

/** The paged arc behind an entity the table gave, which it always has. */
function pagedOf(entity: Entity, r: Reader): PagedArc {
  const paged = arcTableOf(r.archive).byId.get(entity.id)
  if (paged === undefined) {
    throw new Error(`${entity.id} has no arc page`)
  }
  return paged
}

/** An open arc's tile: the record and its span in the reader's unit. */
function tileOf(paged: PagedArc, r: Reader): ArcTileView {
  const span = paged.stretch[r.unit]
  return { ...recordOf(paged.arc, r), ...(span !== undefined && { span }) }
}

/** An open arc as its page draws it. */
function arcViewOf(paged: PagedArc, r: Reader): ArcView {
  return {
    ...tileOf(paged, r),
    saga: titleOf(paged, r),
    summary: paged.arc.summary[r.locale],
  }
}

/**
 * The arcs' index: the open arcs in the reader's order, saga by saga, and
 * every covered arc in one list. A saga is named only once one of its arcs
 * is open, and not at all when it holds a single arc under its own name.
 * Past the first few tiles the drawings are left for the page to ask for.
 * `undefined` for a reader with no arc at all, a book reader of Game of
 * Thrones, whose seasons are the show's (#2002): the route's 404.
 */
export function arcIndex(r: Reader): ArcIndexView | undefined {
  const { arcs } = arcTableOf(r.archive)
  if (arcs.length === 0) {
    return undefined
  }
  const { covered, open, total } = r.split(
    arcs.map(({ arc }) => arc),
    (arc) => pagedOf(arc, r),
  )
  const current = currentOf(open.at(-1), r)

  return {
    covered,
    ...(current !== undefined && { current }),
    filed: total,
    sagas: sagasOf(open, r),
  }
}

/**
 * The arc the bookmark stands in: the last open one, unless the bookmark is
 * past its end. A Game of Thrones reader in season 8, which has no page,
 * stands in none; an arc open to the end of the story holds anyone past its
 * start.
 */
function currentOf(last: PagedArc | undefined, r: Reader): string | undefined {
  const here = bookmarkPosition(r)
  if (here === null || last === undefined) {
    return undefined
  }
  const span = last.stretch[r.unit]
  return span === undefined || inSpan(span, here) ? last.arc.id : undefined
}

/**
 * The open arcs, run by run of the same saga, the drawings past the first
 * few left behind. A saga that holds a single arc under its own name is not
 * named apart from it.
 */
function sagasOf(open: PagedArc[], r: Reader): ArcSagaView[] {
  const sagas: (ArcSagaView & { saga: PagedArc['saga'] })[] = []
  for (const [at, paged] of open.entries()) {
    const tile = tileOf(paged, r)
    const sent = at < INLINE_ARCS ? tile : deferredOf(tile)
    const run = sagas.at(-1)
    if (run?.saga === paged.saga) {
      run.arcs.push(sent)
    } else {
      sagas.push({ arcs: [sent], saga: paged.saga, title: titleOf(paged, r) })
    }
  }
  return sagas.map(({ arcs, title }) => ({ arcs, title }))
}

/** An arc's saga's title, or `null` for a saga that is only that arc. */
function titleOf(paged: PagedArc, r: Reader): null | string {
  const name = paged.saga.name[r.locale]
  const alone = paged.sagaArcs === 1 && name === paged.arc.name[r.locale]
  return alone ? null : name
}

/**
 * An arc's page, or `undefined` for an id that is no arc with a page: the
 * route turns that into its 404. Its bands come apart (`arcBands`): with no
 * bookmark they are drawn at another point than the header (#2043).
 */
export function arcPage(id: string, r: Reader): ArcPage | undefined {
  const page = arcRecord(id, r)
  return page === undefined ? undefined : recordPage(page, r)
}

/**
 * An arc's page as its loader describes it, which its lift draws too
 * (`./peek.server`), or `undefined` for an id that is no arc with a page.
 */
export function arcRecord(
  id: string,
  r: Reader,
): RecordPageOptions<'arc', ArcView, object> | undefined {
  const paged = arcTableOf(r.archive).byId.get(id)
  return paged === undefined ? undefined : (
      {
        kind: 'arc',
        entity: paged.arc,
        head: ARC_HEAD,
        slot: () => arcViewOf(paged, r),
        open: () => ({}),
      }
    )
}

/**
 * An open arc's bands, or `undefined` for an id that is no arc with a page
 * or an arc the reader has not reached: a covered page has none, and "Show
 * anyway" lifts the header alone.
 *
 * Drawn for their own reader (`reads: 'band'`), which with a bookmark is the
 * page's. With none it stands at the demo's end once the demo has reached the
 * arc, so a visitor meets what first appears in it up to there, and the
 * bands say so (`demo`) for the banner; past the demo, at the arc's own first
 * appearance, as the header (owner, 2026-12-13, #2043). Either way the reader
 * sees the arc.
 */
export function arcBands(id: string, r: Reader): ArcBands | undefined {
  const paged = arcTableOf(r.archive).byId.get(id)
  if (paged === undefined || !r.sees(paged.arc)) {
    return undefined
  }

  return {
    ...bandsOf(paged, r),
    ...(atDemoEnd(paged.arc, r) && { demo: true as const }),
  }
}

/**
 * What first appears in an open arc (#1998), as the reader stands: the
 * characters whose first appearance lies in its stretch (`debutsIn`, the
 * query a record page's debut asks too), the places filed under it (a
 * season's: those first seen in it, #2002), and the fruits or abilities
 * first named or shown in the stretch, all counted in the reader's unit. Each list is split at the bookmark and the covered
 * entries of all three go to one fog block, in the reader's order. An arc
 * with no stretch in the reader's unit lists no debut and no power.
 *
 * ponytail: every request filters the copy's characters, places and powers
 * afresh. That projection is cheap (under 0.1 ms for Kakin at chapter 400,
 * 148 debuts); rendering the page dominates, about 0.03 ms a debut tile. Debuts
 * are not capped (owner, #1996). A lighter tile was measured and declined: its
 * class names and empty frame cost little CPU and nothing once compressed
 * (#2393). If a killed-request report (#1887) ever names this page, the upgrade
 * is the tail of the debuts on demand, its names still linked without
 * JavaScript.
 */
function bandsOf(paged: PagedArc, r: Reader): ArcBands {
  const span = paged.stretch[r.unit]
  const debuts = r.split(
    span === undefined ? [] : debutsIn(span, r),
    characterOf,
  )
  const places = r.split(placesIn(paged, r), recordOf)
  const powers = r.split(
    span === undefined ?
      []
    : firstIn(span, [...r.archive.fruits, ...r.archive.abilities], r),
    recordOf,
  )

  const stories = eventsIn(paged, r)
  const asList = drawnAsList(paged.arc, r)
  const drawn = <T extends RecordView>(open: T[], first: number): T[] =>
    asList ? inlineFirst(open, first) : open

  return {
    covered: [...debuts.covered, ...places.covered, ...powers.covered].toSorted(
      (a, b) => r.threshold(a) - r.threshold(b),
    ),
    debuts: drawn(debuts.open, INLINE_DEBUTS),
    places: drawn(places.open, INLINE_BAND),
    powers: drawn(powers.open, INLINE_BAND),
    stories: {
      entries: stories
        .slice(0, CHRONICLE_OPEN)
        .map((event) => arcStoryOf(event, r)),
      rest: Math.max(0, stories.length - CHRONICLE_OPEN),
    },
  }
}

/**
 * The places of an arc: those filed under it, or a season's, whose series
 * files places under no arc, those first seen in it (#2002).
 */
function placesIn(paged: PagedArc, r: Reader): Entity[] {
  if (paged.season !== true) {
    return r.archive.places.filter(
      (place) => r.archive.placeDossierOf(place)?.arc === paged.arc.id,
    )
  }
  const span = paged.stretch[r.unit]
  return span === undefined ? [] : firstIn(span, r.archive.places, r)
}

/** One event told in an arc: the story shown, and whose chronicles tell it. */
export interface ArcEvent {
  subjects: Entity[]
  told: FiledStory
}

/**
 * The stories told in an arc's stretch that the reader has reached (#1999),
 * in story order (the reader's unit, ties in the archive's order), each
 * event once. A story's date is its gate, the later of its own and its
 * subject's, so it opens here no sooner than on the character's page.
 *
 * Stories several chronicles file at the same gate under the same event key
 * (`Story.event`, #2046), or without one the same English title, are one event
 * (owner, #1999): the first in the archive's order is shown, with every
 * subject. The English title, so both locales merge the same stories; the
 * whole gate, so an event opens all at once. Covered stories are left out,
 * count and all, as on a character's page.
 *
 * ponytail: the copy's stories are filtered afresh on every request, under
 * 0.1 ms for the largest copy; only the stories sent are cut into links. A
 * per-copy table of each arc's events is the upgrade if a killed-request
 * report (#1887) names the page.
 */
function eventsIn(paged: PagedArc, r: Reader): ArcEvent[] {
  const span = paged.stretch[r.unit]
  if (span === undefined) {
    return []
  }
  const told = r.archive.stories.filter(
    ({ gate }) => r.sees(gate) && inSpan(span, r.threshold(gate)),
  )
  return inTellingOrder(eventsOf(told), r)
}

/**
 * Events by when the reader reaches them, ties in the order given. A series
 * with films opens many at once, a whole film or an episode that covers
 * several chapters: there the chapter breaks the tie, as the story runs.
 */
export function inTellingOrder(events: ArcEvent[], r: Reader): ArcEvent[] {
  const byChapter = r.archive.series.films !== undefined

  return events.toSorted(
    byValues([
      [({ told }) => r.threshold(told.gate), byNumber()],
      [({ told }) => (byChapter ? told.gate.revealedAtChapter : 0), byNumber()],
    ]),
  )
}

/**
 * Stories gathered into events, in the order given: one per gate (its film,
 * `source` and `untold` included) and event key, or English title where a
 * story has none, shown as the first one filed, its subjects in the order
 * filed. The one rule for what counts as one scene (#2244): the home page gathers its stories and ranks its
 * cast with it too (`./home.server`).
 */
export function eventsOf(stories: FiledStory[]): ArcEvent[] {
  const events: ArcEvent[] = []
  const byKey = new Map<string, ArcEvent>()
  for (const filed of stories) {
    const key = `${gateKey(filed.gate)}:${filed.story.event ?? filed.story.title.en}`
    const event = byKey.get(key)
    if (event === undefined) {
      const first = { subjects: [filed.character], told: filed }
      byKey.set(key, first)
      events.push(first)
    } else {
      event.subjects.push(filed.character)
    }
  }
  return events
}

/**
 * An event as the page prints it, in the reader's language, its markers
 * resolved as a character's chronicle resolves them. Its subjects come from
 * the reader's copy, which already names them as the reader's medium does
 * (`~/data/source`). The home page prints its events with it too.
 */
export function arcStoryOf({ subjects, told }: ArcEvent, r: Reader): ArcStory {
  return {
    ...told.gate,
    title: told.story.title[r.locale],
    body: segmentsOf(told.story.body[r.locale], characterName(r)),
    subjects: subjects.map(({ id, name }) => ({ id, name: name[r.locale] })),
  }
}

/**
 * The reached stories of an open arc its page left for the reader's button,
 * cut at the same bookmark. None for an id that is no arc with a page, or an
 * arc the reader has not reached: its page sends no stories either.
 */
export function arcStoriesRest(id: string, r: Reader): ArcStory[] {
  const paged = arcTableOf(r.archive).byId.get(id)

  return paged === undefined || !r.sees(paged.arc) ?
      []
    : eventsIn(paged, r)
        .slice(CHRONICLE_OPEN)
        .map((event) => arcStoryOf(event, r))
}

/**
 * Every id a page can leave a drawing behind for, for the sweep: the
 * records', then the seasons' pages' (#2002).
 */
export function drawnIds(archive: SeriesArchive): string[] {
  return [...archive.entities, ...(archive.seasonPages ?? [])].map(
    ({ id }) => id,
  )
}

/** Every handle an arc page can be asked to lift, for the sweep. */
export function arcHandles(archive: SeriesArchive): string[] {
  return drawnIds(archive).map((id) => handleOf(id, archive))
}
