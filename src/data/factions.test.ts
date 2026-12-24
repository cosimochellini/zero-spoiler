import { describe, expect, it } from 'vitest'

import { withFeatures } from '~/data/features'
import { groupsOf } from '~/data/series'
import type { Entity, SeriesArchive } from '~/data/types'
import { LOCALES } from '~/i18n/locales'
import { type Gated, type Source, thresholdIn } from '~/lib/progress/spoiler'
import { FACTION_ARCHIVE, FACTION_LOADED } from '~/test/factions'
import { LOADED_SERIES } from '~/test/series'

import { toldIn } from './reveal'

/**
 * A faction record and the group it stands for are one thing (#2005): the
 * record's id is the group's, its name is the group's label, and nothing
 * prints that label before the record opens: neither a tag, whose label the
 * fruit album prints, nor the body on the ranks page and a seat link.
 */

const UNITS: Source[] = ['episode', 'chapter']

/** Whether a reader of either medium reaches `gate` before the faction. */
function isEarly(gate: Gated, faction: Entity): boolean {
  return UNITS.some(
    (unit) =>
      toldIn(gate, unit)
      && (!toldIn(faction, unit)
        || thresholdIn(gate, unit) < thresholdIn(faction, unit)),
  )
}

/** What is wrong with a series' faction records, as messages. */
function factionFaults(archive: SeriesArchive): string[] {
  const { bodies, characters, entities, tagGatesOf } = withFeatures(archive)
  const labels = groupsOf(archive.series.slug)

  return entities
    .filter(({ kind }) => kind === 'faction')
    .flatMap((faction) => {
      const { id, name } = faction
      const body = bodies.find((filed) => filed.id === id)

      return [
        ...LOCALES.filter(
          (locale) => labels?.[locale][id] !== name[locale],
        ).map((locale) => `${id} is not its group's ${locale} label`),
        ...characters
          .filter((character) =>
            tagGatesOf(character, id).some((gate) => isEarly(gate, faction)),
          )
          .map((character) => `${character.id} is tagged ${id} too early`),
        ...(body !== undefined && isEarly(body, faction) ?
          [`the body ${id} opens too early`]
        : []),
      ]
    })
}

/** The fixture with its first faction changed. */
function withTroupe(change: Partial<Entity>): SeriesArchive {
  return {
    ...FACTION_ARCHIVE,
    entities: FACTION_ARCHIVE.entities.map((entity) =>
      entity.id === 'phantom-troupe' ? { ...entity, ...change } : entity,
    ),
  }
}

describe('a faction record', () => {
  it.each([...LOADED_SERIES, FACTION_LOADED])(
    'opens no later than its group is printed ($archive.series.slug)',
    ({ archive }) => {
      expect(factionFaults(archive)).toStrictEqual([])
    },
  )

  it('is refused under another name, or after its body and its tags', () => {
    expect(
      factionFaults(
        withTroupe({ name: { en: 'Spiders', it: 'Brigata Fantasma' } }),
      ),
    ).toStrictEqual(["phantom-troupe is not its group's en label"])
    expect(factionFaults(withTroupe({ revealedAtChapter: 21 }))).toStrictEqual([
      'leaver is tagged phantom-troupe too early',
      'deputy is tagged phantom-troupe too early',
      'the body phantom-troupe opens too early',
    ])
    expect(factionFaults(withTroupe({ source: 'chapter' }))).toContain(
      'the body phantom-troupe opens too early',
    )
  })
})
