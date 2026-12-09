// @vitest-environment node
import { execFileSync, spawn } from 'node:child_process'
import { once } from 'node:events'
import {
  existsSync,
  mkdtempSync,
  readFileSync,
  realpathSync,
  rmSync,
  writeFileSync,
} from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import process from 'node:process'
import { setTimeout } from 'node:timers/promises'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'

import { acquireLock, pickCheck } from './check-auto.mjs'

describe('pickCheck', () => {
  it('runs the full check below the core count', () => {
    expect(pickCheck(11.99, 12)).toEqual({
      script: 'check',
      env: {},
      line: 'check:auto ran `npm run check`: one-minute load 11.99 < 12 cores',
    })
  })

  it('runs the content check on two workers from the core count up', () => {
    expect(pickCheck(12, 12)).toEqual({
      script: 'check:content',
      env: { VITEST_MAX_WORKERS: '2' },
      line: 'check:auto ran `VITEST_MAX_WORKERS=2 npm run check:content`: one-minute load 12.00 >= 12 cores',
    })
  })
})

/**
 * Waits until a condition holds.
 * @param {() => boolean} condition The condition.
 */
async function until(condition) {
  while (!condition()) {
    await setTimeout(50)
  }
}

describe('the check lock', () => {
  const script = path.join(import.meta.dirname, 'check-auto.mjs')
  // A Git hook (the pre-push test run) exports GIT_DIR, and `git rev-parse`
  // would then find the checkout's lock instead of the repository below.
  const env = Object.fromEntries(
    Object.entries(process.env).filter(
      ([name]) => !name.startsWith('GIT_') && name !== 'CHECK_LOCK_HELD',
    ),
  )
  let folder = ''
  let lock = ''
  const runs = []
  beforeAll(() => {
    folder = mkdtempSync(path.join(tmpdir(), 'check-lock-test-'))
    execFileSync('git', ['init', '--quiet', folder], { env })
    lock = path.join(realpathSync(folder), '.git', 'check.lock')
    const hold = 'node -e "setInterval(() => {}, 1000)"'
    const nested = `node ${JSON.stringify(script)} quick`
    writeFileSync(
      path.join(folder, 'package.json'),
      JSON.stringify({ scripts: { hold, quick: 'node -e ""', nested } }),
    )
  })
  afterAll(() => {
    for (const run of runs) {
      run.kill('SIGKILL')
    }
    rmSync(folder, { recursive: true, force: true })
  })

  /**
   * Starts a locked run of an npm script in the test repository.
   * @param {string} name The script.
   * @returns {{ child: import('node:child_process').ChildProcess, out: () => string }} The run and what it printed.
   */
  const start = (name) => {
    const child = spawn(process.execPath, [script, name], {
      cwd: folder,
      env,
      stdio: ['ignore', 'pipe', 'ignore'],
    })
    runs.push(child)
    let out = ''
    child.stdout.on('data', (chunk) => {
      out += String(chunk)
    })
    return { child, out: () => out }
  }

  it('makes a second check wait, and lets it go when the first is stopped', async () => {
    const first = start('hold')
    await until(() => existsSync(lock))
    const second = start('quick')
    await until(() => second.out().includes('check lock: waiting for PID'))
    expect(second.child.exitCode).toBeNull()
    first.child.kill('SIGTERM')
    const [, signal] = await once(first.child, 'exit')
    expect(signal).toBe('SIGTERM')
    const [status] = await once(second.child, 'exit')
    expect(status).toBe(0)
    // Released by the first run, not taken over from it.
    expect(second.out()).not.toContain('taking over')
    expect(existsSync(lock)).toBe(false)
  }, 30_000)

  it('releases the lock when the check ends, and a nested check does not wait', async () => {
    const run = start('nested')
    const [status] = await once(run.child, 'exit')
    expect(status).toBe(0)
    expect(run.out()).not.toContain('check lock:')
    expect(existsSync(lock)).toBe(false)
  }, 30_000)

  it('takes over a lock whose process is dead', async () => {
    const dead = spawn(process.execPath, ['-e', ''])
    await once(dead, 'exit')
    writeFileSync(lock, String(dead.pid))
    const run = start('quick')
    const [status] = await once(run.child, 'exit')
    expect(status).toBe(0)
    expect(run.out()).toContain(`taking over from dead PID ${String(dead.pid)}`)
    expect(existsSync(lock)).toBe(false)
  }, 30_000)
})

describe('acquireLock', () => {
  let folder = ''
  beforeAll(() => {
    folder = mkdtempSync(path.join(tmpdir(), 'acquire-lock-test-'))
  })
  afterAll(() => {
    rmSync(folder, { recursive: true, force: true })
  })

  it('waits for a running holder and takes the lock once it is released', async () => {
    const lock = path.join(folder, 'held.lock')
    const release = await acquireLock(lock, 20)
    expect(readFileSync(lock, 'utf8')).toBe(String(process.pid))
    const second = acquireLock(lock, 20)
    expect(await Promise.race([second, setTimeout(100, 'waiting')])).toBe(
      'waiting',
    )
    release()
    const releaseSecond = await second
    expect(readFileSync(lock, 'utf8')).toBe(String(process.pid))
    releaseSecond()
    expect(existsSync(lock)).toBe(false)
  })

  it('takes over from a dead holder', async () => {
    const lock = path.join(folder, 'stale.lock')
    const dead = spawn(process.execPath, ['-e', ''])
    await once(dead, 'exit')
    writeFileSync(lock, String(dead.pid))
    const release = await acquireLock(lock, 20)
    expect(readFileSync(lock, 'utf8')).toBe(String(process.pid))
    release()
  })
})
