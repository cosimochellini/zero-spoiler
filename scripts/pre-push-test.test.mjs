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
  outcome,
  plan,
  readDiff,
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

describe('readDiff', () => {
  it('lists the files and prints nothing when fetch and diff work', () => {
    expect(
      readDiff({ status: 0 }, { status: 0, stdout: 'docs/a.md\nsrc/b.ts\n' }),
    ).toEqual({ files: ['docs/a.md', 'src/b.ts'], notes: [] })
  })

  it('says when the fetch failed and the diff is empty', () => {
    expect(readDiff({ status: 1 }, { status: 0, stdout: '' })).toEqual({
      files: [],
      notes: [
        'pre-push test: fetch failed, using the local origin/main\n',
        'pre-push test: empty diff against origin/main\n',
      ],
    })
  })

  it('says when Git could not diff, and lists no file', () => {
    expect(readDiff({ status: 0 }, { status: 128, stdout: '' })).toEqual({
      files: [],
      notes: ['pre-push test: could not diff against origin/main\n'],
    })
  })
})

describe('plan', () => {
  const tail = ['--reporter=minimal', '--reporter=/r.mjs']

  it('hands Vitest the short list and prints it', () => {
    expect(
      plan(
        { mode: 'content', tests: ['src/a.test.ts', ...GUARDS] },
        {},
        '/r.mjs',
      ),
    ).toEqual({
      args: ['run', 'src/a.test.ts', ...GUARDS, ...tail],
      lines: [
        `pre-push test: content-only diff, running the changed tests and the guards:\n${[
          'src/a.test.ts',
          ...GUARDS,
        ]
          .map((test) => `  ${test}\n`)
          .join('')}`,
      ],
    })
  })

  it('hands Vitest --changed for code, and names the worker cap', () => {
    expect(
      plan({ mode: 'changed' }, { VITEST_MAX_WORKERS: '2' }, '/r.mjs'),
    ).toEqual({
      args: ['run', '--changed', 'origin/main', ...tail],
      lines: [
        'pre-push test: 2 Vitest workers, the machine is loaded\n',
        'pre-push test: not content-only, running the tests the diff reaches (--changed origin/main)\n',
      ],
    })
  })
})

describe('outcome', () => {
  it("keeps Vitest's exit code and prints nothing", () => {
    expect(outcome({ status: 3 })).toEqual({ code: 3, stderr: '' })
  })

  it('fails with a hint when Vitest could not start', () => {
    expect(outcome({ status: null, error: new Error('spawn ENOENT') })).toEqual(
      {
        code: 1,
        stderr:
          'pre-push test: could not start Vitest (spawn ENOENT); run npm ci\n',
      },
    )
  })
})

describe('the pre-push job', () => {
  const script = path.join(import.meta.dirname, 'pre-push-test.mjs')
  // A Git hook (this very push) exports GIT_DIR, and the script's Git calls
  // would then reach the checkout and the network instead of the folder below.
  // No global or system config, so a user's settings cannot change the run.
  const env = {
    ...Object.fromEntries(
      Object.entries(process.env).filter(([name]) => !name.startsWith('GIT_')),
    ),
    GIT_CONFIG_GLOBAL: '/dev/null',
    GIT_CONFIG_NOSYSTEM: '1',
  }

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

  it('fetches a stale origin/main, and counts a rename out of code as code', () => {
    const base = mkdtempSync(path.join(tmpdir(), 'pre-push-test-'))
    const folder = path.join(base, 'work')
    const origin = path.join(base, 'origin.git')
    mkdirSync(folder)
    /**
     * Runs Git in the folder.
     * @param {string[]} args Its arguments.
     * @returns {string} What it printed.
     */
    const git = (args) => {
      const result = spawnSync('git', args, {
        cwd: folder,
        encoding: 'utf8',
        env: { ...env, GIT_CEILING_DIRECTORIES: base },
      })
      expect(result.status).toBe(0)
      return result.stdout.trim()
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
      spawnSync('git', ['init', '--quiet', '--bare', origin], { env })
      git(['init', '--quiet', '--initial-branch=main'])
      git(['config', 'user.email', 'test@example.com'])
      git(['config', 'user.name', 'Test'])
      git(['remote', 'add', 'origin', origin])
      write('.gitignore', 'node_modules\nargs.txt\n')
      write('src/lib/a.ts', 'export {}\n')
      write(
        'node_modules/.bin/vitest',
        '#!/bin/sh\nprintf \'%s\\n\' "$@" > args.txt\n',
      )
      chmodSync(path.join(folder, 'node_modules/.bin/vitest'), 0o755)
      git(['add', '.'])
      git(['commit', '--quiet', '-m', 'base'])
      const stale = git(['rev-parse', 'HEAD'])

      // The branch adds content; main moves on with code, and the branch
      // merges it, while the local origin/main stays at the base.
      git(['switch', '--quiet', '-c', 'branch'])
      write('docs/a.md', 'text\n')
      write('src/server/b.test.ts', 'export {}\n')
      git(['add', '.'])
      git(['commit', '--quiet', '-m', 'content'])
      git(['switch', '--quiet', 'main'])
      write('src/lib/a.ts', 'export const a = 1\n')
      git(['commit', '--quiet', '-am', 'code on main'])
      git(['push', '--quiet', 'origin', 'main'])
      git(['update-ref', 'refs/remotes/origin/main', stale])
      git(['switch', '--quiet', 'branch'])
      git(['merge', '--quiet', '--no-edit', 'main'])

      const content = run(folder)
      expect(content.status).toBe(0)
      expect(content.stdout).not.toContain('fetch failed')
      expect(content.stdout).toContain('content-only diff')
      expect(handed()).toEqual(['run', 'src/server/b.test.ts', ...GUARDS])

      git(['mv', 'src/lib/a.ts', 'docs/a-moved.ts'])
      git(['commit', '--quiet', '-m', 'move code into docs'])
      const moved = run(folder)
      expect(moved.status).toBe(0)
      expect(moved.stdout).toContain('not content-only')
      expect(handed()).toEqual(['run', '--changed', 'origin/main'])
    } finally {
      rmSync(base, { recursive: true, force: true })
    }
  })
})
