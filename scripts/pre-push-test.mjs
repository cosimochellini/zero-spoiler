/**
 * The pre-push test job (#1902, #2487). It fetches `origin/main`, then reads
 * the branch's own diff, `origin/main...HEAD`:
 * - when every changed file is content or a test (`isContent`), it runs the
 *   changed test files and the spoiler guards (`GUARDS`), with the dictionary
 *   check (`TRANSLATE`) when a dictionary changed. The records modules
 *   are imported by almost every server test, so `--changed` would run nearly
 *   the whole suite for a chronicle note;
 * - any other diff runs `vitest run --changed origin/main`, the tests the
 *   changes reach through imports.
 *
 * It prints the mode and, for content, the selected files. It runs with the
 * Vitest workers `check:auto` would pick for this load, two from the core count
 * up, so a loaded machine does not time tests out. Imported by Vitest as a
 * reporter, the module lists the failed tests last, where a truncated log still
 * shows them. CI runs the full suite on a ready PR, and that is the gate.
 */
import { spawnSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import os from 'node:os'
import process from 'node:process'

import { pickCheck } from './check-auto.mjs'
import { isMain } from './is-main.mjs'

/**
 * The failures of a run, one line each.
 * @param {ReadonlyArray<import('vitest/node').TestModule>} modules The run's test files.
 * @param {ReadonlyArray<unknown>} unhandled The errors no test owns.
 * @returns {string[]} A file and the full name of each failed test; a file
 *   that failed before its tests ran, with the first line of its first
 *   error; the number of unhandled errors.
 */
export function failureLines(modules, unhandled) {
  const lines = modules
    .filter((module) => module.state() === 'failed')
    .flatMap((module) => {
      const tests = [...module.children.allTests('failed')]
      return tests.length > 0 ?
          tests.map((test) => `${module.relativeModuleId} > ${test.fullName}`)
        : `${module.relativeModuleId}: ${firstError(module)}`
    })
  const extra =
    unhandled.length > 0 ?
      [`${String(unhandled.length)} unhandled error(s), above`]
    : []
  return [...lines, ...extra]
}

/**
 * The first line of the first error a test file or one of its suites holds,
 * such as a parse failure or a `beforeAll` that threw.
 * @param {import('vitest/node').TestModule} module The test file.
 * @returns {string} The line.
 */
function firstError(module) {
  const errors = [module, ...module.children.allSuites()].flatMap((task) =>
    task.errors(),
  )
  return errors[0]?.message?.split('\n', 1)[0] ?? 'no error recorded'
}

/** A Vitest reporter that prints the failed tests after everything else. */
// eslint-disable-next-line import-x/no-default-export -- Vitest loads a custom reporter from the module's default export.
export default class FailuresLast {
  /**
   * @param {ReadonlyArray<import('vitest/node').TestModule>} modules The run's test files.
   * @param {ReadonlyArray<unknown>} unhandled The errors no test owns.
   */
  onTestRunEnd(modules, unhandled) {
    const lines = failureLines(modules, unhandled)
    if (lines.length === 0) {
      return
    }
    const list = lines.map((line) => `  ${line}\n`).join('')
    process.stdout.write(`\nFailed:\n${list}`)
  }
}

/**
 * The tests a content-only push always runs: the spoiler guards. A Vitest
 * filter matches by substring, so the last one runs
 * `scripts/chronicle-verification.test.mjs`.
 */
export const GUARDS = [
  'src/data/leaks.test.ts',
  'src/data/archive.test.ts',
  'scripts/chronicle-verification',
]

/**
 * The tone-of-voice and placeholder check of the dictionaries, added when one
 * of them changes.
 */
export const TRANSLATE = 'src/i18n/translate.test.ts'

/** A test file, by its name. */
const TEST_FILE = /\.test\.[cm]?[jt]sx?$/u

/**
 * The paths a content pull request touches: records and chronicle notes, the
 * chronicle source tables, docs (provenance included), the dictionaries, and
 * the share images with their manifest that `og:images` writes.
 */
const CONTENT = [
  /^src\/data\/series\/[^/]+\/records\//u,
  /^scripts\/chronicle-sources[^/]*\.mjs$/u,
  /^docs\//u,
  /^src\/i18n\/dictionaries\//u,
  /^public\/og\//u,
  /^scripts\/og-images\.manifest\.json$/u,
]

/**
 * Whether a changed file leaves the push on the content list: content, or a
 * test file, which the list runs itself.
 * @param {string} file A path from the repository root.
 * @returns {boolean} Whether it is content or a test.
 */
export function isContent(file) {
  return TEST_FILE.test(file) || CONTENT.some((pattern) => pattern.test(file))
}

/**
 * What the push runs for the branch's diff.
 * @param {ReadonlyArray<string>} files The changed files, from the root.
 * @param {(file: string) => boolean} [exists] Whether a file is still there,
 *   so a deleted test is not asked for.
 * @returns {{ mode: 'content', tests: string[] } | { mode: 'changed' }} The
 *   changed test files and the guards for a content-only diff; `changed`,
 *   Vitest's own selection, for any other diff and for an empty one.
 */
export function selectTests(files, exists = existsSync) {
  if (files.length === 0 || files.some((file) => !isContent(file))) {
    return { mode: 'changed' }
  }
  const copy =
    files.some((file) => file.startsWith('src/i18n/dictionaries/')) ?
      [TRANSLATE]
    : []
  const changed = files.filter(
    (file) =>
      TEST_FILE.test(file)
      && exists(file)
      && !GUARDS.includes(file)
      && !copy.includes(file),
  )
  return { mode: 'content', tests: [...changed, ...copy, ...GUARDS] }
}

/**
 * The branch's own changed files, against a freshly fetched `origin/main`.
 * Offline, the fetch fails and the local ref stands. Renames count as a
 * deletion and an addition, so a code file moved into a content folder keeps
 * its old path in the list.
 * @returns {string[] | undefined} The files, or nothing when Git cannot diff,
 *   which leaves the push on `--changed`.
 */
function branchFiles() {
  const fetch = spawnSync('git', ['fetch', '--quiet', 'origin', 'main'], {
    stdio: 'ignore',
    timeout: 30_000,
  })
  if (fetch.status !== 0) {
    process.stdout.write(
      'pre-push test: fetch failed, using the local origin/main\n',
    )
  }
  const diff = spawnSync(
    'git',
    ['diff', '--name-only', '--no-renames', 'origin/main...HEAD'],
    { encoding: 'utf8' },
  )
  if (diff.status !== 0) {
    process.stdout.write('pre-push test: could not diff against origin/main\n')
    return undefined
  }
  const files = diff.stdout.split('\n').filter(Boolean)
  if (files.length === 0) {
    process.stdout.write('pre-push test: empty diff against origin/main\n')
  }
  return files
}

function main() {
  const { env } = pickCheck(os.loadavg()[0], os.availableParallelism())
  if (env.VITEST_MAX_WORKERS) {
    process.stdout.write(
      `pre-push test: ${env.VITEST_MAX_WORKERS} Vitest workers, the machine is loaded\n`,
    )
  }
  const selection = selectTests(branchFiles() ?? [])
  if (selection.mode === 'content') {
    const list = selection.tests.map((test) => `  ${test}\n`).join('')
    process.stdout.write(
      `pre-push test: content-only diff, running the changed tests and the guards:\n${list}`,
    )
  } else {
    process.stdout.write(
      'pre-push test: not content-only, running the tests the diff reaches (--changed origin/main)\n',
    )
  }
  const pick =
    selection.mode === 'content' ?
      selection.tests
    : ['--changed', 'origin/main']
  const result = spawnSync(
    './node_modules/.bin/vitest',
    [
      'run',
      ...pick,
      '--reporter=minimal',
      `--reporter=${import.meta.filename}`,
    ],
    { stdio: 'inherit', env: { ...process.env, ...env } },
  )
  if (result.error) {
    process.stderr.write(
      `pre-push test: could not start Vitest (${result.error.message}); run npm ci\n`,
    )
  }
  process.exit(result.status ?? 1)
}

if (isMain(import.meta)) {
  main()
}
