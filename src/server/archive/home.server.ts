import { byNumber, byValue } from 'sort-es'

import { arcTableOf } from '~/data/arcs'
import type { Entity } from '~/data/types'
import type { Bookmark } from '~/lib/progress/episode'
import { markedIds } from '~/lib/prose/markers'
import type { HomeView, LandingView } from '~/lib/view/records'

import {
  type ArcEvent,
  arcStoryOf,
  eventsOf,
  inTellingOrder,
} from './arcs.server'
import { fillerAheadOf } from './fillerCountdown.server'
import { onboardingPage } from './onboarding.server'
import { characterOf, waypointOf } from './project.server'
import type { Reader } from './reader.server'

/**
 * The home page, assembled from the archive. A plain function like the rest
 * of `pages.server.ts`, and kept apart from it only for length: the wrapper
 * in `~/server/api.ts` reads the bookmark from the request and hands it in.
 */

/** One row of crests on a wide screen. */
const CAST_COUNT = 6

/**
 * The landing page. A visitor with no bookmark gets the onboarding, and so
 * does one on a trial point, with the dial standing at it: a trial is for
 * opening other pages, and the landing is where it is saved. A reader with a
 * bookmark gets the home page at their point.
 */
export function landingPage(r: Reader, trial: Bookmark): LandingView {
  const { bookmark } = r

  return bookmark === null || trial !== null ?
      { onboarding: onboardingPage(trial, r) }
    : { home: homePage(r) }
}

/**
 * The home page: the arc the reader is in, the stories concluded in it so
 * far, and the arc's leads those stories name most (`~/data/series/one-piece/leads`).
 * A scene several chronicles tell is one story with every owner, gathered as
 * the arc's page gathers it (`eventsOf` in `./arcs.server`, #2245).
 *
 * The arc is the last one that opens at or before the bookmark, in the
 * reader's own unit; where two open on the same threshold the later one in
 * route order wins, which is the arc proper rather than the saga around it.
 * The stories are gated on when they conclude and on their subject, both in
 * the one gate `~/data/series/one-piece/dated` gives each: a story names only characters met
 * by then (the data tests hold it), and a subject the reader has not met is
 * not on the page at all — Shiki's Impel Down
 * story is episode 425, but his chapter is 962.
 *
 * An episode or season reader with filler in their next few episodes is
 * also warned of it (`./fillerCountdown.server`).
 */
export function homePage(r: Reader): HomeView {
  const { bookmark } = r

  if (bookmark === null) {
    throw new Error('A home page requires a bookmark')
  }
  const [saga, ...earlier] = reachedArcs(r)
  const previous = earlier[0]

  // Floored and ordered in the reader's own unit: a manga reader's arc starts
  // at its chapter, and the stories since are the ones concluded since then.
  // Gathered before the order is reversed, so the telling shown and the order
  // of its owners are the arc page's.
  const since = (floor: Entity): ArcEvent[] => {
    const reached = r.archive.stories.filter(
      (s) => r.sees(s.gate) && r.threshold(s.gate) >= r.threshold(floor),
    )
    return inTellingOrder(eventsOf(reached), r).toReversed()
  }

  const { shown, told } = latestTold([saga, ...earlier], since)
  const before = told !== saga

  const named = leadsNamed(shown, told, r)
  const cast = named.length > 0 ? named : newcomersOf(saga, r)

  return {
    before: before && shown.length > 0,
    filler: fillerAheadOf(r),
    point: bookmark,
    saga: waypointOf(saga, r),
    stories: shown.map((event) => arcStoryOf(event, r)),
    cast: cast.map((character) => characterOf(character, r)),
    ...justMet(saga, previous, r),
  }
}

/** The stories a home page shows, and the arc they are told in. */
interface LatestToldResult {
  shown: ArcEvent[]
  told: Entity
}

/**
 * The stories of the latest reached arc that has any, and that arc: the
 * reader's own, or, while nothing is concluded there yet, the last stories
 * of the latest arc before it with some, walking back past arcs with none
 * (Game of Thrones' seasons 7 and 8 have no chronicles, #2075). No upper
 * bound is needed, because everything reached is below the later arc's
 * start. With none anywhere, the reader's own arc and no story.
 */
function latestTold(
  arcs: [Entity, ...Entity[]],
  since: (floor: Entity) => ArcEvent[],
): LatestToldResult {
  for (const arc of arcs) {
    const shown = since(arc)
    if (shown.length > 0) {
      return { shown, told: arc }
    }
  }
  return { shown: [], told: arcs[0] }
}

/**
 * The arcs the reader has reached, last first: the one they are in, then the
 * ones before, two that start together ordered as `ArcTable.at` orders them.
 * A bookmark the cookie grammar admits always reaches the first arc; the
 * fallback is for the type, not for a case the route can show.
 */
function reachedArcs(r: Reader): [Entity, ...Entity[]] {
  const route = arcTableOf(r.archive).route[r.unit]
  const reached = route.filter((arc) => r.sees(arc))
  const [saga = route[0], ...earlier] = reached.toReversed()
  if (saga === undefined) {
    throw new Error('The archive files no arc')
  }
  return [saga, ...earlier]
}

/**
 * The leads of the arc the stories come from, as often as the stories name
 * them: each owner counts as one mention and every marker in the body shown
 * as another. Ties go to the one named most recently, which with the stories
 * most recent first is the one met first: the tally keeps first-mention order
 * and the sort is stable. A scene several chronicles tell is one event, so its
 * markers count once, and only those of the telling the reader is shown.
 */
function leadsNamed(shown: ArcEvent[], told: Entity, r: Reader): Entity[] {
  const leads = new Set(r.archive.leads[told.id])
  const tally = new Map<string, number>()
  for (const id of mentionsIn(shown)) {
    if (leads.has(id)) {
      tally.set(id, (tally.get(id) ?? 0) + 1)
    }
  }

  return [...tally]
    .toSorted(byValue(([, count]) => count, byNumber({ desc: true })))
    .slice(0, CAST_COUNT)
    .flatMap(([id]) => r.archive.getCharacter(id) ?? [])
}

/** Every event's owners, then every marker of the telling shown, in story order. */
function mentionsIn(shown: ArcEvent[]): string[] {
  return shown.flatMap(({ subjects, told }) => [
    ...subjects.map(({ id }) => id),
    ...markedIds(told.story.body.en),
  ])
}

/**
 * The characters just met, with the same fallback as the stories: with no one
 * new in this arc yet, the last met in the one before. No upper bound is
 * needed there either, because nothing reached is past this arc's start.
 */
function justMet(
  saga: Entity,
  previous: Entity | undefined,
  r: Reader,
): Pick<HomeView, 'met' | 'metBefore'> {
  const here = metSince(saga, r)
  const before = here.length === 0 && previous !== undefined
  const met = before ? metSince(previous, r) : here

  return {
    met: met.map((character) => characterOf(character, r)),
    metBefore: before && met.length > 0,
  }
}

/**
 * Just met: every character first met from the arc's start up to the
 * bookmark, in the reader's own unit, the latest first. Floored at the arc so
 * an arc that has only just begun does not reach back into older ones.
 */
function metSince(floor: Entity, r: Reader): Entity[] {
  const from = r.threshold(floor)

  return r
    .order(r.archive.characters)
    .filter((character) => r.sees(character) && r.threshold(character) >= from)
    .toReversed()
    .slice(0, CAST_COUNT)
}

/**
 * With no lead to go on: the leads first met in this arc so far, which may be
 * none, and the section is then left off the page.
 */
function newcomersOf(saga: Entity, r: Reader): Entity[] {
  const leads = new Set(r.archive.leads[saga.id])
  const shelved =
    r.archive.bookSections.find((section) => section.arc.id === saga.id)
      ?.characters ?? []

  return r
    .order(shelved)
    .filter((character) => leads.has(character.id) && r.sees(character))
    .slice(0, CAST_COUNT)
}
