import { describe, expect, it } from 'vitest'

import type { Entity, LocalizedText } from '~/data/types'
import type { Bookmark } from '~/lib/progress/episode'
import type { CharacterStatus } from '~/lib/view/records'
import { bookmarkAt, gateCases, opened, sidesOf, type Unit } from '~/test/gates'
import { loadedSeries } from '~/test/series'

import { characterPage } from './pages.server'
import { readerFor } from './reader.server'

const { archive } = loadedSeries('game-of-thrones')

/**
 * The earlier records' waiting pins beyond the Wall, checked against the
 * sixth stage (#1986, the inventory's section 4): each step at the episode
 * and chapter that tell it, by hand from the wikis, never read from the
 * archive; `source` for one medium alone, whose other number only orders it.
 */
const STEPS: {
  chapter: number
  en: string
  episode: number
  id: string
  it: string
  source?: Unit
}[] = [
  // "The Children" and Bran II of A Dance with Dragons: the cave.
  {
    id: 'bran-stark',
    en: 'In the cave of the children of the forest, beyond the Wall',
    it: 'Nella grotta dei figli della foresta, oltre la Barriera',
    episode: 40,
    chapter: 285,
  },
  // "The Old Gods and the New" and Theon IV of A Clash of Kings.
  {
    id: 'hodor',
    en: 'On the run with Bran and Rickon Stark',
    it: 'In fuga con Bran e Rickon Stark',
    episode: 16,
    chapter: 124,
  },
  // "Dark Wings, Dark Words" and Bran VII of A Clash of Kings.
  {
    id: 'hodor',
    en: 'On the road north with Bran Stark',
    it: 'In viaggio verso nord con Bran Stark',
    episode: 22,
    chapter: 143,
  },
  // "Mhysa" and Bran IV of A Storm of Swords.
  {
    id: 'hodor',
    en: 'Beyond the Wall with Bran Stark',
    it: 'Oltre la Barriera con Bran Stark',
    episode: 30,
    chapter: 200,
  },
  // "The Children" and Bran II of A Dance with Dragons.
  {
    id: 'hodor',
    en: 'With Bran Stark in the cave of the children of the forest, beyond the Wall',
    it: 'Con Bran Stark nella grotta dei figli della foresta, oltre la Barriera',
    episode: 40,
    chapter: 285,
  },
  // Bran III: the name he gives Bran.
  {
    id: 'three-eyed-crow',
    en: 'Greenseer in the cave beyond the Wall, once a lord named Brynden',
    it: 'Veggente verde nella grotta oltre la Barriera, un tempo un lord di nome Brynden',
    episode: 52,
    chapter: 306,
    source: 'chapter',
  },
]

/**
 * The crow opens in "The Children" and, in the books, at Bran III: no quote
 * read says his name in Bran II (285), where Bran meets him.
 */
const CROW = { id: 'three-eyed-crow', episode: 40, chapter: 306 }

/**
 * The show's own status steps of the inventory, by the episode that tells
 * them: the books tell none, so each record's last status there is `books`.
 */
const SHOW_STATUS: {
  books: CharacterStatus
  id: string
  steps: [episode: number, value: CharacterStatus][]
}[] = [
  {
    id: 'bran-stark',
    books: 'alive',
    steps: [
      [34, 'captured'],
      [35, 'alive'],
    ],
  },
  {
    id: 'hodor',
    books: 'alive',
    steps: [
      [34, 'captured'],
      [35, 'alive'],
      [55, 'deceased'],
    ],
  },
  {
    id: 'meera-reed',
    books: 'alive',
    steps: [
      [34, 'captured'],
      [35, 'alive'],
    ],
  },
  {
    id: 'jojen-reed',
    books: 'alive',
    steps: [
      [34, 'captured'],
      [35, 'alive'],
      [40, 'deceased'],
    ],
  },
  { id: 'summer-direwolf', books: 'alive', steps: [[55, 'deceased']] },
  { id: 'benjen-stark', books: 'missing', steps: [[56, 'alive']] },
]

/** The sixth stage's first and last chapters (#1937). */
const DANCE = { first: 272, last: 344 }

/** The other medium's last count, past every number that orders a row. */
function otherCeiling(source: Unit): Bookmark {
  return source === 'episode' ?
      { mode: 'chapter', chapter: archive.series.chapterCeiling }
    : { mode: 'episode', episode: archive.series.episodeCeiling }
}

function character(id: string): Entity {
  const record = archive.getCharacter(id)
  if (record === undefined) {
    throw new Error(`Missing ${id} fixture`)
  }
  return record
}

/** The role a reader at this bookmark sees on this record. */
function roleAt(id: string, bookmark: Bookmark): LocalizedText | undefined {
  const value = archive.latestOf(
    readerFor(archive, bookmark, 'en'),
    character(id),
    'role',
  )
  return typeof value === 'object' ? value : undefined
}

/** The status a reader at this count of this unit sees on this record. */
function statusAt(id: string, unit: Unit, count: number): unknown {
  return archive.latestOf(
    readerFor(archive, bookmarkAt(unit, count), 'en'),
    character(id),
    'status',
  )
}

/** The affiliation a reader at this bookmark sees on the crow. */
function crowAffiliation(bookmark: Bookmark): unknown {
  return archive.latestOf(
    readerFor(archive, bookmark, 'en'),
    character(CROW.id),
    'affiliation',
  )
}

/** The crow's whole page for a reader at this bookmark, as JSON. */
function crowPage(bookmark: Bookmark): string {
  return JSON.stringify(
    characterPage(CROW.id, readerFor(archive, bookmark, 'en')) ?? null,
  )
}

describe.each(
  STEPS.flatMap((step) =>
    sidesOf(step, archive.series).map((side) => ({ ...step, ...side })),
  ),
)('$id: role “$en” by $unit', ({ before, en, id, it: italian, reached }) => {
  it('at its pin, not one before', () => {
    expect(roleAt(id, before)?.en).not.toBe(en)
    expect(roleAt(id, reached)).toStrictEqual({ en, it: italian })
  })
})

describe('the three-eyed crow in both media', () => {
  it.each(gateCases([CROW], archive.series))(
    'opens by $unit in $locale at its gate, not one before',
    ({ before, locale, reached }) => {
      expect(opened(CROW.id, readerFor(archive, before, locale))).toBe(false)
      expect(opened(CROW.id, readerFor(archive, reached, locale))).toBe(true)
    },
  )

  it('gives Bran his name in the books alone, at Bran III', () => {
    expect(crowPage({ mode: 'chapter', chapter: 305 })).not.toContain('Brynden')
    expect(crowPage({ mode: 'chapter', chapter: 306 })).toContain('Brynden')
    expect(crowPage(otherCeiling('chapter'))).not.toContain('Brynden')
  })

  it('opens on screen as a greenseer, alive and sworn to no one', () => {
    const gate = bookmarkAt('episode', CROW.episode)

    expect(statusAt(CROW.id, 'episode', CROW.episode)).toBe('alive')
    expect(roleAt(CROW.id, gate)).toStrictEqual({
      en: 'Greenseer in the cave beyond the Wall',
      it: 'Veggente verde nella grotta oltre la Barriera',
    })
    expect(crowAffiliation(gate)).toStrictEqual({
      en: 'No allegiance',
      it: 'Nessuna fedeltà',
    })
  })

  it('is alive in the cave to the end of the books', () => {
    const gate = bookmarkAt('chapter', CROW.chapter)

    expect(crowAffiliation(gate)).toStrictEqual({
      en: 'No allegiance',
      it: 'Nessuna fedeltà',
    })
    expect(statusAt(CROW.id, 'chapter', CROW.chapter)).toBe('alive')
    expect(statusAt(CROW.id, 'chapter', DANCE.last)).toBe('alive')
  })
})

describe.each(
  SHOW_STATUS.flatMap(({ id, steps }) =>
    steps.map(([episode, value]) => ({ id, episode, value })),
  ),
)('$id: $value at episode $episode', ({ id, episode, value }) => {
  it('at its episode, not one before', () => {
    expect(statusAt(id, 'episode', episode - 1)).not.toBe(value)
    expect(statusAt(id, 'episode', episode)).toBe(value)
  })
})

describe.each(SHOW_STATUS)('$id in the books', ({ books, id }) => {
  it(`is ${books} at every chapter of the stage`, () => {
    const seen = new Set<unknown>()
    for (let chapter = DANCE.first; chapter <= DANCE.last; chapter += 1) {
      seen.add(statusAt(id, 'chapter', chapter))
    }

    expect([...seen]).toStrictEqual([books])
  })
})
