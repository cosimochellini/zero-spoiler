import type { Entity } from '~/data/types'
import type { Debuted } from '~/lib/view/debut'
import type { PlaceDetail, ShipDetail } from '~/lib/view/places'
import type {
  CharacterDetail,
  DocumentHead,
  FruitDetail,
  PageUnit,
  Slot,
} from '~/lib/view/records'

import { headFor, type HeadKeys } from './head.server'
import { pageUnit, type Reader } from './reader.server'

/**
 * A record's own page, of any kind: its head, its slot and what the page
 * shows beside the slot. The extras are built only once the reader sees the
 * record; under fog the page gets the covered defaults below, written once
 * here, so a loader cannot forget a guard or send a fact built off a gate it
 * did not check. A loader says only what an open page of its kind shows.
 */

/** What an open record page shows beside its slot, by kind of page. */
export interface Extras {
  ability: Debuted
  arc: object
  character: Debuted & Pick<CharacterDetail, 'chronicle' | 'facts' | 'log'>
  faction: object
  fruit: Debuted
    & Pick<FruitDetail, 'drawings' | 'history' | 'log' | 'saga' | 'sagaRail'>
  place: Debuted
    & Pick<PlaceDetail, 'chart' | 'drawings' | 'natives' | 'visits'>
  ship: Debuted & Pick<ShipDetail, 'drawings'>
}

/**
 * What a covered page gets instead of its extras: no debut, nothing placed,
 * drawn, dated or counted. Fresh objects on every call, so no request shares
 * an array with another and a serializer never sees one twice.
 */
export const COVERED: { [K in keyof Extras]: () => Extras[K] } = {
  ability: () => ({}),
  arc: () => ({}),
  faction: () => ({}),
  character: () => ({
    log: null,
    facts: { mode: 'facts' },
    chronicle: { mode: 'chronicle', entries: [], rest: 0 },
  }),
  fruit: () => ({ drawings: [], history: [], saga: null, sagaRail: [] }),
  place: () => ({ chart: null, drawings: [], visits: [], natives: [] }),
  ship: () => ({ drawings: [] }),
}

/** One record page, as its loader describes it. */
export interface RecordPageOptions<K extends keyof Extras, V, S> {
  entity: Entity
  head: HeadKeys
  kind: K
  /** What an open page of this kind shows beside its slot. */
  open: () => Extras[K]
  /**
   * What a covered page shows too: a place's index and total. Built only
   * when the page is drawn, never for its lift (`liftedSlot`).
   */
  shown?: () => S
  slot: (seen: Entity, r: Reader) => V
}

/** A record page's head and detail. */
export interface RecordPageResult<K extends keyof Extras, V, S> {
  detail: Extras[K] & PageUnit & S & { slot: Slot<V> }
  head: DocumentHead
}

/** A record page's head and detail, its extras guarded once. */
export function recordPage<
  K extends keyof Extras,
  V,
  S extends object = object,
>(page: RecordPageOptions<K, V, S>, r: Reader): RecordPageResult<K, V, S> {
  return {
    head: headFor(page.entity, page.head, r),
    // `Object.assign` skips a page with nothing shown, where a spread would
    // type the whole detail as perhaps without it.
    detail: Object.assign(
      { ...pageUnit(r), slot: r.slot(page.entity, page.slot) },
      page.shown?.(),
      r.sees(page.entity) ? page.open() : COVERED[page.kind](),
    ),
  }
}

/**
 * The page of a kind with no social pictures yet, an arc (#2038) or a faction
 * (#2005): its head keeps the site's card. `undefined`, for an id that files
 * no such page, stays so: the route turns it into its 404.
 */
export function cardlessPage<K extends keyof Extras, V>(
  page: RecordPageOptions<K, V, object> | undefined,
  r: Reader,
): RecordPageResult<K, V, object> | undefined {
  if (page === undefined) {
    return undefined
  }
  const { head, detail } = recordPage(page, r)

  return { head: { description: head.description, title: head.title }, detail }
}

/**
 * A record page's slot opened for its one record, as "Show anyway" lifts it:
 * the record as the page draws it, built from the page's own description,
 * and nothing else of the page. The reader lifting it has chosen to see it,
 * so it is drawn whatever the bookmark; no extras, no head.
 */
export function liftedSlot<K extends keyof Extras, V, S>(
  page: RecordPageOptions<K, V, S>,
  r: Reader,
): V {
  return page.slot(page.entity, r)
}
