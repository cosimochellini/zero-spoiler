/**
 * Runs a heavy local check one at a time, and picks it by machine load so an
 * agent among several parallel sessions does not choose by judgement (#1414).
 *
 * `node scripts/check-auto.mjs` (`npm run check:auto`) picks once it holds the
 * lock: below the core count it runs the full `npm run check`; at or above it,
 * `npm run check:content` with two Vitest workers. It prints the choice before
 * and after the run, the second line ready for a PR body.
 *
 * `node scripts/check-auto.mjs <script>` runs that npm script with no pick:
 * `npm run check` is this with `check:unlocked`.
 *
 * Either way the run holds a lock in the Git directory every worktree of the
 * clone shares, so a second check waits for the first (#1902). The check runs
 * in a process group of its own, and the lock stays live while any process of
 * that group does, even when this wrapper is killed. A check started under one
 * that holds the lock, `check:auto` running `npm run check`, does not wait on
 * its parent: it adds its own group to the lock. Outside a Git checkout, or where its directory cannot be
 * written, the check runs without the lock. The script exits as the check did.
 */
import { execFileSync, spawn } from 'node:child_process'
import { once } from 'node:events'
import {
  linkSync,
  readFileSync,
  renameSync,
  rmSync,
  statSync,
  writeFileSync,
} from 'node:fs'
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

/** A lock this old with no PID in it was left half written, not being written. */
const GRACE_MS = 5000

/** How long a live wrapper whose check has ended gets to release the lock. */
const RELEASE_GRACE_MS = 3000

/** The signals passed on to the check. */
const SIGNALS = /** @type {const} */ (['SIGINT', 'SIGTERM', 'SIGHUP'])

/**
 * @typedef {object} Lock
 * @property {string} file The lock file, passed to a check started under
 *   this one so it can record its own group.
 * @property {(group: number) => void} started Records a check's process group,
 *   which keeps the lock live after its wrapper dies.
 * @property {() => void} release Releases the lock.
 */

/**
 * The lock file, in the Git directory that every worktree of this clone
 * shares.
 * @returns {string} Its absolute path.
 */
function lockFile() {
  const common = execFileSync(
    'git',
    ['rev-parse', '--path-format=absolute', '--git-common-dir'],
    { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] },
  )
  // fallow-ignore-next-line security-sink -- Git's own answer for this checkout and a literal file name.
  return path.join(common.trim(), 'check.lock')
}

/**
 * Who holds the lock: the wrapper's PID and the process groups of the checks
 * it started, its own first and then any check started under it.
 * @param {string} file The lock file.
 * @returns {{ pid: number, groups: number[] } | undefined} A PID of 0 when the
 *   file holds none; undefined when the file is gone.
 */
function holderOf(file) {
  let text = ''
  try {
    text = readFileSync(file, 'utf8')
  } catch (error) {
    if (/** @type {NodeJS.ErrnoException} */ (error).code === 'ENOENT') {
      return
    }
  }
  const [pid = 0, ...groups] = text
    .split(' ')
    .map((part) => (/^\d+$/u.test(part.trim()) ? Number(part) : 0))
  return { pid, groups: groups.filter((group) => group > 0) }
}

/**
 * Whether a process, or with a negative id a process group, still runs.
 * @param {number} id The PID, or minus the group id.
 * @returns {boolean} Whether it runs.
 */
function isAlive(id) {
  try {
    process.kill(id, 0)
    return true
  } catch (error) {
    // EPERM: it runs, under another user.
    return /** @type {NodeJS.ErrnoException} */ (error).code === 'EPERM'
  }
}

/**
 * Whether a lock is left over: every process group it records has ended (a
 * reused wrapper PID does not keep it), its wrapper died before starting a
 * check, or it holds no PID and is older than the grace.
 * @param {string} file The lock file.
 * @param {{ pid: number, groups: number[] }} holder Who holds it.
 * @returns {boolean} Whether to take it over.
 */
function isStale(file, holder) {
  if (holder.groups.length > 0) {
    return holder.groups.every((group) => !isAlive(-group))
  }
  if (holder.pid > 0) {
    return !isAlive(holder.pid)
  }
  try {
    return Date.now() - statSync(file).mtimeMs > GRACE_MS
  } catch {
    return false
  }
}

/**
 * Whether a lock is left over, giving a wrapper that still runs after its
 * check ended a grace to release it: it is about to, or its PID was reused.
 * @param {string} file The lock file.
 * @param {{ pid: number, groups: number[] }} holder Who holds it.
 * @returns {Promise<boolean>} Whether to take it over.
 */
async function isLeftOver(file, holder) {
  if (!isStale(file, holder)) {
    return false
  }
  if (holder.pid > 0 && isAlive(holder.pid)) {
    for (let waited = 0; waited < RELEASE_GRACE_MS; waited += 100) {
      await setTimeout(100)
      if (holderOf(file)?.pid !== holder.pid) {
        return false
      }
    }
  }
  return true
}

/**
 * Writes the lock's content to a file of its own first, so no one ever reads
 * it half written.
 * @param {string} file The lock file.
 * @param {string} text Its content.
 * @param {(own: string) => void} place Puts the written file in place.
 */
function writeThrough(file, text, place) {
  const own = `${file}.${String(process.pid)}`
  writeFileSync(own, text)
  try {
    place(own)
  } finally {
    rmSync(own, { force: true })
  }
}

/**
 * Adds a check's process group to the lock.
 * @param {string} file The lock file.
 * @param {number} group The group id.
 */
function addGroup(file, group) {
  const holder = holderOf(file)
  if (!holder) {
    return
  }
  const text = [holder.pid, ...holder.groups, group].map(String).join(' ')
  writeThrough(file, text, (own) => {
    renameSync(own, file)
  })
}

/**
 * Tries once to take the lock: a hard link to the lock's name fails when the
 * lock exists.
 * @param {string} file The lock file.
 * @returns {boolean} Whether this process now holds it.
 */
function tryLock(file) {
  try {
    writeThrough(file, String(process.pid), (own) => {
      linkSync(own, file)
    })
    return true
  } catch (error) {
    if (/** @type {NodeJS.ErrnoException} */ (error).code !== 'EEXIST') {
      throw error
    }
    return false
  }
}

/**
 * Takes the lock, waiting while its check runs, and takes over a lock that is
 * left over.
 * @param {string} file The lock file.
 * @param {number} [pollMs] How often to look again while waiting.
 * @returns {Promise<Lock>} The lock.
 */
export async function acquireLock(file, pollMs = 2000) {
  let waiting = false
  while (!tryLock(file)) {
    const holder = holderOf(file)
    if (!holder) {
      continue
    }
    if (await isLeftOver(file, holder)) {
      // ponytail: two waiters that find the same left-over lock can both take
      // over. It needs a check that ended without releasing and two waiters
      // polling in the same instant; a rename-based takeover would close it.
      process.stdout.write(
        `check lock: taking over ${file}, whose check has ended\n`,
      )
      rmSync(file, { force: true })
      continue
    }
    if (!waiting) {
      const groups = holder.groups.join(', ') || 'none yet'
      process.stdout.write(
        `check lock: waiting for ${file}, held by PID ${String(holder.pid)}, process group(s) ${groups}; remove it if no check is running\n`,
      )
      waiting = true
    }
    await setTimeout(pollMs)
  }
  return {
    file,
    started: (group) => {
      addGroup(file, group)
    },
    // A nested check whose wrapper was killed can still run in its own group;
    // its lock then stays for the next check to take over.
    release: () => {
      const holder = holderOf(file)
      const nested = holder?.groups.slice(1) ?? []
      if (
        holder?.pid === process.pid
        && nested.every((group) => !isAlive(-group))
      ) {
        rmSync(file, { force: true })
      }
    },
  }
}

/**
 * The lock a check started under another one shares: it records its group
 * there and leaves the release to the outer check. With no file it does
 * nothing, for a check that runs without the lock.
 * @param {string} file The lock file, or empty.
 * @returns {Lock} The shared lock.
 */
function joinLock(file) {
  return {
    file,
    started: (group) => {
      if (file !== '') {
        addGroup(file, group)
      }
    },
    release: () => {
      // The outer check releases it.
    },
  }
}

/**
 * Takes the lock, or runs without it, with a line, where there is no Git
 * checkout or its directory cannot be written.
 * @returns {Promise<Lock>} The lock, or one that does nothing.
 */
async function takeLock() {
  try {
    return await acquireLock(lockFile())
  } catch (error) {
    const reason = String(/** @type {Error} */ (error).message).split(
      '\n',
      1,
    )[0]
    process.stdout.write(
      `check lock: not taken (${reason}), running without it\n`,
    )
    return joinLock('')
  }
}

/**
 * Passes SIGINT, SIGTERM and SIGHUP on to a process group. The check's group
 * is not the terminal's foreground one, so Ctrl-C reaches only this wrapper.
 * @param {number} group The group id.
 * @returns {() => void} Stops passing them on.
 */
function forwardSignals(group) {
  const forward = (/** @type {NodeJS.Signals} */ signal) => {
    try {
      process.kill(-group, signal)
    } catch {
      // The group has already ended.
    }
  }
  for (const signal of SIGNALS) {
    process.on(signal, forward)
  }
  return () => {
    for (const signal of SIGNALS) {
      process.off(signal, forward)
    }
  }
}

/**
 * Waits up to 10 s for a process group to end: a step can outlive npm by a
 * moment.
 * @param {number} group The group id.
 */
async function groupEnded(group) {
  for (let tries = 0; tries < 100 && isAlive(-group); tries += 1) {
    await setTimeout(100)
  }
}

/**
 * Runs an npm script in a process group of its own and waits for the whole
 * group, so the lock is released only once every step of the check is gone.
 * @param {string} script The npm script.
 * @param {Record<string, string>} env The extra environment it runs with.
 * @param {Lock} lock The lock this run holds or shares.
 * @returns {Promise<{ status: number, signal: NodeJS.Signals | null }>}
 *   How it ended.
 */
async function runCheck(script, env, lock) {
  const child = spawn('npm', ['run', script], {
    detached: true,
    stdio: ['ignore', 'inherit', 'inherit'],
    env: { ...process.env, ...env, CHECK_LOCK_HELD: lock.file },
  })
  const group = child.pid
  if (group === undefined) {
    const [error] = await once(child, 'error')
    throw error
  }
  lock.started(group)
  // Still passed on while stragglers end, so a second Ctrl-C reaches them.
  const stop = forwardSignals(group)
  const [code, signal] = await once(child, 'exit')
  await groupEnded(group)
  stop()
  lock.release()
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
  // ponytail: POSIX only. Windows reports a load of 0, has no process groups,
  // and spawning `npm` without a shell fails there.
  const held = process.env.CHECK_LOCK_HELD
  const lock = held === undefined ? await takeLock() : joinLock(held)
  const named = process.argv[2]
  if (named) {
    exitAs(await runCheck(named, {}, lock))
  }
  // Measured once the lock is taken, not while the previous check runs.
  const { script, env, line } = pickCheck(
    os.loadavg()[0],
    os.availableParallelism(),
  )
  process.stdout.write(`${line}\n`)
  const result = await runCheck(script, env, lock)
  const outcome = result.signal ?? `exit ${String(result.status)}`
  process.stdout.write(`${line}, ${outcome}\n`)
  exitAs(result)
}

if (isMain(import.meta)) {
  await main()
}
