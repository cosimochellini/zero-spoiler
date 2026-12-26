import { describe, expect, it } from 'vitest'

import type { Locale } from '~/i18n/locales'
import type { Bookmark } from '~/lib/progress/episode'
import { gateCases, recordIn } from '~/test/gates'
import { ONE_PIECE_LOADED } from '~/test/series'

import { type Payload, payloadsFor } from './payloads.server'
import { factsOf, searchableOf } from './project.server'
import { readerFor } from './reader.server'

const { archive } = ONE_PIECE_LOADED

/**
 * Records titled with the name the story first gives them, whose real name is
 * a later epithet. `said` finds that name in a payload: in prose, and in an
 * address too when the record's id must not carry it.
 */
const REAL_NAMES = [
  {
    // #2342. The Ohara flashback says it: ch. 393 p. 19, ep. 276. His page's
    // address keeps it, in lower case (owner).
    id: 'kuzan',
    title: 'Aokiji',
    real: 'Kuzan',
    said: /\bKuzan\b/u,
    chapter: 393,
    episode: 276,
  },
  {
    // Monet calls her "Princess Viola" in the flashback: ch. 728, ep. 660.
    // Lower-case "viola" alone is the Italian for purple.
    id: 'violet',
    title: 'Violet',
    real: 'Viola',
    said: /\bViola\b|"viola"|\/viola\b/u,
    chapter: 728,
    episode: 660,
  },
  {
    // Her family, one episode after her name: ch. 1137, ep. 1167 (#2019).
    id: 'gunko',
    title: 'Gunko',
    real: 'Manmayer Gunko',
    said: /manmayer/iu,
    chapter: 1137,
    episode: 1167,
  },
]

/** The keys at which a payload says a name. */
function naming(
  { keys, name, run }: Payload,
  said: RegExp,
  [bookmark, locale]: [Bookmark, Locale],
): string[] {
  return (keys?.() ?? [''])
    .filter((key) => said.test(JSON.stringify(run(bookmark, locale, key))))
    .map((key) => `${name} '${key}'`)
}

describe.each(REAL_NAMES)('the real name of $title', (pin) => {
  const { id, real, said, title } = pin
  const alias = real.toLowerCase()

  it.each(gateCases([pin], archive.series))(
    'is in no payload before $unit $gate ($locale)',
    ({ before, locale }) => {
      const found = payloadsFor(archive).flatMap((payload) =>
        naming(payload, said, [before, locale]),
      )

      expect(found).toStrictEqual([])
    },
    60_000,
  )

  it.each(gateCases([pin], archive.series))(
    'is the epithet from $unit $gate, under the first title ($locale)',
    ({ before, locale, reached }) => {
      const record = recordIn(archive, id)
      const early = readerFor(archive, before, locale)
      const later = readerFor(archive, reached, locale)

      expect(record.name[locale]).toBe(title)
      expect(factsOf(record, early)).not.toHaveProperty('epithet')
      expect(factsOf(record, later).epithet).toBe(real)
      // Search aliases are folded, so the sweep above cannot tell them from
      // an id.
      expect(searchableOf(record, early).aliases).not.toContain(alias)
      expect(searchableOf(record, later).aliases).toContain(alias)
    },
  )
})

// Her page while she is only Violet: no word of the royal family.
describe('Violet’s page', () => {
  const FAMILY =
    /princess|principessa|daughter|figlia|aunt|\bzia\b|\bRiku\b|Scarlet/iu
  const pages = payloadsFor(archive).filter(({ name }) =>
    ['loadCharacter', 'loadRelationships', 'loadChronicleRest'].includes(name),
  )

  it.each(gateCases([{ chapter: 728, episode: 660 }], archive.series))(
    'names no family before $unit $gate ($locale)',
    ({ before, locale, reached }) => {
      const said = (bookmark: Bookmark): boolean[] =>
        pages.map(({ run }) =>
          FAMILY.test(JSON.stringify(run(bookmark, locale, 'violet'))),
        )

      expect(said(before)).toStrictEqual([false, false, false])
      expect(said(reached).slice(0, 2)).toStrictEqual([true, true])
    },
  )
})

// Until Kin’emon says whose son the boy is, he is the father and Momonosuke the
// son: a word of doubt about it, near either name, tells that it is not true.
describe('Kin’emon and Momonosuke', () => {
  const NAMES = 'Kin’emon|Momonosuke|"kinemon"|"momonosuke"'
  const DOUBT =
    '\\bclaim|so he says|supposed(?:ly)? (?:son|father)|as his son|his father when|pretend|dichiarat|presunt|a sentir lui|come suo figlio|suo padre quando|si finge|dice di essere (?:il|suo)'
  const HINT = new RegExp(
    `(?:${NAMES}).{0,250}(?:${DOUBT})|(?:${DOUBT}).{0,250}(?:${NAMES})`,
    'iu',
  )

  it.each(gateCases([{ chapter: 817, episode: 768 }], archive.series))(
    'are father and son with no word of doubt before $unit $gate ($locale)',
    ({ before, locale }) => {
      const found = payloadsFor(archive).flatMap((payload) =>
        naming(payload, HINT, [before, locale]),
      )

      expect(found).toStrictEqual([])
    },
    60_000,
  )
})
