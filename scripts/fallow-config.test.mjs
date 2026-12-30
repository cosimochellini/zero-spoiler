// @vitest-environment node
//
// The suite-wide environment is jsdom for the React components. This module is
// plain Node, so a DOM here would only cost startup time.
import { spawnSync } from 'node:child_process'
import path from 'node:path'
import { describe, expect, it } from 'vitest'

const repositoryRoot = path.resolve(import.meta.dirname, '..')
const fallow = path.join(repositoryRoot, 'node_modules', '.bin', 'fallow')

/**
 * Runs the declared fallow binary and parses what it prints as JSON.
 * @param {...string} args The arguments after the binary.
 * @returns {Record<string, unknown>} The parsed output.
 */
function read(...args) {
  const child = spawnSync(fallow, args, {
    cwd: repositoryRoot,
    encoding: 'utf8',
  })
  return JSON.parse(child.stdout)
}

/**
 * Whether a boundary zone is a series' own.
 * @param {string} zone The zone's name.
 * @returns {boolean} Whether it is `series` or one under it.
 */
function isSeries(zone) {
  return zone === 'series' || zone.startsWith('series/')
}

/**
 * Whether a boundary rule lets its zone import from a series, types included.
 * @param {{ allow?: string[], allowTypeOnly?: string[] }} rule The rule.
 * @returns {boolean} Whether it names a series zone.
 */
function reachesSeries({ allow = [], allowTypeOnly = [] }) {
  return [...allow, ...allowTypeOnly].some((zone) => isSeries(zone))
}

describe('the fallow configuration', { timeout: 60_000 }, () => {
  it('turns on every security category this fallow version has', () => {
    // fallow leaves some categories off even when their group is on, so an
    // upgrade that adds one like that would be silently skipped.
    const known = read('schema').security_categories.categories.map(
      ({ id }) => id,
    )
    // `severity` is what bare fallow does with a rule, and only
    // `fallow security` runs these: the config's word is `configured`.
    const { rules } = read('config', 'show', '--resolved')
    const off = known.filter((id) => rules[id]?.configured !== 'error')

    expect(known.length).toBeGreaterThan(40)
    expect(off).toStrictEqual([])
  })

  it('looks for near-identical bodies', () => {
    // scripts/fallow-gate.mjs fails on the list this fills; off, the list is
    // there and empty, so the gate would pass unread.
    expect(read('config', 'show').duplication.near).toBe(true)
  })

  it('puts the series zones before the engine, which would swallow them', () => {
    // A file belongs to the first zone that matches it, and the engine's
    // `src/data/**` matches every series file too. Listed after it, a series
    // zone would hold nothing, and its boundary would pass without a check.
    const { zones } = read(
      'project',
      'boundaries',
      '--format',
      'json',
    ).boundaries
    const count = (name) => zones.find((zone) => zone.name === name)?.file_count

    expect(count('series/one-piece')).toBeGreaterThan(50)
    expect(count('series/hunter-x-hunter')).toBeGreaterThan(5)
    expect(count('engine-types')).toBe(1)
    expect(count('series-list')).toBe(1)
  })

  it('lets only the server read the registry, without directly importing a series', () => {
    // Runtime requests select archives through the same registry as the gates.
    const rules = read('config', 'show').boundaries.rules
    const reaching = rules
      .filter(({ allow = [], allowTypeOnly = [] }) =>
        [...allow, ...allowTypeOnly].includes('series-list'),
      )
      .map(({ from }) => from)

    const server = rules.find(({ from }) => from === 'server')
    const direct = [
      ...(server.allow ?? []),
      ...(server.allowTypeOnly ?? []),
    ].filter((zone) => zone === 'series' || zone.startsWith('series/'))

    expect(reaching).toStrictEqual(['server'])
    expect(direct).toStrictEqual([])
  })

  it('lets no zone but the registry take anything from a series, types included', () => {
    // The record shapes took One Piece's types until #758; a series now
    // narrows the engine's shapes for itself.
    const reaching = read('config', 'show')
      .boundaries.rules.filter((rule) => reachesSeries(rule))
      .map(({ from }) => from)

    expect(reaching).toStrictEqual(['series-list'])
  })
})
