import { describe, expect, it } from 'vitest'

import { toldIn } from '~/data/reveal'
import { HUNTER_X_HUNTER_ARCHIVE as archive } from '~/data/series/hunter-x-hunter/archive'
import { chimeraAnt } from '~/data/series/hunter-x-hunter/records/chimera-ant'
import { chimeraAntPhase1Chronicles } from '~/data/series/hunter-x-hunter/records/chimera-ant-phase-1.chronicle'
import { chimeraAntPhase2Chronicles } from '~/data/series/hunter-x-hunter/records/chimera-ant-phase-2.chronicle'
import { chimeraAntPhase3Chronicles } from '~/data/series/hunter-x-hunter/records/chimera-ant-phase-3.chronicle'
import { chimeraAntPhase4Chronicles } from '~/data/series/hunter-x-hunter/records/chimera-ant-phase-4.chronicle'
import { chimeraAntPhase5Chronicles } from '~/data/series/hunter-x-hunter/records/chimera-ant-phase-5.chronicle'
import type { Entity, Story, Timeline } from '~/data/types'
import { type Locale, LOCALES } from '~/i18n/locales'
import type { Bookmark } from '~/lib/progress/episode'
import { ownerIds } from '~/test/fixtures'
import { type Pin, recordIn, sidesOf } from '~/test/gates'

import { chronicleOf, chronicleRestOf } from './chronicle.server'
import { homePage } from './home.server'
import { type Reader, readerFor } from './reader.server'

const PHASES: Record<string, Timeline<Story>>[] = [
  chimeraAntPhase1Chronicles,
  chimeraAntPhase2Chronicles,
  chimeraAntPhase3Chronicles,
  chimeraAntPhase4Chronicles,
  chimeraAntPhase5Chronicles,
]
const AUTHORED = PHASES.flatMap((phase) => Object.entries(phase))
const STORIES = new Set(
  AUTHORED.flatMap(([, stories]) => stories.map((row) => row.value)),
)
/**
 * The Queen, filed later for the ranks page (#1447), has her chronicle since
 * #2080, so she is held to an opening story like the rest of the cast.
 */
const CAST = chimeraAnt.entries.filter(
  (entry) => entry.kind === 'character' && entry.revealedAtChapter <= 318,
)

const GYRO_REBIRTH = chimeraAntPhase2Chronicles.gyro.find(
  (story) => story.source === 'chapter',
)
if (GYRO_REBIRTH === undefined) {
  throw new Error('Missing manga-only Gyro rebirth')
}

const KOMUGI_WAGER = chimeraAntPhase3Chronicles.komugi.find(
  (story) => story.episode === 105,
)
if (KOMUGI_WAGER === undefined) {
  throw new Error('Missing Komugi wager recap')
}

function characterFor(id: string): Entity {
  const character = archive.getCharacter(id)
  if (character === undefined) {
    throw new Error(`Missing Chimera Ant character: ${id}`)
  }
  return character
}

interface Boundary {
  character: Entity
  date: number
  mode: 'chapter' | 'episode'
  story: Story
}

const BOUNDARIES = archive.stories
  .filter(({ story }) => STORIES.has(story))
  .flatMap(({ character, gate, story }): Boundary[] =>
    (['episode', 'chapter'] as const)
      .filter((mode) => toldIn(gate, mode))
      .map((mode) => ({
        character,
        date:
          mode === 'episode' ? gate.revealedAtEpisode : gate.revealedAtChapter,
        mode,
        story,
      })),
  )

function readerAt(
  mode: Boundary['mode'],
  date: number,
  locale: Locale,
): Reader {
  return readerFor(
    archive,
    mode === 'episode' ? { mode, episode: date } : { mode, chapter: date },
    locale,
  )
}

function titlesAt(row: Boundary, date: number, locale: Locale): string[] {
  const reader = readerAt(row.mode, date, locale)
  return [
    ...chronicleOf(row.character, reader).entries,
    ...chronicleRestOf(row.character.id, reader),
  ].map((entry) => entry.title)
}

/**
 * One story per phase, pinned by hand at the scene it tells (#1410), beside
 * the sweep below that reads every story's gate from the data.
 */
const PINS: (Pin & { id: string; title: string })[] = [
  { id: 'kite', title: 'The species survey', episode: 77, chapter: 186 },
  // The Queen's four stories (#2080): her gate, the Squadron Leaders'
  // names, the King's birth and her death, each in both media.
  { id: 'chimera-ant-queen', title: 'New prey', episode: 77, chapter: 187 },
  {
    id: 'chimera-ant-queen',
    title: 'Names for the Squadron Leaders',
    episode: 78,
    chapter: 188,
  },
  {
    id: 'chimera-ant-queen',
    title: 'The King’s birth',
    episode: 91,
    chapter: 213,
  },
  {
    id: 'chimera-ant-queen',
    title: 'The King’s name',
    episode: 92,
    chapter: 215,
  },
  { id: 'knov', title: 'Palm’s teacher', episode: 86, chapter: 200 },
  // The manga's telling; the anime tells the cave rescue instead.
  {
    id: 'ikalgo',
    title: 'The spared enemy',
    episode: 101,
    chapter: 238,
    source: 'chapter',
  },
  { id: 'zeno', title: 'The rain of dragons', episode: 111, chapter: 264 },
  {
    id: 'gon-freecss',
    title: 'Leaving for Peijin',
    episode: 127,
    chapter: 300,
  },
]

/** The titles on a record's chronicle, in English, at a bookmark. */
function titlesOf(id: string, bookmark: Bookmark): string[] {
  const reader = readerFor(archive, bookmark, 'en')

  return [
    ...chronicleOf(recordIn(archive, id), reader).entries,
    ...chronicleRestOf(id, reader),
  ].map((entry) => entry.title)
}

/** The other medium's reader who has reached all of it. */
function otherAtTheEnd(source: string): Bookmark {
  return source === 'chapter' ?
      { mode: 'episode', episode: archive.series.episodeCeiling }
    : { mode: 'chapter', chapter: archive.series.chapterCeiling }
}

describe('one Chimera Ant story per phase, at its scene', () => {
  it.each(
    PINS.flatMap((pin) =>
      sidesOf(pin, archive.series).map((side) => ({ ...pin, ...side })),
    ),
  )('opens “$title” at $unit $gate', ({ id, title, before, reached }) => {
    expect(titlesOf(id, before)).not.toContain(title)
    expect(titlesOf(id, reached)).toContain(title)
  })

  it.each(PINS)('tells “$title” in the medium the table names', (pin) => {
    const filed = archive.stories.find(
      ({ character, story }) =>
        character.id === pin.id && story.title.en === pin.title,
    )

    expect(filed?.gate.source).toBe(pin.source)
  })

  it.each(PINS.filter(({ source }) => source !== undefined))(
    'never tells “$title” to a reader of the other medium',
    ({ id, source = 'episode', title }) => {
      expect(titlesOf(id, otherAtTheEnd(source))).not.toContain(title)
    },
  )
})

describe('the Chimera Ant chronicles (#910)', () => {
  it.each(AUTHORED)('uses the Italian dub names in %s', (id, stories) => {
    for (const { value } of stories) {
      expect(value.title.it, id).not.toMatch(
        /\b(?:Morel|Knov|Youpi|Yupi|Ikalgo|Welfin|Kalluto|Flutter)\b/u,
      )
      expect(value.body.it, id).not.toMatch(
        /\b(?:Morel|Knov|Youpi|Yupi|Ikalgo|Welfin|Kalluto|Flutter)\b/u,
      )
    }
  })

  it.each(AUTHORED)('attaches every authored story to %s', (id, stories) => {
    expect(archive.dossierOf(characterFor(id))?.chronicle).toStrictEqual(
      expect.arrayContaining(stories),
    )
  })

  it.each(CAST)(
    'gives $id an opening story at its naming gate',
    (character) => {
      const [opening] = archive.dossierOf(character)?.chronicle ?? []

      expect(opening?.episode).toBe(character.revealedAtEpisode)
      expect(opening?.chapter).toBe(character.revealedAtChapter)
    },
  )
})

describe.each(LOCALES)('the Chimera Ant stories in %s', (locale) => {
  it('retells Komugi’s wager once the manga names her', () => {
    const row: Boundary = {
      character: characterFor('komugi'),
      date: 257,
      mode: 'chapter',
      story: KOMUGI_WAGER.value,
    }

    expect(titlesAt(row, 256, locale)).not.toContain(
      KOMUGI_WAGER.value.title[locale],
    )
    expect(titlesAt(row, 257, locale)).toContain(
      KOMUGI_WAGER.value.title[locale],
    )
  })

  it('keeps Gyro’s rebirth in the manga', () => {
    const rebirth = GYRO_REBIRTH
    const row: Boundary = {
      character: characterFor('gyro'),
      date: 203,
      mode: 'chapter',
      story: rebirth.value,
    }

    expect(titlesAt(row, 203, locale)).toContain(rebirth.value.title[locale])
    expect(titlesAt({ ...row, mode: 'episode' }, 136, locale)).not.toContain(
      rebirth.value.title[locale],
    )
  })

  it.each(BOUNDARIES)('opens $character.id at $mode $date', (row) => {
    const title = row.story.title[locale]

    expect(titlesAt(row, row.date - 1, locale)).not.toContain(title)
    expect(titlesAt(row, row.date, locale)).toContain(title)
  })

  it.each(BOUNDARIES)(
    'includes $character.id in the reached home feed at $mode $date',
    (row) => {
      const home = homePage(readerAt(row.mode, row.date, locale))
      // A keyed scene shows the title of its first telling (`eventsOf`).
      const { event } = row.story
      const shown =
        event === undefined ?
          row.story
        : archive.stories.find(({ story }) => story.event === event)?.story
      const title = shown?.title[locale]

      expect(home.saga.id).toBe('chimera-ant-arc')
      expect(home.before).toBe(false)
      expect(
        home.stories.some(
          (entry) =>
            ownerIds(entry).includes(row.character.id) && entry.title === title,
        ),
      ).toBe(true)

      const before = homePage(readerAt(row.mode, row.date - 1, locale))

      expect(
        before.stories.some(
          (entry) =>
            ownerIds(entry).includes(row.character.id) && entry.title === title,
        ),
      ).toBe(false)
    },
  )

  it('keeps source-only characters out of the other medium', () => {
    for (const character of CAST) {
      if (character.source === undefined) {
        continue
      }
      const mode = character.source === 'chapter' ? 'episode' : 'chapter'
      const reader = readerAt(mode, mode === 'episode' ? 136 : 318, locale)

      expect(
        chronicleOf(character, reader).entries,
        character.id,
      ).toStrictEqual([])
      expect(chronicleRestOf(character.id, reader), character.id).toStrictEqual(
        [],
      )
      expect(
        homePage(reader).stories.some((entry) =>
          ownerIds(entry).includes(character.id),
        ),
        character.id,
      ).toBe(false)
    }
  })
})
