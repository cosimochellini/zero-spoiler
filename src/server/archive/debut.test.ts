import { describe, expect, it } from 'vitest'

import type { Entity } from '~/data/types'
import type { Locale } from '~/i18n/locales'
import type { Bookmark } from '~/lib/progress/episode'
import type { DebutView } from '~/lib/view/debut'
import { loadedSeries } from '~/test/series'

import { abilityPage } from './abilities.server'
import { characterPage, shelvesPage } from './pages.server'
import { placePage } from './placePage.server'
import { pageReader, type Reader } from './reader.server'

/**
 * Pins for a record page's debut (#1828), a snapshot of the data checked
 * against each record's threshold in `records/`: the page at its record's
 * first appearance lists the arc, the places, the seats and the characters
 * who first appear in the same arc, and nothing that opens later. Moving any of them one point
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
        unit: debut.unit ?? 'episode',
      }
    )
}

/** Zoro's debut by ids, at a bookmark. */
const zoroAt = (bookmark: Bookmark): unknown =>
  idsOf(debutOf('one-piece', 'character', { bookmark, id: 'roronoa-zoro' }))

/** Kite's debut by ids, at a bookmark. */
const kiteAt = (bookmark: Bookmark): unknown =>
  idsOf(debutOf('hunter-x-hunter', 'character', { bookmark, id: 'kite' }))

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
      unit: 'episode',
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
      unit: 'episode',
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
      unit: 'chapter',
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

/** An arc no series files, opening at this episode and chapter. */
function plantedArc(id: string, atEpisode: number, atChapter: number): Entity {
  return {
    id,
    kind: 'arc',
    name: { en: id, it: id },
    summary: { en: id, it: id },
    visual: { art: id, tint: 'orange' },
    revealedAtEpisode: atEpisode,
    revealedAtChapter: atChapter,
  }
}

describe('a debut whose arc at the point is covered', () => {
  // Two arcs planted round Zoro's 2 / 3: one at episode 2 that the manga
  // reaches at chapter 4, one at chapter 3 that the anime reaches at
  // episode 3. The arc at his point is covered in either unit, and the page
  // names none rather than Romance Dawn (owner, 2026-12-14).
  it('names no arc, not an earlier one the reader has seen', () => {
    const { archive } = loadedSeries('one-piece')
    const crossed = {
      ...archive,
      arcs: [
        ...archive.arcs,
        plantedArc('anime-first', 2, 4),
        plantedArc('manga-first', 3, 3),
      ],
    }
    const id = 'roronoa-zoro'
    const r = pageReader(crossed, null, { id, locale: 'en' })
    const debut = characterPage(id, r)?.detail.debut

    expect(debut).toBeDefined()
    expect(debut?.arc).toBeUndefined()
  })
})

/** The heading of the characters page's shelf that holds a character. */
function shelfHeadingOf(id: string, r: Reader): unknown {
  return shelvesPage(r).find(({ open }) =>
    open.some((character) => character.id === id),
  )?.arc
}

describe('Johnny’s page at chapter 50', () => {
  // Episode 19 but chapter 43, where Baratie starts: a chapter reader meets
  // him in Baratie, on his page and on the characters page alike (#2061).
  it('names the arc his shelf is under', () => {
    const { archive } = loadedSeries('one-piece')
    const id = 'johnny'
    const r = pageReader(archive, chapter(50), { id, locale: 'en' })

    expect(characterPage(id, r)?.detail.debut?.arc?.id).toBe('baratie-arc')
    expect(shelfHeadingOf(id, r)).toMatchObject({
      record: { id: 'baratie-arc' },
    })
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
  // Gido, Zushi and Wing are the arc's only characters before it. Gotoh, at
  // 25 / 43, is open there but first appears before the arc (27 / 44).
  it('lists its arc and the characters first seen in it', () => {
    expect(
      idsOf(
        debutOf('hunter-x-hunter', 'ability', {
          bookmark: null,
          id: 'battle-waltz',
        }),
      ),
    ).toStrictEqual({
      arc: 'heavens-arena-arc',
      also: ['gido', 'zushi', 'wing'],
      more: 0,
      places: [],
      seats: [],
      unit: 'episode',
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
      seats: ['lords-paramount Winterfell'],
      unit: 'episode',
    })
  })
})

describe('a place’s page', () => {
  // Syrup Village is at episode 9 / chapter 23, in its arc (9 / 22), with
  // Usopp and the Usopp Pirates' three boys at the same point.
  it('lists its arc and no place', () => {
    expect(
      idsOf(
        debutOf('one-piece', 'place', { bookmark: null, id: 'syrup-village' }),
      ),
    ).toMatchObject({
      arc: 'syrup-village-arc',
      also: ['usopp', 'ninjin-piiman-and-tamanegi'],
      more: 0,
      places: [],
    })
  })
})

describe('a record the two media first show in different arcs', () => {
  // Kite and Kon are at episode 76 / chapter 1: the Chimera Ant arc (76 /
  // 186) in the anime, the Hunter Exam (1 / 1) in the manga. With no
  // bookmark the page counts in chapters, the medium whose arc both media
  // have reached, and never names the Chimera Ant arc.
  it('with no bookmark, names the arc of the earlier medium', () => {
    expect(
      idsOf(
        debutOf('hunter-x-hunter', 'character', { bookmark: null, id: 'kite' }),
      ),
    ).toStrictEqual({
      arc: 'hunter-exam-arc',
      also: ['gon-freecss', 'mito-freecss', 'kon'],
      more: 0,
      places: ['whale-island'],
      seats: [],
      unit: 'chapter',
    })
    expect(
      idsOf(
        debutOf('hunter-x-hunter', 'character', { bookmark: null, id: 'kon' }),
      ),
    ).toMatchObject({
      arc: 'hunter-exam-arc',
      also: ['gon-freecss', 'mito-freecss', 'kite'],
      unit: 'chapter',
    })
  })

  it('with a bookmark, names the arc of the bookmark’s own unit', () => {
    expect(kiteAt(episode(76))).toMatchObject({
      arc: 'chimera-ant-arc',
      unit: 'episode',
    })
    expect(kiteAt(chapter(1))).toMatchObject({
      arc: 'hunter-exam-arc',
      unit: 'chapter',
    })
  })

  // Roose Bolton is at episode 14 / chapter 54: Season 2 (11 / 74) on the
  // show, book 1 (Season 1, 1 / 1) in the books. Mikken is at 2 / 54,
  // Rickard Karstark at 17 / 54, past Roose's episode.
  it('in Game of Thrones, names the season of the earlier medium', () => {
    expect(
      idsOf(
        debutOf('game-of-thrones', 'character', {
          bookmark: null,
          id: 'roose-bolton',
        }),
      ),
    ).toStrictEqual({
      arc: 'season-1',
      also: [
        'mikken',
        'greatjon-umber',
        'maege-mormont',
        'othor',
        'jafer-flowers',
        'shagga',
        'mord',
        'osha',
      ],
      more: 82,
      places: [],
      seats: [],
      unit: 'chapter',
    })
  })

  // Boros Blount is at episode 19 / chapter 34: Season 2 on the show, book 1
  // in the books. Bronn is at 4 / 32, Lancel Lannister at 3 / 31.
  it('names the season of the earlier medium for Boros Blount too', () => {
    expect(
      idsOf(
        debutOf('game-of-thrones', 'character', {
          bookmark: null,
          id: 'boros-blount',
        }),
      ),
    ).toMatchObject({
      arc: 'season-1',
      also: [
        'bronn',
        'lancel-lannister',
        'gregor-clegane',
        'hugh-of-the-vale',
        'loras-tyrell',
        'meryn-trant',
        'marillion',
        'willis-wode',
      ],
      more: 69,
      unit: 'chapter',
    })
  })
})
