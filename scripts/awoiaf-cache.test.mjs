// @vitest-environment node
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { afterAll, describe, expect, it } from 'vitest'

import {
  cachedChapterLinks,
  chapterLinksOf,
  chapterPageOf,
  firecrawlCache,
  missingReportOf,
  notCachedLine,
  titleOf,
} from './awoiaf-cache.mjs'
import { pageKey } from './firecrawl-hook.mjs'

const root = mkdtempSync(path.join(tmpdir(), 'awoiaf-cache-'))
afterAll(() => rmSync(root, { recursive: true }))

const WIKI = 'https://awoiaf.westeros.org/index.php/'

/**
 * A markdown link to a page of the wiki, as Firecrawl writes it.
 * @param {string} text The link text.
 * @param {string} target The target, as the URL writes it.
 * @returns {string} The link.
 */
const link = (text, target) =>
  `[${text}](${WIKI}${target} "${titleOf(target)}")`

const BOOKS = [
  { number: 1, first: 1, last: 73 },
  { number: 2, first: 74, last: 143 },
  { number: 3, first: 144, last: 225 },
  { number: 4, first: 226, last: 271 },
  { number: 5, first: 272, last: 344 },
]

describe('the wiki page of a chapter', () => {
  it.each([
    [1, 'A_Game_of_Thrones-Prologue'],
    [2, 'A_Game_of_Thrones-Chapter_1'],
    [73, 'A_Game_of_Thrones-Chapter_72'],
    [74, 'A_Clash_of_Kings-Prologue'],
    [143, 'A_Clash_of_Kings-Chapter_69'],
    [195, 'A_Storm_of_Swords-Chapter_51'],
    [225, 'A_Storm_of_Swords-Epilogue'],
    [271, 'A_Feast_for_Crows-Chapter_45'],
    [303, 'A_Dance_with_Dragons-Chapter_31'],
    [343, 'A_Dance_with_Dragons-Chapter_71'],
    // eslint-disable-next-line no-secrets/no-secrets -- a public wiki page name, the form under test
    [344, 'A_Dance_with_Dragons-Epilogue'],
  ])('reads chapter %i as %s', (chapter, page) => {
    expect(chapterPageOf(chapter, BOOKS)).toBe(page)
  })

  it('names no page past the books', () => {
    expect(chapterPageOf(345, BOOKS)).toBeUndefined()
  })
})

describe('the pages a chapter page links', () => {
  it('decodes a target: an underscore is a space, a percent-escape its character', () => {
    expect(titleOf('Night%27s_Watch')).toBe("Night's Watch")
    expect(titleOf('Lady_(direwolf)')).toBe('Lady (direwolf)')
    expect(titleOf('100%_wrong')).toBe('100% wrong')
  })

  it('reads the labelled lists of a table, not the synopsis, the terms or the notes', () => {
    const markdown = [
      `[Skip to content](${WIKI}A_Game_of_Thrones-Chapter_1#content)`,
      `| Chapter chronology ( [All](${WIKI}Chapters "Chapters")) |`,
      '## Synopsis',
      `${link('Jon', 'Jon_Snow')} finds ${link('a sixth pup', 'Ghost')}.`,
      '## Character list',
      '| --- | --- |',
      `| **Appearing:**<br>- ${link('Lady', 'Lady_(direwolf)')}<br>- ${link('Gared', 'Gared')} | **Mentioned:**<br>- ${link('Farlen', 'Farlen')} (the ${link('Kennelmaster', 'Kennelmaster')})<br>- ${link('Reek', 'Ramsay_Snow')} |`,
      '## Mentions',
      `| **Events:**<br>- ${link('Long Night', 'Long_Night')} | **Houses:**<br>- ${link('House Stark', 'House_Stark')} | **Places:**<br>- ${link('Wall', 'Wall')}<br>- ${link('Holdfast', 'Holdfast_in_the_hills#North')} | **Terms:**<br>- ${link('Ice', 'Ice')}<br>- ${link('Night’s Watch', 'Night%27s_Watch')} |`,
      '## References and Notes',
      `1. ${link('Bran', 'Bran_Stark')}`,
      `[Categories](${WIKI}Special:Categories "Special:Categories"):`,
    ].join('\n')

    expect(chapterLinksOf(markdown)).toStrictEqual([
      'Lady (direwolf)',
      'Gared',
      'Farlen',
      'Kennelmaster',
      'Ramsay Snow',
      'Long Night',
      'House Stark',
      'Wall',
      'Holdfast in the hills',
    ])
  })

  it('reads bulleted lists under their headings, each page once, no file or category', () => {
    const markdown = [
      '## Character List appearing/mentioned',
      '',
      `- ${link('Crunch', 'Crunch')}`,
      `- ${link('Crunch again', 'Crunch')}`,
      `- [![](https://awoiaf.westeros.org/images/a.png)](${WIKI}File:Crunch.jpg)`,
      '## Places and terms mentioned',
      '',
      `- _${link('Dolphin', 'Dolphin_(ship)')}_`,
      `- ${link('Volantis', 'Volantis')}`,
      `  - ${link('Long Bridge', 'Long_Bridge')}`,
      `- ${link('Category', 'Category:Chapters')}`,
      '## External links',
      `- ${link('Elsewhere', 'Elsewhere')}`,
    ].join('\n')

    expect(chapterLinksOf(markdown)).toStrictEqual([
      'Crunch',
      'Dolphin (ship)',
      'Volantis',
      'Long Bridge',
    ])
  })

  it('reads a link with no title, brackets and all', () => {
    expect(
      chapterLinksOf(
        `## Character list\n| **Appearing:**<br>- [Lady](${WIKI}Lady_(direwolf))<br>- [Gared](${WIKI}Gared) |`,
      ),
    ).toStrictEqual(['Lady (direwolf)', 'Gared'])
  })
})

/**
 * Writes a page into a cache folder under the key the Firecrawl hook gives
 * it.
 * @param {string} directory The folder.
 * @param {string} page The page name.
 * @param {string} markdown Its markdown.
 */
const cache = (directory, page, markdown) => {
  writeFileSync(path.join(directory, `${pageKey(WIKI + page)}.md`), markdown)
}

describe('the chapter pages in the cache', () => {
  it('reads every cached chapter and lists the ones it lacks, fetching nothing', () => {
    const directory = mkdtempSync(path.join(root, 'cache-'))
    const books = [
      { number: 1, first: 1, last: 3 },
      { number: 2, first: 4, last: 5 },
    ]
    cache(
      directory,
      'A_Game_of_Thrones-Prologue',
      `## Character list\n- ${link('Will', 'Will_(prologue)')}`,
    )
    cache(
      directory,
      'A_Game_of_Thrones-Chapter_2',
      `## Character list\n- ${link('Catelyn', 'Catelyn_Stark')}`,
    )
    cache(directory, 'A_Clash_of_Kings-Chapter_1', '## Synopsis\nNothing.')

    const read = cachedChapterLinks(5, books, directory)

    expect(read.chapters.entries().toArray()).toStrictEqual([
      [1, ['Will (prologue)']],
      [3, ['Catelyn Stark']],
      [5, []],
    ])
    expect(read.missing.entries().toArray()).toStrictEqual([
      [2, 'A_Game_of_Thrones-Chapter_1'],
      [4, 'A_Clash_of_Kings-Prologue'],
    ])
  })

  it('reads no chapter past the ceiling', () => {
    const directory = mkdtempSync(path.join(root, 'cache-'))

    const read = cachedChapterLinks(2, BOOKS, directory)

    expect(read.chapters.size).toBe(0)
    expect(read.missing.keys().toArray()).toStrictEqual([1, 2])
  })

  it('reports a page it lacks with the way to fetch it', () => {
    expect(notCachedLine('A_Game_of_Thrones-Chapter_37')).toBe(
      'not cached: https://awoiaf.westeros.org/index.php/A_Game_of_Thrones-Chapter_37; fetch it with the Firecrawl tool',
    )
  })

  it('lists the pages to fetch, then how many are cached', () => {
    const read = {
      chapters: new Map([[1, []]]),
      missing: new Map([[2, 'A_Game_of_Thrones-Chapter_1']]),
    }

    expect(missingReportOf(read)).toBe(
      `${notCachedLine('A_Game_of_Thrones-Chapter_1')}\n1 of 2 chapter pages cached`,
    )
  })

  it('finds the cache folder the environment names', () => {
    expect(firecrawlCache({ FIRECRAWL_CACHE_DIR: root })).toBe(root)
  })
})
