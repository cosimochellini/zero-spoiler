import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { pageKey } from './firecrawl-hook.mjs'
import { abilityReadingOf } from './verify-chapters.abilities.mjs'
import {
  chapterOf,
  chapterStandOf,
  episodeOf,
  episodeStandOf,
  episodeVerdictOf,
  japaneseNameOf,
  namingChapterOf,
  readingOf,
  titlesOf,
  verdictOf,
  verify,
} from './verify-chapters.mjs'
import {
  bookSourceOf,
  episodeNumberOf,
  firstEpisodeOf,
  linkingChapterOf,
  thronesSourceOf,
} from './verify-chapters.thrones.mjs'

// Cache pacing needs no wall-clock time in unit tests.
vi.mock('node:timers/promises', () => ({
  setTimeout: vi.fn(() => Promise.resolve()),
}))

const name = (en, it) => ({ en, it })
const page = (wikitext, text = '') => ({ title: 't', wikitext, text })
const boxed = (title, first) => ({ ...page(`| first = ${first}`), title })

describe('the page a record is read from', () => {
  it.each([
    ['killua', 'Killua', 'Killua Zoldyck'],
    ['hisoka', 'Hisoka', 'Hisoka Morow'],
    ['netero', 'Netero', 'Isaac Netero'],
  ])(
    'reads %s from its full wiki title without exposing it in the record',
    (id, en, title) => {
      expect(
        titlesOf(
          { id, kind: 'character', name: name(en, en) },
          'hunter-x-hunter',
        ),
      ).toEqual([[title]])
    },
  )

  it('reads a character from the English edition name, straight apostrophe', () => {
    expect(
      titlesOf({
        id: 'whos-who',
        kind: 'character',
        name: name('Who’s-Who', 'Who’s-Who'),
      }),
    ).toEqual([["Who's-Who"]])
  })

  it('adds Arc to an arc name that lacks it and leaves a saga alone', () => {
    expect(
      titlesOf({ id: 'a', kind: 'arc', name: name('Arlong Park', 'x') }),
    ).toEqual([['Arlong Park Arc']])
    expect(
      titlesOf({ id: 'b', kind: 'arc', name: name('East Blue Saga', 'x') }),
    ).toEqual([['East Blue Saga']])
  })

  it('tries the English fruit name, then the Japanese one', () => {
    expect(
      titlesOf({
        id: 'f',
        kind: 'fruit',
        name: name(
          'Ox-Ox Fruit, Model: Bison',
          'Frutto Ushi Ushi, modello Bisonte',
        ),
      }),
    ).toEqual([
      ['Ox-Ox Fruit, Model: Bison'],
      ['Ushi Ushi no Mi, Model: Bison'],
    ])
    expect(japaneseNameOf(name('Chop-Chop Fruit', 'Frutto Bara Bara'))).toBe(
      'Bara Bara no Mi',
    )
  })

  it('reads a paired record from both pages', () => {
    expect(
      titlesOf({
        id: 'kiwi-and-mozu',
        kind: 'character',
        name: name('x', 'x'),
      }),
    ).toEqual([['Kiwi', 'Mozu']])
  })
})

describe('the chapter a page gives', () => {
  it('reads the infobox first line', () => {
    expect(
      chapterOf(
        page('{{Char Box\n| first = [[Chapter 3]]; [[Episode 1]]\n}}'),
        'character',
      ),
    ).toBe(3)
  })

  it('falls back to the rendered debut when the infobox is transcluded', () => {
    expect(
      chapterOf(
        page('{{Zoro Tabs Top}}', '<b>Debut:</b> <a>Chapter 3</a> ; Episode 1'),
        'character',
      ),
    ).toBe(3)
  })

  it('reads an arc from its rendered chapter range', () => {
    expect(
      chapterOf(
        page(
          '{{Arc Box|chapter = auto}}',
          'Manga Chapters: 69-95, 27 chapters',
        ),
        'arc',
      ),
    ).toBe(69)
  })

  it('reads the episode beside the chapter', () => {
    expect(
      episodeOf(page('| first = [[Chapter 3]]; [[Episode 1]]'), 'character'),
    ).toBe(1)
    expect(
      episodeOf(
        page('{{Tabs}}', '<b>Debut:</b> Chapter 3; <a>Episode 1</a>'),
        'character',
      ),
    ).toBe(1)
    expect(
      episodeOf(
        page('{{Arc Box}}', 'Manga Chapters: 69-95 Anime Episodes: 31-44'),
        'arc',
      ),
    ).toBe(31)
  })

  it('reads a Hunter x Hunter debut, counting in the 2011 anime', () => {
    // The wiki's own layout: the 2011 anime after a `----`, below the field.
    const ging = page(
      [
        '{{Hunterpedia:Character',
        '|manga debut = [[Chapter 1]] (Image) <br /> [[Chapter 66]] (Official)',
        '|anime debut = [[Hunter × Hunter Pilot OVA|Episode 00 (1998)]] (Image) <br /> [[Episode 1 (1999)]] (Image) <br /> [[Episode 47 (1999)]] (Official)',
        '----',
        '[[Episode 1 (2011)]] (Image) <br /> [[Episode 37 (2011)]] (Official)',
        '|gender = Male',
      ].join('\n'),
    )
    const only1999 = page(
      '|manga debut = [[Chapter 2]]\n|anime debut = [[Episode 3 (1999)]]\n}}',
    )

    expect(chapterOf(ging, 'character')).toBe(1)
    expect(episodeOf(ging, 'character')).toBe(1)
    expect(episodeOf(only1999, 'character')).toBeUndefined()
  })

  it('reads a Hunter x Hunter arc, counting in the 2011 anime', () => {
    const arc = page(
      '{{Arc Template}}',
      '<td>Chapters</td><td>Chapters 44 - 63</td><td>Episodes</td><td>Episodes 37 - 44 (1999) <br/> Episodes 27 - 36 (2011)</td>',
    )

    expect(chapterOf(arc, 'arc')).toBe(44)
    expect(episodeOf(arc, 'arc')).toBe(27)
    expect(
      episodeOf(
        page('{{Arc Template}}', '<td>Episodes</td><td>Episodes 76 - 136</td>'),
        'arc',
      ),
    ).toBe(76)
    expect(() =>
      episodeOf(
        page(
          '{{Arc Template}}',
          '<td>Episodes</td><td>Episodes 37 - 44 (1999)</td>',
        ),
        'arc',
      ),
    ).toThrow(/1999 anime's episodes only/u)
  })

  it('reads a page under the series it belongs to', () => {
    const record = { id: 'kakin-arc', kind: 'arc', name: name('Kakin', 'x') }

    expect(titlesOf(record, 'hunter-x-hunter')).toStrictEqual([
      ['Succession Contest arc'],
    ])
    expect(titlesOf(record)).toStrictEqual([['Kakin Arc']])
  })

  it('takes the earliest chapter a line names, chapter 0 only alone', () => {
    expect(
      chapterOf(
        page(
          '| first = [[Chapter 530]] (mentioned); [[Chapter 0]]; [[Episode 425]]',
        ),
        'character',
      ),
    ).toBe(530)
    expect(chapterOf(page('| first = [[Chapter 0]]'), 'character')).toBe(0)
    expect(
      chapterOf(
        page(
          "| first = [[Chapter 491]]; [[Chapter 195]] ([[Hatchan's Sea-Floor Stroll|cover]])",
        ),
        'character',
      ),
    ).toBe(195)
  })

  it('gives nothing for a page without a chapter', () => {
    expect(chapterOf(page('text', 'text'), 'character')).toBeUndefined()
  })
})

describe('the chapter that names a fruit', () => {
  const chapters = new Map([
    [
      264,
      'Enel uses a Logia type Devil Fruit. [[Raki]] thinks of [[Goro Goro no Mi|his powers]].',
    ],
    [
      266,
      "*[[Enel]]'s [[Devil Fruit]] is revealed to be the [[Goro Goro no Mi]].\n*Other notes.",
    ],
  ])

  it('is the first summary that names it with a naming verb', () => {
    expect(namingChapterOf(chapters, 'Goro Goro no Mi')).toBe(266)
    expect(
      namingChapterOf(
        new Map([
          [933, "*Orochi's Devil Fruit is called the [[Hebi Hebi no Mi]]."],
          [521, '*Hancock was fed the [[Mero Mero no Mi]].'],
        ]),
        'Hebi Hebi no Mi',
      ),
    ).toBe(933)
    expect(
      namingChapterOf(
        new Map([[521, '*Hancock was fed the [[Mero Mero no Mi]].']]),
        'Mero Mero no Mi',
      ),
    ).toBe(521)
    expect(namingChapterOf(chapters, 'Gomu Gomu no Mi')).toBeUndefined()
    // A piped link or a model's link does not name the fruit.
    expect(
      namingChapterOf(
        new Map([
          [16, 'She asks how he [[Gomu Gomu no Mi|inflated himself]], named.'],
        ]),
        'Gomu Gomu no Mi',
      ),
    ).toBeUndefined()
    expect(
      namingChapterOf(
        new Map([[1023, 'Jack ate the [[Zou Zou no Mi, Model: Mammoth]].']]),
        'Zou Zou no Mi',
      ),
    ).toBeUndefined()
  })
})

describe('what the pages say about a record', () => {
  it('takes the latest floor and episode across paired pages', () => {
    expect(
      readingOf(
        { id: 'kiwi-and-mozu', kind: 'character' },
        [
          boxed('Kiwi', '[[Chapter 3]]; [[Episode 1]]'),
          boxed('Mozu', '[[Chapter 5]]; [[Episode 2]]'),
        ],
        new Map(),
      ),
    ).toStrictEqual({ page: 'Kiwi + Mozu', wiki: 5, wikiEpisode: 2 })
  })

  it('names only the pages when one has no chapter', () => {
    expect(
      readingOf(
        { id: 'x', kind: 'character' },
        [boxed('X', '[[Chapter 3]]'), { title: 'Y', wikitext: '', text: '' }],
        new Map(),
      ),
    ).toStrictEqual({ page: 'X + Y' })
  })

  it.each(['[[Chapter 215]]; ', ''])(
    'checks an episode-only record even without a chapter debut (%s)',
    (chapter) => {
      const record = {
        id: 'haruna',
        kind: 'character',
        source: 'episode',
        revealedAtEpisode: 77,
      }
      const source = readingOf(
        record,
        [boxed('Haruna', `${chapter}[[Episode 78]]`)],
        new Map(),
      )

      expect(verdictOf(187, source)).toBe('episode only')
      expect(episodeStandOf(record, source, false)).toBe('too low')
    },
  )

  it('flags missing evidence for an episode-only record', () => {
    const record = {
      id: 'haruna',
      kind: 'character',
      source: 'episode',
      revealedAtEpisode: 77,
    }
    const source = readingOf(record, undefined, new Map())

    expect(verdictOf(187, source)).toBe('episode only')
    expect(episodeStandOf(record, source, false)).toBe('unresolved')
  })

  it('checks the chapter of a chapter-only record', () => {
    const record = {
      id: 'x',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 1,
    }
    const source = readingOf(
      record,
      [boxed('X', '[[Chapter 5]]; [[Episode 2]]')],
      new Map(),
    )

    expect(verdictOf(4, source)).toBe('too low')
    expect(episodeStandOf(record, source, false)).toBe('chapter only')
  })

  it('raises a fruit to the chapter that names it, by hand or by summary', () => {
    expect(
      readingOf(
        { id: 'gum-gum-fruit', kind: 'fruit' },
        [boxed('Gomu Gomu no Mi', '[[Chapter 1]]')],
        new Map(),
      ),
    ).toStrictEqual({ page: 'Gomu Gomu no Mi (named ch 1)', wiki: 1 })
    expect(
      readingOf(
        { id: 'flame-flame-fruit', kind: 'fruit' },
        [boxed('Mera Mera no Mi', '[[Chapter 100]]')],
        new Map([[158, 'Ace ate the [[Mera Mera no Mi]].']]),
      ),
    ).toStrictEqual({ page: 'Mera Mera no Mi (named ch 158)', wiki: 158 })
    expect(
      readingOf(
        { id: 'flame-flame-fruit', kind: 'fruit' },
        [boxed('Mera Mera no Mi', '[[Chapter 100]]')],
        new Map(),
      ),
    ).toStrictEqual({ page: 'Mera Mera no Mi', wiki: 100 })
  })
})

describe('the verdict', () => {
  it('fails a chapter below the wiki and keeps one above', () => {
    expect(verdictOf(1, { wiki: 2 })).toBe('too low')
    expect(verdictOf(2, { wiki: 2 })).toBe('equal')
    expect(verdictOf(3, { wiki: 2 })).toBe('kept')
    expect(verdictOf(3, {})).toBe('unresolved')
  })

  it('keeps a record no chapter page links only at the chapter checked', () => {
    const record = { id: 'lannister-camp', revealedAtChapter: 63 }

    expect(chapterStandOf(record, {})).toBe('kept')
    expect(chapterStandOf({ ...record, revealedAtChapter: 64 }, {})).toBe(
      'unresolved',
    )
    expect(chapterStandOf({ ...record, id: 'x' }, {})).toBe('unresolved')
    expect(chapterStandOf(record, { wiki: 64 })).toBe('too low')
  })

  it('keeps a chapter below a wiki that a hand check found late', () => {
    const marines = { id: 'marines', revealedAtChapter: 2 }
    expect(chapterStandOf(marines, { wiki: 3 })).toBe('kept')
    // A kept record moved since falls back to the rule.
    expect(
      chapterStandOf({ ...marines, revealedAtChapter: 1 }, { wiki: 3 }),
    ).toBe('too low')
  })
})

describe('the episode verdict', () => {
  it('fails an episode below the wiki unless it was kept by hand', () => {
    expect(episodeVerdictOf('x', 1, 2)).toBe('too low')
    expect(episodeVerdictOf('x', 2, 2)).toBe('ok')
    expect(episodeVerdictOf('x', 1)).toBe('ok')
    expect(episodeVerdictOf('gold-roger', 1, 48)).toBe('kept')
    // A kept record moved since falls back to the rule.
    expect(episodeVerdictOf('gold-roger', 2, 48)).toBe('too low')
  })
})

describe('Game of Thrones', () => {
  it('counts an episode title from the start of the show', () => {
    expect(episodeNumberOf('Winter Is Coming')).toBe(1)
    expect(episodeNumberOf('Fire and Blood')).toBe(10)
    expect(episodeNumberOf('Garden of Bones (episode)')).toBe(14)
    expect(episodeNumberOf('The Iron Throne')).toBe(73)
    expect(episodeNumberOf('Winterfell')).toBe(68)
    expect(episodeNumberOf('Arya Stark')).toBeUndefined()
  })

  it('reads the first episode from the infobox', () => {
    expect(
      firstEpisodeOf(
        '| Season = 1\n| First       = "[[Lord Snow]]"\n| Last = "[[The Pointy End]]"',
      ),
    ).toBe(3)
    expect(
      firstEpisodeOf(
        '| First = "[[Walk of Punishment (episode)|Walk of Punishment]]"',
      ),
    ).toBe(23)
    expect(
      firstEpisodeOf(
        '| Appearances = "[[The Kingsroad]]"\n| First       = \n| Last = ',
      ),
    ).toBe(2)
    expect(firstEpisodeOf('| Last = "[[Baelor]]"')).toBeUndefined()
  })

  it('reads a place with no first episode from the citation on its opening name', () => {
    expect(
      firstEpisodeOf(
        "{{Settlement\n| Title = Bear Island\n}}\n'''Bear Island'''{{Ref|GOT502}} is a remote island.",
      ),
    ).toBe(42)
    expect(
      firstEpisodeOf(
        "'''King's Landing'''{{Ref|GOT101}} is the capital.\nLater {{Ref|GOT201}}",
      ),
    ).toBe(1)
    expect(
      firstEpisodeOf("The '''Trident'''{{Ref|H&L114}} is a river."),
    ).toBeUndefined()
    // The infobox comes first.
    expect(
      firstEpisodeOf("| First = \"[[Lord Snow]]\"\n'''Ser'''{{Ref|GOT101}}"),
    ).toBe(3)
  })

  const chapters = new Map([
    [1, ['Will (prologue)', 'Waymar Royce']],
    [22, ['Arya Stark', 'Syrio']],
    [23, ['Syrio Forel', 'Wall']],
    [24, ['syrio Forel']],
  ])

  it('finds the first chapter linking a page, by any of its titles, in either case, with or without a leading "the"', () => {
    expect(linkingChapterOf(chapters, ['Syrio Forel'])).toBe(23)
    expect(linkingChapterOf(chapters, ['Syrio Forel', 'Syrio'])).toBe(22)
    expect(linkingChapterOf(chapters, ['arya stark'])).toBe(22)
    expect(linkingChapterOf(chapters, ['the Wall'])).toBe(23)
    expect(linkingChapterOf(chapters, ['Will'])).toBeUndefined()
    // A link to a longer title is not a link to this one.
    expect(linkingChapterOf(chapters, ['Waymar'])).toBeUndefined()
  })

  it('floors a record at the first chapter linking it, the later of a pair', () => {
    const missing = new Map()

    expect(bookSourceOf(['Syrio Forel'], { chapters, missing })).toStrictEqual({
      page: 'Syrio Forel',
      wiki: 23,
    })
    expect(
      bookSourceOf(['Arya Stark', 'Waymar Royce'], { chapters, missing }),
    ).toStrictEqual({ page: 'Arya Stark + Waymar Royce', wiki: 22 })
  })

  it('follows the titles a chapter links a page by', () => {
    const lord = new Map([[117, ['Lord of Bones']]])

    expect(
      bookSourceOf(['Rattleshirt'], { chapters: lord, missing: new Map() }),
    ).toStrictEqual({ page: 'Rattleshirt', wiki: 117 })
  })

  it('marks a floor past an uncached chapter, and says why a page has none', () => {
    const missing = new Map([[10, 'A_Game_of_Thrones-Chapter_9']])

    expect(bookSourceOf(['Syrio Forel'], { chapters, missing })).toStrictEqual({
      page: 'Syrio Forel (chapter 10 not cached)',
      wiki: 23,
      gap: 10,
    })
    expect(
      bookSourceOf(['Will (prologue)'], { chapters, missing }),
    ).toStrictEqual({ page: 'Will (prologue)', wiki: 1 })
    expect(bookSourceOf(['Ser Nobody'], { chapters, missing })).toStrictEqual({
      page: 'Ser Nobody (no cached chapter page links it)',
    })
    expect(
      bookSourceOf(['Ser Nobody'], { chapters, missing: new Map() }),
    ).toStrictEqual({ page: 'Ser Nobody (no chapter page links it)' })
  })

  it('calls a record below a floor past an uncached chapter unresolved, unless it is below the gap too', () => {
    const source = { wiki: 23, gap: 10 }

    expect(verdictOf(9, source)).toBe('too low')
    expect(verdictOf(10, source)).toBe('unresolved')
    expect(verdictOf(22, source)).toBe('unresolved')
    expect(verdictOf(23, source)).toBe('equal')
    expect(verdictOf(30, source)).toBe('kept')
  })

  it('lists a record one medium alone tells apart, not as unresolved', () => {
    expect(verdictOf(5, { only: 'episode' })).toBe('episode only')
    expect(verdictOf(5, { only: 'chapter', wiki: 6 })).toBe('too low')
    expect(
      episodeStandOf(
        { id: 'x', revealedAtEpisode: 1 },
        { only: 'chapter' },
        true,
      ),
    ).toBe('chapter only')
  })

  it('holds a show record to its first episode, and calls a missing one unresolved', () => {
    const record = { id: 'syrio-forel', revealedAtEpisode: 3 }

    expect(episodeStandOf(record, { wikiEpisode: 3 }, true)).toBe('ok')
    expect(episodeStandOf(record, { wikiEpisode: 4 }, true)).toBe('too low')
    expect(episodeStandOf(record, {}, true)).toBe('unresolved')
    // One Piece reads both on one wiki, and a page without an episode passes.
    expect(episodeStandOf(record, {}, false)).toBe('ok')
  })

  it('keeps a record a hand check kept at its episode where the page gives none', () => {
    // The Haunted Forest's page gives no first episode; it was kept at 1.
    expect(
      episodeStandOf({ id: 'haunted-forest', revealedAtEpisode: 1 }, {}, true),
    ).toBe('kept')
    expect(
      episodeStandOf({ id: 'haunted-forest', revealedAtEpisode: 2 }, {}, true),
    ).toBe('unresolved')
  })
})

describe('what the two Game of Thrones sources say of a record', () => {
  let directory = ''
  const parse = (title, wikitext) =>
    JSON.stringify({
      parse: { title, wikitext: { '*': wikitext }, text: { '*': '' } },
    })
  // The show's wiki pages, by the title asked; the books are never fetched.
  const answers = {
    'Syrio Forel': parse('Syrio Forel', '| First = "[[Lord Snow]]"'),
    'the Eyrie': JSON.stringify({ error: { code: 'missingtitle' } }),
    'Eyrie': parse('Eyrie', "'''Eyrie'''{{Ref|GOT105}} is a castle."),
  }

  beforeEach(() => {
    directory = mkdtempSync(path.join(tmpdir(), 'thrones-'))
    vi.stubGlobal(
      'fetch',
      vi.fn((url) => {
        const asked = new URL(url)
        const body =
          asked.host === 's' ?
            answers[asked.searchParams.get('page') ?? '']
          : undefined
        if (body === undefined) {
          throw new Error(`unexpected request: ${url}`)
        }

        return Promise.resolve(new Response(body))
      }),
    )
  })

  afterEach(() => {
    vi.unstubAllGlobals()
    rmSync(directory, { recursive: true, force: true })
  })

  const read = (titles) => {
    const own = {
      cache: directory,
      en: 'https://b/api.php',
      it: 'https://i',
      slug: 'game-of-thrones',
    }

    return {
      links: {
        chapters: new Map([
          [3, ['Eyrie']],
          [22, ['Arya Stark']],
          [23, ['Syrio Forel']],
        ]),
        missing: new Map(),
      },
      wiki: {
        ...own,
        episodes: {
          ...own,
          cache: path.join(directory, 'episodes'),
          en: 'https://s/api.php',
        },
      },
      titles,
    }
  }

  it('floors the books on the cached chapter pages and reads the first episode', async () => {
    await expect(
      thronesSourceOf({ name: { en: 'Syrio Forel' } }, read(['Syrio Forel'])),
    ).resolves.toStrictEqual({
      page: 'Syrio Forel / Syrio Forel (show)',
      wiki: 23,
      wikiEpisode: 3,
    })
  })

  it('reads the show page without a leading "the"', async () => {
    await expect(
      thronesSourceOf({ name: { en: 'the Eyrie' } }, read(['the Eyrie'])),
    ).resolves.toStrictEqual({
      page: 'the Eyrie / Eyrie (show)',
      wiki: 3,
      wikiEpisode: 5,
    })
  })

  it('reads a record one medium alone tells on that medium only', async () => {
    await expect(
      thronesSourceOf(
        { name: { en: 'Syrio Forel' }, source: 'episode' },
        read(['Syrio Forel']),
      ),
    ).resolves.toStrictEqual({
      only: 'episode',
      page: 'Syrio Forel (show)',
      wikiEpisode: 3,
    })
    await expect(
      thronesSourceOf(
        { name: { en: 'Syrio Forel' }, source: 'chapter' },
        read(['Syrio Forel']),
      ),
    ).resolves.toStrictEqual({ only: 'chapter', page: 'Syrio Forel', wiki: 23 })
  })
})

/**
 * Answers each request from a table of URL fragments, failing on any other.
 * @param {Record<string, unknown>} answers Each fragment's JSON answer.
 */
function answering(answers) {
  vi.stubGlobal(
    'fetch',
    vi.fn((url) => {
      const found = Object.entries(answers).find(([part]) =>
        decodeURIComponent(url).includes(part),
      )
      if (found === undefined) {
        throw new Error(`unexpected request: ${url}`)
      }

      return Promise.resolve(Response.json(found[1]))
    }),
  )
}

/**
 * Syrio Forel's page, as the API parses it.
 * @param {string} wikitext The page's wikitext.
 * @returns {object} The answer.
 */
function syrio(wikitext) {
  return {
    parse: {
      title: 'Syrio Forel',
      wikitext: { '*': wikitext },
      text: { '*': '' },
    },
  }
}

describe('a whole run', () => {
  let directory = ''

  beforeEach(() => {
    directory = mkdtempSync(path.join(tmpdir(), 'verify-'))
  })

  afterEach(() => {
    vi.unstubAllGlobals()
    rmSync(directory, { recursive: true, force: true })
  })

  const record = {
    id: 'syrio-forel',
    kind: 'character',
    name: { en: 'Syrio Forel', it: 'Syrio Forel' },
    revealedAtChapter: 2,
    revealedAtEpisode: 3,
  }

  it('reads Game of Thrones books from the cache and lists the pages it lacks', async () => {
    const cache = path.join(directory, 'firecrawl')
    mkdirSync(cache)
    // The prologue is not cached; Bran I, chapter 2, links Syrio.
    writeFileSync(
      path.join(
        cache,
        `${pageKey('https://awoiaf.westeros.org/index.php/A_Game_of_Thrones-Chapter_1')}.md`,
      ),
      '## Character list\n- [Syrio](https://awoiaf.westeros.org/index.php/Syrio_Forel "Syrio Forel")',
    )
    answering({ 'page=Syrio Forel': syrio('| First = "[[Lord Snow]]"') })
    const series = {
      slug: 'game-of-thrones',
      folder: 'game-of-thrones',
      wiki: { en: 'https://b/api.php', it: '', episodes: 'https://s/api.php' },
      archive: {
        series: {
          chapterCeiling: 2,
          books: [{ number: 1, first: 1, last: 2 }],
        },
        entities: [record],
      },
    }
    const own = {
      cache: directory,
      en: 'https://b/api.php',
      it: '',
      slug: 'game-of-thrones',
    }
    const wiki = {
      ...own,
      episodes: {
        ...own,
        cache: path.join(directory, 'episodes'),
        en: 'https://s/api.php',
      },
    }

    await expect(verify(series, { wiki, cache })).resolves.toStrictEqual({
      rows: [
        {
          id: 'syrio-forel',
          kind: 'character',
          filed: 2,
          episode: 3,
          verdict: 'equal',
          episodeVerdict: 'ok',
          page: 'Syrio Forel (chapter 1 not cached) / Syrio Forel (show)',
          wiki: 2,
          gap: 1,
          wikiEpisode: 3,
        },
      ],
      thrones: true,
      missing: ['A_Game_of_Thrones-Prologue'],
    })
  })

  it('reads a series without books from its own wiki', async () => {
    answering({
      'action=query': {
        batchcomplete: '',
        query: {
          pages: {
            1: {
              title: 'Chapter 1',
              revisions: [{ slots: { main: { '*': 'one' } } }],
            },
          },
        },
      },
      'page=Syrio Forel': syrio('| first = [[Chapter 1]]; [[Episode 1]]'),
    })
    const series = {
      slug: 'one-piece',
      folder: 'one-piece',
      wiki: { en: 'https://o/api.php', it: '' },
      archive: { series: { chapterCeiling: 1 }, entities: [record] },
    }
    const wiki = {
      cache: directory,
      en: 'https://o/api.php',
      it: '',
      slug: 'one-piece',
    }

    await expect(verify(series, { wiki })).resolves.toStrictEqual({
      rows: [
        {
          id: 'syrio-forel',
          kind: 'character',
          filed: 2,
          episode: 3,
          verdict: 'kept',
          episodeVerdict: 'ok',
          page: 'Syrio Forel',
          wiki: 1,
          wikiEpisode: 1,
        },
      ],
      thrones: false,
      missing: [],
    })
  })
})

describe('an ability’s reviewed scene pins', () => {
  let directory

  beforeEach(() => {
    directory = mkdtempSync(path.join(tmpdir(), 'nen-scenes-'))
    vi.stubGlobal(
      'fetch',
      vi.fn((url) => {
        const request = new URL(url)
        const title = request.searchParams.get('page')
        const wikitext =
          title === 'Chapter 54' ? '| Chapter = 54' : '| Episode = 32'
        return Promise.resolve(
          Response.json({
            parse: { title, wikitext: { '*': wikitext }, text: { '*': '' } },
          }),
        )
      }),
    )
  })

  afterEach(() => {
    vi.unstubAllGlobals()
    rmSync(directory, { recursive: true, force: true })
  })

  it.each([
    [32, 54, 'ok', 'equal'],
    [31, 55, 'pin mismatch', 'pin mismatch'],
    [33, 53, 'pin mismatch', 'pin mismatch'],
  ])(
    'checks episode %i and chapter %i exactly',
    async (revealedAtEpisode, revealedAtChapter, episodeVerdict, verdict) => {
      const record = { id: 'bungee-gum', revealedAtChapter, revealedAtEpisode }
      const wiki = {
        cache: directory,
        en: 'https://wiki.example/api.php',
        it: '',
        slug: 'hunter-x-hunter',
      }

      await expect(abilityReadingOf(record, wiki)).resolves.toMatchObject({
        episodeVerdict,
        verdict,
        wiki: 54,
        wikiEpisode: 32,
      })
    },
  )
})
