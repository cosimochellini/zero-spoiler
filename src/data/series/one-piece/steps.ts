import type { LocalizedText } from '~/data/types'

import type { OnePieceAffiliation } from './records/saga'

/** Affiliation texts and steps that characters of several sagas share. */

const GRAND_FLEET = {
  it: 'Grande Flotta di Cappello di Paglia',
  en: 'Straw Hat Grand Fleet',
}

/** A crew that swears loyalty to Luffy keeps its own name beside the fleet's. */
export const inFleet = (crew: LocalizedText): LocalizedText => ({
  it: `${crew.it}; ${GRAND_FLEET.it}`,
  en: `${crew.en}; ${GRAND_FLEET.en}`,
})

/** The line of a giant who left Buggy’s Delivery before the reader met them. */
export const onceMercenary = (
  line: LocalizedText,
  ending: 'a' | 'o' = 'o',
): LocalizedText => ({
  it: `${line.it}; un tempo mercenari${ending} della Bagy’s Delivery`,
  en: `${line.en}; once a mercenary of Buggy’s Delivery`,
})

/** Law calls the alliance over as he and Luffy part: ch 1056 / ep 1083. */
const ALLIANCE_ENDS = { episode: 1083, chapter: 1056 }

const ALLIANCE = {
  it: 'Alleanza ninja-pirati-visoni-samurai',
  en: 'Ninja-Pirate-Mink-Samurai Alliance',
}

/** A line of several clauses, in their order. */
const joined = (...clauses: LocalizedText[]): LocalizedText => ({
  it: clauses.map(({ it }) => it).join('; '),
  en: clauses.map(({ en }) => en).join('; '),
})

/**
 * A step inside the Ninja-Pirate-Mink-Samurai Alliance, beside its groups. A
 * clause on the past goes last, after the alliance.
 */
export const inAlliance = (
  step: OnePieceAffiliation,
  ...past: LocalizedText[]
): OnePieceAffiliation => ({
  ...step,
  factions: [...(step.factions ?? []), 'ninja-pirate-mink-samurai-alliance'],
  value: joined(step.value, ALLIANCE, ...past),
})

/** The steps of who stays in it to its end, and the last one's line after. */
export const allied = (
  ...steps: [OnePieceAffiliation, ...OnePieceAffiliation[]]
): OnePieceAffiliation[] => [
  ...steps.map((step) => inAlliance(step)),
  { ...(steps.at(-1) ?? steps[0]), ...ALLIANCE_ENDS },
]

/** A group an affiliation can tag. */
export type Faction = NonNullable<OnePieceAffiliation['factions']>[number]

/** A group, the chapters that open and close it, and the groups kept beside. */
export interface PastTie {
  chapters: [opens: number, closes: number]
  group: Faction
  kept?: Faction[]
}

/**
 * A past tie the flashback of chapters 1154 to 1168 shows from inside: the
 * group is tagged from the chapter that has them in it to the one that ends it,
 * and the line, the same at both, goes on telling it as past. No episode adapts
 * those chapters yet: 1180, the last one, only orders the steps.
 */
export function reopened(
  value: LocalizedText,
  { chapters, group, kept }: PastTie,
): OnePieceAffiliation[] {
  const [opens, closes] = chapters
  const step = { episode: 1180, source: 'chapter' as const, value }

  return [
    { ...step, chapter: opens, factions: [...(kept ?? []), group] },
    { ...step, chapter: closes, ...(kept !== undefined && { factions: kept }) },
  ]
}
