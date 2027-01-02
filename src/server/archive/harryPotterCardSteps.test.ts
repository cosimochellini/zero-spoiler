import { describe, expect, it } from 'vitest'

import type { Bookmark } from '~/lib/progress/episode'
import type { Medium } from '~/lib/progress/spoiler'
import { type CardStep, HARRY_POTTER_CARD_PAGES } from '~/test/harryPotterCards'
import {
  FIFTH_CARDLESS,
  FIFTH_RETURNING_CARD_PAGES,
  FIFTH_STORY_CARD_PAGES,
} from '~/test/harryPotterFifthCards'
import {
  FOURTH_CARDLESS,
  FOURTH_RETURNING_CARD_PAGES,
  FOURTH_STORY_CARD_PAGES,
} from '~/test/harryPotterFourthCards'
import {
  CARDLESS,
  RETURNING_CARD_PAGES,
  SECOND_STORY_CARD_PAGES,
} from '~/test/harryPotterSecondCards'
import {
  SIXTH_CARDLESS,
  SIXTH_RETURNING_CARD_PAGES,
  SIXTH_STORY_CARD_PAGES,
} from '~/test/harryPotterSixthCards'
import {
  THIRD_CARDLESS,
  THIRD_RETURNING_CARD_PAGES,
  THIRD_STORY_CARD_PAGES,
} from '~/test/harryPotterThirdCards'
import { loadedSeries } from '~/test/series'

import { relationshipsPage } from './pages.server'
import { readerFor } from './reader.server'

const { archive } = loadedSeries('harry-potter')

const at: Record<Medium, (count: number) => Bookmark> = {
  chapter: (chapter) => ({ mode: 'chapter', chapter }),
  episode: (episode) => ({ mode: 'episode', episode }),
  film: (film) => ({ mode: 'film', film }),
}

/** Every story's pages: a returning character's follow the earlier ones. */
const PAGES: typeof HARRY_POTTER_CARD_PAGES = {
  ...SECOND_STORY_CARD_PAGES,
  ...THIRD_STORY_CARD_PAGES,
  ...FOURTH_STORY_CARD_PAGES,
  ...FIFTH_STORY_CARD_PAGES,
  ...SIXTH_STORY_CARD_PAGES,
}
for (const [owner, first] of Object.entries(HARRY_POTTER_CARD_PAGES)) {
  const added = RETURNING_CARD_PAGES[owner]
  PAGES[owner] = {
    chapter: [...first.chapter, ...(added?.chapter ?? [])],
    episode: [...first.episode, ...(added?.episode ?? [])],
    film: [...first.film, ...(added?.film ?? [])],
  }
}
for (const [owner, added] of [
  Object.entries(THIRD_RETURNING_CARD_PAGES),
  Object.entries(FOURTH_RETURNING_CARD_PAGES),
  Object.entries(FIFTH_RETURNING_CARD_PAGES),
  Object.entries(SIXTH_RETURNING_CARD_PAGES),
].flat()) {
  const before = PAGES[owner]
  PAGES[owner] = {
    chapter: [...(before?.chapter ?? []), ...added.chapter],
    episode: [...(before?.episode ?? []), ...added.episode],
    film: [...(before?.film ?? []), ...added.film],
  }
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

describe('Harry Potter card pages', () => {
  it('lists every character', () => {
    const carded = archive.characters
      .map(({ id }) => id)
      .filter(
        (id) =>
          !CARDLESS.has(id)
          && !THIRD_CARDLESS.has(id)
          && !FOURTH_CARDLESS.has(id)
          && !FIFTH_CARDLESS.has(id)
          && !SIXTH_CARDLESS.has(id),
      )

    expect(new Set(Object.keys(PAGES))).toStrictEqual(new Set(carded))
  })

  // They are second-years from the second story on.
  it.each(Object.keys(PAGES))(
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

  it.each(Object.entries(PAGES))(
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
