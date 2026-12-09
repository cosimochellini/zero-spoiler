// @vitest-environment node
import { describe, expect, it } from 'vitest'

import { failureLines } from './pre-push-test.mjs'

/**
 * A test file as Vitest reports it, with only what the lines read.
 * @param {string} name The file.
 * @param {string[]} failed The full names of its failed tests.
 * @param {string[]} [errors] Its own errors.
 * @returns {import('vitest/node').TestModule} The file.
 */
const file = (name, failed, errors = []) =>
  /** @type {import('vitest/node').TestModule} */ (
    /** @type {unknown} */ ({
      relativeModuleId: name,
      state: () =>
        failed.length > 0 || errors.length > 0 ? 'failed' : 'passed',
      children: { allTests: () => failed.map((fullName) => ({ fullName })) },
      errors: () => errors.map((message) => ({ message })),
    })
  )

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
})
