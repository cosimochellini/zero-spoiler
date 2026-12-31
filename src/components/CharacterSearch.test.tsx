import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import type { Locale } from '~/i18n/locales'
import { HARRY_POTTER_SERIES } from '~/lib/progress/harryPotterSeries'
import {
  GAME_OF_THRONES_SERIES,
  HUNTER_X_HUNTER_SERIES,
  ONE_PIECE_SERIES,
  type Series,
} from '~/lib/progress/series'
import { readerFor } from '~/server/archive/reader.server'
import { bookmarkAt, opened, recordPageOf } from '~/test/gates'
import { renderWithProviders } from '~/test/providers'
import { LOADED_SERIES, loadedSeries } from '~/test/series'

import { CharacterSearch } from './CharacterSearch'

/**
 * Each series' search placeholder, and the record it names: one open at the
 * first episode and the first chapter, so no reader is offered a name they
 * have not met (#2089). Luffy sets out in episode 1 and chapter 1; Gon fishes
 * the swamp lord in episode 1 and chapter 1; Waymar Royce leads the patrol in
 * the cold open of "Winter Is Coming" and in the Prologue (site chapter 1).
 */
const PINS: {
  id: string
  placeholder: Record<Locale, string>
  series: Series
}[] = [
  {
    series: ONE_PIECE_SERIES,
    id: 'monkey-d-luffy',
    placeholder: { en: 'Luffy', it: 'Rufy' },
  },
  {
    series: HUNTER_X_HUNTER_SERIES,
    id: 'gon-freecss',
    placeholder: { en: 'Gon', it: 'Gon' },
  },
  {
    series: GAME_OF_THRONES_SERIES,
    id: 'waymar-royce',
    placeholder: { en: 'Waymar Royce', it: 'Waymar Royce' },
  },
  {
    series: HARRY_POTTER_SERIES,
    id: 'rubeus-hagrid',
    placeholder: { en: 'Hagrid', it: 'Hagrid' },
  },
]

const CASES = PINS.flatMap((pin) =>
  (['en', 'it'] as const).map((locale) => ({
    ...pin,
    locale,
    shown: pin.placeholder[locale],
    slug: pin.series.slug,
  })),
)

describe('CharacterSearch placeholder', () => {
  it('pins every series the site files', () => {
    expect(new Set(PINS.map(({ series }) => series.slug))).toStrictEqual(
      new Set(LOADED_SERIES.map(({ slug }) => slug)),
    )
  })

  it.each(CASES)('names $shown on $slug in $locale', (row) => {
    renderWithProviders(
      <CharacterSearch
        fieldId="characters"
        onQuery={() => undefined}
        query=""
        status=""
      />,
      { locale: row.locale, series: row.series },
    )

    expect(screen.getByRole('searchbox')).toHaveAttribute(
      'placeholder',
      row.placeholder[row.locale],
    )
  })

  it.each(
    CASES.flatMap((row) =>
      ['episode', 'chapter'].map((unit) => ({ ...row, unit })),
    ),
  )(
    'names $id, open on $slug at $unit 1 in $locale',
    ({ id, locale, placeholder, slug, unit }) => {
      const reader = readerFor(
        loadedSeries(slug).archive,
        bookmarkAt(unit, 1),
        locale,
      )

      expect(opened(id, reader)).toBe(true)
      expect(recordPageOf(id, reader)?.head.title).toContain(
        placeholder[locale],
      )
    },
  )
})
