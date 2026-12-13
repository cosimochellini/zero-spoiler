import { arcTableOf, type PagedArc } from '~/data/arcs'
import type { Entity } from '~/data/types'
import type { Source } from '~/lib/progress/spoiler'
import type {
  ArcBands,
  ArcIndexView,
  ArcPage,
  ArcSagaView,
  ArcTileView,
  ArcView,
} from '~/lib/view/arcs'
import type { RecordView } from '~/lib/view/records'

import { debutsIn, firstIn } from './debut.server'
import { entityForHandle } from './handle.server'
import { headFor, type HeadKeys } from './head.server'
import { characterOf, deferredOf, recordOf } from './project.server'
import { pageUnit, type Reader } from './reader.server'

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
 * by id (`loadDrawings`).
 */
const INLINE_DEBUTS = 8
const INLINE_BAND = 3

/** What an arc's page calls itself, open and under fog. */
const ARC_HEAD: HeadKeys = {
  foggedDescription: 'arc.foggedDescription',
  foggedTitle: 'arc.foggedTitle',
  pageTitle: 'arc.pageTitle',
}

/** The unit a reader's spans are counted in: a season reader's is episodes. */
function unitOf(r: Reader): Source {
  return r.mode === 'chapter' ? 'chapter' : 'episode'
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
  const span = paged.stretch[unitOf(r)]
  return { ...recordOf(paged.arc, r), ...(span !== undefined && { span }) }
}

/** An open arc as its page draws it. */
function arcViewOf(paged: PagedArc, r: Reader): ArcView {
  return {
    ...tileOf(paged, r),
    saga: paged.saga.name[r.locale],
    summary: paged.arc.summary[r.locale],
  }
}

/**
 * The arcs' index: the open arcs in the reader's order, saga by saga, and
 * every covered arc in one list. A saga is named only once one of its arcs
 * is open, and not at all when it holds a single arc under its own name.
 * Past the first few tiles the drawings are left for the page to ask for.
 */
export function arcIndex(r: Reader): ArcIndexView {
  const { arcs } = arcTableOf(r.archive)
  const { covered, open, total } = r.split(
    arcs.map(({ arc }) => arc),
    (arc) => pagedOf(arc, r),
  )
  const current = r.bookmark === null ? undefined : open.at(-1)?.arc.id

  return {
    covered,
    ...(current !== undefined && { current }),
    filed: total,
    sagas: sagasOf(open, r),
  }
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
 * route turns that into its 404. The head keeps the site's card: arcs have
 * no social pictures yet (#2038).
 */
export function arcPage(id: string, r: Reader): ArcPage | undefined {
  const paged = arcTableOf(r.archive).byId.get(id)
  if (paged === undefined) {
    return undefined
  }
  const { description, title } = headFor(paged.arc, ARC_HEAD, r)

  const slot = r.slot(paged.arc, () => arcViewOf(paged, r))

  return {
    head: { description, title },
    detail: {
      ...pageUnit(r),
      slot,
      ...(slot.open && { bands: bandsOf(paged, r) }),
    },
  }
}

/**
 * What first appears in an open arc (#1998), as the reader stands: the
 * characters whose first appearance lies in its stretch (`debutsIn`, the
 * query a record page's debut asks too), the places filed under it, and
 * the fruits or abilities first named or shown in the stretch, all counted
 * in the reader's unit. Each list is split at the bookmark and the covered
 * entries of all three go to one fog block, in the reader's order. An arc
 * with no stretch in the reader's unit lists no debut and no power.
 *
 * ponytail: every request filters the copy's characters, places and powers
 * afresh. That projection is cheap (under 0.1 ms for Kakin at chapter 400,
 * 148 debuts); rendering the page dominates, about 16 ms of wall time for
 * the same page on `vite preview`, against 13 ms for One Piece's characters
 * list. Debuts are not capped (owner, #1996). A per-copy table of members
 * (as `arcTableOf`) and a lighter tile are the upgrades if a killed-request
 * report (#1887) ever names this page.
 */
function bandsOf(paged: PagedArc, r: Reader): ArcBands {
  const span = paged.stretch[unitOf(r)]
  const debuts = r.split(
    span === undefined ? [] : debutsIn(span, r),
    characterOf,
  )
  const places = r.split(
    r.archive.places.filter(
      (place) => r.archive.placeDossierOf(place)?.arc === paged.arc.id,
    ),
    recordOf,
  )
  const powers = r.split(
    span === undefined ?
      []
    : firstIn(span, [...r.archive.fruits, ...r.archive.abilities], r),
    recordOf,
  )

  return {
    covered: [...debuts.covered, ...places.covered, ...powers.covered].toSorted(
      (a, b) => r.threshold(a) - r.threshold(b),
    ),
    debuts: inlineFirst(debuts.open, INLINE_DEBUTS),
    places: inlineFirst(places.open, INLINE_BAND),
    powers: inlineFirst(powers.open, INLINE_BAND),
  }
}

/** A band's tiles, the drawings past the first few left for the page to ask for. */
function inlineFirst<T extends RecordView>(open: T[], inline: number): T[] {
  return open.map((tile, at) => (at < inline ? tile : deferredOf(tile)))
}

/**
 * An arc, as its page draws it, lifted from under the fog by hand. A handle
 * that stands for anything else answers nothing.
 */
export function peekArc(handle: string, r: Reader): ArcView | undefined {
  const entity = entityForHandle(handle, r.archive)
  const paged =
    entity === undefined ? undefined : arcTableOf(r.archive).byId.get(entity.id)
  return paged === undefined ? undefined : arcViewOf(paged, r)
}
