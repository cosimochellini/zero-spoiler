import { describe, expect, it } from 'vitest'

import type { Entity, FiledStory, SeriesArchive } from '~/data/types'
import { LOCALES } from '~/i18n/locales'
import type { Bookmark } from '~/lib/progress/episode'
import type { Gated } from '~/lib/progress/spoiler'
import type { ArcStory } from '~/lib/view/arcs'
import type { HomeStory, HomeView } from '~/lib/view/records'
import { ownerIds } from '~/test/fixtures'
import { bookmarkAt, type Unit } from '~/test/gates'
import { LOADED_SERIES, loadedSeries, ONE_PIECE_LOADED } from '~/test/series'

import { arcBands, arcStoriesRest } from './arcs.server'
import { homePage } from './home.server'
import { readerFor } from './reader.server'

const { archive } = ONE_PIECE_LOADED

/** The ids of the characters just met at a point, latest first. */
function metAt(bookmark: NonNullable<Bookmark>): string[] {
  return homePage(readerFor(archive, bookmark, 'it')).met.map(({ id }) => id)
}

/** A record's threshold in one unit. */
function opensIn(record: Gated, unit: Unit): number {
  return unit === 'chapter' ?
      record.revealedAtChapter
    : record.revealedAtEpisode
}

/** Whether one arc's "just met" row holds, and whether it fell back. */
interface ArcCheck {
  fallback: boolean
  ok: boolean
}

/**
 * The home page on the count an arc opens: its "just met" row holds when it
 * is latest first, at most six, none past the bookmark, and inside the arc,
 * or inside the arc before when it fell back.
 */
function checkArc(filed: SeriesArchive, arc: Gated, unit: Unit): ArcCheck {
  const at = opensIn(arc, unit)
  const bookmark: NonNullable<Bookmark> =
    unit === 'chapter' ?
      { mode: 'chapter', chapter: at }
    : { mode: 'episode', episode: at }
  const r = readerFor(filed, bookmark, 'en')
  const home = homePage(r)
  const [here, previous] = r
    .order(r.archive.arcs)
    .filter((reached) => r.sees(reached))
    .toReversed()
  const [floor, ceiling] = home.metBefore ? [previous, here] : [here]
  const low = floor === undefined ? Infinity : opensIn(floor, unit)
  const high = ceiling === undefined ? Infinity : opensIn(ceiling, unit)
  const opens = home.met.map((met) => opensIn(met, unit))
  const fits = opens.every((open) => open <= at && open >= low && open < high)
  const sorted = opens.join(',') === opens.toSorted((x, y) => y - x).join(',')

  return { fallback: home.metBefore, ok: fits && sorted && opens.length <= 6 }
}

/** The arcs whose row breaks at their start, and how many fell back. */
function sweep(filed: SeriesArchive, unit: Unit): [string[], number] {
  const checks = filed.arcs.map((arc) => ({
    id: arc.id,
    ...checkArc(filed, arc, unit),
  }))

  return [
    checks.filter(({ ok }) => !ok).map(({ id }) => id),
    checks.filter(({ fallback }) => fallback).length,
  ]
}

describe('just met', () => {
  it('names Whole Cake Island’s first newcomers, latest first, and no one from Zou', () => {
    const byEpisode = metAt({ mode: 'episode', episode: 784 })
    const byChapter = metAt({ mode: 'chapter', chapter: 826 })

    for (const met of [byEpisode, byChapter]) {
      expect(met.toSorted((a, b) => a.localeCompare(b))).toStrictEqual([
        'gotti',
        'vinsmoke-reiju',
        'vinsmoke-yonji',
      ])
      expect(met.at(-1)).toBe('gotti')
    }

    expect(metAt({ mode: 'episode', episode: 783 })).toStrictEqual(['gotti'])
  })

  it.each(
    LOADED_SERIES.flatMap(({ archive: filed, slug }) =>
      (['episode', 'chapter'] as const).map((unit) => ({ filed, slug, unit })),
    ),
  )(
    'stays inside the arc, or the one before while it has none, in $slug by $unit',
    ({ filed, unit }) => {
      const [broken] = sweep(filed, unit)

      expect(broken).toStrictEqual([])
    },
  )

  it('takes the arc before somewhere, so the fallback is held', () => {
    expect(sweep(archive, 'episode')[1]).toBeGreaterThan(0)
  })
})

/** Every name a home page's stories give one subject, once each. */
function subjectNamed(
  slug: string,
  bookmark: NonNullable<Bookmark>,
  id: string,
): string[] {
  return LOCALES.flatMap((locale) => {
    const home = homePage(
      readerFor(loadedSeries(slug).archive, bookmark, locale),
    )
    const names = home.stories
      .flatMap(({ subjects }) => subjects)
      .filter((subject) => subject.id === id)
      .map(({ name }) => name)
    return [...new Set(names)]
  })
}

describe('a story’s subject', () => {
  it('is named as the reader’s medium names it (#2048)', () => {
    // Hagya, named in chapter 192, is Leol in the 2011 anime (Hunter x Hunter
    // Wiki, Leol); his stories are at episodes 106 and 107, chapters 252–253.
    expect(
      subjectNamed(
        'hunter-x-hunter',
        { mode: 'episode', episode: 110 },
        'hagya',
      ),
    ).toStrictEqual(['Leol', 'Leol'])
    expect(
      subjectNamed(
        'hunter-x-hunter',
        { mode: 'chapter', chapter: 254 },
        'hagya',
      ),
    ).toStrictEqual(['Hagya', 'Hagya'])
    // Asha Greyjoy is the show's Yara, met in "The Night Lands" (season 2,
    // episode 2, overall 12); she is given thirty ships the episode after.
    expect(
      subjectNamed(
        'game-of-thrones',
        { mode: 'episode', episode: 13 },
        'asha-greyjoy',
      ),
    ).toStrictEqual(['Yara Greyjoy', 'Yara Greyjoy'])
  })
})

/** One Piece's home stories at a count of a unit, in English. */
const storiesAt = (unit: Unit, count: number): HomeStory[] =>
  homePage(readerFor(archive, bookmarkAt(unit, count), 'en')).stories

/** The stories under one title. */
const titled = <T extends { title: string }>(
  stories: T[],
  title: string,
): T[] => stories.filter((story) => story.title === title)

/**
 * Two scenes filed as one text under several owners (One Piece Wiki, Chapters
 * 385 and 498, Episodes 271 and 392): CP9 gathered at Enies Lobby, all met
 * before, and the rookies with a bounty over a hundred million on Sabaody,
 * met with their scene.
 */
const SCENES = [
  {
    title: 'Together again',
    episode: 271,
    chapter: 385,
    owners: ['kalifa', 'kaku', 'blueno', 'jabra', 'kumadori', 'fukurou'],
  },
  {
    title: 'Eleven rookies',
    episode: 392,
    chapter: 498,
    owners: [
      'eustass-kid',
      'killer',
      'scratchmen-apoo',
      'basil-hawkins',
      'x-drake',
      'urouge',
      'capone-bege',
      'jewelry-bonney',
    ],
  },
]

/** One Piece's stories on an arc's page, whole, at a count of a unit. */
function arcStoriesAt(id: string, unit: Unit, count: number): ArcStory[] {
  const r = readerFor(archive, bookmarkAt(unit, count), 'en')
  return [...(arcBands(id, r)?.stories.entries ?? []), ...arcStoriesRest(id, r)]
}

describe('a scene several chronicles tell (#2245)', () => {
  it.each(
    SCENES.flatMap((scene) =>
      (['episode', 'chapter'] as const).map((unit) => ({ ...scene, unit })),
    ),
  )('shows “$title” once with every owner, by $unit', (scene) => {
    const { owners, title, unit } = scene
    const stories = storiesAt(unit, scene[unit])
    const open = stories.slice(0, 3).map((story) => story.title)
    const distinct = new Set(open)

    expect(
      titled(stories, title).map((story) => ownerIds(story)),
    ).toStrictEqual([owners])
    expect(open).toContain(title)
    expect(distinct.size).toBe(3)
    expect(titled(storiesAt(unit, scene[unit] - 1), title)).toStrictEqual([])
  })

  // Shanks boards Whitebeard's ship (chapter 435, episode 316): each tells it
  // in his own chronicle, in his own words, and Shanks is filed first.
  it.each([
    { unit: 'episode', count: 316 },
    { unit: 'chapter', count: 435 },
  ] as const)(
    'is the event its arc’s page shows, by $unit (#2244)',
    ({ count, unit }) => {
      const title = 'Two Emperors, one sky'
      const { id } = homePage(
        readerFor(archive, bookmarkAt(unit, count), 'en'),
      ).saga
      const home = titled(storiesAt(unit, count), title)

      expect(home.map((story) => ownerIds(story))).toStrictEqual([
        ['shanks', 'edward-newgate'],
      ])
      expect(home).toStrictEqual(titled(arcStoriesAt(id, unit, count), title))
    },
  )

  it('counts for the cast once, and only as the telling shown', () => {
    // Three owners file one scene naming Carrot, Pedro only in the last one's
    // words; two other stories name Wanda.
    const stories = [
      planted('usopp', 'One scene', '[[carrot]] leaps.'),
      planted('nami', 'One scene', '[[carrot]] leaps.'),
      planted('brook', 'One scene', '[[carrot]] and [[pedro]] leap.'),
      planted('usopp', 'A walk', '[[wanda]] walks.'),
      planted('nami', 'A run', '[[wanda]] runs.'),
    ]
    const { cast } = homePage(
      readerFor({ ...archive, stories }, bookmarkAt('episode', 754), 'en'),
    )

    expect(cast.map(({ id }) => id)).toStrictEqual(['wanda', 'carrot'])
  })

  it.each(
    LOADED_SERIES.flatMap(({ archive: filed, slug }) =>
      (['episode', 'chapter'] as const).map((unit) => ({ filed, slug, unit })),
    ),
  )(
    'names no owner still under fog, at any $unit of $slug',
    ({ filed, unit }) => {
      const { chapterCeiling, episodeCeiling } = filed.series
      const last = unit === 'chapter' ? chapterCeiling : episodeCeiling
      const fogged: string[] = []
      for (let count = 1; count <= last; count += 1) {
        const r = readerFor(filed, bookmarkAt(unit, count), 'en')
        const owners = new Set(
          homePage(r).stories.flatMap((story) => ownerIds(story)),
        )
        fogged.push(
          ...[...owners]
            .filter((id) => !r.sees(filedAs(id, r.archive)))
            .map((id) => `${id} @ ${String(count)}`),
        )
      }

      expect(fogged).toStrictEqual([])
    },
    15_000,
  )
})

/** One Piece's home page at an episode, with these stories in place of its own. */
const homeTelling = (stories: FiledStory[], episode: number): HomeView =>
  homePage(
    readerFor({ ...archive, stories }, bookmarkAt('episode', episode), 'en'),
  )

// Zou opens at episode 751 and Whole Cake Island at 783. Of the leads first met
// in Zou, Carrot and Wanda are met by 754, and none before 753.
describe('an arc its stories say little of', () => {
  it('reads the arc before, and its leads, while it has no story', () => {
    const home = homeTelling(
      [planted('usopp', 'A walk', '[[wanda]] walks.')],
      783,
    )

    expect(home.saga.id).toBe('whole-cake-island-arc')
    expect(home.before).toBe(true)
    expect(home.stories.map(({ title }) => title)).toStrictEqual(['A walk'])
    expect(home.cast.map(({ id }) => id)).toStrictEqual(['wanda'])
  })

  it('falls back to its leads met so far when no story names one', () => {
    const home = homeTelling([planted('usopp', 'A walk', 'He walks.')], 754)

    expect(home.before).toBe(false)
    expect(home.stories).toHaveLength(1)
    expect(home.cast.map(({ id }) => id)).toStrictEqual(['carrot', 'wanda'])
  })

  it('leaves the cast off while no lead is named or met', () => {
    const home = homeTelling([], 752)

    expect(home.saga.id).toBe('zou-arc')
    expect(home.cast).toStrictEqual([])
  })
})

/** A character as an archive files it, or the test is wrong. */
function filedAs(
  id: string,
  from: Pick<SeriesArchive, 'getCharacter'>,
): Entity {
  const entity = from.getCharacter(id)
  if (entity === undefined) {
    throw new Error(`${id} is not filed`)
  }
  return entity
}

/** A story of Zou at episode 754, chapter 808, for the cast's fixture. */
function planted(id: string, title: string, body: string): FiledStory {
  return {
    character: filedAs(id, archive),
    episode: 754,
    gate: { revealedAtEpisode: 754, revealedAtChapter: 808 },
    story: { title: { en: title, it: title }, body: { en: body, it: body } },
  }
}

/** The titles of a home page's stories, in order. */
const titles = (home: HomeView): string[] =>
  home.stories.map(({ title }) => title)

// Game of Thrones with its stories of seasons 7 and 8 taken out (#2763):
// a show reader in either reads the latest season that has stories, season
// 6, and its leads (#2647). At 68 the home page used to fall back one season
// only, to season 7, and show no story and no cast.
describe('a season with no stories after another with none', () => {
  const filed = loadedSeries('game-of-thrones').archive
  const thrones = {
    ...filed,
    stories: filed.stories.filter(({ episode }) => episode <= 60),
  }
  const homeAt = (episode: number): HomeView =>
    homePage(readerFor(thrones, { mode: 'episode', episode }, 'en'))
  // Season 6's last episode, where its stories are the reader's own.
  const sixth = homeAt(60)

  it.each([
    { episode: 61, season: 'season-7' },
    { episode: 67, season: 'season-7' },
    { episode: 68, season: 'season-8' },
    { episode: 73, season: 'season-8' },
  ])(
    'reads season 6’s stories and leads at episode $episode, in $season',
    ({ episode, season }) => {
      const home = homeAt(episode)

      expect(sixth.before).toBe(false)
      expect(titles(sixth)).not.toStrictEqual([])
      expect(home.saga.id).toBe(season)
      expect(home.before).toBe(true)
      expect(titles(home)).toStrictEqual(titles(sixth))
      expect(sixth.cast).not.toStrictEqual([])
      expect(home.cast.map(({ id }) => id)).toStrictEqual(
        sixth.cast.map(({ id }) => id),
      )
    },
  )
})
