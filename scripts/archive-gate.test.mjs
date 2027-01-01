// @vitest-environment node
//
// The suite-wide environment is jsdom for the React components. This module is
// plain Node, so a DOM here would only cost startup time.
//
// `describe` / `it` / `expect` are imported rather than taken from
// `test.globals`: this file is linted as plain JavaScript, where ESLint's
// `no-undef` has no TypeScript program to learn the Vitest globals from.
import console from 'node:console'
import {
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { describe, expect, it, vi } from 'vitest'

import { serverCopies } from './archive-gate.copy.mjs'
import {
  canariesOf,
  canaryFrom,
  copyCanaries,
  EXTRA,
  judge,
  officialCanaries,
  pathFrom,
  placeWordCanaries,
  placeWordCanariesOf,
  proseCanaries,
  slugCanaries,
  slugsFrom,
  sourceCanaries,
} from './archive-gate.mjs'
import { descriptionCanaries, powerCanaries } from './archive-gate.power.mjs'
import { importArchive } from './archive-loader.mjs'
import {
  judgeServer,
  mappedSources,
  SERVER_BUILD,
  SERVER_MANIFEST,
} from './archive-server-gate.mjs'

const repositoryRoot = path.resolve(import.meta.dirname, '..')

/**
 * A built script, as the gate reads one.
 * @param {string} name The file's name.
 * @param {string} text Its contents.
 * @returns {{bytes: number, name: string, text: string}} The script.
 */
function chunk(name, text) {
  return { name, bytes: text.length, text }
}

describe('the canary the archive gate looks for', () => {
  it('is a long sentence from the archive, not a key', () => {
    const phrase = canaryFrom(
      readFileSync(
        path.join(
          repositoryRoot,
          'src/data/series/one-piece/records/egghead.ts',
        ),
        'utf8',
      ),
    )

    expect(phrase).not.toBeNull()
    expect(phrase.length).toBeGreaterThan(40)
    // A key such as `revealedAtEpisode` legitimately survives on a covered
    // record, so a gate that looked for one would fail on a clean build.
    expect(phrase).not.toMatch(/^[A-Za-z]+$/u)
  })

  it('takes the longest sentence, so a short shared phrase cannot be it', () => {
    const source = [
      "  name: { it: 'x', en: 'Short' },",
      `  summary: { it: 'y', en: '${'A'.repeat(80)}' },`,
      `  log: { it: 'z', en: '${'B'.repeat(50)}' },`,
    ].join('\n')

    expect(canaryFrom(source)).toBe('A'.repeat(80))
  })

  it('unescapes an apostrophe, so the phrase is what the chunk would hold', () => {
    const source = String.raw`en: 'a sentence with an apostrophe in it that is long enough\'s tail'`

    expect(canaryFrom(source)).toContain("enough's tail")
  })

  it('is nothing when a module has no prose to offer', () => {
    expect(canaryFrom("export const x = { en: 'short' }")).toBeNull()
  })
})

describe('the slugs the gate looks for', () => {
  it('takes the hyphenated ids a drawing module is keyed by', () => {
    const source = [
      'export const eastBlueArt = {',
      "  'monkey-d-luffy': [{ d: 'M0 0' }],",
      "  nami: [{ d: 'M0 0' }],",
      "  'roronoa-zoro': [{ d: 'M0 0' }],",
      '}',
    ].join('\n')

    // `nami` is a word. A gate that failed on a word is a gate nobody trusts.
    expect(slugsFrom(source)).toStrictEqual(['monkey-d-luffy', 'roronoa-zoro'])
  })

  it('is nothing for a module keyed by no record', () => {
    expect(slugsFrom('export type Stroke = { d: string }')).toStrictEqual([])
  })

  it('reads a slug-keyed archive table that holds no drawing either', () => {
    // `src/data/series/one-piece/fruit-forms.ts` is a hundred and twenty name slugs and not one
    // sentence, and it sits outside the drawing directory, so neither canary
    // would see it without being told to.
    const source = [
      'export const FRUIT_FORMS = {',
      "  'gum-gum-fruit': 'paramecia',",
      "  'op-op-fruit': 'paramecia',",
      "  'flame-flame-fruit': 'logia',",
      '} satisfies Record<string, FruitForm>',
    ].join('\n')

    // `op-op-fruit` is eleven characters, under the length the gate trusts.
    expect(slugsFrom(source)).toStrictEqual([
      'gum-gum-fruit',
      'flame-flame-fruit',
    ])
  })

  it('falls back to a long stroke path for a module keyed by short ids', () => {
    // Game of Thrones' seasons are keyed `season-1` (#1601), too short to be
    // a slug canary, so the module's first long path stands in.
    const source =
      "  'season-1': [\n    { d: 'M77.4 98 L80 12 L82.6 98 M70.4 98.2 L67 22 L75.6 97.8' },\n"
    const seasons = slugCanaries(repositoryRoot, 'game-of-thrones').find(
      ({ file }) => file.endsWith('/art/seasons.ts'),
    )

    expect(slugsFrom(source)).toStrictEqual([])
    expect(pathFrom(source)).toBe(
      'M77.4 98 L80 12 L82.6 98 M70.4 98.2 L67 22 L75.6 97.8',
    )
    expect(pathFrom("{ d: 'M0 0 L1 1' }")).toBeUndefined()
    expect(seasons?.phrase).toMatch(/^M\d/u)
  })

  it('looks for a path in the factions’ drawings, whose ids are groups', () => {
    // The server's dictionaries hold the same ids, in a chunk every page
    // loads, so an id there says nothing about the drawings (#2020).
    const factions = slugCanaries(repositoryRoot, 'hunter-x-hunter').find(
      ({ file }) => file.endsWith('/art/factions.ts'),
    )

    expect(factions?.phrase).toMatch(/^M\d/u)
  })

  it('passes over a record that goes by its series’ own address', () => {
    const cast = slugCanaries(repositoryRoot, 'harry-potter').find(({ file }) =>
      file.endsWith('/art/characters.ts'),
    )

    expect(cast?.phrase).toBeTypeOf('string')
    expect(cast?.phrase).not.toBe('harry-potter')
  })

  it('covers the slug-keyed modules that live outside the drawings', () => {
    for (const file of [
      'src/data/series/one-piece/fruit-forms.ts',
      'src/data/series/one-piece/art/fruits/index.ts',
    ]) {
      const source = readFileSync(path.join(repositoryRoot, file), 'utf8')

      expect(slugsFrom(source).length, file).toBeGreaterThan(0)
    }
  })

  it('names every drawing module the archive holds', () => {
    // The drawing modules carry no prose at all, so the prose canaries can
    // never cover them — and their keys are the record ids, which are the
    // name slugs. One uncovered module would ship names as identifiers.
    const artDir = path.join(repositoryRoot, 'src/data/series/one-piece/art')
    const modules = readdirSync(artDir).filter(
      (name) => name.endsWith('.ts') && !name.endsWith('.test.ts'),
    )
    const keyed = modules.filter((name) => {
      const source = readFileSync(path.join(artDir, name), 'utf8')

      return slugsFrom(source).length > 0
    })

    // Every module but the table itself is keyed by records.
    expect(keyed).toHaveLength(modules.length - 1)
    expect(keyed.length).toBeGreaterThan(10)
  })
})

// `canariesOf` and `officialCanaries` load every series' whole archive, which
// Vite transforms module by module: under a full parallel coverage run that
// can take longer than the default 5 s. `vi.resetModules()` below makes the
// later tests load it again.
describe('the prose the gate looks for', { timeout: 30_000 }, () => {
  it('covers every prose module outside the records and drawings', () => {
    // Of every series: a series' `records/` and `art/` are read whole, its
    // `power/` has a description canary of its own (`descriptionCanaries`), and
    // anything else with prose must be among its extras.
    const dataDir = path.join(repositoryRoot, 'src/data')
    const modules = readdirSync(dataDir, { recursive: true })
      .map((name) => name.split(path.sep).join('/'))
      .filter(
        (name) =>
          name.endsWith('.ts')
          && !name.endsWith('.test.ts')
          && !/^series\/[^/]+\/(?:records|art|power)\//u.test(name),
      )

    const prose = modules.filter((name) => {
      const source = readFileSync(path.join(dataDir, name), 'utf8')

      return canaryFrom(source) !== null
    })

    expect(prose.length).toBeGreaterThan(0)
    for (const name of prose) {
      // The gate reads a series' extras by its folder, so that is where a
      // module has to be listed.
      const folder = /^series\/(?<folder>[^/]+)\//u.exec(name)?.groups?.folder
      const file = `src/data/${name}`

      expect(EXTRA[folder ?? '']?.prose ?? [], file).toContain(file)
    }
  })

  it('keys its extras by the folders of listed series only', async () => {
    // An extra under a slug, a typo or an unlisted folder is never read.
    const { SERIES } = await importArchive('data/series/index.ts')
    const folders = SERIES.map(({ folder }) => folder)

    for (const key of Object.keys(EXTRA)) {
      expect(folders, key).toContain(key)
    }
  })

  it('reads every listed series, with no canary left unread', async () => {
    const canaries = await canariesOf(repositoryRoot)
    const files = canaries.map(({ file }) => file)

    expect(canaries.filter(({ phrase }) => phrase === null)).toStrictEqual([])
    expect(files).toContain('src/data/series/one-piece/records/egghead.ts')
    expect(files).toContain('src/data/series/one-piece/fruit-forms.ts')
    expect(files).toContain('src/data/series/one-piece/power/emperors.ts')
  })

  it('is unusable, not a leak, when the series list does not load', async () => {
    vi.resetModules()
    vi.doMock('./archive-loader.mjs', () => ({
      importArchive: () => Promise.reject(new Error('no list')),
    }))
    const quiet = vi.spyOn(console, 'error').mockReturnValue()
    const gate = await import('./archive-gate.mjs')

    await expect(gate.canariesOf(repositoryRoot)).resolves.toStrictEqual([
      { file: 'src/data/series/index.ts', phrase: null },
    ])
    expect(quiet).toHaveBeenCalledOnce()
    vi.doUnmock('./archive-loader.mjs')
  })

  it('refuses to vouch for a series with no records or drawings', () => {
    // A series in the list whose folder the gate cannot read would ship its
    // prose and its slugs unchecked; it is an unreadable canary instead.
    expect(proseCanaries(repositoryRoot, 'no-such-series')).toStrictEqual([
      { file: 'src/data/series/no-such-series/records', phrase: null },
    ])
    expect(slugCanaries(repositoryRoot, 'no-such-series')).toStrictEqual([
      { file: 'src/data/series/no-such-series/art', phrase: null },
    ])
  })

  it('passes over a saga that files no entry yet, and no other module without prose', () => {
    // Game of Thrones' seasons hold only their names until their records are
    // filed (#849); a saga with entries or dossiers the pattern cannot read still refuses.
    const root = mkdtempSync(path.join(tmpdir(), 'archive-gate-'))
    const dir = path.join(root, 'src/data/series/empty/records')
    mkdirSync(dir, { recursive: true })
    writeFileSync(
      path.join(dir, 'season-1.ts'),
      "export const season1 = {\n  name: { en: 'Season 1' },\n  dossiers: {},\n  entries: [],\n}\n",
    )
    writeFileSync(
      path.join(dir, 'season-2.ts'),
      "export const season2 = {\n  name: { en: 'Season 2' },\n  dossiers: {},\n  entries: [{ id: 'unread' }],\n}\n",
    )
    writeFileSync(
      path.join(dir, 'season-3.ts'),
      "export const season3 = {\n  name: { en: 'Season 3' },\n  dossiers: { unread: {} },\n  entries: [],\n}\n",
    )

    try {
      expect(proseCanaries(root, 'empty')).toStrictEqual([
        { file: 'src/data/series/empty/records/season-2.ts', phrase: null },
        { file: 'src/data/series/empty/records/season-3.ts', phrase: null },
      ])
    } finally {
      rmSync(root, { recursive: true })
    }
  })

  it('passes over the helpers of the chronicles, which hold no prose', () => {
    const root = mkdtempSync(path.join(tmpdir(), 'archive-gate-'))
    const dir = path.join(root, 'src/data/series/helpers/records')
    mkdirSync(dir, { recursive: true })
    writeFileSync(
      path.join(dir, 'media.ts'),
      'export function inBoth(at, title, body) {\n  return { episode: at[0], chapter: at[1], value: { title, body } }\n}\n',
    )

    try {
      expect(proseCanaries(root, 'helpers')).toStrictEqual([])
    } finally {
      rmSync(root, { recursive: true })
    }
  })

  it('passes over a chronicle module with no story yet, but not a full one', () => {
    const root = mkdtempSync(path.join(tmpdir(), 'archive-gate-'))
    const dir = path.join(root, 'src/data/series/untold/records')
    mkdirSync(dir, { recursive: true })
    writeFileSync(
      path.join(dir, 'season-7.chronicle.ts'),
      'export const season7Chronicles = {} satisfies Record<string, Timeline<Story>>\n',
    )
    writeFileSync(
      path.join(dir, 'season-8.chronicle.ts'),
      "export const season8Chronicles = {\n  jon: [{ title: { en: 'Short' } }],\n} satisfies Record<string, Timeline<Story>>\n",
    )

    try {
      expect(proseCanaries(root, 'untold')).toStrictEqual([
        {
          file: 'src/data/series/untold/records/season-8.chronicle.ts',
          phrase: null,
        },
      ])
    } finally {
      rmSync(root, { recursive: true })
    }
  })

  it('reads a canary from every module of One Piece it names', () => {
    const canaries = [
      ...proseCanaries(repositoryRoot, 'one-piece'),
      ...slugCanaries(repositoryRoot, 'one-piece'),
    ]

    expect(canaries.length).toBeGreaterThan(25)
    expect(canaries.filter(({ phrase }) => phrase === null)).toStrictEqual([])
  })

  it('names every saga the archive holds, and the log', () => {
    const recordsDir = path.join(
      repositoryRoot,
      'src/data/series/one-piece/records',
    )
    const sagas = readdirSync(recordsDir).filter((name) => {
      return (
        name.endsWith('.ts') && !name.endsWith('.test.ts') && name !== 'saga.ts'
      )
    })

    expect(sagas.length).toBeGreaterThan(10)
    for (const name of sagas) {
      const phrase = canaryFrom(
        readFileSync(path.join(recordsDir, name), 'utf8'),
      )

      expect(phrase, name).not.toBeNull()
    }
    const extras = EXTRA['one-piece'].prose
    for (const extra of extras) {
      const source = readFileSync(path.join(repositoryRoot, extra), 'utf8')

      expect(canaryFrom(source), extra).not.toBeNull()
    }
  })
})

describe('the descriptions the gate looks for', () => {
  it('reads a description from every body One Piece files', () => {
    const canaries = descriptionCanaries(repositoryRoot, 'one-piece')

    expect(canaries).toHaveLength(15)
    expect(canaries.filter(({ phrase }) => phrase === null)).toStrictEqual([])
  })

  it('refuses a body with no description', () => {
    const root = mkdtempSync(path.join(tmpdir(), 'archive-gate-'))
    const dir = path.join(root, 'src/data/series/bare/power')
    mkdirSync(dir, { recursive: true })
    writeFileSync(path.join(dir, 'crew.ts'), "export const C = 'rob-lucci'\n")

    try {
      expect(descriptionCanaries(root, 'bare')).toStrictEqual([
        { file: 'src/data/series/bare/power/crew.ts', phrase: null },
      ])
    } finally {
      rmSync(root, { recursive: true })
    }
  })
})

describe('the bodies of power the gate looks for', () => {
  it('reads the longest holder id of every body One Piece files', () => {
    const canaries = powerCanaries(repositoryRoot, 'one-piece')

    expect(canaries.filter(({ phrase }) => phrase === null)).toStrictEqual([])
    expect(canaries).toContainEqual({
      file: 'src/data/series/one-piece/power/emperors.ts',
      phrase: 'marshall-d-teach',
    })
    expect(canaries).toContainEqual({
      file: 'src/data/series/one-piece/power/cp9.ts',
      phrase: 'rob-lucci',
    })
    // Im and Kong are too short to trust: the longest seat title stands in.
    expect(canaries).toContainEqual({
      file: 'src/data/series/one-piece/power/world-government.ts',
      phrase: 'Commander-in-Chief',
    })
  })

  it('trusts a holder id from nine characters, else a seat title from twelve', () => {
    const root = mkdtempSync(path.join(tmpdir(), 'archive-gate-'))
    const dir = path.join(root, 'src/data/series/edge/power')
    mkdirSync(dir, { recursive: true })
    // One character short of each threshold: refused.
    writeFileSync(
      path.join(dir, 'a-short.ts'),
      "export const A = [{ title: { en: 'Elevenchars' }, value: 'rob-lucc' }]\n",
    )
    // A nine-character id wins over a title of any length.
    writeFileSync(
      path.join(dir, 'b-id.ts'),
      "export const B = [{ title: { en: 'Twelve chars' }, value: 'rob-lucci' }]\n",
    )
    // No id long enough: the twelve-character title stands in.
    writeFileSync(
      path.join(dir, 'c-title.ts'),
      "export const C = [{ title: { en: 'Twelve chars' }, value: 'rob-lucc' }]\n",
    )

    try {
      const canaries = powerCanaries(root, 'edge').toSorted((a, b) =>
        a.file.localeCompare(b.file),
      )

      expect(canaries).toStrictEqual([
        { file: 'src/data/series/edge/power/a-short.ts', phrase: null },
        { file: 'src/data/series/edge/power/b-id.ts', phrase: 'rob-lucci' },
        {
          file: 'src/data/series/edge/power/c-title.ts',
          phrase: 'Twelve chars',
        },
      ])
      // A client chunk holding only the title is caught by it.
      const titled = canaries.filter(({ file }) => file.endsWith('c-title.ts'))
      expect(
        judge([chunk('index.js', 'const t = "Twelve chars"')], titled).found,
      ).toStrictEqual([
        {
          chunk: 'index.js',
          file: 'src/data/series/edge/power/c-title.ts',
          phrase: 'Twelve chars',
        },
      ])
    } finally {
      rmSync(root, { recursive: true })
    }
  })

  it('looks for a body that seats no one by its description', () => {
    const root = mkdtempSync(path.join(tmpdir(), 'archive-gate-'))
    const dir = path.join(root, 'src/data/series/empty/power')
    mkdirSync(dir, { recursive: true })
    const text =
      'A fixture council of short seats, every one of them vacant from the start.'
    writeFileSync(
      path.join(dir, 'council.ts'),
      `export const C = { about: '${text}', seats: [{ title: { en: 'Don' }, value: null }] }\n`,
    )

    try {
      expect(powerCanaries(root, 'empty')).toStrictEqual([
        { file: 'src/data/series/empty/power/council.ts', phrase: text },
      ])
    } finally {
      rmSync(root, { recursive: true })
    }
  })

  it('refuses a body seating no id it can trust, and skips a series with none', () => {
    // A body whose holders are all short ids or words, and whose seat titles
    // are a word or two, has nothing the gate could tell from the client's
    // own code. It seats someone, so its description does not stand in.
    const root = mkdtempSync(path.join(tmpdir(), 'archive-gate-'))
    const dir = path.join(root, 'src/data/series/short/power')
    mkdirSync(dir, { recursive: true })
    writeFileSync(
      path.join(dir, 'crew.ts'),
      "export const CREW = { about: 'A fixture crew whose description runs well past sixty characters.', seats: [{ title: { en: 'Captain' }, value: 'kaido' }, { value: 'charlotteling' }] }\n",
    )

    try {
      expect(powerCanaries(root, 'short')).toStrictEqual([
        { file: 'src/data/series/short/power/crew.ts', phrase: null },
      ])
      expect(powerCanaries(root, 'no-such-series')).toStrictEqual([])

      // A `power` that is not a folder is a fault, not a series with none.
      mkdirSync(path.join(root, 'src/data/series/odd'))
      writeFileSync(path.join(root, 'src/data/series/odd/power'), '')
      expect(() => powerCanaries(root, 'odd')).toThrow(/ENOTDIR/u)
    } finally {
      rmSync(root, { recursive: true })
    }
  })
})

describe('the verdict the gate reaches', () => {
  const clean = [chunk('index.js', 'const a=1'), chunk('page.js', 'const b=2')]
  const canaries = [
    {
      file: 'src/data/series/one-piece/records/wano.ts',
      phrase: 'a long sentence',
    },
  ]

  it('passes a build with no archive prose and room to spare', () => {
    const verdict = judge(clean, canaries)

    expect(verdict.ok).toBe(true)
    expect(verdict.found).toStrictEqual([])
    expect(verdict.unreadable).toStrictEqual([])
    expect(verdict.total).toBe(18)
  })

  it('names the chunk a canary turns up in, and fails', () => {
    const leaky = [...clean, chunk('leak.js', 'x="a long sentence"')]
    const verdict = judge(leaky, canaries)

    expect(verdict.ok).toBe(false)
    expect(verdict.found).toStrictEqual([
      {
        chunk: 'leak.js',
        file: 'src/data/series/one-piece/records/wano.ts',
        phrase: 'a long sentence',
      },
    ])
  })

  it('refuses to vouch for anything when a canary could not be read', () => {
    const verdict = judge(clean, [
      { file: 'src/data/series/one-piece/places.ts', phrase: null },
    ])

    expect(verdict.unreadable).toStrictEqual([
      'src/data/series/one-piece/places.ts',
    ])
  })
})

describe('series copy canaries', () => {
  it('looks for every series’ own words, and never for a shared one', async () => {
    const { enDictionary } = await importArchive('i18n/dictionaries/en.ts')
    const { itDictionary } = await importArchive('i18n/dictionaries/it.ts')
    const canaries = copyCanaries(await serverCopies(), [
      enDictionary,
      itDictionary,
    ])
    const phrases = canaries.map(({ phrase }) => phrase)

    // One Piece's factions and seas, Hunter x Hunter's groups and its demo,
    // in both languages.
    expect(phrases).toContain('Nine Red Scabbards')
    expect(phrases).toStrictEqual(
      expect.arrayContaining(['Phantom Troupe', 'Formichimere']),
    )
    expect(phrases).toContain('Ninja-Pirate-Mink-Samurai Alliance')
    expect(phrases).toContain('New World')
    expect(phrases).toContain('Fascia di Bonaccia')
    expect(phrases).toContain('Dopo l’Esame Hunter')
    // A word the shared copy ships on every page is no canary.
    expect(phrases).not.toContain('Places')
    expect(phrases).not.toContain(enDictionary['nav.places'])
    expect(
      canaries.filter(({ file }) => file.endsWith('hunter-x-hunter')).length,
    ).toBeGreaterThan(0)

    const leaked = [
      chunk('index.js', 'const f = "Ninja-Pirate-Mink-Samurai Alliance"'),
    ]
    expect(judge(leaked, canaries).found.map(({ file }) => file)).toStrictEqual(
      ['src/i18n/dictionaries/one-piece/factions'],
    )
    expect(
      judge([chunk('index.js', 'const s = "Nuovo Mondo"')], canaries).found.map(
        ({ file }) => file,
      ),
    ).toStrictEqual(['src/i18n/dictionaries/one-piece/seas'])
    expect(judge([chunk('index.js', 'export {}')], canaries).ok).toBe(true)
  })

  it('looks for a single word as a string of its own', () => {
    const canaries = copyCanaries(
      { 'one-word': { en: { 'nav.abilities': 'Abilities' }, it: {} } },
      [{ 'nav.places': 'Places' }],
    )
    const found = (text) =>
      judge([chunk('index.js', text)], canaries).found.length

    // A route's name in the route tree is no copy.
    expect(found('const r = SeriesLocaleAbilitiesIdRoute')).toBe(0)
    expect(found('const l = "Abilities"')).toBe(1)
    expect(found('const l = `Abilities`')).toBe(1)
  })
})

describe('a series copy with nothing to look for', () => {
  it('is unreadable rather than clean', () => {
    const canaries = copyCanaries(
      { 'no-words': { en: { 'site.description': 'Places' }, it: {} } },
      [{ 'nav.places': 'Places' }],
    )

    expect(canaries).toStrictEqual([
      { file: 'src/i18n/dictionaries/no-words', phrase: null },
    ])
    expect(
      judge([chunk('index.js', 'export {}')], canaries).unreadable,
    ).toStrictEqual(['src/i18n/dictionaries/no-words'])
  })
})

// `officialCanaries` loads every series' archive; see the note above.
describe('source attribution boundaries', { timeout: 30_000 }, () => {
  it('checks the official source every series’ review cites', async () => {
    const { SERIES } = await importArchive('data/series/index.ts')

    await expect(officialCanaries(SERIES)).resolves.toStrictEqual([
      {
        file: 'src/data/series/one-piece/credits',
        phrase: 'https://one-piece.com/anime/o6217/index.html',
      },
    ])
  })

  it('checks all pinned revisions', () => {
    const sources = sourceCanaries(repositoryRoot)
    // A floor, not a count: sources.json only gains entries, so a new pin
    // raises it and needs no bump here, while a lost entry still fails.
    expect(sources.length).toBeGreaterThanOrEqual(2316)
    expect(sources.every(({ phrase }) => typeof phrase === 'string')).toBe(true)
    const leaked = sources.map(({ phrase }, index) =>
      chunk(`source-${String(index)}.js`, phrase),
    )
    expect(judge(leaked, sources).ok).toBe(false)
    expect(judge([chunk('index.js', 'export {}')], sources).ok).toBe(true)
  })

  it('fails closed without the source evidence', () => {
    const missing = sourceCanaries(
      path.join(repositoryRoot, '.gate', '721-missing-evidence'),
    )
    expect(
      judge([chunk('index.js', 'export {}')], missing).unreadable,
    ).toStrictEqual(['docs/content-provenance/sources.json'])
  })
})

/** Start's handler chunk for one module of server functions. */
const SPLIT = 'src/server/api.ts?tss-serverfn-split'

/**
 * One module of an emitted chunk, as Rolldown marks it.
 * @param {string} id The module id.
 * @param {string} body The module's code.
 * @returns {string} The marked module.
 */
function region(id, body) {
  return `//#region ${id}\n${body}\n//#endregion`
}

/**
 * A tiny emitted SSR graph, independent of source-code import syntax.
 * Every chunk but the virtual resolver has a source map naming its regions.
 * @returns {{manifest: Record<string, object>, chunks: Record<string, string>, sources: Record<string, string | string[]>, archives: {folder: string, canaries: {file: string, phrase: string}[]}[]}} A dynamically isolated archive.
 */
function serverBuild() {
  const key = 'src/data/series/test-series/archive.ts'
  const build = {
    manifest: {
      server: {
        file: 'server.js',
        isEntry: true,
        imports: ['registry', 'resolver'],
        dynamicImports: ['api'],
      },
      registry: { file: 'registry.js', dynamicImports: [key] },
      resolver: { file: 'resolver.js', dynamicImports: [SPLIT] },
      api: { file: 'api.js', isDynamicEntry: true, imports: ['registry'] },
      [SPLIT]: {
        file: 'split.js',
        isDynamicEntry: true,
        imports: ['projections', 'registry'],
      },
      projections: { file: 'projections.js' },
      [key]: { file: 'archive.js', isDynamicEntry: true, imports: ['shared'] },
      shared: { file: 'shared.js' },
    },
    chunks: {
      'server.js': region('src/server.ts', 'server'),
      'registry.js': region('src/data/series/index.ts', 'registry'),
      'resolver.js': region(
        String.raw`\0#tanstack-start-server-fn-resolver`,
        'resolver',
      ),
      'api.js': region('src/routes/index.tsx?tsr-split=component', 'api'),
      'split.js': region(SPLIT, 'handlers'),
      'projections.js': [
        region('src/server/archive/home.server.ts', 'home'),
        region('src/server/serve.server.ts', 'serve'),
      ].join('\n'),
      'archive.js': region(key, 'a sentence held only by the archive'),
      'shared.js': region('src/lib/shared.ts', 'shared engine'),
    },
    archives: [
      {
        folder: 'test-series',
        canaries: [
          {
            file: 'src/data/series/test-series/records/first.ts',
            phrase: 'a sentence held only by the archive',
          },
        ],
      },
    ],
  }
  const sources = Object.fromEntries(
    Object.entries(build.chunks)
      .filter(([file]) => file !== 'resolver.js')
      .map(([file, text]) => [
        file,
        text
          .matchAll(/^\/\/#region (?<id>.+)$/gmu)
          .map((match) => match.groups.id)
          .toArray(),
      ]),
  )
  return { ...build, sources }
}

describe('emitted server archive boundaries', () => {
  const key = 'src/data/series/test-series/archive.ts'

  it('allows a dynamically imported archive with only engine chunks shared', () => {
    const { manifest, archives, chunks, sources } = serverBuild()
    expect(judgeServer(manifest, archives, chunks, sources)).toStrictEqual({
      ok: true,
      problems: [],
      unreadable: [],
    })
  })

  it('rejects a static archive import even when a dynamic import remains', () => {
    const { manifest, archives, chunks, sources } = serverBuild()
    manifest.server.imports.push(key)
    expect(judgeServer(manifest, archives, chunks, sources).problems).toContain(
      `${key} has a static runtime import`,
    )
  })

  it('walks transitive static dependencies and safely handles cycles', () => {
    const { manifest, archives, chunks, sources } = serverBuild()
    manifest.registry.imports = ['bridge']
    manifest.bridge = { file: 'bridge.js', imports: ['registry', key] }
    chunks['bridge.js'] = 'bridge'
    expect(judgeServer(manifest, archives, chunks, sources).problems).toContain(
      `${key} has a static runtime import`,
    )
  })

  it('also treats a dynamically loaded API as a runtime entry point', () => {
    const { manifest, archives, chunks, sources } = serverBuild()
    manifest.api.imports.push(key)
    expect(judgeServer(manifest, archives, chunks, sources).problems).toContain(
      `${key} has a static runtime import`,
    )
  })

  it('rejects eager shared archive data even when the adapter remains dynamic', () => {
    const { manifest, archives, chunks, sources } = serverBuild()
    manifest.api.imports.push('shared')
    chunks['shared.js'] = 'a sentence held only by the archive'
    const verdict = judgeServer(manifest, archives, chunks, sources)
    expect(verdict.ok).toBe(false)
    expect(verdict.problems).toContain(
      'src/data/series/test-series/records/first.ts is statically loaded in shared.js',
    )
    expect(verdict.problems).not.toContain(`${key} has a static runtime import`)
  })

  it('refuses to vouch for a missing manifest', () => {
    const { archives, chunks } = serverBuild()
    expect(judgeServer(null, archives, chunks)).toStrictEqual({
      ok: false,
      problems: [],
      unreadable: [SERVER_MANIFEST],
    })
  })

  it('refuses to vouch for a missing registered archive entry', () => {
    const { manifest, archives, chunks, sources } = serverBuild()
    Reflect.deleteProperty(manifest, key)
    expect(
      judgeServer(manifest, archives, chunks, sources).unreadable,
    ).toContain(key)
  })

  it('rejects a dynamic-entry flag without an actual dynamic graph edge', () => {
    const { manifest, archives, chunks, sources } = serverBuild()
    manifest.registry.dynamicImports = []
    expect(judgeServer(manifest, archives, chunks, sources).problems).toContain(
      `${key} is not a dynamically imported archive entry`,
    )
  })

  it('keeps provider-only modules and the handler chunk out of every other root', () => {
    const { manifest, archives, chunks, sources } = serverBuild()
    manifest.api.imports.push('projections')
    expect(
      judgeServer(manifest, archives, chunks, sources).problems,
    ).toStrictEqual([
      'api statically loads projections.js, which holds src/server/archive/home.server.ts, src/server/serve.server.ts',
    ])
  })

  it.each([
    'src/server/copy.server.ts',
    'src/server/sources.server.ts',
    'src/server/archive/payloads.server.ts',
  ])('rejects %s in a shared chunk of a route', (id) => {
    const { manifest, archives, chunks, sources } = serverBuild()
    chunks['shared.js'] = region(id, 'provider')
    manifest.api.imports.push('shared')
    expect(
      judgeServer(manifest, archives, chunks, sources).problems,
    ).toStrictEqual([`api statically loads shared.js, which holds ${id}`])
  })

  it('rejects a static import of the handler chunk itself', () => {
    const { manifest, archives, chunks, sources } = serverBuild()
    manifest.server.imports.push(SPLIT)
    expect(judgeServer(manifest, archives, chunks, sources).problems).toContain(
      `server statically loads split.js, which holds ${SPLIT}`,
    )
  })

  it('names the first three modules a chunk holds and counts the rest', () => {
    const { manifest, archives, chunks, sources } = serverBuild()
    chunks['shared.js'] = ['a', 'b', 'c', 'd', 'e']
      .map((name) => region(`src/server/archive/${name}.server.ts`, name))
      .join('\n')
    manifest.api.imports.push('shared')
    expect(
      judgeServer(manifest, archives, chunks, sources).problems,
    ).toStrictEqual([
      'api statically loads shared.js, which holds src/server/archive/a.server.ts, src/server/archive/b.server.ts, src/server/archive/c.server.ts and 2 more',
    ])
  })

  it.each([
    [undefined, 'no source map'],
    ['an unreadable source map', 'an unreadable source map'],
    ['an inline source map', 'an inline source map'],
  ])(
    'refuses to vouch for a reached chunk with %s in place of a map',
    (mapped, reason) => {
      const { manifest, archives, chunks, sources } = serverBuild()
      // A region-only reading would miss a module folded into another's region.
      sources['registry.js'] = mapped
      const verdict = judgeServer(manifest, archives, chunks, sources)
      expect(verdict.problems).toStrictEqual([])
      expect(verdict.unreadable).toStrictEqual([
        `registry.js (${reason}; the server build must emit source maps (environments.ssr.build.sourcemap in vite.config.ts))`,
      ])
    },
  )

  it.each([
    [
      '//#region, before Rolldown 1.4',
      region(String.raw`\0virtual:registry`, 'registry'),
    ],
    [
      '//, since Rolldown 1.4',
      [String.raw`// \0virtual:registry`, 'registry'].join('\n'),
    ],
    [
      '//, beside a prose comment',
      [
        String.raw`// \0virtual:registry`,
        '// a note, not a module',
        'registry',
      ].join('\n'),
    ],
  ])(
    'lets a chunk of virtual modules alone go without a map, marked %s',
    (_marker, chunk) => {
      const { manifest, archives, chunks, sources } = serverBuild()
      chunks['registry.js'] = chunk
      Reflect.deleteProperty(sources, 'registry.js')
      expect(judgeServer(manifest, archives, chunks, sources).ok).toBe(true)
    },
  )

  it.each([
    [
      'mixed virtual and real regions with no map',
      [String.raw`\0virtual:registry`, 'src/data/series/index.ts'],
      undefined,
      'no source map',
    ],
    ['no regions and no map', [], undefined, 'no source map'],
    [
      'virtual regions alone with a corrupt map',
      [String.raw`\0virtual:registry`],
      'an unreadable source map',
      'an unreadable source map',
    ],
    [
      'virtual regions alone with an inline map',
      [String.raw`\0virtual:registry`],
      'an inline source map',
      'an inline source map',
    ],
  ])('excuses no chunk with %s', (_case, ids, mapped, reason) => {
    const { manifest, archives, chunks, sources } = serverBuild()
    chunks['registry.js'] =
      ids.map((id) => region(id, 'registry')).join('\n') || 'registry'
    sources['registry.js'] = mapped
    expect(
      judgeServer(manifest, archives, chunks, sources).unreadable,
    ).toStrictEqual([
      `registry.js (${reason}; the server build must emit source maps (environments.ssr.build.sourcemap in vite.config.ts))`,
    ])
  })

  it('reads the modules a chunk holds from its source map as well', () => {
    const { manifest, archives, chunks, sources } = serverBuild()
    manifest.api.imports.push('shared')
    // Rolldown can fold a module into another's region and name it only in the map.
    chunks['shared.js'] = region(
      'src/lib/prose/markers.ts',
      'markers + chronicle',
    )
    sources['shared.js'] = [
      'src/lib/prose/markers.ts',
      'src/server/archive/chronicle.server.ts',
    ]
    expect(
      judgeServer(manifest, archives, chunks, sources).problems,
    ).toStrictEqual([
      'api statically loads shared.js, which holds src/server/archive/chronicle.server.ts',
    ])
  })

  it('takes a source map alone as evidence for a chunk with no region lines', () => {
    const { manifest, archives, chunks, sources } = serverBuild()
    chunks['registry.js'] = 'registry, minified'
    expect(judgeServer(manifest, archives, chunks, sources)).toStrictEqual({
      ok: true,
      problems: [],
      unreadable: [],
    })
  })

  it('refuses to vouch for a build with no handler chunk to keep apart', () => {
    const { manifest, archives, chunks, sources } = serverBuild()
    Reflect.deleteProperty(manifest, SPLIT)
    manifest.resolver.dynamicImports = []
    expect(
      judgeServer(manifest, archives, chunks, sources).unreadable,
    ).toStrictEqual(['a ?tss-serverfn-split chunk'])
  })

  it('reads a chunk source map, named or beside it, relative to the repository', () => {
    const root = mkdtempSync(path.join(tmpdir(), 'archive-gate-'))
    const assets = path.join(root, SERVER_BUILD, 'assets')
    const up = path.relative(assets, root)
    mkdirSync(path.join(assets, 'maps'), { recursive: true })
    writeFileSync(
      path.join(assets, 'maps/named.js.map'),
      JSON.stringify({ sourceRoot: '../', sources: [`${up}/src/a.ts`] }),
    )
    writeFileSync(path.join(assets, 'corrupt.js.map'), '{"version": 3,')
    writeFileSync(
      path.join(assets, 'beside.js.map'),
      JSON.stringify({ sources: [`${up}/src/b.ts?tss-serverfn-split`] }),
    )

    try {
      expect(
        mappedSources(
          root,
          'assets/named.js',
          'code\n//# sourceMappingURL=maps/named.js.map',
        ),
      ).toStrictEqual(['src/a.ts'])
      expect(mappedSources(root, 'assets/beside.js', 'code')).toStrictEqual([
        'src/b.ts?tss-serverfn-split',
      ])
      expect(mappedSources(root, 'assets/none.js', 'code')).toBe(
        'no source map',
      )
      expect(mappedSources(root, 'assets/corrupt.js', 'code')).toBe(
        'an unreadable source map',
      )
      expect(
        mappedSources(
          root,
          'assets/inline.js',
          'code\n//# sourceMappingURL=data:application/json,{}',
        ),
      ).toBe('an inline source map')
    } finally {
      rmSync(root, { recursive: true, force: true })
    }
  })

  it('refuses incomplete static graph and emitted script evidence', () => {
    const { manifest, archives, chunks, sources } = serverBuild()
    manifest.registry.imports = ['missing']
    delete chunks['server.js']
    delete chunks['archive.js']
    const { unreadable } = judgeServer(manifest, archives, chunks, sources)
    expect(unreadable).toContain('missing')
    expect(unreadable).toContain('server.js')
    expect(unreadable).toContain('archive.js')
  })
})

describe('the place word canaries', () => {
  const own = {
    folder: 'other-series',
    placeWords: {
      dictionary: false,
      regions: {
        'dark-continent': { en: 'Dark Continent', it: 'Continente Oscuro' },
      },
      forms: { tower: { en: 'Tower', it: 'Torre' } },
    },
  }
  const dictionary = {
    folder: 'one-piece',
    placeWords: { dictionary: true, regions: { 'east-blue': true }, forms: {} },
  }

  it('looks for the distinct words and labels of a series that labels its own', () => {
    expect(
      placeWordCanaries([dictionary, own]).map(({ phrase }) => phrase),
    ).toStrictEqual(['dark-continent', 'Dark Continent', 'Continente Oscuro'])
  })

  it('drops a word or label the shipped dictionaries hold', () => {
    expect(
      placeWordCanaries([own], ['sea.dark-continent', 'Continente Oscuro']).map(
        ({ phrase }) => phrase,
      ),
    ).toStrictEqual(['Dark Continent'])
  })

  it('leaves the gate unusable for a series none of whose words is left', () => {
    const canaries = placeWordCanaries(
      [own],
      ['dark-continent', 'Dark Continent', 'Continente Oscuro'],
    )

    expect(canaries).toStrictEqual([
      { file: 'src/data/series/other-series/placeWords.ts', phrase: null },
    ])
    expect(judge([], canaries).unreadable).toStrictEqual([
      'src/data/series/other-series/placeWords.ts',
    ])
  })

  it('fails a client chunk that ships them', () => {
    const chunk = {
      bytes: 40,
      name: 'places.js',
      text: 'const w={"dark-continent":{en:"Dark Continent"}}',
    }

    expect(judge([chunk], placeWordCanaries([own])).found).toHaveLength(2)
  })

  it('ignores bare client identifiers and longer strings while catching quoted place tokens', () => {
    const canaries = placeWordCanaries([
      {
        ...own,
        placeWords: {
          ...own.placeWords,
          forms: { mountain: { en: 'Mountain', it: 'Montagna' } },
        },
      },
    ])
    expect(
      judge(
        [
          chunk(
            'map.js',
            'const styles={mountain:{}};styles.mountain;const label="Mountain range"',
          ),
        ],
        canaries,
      ).ok,
    ).toBe(true)
    for (const quote of ["'", '"', '`']) {
      for (const word of ['mountain', 'Mountain', 'Montagna']) {
        expect(
          judge(
            [chunk('leak.js', `const label=${quote}${word}${quote}`)],
            canaries,
          ).found,
        ).toHaveLength(1)
      }
    }
  })

  it('reads the shipped dictionaries, keeping only the words they do not hold', async () => {
    const canaries = await placeWordCanariesOf()

    expect(
      canaries
        .filter(({ file }) => file.includes('hunter-x-hunter'))
        .map(({ phrase }) => phrase),
    ).toStrictEqual([
      'mainland',
      'Mainland',
      'Terraferma',
      'continent',
      'Continent',
      'Continente',
      'Forest preserve',
      'Riserva forestale',
      'mountain',
      'Mountain',
      'Montagna',
      'Wetlands',
      'Port town',
      'Città portuale',
      'Aeroporto',
      'building',
      'Building',
      'Edificio',
      'Transport ship',
      'Nave da trasporto',
    ])
  })

  it('reads every listed series', async () => {
    const { SERIES } = await importArchive('data/series/index.ts')

    const canaries = placeWordCanaries(SERIES)

    expect(canaries.length).toBeGreaterThan(0)
    // A null phrase is a table the gate cannot read.
    expect(canaries.filter(({ phrase }) => phrase === null)).toEqual([])
  })
})
