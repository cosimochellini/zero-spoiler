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

/** A length of the window or of a container, in any of their units. */
const FLUID = /[\d.](?:[dls]?v(?:[bhiw]|max|min)|cq(?:[bhiw]|max|min))\b/u

/** How deep each bracket goes. */
const DEPTH: Record<string, number> = { '(': 1, '{': 1, ')': -1, '}': -1 }

/** What follows each `fontSize:`, to the comma or the brace that ends it. */
function fontSizes(source: string): string[] {
  return source
    .split(/\bfontSize: /u)
    .slice(1)
    .map((rest) => {
      let depth = 0
      let end = 0
      while (
        end < rest.length
        && (depth !== 0 || !',}'.includes(rest[end] ?? ''))
      ) {
        depth += DEPTH[rest[end] ?? ''] ?? 0
        end += 1
      }
      return rest.slice(0, end)
    })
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

  it('is the only size taken from the width of the screen or of a box', () => {
    const sized = globSync('**/*.{ts,tsx}', { cwd: SOURCE })
      .filter((file) => !file.includes('.test.'))
      .filter((file) => FLUID.test(fontSizes(read(file)).join('\n')))
      .toSorted((a, b) => a.localeCompare(b))

    // The counter's number and its skeleton stay at 40px or over, and the
    // wordmark's is 27px at 240px, over its usual 16px.
    expect(sized).toStrictEqual([
      'components/BookmarkCounter.styles.ts',
      'components/BookmarkSkeleton.tsx',
      'components/SiteBar.styles.ts',
    ])
  })

  it('knows a fluid size however it is written', () => {
    const [one, two, three] = fontSizes(`
      a: { fontSize: 'min(1.5625rem, 12vw)' },
      b: { fontSize: { default: text.lg, [X]: \`calc(\${text.xs} + 2cqi)\` } },
      c: { fontSize: text.lg, width: '12vw' },
    `)

    expect(one).toMatch(FLUID)
    expect(two).toMatch(FLUID)
    expect(three).not.toMatch(FLUID)
  })
})
