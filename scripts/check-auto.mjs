/**
 * Runs a heavy local check one at a time, and picks it by machine load so an
 * agent among several parallel sessions does not choose by judgement (#1414).
 *
 * `node scripts/check-auto.mjs` (`npm run check:auto`) picks: below the core
 * count it runs the full `npm run check`; at or above it,
 * `npm run check:content` with two Vitest workers. It prints the choice before
 * and after the run, the second line ready for a PR body.
 *
 * `node scripts/check-auto.mjs <script>` runs that npm script with no pick:
 * `npm run check` is this with `check:unlocked`.
 *
 * Either way the run holds a lock in the Git directory every worktree of the
 * clone shares, so a second check waits for the first (#1902). A check started
 * under one that holds it, `check:auto` running `npm run check`, does not wait
 * on its parent. The script exits as the check did.
 */
import { execFileSync, spawn } from 'node:child_process'
import { once } from 'node:events'
import { linkSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import process from 'node:process'
import { setTimeout } from 'node:timers/promises'

import { isMain } from './is-main.mjs'

/**
 * The check a machine with this load runs.
 * @param {number} load The one-minute load average.
 * @param {number} cores The cores Node may use.
 * @returns {{ script: string, env: Record<string, string>, line: string }}
 *   The npm script, the extra environment it runs with and the line that
 *   names both, with the load and cores behind the choice.
 */
export function pickCheck(load, cores) {
  const loaded = load >= cores
  const script = loaded ? 'check:content' : 'check'
  const env = loaded ? { VITEST_MAX_WORKERS: '2' } : {}
  const prefix = loaded ? 'VITEST_MAX_WORKERS=2 ' : ''
  const sign = loaded ? '>=' : '<'
  const line = `check:auto ran \`${prefix}npm run ${script}\`: one-minute load ${load.toFixed(2)} ${sign} ${String(cores)} cores`
  return { script, env, line }
}

/**
 * The lock file, in the Git directory that every worktree of this clone
 * shares.
 * @returns {string} Its absolute path.
 */
function lockFile() {
  const common = execFileSync(
    'git',
    ['rev-parse', '--path-format=absolute', '--git-common-dir'],
    { encoding: 'utf8' },
  )
  // fallow-ignore-next-line security-sink -- Git's own answer for this checkout and a literal file name.
  return path.join(common.trim(), 'check.lock')
}

/**
 * The process that holds the lock.
 * @param {string} file The lock file.
 * @returns {number} Its PID, or 0 when the file is gone.
 */
function holderOf(file) {
  try {
    return Number(readFileSync(file, 'utf8'))
  } catch {
    return 0
  }
}

/**
 * Whether a process is still running. A PID that is no number counts as dead.
 * @param {number} pid The PID.
 * @returns {boolean} Whether it runs.
 */
function isAlive(pid) {
  try {
    process.kill(pid, 0)
    return true
  } catch (error) {
    // EPERM: it runs, under another user.
    return /** @type {NodeJS.ErrnoException} */ (error).code === 'EPERM'
  }
}

/**
 * Tries once to take the lock. The PID goes into a file of its own first and
 * is then linked to the lock's name, which fails when the lock exists: no one
 * ever reads a lock without its PID.
 * @param {string} file The lock file.
 * @returns {boolean} Whether this process now holds it.
 */
function tryLock(file) {
  const own = `${file}.${String(process.pid)}`
  writeFileSync(own, String(process.pid))
  try {
    linkSync(own, file)
    return true
  } catch (error) {
    if (/** @type {NodeJS.ErrnoException} */ (error).code !== 'EEXIST') {
      throw error
    }
    return false
  } finally {
    rmSync(own, { force: true })
  }
}

/**
 * Takes the lock, waiting while a running process holds it, and takes over a
 * lock whose process is dead.
 * @param {string} file The lock file.
 * @param {number} [pollMs] How often to look again while waiting.
 * @returns {Promise<() => void>} Releases the lock. A process that dies
 *   without calling it leaves a lock the next check takes over.
 */
export async function acquireLock(file, pollMs = 2000) {
  let waiting = false
  while (!tryLock(file)) {
    const holder = holderOf(file)
    if (holder === 0) {
      continue
    }
    if (!isAlive(holder)) {
      // ponytail: two waiters that find the same dead holder can both take
      // over. It needs a holder killed with SIGKILL and two waiters polling
      // in the same instant; a rename-based takeover would close it.
      process.stdout.write(
        `check lock: taking over from dead PID ${String(holder)}\n`,
      )
      rmSync(file, { force: true })
      continue
    }
    if (!waiting) {
      process.stdout.write(
        `check lock: waiting for PID ${String(holder)}, which holds ${file}\n`,
      )
      waiting = true
    }
    await setTimeout(pollMs)
  }
  return () => {
    if (holderOf(file) === process.pid) {
      rmSync(file, { force: true })
    }
  }
}

/**
 * Runs an npm script holding the lock, unless the check that started this one
 * holds it.
 * @param {string} script The npm script.
 * @param {Record<string, string>} env The extra environment it runs with.
 * @returns {Promise<{ status: number, signal: NodeJS.Signals | null }>}
 *   How it ended.
 */
async function runLocked(script, env) {
  const release =
    process.env.CHECK_LOCK_HELD === undefined ?
      await acquireLock(lockFile())
    : undefined
  const child = spawn('npm', ['run', script], {
    stdio: 'inherit',
    env: { ...process.env, ...env, CHECK_LOCK_HELD: String(process.pid) },
  })
  // Ctrl-C reaches the check too; a SIGTERM sent to this wrapper alone is
  // passed on, so the lock is held until the check has stopped.
  const forward = (/** @type {NodeJS.Signals} */ signal) => child.kill(signal)
  process.on('SIGINT', forward).on('SIGTERM', forward)
  const [code, signal] = await once(child, 'exit')
  process.off('SIGINT', forward).off('SIGTERM', forward)
  release?.()
  // A check killed by a signal has no status.
  const status = typeof code === 'number' ? code : 1
  return { status, signal }
}

/**
 * Ends this process as the check ended.
 * @param {{ status: number, signal: NodeJS.Signals | null }} result How it ended.
 */
function exitAs({ status, signal }) {
  if (signal) {
    process.kill(process.pid, signal)
  }
  process.exit(status)
}

async function main() {
  // ponytail: POSIX only. Windows reports a load of 0, and spawning `npm`
  // without a shell fails there. A wrapper killed with SIGKILL leaves the
  // check running and its lock to the next check.
  const named = process.argv[2]
  if (named) {
    exitAs(await runLocked(named, {}))
  }
  const { script, env, line } = pickCheck(
    os.loadavg()[0],
    os.availableParallelism(),
  )
  process.stdout.write(`${line}\n`)
  const result = await runLocked(script, env)
  const outcome = result.signal ?? `exit ${String(result.status)}`
  process.stdout.write(`${line}, ${outcome}\n`)
  exitAs(result)
}

if (isMain(import.meta)) {
  await main()
}
