import { describe, expect, it } from 'vitest'

import type { Locale } from '~/i18n/locales'
import type { Bookmark } from '~/lib/progress/episode'
import type { DebutView } from '~/lib/view/debut'
import { loadedSeries } from '~/test/series'

import { abilityPage } from './abilities.server'
import { characterPage } from './pages.server'
import { placePage } from './placePage.server'
import { pageReader, type Reader } from './reader.server'

/**
 * Pins for a record page's debut (#1828), a snapshot of the data checked
 * against each record's threshold in `records/`: the page at its record's
 * first appearance lists the arc, the places, the seats and the characters
 * open there, and nothing that opens later. Moving any of them one point
 * past the page turns its row red. The sweep over every record is in
 * `./payloads.test.ts`.
 */

/** One page, at one bookmark. */
interface Ask {
  bookmark: Bookmark
  id: string
  locale?: Locale
}

/** The pages pinned here, each to its debut. */
const PAGES = {
  ability: (id: string, r: Reader) => abilityPage(id, r)?.detail.debut,
  character: (id: string, r: Reader) => characterPage(id, r)?.detail.debut,
  place: (id: string, r: Reader) => {
    const page = placePage(id, r)
    return page !== undefined && 'detail' in page ?
        page.detail.debut
      : undefined
  },
} satisfies Record<string, (id: string, r: Reader) => DebutView | undefined>

/** A record page's debut, as the server draws the page. */
function debutOf(
  slug: string,
  page: keyof typeof PAGES,
  { bookmark, id, locale = 'en' }: Ask,
): DebutView | undefined {
  const { archive } = loadedSeries(slug)
  return PAGES[page](id, pageReader(archive, bookmark, { id, locale }))
}

/** A debut by its ids alone, which the pins name. */
function idsOf(debut: DebutView | undefined): unknown {
  return debut === undefined ? undefined : (
      {
        arc: debut.arc?.id,
        also: debut.also.map(({ id }) => id),
        more: debut.more,
        places: debut.places.map(({ id }) => id),
        seats: debut.seats.map(({ id, title }) => `${id} ${title}`),
      }
    )
}

/** Zoro's debut by ids, at a bookmark. */
const zoroAt = (bookmark: Bookmark): unknown =>
  idsOf(debutOf('one-piece', 'character', { bookmark, id: 'roronoa-zoro' }))

const episode = (at: number): Bookmark => ({ mode: 'episode', episode: at })
const chapter = (at: number): Bookmark => ({ mode: 'chapter', chapter: at })

describe('Zoro’s page, at episode 2 and chapter 3', () => {
  // Helmeppo and Shells Town are at 2 / 3, Koby and Alvida at 1 / 2, Luffy
  // and Roger at 1 / 1. Morgan and Rika are at 2 / 4: an anime viewer has
  // met them at Zoro's episode, a manga reader not yet at his chapter.
  it('with no bookmark, lists what both have reached', () => {
    expect(
      idsOf(
        debutOf('one-piece', 'character', {
          bookmark: null,
          id: 'roronoa-zoro',
        }),
      ),
    ).toStrictEqual({
      arc: 'romance-dawn',
      also: ['helmeppo', 'monkey-d-luffy', 'gold-roger', 'koby', 'alvida'],
      more: 0,
      places: ['shells-town'],
      seats: [],
    })
  })

  it('with an episode bookmark, lists episode 2 wherever the bookmark is', () => {
    expect(zoroAt(episode(500))).toStrictEqual({
      arc: 'romance-dawn',
      also: [
        'helmeppo',
        'morgan',
        'rika',
        'monkey-d-luffy',
        'gold-roger',
        'koby',
        'alvida',
      ],
      more: 0,
      places: ['shells-town'],
      seats: [],
    })
    expect(zoroAt(episode(2))).toStrictEqual(zoroAt(episode(500)))
    // One episode short, the page is covered, and has no debut.
    expect(zoroAt(episode(1))).toBeUndefined()
  })

  it('with a chapter bookmark, lists chapter 3', () => {
    // Shanks, Makino and Benn Beckman are at chapter 1, episode 4.
    expect(zoroAt(chapter(500))).toStrictEqual({
      arc: 'romance-dawn',
      also: [
        'helmeppo',
        'koby',
        'alvida',
        'monkey-d-luffy',
        'gold-roger',
        'shanks',
        'makino',
        'benn-beckman',
      ],
      more: 2,
      places: ['shells-town'],
      seats: [],
    })
  })

  it('names each in the page’s language', () => {
    const debut = debutOf('one-piece', 'character', {
      bookmark: null,
      id: 'roronoa-zoro',
      locale: 'it',
    })

    expect(debut?.also.map(({ name }) => name)).toStrictEqual([
      'Hermeppo',
      'Monkey D. Rufy',
      'Gold Roger',
      'Kobi',
      'Alvida',
    ])
    expect(debut?.places).toStrictEqual([
      { id: 'shells-town', name: 'Sheltz Town' },
    ])
  })
})

describe('a seat held at the first appearance', () => {
  // Shanks is the Red Hair Pirates' captain from episode 4 / chapter 1.
  it('is on the debut, linked to its body', () => {
    expect(
      debutOf('one-piece', 'character', { bookmark: null, id: 'shanks' })
        ?.seats,
    ).toStrictEqual([
      { id: 'red-hair-pirates', title: 'Captain', body: 'Red Hair Pirates' },
    ])
  })

  // Netero is the Hunter Association's Chairman from episode 6 / chapter 12.
  it('is on a Hunter x Hunter page too', () => {
    expect(
      idsOf(
        debutOf('hunter-x-hunter', 'character', {
          bookmark: null,
          id: 'netero',
        }),
      ),
    ).toMatchObject({
      arc: 'hunter-exam-arc',
      places: ['visca-forest-preserve'],
      seats: ['hunter-association Chairman'],
    })
  })
})

describe('a Hunter x Hunter ability’s page', () => {
  // Battle Waltz is at episode 29 / chapter 49, in Heavens Arena (29 / 49).
  it('lists its arc and the characters open there', () => {
    expect(
      idsOf(
        debutOf('hunter-x-hunter', 'ability', {
          bookmark: null,
          id: 'battle-waltz',
        }),
      ),
    ).toStrictEqual({
      arc: 'heavens-arena-arc',
      also: [
        'gido',
        'zushi',
        'wing',
        'gotoh',
        'canary',
        'zeno',
        'kalluto',
        'seaquant',
      ],
      more: 38,
      places: [],
      seats: [],
    })
  })
})

describe('a Game of Thrones character’s page', () => {
  // Eddard Stark is at episode 1 / chapter 2, at Winterfell (1 / 2).
  it('names the season, not an arc', () => {
    const debut = debutOf('game-of-thrones', 'character', {
      bookmark: null,
      id: 'eddard-stark',
    })

    expect(debut?.arc).toStrictEqual({
      id: 'season-1',
      name: 'Season 1',
      summary: 'The show’s first season and the first book, A Game of Thrones.',
    })
    expect(idsOf(debut)).toStrictEqual({
      arc: 'season-1',
      also: [
        'will',
        'gared',
        'waymar-royce',
        'robb-stark',
        'bran-stark',
        'jon-snow',
        'theon-greyjoy',
        'jory-cassel',
      ],
      more: 0,
      places: ['winterfell'],
      seats: [],
    })
  })
})

describe('a place’s page', () => {
  // Syrup Village is at episode 9 / chapter 22, where its arc starts.
  it('lists its arc and no place', () => {
    expect(
      idsOf(
        debutOf('one-piece', 'place', { bookmark: null, id: 'syrup-village' }),
      ),
    ).toMatchObject({ arc: 'syrup-village-arc', places: [], more: 14 })
  })
})
