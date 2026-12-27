import { globSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'

const SOURCE = path.join(import.meta.dirname, '..')

function read(file: string): string {
  // eslint-disable-next-line security/detect-non-literal-fs-filename -- a source file of this repository.
  return readFileSync(path.join(SOURCE, file), 'utf8')
}

/** The sizes of a scale of the tokens, by step, as the source writes them. */
function scale(name: string): Record<string, string> {
  const tokens = read('styles/tokens.stylex.ts')
  const start = tokens.indexOf(`export const ${name} = `)
  const lines = tokens.slice(start, tokens.indexOf('\n})', start)).split('\n')
  return Object.fromEntries(
    lines.slice(1).map((line) => {
      const [step = '', size = ''] = line.trim().split(": '", 2)
      return [step, size.replace("',", '')]
    }),
  )
}

/** The least a size is with the usual text, 16px to the rem. */
function usual(size: string): number {
  return Number(size.replace('clamp(', '').split('rem', 1)[0]) * 16
}

describe('FIT', () => {
  // Larger text may not end up smaller (#2478), and on the narrowest common
  // phone, 320px, it grows by half at the least.
  it.each(Object.entries(scale('FIT')))(
    'never sets %s under its usual size, and lets it grow',
    (step, fitted) => {
      const size = scale('text')[step] ?? ''
      const opener = `min(${size}, max(${String(usual(size))}px, `

      expect(fitted.startsWith(opener)).toBe(true)

      const share = Number(fitted.slice(opener.length).replace('vw))', ''))

      expect(share * 3.2).toBeGreaterThanOrEqual(usual(size) * 1.5)
    },
  )

  it('is the only cap a text size takes from the screen’s width', () => {
    const capped = globSync('**/*.{ts,tsx}', { cwd: SOURCE })
      .filter((file) => !file.includes('.test.'))
      .filter((file) => /min\(\$\{text\.\w+\}, [\d.]+vw\)/u.test(read(file)))

    // The wordmark's own: 27px at 240px, over its usual 16px.
    expect(capped).toStrictEqual(['components/SiteBar.styles.ts'])
  })
})
