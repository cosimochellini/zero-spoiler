/**
 * Blocking fallow gate.
 *
 * fallow's exit codes already block on error-severity findings, but the same
 * non-zero space also covers invalid config, licensing and runtime-coverage
 * failures. This wrapper forwards the exit code unchanged and labels which
 * class it was, so a red step says whether to fix the code, the config, or
 * the analyzer.
 *
 * Four runs, in order, each only when the one before passed:
 *   1. the full analysis (dead code, duplication, health), over the coverage
 *      `npm test` writes, so the CRAP score is measured rather than estimated;
 *   2. `fallow duplication`, for the near-identical bodies: fallow 4 lists
 *      them but fails nothing on them, whatever the flags;
 *   3. `fallow security --gate new`, which fails only on a security candidate
 *      that the branch introduces against SECURITY_BASE. The backlog it
 *      already lists is reviewed by hand, not gated;
 *   4. `fallow health --min-score`, which fails when the health score drops
 *      below MIN_SCORE. It leaves out the hotspot penalty that the README
 *      badge subtracts, so the badge can read lower.
 *
 * Exit codes are fallow's own, forwarded as-is:
 *   0   clean
 *   1   error-severity findings (severity policy lives in .fallowrc.jsonc),
 *       near-identical bodies, or a health score below MIN_SCORE
 *   2   invalid config or input, not a code finding (also: no coverage file)
 *   3+  analyzer failure, see `fallow schema.exit_codes`
 *   8   the branch introduces a new security candidate
 *
 * `--fail-on-findings` is deliberately not passed: it promotes every warn rule
 * to error for that run and would override the config's severity policy.
 */
import { execFileSync, spawnSync } from 'node:child_process'
import { existsSync, mkdirSync, rmSync, statSync } from 'node:fs'
import path from 'node:path'
import process from 'node:process'

const repositoryRoot = path.resolve(import.meta.dirname, '..')

// The ref a pull request merges into. CI checks out the full history, so it
// is there; on `main` itself the diff is empty and the security run passes.
const SECURITY_BASE = 'origin/main'

// The floor for the health score. The badge also subtracts a hotspot penalty,
// which this run leaves out: it reads six months of churn, so it would move
// with no change to the code and fail an unrelated branch.
const MIN_SCORE = 90

// bin/fallow is a Node shim that require.resolve()s the platform package from
// optionalDependencies, so never install with --omit=optional.
const local = path.join(repositoryRoot, 'node_modules', '.bin', 'fallow')
const command = existsSync(local) ? local : 'fallow'

// The path .fallowrc.jsonc names as `health.coverage`. Without it fallow
// quietly estimates every CRAP score, so its absence is a gate failure.
const coveragePath = path.join(
  repositoryRoot,
  'coverage',
  'coverage-final.json',
)

const sarifPath = path.join(repositoryRoot, '.gate', 'fallow.sarif')
mkdirSync(path.dirname(sarifPath), { recursive: true })
// A stale report must never survive a failed run.
rmSync(sarifPath, { force: true })

if (!existsSync(coveragePath)) {
  process.stderr.write(
    `\nfallow gate: exit 2, ${path.relative(repositoryRoot, coveragePath)} is missing. `
      + 'This is NOT a code finding: run `npm test` first, it writes the coverage the CRAP score reads.\n',
  )
  process.exit(2)
}

// Coverage older than the code it describes scores the new code by estimate
// again, so a source file edited after the last `npm test` is a gate failure.
const coveredAt = statSync(coveragePath).mtimeMs

/**
 * Whether a tracked file changed after the coverage was written. A file
 * deleted from the working tree has nothing left to score.
 * @param {string} file A path from `git ls-files`, relative to the root.
 * @returns {boolean} True when it is newer than the coverage.
 */
function isNewerThanCoverage(file) {
  const absolute = path.join(repositoryRoot, file)
  return existsSync(absolute) && statSync(absolute).mtimeMs > coveredAt
}

const newer = execFileSync('git', ['ls-files', 'src', 'scripts'], {
  cwd: repositoryRoot,
  encoding: 'utf8',
})
  .trim()
  .split('\n')
  .filter((file) => isNewerThanCoverage(file))

if (newer.length > 0) {
  process.stderr.write(
    `\nfallow gate: exit 2, the coverage is older than ${newer[0]}. `
      + 'This is NOT a code finding: run `npm test` again before the gate.\n',
  )
  process.exit(2)
}

/**
 * Runs fallow with the given arguments and returns its exit status.
 * @param {string[]} args The arguments after the binary.
 * @param {'inherit' | 'pipe'} [stdout] Where its report goes: this gate's
 *   output, or the result.
 * @returns {{ status: number, report: null | string }} fallow's exit status,
 *   and its report when piped.
 */
function run(args, stdout = 'inherit') {
  const child = spawnSync(command, args, {
    cwd: repositoryRoot,
    encoding: 'utf8',
    maxBuffer: 64 * 1024 * 1024,
    stdio: ['inherit', stdout, 'inherit'],
  })

  if (child.error) {
    process.stderr.write(
      `\nfallow gate: could not run fallow: ${child.error.message}\n`,
    )
    process.stderr.write(
      '  Is it installed? Run `npm ci` without --omit=optional.\n',
    )
    process.exit(2)
  }
  if (child.signal) {
    process.stderr.write(
      `\nfallow gate: fallow was terminated by signal ${child.signal}\n`,
    )
    process.exit(3)
  }

  return { status: child.status, report: child.stdout }
}

/**
 * Runs fallow, its report on this gate's output.
 * @param {string[]} args The arguments after the binary.
 * @returns {number} fallow's exit status.
 */
function fallow(args) {
  return run(args).status
}

/**
 * Looks for bodies that differ by a small edit (`duplication.near`).
 * @returns {number} 1 when there is one, else fallow's exit status.
 */
function nearMatches() {
  const { status, report } = run(
    ['duplication', '--quiet', '--format', 'json'],
    'pipe',
  )
  if (status !== 0) {
    // With `--format json` fallow puts its error in the report.
    process.stderr.write(`${report}\n`)
    return status
  }
  // No `?? []`: a report without the list fails here, not passes unread.
  const groups = JSON.parse(report).near_clone_groups
  for (const { instances } of groups) {
    const places = instances.map(
      ({ file, start_line, end_line }) => `${file}:${start_line}-${end_line}`,
    )
    process.stderr.write(`near-identical: ${places.join(', ')}\n`)
  }

  return groups.length === 0 ? 0 : 1
}

// --format human is the default, passed explicitly for two reasons: a stray
// FALLOW_FORMAT in the environment cannot change what this gate prints, and
// `--format json` exits 0 even when the health pass reports critical
// findings, so it cannot be used to gate.
const analysis = fallow([
  '--quiet',
  '--format',
  'human',
  // Written in addition to the primary format, so a red CI step leaves a
  // machine-readable report behind in the uploaded artifact.
  '--sarif-file',
  sarifPath,
])

const duplication = analysis === 0 ? nearMatches() : analysis

const findings =
  duplication === 0 ?
    fallow([
      'security',
      '--quiet',
      '--format',
      'human',
      '--gate',
      'new',
      '--changed-since',
      SECURITY_BASE,
    ])
  : duplication

const status =
  findings === 0 ?
    fallow([
      'health',
      '--quiet',
      '--format',
      'human',
      '--min-score',
      String(MIN_SCORE),
    ])
  : findings

// The score run exits 1 like a findings run, so it gets its own label.
const scoreLabel =
  `fallow gate: FAILED, the health score is below ${MIN_SCORE}. The `
  + 'deductions above name what costs points.'

const label =
  findings === 0 && status === 1 ?
    scoreLabel
  : {
      0: 'fallow gate: PASSED',
      1:
        'fallow gate: FAILED with error-severity findings, listed above. '
        + 'Severity policy lives in .fallowrc.jsonc.',
      2:
        'fallow gate: exit 2, invalid config or input. This is NOT a code '
        + `finding: check .fallowrc.jsonc, and that ${SECURITY_BASE} exists.`,
      8:
        'fallow gate: FAILED, the branch introduces a security candidate, listed '
        + `above against ${SECURITY_BASE}. Remove the sink or prove it safe.`,
    }[status]

const message =
  label
  ?? `fallow gate: exit ${status}, analyzer failure. This is NOT a code `
    + 'finding: see `fallow schema.exit_codes`.'

if (status === 0) {
  process.stdout.write(`\n${message}\n`)
} else {
  process.stderr.write(`\n${message}\n`)
}

process.exit(status)
