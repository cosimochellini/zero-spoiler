/**
 * The pre-push test job (#1902): `vitest run --changed origin/main` with the
 * Vitest workers `check:auto` would pick for this load, two from the core
 * count up, so a loaded machine does not time tests out. Imported by Vitest as
 * a reporter, the module lists the failed tests last, where a truncated log
 * still shows them.
 */
import { spawnSync } from 'node:child_process'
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

function main() {
  const { env } = pickCheck(os.loadavg()[0], os.availableParallelism())
  if (env.VITEST_MAX_WORKERS) {
    process.stdout.write(
      `pre-push test: ${env.VITEST_MAX_WORKERS} Vitest workers, the machine is loaded\n`,
    )
  }
  const result = spawnSync(
    './node_modules/.bin/vitest',
    [
      'run',
      '--changed',
      'origin/main',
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
