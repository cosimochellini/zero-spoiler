import { describe, expect, it } from 'vitest'

import type { Bookmark } from '~/lib/progress/episode'
import type { Medium } from '~/lib/progress/spoiler'
import { type CardStep, HARRY_POTTER_CARD_PAGES } from '~/test/harryPotterCards'
import { loadedSeries } from '~/test/series'

import { relationshipsPage } from './pages.server'
import { readerFor } from './reader.server'

const { archive } = loadedSeries('harry-potter')

const at: Record<Medium, (count: number) => Bookmark> = {
  chapter: (chapter) => ({ mode: 'chapter', chapter }),
  episode: (episode) => ({ mode: 'episode', episode }),
  film: (film) => ({ mode: 'film', film }),
}

const LAST: Record<Medium, number> = { chapter: 199, episode: 8, film: 8 }

/** Each page an owner shows in one medium that differs from the one before. */
function stepsOf(owner: string, medium: Medium): CardStep[] {
  const steps: CardStep[] = []
  let before = '[]'
  for (let count = 1; count <= LAST[medium]; count += 1) {
    const reader = readerFor(archive, at[medium](count), 'en')
    const cards = relationshipsPage(owner, reader).map(
      ({ person, type }) => `${person.id}: ${type}`,
    )
    if (JSON.stringify(cards) === before) {
      continue
    }

    steps.push([count, cards])
    before = JSON.stringify(cards)
  }
  return steps
}

// The second story's cards and stories come with #2687 and #2688.
const UNWRITTEN = new Set(['dobby', 'gilderoy-lockhart'])

describe('Harry Potter card pages', () => {
  it('lists every character', () => {
    expect(Object.keys(HARRY_POTTER_CARD_PAGES)).toStrictEqual(
      archive.characters.map(({ id }) => id).filter((id) => !UNWRITTEN.has(id)),
    )
  })

  // They are second-years from the second story on.
  it.each(Object.keys(HARRY_POTTER_CARD_PAGES))(
    'calls nobody a first-year on the last page of %s',
    (owner) => {
      for (const bookmark of [at.chapter(35), at.film(2)]) {
        for (const locale of ['en', 'it'] as const) {
          const reader = readerFor(archive, bookmark, locale)
          const cards = relationshipsPage(owner, reader)
          const types = cards.map(({ type }) => type)
          const summaries = cards.map(({ summary }) => summary)

          expect(types.join(', ')).not.toMatch(/first-year|primo anno/iu)
          expect(summaries.join(' ')).not.toMatch(
            /is a first-year|è al primo anno/iu,
          )
        }
      }
    },
  )

  it.each(Object.entries(HARRY_POTTER_CARD_PAGES))(
    'shows %s exactly these cards from exactly these counts',
    (owner, steps) => {
      expect({
        chapter: stepsOf(owner, 'chapter'),
        episode: stepsOf(owner, 'episode'),
        film: stepsOf(owner, 'film'),
      }).toStrictEqual(steps)
    },
  )
})
