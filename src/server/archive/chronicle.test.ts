import { describe, expect, it } from 'vitest'

import {
  characters,
  dossierOf,
  getCharacter,
} from '~/data/series/one-piece/characters'
import type { Entity } from '~/data/types'
import type { Locale } from '~/i18n/locales'
import { opReaderFor as readerFor } from '~/test/archive'

import {
  CHRONICLE_OPEN,
  chronicleOf,
  chronicleRestOf,
  type ResolveName,
  segmentsOf,
} from './chronicle.server'
import type { Reader } from './reader.server'

function ep(episode: number, locale: Locale = 'en'): Reader {
  return readerFor({ mode: 'episode', episode }, locale)
}

function ch(chapter: number): Reader {
  return readerFor({ mode: 'chapter', chapter }, 'en')
}

/** The two names a hand-written paragraph links. */
const NAMES: Record<string, string> = {
  'koby': 'Koby',
  'roronoa-zoro': 'Roronoa Zoro',
}

const resolve: ResolveName = (id) => NAMES[id]

/** A character the archive is known to file, or the test is wrong. */
function onFile(id: string): Entity {
  const entity = getCharacter(id)
  if (entity === undefined) {
    throw new Error(`${id} is not filed`)
  }

  return entity
}

const LUFFY = onFile('monkey-d-luffy')
const LUFFYS = dossierOf(LUFFY)?.chronicle ?? []

describe('the stories a bookmark reaches', () => {
  it('gives every story reached, latest first, and none not yet reached', () => {
    const third = LUFFYS[2]?.episode ?? 0
    const marks = chronicleOf(LUFFY, ep(third)).entries.map(
      (entry) => entry.revealedAtEpisode,
    )

    expect(marks).toStrictEqual(
      LUFFYS.slice(0, 3)
        .map((s) => s.episode)
        .toReversed(),
    )
    expect(chronicleOf(LUFFY, ep(third - 1)).entries).toHaveLength(2)
  })

  it('counts down in the reader’s own unit', () => {
    // Fullbody's second story is a later episode but an earlier chapter: a
    // manga reader's column still runs latest first.
    const fullbody = onFile('fullbody')
    const chapters = chronicleOf(fullbody, ch(300)).entries.map(
      (entry) => entry.revealedAtChapter,
    )
    const episodes = chronicleOf(fullbody, ep(200)).entries.map(
      (entry) => entry.revealedAtEpisode,
    )

    expect(chapters).toStrictEqual([218, 96, 53, 47])
    expect(episodes).toStrictEqual([129, 45, 21, 20])
  })

  it('answers in the reader’s locale', () => {
    const first = LUFFYS[0]
    const [entry] = chronicleOf(LUFFY, ep(first?.episode ?? 0, 'it')).entries

    expect(entry?.title).toBe(first?.value.title.it)
  })

  it('never sends the key a story shares with other chronicles', () => {
    // The key can tell what a scene is about; the page needs only its words.
    const sanji = onFile('sanji')
    const keys = (dossierOf(sanji)?.chronicle ?? []).flatMap(
      ({ value }) => value.event ?? [],
    )
    const sent = JSON.stringify([
      chronicleOf(sanji, ep(1200)),
      chronicleRestOf('sanji', ep(1200)),
    ])

    expect(keys).toContain('stronger-than-light')
    expect(keys.filter((key) => sent.includes(key))).toStrictEqual([])
  })

  it('has nothing to say for a dossier with no chronicle', () => {
    const silent = characters.filter(
      (character) => dossierOf(character)?.chronicle === undefined,
    )

    expect(silent.length).toBeGreaterThan(0)

    for (const character of silent) {
      expect(chronicleOf(character, ep(1200)), character.id).toStrictEqual({
        mode: 'chronicle',
        entries: [],
        rest: 0,
      })
    }
  })
})

describe('the stories left for the button', () => {
  const late = ep(1200)

  it('opens with the latest few and counts what waits', () => {
    expect(LUFFYS.length).toBeGreaterThan(CHRONICLE_OPEN)

    const page = chronicleOf(LUFFY, late)

    expect(page.entries).toHaveLength(CHRONICLE_OPEN)
    expect(page.rest).toBe(LUFFYS.length - CHRONICLE_OPEN)
  })

  it('serves the rest in order, after the page, and only what is reached', () => {
    const page = chronicleOf(LUFFY, late)
    const rest = chronicleRestOf('monkey-d-luffy', late)
    const marks = [...page.entries, ...rest].map(
      (entry) => entry.revealedAtEpisode,
    )

    expect(rest).toHaveLength(page.rest)
    expect(marks).toStrictEqual(marks.toSorted((a, b) => b - a))
    expect(chronicleRestOf('monkey-d-luffy', ep(1))).toStrictEqual([])
    expect(chronicleRestOf('not-a-character', late)).toStrictEqual([])
  })
})

// #2319: two stories one chapter opens, and the later one is filed second.
describe('two stories of one chapter', () => {
  it('come out latest first, like an episode reader’s', () => {
    const filed = LUFFYS.map((story) => story.value.title.en)
    // At 726 and 734, both chapter 795.
    const titles = [
      ...chronicleOf(LUFFY, ch(795)).entries,
      ...chronicleRestOf('monkey-d-luffy', ch(795)),
    ].map((entry) => entry.title)

    expect(titles.slice(0, 2)).toStrictEqual([
      'The cage comes apart',
      'Gear Fourth',
    ])
    expect(titles).toStrictEqual(
      filed.slice(0, filed.indexOf('The cage comes apart') + 1).toReversed(),
    )
  })

  it('leave the earlier one for the button when the cut falls between', () => {
    // Enel's 171 and 167, both chapter 280, are his fifth and sixth from last.
    const page = chronicleOf(onFile('enel'), ch(2000)).entries
    const rest = chronicleRestOf('enel', ch(2000))

    expect(page.at(-1)?.title).toBe('Only five will remain')
    expect(rest[0]?.title).toBe('No failures like Satori’s')
  })
})

describe('the markers in a story', () => {
  it('prints the record’s own name for a bare marker', () => {
    expect(segmentsOf('Meets [[koby]] below deck.', resolve)).toStrictEqual([
      { kind: 'text', text: 'Meets ' },
      { kind: 'link', id: 'koby', name: 'Koby' },
      { kind: 'text', text: ' below deck.' },
    ])
  })

  it('prints the shown text when the marker gives one', () => {
    expect(segmentsOf('[[roronoa-zoro|Zoro]] waits.', resolve)).toStrictEqual([
      { kind: 'link', id: 'roronoa-zoro', name: 'Zoro' },
      { kind: 'text', text: ' waits.' },
    ])
  })

  it('falls back to plain text for an id the archive does not file', () => {
    // A dead link is worse than a name: the data tests hold that this never
    // happens, so the page fails closed rather than pointing at nothing.
    expect(
      segmentsOf('With [[nobody|a stranger]] and [[ghost]].', resolve),
    ).toStrictEqual([
      { kind: 'text', text: 'With ' },
      { kind: 'text', text: 'a stranger' },
      { kind: 'text', text: ' and ' },
      { kind: 'text', text: 'ghost' },
      { kind: 'text', text: '.' },
    ])
  })

  it('leaves a paragraph without markers as one run of text', () => {
    expect(segmentsOf('Nothing to link.', resolve)).toStrictEqual([
      { kind: 'text', text: 'Nothing to link.' },
    ])
  })

  it('leaves a bracket that is not a marker as words', () => {
    expect(segmentsOf('A [[Bad Marker]] and [[open', resolve)).toStrictEqual([
      { kind: 'text', text: 'A [[Bad Marker]] and [[open' },
    ])
  })

  it('still links the markers after a bracket that is not one', () => {
    // One slip in a paragraph must not cost it every link that follows.
    expect(
      segmentsOf('A [[Bad Marker]] then [[koby]].', resolve),
    ).toStrictEqual([
      { kind: 'text', text: 'A [[Bad Marker]] then ' },
      { kind: 'link', id: 'koby', name: 'Koby' },
      { kind: 'text', text: '.' },
    ])
  })
})

/**
 * The scene both episode-126 stories tell, read off the wiki's Chapter 210
 * and Episode 126 pages (#1682): Luffy drives Crocodile through the ceiling
 * of the tomb, and the rain begins over Alubarna.
 */
const RAIN = { episode: 126, chapter: 210 }

describe('the episode-126 stories', () => {
  it.each([
    ['monkey-d-luffy', 'Rain over Alubarna'],
    ['crocodile', 'Through the ceiling, into the rain'],
  ])('open %s’s “%s” at the scene, not before', (id, title) => {
    const titles = (r: Reader): string[] =>
      [...chronicleOf(onFile(id), r).entries, ...chronicleRestOf(id, r)].map(
        (entry) => entry.title,
      )

    expect(titles(ep(RAIN.episode - 1))).not.toContain(title)
    expect(titles(ep(RAIN.episode))).toContain(title)
    expect(titles(ch(RAIN.chapter - 1))).not.toContain(title)
    expect(titles(ch(RAIN.chapter))).toContain(title)
  })
})

/**
 * The last event Chopper’s “Cherry blossoms in the snow” tells, read off the
 * wiki’s Episode 91 and Chapter 154 pages (#2143): he is aboard the Going
 * Merry, the crew’s new doctor.
 */
const ABOARD = { episode: 91, chapter: 154 }

/** Chapter 149, where Chopper’s kick knocks Chessmarimo out (the wiki’s page). */
const KNOCKOUT_CHAPTER = 149

/** The titles of every Chopper story a reader reaches. */
function choppersTitles(r: Reader): string[] {
  return [
    ...chronicleOf(onFile('tony-tony-chopper'), r).entries,
    ...chronicleRestOf('tony-tony-chopper', r),
  ].map((entry) => entry.title)
}

describe('Chopper’s departure from Drum', () => {
  it('opens at the episode and chapter that put him aboard, not before', () => {
    const title = 'Cherry blossoms in the snow'

    expect(choppersTitles(ep(ABOARD.episode - 1))).not.toContain(title)
    expect(choppersTitles(ep(ABOARD.episode))).toContain(title)
    expect(choppersTitles(ch(ABOARD.chapter - 1))).not.toContain(title)
    expect(choppersTitles(ch(ABOARD.chapter))).toContain(title)
  })

  it('opens the Chessmarimo fight at its chapter, 149, not before', () => {
    const title = 'Seven forms, alone'

    expect(choppersTitles(ch(KNOCKOUT_CHAPTER - 1))).not.toContain(title)
    expect(choppersTitles(ch(KNOCKOUT_CHAPTER))).toContain(title)
  })

  it('lists the Chessmarimo fight, chapter 149, before he sails', () => {
    // Chapter 149 ends the fight (the wiki's Chapter 149 page): a manga
    // reader at the departure has both stories, latest first.
    expect(choppersTitles(ch(ABOARD.chapter)).slice(0, 2)).toStrictEqual([
      'Cherry blossoms in the snow',
      'Seven forms, alone',
    ])
  })
})
