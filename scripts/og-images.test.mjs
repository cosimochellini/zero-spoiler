// @vitest-environment node
//
// `describe` / `it` / `expect` are imported rather than taken from
// `test.globals`: this file is linted as plain JavaScript, where ESLint's
// `no-undef` has no TypeScript program to learn the Vitest globals from.
import { createHash } from 'node:crypto'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { runInNewContext } from 'node:vm'
import { beforeAll, describe, expect, it } from 'vitest'

import { importArchive } from './archive-loader.mjs'
import {
  drawPicture,
  LOAD_FONTS,
  loadFonts,
  publishedPictures,
  readManifest,
} from './og-images.mjs'
import {
  cardHtml,
  FIT_NAME,
  FONT_RULES,
  hashOf,
  picturesOf,
  SCALE,
  workOf,
} from './og-pictures.mjs'
import { pagedRecords } from './og-words.mjs'

const PALETTE = { paper: '#000', ink: '#fff', muted: '#888', accent: '#ff0' }

/** @type {{ pictures: Awaited<ReturnType<typeof picturesOf>> }} */
const loaded = { pictures: [] }

/**
 * One drawn picture.
 * @param {string} file Its path.
 * @returns {Awaited<ReturnType<typeof picturesOf>>[number]} The picture.
 */
function pictureOf(file) {
  const picture = loaded.pictures.find((candidate) => candidate.file === file)
  if (picture === undefined) {
    throw new Error(`no picture ${file}`)
  }
  return picture
}

/**
 * What a card prints under the name, or nothing.
 * @param {string} file The card's path.
 * @returns {string | undefined} The line.
 */
function lineOf(file) {
  const line = /<p class="line">(?<line>[^<]*)<\/p>/u.exec(pictureOf(file).html)
    ?.groups?.line
  return line === undefined ? undefined : unescaped(line)
}

/**
 * The name a card prints.
 * @param {string} file The card's path.
 * @returns {string | undefined} The name.
 */
function nameOf(file) {
  const name = /<h1 class="name">(?<name>[^<]*)<\/h1>/u.exec(
    pictureOf(file).html,
  )?.groups?.name
  return name === undefined ? undefined : unescaped(name)
}

/** The characters a card page escapes, by their entity (`cardHtml`). */
const ENTITIES = {
  '&#8209;': '-',
  '&amp;': '&',
  '&gt;': '>',
  '&lt;': '<',
  '&quot;': '"',
}

/**
 * Text a card page printed, as it was before it was escaped.
 * @param {string} html The escaped text.
 * @returns {string} The text.
 */
function unescaped(html) {
  return html.replaceAll(
    /&(?:#8209|amp|gt|lt|quot);/gu,
    (entity) => ENTITIES[entity],
  )
}

// The first `picturesOf` imports every series' archive through the one Vite
// server all test files share, which can take far longer than the 5s default
// under load (#279).
beforeAll(async () => {
  loaded.pictures = await picturesOf()
}, 60_000)

describe('the committed pictures', () => {
  it('are every picture there should be, each drawn from its current page (run `npm run og:images`)', () => {
    const { draw, orphans } = workOf(
      loaded.pictures,
      readManifest(),
      publishedPictures(),
    )

    const files = [...draw.map((picture) => picture.file), ...orphans]

    expect(
      {
        stale: draw.length,
        orphans: orphans.length,
        first: files.slice(0, 10),
      },
      'run `npm run og:images` and commit public/og/ and the manifest',
    ).toStrictEqual({ stale: 0, orphans: 0, first: [] })
  })

  it('are there for every record page the sitemap publishes, in its locale', async () => {
    const { sitemapXml } = await importArchive('server/seo/sitemap.server.ts')
    const xml = await sitemapXml()
    const files = new Set(loaded.pictures.map((picture) => picture.file))
    const records = xml
      .matchAll(
        /<loc>[^<]*\/(?<series>[^/]+)\/(?<locale>[a-z]{2})\/(?:abilities|arcs|characters|factions|fruits|places)\/(?<id>[^/<]+)<\/loc>/gu,
      )
      .map((match) => match.groups)
      .toArray()
    const squares = xml
      .matchAll(/<image:loc>[^<]*(?<file>\/og\/[^<]+)<\/image:loc>/gu)
      .map((match) => match.groups.file)
      .toArray()
    const missing = [
      ...records.map(
        ({ series, locale, id }) => `/og/${series}/${locale}/${id}.png`,
      ),
      ...squares,
    ].filter((file) => !files.has(file))

    expect(records.length).toBeGreaterThan(1000)
    expect(squares).toHaveLength(records.length)
    expect(missing).toStrictEqual([])
  })

  it('are there for every page without its own card: the hub’s and each open series’, in every locale', async () => {
    const [{ OPEN_SERIES }, { LOCALES }, { siteImage }] = await Promise.all(
      ['data/series/index.ts', 'i18n/locales.ts', 'lib/seo/socialImage.ts'].map(
        (module) => importArchive(module),
      ),
    )
    const files = new Set(loaded.pictures.map((picture) => picture.file))
    const slugs = [undefined, ...OPEN_SERIES.map(({ slug }) => slug)]
    const missing = []
    for (const locale of LOCALES) {
      for (const slug of slugs) {
        const file = siteImage(locale, slug)
        if (!files.has(file)) {
          missing.push(file)
        }
      }
    }

    expect(slugs).toHaveLength(5)
    expect(missing).toStrictEqual([])
  })
})

describe('what a card prints under the name', () => {
  it('is an epithet a reader has at the record’s threshold', () => {
    expect(lineOf('/og/one-piece/en/nico-robin.png')).toBe('Devil Child')
    expect(lineOf('/og/one-piece/it/nico-robin.png')).toBe('Figlia del Demonio')
  })

  it('is the role while the epithet is still to come', () => {
    expect(lineOf('/og/one-piece/en/monkey-d-luffy.png')).toBe('Captain')
  })

  it('is a fruit’s type, a place’s form and sea, a ship’s kind', () => {
    expect(lineOf('/og/one-piece/en/gum-gum-fruit.png')).toBe('Paramecia')
    expect(lineOf('/og/one-piece/en/going-merry.png')).toBe('Ship')
    expect(lineOf('/og/one-piece/en/foosha-village.png')).toBe(
      'Village · East Blue',
    )
  })

  it('is where an arc runs, in the unit of its page with no bookmark (#2038)', () => {
    expect(lineOf('/og/one-piece/en/enies-lobby-arc.png')).toBe(
      'Episodes 264–312',
    )
    expect(lineOf('/og/one-piece/it/sabaody.png')).toBe('Episodi 385–407')
    expect(lineOf('/og/game-of-thrones/it/season-2.png')).toBe('Episodi 11–20')
    // The anime's last arc runs on, and only the manga tells Kakin (#1431).
    expect(lineOf('/og/hunter-x-hunter/en/election-arc.png')).toBe(
      'From episode 137',
    )
    expect(lineOf('/og/hunter-x-hunter/it/kakin-arc.png')).toBe(
      'Dal capitolo 340',
    )
  })

  it('is the kind alone for a faction, never a member or a count (#2471)', () => {
    const lines = new Set(
      loaded.pictures
        .filter(({ file }) =>
          /^\/og\/one-piece\/(?:en|it)\/.*-pirates\.png$/u.test(file),
        )
        .map(({ file }) => lineOf(file)),
    )

    expect(lines).toStrictEqual(new Set(['Faction', 'Fazione']))
    // The manga alone tells these two (#1431).
    expect(lineOf('/og/one-piece/en/neo-mads.png')).toBe('Faction')
    expect(lineOf('/og/one-piece/it/davy-family.png')).toBe('Fazione')
    // Game of Thrones' bodies are no house, so the line is not "House" (#2032).
    expect(lineOf('/og/game-of-thrones/en/iron-bank.png')).toBe('Faction')
    expect(lineOf('/og/game-of-thrones/it/house-stark.png')).toBe('Fazione')
  })
})

/** The page payload that draws a record of each kind. */
const LOADERS = {
  ability: 'loadAbility',
  arc: 'loadArc',
  character: 'loadCharacter',
  faction: 'loadFaction',
  fruit: 'loadFruit',
  place: 'loadPlace',
  ship: 'loadPlace',
}

/**
 * Every card of a record the anime names otherwise (`Entity.episodeName`) or
 * only one source tells (`Entity.source`, #1431), in every open series and
 * locale, beside the head of the page a reader with no bookmark is given.
 * @returns {Promise<{ file: string, card?: string, page: string, titled: boolean }[]>} One per card.
 */
async function renamedCards() {
  const [
    { OPEN_SERIES, archiveOf },
    { hasPage },
    { LOCALES },
    { withFeatures },
    { payloadsFor },
  ] = await Promise.all(
    [
      'data/series/index.ts',
      'lib/progress/series.ts',
      'i18n/locales.ts',
      'data/features.ts',
      'server/archive/payloads.server.ts',
    ].map((module) => importArchive(module)),
  )
  const cards = []
  for (const { slug } of OPEN_SERIES) {
    const archive = await archiveOf(slug)
    const payloads = payloadsFor(archive)
    const renamed = pagedRecords(withFeatures(archive), hasPage).filter(
      ({ episodeName, source }) =>
        episodeName !== undefined || source !== undefined,
    )
    for (const entity of renamed) {
      const load = payloads.find(({ name }) => name === LOADERS[entity.kind])
      for (const locale of LOCALES) {
        const file = `/og/${slug}/${locale}/${entity.id}.png`
        const { head } = load.run(null, locale, entity.id)
        cards.push({
          file,
          card: nameOf(file),
          page: head.image.alt,
          titled: head.title.includes(head.image.alt),
        })
      }
    }
  }
  return cards
}

describe('the name on a card', () => {
  it('is the one the page with no bookmark is titled with, for every record the anime names otherwise or one source alone tells', async () => {
    const cards = await renamedCards()

    expect(cards.map(({ file }) => file)).toContain(
      '/og/hunter-x-hunter/en/hagya.png',
    )
    expect(cards.map(({ file }) => file)).toContain(
      '/og/game-of-thrones/en/ros.png',
    )
    expect(cards.map(({ file }) => file)).toContain(
      '/og/hunter-x-hunter/it/kakin-arc.png',
    )
    expect(cards.map(({ file }) => file)).toContain(
      '/og/one-piece/it/neo-mads.png',
    )
    expect(
      cards.filter(({ card, page, titled }) => card !== page || !titled),
    ).toStrictEqual([])
    expect(cards.find(({ file }) => file.endsWith('/en/hagya.png'))?.card).toBe(
      'Hagya',
    )
  })
})

/**
 * Every character card of a record both sources tell, in every open series and
 * locale, beside the epithets and roles the reader at the record's episode and
 * the one at its chapter have each reached. A record whose page with no
 * bookmark is drawn in one medium, because the other has not told it yet
 * (`soleTellerOf`) or by choice (`pageSourceOf`, #2599), is held to that
 * medium's reader alone: its card prints what that page does.
 * @returns {Promise<{ file: string, line?: string, episode?: string[], chapter?: string[] }[]>} One per card.
 */
async function sharedCharacterLines() {
  const [
    { OPEN_SERIES, archiveOf },
    { hasPage },
    { LOCALES },
    { withFeatures },
    { readerFor, soleTellerOf },
  ] = await Promise.all(
    [
      'data/series/index.ts',
      'lib/progress/series.ts',
      'i18n/locales.ts',
      'data/features.ts',
      'server/archive/reader.server.ts',
    ].map((module) => importArchive(module)),
  )
  const lines = []
  for (const { slug } of OPEN_SERIES) {
    const archive = await archiveOf(slug)
    const readerArchive = withFeatures(archive)
    const told = pagedRecords(readerArchive, hasPage).filter(
      ({ kind, source }) => kind === 'character' && source === undefined,
    )
    for (const locale of LOCALES) {
      const reached = (entity, bookmark) => {
        const r = readerFor(archive, bookmark, locale)
        return [
          ...[
            ...r.archive.reachedOf(r, entity, 'epithet'),
            ...r.archive.reachedOf(r, entity, 'role'),
          ].map(({ value }) => value[locale]),
          r.archive.roleOf(r, entity)?.[locale],
        ]
      }
      for (const entity of told) {
        const file = `/og/${slug}/${locale}/${entity.id}.png`
        const drawnIn =
          soleTellerOf(entity) ?? readerArchive.pageSourceOf(entity)
        lines.push({
          file,
          line: lineOf(file),
          ...(drawnIn !== 'chapter' && {
            episode: reached(entity, {
              mode: 'episode',
              episode: entity.revealedAtEpisode,
            }),
          }),
          ...(drawnIn !== 'episode' && {
            chapter: reached(entity, {
              mode: 'chapter',
              chapter: entity.revealedAtChapter,
            }),
          }),
        })
      }
    }
  }
  return lines
}

describe('the line on a card of a record both sources tell', () => {
  it('is one the anime viewer and the manga reader at the record’s threshold have both reached', async () => {
    const lines = await sharedCharacterLines()

    expect(lines.length).toBeGreaterThan(1000)
    expect(
      lines.filter(
        ({ line, episode, chapter }) =>
          line !== undefined
          && (episode?.includes(line) === false
            || chapter?.includes(line) === false),
      ),
    ).toStrictEqual([])
  })

  it('is the books’ role for a record whose page is drawn in the books', () => {
    expect(lineOf('/og/game-of-thrones/en/tyene-sand.png')).toBe(
      'Bastard daughter of Oberyn Martell',
    )
  })

  it('is the role where one medium has reached an epithet the other has not', () => {
    expect(lineOf('/og/one-piece/en/vinsmoke-reiju.png')).toBe(
      'Daughter of the Vinsmoke family',
    )
    expect(lineOf('/og/one-piece/en/vinsmoke-judge.png')).toBe(
      'King of the Germa Kingdom',
    )
  })
})

describe('the drawing on a picture', () => {
  it('is the first one, never a later redrawing', async () => {
    const { DRAWINGS, REDRAWINGS } = await importArchive(
      'data/series/one-piece/art/index.ts',
    )
    const square =
      loaded.pictures.find(
        (picture) => picture.file === '/og/one-piece/going-merry.png',
      )?.html ?? ''
    const first = DRAWINGS['going-merry'].map((stroke) => stroke.d)
    const redrawn = REDRAWINGS['going-merry'].flatMap((entry) => entry.value)
    const later = redrawn
      .map((stroke) => stroke.d)
      .filter((d) => !first.includes(d))
    const drawn = (d) => square.includes(`d="${d}"`)

    expect(later.length).toBeGreaterThan(0)
    expect(first.every((d) => drawn(d))).toBe(true)
    expect(later.some((d) => drawn(d))).toBe(false)
  })
})

describe('a card page', () => {
  it('escapes what it prints', () => {
    const html = cardHtml(
      { strokes: [], tint: 'ivory', name: 'A <b> & "c"', brand: 'Z' },
      PALETTE,
    )

    expect(html).toContain('A &lt;b&gt; &amp; &quot;c&quot;')
    expect(html).not.toContain('class="line"')
  })

  it('keeps one or two last letters with their hyphen, and lets a compound break', () => {
    const card = { strokes: [], tint: 'ivory', brand: 'Z' }

    expect(cardHtml({ ...card, name: 'Famiglia Cha-R' }, PALETTE)).toContain(
      'Famiglia Cha&#8209;R<',
    )
    expect(
      cardHtml({ ...card, name: 'Dragon-Dragon Fruit' }, PALETTE),
    ).toContain('Dragon-Dragon Fruit<')
  })

  it('lets no name break inside a word (#2038, #2471)', () => {
    expect(
      loaded.pictures
        .filter(({ html }) =>
          /overflow-wrap|word-break|word-wrap|hyphens/u.test(html),
        )
        .map(({ file }) => file),
    ).toStrictEqual([])
  })

  it('keeps every part of one or two letters with its hyphen, not only the last', () => {
    expect(
      cardHtml(
        { strokes: [], tint: 'ivory', brand: 'Z', name: 'Jack-Be-Lucky' },
        PALETTE,
      ),
    ).toContain('Jack&#8209;Be-Lucky<')
  })

  it('hashes to a new value when anything it prints changes', () => {
    const card = { strokes: [], tint: 'ivory', name: 'A', brand: 'Z' }

    expect(hashOf(cardHtml(card, PALETTE))).toBe(
      hashOf(cardHtml(card, PALETTE)),
    )
    expect(hashOf(cardHtml(card, PALETTE))).not.toBe(
      hashOf(cardHtml({ ...card, line: 'B' }, PALETTE)),
    )
  })

  it('digests its fonts, how its name is fitted and its scale too', () => {
    const html = cardHtml(
      { strokes: [], tint: 'ivory', name: 'A', brand: 'Z' },
      PALETTE,
    )
    const digest = createHash('sha256')
      .update(html)
      .update(FONT_RULES)
      .update(FIT_NAME)
      .update(String(SCALE))
      .digest('hex')

    expect(FONT_RULES).toContain('@font-face')
    expect(FIT_NAME).toContain('.name')
    expect(hashOf(html)).toBe(digest.slice(0, 16))
  })
})

describe('a run’s work', () => {
  const picture = {
    file: '/og/a.png',
    hash: 'h',
    width: 1,
    height: 1,
    html: '',
  }

  it('draws what is missing or changed and deletes what nothing wants', () => {
    expect(workOf([picture], {}, ['/og/b.png'])).toStrictEqual({
      draw: [picture],
      orphans: ['/og/b.png'],
    })
    expect(
      workOf([picture], { '/og/a.png': 'old' }, ['/og/a.png']).draw,
    ).toStrictEqual([picture])
    expect(
      workOf([picture], { '/og/a.png': 'h' }, ['/og/a.png']),
    ).toStrictEqual({ draw: [], orphans: [] })
  })
})

/** The width of a card's text column, in CSS pixels. */
const COLUMN = 288

/**
 * A card's name as `FIT_NAME` measures it: as wide as its size, at `width`
 * pixels when set at 46px, wrapped in the text column; on `lines` lines at a
 * given size.
 * @param {number} width The name's width at 46px.
 * @param {(size: number) => number} lines How many lines it takes at a size.
 * @returns {{ style: { fontSize: string }, size: () => number, scrollWidth: number, clientWidth: number, getBoundingClientRect: () => { height: number } }} The element.
 */
function nameElement(width, lines = () => 1) {
  const name = {
    style: { fontSize: '' },
    size: () =>
      name.style.fontSize === '' ?
        46
      : Number(name.style.fontSize.slice(0, -2)),
    get scrollWidth() {
      return Math.max(COLUMN, (width * name.size()) / 46)
    },
    clientWidth: COLUMN,
    getBoundingClientRect: () => ({
      height: name.size() * 1.04 * lines(name.size()),
    }),
  }
  return name
}

/**
 * Runs one of the scripts a picture's tab runs, outside a browser. The
 * script is the module's own constant, never outside input.
 * @param {string} script The script.
 * @param {object} context The globals it sees.
 * @returns {unknown} What it returns.
 */
function runInTab(script, context) {
  // eslint-disable-next-line sonarjs/code-eval -- runs FIT_NAME and LOAD_FONTS, constants of the scripts under test
  return runInNewContext(script, context)
}

/**
 * Fits a name with `FIT_NAME`.
 * @param {ReturnType<typeof nameElement>} name The element.
 * @returns {number} The size it is drawn at.
 */
function fitted(name) {
  runInTab(FIT_NAME, { document: { querySelector: () => name } })
  return name.size()
}

describe('a long name', () => {
  it('shrinks to fit its column instead of running past it', () => {
    const name = nameElement(400)

    expect(fitted(name)).toBeLessThan(46)
    expect(name.scrollWidth).toBeLessThanOrEqual(name.clientWidth)
  })

  it('keeps its size when it fits, and stops at the floor when nothing does', () => {
    expect(fitted(nameElement(200))).toBe(46)
    expect(fitted(nameElement(4000))).toBe(24)
  })

  it('shrinks while it takes three lines, though every line fits the column', () => {
    const name = nameElement(COLUMN, (size) => (size > 40 ? 3 : 2))

    expect(name.scrollWidth).toBe(name.clientWidth)
    expect(fitted(name)).toBe(40)
  })
})

/** Two pieces of text on a page, each with its own computed font. */
const TEXTS = [
  {
    element: { childNodes: [{ nodeType: 3, data: ' Gerrick ' }] },
    style: {
      fontStyle: 'normal',
      fontWeight: '800',
      fontSize: '46px',
      fontFamily: '"Bricolage Grotesque", sans-serif',
    },
    font: 'normal 800 46px "Bricolage Grotesque", sans-serif',
    text: 'Gerrick',
  },
  {
    element: {
      childNodes: [
        { nodeType: 3, data: 'Wildling' },
        { nodeType: 1 },
        { nodeType: 3, data: ' king' },
      ],
    },
    style: {
      fontStyle: 'normal',
      fontWeight: '400',
      fontSize: '21px',
      fontFamily: '"Instrument Sans", sans-serif',
    },
    font: 'normal 400 21px "Instrument Sans", sans-serif',
    text: 'Wildling king',
  },
]

/**
 * Runs `LOAD_FONTS` on a page of the two pieces of text (`TEXTS`).
 * @param {'loads' | 'never comes' | 'fails'} face What loading a face does.
 * @returns {Promise<{ missing: string[], selectors: string[], loads: string[][] }>} What is still missing, and what the script asked the page.
 */
async function fontsOn(face) {
  const selectors = []
  const loads = []
  const missing = await runInTab(LOAD_FONTS, {
    document: {
      querySelectorAll: (selector) => {
        selectors.push(selector)
        return TEXTS.map(({ element }) => element)
      },
      fonts: {
        load: async (font, text) => {
          loads.push([font, text])
          if (face === 'fails') {
            throw new Error('NetworkError')
          }
          return face === 'loads' ? [{}] : []
        },
        check: () => face === 'loads',
      },
    },
    getComputedStyle: (element) =>
      TEXTS.find((piece) => piece.element === element)?.style,
  })
  // Copied out of the script's own realm, whose arrays are not this one's.
  return { missing: [.../** @type {string[]} */ (missing)], selectors, loads }
}

/**
 * A tab whose fonts script answers with what is missing.
 * @param {string[]} missing What it answers.
 * @returns {{ evaluate: () => Promise<string[]> }} The tab.
 */
function tabMissing(missing) {
  return { evaluate: async () => missing }
}

/**
 * A tab that logs each step it is asked for, and whose fonts script answers
 * with what is missing.
 * @param {string[]} missing What the fonts script answers.
 * @returns {{ steps: string[], setViewport: () => Promise<void>, setContent: (html: string) => Promise<void>, evaluate: (script: string) => Promise<unknown>, screenshot: (options: { path: string }) => Promise<void> }} The tab.
 */
function loggingTab(missing) {
  const steps = []
  return {
    steps,
    setViewport: async () => {
      steps.push('viewport')
    },
    setContent: async (html) => {
      steps.push(`content ${html}`)
    },
    evaluate: async (script) => {
      if (script === LOAD_FONTS) {
        steps.push('fonts')
        return missing
      }
      steps.push(script === FIT_NAME ? 'fit' : 'other script')
      return undefined
    },
    screenshot: async ({ path: file }) => {
      steps.push(`shot ${file}`)
    },
  }
}

describe('a picture’s fonts', () => {
  it('are loaded for every piece of text, each in its own computed font, before it is drawn', async () => {
    const { missing, selectors, loads } = await fontsOn('loads')

    expect(missing).toStrictEqual([])
    expect(selectors).toStrictEqual(['body *'])
    expect(loads).toStrictEqual(TEXTS.map(({ font, text }) => [font, text]))
  })

  it('are missing when a face never comes, or fails to load', async () => {
    const expected = TEXTS.map(({ font, text }) => `${font}: ${text}`)

    await expect(fontsOn('never comes')).resolves.toMatchObject({
      missing: expected,
    })
    await expect(fontsOn('fails')).resolves.toMatchObject({ missing: expected })
  })

  it('stop the draw when one has not loaded (#2476)', async () => {
    await expect(
      loadFonts(tabMissing([]), '/og/a.png'),
    ).resolves.toBeUndefined()
    await expect(
      loadFonts(tabMissing(['400 21px Instrument Sans: A']), '/og/a.png'),
    ).rejects.toThrow(/\/og\/a\.png: a font did not load/u)
  })
})

describe('drawing a picture', () => {
  const picture = {
    file: '/og/x/a.png',
    hash: 'h',
    width: 600,
    height: 315,
    html: '<html><head><style>p{}</style></head></html>',
  }

  it('sets the page with its fonts, loads them, fits the name, then writes the file', async () => {
    const folder = mkdtempSync(path.join(tmpdir(), 'og-'))
    const tab = loggingTab([])
    try {
      await drawPicture(tab, picture, '<style>@font-face{}</style>', folder)
    } finally {
      rmSync(folder, { recursive: true })
    }

    expect(tab.steps).toStrictEqual([
      'viewport',
      'content <html><head><style>@font-face{}</style><style>p{}</style></head></html>',
      'fonts',
      'fit',
      `shot ${path.join(folder, 'og', 'x', 'a.png')}`,
    ])
  })

  it('writes no file when a font has not loaded', async () => {
    const tab = loggingTab(['400 21px Instrument Sans: A'])

    await expect(drawPicture(tab, picture, '', tmpdir())).rejects.toThrow(
      /a font did not load/u,
    )
    expect(tab.steps.at(-1)).toBe('fonts')
  })
})
