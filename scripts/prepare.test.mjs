// @vitest-environment node
import { spawnSync } from 'node:child_process'
import {
  copyFileSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import process from 'node:process'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'

import manifest from '../package.json' with { type: 'json' }

// A Git hook (the pre-push test run) exports GIT_DIR and friends, and Git would
// then answer for this repository. CI sets LEFTHOOK=0, which turns lefthook off.
// A global core.hooksPath or init.templateDir would move the hooks elsewhere.
const env = {
  ...Object.fromEntries(
    Object.entries(process.env).filter(
      ([name]) => !name.startsWith('GIT_') && !name.startsWith('LEFTHOOK'),
    ),
  ),
  GIT_CONFIG_GLOBAL: '/dev/null',
  GIT_CONFIG_NOSYSTEM: '1',
}
const base = mkdtempSync(path.join(tmpdir(), 'prepare-'))
const bin = path.join(base, 'bin')
const checkout = path.join(base, 'checkout')
const linked = path.join(base, 'linked')
const plain = path.join(base, 'plain')

function git(...arguments_) {
  const child = spawnSync('git', ['-C', checkout, ...arguments_], {
    encoding: 'utf8',
    env,
  })
  expect(child.status, child.stderr).toBe(0)
}

/**
 * Runs the `prepare` script with a stand-in for lefthook.
 * @param {string} cwd The folder `npm ci` would run in.
 * @param {Record<string, string>} extra Variables on top of the environment.
 * @returns {{ status: number | null, output: string }} How the script ended.
 */
function prepare(cwd, extra = {}) {
  const child = spawnSync('/bin/sh', ['-c', manifest.scripts.prepare], {
    cwd,
    encoding: 'utf8',
    env: { ...env, PATH: `${bin}${path.delimiter}${env.PATH}`, ...extra },
  })
  return { status: child.status, output: child.stdout + child.stderr }
}

const installed = { status: 0, output: 'lefthook install\n' }
const skipped = { status: 0, output: '' }

beforeAll(() => {
  for (const folder of [bin, checkout, plain]) {
    mkdirSync(folder)
  }
  writeFileSync(
    path.join(bin, 'lefthook'),
    '#!/bin/sh\necho "lefthook $*"\nexit "${FAKE_EXIT:-0}"\n',
    { mode: 0o755 },
  )
  git('init', '--quiet')
  git('config', 'user.name', 't')
  git('config', 'user.email', 't@example.com')
  git('config', 'commit.gpgsign', 'false')
  git('commit', '--quiet', '--allow-empty', '--no-verify', '--message=first')
  git('worktree', 'add', '--quiet', '--detach', linked)
})

afterAll(() => {
  rmSync(base, { recursive: true })
})

describe('the prepare script', () => {
  it('installs the hooks from the main checkout', () => {
    expect(prepare(checkout)).toStrictEqual(installed)
  })

  it('fails the install when lefthook fails', () => {
    expect(prepare(checkout, { FAKE_EXIT: '3' }).status).toBe(3)
  })

  it('leaves the shared hooks alone in a linked worktree', () => {
    expect(prepare(linked)).toStrictEqual(skipped)
  })

  it('is not misled by the GIT_DIR of a hook', () => {
    const GIT_DIR = path.join(checkout, '.git')

    expect(prepare(linked, { GIT_DIR })).toStrictEqual(skipped)
  })

  it('does not fail an install outside a repository or without git', () => {
    expect(prepare(plain)).toStrictEqual(skipped)
    expect(prepare(checkout, { PATH: bin })).toStrictEqual(skipped)
  })
})

describe('a hook run in a linked worktree', () => {
  it('does not install the shared hooks from there', () => {
    const root = path.resolve(import.meta.dirname, '..')
    copyFileSync(
      path.join(root, 'lefthook.yml'),
      path.join(linked, 'lefthook.yml'),
    )
    const hooks = path.join(checkout, '.git', 'hooks')
    const before = readdirSync(hooks)

    const run = spawnSync(
      path.join(root, 'node_modules', '.bin', 'lefthook'),
      ['run', 'pre-commit'],
      { cwd: linked, encoding: 'utf8', env },
    )

    expect(run.status, run.stderr).toBe(0)
    expect(readdirSync(hooks)).toStrictEqual(before)
  })
})
