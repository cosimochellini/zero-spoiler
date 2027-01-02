import { describe, expect, it } from 'vitest'

import type { Entity, FiledStory, SeriesArchive } from '~/data/types'
import type { Locale } from '~/i18n/locales'
import type { Bookmark } from '~/lib/progress/episode'
import type { ArcStory } from '~/lib/view/arcs'
import { loadedSeries } from '~/test/series'

import {
  arcBands,
  type ArcEvent,
  arcStoriesRest,
  eventsOf,
} from './arcs.server'
import { CHRONICLE_OPEN } from './chronicle.server'
import { readerAt } from './endpoint.server'
import { homePage } from './home.server'
import { type Reader, readerFor } from './reader.server'

/**
 * The chronicle stories an arc's page tells (#1999), against pins read off
 * the wikis through the MediaWiki API: which stories a bookmark inside the
 * arc reaches, in what order, and the events several chronicles file once.
 */

const ONE_PIECE = loadedSeries('one-piece').archive
const HUNTER = loadedSeries('hunter-x-hunter').archive
const THRONES = loadedSeries('game-of-thrones').archive

const episode = (count: number): NonNullable<Bookmark> => ({
  mode: 'episode',
  episode: count,
})
const chapter = (count: number): NonNullable<Bookmark> => ({
  mode: 'chapter',
  chapter: count,
})

/** Every story an open arc's page tells a reader: the page's and the rest. */
function storiesFor(id: string, r: Reader): ArcStory[] {
  const stories = arcBands(id, r)?.stories
  if (stories === undefined) {
    throw new Error(`${id} has no stories for this reader`)
  }
  const rest = arcStoriesRest(id, r)
  expect(rest).toHaveLength(stories.rest)
  return [...stories.entries, ...rest]
}

/** Where a reader stands and reads, for `storiesAt`. */
interface At {
  bookmark: Bookmark
  locale?: Locale
}

/** The stories of an arc for a reader at a bookmark, in English by default. */
const storiesAt = (
  archive: SeriesArchive,
  id: string,
  { bookmark, locale = 'en' }: At,
): ArcStory[] => storiesFor(id, readerFor(archive, bookmark, locale))

/** Each story's subjects, by id. */
const subjectsOf = (stories: ArcStory[]): string[][] =>
  stories.map(({ subjects }) => subjects.map(({ id }) => id))

/**
 * The Game of Thrones stories a reader sees: an episode reader on a season's
 * page, a book reader, who has no season page, on the home page.
 */
function thronesStories(
  season: string,
  bookmark: NonNullable<Bookmark>,
  locale: Locale,
): ArcStory[] {
  const r = readerFor(THRONES, bookmark, locale)
  return bookmark.mode === 'chapter' ?
      homePage(r).stories
    : storiesFor(season, r)
}

/** The unit and the two tellers of each merged Game of Thrones scene tested. */
const SCENES = new Map<
  number,
  [(count: number) => NonNullable<Bookmark>, [string, string]]
>([
  // Season 8 (show only): episode 68, "Winterfell" (#2777).
  [68, [episode, ['bran-stark', 'jaime-lannister']]],
  [11, [episode, ['sansa-stark', 'sandor-clegane']]],
  [142, [chapter, ['jon-snow', 'ghost-direwolf']]],
  [23, [episode, ['mance-rayder', 'tormund']]],
  [196, [chapter, ['arya-stark', 'sandor-clegane']]],
  [35, [episode, ['brienne-of-tarth', 'podrick-payne']]],
  [213, [chapter, ['jon-snow', 'janos-slynt']]],
  [42, [episode, ['arya-stark', 'jaqen-hghar']]],
  [235, [chapter, ['brienne-of-tarth', 'podrick-payne']]],
  [52, [episode, ['arya-stark', 'jaqen-hghar']]],
  [290, [chapter, ['tyrion-lannister', 'griff']]],
  [63, [episode, ['jon-snow', 'davos-seaworth']]],
])

/** The unit and the two tellers of the merged scene tested at a count. */
function sceneAt(
  count: number,
): [(count: number) => NonNullable<Bookmark>, [string, string]] {
  const scene = SCENES.get(count)
  if (scene === undefined) {
    throw new Error(`No merged scene is tested at ${String(count)}`)
  }
  return scene
}

/** The stories whose subjects include a character. */
const toldBy = (stories: ArcStory[], id: string): ArcStory[] =>
  stories.filter(({ subjects }) =>
    subjects.some((subject) => subject.id === id),
  )

/** The stories under one title. */
const titled = (stories: ArcStory[], title: string): ArcStory[] =>
  stories.filter((story) => story.title === title)

/**
 * Greed Island (ep 59–75, ch 120–185): the six Phantom Troupe members swim
 * ashore and Razor sends them off with a creators' card in chapter 145, told
 * in episode 65 (2011) (Hunter x Hunter Wiki, Chapter 145). Each of the six
 * chronicles files it, at that pair and under one title.
 */
const ASHORE = 'Arriving by sea'
const TROUPE = [
  'shizuku',
  'feitan',
  'franklin',
  'phinks',
  'shalnark',
  'kortopi',
]

/** The Troupe's landing among Greed Island's stories at a bookmark. */
const ashoreAt = (bookmark: Bookmark): ArcStory[] =>
  titled(storiesAt(HUNTER, 'greed-island-arc', { bookmark }), ASHORE)

/**
 * Kakin, the manga's alone. Chapter 376 (Hunter x Hunter Wiki): Benjamin and
 * Camilla stand trial; Camilla's chronicle files it.
 */
const trialAt = (count: number): ArcStory[] =>
  titled(
    storiesAt(HUNTER, 'kakin-arc', { bookmark: chapter(count) }),
    'The trial',
  )

/** The titles of Shiki's stories on an arc's page at a bookmark. */
const shikiIn = (id: string, bookmark: Bookmark): string[] =>
  toldBy(storiesAt(ONE_PIECE, id, { bookmark }), 'shiki').map(
    ({ title }) => title,
  )

/** Every name Chimera Ant's bylines give Hagya, once each. */
function hagyaNamed(bookmark: Bookmark, locale: Locale): string[] {
  const stories = storiesAt(HUNTER, 'chimera-ant-arc', { bookmark, locale })
  const names = toldBy(stories, 'hagya').flatMap(({ subjects }) =>
    subjects.filter(({ id }) => id === 'hagya'),
  )
  return [...new Set(names.map(({ name }) => name))]
}

/** The Hunter Exam's stories at a bookmark. */
const examAt = (bookmark: Bookmark): ArcStory[] =>
  storiesAt(HUNTER, 'hunter-exam-arc', { bookmark })

/** The subjects of each Hunter Exam story Bendot is in, at a bookmark. */
const bendotAt = (bookmark: Bookmark): string[][] =>
  subjectsOf(toldBy(examAt(bookmark), 'bendot'))

/** The words a story's paragraph opens on, up to its first link. */
function openingOf(story: ArcStory | undefined): string {
  const [first] = story?.body ?? []
  return first?.kind === 'text' ? first.text : ''
}

/** How Shanks's telling of his meeting with Whitebeard opens (ep 316). */
const SHANKS_OPENS: Record<Locale, RegExp> = {
  en: /^His letter was torn up unread/u,
  it: /^La sua lettera è stata strappata/u,
}

describe('an arc page’s stories', () => {
  it('cuts the stories past a bookmark inside the arc, and the names they link', () => {
    // Enies Lobby (ep 264–312, ch 375–430). Episode 276 (One Piece Wiki):
    // Olvia comes back to Ohara and her shot grazes Spandine; both chronicles
    // file it there, each linking the other.
    const before = storiesAt(ONE_PIECE, 'enies-lobby-arc', {
      bookmark: episode(275),
    })
    const at = storiesAt(ONE_PIECE, 'enies-lobby-arc', {
      bookmark: episode(276),
    })

    for (const word of ['spandine', 'Spandine', 'nico-olvia', 'Olvia']) {
      expect(JSON.stringify(before)).not.toContain(word)
      expect(JSON.stringify(at)).toContain(word)
    }
    expect(toldBy(at, 'nico-olvia').map(({ title }) => title)).toStrictEqual([
      'The only one who came back',
    ])
    expect(toldBy(at, 'spandine').map(({ title }) => title)).toStrictEqual([
      'A shot through the sleeve',
    ])
  })

  it('cuts a chapter reader at the chapter, ids and names included', () => {
    // The same scene in chapter 394 (One Piece Wiki, Spandine: the shot that
    // grazes his sleeve), one past a reader at 393.
    const before = storiesAt(ONE_PIECE, 'enies-lobby-arc', {
      bookmark: chapter(393),
    })
    const at = storiesAt(ONE_PIECE, 'enies-lobby-arc', {
      bookmark: chapter(394),
    })

    for (const word of ['spandine', 'Spandine', 'nico-olvia', 'Olvia']) {
      expect(JSON.stringify(before)).not.toContain(word)
      expect(JSON.stringify(at)).toContain(word)
    }
  })

  it('dates a story at its subject’s first appearance when that comes later', () => {
    // Shiki's escape story is told in episode 425, inside Impel Down, where
    // the anime shows his silhouette. The manga only names him there (ch 530)
    // and shows him in Roger's past, in silhouette, in chapter 962 (One Piece
    // Wiki, Shiki and Chapter 962), in Wano: a manga reader meets him there.
    expect(shikiIn('impel-down-arc', episode(500))).toContain(
      'The first to get out',
    )
    expect(shikiIn('impel-down-arc', chapter(1000))).toStrictEqual([])
    expect(shikiIn('wano', chapter(961))).toStrictEqual([])
    expect(shikiIn('wano', chapter(962))).toContain('The first to get out')
  })

  it('names a subject as the reader’s medium does', () => {
    // Hagya, named in chapter 192, is Leol in the 2011 anime (Hunter x Hunter
    // Wiki, Leol); his "Leol's chosen name" story is at episode 106 and
    // chapter 252.
    for (const locale of ['en', 'it'] as const) {
      expect(hagyaNamed(episode(110), locale)).toStrictEqual(['Leol'])
      expect(hagyaNamed(chapter(254), locale)).toStrictEqual(['Hagya'])
    }
  })

  it('tells an event several chronicles file once, with every subject', () => {
    for (const bookmark of [episode(65), chapter(145)]) {
      const ashore = ashoreAt(bookmark)

      expect(subjectsOf(ashore)).toStrictEqual([TROUPE])
      expect(ashore[0]).toMatchObject({
        revealedAtEpisode: 65,
        revealedAtChapter: 145,
      })
    }
    expect(ashoreAt(episode(64))).toStrictEqual([])
    expect(ashoreAt(chapter(144))).toStrictEqual([])
  })

  it('merges by the English title, so both locales tell the event once', () => {
    // Episode 316 (One Piece Wiki): Shanks boards Whitebeard's ship.
    for (const locale of ['en', 'it'] as const) {
      const meeting = toldBy(
        storiesAt(ONE_PIECE, 'post-enies-lobby', {
          bookmark: episode(316),
          locale,
        }),
        'shanks',
      )

      expect(subjectsOf(meeting)).toStrictEqual([['shanks', 'edward-newgate']])
      // The first story in the archive's order is the one shown: Shanks's
      // own, which opens on the letter Whitebeard tore up.
      expect(openingOf(meeting[0])).toMatch(SHANKS_OPENS[locale])
    }
    const before = storiesAt(ONE_PIECE, 'post-enies-lobby', {
      bookmark: episode(315),
    })
    expect(toldBy(before, 'edward-newgate')).toStrictEqual([])
  })

  it.each([
    ['en', 'Stronger than light', 'The beam kicked apart'],
    ['it', 'Più forte della luce', 'Il raggio spezzato da un calcio'],
  ] as const)(
    'tells an event filed under two titles once, by its key (%s)',
    (locale, shown, other) => {
      // Episode 1141 and chapter 1107 (One Piece Wiki): on Egghead, Sanji
      // kicks Kizaru's beam apart. Sanji's telling is the first filed.
      const eggheadAt = (bookmark: Bookmark): ArcStory[] =>
        storiesAt(ONE_PIECE, 'egghead', { bookmark, locale })
      for (const bookmark of [episode(1141), chapter(1107)]) {
        const stories = eggheadAt(bookmark)

        expect(subjectsOf(titled(stories, shown))).toStrictEqual([
          ['sanji', 'borsalino'],
        ])
        expect(titled(stories, other)).toStrictEqual([])
        // The key can say what a scene is about, so it is never sent.
        expect(JSON.stringify(stories)).not.toContain('stronger-than-light')
      }
      for (const bookmark of [episode(1140), chapter(1106)]) {
        const stories = eggheadAt(bookmark)

        expect(stories).not.toStrictEqual([])
        expect(titled(stories, shown)).toStrictEqual([])
        expect(titled(stories, other)).toStrictEqual([])
      }
    },
  )

  it.each([
    ['en', 'Before the Great Sept', ['Ice', 'Held back in the crowd']],
    ['it', 'Davanti al Grande Tempio', ['Ghiaccio', 'Trattenuta tra la folla']],
  ] as const)(
    'tells a Game of Thrones scene three chronicles title apart once (%s)',
    (locale, shown, others) => {
      // Episode 9 and chapter 66, Arya V (Game of Thrones Wiki, "Baelor";
      // Ice and Fire Wiki, Arya V): Eddard confesses before the Great Sept
      // of Baelor and Ser Ilyn beheads him. Eddard's telling is the first
      // filed; Ilyn and Yoren tell it too. Sansa's, Arya's, Joffrey's and
      // Cersei's stand apart: each tells a beat Eddard's leaves out. A
      // book reader has no season page, so the home page gathers it there.
      for (const bookmark of [episode(9), chapter(66)]) {
        const stories = thronesStories('season-1', bookmark, locale)

        expect(subjectsOf(titled(stories, shown))).toStrictEqual([
          ['eddard-stark', 'ilyn-payne', 'yoren'],
        ])
        for (const title of others) {
          expect(titled(stories, title), title).toStrictEqual([])
        }
        expect(JSON.stringify(stories)).not.toContain('before-the-great-sept')
      }
      for (const bookmark of [episode(8), chapter(65)]) {
        const stories = thronesStories('season-1', bookmark, locale)

        expect(stories).not.toStrictEqual([])
        expect(titled(stories, shown)).toStrictEqual([])
      }
    },
  )

  it.each([
    // Season 8 (show only): episode 68, "Winterfell", where Bran waits in the
    // courtyard and the hooded rider who comes in at last is Jaime.
    {
      locale: 'en',
      season: 'season-8',
      count: 68,
      shown: 'Waiting in the courtyard',
      other: 'The hooded rider',
    },
    {
      locale: 'it',
      season: 'season-8',
      count: 68,
      shown: 'L’attesa nel cortile',
      other: 'Il cavaliere incappucciato',
    },
    {
      locale: 'en',
      season: 'season-2',
      count: 11,
      shown: 'A fool, not a corpse',
      other: 'On Sansa’s side',
    },
    {
      locale: 'it',
      season: 'season-2',
      count: 11,
      shown: 'Un giullare, non un morto',
      other: 'Dalla parte di Sansa',
    },
    {
      locale: 'en',
      season: 'season-2',
      count: 142,
      shown: 'Bastard blood',
      other: 'The bite',
    },
    {
      locale: 'it',
      season: 'season-2',
      count: 142,
      shown: 'Sangue bastardo',
      other: 'Il morso',
    },
    {
      locale: 'en',
      season: 'season-3',
      count: 23,
      shown: 'Always the artists',
      other: 'Twenty men over the Wall',
    },
    {
      locale: 'it',
      season: 'season-3',
      count: 23,
      shown: 'Sempre artisti',
      other: 'Venti uomini oltre la Barriera',
    },
    {
      locale: 'en',
      season: 'season-3',
      count: 196,
      shown: 'Too late',
      other: 'Already dead',
    },
    {
      locale: 'it',
      season: 'season-3',
      count: 196,
      shown: 'Troppo tardi',
      other: 'Già morti',
    },
    {
      locale: 'en',
      season: 'season-4',
      count: 35,
      shown: 'The road north',
      other: 'More than wine',
    },
    {
      locale: 'it',
      season: 'season-4',
      count: 35,
      shown: 'La strada verso nord',
      other: 'Non solo vino',
    },
    {
      locale: 'en',
      season: 'season-4',
      count: 213,
      shown: 'The ice cell',
      other: 'The charge against Jon',
    },
    {
      locale: 'it',
      season: 'season-4',
      count: 213,
      shown: 'La cella di ghiaccio',
      other: 'L’accusa contro Jon',
    },
    {
      locale: 'en',
      season: 'season-5',
      count: 42,
      shown: 'The closed door',
      other: 'The temple door',
    },
    {
      locale: 'it',
      season: 'season-5',
      count: 42,
      shown: 'La porta chiusa',
      other: 'La porta del tempio',
    },
    {
      locale: 'en',
      season: 'season-5',
      count: 235,
      shown: 'The boy who follows her',
      other: 'On Brienne’s trail',
    },
    {
      locale: 'it',
      season: 'season-5',
      count: 235,
      shown: 'Il ragazzo che la segue',
      other: 'Sulle tracce di Brienne',
    },
    {
      locale: 'en',
      season: 'season-6',
      count: 52,
      shown: 'A beggar no more',
      other: 'No name to give',
    },
    {
      locale: 'it',
      season: 'season-6',
      count: 52,
      shown: 'Non più mendicante',
      other: 'Nessun nome da dare',
    },
    {
      locale: 'en',
      season: 'season-6',
      count: 290,
      shown: 'Fog on the river',
      other: 'Stone men in the fog',
    },
    {
      locale: 'it',
      season: 'season-6',
      count: 290,
      shown: 'Nebbia sul fiume',
      other: 'Uomini di pietra nella nebbia',
    },
    {
      locale: 'en',
      season: 'season-7',
      count: 63,
      shown: 'Not yet a prisoner',
      other: 'Before the dragon queen',
    },
    {
      locale: 'it',
      season: 'season-7',
      count: 63,
      shown: 'Non ancora prigioniero',
      other: 'Davanti alla regina dei draghi',
    },
  ] as const)(
    'tells a scene two chronicles title apart once ($locale, $season, $count)',
    ({ locale, season, count, shown, other }) => {
      // The gates already filed. Season 2: episode 11, "The North Remembers",
      // where Sansa talks Joffrey out of drowning Dontos and Sandor backs her
      // (the show's telling), and chapter 142, Jon VIII of A Clash of Kings,
      // where Ghost bites Qhorin and Jon cuts him down (the books'). Season 3:
      // episode 23, "Walk of Punishment", where Mance sends Tormund over the
      // Wall with twenty men and Jon, and chapter 196, Arya XI of A Storm of
      // Swords, where the Hound tells Arya that her mother and brother are
      // already dead. Season 4: episode 35, "First of His Name", where Pod
      // tells Brienne on the road that he killed Ser Mandon Moore, and chapter
      // 213, chapter 69 of A Storm of Swords, where Janos Slynt has Jon thrown
      // into an ice cell. Season 5: episode 42, "The House of Black and White",
      // where the old man at the temple door shows Arya Jaqen's face and lets
      // her in, and chapter 235, Brienne II of A Feast for Crows, where Brienne
      // catches Podrick following her. Season 6: episode 52, "Home", where
      // Jaqen stops the temple girl's blow and takes the blind Arya back to the
      // temple, and chapter 290, Tyrion V of A Dance with Dragons, where stone
      // men drag Tyrion into the river. Season 7 (show only): episode 63, "The
      // Queen's Justice", where Jon and Davos land on Dragonstone and Jon will
      // not bend the knee to Daenerys.
      // The first filed telling is shown, with both subjects.
      const [at, tellers] = sceneAt(count)
      const stories = thronesStories(season, at(count), locale)

      expect(subjectsOf(titled(stories, shown))).toStrictEqual([tellers])
      expect(toldBy(titled(stories, other), tellers[1])).toStrictEqual([])
      // One unit before, the scene is not told. Season 2 has no page open to
      // an episode reader at episode 10, so the home page is checked.
      const before = homePage(readerFor(THRONES, at(count - 1), locale))

      expect(before.stories).not.toStrictEqual([])
      expect(titled(before.stories, shown)).toStrictEqual([])
    },
  )

  it('keeps a keyed event and its new face covered until its gate', () => {
    // Episode 8 and chapter 17 (Hunter x Hunter Wiki, Bendot): Tonpa gives up
    // against him. Tonpa's telling is shown; Bendot first appears there.
    for (const before of [examAt(episode(7)), examAt(chapter(16))]) {
      expect(before).not.toStrictEqual([])
      expect(JSON.stringify(before)).not.toMatch(/bendot/iu)
    }
    expect(bendotAt(episode(8))).toStrictEqual([['tonpa', 'bendot']])
    expect(bendotAt(chapter(17))).toStrictEqual([['tonpa', 'bendot']])
  })

  it('tells the stories in story order, the first few whole', () => {
    const r = readerFor(ONE_PIECE, episode(312), 'en')
    const stories = storiesFor('enies-lobby-arc', r)
    const sent = arcBands('enies-lobby-arc', r)?.stories

    expect(sent?.entries).toHaveLength(CHRONICLE_OPEN)
    // Episodes 264–272 (One Piece Wiki): the gate, CP9 in the tower, the
    // courthouse. Ties keep the archive's order.
    expect(
      stories
        .slice(0, 10)
        .map(
          ({ revealedAtEpisode, title }) =>
            `${String(revealedAtEpisode)} ${title}`,
        ),
    ).toStrictEqual([
      '264 Over the fence',
      '264 Too many dead',
      '266 Pinning a giant',
      '267 A bite for Tom',
      '267 A giant on a rope',
      '267 In command',
      '270 Go on without me',
      '271 Together again',
      '272 A deal betrayed',
      '272 As far as the courthouse',
    ])
  })

  it('counts a chapter reader’s stories in chapters', () => {
    expect(trialAt(375)).toStrictEqual([])
    expect(subjectsOf(trialAt(376))).toStrictEqual([['camilla-hui-guo-rou']])
  })

  it('sends no story for a covered arc, an id with no page, or none reached', () => {
    const r = readerFor(ONE_PIECE, episode(100), 'en')

    expect(arcBands('enies-lobby-arc', r)).toBeUndefined()
    expect(arcStoriesRest('enies-lobby-arc', r)).toStrictEqual([])
    expect(arcStoriesRest('monkey-d-luffy', r)).toStrictEqual([])
  })

  /**
   * With no bookmark the stories stand where the bands do (#2043): at the
   * demo's end (episode 336, chapter 441) for an arc inside it, so the Enies
   * Lobby stories both media have told by then are told, the later ones
   * by the button's reader too (`readerAt`, as both endpoints); at the
   * arc's own first point for one past it, which no Thriller Bark story is
   * filed at in both units.
   */
  it('tells a visitor the stories up to the demo’s end, inside it only', () => {
    const titles = visitorStories('enies-lobby-arc').map(({ title }) => title)

    expect(titles).toStrictEqual(
      expect.arrayContaining(['Over the fence', 'The girl in the library']),
    )
    expect(titles.length).toBeGreaterThan(CHRONICLE_OPEN)
    expect(visitorStories('thriller-bark-arc')).toStrictEqual([])
  })
})

/** An arc's stories for a visitor, by the reader its endpoints pick. */
const visitorStories = (id: string): ArcStory[] =>
  storiesFor(
    id,
    readerAt('band', ONE_PIECE, { bookmark: null, id, locale: 'en' }),
  )

/** A filed character, for the grouping's fixtures. */
function filedCharacter(id: string): Entity {
  const entity = ONE_PIECE.getCharacter(id)
  if (entity === undefined) {
    throw new Error(`${id} is not filed`)
  }
  return entity
}

/** A story at episode 10, chapter 20, as one medium or both tell it. */
const toldAt = (
  id: string,
  gate: Pick<FiledStory['gate'], 'revealedAtFilm' | 'source' | 'untold'> = {},
): FiledStory => ({
  character: filedCharacter(id),
  episode: 10,
  gate: { revealedAtEpisode: 10, revealedAtChapter: 20, ...gate },
  story: {
    title: { en: 'The same title', it: 'Lo stesso titolo' },
    body: { en: 'A story.', it: 'Una storia.' },
  },
})

/** Each event's subjects, by id. */
const subjectIdsOf = (events: ArcEvent[]): string[][] =>
  events.map(({ subjects }) => subjects.map(({ id }) => id))

describe('the events stories gather into', () => {
  it('keeps a story one medium tells apart from one both tell', () => {
    const both = eventsOf([toldAt('nami'), toldAt('usopp')])
    const apart = eventsOf([
      toldAt('nami'),
      toldAt('usopp', { source: 'episode' }),
    ])

    expect(subjectIdsOf(both)).toStrictEqual([['nami', 'usopp']])
    expect(subjectIdsOf(apart)).toStrictEqual([['nami'], ['usopp']])
  })

  // One reader's copy may hold both, and only one of them reaches the next.
  it.each([{ revealedAtFilm: 1 }, { untold: 'episode' as const }])(
    'keeps a story of another gate apart: %j',
    (gate) => {
      const same = eventsOf([toldAt('nami', gate), toldAt('usopp', gate)])
      const apart = eventsOf([toldAt('nami'), toldAt('usopp', gate)])

      expect(subjectIdsOf(same)).toStrictEqual([['nami', 'usopp']])
      expect(subjectIdsOf(apart)).toStrictEqual([['nami'], ['usopp']])
    },
  )
})
