// @vitest-environment node
import { spawnSync } from 'node:child_process'
import {
  chmodSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import process from 'node:process'
import { describe, expect, it } from 'vitest'

import {
  failureLines,
  GUARDS,
  isContent,
  selectTests,
  TRANSLATE,
} from './pre-push-test.mjs'

/**
 * Errors as Vitest reports them.
 * @param {string[]} list Their messages.
 * @returns {() => { message: string }[]} What `errors()` returns.
 */
const messages = (list) => () => list.map((message) => ({ message }))

/**
 * A test file as Vitest reports it, with only what the lines read.
 * @param {string} name The file.
 * @param {string[]} failed The full names of its failed tests.
 * @param {string[]} [errors] Its own errors.
 * @param {string[]} [suiteErrors] The errors of a suite inside it.
 * @returns {import('vitest/node').TestModule} The file.
 */
const file = (name, failed, errors = [], suiteErrors = []) => {
  const broken = failed.length + errors.length + suiteErrors.length > 0
  return /** @type {import('vitest/node').TestModule} */ (
    /** @type {unknown} */ ({
      relativeModuleId: name,
      state: () => (broken ? 'failed' : 'passed'),
      children: {
        allTests: () => failed.map((fullName) => ({ fullName })),
        allSuites: () => [{ errors: messages(suiteErrors) }],
      },
      errors: messages(errors),
    })
  )
}

describe('failureLines', () => {
  it('names each failed test with its file, and skips passing files', () => {
    expect(
      failureLines(
        [
          file('src/a.test.ts', ['a group > fails', 'times out']),
          file('src/b.test.ts', []),
        ],
        [],
      ),
    ).toEqual(['src/a.test.ts > a group > fails', 'src/a.test.ts > times out'])
  })

  it('names a file that failed before its tests, and counts unhandled errors', () => {
    expect(
      failureLines(
        [file('scripts/c.test.mjs', [], ['Timeout starting forks runner'])],
        [new Error('worker died')],
      ),
    ).toEqual([
      'scripts/c.test.mjs: Timeout starting forks runner',
      '1 unhandled error(s), above',
    ])
  })

  it('names a suite whose hook threw, and keeps the first line of an error', () => {
    expect(
      failureLines(
        [
          file('src/d.test.ts', [], [], ['beforeAll threw\n  at setup']),
          file('src/e.test.ts', [], ['Parse failure\n1 | const']),
          file('src/f.test.ts', [], [], []),
        ],
        [],
      ),
    ).toEqual([
      'src/d.test.ts: beforeAll threw',
      'src/e.test.ts: Parse failure',
    ])
  })
})

/**
 * Every file is still there.
 * @returns {boolean} Yes.
 */
const all = () => true

describe('selectTests', () => {
  it('runs the changed tests and the guards for a content-only diff', () => {
    expect(
      selectTests(
        [
          'src/data/series/game-of-thrones/records/season-6.chronicle.ts',
          'scripts/chronicle-sources-got-6.mjs',
          'docs/content-provenance/game-of-thrones.json',
          'docs/chronicle-verification.md',
          'src/i18n/dictionaries/game-of-thrones/en.ts',
          'public/og/game-of-thrones/en/winterfell.png',
          'scripts/og-images.manifest.json',
          'src/server/archive/chronicle.test.ts',
          'src/data/archive.test.ts',
        ],
        all,
      ),
    ).toEqual({
      mode: 'content',
      tests: ['src/server/archive/chronicle.test.ts', TRANSLATE, ...GUARDS],
    })
  })

  it('adds the dictionary check only when a dictionary changed', () => {
    expect(
      selectTests(['src/i18n/dictionaries/one-piece/it.ts', TRANSLATE], all),
    ).toEqual({ mode: 'content', tests: [TRANSLATE, ...GUARDS] })
    expect(
      selectTests(['src/data/series/one-piece/records/wano.ts'], all),
    ).toEqual({ mode: 'content', tests: GUARDS })
  })

  it('keeps --changed when one file is code', () => {
    expect(
      selectTests(
        [
          'src/data/series/one-piece/records/wano.chronicle.ts',
          'src/lib/view/arcs.ts',
        ],
        all,
      ),
    ).toEqual({ mode: 'changed' })
  })

  it('keeps --changed for an empty diff', () => {
    expect(selectTests([], all)).toEqual({ mode: 'changed' })
  })

  it('does not ask for a deleted test', () => {
    expect(
      selectTests(
        ['src/server/archive/gone.test.ts'],
        (file) => file !== 'src/server/archive/gone.test.ts',
      ),
    ).toEqual({ mode: 'content', tests: GUARDS })
  })

  it('counts only the content folders as content', () => {
    expect(isContent('src/data/series/one-piece/art/wano.ts')).toBe(false)
    expect(isContent('src/data/series/one-piece/places.ts')).toBe(false)
    expect(isContent('scripts/chronicle-verification.mjs')).toBe(false)
    expect(isContent('src/i18n/translate.ts')).toBe(false)
    expect(isContent('lefthook.yml')).toBe(false)
    expect(isContent('scripts/pre-push-test.test.mjs')).toBe(true)
  })
})

describe('the pre-push job', () => {
  const script = path.join(import.meta.dirname, 'pre-push-test.mjs')
  // A Git hook (this very push) exports GIT_DIR, and the script's Git calls
  // would then reach the checkout and the network instead of the folder below.
  const env = Object.fromEntries(
    Object.entries(process.env).filter(([name]) => !name.startsWith('GIT_')),
  )

  /**
   * Runs the job in a folder.
   * @param {string} folder Its working directory.
   * @returns {{ status: number | null, stdout: string, stderr: string }} The run.
   */
  const run = (folder) =>
    spawnSync(process.execPath, [script], {
      cwd: folder,
      encoding: 'utf8',
      env: { ...env, GIT_CEILING_DIRECTORIES: path.dirname(folder) },
    })

  it('says how to fix a Vitest that cannot start', () => {
    const folder = mkdtempSync(path.join(tmpdir(), 'pre-push-test-'))
    try {
      const result = run(folder)
      expect(result.status).toBe(1)
      expect(result.stdout).toContain('could not diff against origin/main')
      expect(result.stderr).toContain('pre-push test: could not start Vitest')
      expect(result.stderr).toContain('run npm ci')
    } finally {
      rmSync(folder, { recursive: true, force: true })
    }
  })

  it('hands Vitest the short list for content and --changed for code', () => {
    const folder = mkdtempSync(path.join(tmpdir(), 'pre-push-test-'))
    /**
     * Runs Git in the folder.
     * @param {string[]} args Its arguments.
     */
    const git = (args) => {
      const result = spawnSync('git', args, { cwd: folder, env })
      expect(result.status).toBe(0)
    }
    /**
     * Writes a file in the folder.
     * @param {string} file Its path.
     * @param {string} text Its text.
     */
    const write = (file, text) => {
      mkdirSync(path.dirname(path.join(folder, file)), { recursive: true })
      writeFileSync(path.join(folder, file), text)
    }
    /**
     * The arguments the stub Vitest got.
     * @returns {string[]} One per line, the reporters left out.
     */
    const handed = () =>
      readFileSync(path.join(folder, 'args.txt'), 'utf8')
        .split('\n')
        .filter((line) => line !== '' && !line.startsWith('--reporter'))
    try {
      git(['init', '--quiet', '--initial-branch=main'])
      git(['config', 'user.email', 'test@example.com'])
      git(['config', 'user.name', 'Test'])
      write('.gitignore', 'node_modules\nargs.txt\n')
      write('src/lib/a.ts', 'export {}\n')
      git(['add', '.'])
      git(['commit', '--quiet', '-m', 'base'])
      git(['update-ref', 'refs/remotes/origin/main', 'HEAD'])
      write(
        'node_modules/.bin/vitest',
        '#!/bin/sh\nprintf \'%s\\n\' "$@" > args.txt\n',
      )
      chmodSync(path.join(folder, 'node_modules/.bin/vitest'), 0o755)

      write('docs/a.md', 'text\n')
      write('src/server/b.test.ts', 'export {}\n')
      git(['add', '.'])
      git(['commit', '--quiet', '-m', 'content'])
      const content = run(folder)
      expect(content.status).toBe(0)
      expect(content.stdout).toContain(
        'fetch failed, using the local origin/main',
      )
      expect(content.stdout).toContain('content-only diff')
      expect(handed()).toEqual(['run', 'src/server/b.test.ts', ...GUARDS])

      write('src/lib/a.ts', 'export const a = 1\n')
      git(['commit', '--quiet', '-am', 'code'])
      const code = run(folder)
      expect(code.status).toBe(0)
      expect(code.stdout).toContain('not content-only')
      expect(handed()).toEqual(['run', '--changed', 'origin/main'])
    } finally {
      rmSync(folder, { recursive: true, force: true })
    }
  })
})
