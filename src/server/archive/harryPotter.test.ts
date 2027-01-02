import { describe, expect, it } from 'vitest'

import { toldIn } from '~/data/reveal'
import { DRAWINGS, REDRAWINGS } from '~/data/series/harry-potter/art'
import type { Bookmark } from '~/lib/progress/episode'
import { FIFTH_RECORDS } from '~/test/harryPotterFifthStory'
import { FOURTH_RECORDS } from '~/test/harryPotterFourthStory'
import {
  CREATURE_RECORDS,
  HOGWARTS_RECORDS,
  STUDENT_RECORDS,
  WIZARDING_WORLD_RECORDS,
} from '~/test/harryPotterSecondStory'
import { SIXTH_RECORDS } from '~/test/harryPotterSixthStory'
import { THIRD_RECORDS } from '~/test/harryPotterThirdStory'
import { loadedSeries } from '~/test/series'

import { characterPage } from './pages.server'
import { placePage } from './placePage.server'
import { drawingOf } from './project.server'
import { type Reader, readerFor } from './reader.server'

const { archive } = loadedSeries('harry-potter')

type Medium = 'chapter' | 'episode' | 'film'

/**
 * Each record's gate in the books, the show and the films, by hand (#2576);
 * `null` for a medium that has not told it.
 */
const RECORDS: [
  id: string,
  chapter: number,
  episode: null | number,
  film: null | number,
][] = [
  ['albus-dumbledore', 1, 1, 1],
  ['minerva-mcgonagall', 1, 1, 1],
  ['rubeus-hagrid', 1, 1, 1],
  ['harry-potter', 1, 1, 1],
  ['lord-voldemort', 1, 1, 1],
  ['petunia-dursley', 1, 1, 1],
  ['dudley-dursley', 1, 1, 1],
  ['vernon-dursley', 2, 1, 1],
  ['ollivander', 5, 2, 1],
  ['quirrell', 5, 2, 1],
  ['ron-weasley', 6, 2, 1],
  ['hermione-granger', 6, 2, 1],
  ['neville-longbottom', 6, 2, 1],
  ['draco-malfoy', 6, 2, 1],
  ['crabbe', 6, 2, 1],
  ['goyle', 6, 2, 1],
  ['percy-weasley', 6, 2, 1],
  ['fred-weasley', 6, 2, 1],
  ['george-weasley', 6, 2, 1],
  ['ginny-weasley', 6, 2, 1],
  ['severus-snape', 7, 2, 1],
  ['filch', 7, null, 1],
  ['peeves', 7, null, null],
  ['flitwick', 9, null, 1],
  ['firenze', 15, null, 1],
  ['slytherin', 5, 2, 1],
  ['hufflepuff', 5, 2, 1],
  ['gryffindor', 6, 2, 1],
  ['ravenclaw', 6, 2, 1],
  ['privet-drive', 3, 1, 1],
  ['hogwarts', 4, 1, 1],
  ['diagon-alley', 5, 2, 1],
  ['leaky-cauldron', 5, 2, 1],
  ['gringotts', 5, 2, 1],
  ['kings-cross', 5, 2, 1],
  ['platform-nine-and-three-quarters', 6, 2, 1],
  ['great-hall', 7, 2, 1],
  ['third-floor-corridor', 7, null, 1],
  ['forbidden-forest', 15, null, 1],
  ['dobby', 19, null, 2],
  ['gilderoy-lockhart', 20, null, 2],
  ...WIZARDING_WORLD_RECORDS,
  ...HOGWARTS_RECORDS,
  ...STUDENT_RECORDS,
  ...CREATURE_RECORDS,
  ...THIRD_RECORDS,
  ...FOURTH_RECORDS,
  ...FIFTH_RECORDS,
  ...SIXTH_RECORDS,
]

/** A bookmark at this count of a medium; `null`, nothing read, at 0. */
function bookmarkAt(medium: Medium, count: number): Bookmark {
  if (count === 0) {
    return null
  }
  if (medium === 'film') {
    return { mode: 'film', film: count }
  }

  return medium === 'chapter' ?
      { mode: 'chapter', chapter: count }
    : { mode: 'episode', episode: count }
}

function readerAt(medium: Medium, count: number): Reader {
  return readerFor(archive, bookmarkAt(medium, count), 'en')
}

/** The last count of each medium: a reader who has read or seen it all. */
const LAST = { chapter: 199, episode: 8, film: 8 } as const

const CASES = RECORDS.flatMap(([id, chapter, episode, film]) => [
  { id, medium: 'chapter' as const, gate: chapter },
  { id, medium: 'episode' as const, gate: episode },
  { id, medium: 'film' as const, gate: film },
])
/** A record's gate in a medium that tells it. */
interface Told {
  gate: number
  id: string
  medium: Medium
}

const TOLD = CASES.filter((each): each is Told => each.gate !== null)
const UNTOLD = CASES.filter(({ gate }) => gate === null)

function entityOf(id: string): (typeof archive.entities)[number] {
  const entity = archive.entities.find((each) => each.id === id)
  if (entity === undefined) {
    throw new Error(`no record ${id}`)
  }

  return entity
}

/** What a character's page sends a reader, as text. */
function sent(id: string, medium: Medium, count: number): string {
  return JSON.stringify(characterPage(id, readerAt(medium, count)))
}

/** What the headmaster's office's page sends a reader, as text. */
function office(medium: Medium, count: number): string {
  return JSON.stringify(
    placePage('headmasters-office', readerAt(medium, count)),
  )
}

describe('the records of Harry Potter', () => {
  it('pins every record filed, once', () => {
    const pinned = RECORDS.map(([id]) => id)

    expect(pinned).toHaveLength(
      146
        + THIRD_RECORDS.length
        + FOURTH_RECORDS.length
        + FIFTH_RECORDS.length
        + SIXTH_RECORDS.length,
    )
    expect(new Set(archive.entities.map(({ id }) => id))).toStrictEqual(
      new Set(pinned),
    )
  })

  it.each(TOLD)('opens $id at $medium $gate, not before', (pin) => {
    const entity = entityOf(pin.id)

    expect(readerAt(pin.medium, pin.gate - 1).sees(entity)).toBe(false)
    expect(readerAt(pin.medium, pin.gate).sees(entity)).toBe(true)
  })

  it.each(UNTOLD)('never tells a reader by $medium that $id exists', (pin) => {
    const reader = readerAt(pin.medium, LAST[pin.medium])

    expect(reader.has(entityOf(pin.id))).toBe(false)
  })

  it('sends a film reader nothing of a character the films cut', () => {
    expect(characterPage('peeves', readerAt('film', 8))).toBeUndefined()
    expect(sent('peeves', 'chapter', 7)).toContain('Poltergeist')
  })
})

describe('the second story of Harry Potter', () => {
  it('opens its heading with its first record, and never by episode', () => {
    const heading = archive.arcs.find(
      ({ id }) => id === 'the-chamber-of-secrets',
    )

    expect(heading).toMatchObject({
      revealedAtChapter: 18,
      revealedAtFilm: 2,
      untold: 'episode',
    })
  })

  // The show has the Sorting and the portrait, and not these two scenes (#2680).
  it.each([
    {
      id: 'sorting-hat',
      told: 'Harry asks it not to put him in Slytherin',
      shown: 'It puts Harry, Ron and Hermione in Gryffindor.',
    },
    {
      id: 'fat-lady',
      told: 'She lets in only those who know the password.',
      shown: 'She tells Harry that his parents were in Gryffindor too.',
    },
  ])('gives the show’s reader a log of its own: $id', ({ id, told, shown }) => {
    expect(sent(id, 'episode', LAST.episode)).toContain(shown)
    expect(sent(id, 'episode', LAST.episode)).not.toContain(told)

    for (const medium of ['chapter', 'film'] as const) {
      expect(sent(id, medium, LAST[medium])).toContain(told)
      expect(sent(id, medium, LAST[medium])).not.toContain(shown)
    }
  })

  it('has Dippet met in the headmaster’s office in the books alone', () => {
    expect(office('chapter', 30)).toContain('professor-dippet')
    expect(office('film', 2)).toContain('headmasters-office')
    expect(office('film', 2)).not.toContain('professor-dippet')
  })

  it('heads its cast with the leads', () => {
    expect(archive.leads['the-chamber-of-secrets']).toStrictEqual([
      'harry-potter',
      'ron-weasley',
      'hermione-granger',
      'albus-dumbledore',
      'rubeus-hagrid',
      'dobby',
      'gilderoy-lockhart',
      'ginny-weasley',
      'draco-malfoy',
    ])
  })

  it.each([
    ['dobby', 35, 'Malfoy'],
    ['dobby', 35, 'Free house-elf'],
    ['gilderoy-lockhart', 21, 'Defence Against'],
    ['gilderoy-lockhart', 33, 'took credit'],
    ['gilderoy-lockhart', 34, 'lost his memory'],
    ['gilderoy-lockhart', 35, 'left Hogwarts'],
  ])('keeps of %s, until chapter %i: %s', (id, chapter, late) => {
    expect(sent(id, 'chapter', chapter - 1)).not.toContain(late)
    expect(sent(id, 'chapter', chapter)).toContain(late)
  })

  it.each([
    ['dobby', 35, 'Serviva i Malfoy'],
    ['albus-dumbledore', 31, 'sospeso'],
    ['minerva-mcgonagall', 32, 'Preside provvisoria'],
    ['rubeus-hagrid', 31, 'Prigioniero ad Azkaban'],
    ['filch', 26, 'senza poteri'],
    ['draco-malfoy', 24, 'Cercatore di Serpeverde'],
    ['ron-weasley', 22, 'secondo anno'],
    ['ginny-weasley', 22, 'Studentessa del primo anno'],
    ['gilderoy-lockhart', 33, 'imprese altrui'],
    ['gilderoy-lockhart', 34, 'perso la memoria'],
    ['gilderoy-lockhart', 35, 'lasciato Hogwarts'],
  ])('keeps of %s in Italian, until chapter %i: %s', (id, chapter, late) => {
    const page = (count: number): string => {
      const reader = readerFor(archive, bookmarkAt('chapter', count), 'it')

      return JSON.stringify(characterPage(id, reader))
    }

    expect(page(chapter - 1)).not.toContain(late)
    expect(page(chapter)).toContain(late)
  })
})

describe('what the first story says of its own year', () => {
  it.each([
    ['quirrell', 'One of the teachers'],
    ['neville-longbottom', 'A first-year who'],
  ])('no longer says of %s: %s', (id, stale) => {
    expect(sent(id, 'chapter', 35)).not.toContain(stale)
    expect(sent(id, 'film', 2)).not.toContain(stale)
  })

  it('dates the ban on the third-floor corridor', () => {
    expect(sent('filch', 'film', 2)).toContain('out of bounds that year')

    const reader = readerFor(archive, bookmarkAt('chapter', 35), 'en')
    const page = JSON.stringify(placePage('third-floor-corridor', reader))

    expect(page).toContain('closed to students in Harry’s first year')
    expect(page).toContain('forbidden that year')
    expect(page).toContain('At the first feast of Harry’s first year')
  })
})

describe('what the first story keeps for its end', () => {
  const secret = 'served Lord Voldemort'

  it('tells whom Quirrell serves at chapter 17 and film 1', () => {
    expect(sent('quirrell', 'chapter', 16)).not.toContain(secret)
    expect(sent('quirrell', 'chapter', 17)).toContain(secret)
    expect(sent('quirrell', 'film', 1)).toContain(secret)
  })

  it('never tells it to a reader by episode', () => {
    for (const episode of [2, 3, 8]) {
      expect(sent('quirrell', 'episode', episode)).not.toContain(secret)
      expect(sent('quirrell', 'episode', episode)).not.toContain('deceased')
    }
  })

  it('puts the turban on at the feast and takes it off at the same points', () => {
    const quirrell = entityOf('quirrell')
    const strokes = (medium: Medium, count: number): unknown =>
      drawingOf(quirrell, readerAt(medium, count)).strokes
    const [worn, unwound] = (REDRAWINGS['quirrell'] ?? []).map(
      ({ value }) => value,
    )

    expect(unwound).toBeDefined()
    expect(strokes('chapter', 6)).toStrictEqual(DRAWINGS.quirrell)
    expect(strokes('chapter', 7)).toStrictEqual(worn)
    expect(strokes('chapter', 16)).toStrictEqual(worn)
    expect(strokes('chapter', 17)).toStrictEqual(unwound)
    expect(strokes('film', 1)).toStrictEqual(unwound)
    expect(strokes('episode', 8)).toStrictEqual(DRAWINGS.quirrell)
  })

  it.each([
    ['hogwarts', 'chapter', 6],
    ['hogwarts', 'episode', 2],
    ['third-floor-corridor', 'chapter', 9],
    ['dobby', 'chapter', 35],
  ] as const)('redraws %s at %s %i, not before', (id, medium, at) => {
    const strokes = (count: number): unknown =>
      drawingOf(entityOf(id), readerAt(medium, count)).strokes

    expect(strokes(at - 1)).toStrictEqual(DRAWINGS[id])
    expect(strokes(at)).toStrictEqual(REDRAWINGS[id]?.[0]?.value)
  })

  it('says Quirrell’s subject at once, and not in the show', () => {
    expect(sent('quirrell', 'chapter', 5)).toContain('Defence Against')
    expect(sent('quirrell', 'film', 1)).toContain('served Lord Voldemort')
    expect(sent('quirrell', 'episode', 8)).not.toContain('Defence Against')
    expect(sent('quirrell', 'episode', 2)).toContain('Hogwarts teacher')
  })

  it('says Flitwick’s subject to a reader of the books alone', () => {
    expect(sent('flitwick', 'chapter', 9)).toContain('Charms teacher')
    expect(sent('flitwick', 'film', 1)).toContain('Hogwarts teacher')
    expect(sent('flitwick', 'film', 8)).not.toContain('Charms')
  })

  it('says Snape’s subject at once, and not in the show', () => {
    expect(sent('severus-snape', 'chapter', 7)).toContain('Potions teacher')
    expect(sent('severus-snape', 'film', 1)).toContain('Potions teacher')
    expect(sent('severus-snape', 'episode', 8)).not.toContain('Potions')
    expect(sent('severus-snape', 'episode', 2)).toContain('Hogwarts teacher')
  })

  it('tells that Snape protected Harry at chapter 17, and not in the show', () => {
    expect(sent('severus-snape', 'chapter', 16)).not.toContain('protected')
    expect(sent('severus-snape', 'chapter', 17)).toContain('protected')
    expect(sent('severus-snape', 'film', 1)).toContain('protected')
    expect(sent('severus-snape', 'episode', 8)).not.toContain('protected')
  })

  it.each([
    ['chapter', 14, 'unknown'],
    ['chapter', 15, 'alive'],
    ['film', 1, 'alive'],
    ['episode', 8, 'unknown'],
  ] as const)('reads Voldemort by %s %i as %s', (medium, count, status) => {
    const reader = readerAt(medium, count)

    expect(archive.latestOf(reader, entityOf('lord-voldemort'), 'status')).toBe(
      status,
    )
  })

  it.each([
    ['chapter', 6],
    ['episode', 1],
  ] as const)('sorts Harry after %s %i', (medium, before) => {
    expect(sent('harry-potter', medium, before)).not.toContain('Gryffindor')
    expect(sent('harry-potter', medium, before + 1)).toContain('Gryffindor')
  })
})

/** The dated fields a step of the first story is filed in. */
const FIELDS = ['role', 'affiliation', 'status', 'redrawing'] as const

/** A character's steps past the aired episodes that the show does tell. */
function lateSteps(entity: (typeof archive.characters)[number]): string[] {
  return FIELDS.flatMap((field) => {
    const late = archive
      .datedOf(entity, field)
      .filter(({ gate }) => gate.revealedAtEpisode > 2)
      .filter(({ gate }) => toldIn(gate, 'episode'))
    return late.map(() => `${entity.id}.${field}`)
  })
}

describe('the steps of the first story', () => {
  it('leaves no step for the end of the season to open by itself', () => {
    // Episode 8 only orders what the show has not told: a step filed there
    // must say so, or it would open when the season ends.
    expect(
      archive.characters.flatMap((entity) => lateSteps(entity)),
    ).toStrictEqual([])
  })
})
