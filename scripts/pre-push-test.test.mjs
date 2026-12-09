// @vitest-environment node
import { spawnSync } from 'node:child_process'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import process from 'node:process'
import { describe, expect, it } from 'vitest'

import { failureLines } from './pre-push-test.mjs'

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
