// @vitest-environment node
import { spawnSync } from 'node:child_process'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import process from 'node:process'
import { describe, expect, it } from 'vitest'

import {
  failureLines,
  GUARDS,
  isContent,
  selectTests,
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
      tests: ['src/server/archive/chronicle.test.ts', ...GUARDS],
    })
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
  it('says how to fix a Vitest that cannot start', () => {
    const folder = mkdtempSync(path.join(tmpdir(), 'pre-push-test-'))
    try {
      const run = spawnSync(
        process.execPath,
        [path.join(import.meta.dirname, 'pre-push-test.mjs')],
        { cwd: folder, encoding: 'utf8' },
      )
      expect(run.status).toBe(1)
      expect(run.stderr).toContain('pre-push test: could not start Vitest')
      expect(run.stderr).toContain('run npm ci')
    } finally {
      rmSync(folder, { recursive: true, force: true })
    }
  })
})
