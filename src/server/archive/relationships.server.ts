import { byNumber, byValue } from 'sort-es'

import type { Entity, Opened, Relationship } from '~/data/types'
import type { Gated } from '~/lib/progress/spoiler'
import type {
  RelationshipStageView,
  RelationshipView,
} from '~/lib/view/relationships'

import { drawingOf } from './project.server'
import type { Reader } from './reader.server'

/** Reached snapshots in the unit the reader uses for their history. */
type Snapshots = Opened<Relationship[]>[]

/** The later film of a snapshot and its person; none unless both name one. */
function laterFilm(gate: Gated, person: Entity): Pick<Gated, 'revealedAtFilm'> {
  return (
      gate.revealedAtFilm === undefined || person.revealedAtFilm === undefined
    ) ?
      {}
    : { revealedAtFilm: Math.max(gate.revealedAtFilm, person.revealedAtFilm) }
}

/**
 * What tells one snapshot of a timeline from another. Two of them can share
 * an episode and a chapter, and differ in the medium or the film that tells
 * them.
 */
function keyOf({ chapter, episode, gate, source }: Snapshots[number]): string {
  return [
    episode,
    chapter ?? gate.revealedAtChapter,
    source ?? 'both',
    ...(gate.revealedAtFilm === undefined ?
      []
    : [`film-${String(gate.revealedAtFilm)}`]),
    ...(gate.untold === undefined ? [] : [`not-${gate.untold}`]),
  ].join(':')
}

/**
 * A selected person's reached changes, in order. Repeating an unchanged pair
 * while updating someone else does not invent a turning point for this pair.
 */
function historyOf(
  person: Entity,
  snapshots: Snapshots,
  r: Reader,
): RelationshipStageView[] {
  const history: RelationshipStageView[] = []
  for (const snapshot of snapshots) {
    const { gate, value } = snapshot
    const relation = value.find(({ character }) => character === person.id)
    if (relation === undefined) {
      continue
    }
    const type = relation.type[r.locale]
    const summary = relation.summary[r.locale]
    const last = history.at(-1)
    if (last?.type === type && last.summary === summary) {
      continue
    }
    history.push({
      key: keyOf(snapshot),
      revealedAtEpisode: Math.max(
        gate.revealedAtEpisode,
        person.revealedAtEpisode,
      ),
      revealedAtChapter: Math.max(
        gate.revealedAtChapter,
        person.revealedAtChapter,
      ),
      ...laterFilm(gate, person),
      summary,
      type,
    })
  }
  return history
}

/**
 * The current snapshot and history are cut on the server, including source
 * and both endpoint gates. No future stage is sent to a closed disclosure.
 */
export function relationshipsOf(entity: Entity, r: Reader): RelationshipView[] {
  if (!r.sees(entity)) {
    return []
  }
  const snapshots = r.archive
    .reachedOf(r, entity, 'relationships')
    .toSorted(byValue(({ gate }) => r.threshold(gate), byNumber()))
  return (snapshots.at(-1)?.value ?? []).flatMap(
    ({ character, summary, type }) => {
      const person = r.archive.getCharacter(character)
      return person === undefined || !r.sees(person) ?
          []
        : {
            history: historyOf(person, snapshots, r),
            person: {
              id: person.id,
              name: person.name[r.locale],
              visual: drawingOf(person, r),
            },
            summary: summary[r.locale],
            type: type[r.locale],
          }
    },
  )
}
