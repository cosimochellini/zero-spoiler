// @vitest-environment node
import { execFileSync, spawn } from 'node:child_process'
import { once } from 'node:events'
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  realpathSync,
  rmSync,
  utimesSync,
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

/**
 * Whether a process runs.
 * @param {number} pid The PID.
 * @returns {boolean} Whether it runs.
 */
function runs(pid) {
  try {
    process.kill(pid, 0)
    return true
  } catch {
    return false
  }
}

/**
 * Reads a PID a test step wrote.
 * @param {string} file Its file.
 * @returns {number} The PID, or 0 before it is written.
 */
function pidIn(file) {
  return existsSync(file) ? Number(readFileSync(file, 'utf8')) : 0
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
  let base = ''
  let folder = ''
  let lock = ''
  let inner = ''
  let linger = ''
  const started = []
  beforeAll(() => {
    base = mkdtempSync(path.join(tmpdir(), 'check-lock-test-'))
    folder = path.join(base, 'repo')
    execFileSync('git', ['init', '--quiet', folder], { env })
    lock = path.join(realpathSync(folder), '.git', 'check.lock')
    inner = path.join(folder, 'inner.pid')
    linger = path.join(folder, 'linger.pid')
    // A step under a shell, as in `check:unlocked`: a sleep the shell starts
    // in the background, which a signal to npm alone would orphan, and one
    // that ignores SIGTERM and outlives npm by two seconds.
    const step =
      'sh -c \'sleep 60 & echo $! > inner.pid; (trap "" TERM; sleep 2) & echo $! > linger.pid; wait\''
    const nested = `node ${JSON.stringify(script)} quick`
    const scripts = { step, quick: 'node -e ""', nested }
    for (const dir of [folder, path.join(base, 'plain')]) {
      mkdirSync(dir, { recursive: true })
      writeFileSync(path.join(dir, 'package.json'), JSON.stringify({ scripts }))
    }
  })
  afterAll(() => {
    for (const run of started) {
      run.kill('SIGKILL')
    }
    for (const file of [inner, linger]) {
      const pid = pidIn(file)
      if (pid > 0 && runs(pid)) {
        process.kill(pid, 'SIGKILL')
      }
    }
    rmSync(base, { recursive: true, force: true })
  })

  /**
   * Starts a locked run of an npm script.
   * @param {string} name The script.
   * @param {string} [cwd] Where, the test repository by default.
   * @returns {{ child: import('node:child_process').ChildProcess, out: () => string }} The run and what it printed.
   */
  const start = (name, cwd = folder) => {
    const child = spawn(process.execPath, [script, name], {
      cwd,
      env: { ...env, GIT_CEILING_DIRECTORIES: base },
      stdio: ['ignore', 'pipe', 'ignore'],
    })
    started.push(child)
    let out = ''
    child.stdout.on('data', (chunk) => {
      out += String(chunk)
    })
    return { child, out: () => out }
  }

  /**
   * Starts the step and waits until both its sleeps run.
   * @returns {Promise<{ run: ReturnType<typeof start>, shell: number, lingering: number }>} The run and the sleeps' PIDs.
   */
  const startStep = async () => {
    rmSync(inner, { force: true })
    rmSync(linger, { force: true })
    const run = start('step')
    await until(() => pidIn(inner) > 0 && pidIn(linger) > 0)
    return { run, shell: pidIn(inner), lingering: pidIn(linger) }
  }

  it('makes a second check wait, and on SIGTERM stops the whole check before letting it go', async () => {
    const { run: first, shell, lingering } = await startStep()
    const second = start('quick')
    await until(() => second.out().includes('check lock: waiting for PID'))
    expect(second.child.exitCode).toBeNull()
    first.child.kill('SIGTERM')
    const [, signal] = await once(first.child, 'exit')
    expect(signal).toBe('SIGTERM')
    expect(runs(shell)).toBe(false)
    expect(runs(lingering)).toBe(false)
    const [status] = await once(second.child, 'exit')
    expect(status).toBe(0)
    // Released by the first run, not taken over from it.
    expect(second.out()).not.toContain('taking over')
    expect(existsSync(lock)).toBe(false)
  }, 30_000)

  it('keeps the lock while the check runs after its wrapper was killed with SIGKILL', async () => {
    const { run: first, shell } = await startStep()
    first.child.kill('SIGKILL')
    await once(first.child, 'exit')
    const second = start('quick')
    await until(() => second.out().includes('check lock: waiting for PID'))
    await setTimeout(500)
    expect(second.child.exitCode).toBeNull()
    expect(runs(shell)).toBe(true)
    const [, group] = readFileSync(lock, 'utf8').split(' ').map(Number)
    process.kill(-group, 'SIGKILL')
    const [status] = await once(second.child, 'exit')
    expect(status).toBe(0)
    expect(second.out()).toContain('taking over')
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
    expect(run.out()).toContain('taking over')
    expect(existsSync(lock)).toBe(false)
  }, 30_000)

  it('runs without the lock outside a Git checkout', async () => {
    const run = start('quick', path.join(base, 'plain'))
    const [status] = await once(run.child, 'exit')
    expect(status).toBe(0)
    expect(run.out()).toContain('check lock: not taken')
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
    const first = await acquireLock(lock, 20)
    expect(readFileSync(lock, 'utf8')).toBe(String(process.pid))
    const second = acquireLock(lock, 20)
    expect(await Promise.race([second, setTimeout(100, 'waiting')])).toBe(
      'waiting',
    )
    first.release()
    const taken = await second
    expect(readFileSync(lock, 'utf8')).toBe(String(process.pid))
    taken.release()
    expect(existsSync(lock)).toBe(false)
  })

  it('takes over a lock left with no PID once it is older than the grace', async () => {
    const lock = path.join(folder, 'empty.lock')
    writeFileSync(lock, '')
    const old = Date.now() / 1000 - 60
    utimesSync(lock, old, old)
    const release = await acquireLock(lock, 20)
    expect(readFileSync(lock, 'utf8')).toBe(String(process.pid))
    release.release()
  })

  it('takes over from a dead holder', async () => {
    const lock = path.join(folder, 'stale.lock')
    const dead = spawn(process.execPath, ['-e', ''])
    await once(dead, 'exit')
    writeFileSync(lock, String(dead.pid))
    const taken = await acquireLock(lock, 20)
    expect(readFileSync(lock, 'utf8')).toBe(String(process.pid))
    taken.release()
  })
})
