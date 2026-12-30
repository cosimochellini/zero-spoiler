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
    // A step under a shell, as in `check:unlocked`: a Node process in the
    // foreground, which a signal to npm alone would orphan, and a sleep that
    // ignores SIGTERM (and, in the background, SIGINT) for two seconds.
    const step = [
      '(trap "" TERM; sleep 2) &',
      'echo $! > linger.pid',
      `node -e 'require("fs").writeFileSync("inner.pid", String(process.pid)); setInterval(() => {}, 1000)'`,
      'true',
    ].join('\n')
    const auto = `node ${JSON.stringify(script)}`
    const quick = 'node -e ""'
    const scripts = {
      'step': 'sh step.sh',
      quick,
      'check': quick,
      'check:content': quick,
      'nested': `${auto} quick`,
      'nested-step': `${auto} step`,
    }
    for (const dir of [folder, path.join(base, 'plain')]) {
      mkdirSync(dir, { recursive: true })
      writeFileSync(path.join(dir, 'package.json'), JSON.stringify({ scripts }))
      writeFileSync(path.join(dir, 'step.sh'), step)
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
   * Starts a locked run of an npm script, or with no script the load-picked
   * one.
   * @param {string[]} args The script, if any.
   * @param {string} [cwd] Where, the test repository by default.
   * @returns {{ child: import('node:child_process').ChildProcess, out: () => string }} The run and what it printed.
   */
  const start = (args, cwd = folder) => {
    const child = spawn(process.execPath, [script, ...args], {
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
   * Starts the step and waits until its Node process and its sleep run.
   * @param {string} [name] The script that runs the step.
   * @returns {Promise<{ run: ReturnType<typeof start>, shell: number, lingering: number }>} The run and the two PIDs.
   */
  const startStep = async (name = 'step') => {
    rmSync(inner, { force: true })
    rmSync(linger, { force: true })
    const run = start([name])
    await until(() => pidIn(inner) > 0 && pidIn(linger) > 0)
    return { run, shell: pidIn(inner), lingering: pidIn(linger) }
  }

  /**
   * The process groups the lock records.
   * @returns {number[]} Their ids.
   */
  const groupsInLock = () =>
    readFileSync(lock, 'utf8').split(' ').slice(1).map(Number)

  it.each(['SIGTERM', 'SIGINT', 'SIGHUP'])(
    'makes a second check wait, and on %s stops the whole check before letting it go',
    async (name) => {
      const { run: first, shell, lingering } = await startStep()
      const second = start(['quick'])
      await until(() => second.out().includes('check lock: waiting for'))
      expect(second.out()).toContain(`${lock}, held by PID`)
      expect(second.out()).toContain('remove it if no check is running')
      expect(second.child.exitCode).toBeNull()
      first.child.kill(/** @type {NodeJS.Signals} */ (name))
      const [, signal] = await once(first.child, 'exit')
      expect(signal).toBe(name)
      expect(runs(shell)).toBe(false)
      expect(runs(lingering)).toBe(false)
      const [status] = await once(second.child, 'exit')
      expect(status).toBe(0)
      // Released by the first run, not taken over from it.
      expect(second.out()).not.toContain('taking over')
      expect(existsSync(lock)).toBe(false)
    },
    30_000,
  )

  // fallow-ignore-next-line low-signal-test -- real processes: only time passing shows that the second check goes on waiting.
  it('keeps the lock while the check runs after its wrapper was killed with SIGKILL', async () => {
    const { run: first, shell } = await startStep()
    first.child.kill('SIGKILL')
    await once(first.child, 'exit')
    const second = start(['quick'])
    await until(() => second.out().includes('check lock: waiting for'))
    await setTimeout(500)
    expect(second.child.exitCode).toBeNull()
    expect(runs(shell)).toBe(true)
    for (const group of groupsInLock()) {
      process.kill(-group, 'SIGKILL')
    }
    const [status] = await once(second.child, 'exit')
    expect(status).toBe(0)
    expect(second.out()).toContain('taking over')
  }, 30_000)

  // fallow-ignore-next-line low-signal-test -- real processes: only time passing shows that the second check goes on waiting.
  it('keeps the lock while a nested check runs after its wrapper was killed with SIGKILL', async () => {
    const { run: outer, shell } = await startStep('nested-step')
    const groups = groupsInLock()
    expect(groups).toHaveLength(2)
    // The nested check's npm leads its group; its parent is the nested wrapper.
    const nested = Number(
      execFileSync('ps', ['-o', 'ppid=', '-p', String(groups[1])], {
        encoding: 'utf8',
      }),
    )
    process.kill(nested, 'SIGKILL')
    await once(outer.child, 'exit')
    const second = start(['quick'])
    await until(() => second.out().includes('check lock: waiting for'))
    await setTimeout(500)
    expect(second.child.exitCode).toBeNull()
    expect(runs(shell)).toBe(true)
    process.kill(-groups[1], 'SIGKILL')
    const [status] = await once(second.child, 'exit')
    expect(status).toBe(0)
    expect(second.out()).toContain('taking over')
  }, 30_000)

  it('picks the check by load only once it holds the lock', async () => {
    const { run: first } = await startStep()
    const auto = start([])
    await until(() => auto.out().includes('check lock: waiting for'))
    expect(auto.out()).not.toContain('check:auto ran')
    first.child.kill('SIGTERM')
    const [status] = await once(auto.child, 'exit')
    expect(status).toBe(0)
    expect(auto.out().indexOf('check:auto ran')).toBeGreaterThan(
      auto.out().indexOf('check lock: waiting for'),
    )
  }, 30_000)

  it('releases the lock when the check ends, and a nested check does not wait', async () => {
    const run = start(['nested'])
    const [status] = await once(run.child, 'exit')
    expect(status).toBe(0)
    expect(run.out()).not.toContain('check lock:')
    expect(existsSync(lock)).toBe(false)
  }, 30_000)

  it('takes over a lock whose process is dead', async () => {
    const dead = spawn(process.execPath, ['-e', ''])
    await once(dead, 'exit')
    writeFileSync(lock, String(dead.pid))
    const run = start(['quick'])
    const [status] = await once(run.child, 'exit')
    expect(status).toBe(0)
    expect(run.out()).toContain('taking over')
    expect(existsSync(lock)).toBe(false)
  }, 30_000)

  it('runs without the lock outside a Git checkout', async () => {
    const run = start(['quick'], path.join(base, 'plain'))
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

  it('gives a live wrapper whose check has ended time to release the lock', async () => {
    const lock = path.join(folder, 'ending.lock')
    const dead = spawn(process.execPath, ['-e', ''])
    await once(dead, 'exit')
    writeFileSync(lock, `${String(process.pid)} ${String(dead.pid)}`)
    const waiting = acquireLock(lock, 20)
    expect(await Promise.race([waiting, setTimeout(500, 'waiting')])).toBe(
      'waiting',
    )
    rmSync(lock)
    const taken = await waiting
    expect(readFileSync(lock, 'utf8')).toBe(String(process.pid))
    taken.release()
  })

  it('takes over from a live wrapper whose check has ended once the grace is over', async () => {
    const lock = path.join(folder, 'reused.lock')
    const dead = spawn(process.execPath, ['-e', ''])
    await once(dead, 'exit')
    writeFileSync(lock, `${String(process.pid)} ${String(dead.pid)}`)
    const taken = await acquireLock(lock, 20)
    expect(readFileSync(lock, 'utf8')).toBe(String(process.pid))
    taken.release()
  }, 10_000)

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
