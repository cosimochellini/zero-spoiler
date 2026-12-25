import type { Entity } from '~/data/types'

import { abilityRecord } from './abilities.server'
import { arcRecord } from './arcs.server'
import { factionRecord } from './factions.server'
import { fruitRecord } from './fruitPage.server'
import { entityForHandle } from './handle.server'
import { characterRecord } from './pages.server'
import { placeRecord, shipRecord } from './placePage.server'
import { characterOf, recordOf } from './project.server'
import type { Reader } from './reader.server'
import {
  type Extras,
  liftedSlot,
  type RecordPageOptions,
} from './recordPage.server'

/**
 * Trading a handle for the record it stands for.
 *
 * This is the reader lifting the fog by hand, which the site has always
 * offered; what has changed is that the record is no longer already in their
 * browser, so the curtain has to ask for it.
 *
 * Being honest about what this is: a script can walk every handle on a page
 * and rebuild the archive. That is not what the fog is for. It stops the
 * archive being one `curl` of a cacheable, crawlable static asset and makes
 * it a few hundred same-origin POSTs — logged, rate-limitable, and not
 * something a search engine index picks up on its own.
 *
 * A lift on a record's own page is that page's slot opened for its one
 * record, through the description the page's loader draws (`liftedSlot`):
 * it returns the record as its page draws it, so a lifted record and a
 * loaded one cannot drift, and a handle for a record of another kind answers
 * nothing, as an id of another kind is that page's 404. A tile or a crest
 * lifts as a row (`liftRow`), any record, as the list draws it. The bookmark
 * is still the reader's own: lifting the fog on a record is not moving the
 * bookmark, so a record drawn again later in the story is lifted as the
 * reader would see it, not as it stands at the end, and the records it
 * mentions keep their own fog.
 */

/**
 * A lift through a record page's description. The handle is read in the
 * reader's own copy (`liftReader` picked it, marked by source), never the
 * whole archive, and the record is described by id as its page describes it.
 */
function liftPage<K extends keyof Extras, V, S>(
  describe: (id: string, r: Reader) => RecordPageOptions<K, V, S> | undefined,
): (handle: string, r: Reader) => undefined | V {
  return (handle, r) => {
    const entity = entityForHandle(handle, r.archive)
    const page = entity === undefined ? undefined : describe(entity.id, r)
    return page === undefined ? undefined : liftedSlot(page, r)
  }
}

/** A lift of any record, as a list's row draws it. */
function liftRow<V>(
  project: (entity: Entity, r: Reader) => V,
): (handle: string, r: Reader) => undefined | V {
  return (handle, r) => {
    const entity = entityForHandle(handle, r.archive)
    return entity === undefined ? undefined : project(entity, r)
  }
}

/**
 * A character, as a crest or a tile draws it. Any record: the characters
 * page's shelves lift their arc heads through it too.
 */
export const peekCharacter = liftRow(characterOf)

/** Any record, as a small tile draws it. */
export const peekRecord = liftRow(recordOf)

/** A character, as their own page draws them, summary and all. */
export const peekDossier = liftPage(characterRecord)

/** A devil fruit, as its own page draws it. */
export const peekFruit = liftPage(fruitRecord)

/**
 * A place, as its own page draws it. The places map and index lift it too,
 * the whole port as on its own page.
 */
export const peekPort = liftPage(placeRecord)

/** A ship, as her own page draws her. */
export const peekShip = liftPage(shipRecord)

/** A Nen ability, as its own page draws it, with the users reached. */
export const peekAbility = liftPage(abilityRecord)

/** An arc, as its own page draws it. */
export const peekArc = liftPage(arcRecord)

/** A faction, as its own page draws it. */
export const peekFaction = liftPage(factionRecord)
