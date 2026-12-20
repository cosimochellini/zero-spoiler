import { byNumber, byValue } from 'sort-es'

import { arcTableOf } from '~/data/arcs'
import type { Entity, FiledStory } from '~/data/types'
import type { Bookmark } from '~/lib/progress/episode'
import { markedIds } from '~/lib/prose/markers'
import type { HomeStory, HomeView, LandingView } from '~/lib/view/records'

import { segmentsOf } from './chronicle.server'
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
  const { bookmark, locale } = r

  if (bookmark === null) {
    throw new Error('A home page requires a bookmark')
  }
  const [saga, previous] = reachedArcs(r)

  // Floored and ordered in the reader's own unit: a manga reader's arc starts
  // at its chapter, and the stories since are the ones concluded since then.
  const since = (floor: Entity): FiledStory[] => {
    return r.archive.stories
      .filter(
        (s) => r.sees(s.gate) && r.threshold(s.gate) >= r.threshold(floor),
      )
      .toSorted(byValue((s) => r.threshold(s.gate), byNumber()))
      .toReversed()
  }

  let shown = since(saga)
  // Nothing concluded here yet: the last stories of the arc before. No upper
  // bound is needed, because everything reached is below this arc's start.
  const before = shown.length === 0 && previous !== undefined
  if (before) {
    shown = since(previous)
  }

  const resolve = (id: string): string | undefined =>
    r.archive.getCharacter(id)?.name[locale]
  const named = leadsNamed(shown, before ? previous : saga, r)
  const cast = named.length > 0 ? named : newcomersOf(saga, r)

  return {
    before: before && shown.length > 0,
    filler: fillerAheadOf(r),
    point: bookmark,
    saga: waypointOf(saga, r),
    stories: shown.map((filed): HomeStory => {
      const { character, gate, story } = filed

      return {
        ...gate,
        title: story.title[locale],
        body: segmentsOf(story.body[locale], resolve),
        subject: { id: character.id, name: character.name[locale] },
      }
    }),
    cast: cast.map((character) => characterOf(character, r)),
    ...justMet(saga, previous, r),
  }
}

/**
 * The arcs the reader has reached, last first: the one they are in, then the
 * one before, two that start together ordered as `ArcTable.at` orders them. A
 * bookmark the cookie grammar admits always reaches the first arc; the
 * fallback is for the type, not for a case the route can show.
 */
function reachedArcs(r: Reader): [Entity, Entity | undefined] {
  const route = arcTableOf(r.archive).route[r.unit]
  const reached = route.filter((arc) => r.sees(arc))
  const [saga = route[0], previous] = reached.toReversed()
  if (saga === undefined) {
    throw new Error('The archive files no arc')
  }
  return [saga, previous]
}

/**
 * The leads of the arc the stories come from, as often as the stories name
 * them: the subject counts as one mention and every marker in the body as
 * another. Ties go to the one named most recently, which with the stories
 * most recent first is the one met first: the tally keeps first-mention order
 * and the sort is stable. A scene shared by several subjects (#1999) is filed
 * once per subject, so its markers count once, not once per copy: see
 * `mentionsIn` for how a copy is recognised.
 */
function leadsNamed(shown: FiledStory[], told: Entity, r: Reader): Entity[] {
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

/**
 * Every subject, and every marker of a body not counted yet, in story order.
 * A shared scene is one const filed under each owner, so every copy carries
 * the same English body, and the body is the key. The arc pages group a
 * scene by gate, source and English title instead (`eventsOf` in
 * `./arcs.server`); the two rules agree for every shared const.
 */
function mentionsIn(shown: FiledStory[]): string[] {
  const counted = new Set<string>()
  return shown.flatMap(({ character, story }) => {
    const body = story.body.en
    const marked = counted.has(body) ? [] : markedIds(body)
    counted.add(body)
    return [character.id, ...marked]
  })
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
