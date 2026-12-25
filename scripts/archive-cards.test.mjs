// @vitest-environment node
import { spawnSync } from 'node:child_process'
import process from 'node:process'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

import { cardArgs, cardLines } from './archive-cards.mjs'

/**
 * Runs the listing as `npm run archive:cards` does.
 * @param {...string} args The command line after the script.
 * @returns {{ status: number | null, stderr: string, stdout: string }} The finished run.
 */
function run(...args) {
  const script = fileURLToPath(new URL('archive-cards.mjs', import.meta.url))

  return spawnSync(process.execPath, [script, ...args], { encoding: 'utf8' })
}

describe('archive cards', () => {
  it('reads the owners and the series', () => {
    expect(cardArgs(['--series', 'game-of-thrones', 'a', 'b'])).toEqual({
      owners: ['a', 'b'],
      series: ['--series', 'game-of-thrones'],
    })
    expect(cardArgs(['a'])).toEqual({ owners: ['a'], series: [] })
    expect(() => cardArgs([])).toThrow(/^Usage.*one-piece by default/u)
  })

  it('prints a card’s counts, the snapshots it is carried into and its words', () => {
    const range = {
      card: {
        character: 'b',
        type: { en: 'Ally', it: 'Alleato' },
        summary: { en: 'Helps.', it: 'Aiuta.' },
      },
      from: 5,
      through: 8,
      carried: [6, 7],
    }

    expect(cardLines('a, episodes', [range])).toBe(
      'a, episodes\n  5-8 b (carried into 6, 7)\n    en Ally · Helps.\n    it Alleato · Aiuta.\n',
    )
    expect(cardLines('a, episodes', [{ ...range, carried: [] }])).toContain(
      '\n  5-8 b\n',
    )
    expect(cardLines('a, episodes', [])).toBe('a, episodes\n  no cards\n')
  })

  it('lists the cards Tormund’s book page carries into its snapshot of chapter 217', () => {
    const { status, stdout } = run('--series', 'game-of-thrones', 'tormund')

    expect(status).toBe(0)
    expect(stdout).toMatch(
      /tormund, chapters[\s\S]* ygritte \(carried into 217/u,
    )
  })

  it('refuses an owner that is not filed', () => {
    const { status, stderr, stdout } = run('nobody')

    expect(status).toBe(2)
    expect(stdout).toBe('')
    expect(stderr).toBe('nobody is not a character of one-piece\n')
  })
})
