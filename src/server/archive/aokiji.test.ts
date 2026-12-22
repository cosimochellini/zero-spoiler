import { describe, expect, it } from 'vitest'

import type { Locale } from '~/i18n/locales'
import type { Bookmark } from '~/lib/progress/episode'
import { gateCases, recordIn } from '~/test/gates'
import { ONE_PIECE_LOADED } from '~/test/series'

import { type Payload, payloadsFor } from './payloads.server'
import { factsOf, searchableOf } from './project.server'
import { readerFor } from './reader.server'

const { archive } = ONE_PIECE_LOADED

/** The Ohara flashback says Aokiji's real name: ch. 393 p. 19, ep. 276. */
const REAL_NAME = { chapter: 393, episode: 276 }

/** The name in prose; the record's id, in lower case, is his page's address. */
const KUZAN = /\bKuzan\b/u

/** The keys at which a payload says his real name in prose. */
function naming(
  { keys, name, run }: Payload,
  bookmark: Bookmark,
  locale: Locale,
): string[] {
  return (keys?.() ?? [''])
    .filter((key) => KUZAN.test(JSON.stringify(run(bookmark, locale, key))))
    .map((key) => `${name} '${key}'`)
}

// #2342: his record is titled Aokiji, and Kuzan is a later name of his.
describe('Aokiji’s real name', () => {
  it.each(gateCases([REAL_NAME], archive.series))(
    'is in no payload before $unit $gate ($locale)',
    ({ before, locale }) => {
      const said = payloadsFor(archive).flatMap((payload) =>
        naming(payload, before, locale),
      )

      expect(said).toStrictEqual([])
    },
    60_000,
  )

  it.each(gateCases([REAL_NAME], archive.series))(
    'is his epithet from $unit $gate, under the title Aokiji ($locale)',
    ({ before, locale, reached }) => {
      const aokiji = recordIn(archive, 'kuzan')
      const early = readerFor(archive, before, locale)
      const later = readerFor(archive, reached, locale)

      expect(aokiji.name[locale]).toBe('Aokiji')
      expect(factsOf(aokiji, early)).not.toHaveProperty('epithet')
      expect(factsOf(aokiji, later).epithet).toBe('Kuzan')
      // Search aliases are folded, so the sweep above cannot tell them from
      // his id.
      expect(searchableOf(aokiji, early).aliases).not.toContain('kuzan')
      expect(searchableOf(aokiji, later).aliases).toContain('kuzan')
    },
  )
})
