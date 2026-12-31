import { describe, expect, it } from 'vitest'

import { DRAWINGS, REDRAWINGS } from '~/data/series/game-of-thrones/art'
import { type Locale, LOCALES } from '~/i18n/locales'
import { recordIn, slotOpen, type Unit } from '~/test/gates'
import { loadedSeries } from '~/test/series'
import { reader } from '~/test/thrones'
import {
  cardOn,
  checkPins,
  people,
  type RelationshipPin,
  typeOn,
} from '~/test/thronesRelationships'

import { characterPage, relationshipsPage } from './pages.server'
import { placePage } from './placePage.server'
import { drawingOf } from './project.server'
import { pageReader, pageUnit, type Reader } from './reader.server'

const { archive } = loadedSeries('game-of-thrones')

// Tyene Sand's show side (#2599, owner ruling 2026-12-30). The books open
// her at The Captain of Guards (228); the show at "The Queen's Justice"
// (63), where Varys reports her captured. Every number here is written by
// hand from the Game of Thrones Wiki, never read from the archive.
const ID = 'tyene-sand'

/** Her gate in each medium. */
const GATE: Record<Unit, number> = { episode: 63, chapter: 228 }

/** The show's last episode, and the books' last site chapter. */
const END: Record<Unit, number> = { episode: 73, chapter: 344 }

/**
 * The last episode each card keeps its gate wording, where season 8 rewords
 * it: Cersei is named "then queen" from her death at 72 (#2634).
 */
const REWORDED: Partial<Record<string, number>> = { 'cersei-lannister': 71 }

/** Her show steps at her gate, each the show's alone. */
const SHOW_ROLE = {
  en: 'Sand Snake, Queen Cersei’s prisoner',
  it: 'Serpe delle Sabbie, prigioniera della regina Cersei',
}
const SHOW_AFFILIATION = {
  en: 'Sand Snakes, Dorne',
  it: 'Serpi delle Sabbie, Dorne',
}

/** A phrase of each log, to tell which one a page prints. */
const SHOW_LOG = {
  en: 'who poisons her with a kiss',
  it: 'che la avvelena con un bacio',
}
const BOOK_LOG = {
  en: 'She urges her uncle Doran',
  it: 'Consiglia allo zio Doran',
}

/** Her show cards, all at her gate, ordered by chapter 344. */
const PINS: (RelationshipPin & { type: Record<Locale, string> })[] = [
  {
    owner: ID,
    person: 'ellaria-sand',
    type: { en: 'Mother', it: 'Madre' },
    unit: 'episode',
    at: 63,
    order: 344,
    words: {
      en: 'so that Ellaria must watch her daughter die',
      it: 'perché Ellaria guardi morire la figlia',
    },
  },
  {
    owner: ID,
    person: 'oberyn-martell',
    type: { en: 'Father', it: 'Padre' },
    unit: 'episode',
    at: 63,
    order: 344,
    words: {
      en: 'Cersei recalls how Oberyn died',
      it: 'Cersei ricorda come è morto Oberyn',
    },
  },
  {
    owner: ID,
    person: 'cersei-lannister',
    type: { en: 'Queen', it: 'Regina' },
    unit: 'episode',
    at: 63,
    order: 344,
    words: {
      en: 'Cersei kisses Tyene with the same poison',
      it: 'Cersei bacia Tyene con lo stesso veleno',
    },
  },
  {
    owner: ID,
    person: 'euron-greyjoy',
    type: { en: 'Captor', it: 'Carceriere' },
    unit: 'episode',
    at: 63,
    order: 344,
    words: {
      en: 'His men overpower Tyene below decks',
      it: 'I suoi uomini sopraffanno Tyene sottocoperta',
    },
  },
]

/** The people her book page shows at her book gate. */
const BOOK_PEOPLE = [
  'areo-hotah',
  'doran-martell',
  'myrcella-baratheon',
  'nymeria-sand',
  'oberyn-martell',
]

const byId = (a: string, b: string): number => a.localeCompare(b)

/**
 * Her page with no bookmark, as it stood before her show side opened: the
 * books' page at her book gate (#2599, review round 1).
 */
const UNBOOKED = {
  en: {
    role: 'Bastard daughter of Oberyn Martell',
    affiliation: 'Sand Snakes, House Martell',
    story: 'The embroidery',
  },
  it: {
    role: 'Figlia bastarda di Oberyn Martell',
    affiliation: 'Serpi delle Sabbie, Casa Martell',
    story: 'Il ricamo',
  },
}

/** The reader her page is drawn for with no bookmark. */
function unbooked(locale: Locale): Reader {
  return pageReader(archive, null, { id: ID, locale })
}

/** Her role for a reader at this count who lifts her: "Show anyway". */
function liftedRole(unit: Unit, count: number, locale: Locale): string {
  const r = reader(unit, count, locale)
  return r.archive.roleOf(r, recordIn(archive, ID))?.[locale] ?? ''
}

/** Her status for a reader at this count. */
function statusAt(unit: Unit, count: number): string | undefined {
  return archive.latestOf(reader(unit, count), recordIn(archive, ID), 'status')
}

/** Sunspear's page for a reader at this count, as one string. */
function sunspearAt(unit: Unit, count: number): string {
  return JSON.stringify(placePage('sunspear', reader(unit, count)) ?? null)
}

function page(unit: Unit, count: number, locale: Locale = 'en'): string {
  return JSON.stringify(characterPage(ID, reader(unit, count, locale)) ?? null)
}

describe.each(LOCALES)('Tyene Sand’s show side in %s', (locale) => {
  it.each(['episode', 'chapter'] as const)(
    'opens her by %s at her gate, and not one before',
    (unit) => {
      expect(slotOpen(ID, reader(unit, GATE[unit] - 1, locale))).toBe(false)
      expect(slotOpen(ID, reader(unit, GATE[unit], locale))).toBe(true)
    },
  )

  it('gives a show reader the show’s log, and a book reader the books’', () => {
    const shown = page('episode', GATE.episode, locale)
    const told = page('chapter', END.chapter, locale)

    expect(shown).toContain(SHOW_LOG[locale])
    expect(shown).not.toContain(BOOK_LOG[locale])
    expect(told).toContain(BOOK_LOG[locale])
    expect(told).not.toContain(SHOW_LOG[locale])
  })

  it('gives a show reader her show role and affiliation at her gate', () => {
    const shown = page('episode', GATE.episode, locale)

    expect(shown).toContain(SHOW_ROLE[locale])
    expect(shown).toContain(SHOW_AFFILIATION[locale])
  })

  it('keeps her show steps off every book page', () => {
    const told = page('chapter', END.chapter, locale)

    expect(told).not.toContain(SHOW_ROLE[locale])
    expect(told).not.toContain(SHOW_AFFILIATION[locale])
  })

  checkPins(PINS, locale)

  it.each(PINS)('types her card on $person', ({ person, type }) => {
    expect(typeOn([ID, person], ['episode', GATE.episode], locale)).toBe(
      type[locale],
    )
  })

  it('shows her show cards from her gate to the end of the show', () => {
    const shown = PINS.map(({ person }) => person).toSorted(byId)

    expect(people(ID, ['episode', GATE.episode - 1], locale)).toStrictEqual([])
    for (let count = GATE.episode; count <= END.episode; count += 1) {
      expect(
        people(ID, ['episode', count], locale).toSorted(byId),
        `episode ${String(count)}`,
      ).toStrictEqual(shown)
    }
    for (const { person } of PINS) {
      const kept = REWORDED[person] ?? END.episode

      expect(cardOn([ID, person], ['episode', kept], locale)).toBe(
        cardOn([ID, person], ['episode', GATE.episode], locale),
      )
    }
  })

  it('keeps her book cards on book pages, and the show’s off them', () => {
    expect(
      people(ID, ['chapter', GATE.chapter], locale).toSorted(byId),
    ).toStrictEqual(BOOK_PEOPLE)
    for (const { person } of PINS) {
      expect(cardOn([ID, person], ['chapter', END.chapter], locale)).not.toBe(
        cardOn([ID, person], ['episode', GATE.episode], locale),
      )
    }
  })
})

describe.each(LOCALES)('Tyene Sand’s page with no bookmark in %s', (locale) => {
  it('is the books’ page at her book gate, as before her show side', () => {
    const r = unbooked(locale)
    const shown = characterPage(ID, r)
    const words = JSON.stringify(shown ?? null)

    expect(pageUnit(r)).toStrictEqual({ unit: 'chapter' })
    expect(shown?.detail.log).toContain(BOOK_LOG[locale])
    expect(words).not.toContain(SHOW_LOG[locale])
    expect(words).toContain(`"role":"${UNBOOKED[locale].role}"`)
    expect(words).not.toContain(SHOW_ROLE[locale])
    expect(words).toContain(`"affiliation":"${UNBOOKED[locale].affiliation}"`)
    expect(words).not.toContain(SHOW_AFFILIATION[locale])
    expect(words).toContain('"status":"captured"')
    expect(words).toContain(`"title":"${UNBOOKED[locale].story}"`)
  })

  it('shows her book cards, and none of the show’s', () => {
    expect(
      relationshipsPage(ID, unbooked(locale))
        .map(({ person }) => person.id)
        .toSorted(byId),
    ).toStrictEqual(BOOK_PEOPLE)
  })

  it('draws the books’ embroidery', () => {
    expect(
      drawingOf(recordIn(archive, ID), unbooked(locale)).strokes,
    ).toStrictEqual(DRAWINGS[ID])
  })

  // "Show anyway" before either gate: a book reader is never handed the
  // show's role; a show reader peeks at the role her show gate files.
  it('lifts her with the role her reader’s medium files first', () => {
    expect(liftedRole('chapter', GATE.chapter - 1, locale)).toBe(
      UNBOOKED[locale].role,
    )
    expect(liftedRole('episode', GATE.episode - 1, locale)).toBe(
      SHOW_ROLE[locale],
    )
  })
})

describe('Tyene Sand’s book entries', () => {
  // An entry the books alone tell keeps its own ordering episode: her show
  // gate does not reach a book reader (#2599).
  it('keeps the episode that orders her first book story', () => {
    const [first] = archive.datedOf(recordIn(archive, ID), 'chronicle')

    expect(first?.gate).toStrictEqual({
      revealedAtEpisode: 42,
      revealedAtChapter: GATE.chapter,
      source: 'chapter',
    })
  })
})

describe('Tyene Sand’s show status', () => {
  it('files her dead at her show gate, and never for a book reader', () => {
    expect(statusAt('episode', GATE.episode)).toBe('deceased')
    expect(statusAt('episode', END.episode)).toBe('deceased')
    expect(statusAt('chapter', GATE.chapter)).toBe('captured')
    expect(statusAt('chapter', 310)).toBe('alive')
    expect(statusAt('chapter', END.chapter)).toBe('alive')
  })
})

describe('Tyene Sand’s drawings', () => {
  const entity = recordIn(archive, ID)
  const stage = REDRAWINGS[ID]?.[0]

  it('draws the show’s daggers from her show gate', () => {
    expect(stage?.episode).toBe(GATE.episode)
    expect(stage?.chapter).toBe(END.chapter)
    expect(stage?.source).toBe('episode')
    expect(
      drawingOf(entity, reader('episode', GATE.episode)).strokes,
    ).toStrictEqual(stage?.value)
    expect(
      drawingOf(entity, reader('episode', END.episode)).strokes,
    ).toStrictEqual(stage?.value)
  })

  it('keeps the books’ embroidery for a book reader to the end', () => {
    expect(
      drawingOf(entity, reader('chapter', GATE.chapter)).strokes,
    ).toStrictEqual(DRAWINGS[ID])
    expect(
      drawingOf(entity, reader('chapter', END.chapter)).strokes,
    ).toStrictEqual(DRAWINGS[ID])
  })
})

describe('Sunspear’s records', () => {
  it('meets Tyene there in the books, never in the show', () => {
    expect(sunspearAt('chapter', GATE.chapter)).toContain(`"${ID}"`)
    expect(sunspearAt('episode', END.episode)).not.toContain(`"${ID}"`)
  })
})
