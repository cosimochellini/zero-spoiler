import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { ReactElement } from 'react'
import { describe, expect, it, vi } from 'vitest'

import { HARRY_POTTER_SERIES } from '~/lib/progress/harryPotterSeries'
import {
  GAME_OF_THRONES_SERIES,
  HUNTER_X_HUNTER_SERIES,
} from '~/lib/progress/series'
import type { CharacterView, DemoEntry } from '~/lib/view/records'
import { formProps } from '~/test/bookmarkForm'
import { at, coveredSlot, peekPending } from '~/test/fixtures'
import { renderWithProviders } from '~/test/providers'

import { BookmarkForm } from './BookmarkForm'
import type { DialPoint } from './dial'
import { OnboardingControls, OnboardingDial } from './OnboardingDial'
import { OnboardingLanding } from './OnboardingLanding'
import { SpoilerVeil } from './SpoilerVeil'

/** Hunter x Hunter's pages, rendered before the series opens (#793). */
const HXH = {
  path: '/hunter-x-hunter/en',
  series: HUNTER_X_HUNTER_SERIES,
} as const

function body(shown: CharacterView): ReactElement {
  return <p>{shown.name}</p>
}

describe('the bookmark controls of Hunter x Hunter', () => {
  it.each([
    ['episode', '26'],
    ['chapter', '43'],
  ] as const)(
    'stops the landing dial at its own demo span in %ss',
    (mode, last) => {
      renderWithProviders(
        <OnboardingDial
          arc={undefined}
          onPoint={vi.fn<(next: DialPoint) => void>()}
          point={{ mode, value: 1 }}
        />,
        HXH,
      )

      expect(screen.getByRole('slider')).toHaveAttribute('max', last)
    },
  )

  it('offers its own six seasons', async () => {
    const user = userEvent.setup()
    renderWithProviders(
      <BookmarkForm {...formProps(vi.fn<() => void>())} />,
      HXH,
    )

    await user.click(screen.getByRole('radio', { name: 'Season' }))

    const seasons = screen
      .getAllByRole('option')
      .filter((option) => option.getAttribute('value') !== '')

    expect(seasons).toHaveLength(6)
  })

  it('names episode 38 as S02E12 to a season reader', () => {
    renderWithProviders(
      <SpoilerVeil
        peek={peekPending()}
        placeholder={<p>Entry under fog</p>}
        slot={coveredSlot<CharacterView>(at(38))}
      >
        {body}
      </SpoilerVeil>,
      { ...HXH, bookmark: { mode: 'season', season: 1, episode: 5 } },
    )

    expect(
      screen.getByRole('button', { name: /Under fog until S02E12/u }),
    ).toBeInTheDocument()
  })
})

describe('Game of Thrones onboarding', () => {
  it('reveals the bookmark form and focuses the episode past season one', async () => {
    const user = userEvent.setup()
    const scroll = vi.spyOn(Element.prototype, 'scrollIntoView')
    renderWithProviders(
      <OnboardingControls
        chapterAt={[1]}
        onPoint={vi.fn<(next: DialPoint) => void>()}
        point={{ mode: 'episode', value: 1 }}
      />,
      { path: '/game-of-thrones/en', series: GAME_OF_THRONES_SERIES },
    )

    await user.click(screen.getByRole('button', { name: 'I’m further on' }))

    const field = screen.getByRole('textbox')
    expect(field).toHaveFocus()
    expect(scroll.mock.contexts).toContain(field.closest('form'))
  })
})

/** A demo character told from this film on, or by no film. */
function demoEntry(name: string, film?: number): DemoEntry {
  return {
    id: name.toLowerCase(),
    kind: 'character',
    name,
    revealedAtChapter: 2,
    revealedAtEpisode: 2,
    ...(film !== undefined && { revealedAtFilm: film }),
    affiliation: [],
    bounty: [],
    epithet: [],
  }
}

describe('the landing dial of a series with films', () => {
  it('turns to films, opens what film 1 tells and saves the film', async () => {
    const user = userEvent.setup()
    const { container } = renderWithProviders(
      <OnboardingLanding
        arcs={[]}
        cast={[
          demoEntry('Filmed', 1),
          demoEntry('Later', 2),
          demoEntry('Unfilmed'),
        ]}
        chapterAt={[4, 17]}
        fogged={0}
        places={[]}
        start={null}
        tail={[]}
      />,
      { path: '/harry-potter/en', series: HARRY_POTTER_SERIES },
    )

    expect(screen.queryByText('Filmed')).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Film' }))

    const slider = screen.getByRole('slider')
    expect(slider).toHaveAttribute('aria-valuetext', 'Film 1')
    expect(slider).toBeDisabled()
    expect(screen.getByText('Filmed')).toBeInTheDocument()
    expect(screen.queryByText('Later')).not.toBeInTheDocument()
    expect(screen.queryByText('Unfilmed')).not.toBeInTheDocument()
    expect(container).not.toHaveTextContent('Infinity')

    await user.click(screen.getByRole('button', { name: 'I’m here' }))

    expect(document.cookie).toContain(`${HARRY_POTTER_SERIES.cookie}=f1`)
  })
})
