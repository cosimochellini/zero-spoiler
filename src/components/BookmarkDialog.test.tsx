import {
  act,
  fireEvent,
  type RenderResult,
  screen,
  within,
} from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { ReactElement } from 'react'
import { beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'

import { useBookmark } from '~/lib/progress/BookmarkContext'
import { type Bookmark, serialiseBookmark } from '~/lib/progress/episode'
import { type SagaTable, SagaTableContext } from '~/lib/progress/sagaLabel'
import { GAME_OF_THRONES_SERIES } from '~/lib/progress/series'
import { ep, renderWithProviders, settle } from '~/test/providers'

import { preloadBookmarkForm } from './bookmarkFormLoader'
import { EpisodeMark } from './EpisodeMark'

/**
 * Reports what the rest of the app would see, so the dialog can be tested by
 *  its effect rather than by its internals.
 */
function BookmarkProbe(): ReactElement {
  const { bookmark } = useBookmark()

  return (
    <output data-testid="bookmark">
      {bookmark === null ? 'none' : serialiseBookmark(bookmark)}
    </output>
  )
}

function renderMark(bookmark: Bookmark = null): RenderResult {
  return renderWithProviders(
    <>
      <EpisodeMark />
      <BookmarkProbe />
    </>,
    { bookmark },
  )
}

// Two sagas and one run of filler: enough to read a label and its mark.
const SAGAS: SagaTable = {
  episode: [
    { from: 92, name: 'Alabasta' },
    { from: 579, name: 'Punk Hazard' },
    { from: 629, name: 'Dressrosa' },
    { from: 892, name: 'Wano Country Saga' },
  ],
  chapter: [],
  filler: [{ first: 747, last: 750 }],
}

const loadSagas = vi.fn<() => Promise<SagaTable>>().mockResolvedValue(SAGAS)

const stored = (): null | string => screen.getByTestId('bookmark').textContent
const dialog = (): HTMLElement =>
  screen.getByRole('dialog', { name: 'Where are you up to?' })
const field = (name: string): HTMLElement =>
  within(dialog()).getByLabelText(name)
// The unit radio is called Season too, so the select is found by its role.
const seasonSelect = (): HTMLElement =>
  within(dialog()).getByRole('combobox', { name: 'Season' })
const button = (name: string): HTMLElement =>
  within(dialog()).getByRole('button', { name })

async function open(
  user: ReturnType<typeof userEvent.setup>,
): Promise<HTMLElement> {
  await user.click(screen.getByRole('button', { name: /Set episode|Change/u }))
  // The form is loaded on demand, so it fills the dialog a tick later.
  const shown = dialog()
  await within(shown).findByRole('button', { name: 'Save' })
  return shown
}

describe('EpisodeMark', () => {
  // The mark fetches the form's code on demand. Fetched once here, so the
  // first test does not spend its wait on transforming the module.
  beforeAll(async () => {
    await preloadBookmarkForm()
  })

  beforeEach(() => {
    // The component writes the bookmark to `document.cookie`, and jsdom keeps
    // one document for the whole file, so a value left behind would let a
    // later assertion pass on the previous test's cookie.
    document.cookie = 'zs_one-piece=; Max-Age=0; Path=/'
  })

  it('shows the invitation with no bookmark and nothing else', () => {
    renderMark()

    expect(screen.getByRole('button', { name: 'Set episode' })).toBeVisible()
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('opens the dialog on the mark, with the mode group focused first', async () => {
    const user = userEvent.setup()
    renderMark()

    await open(user)

    expect(dialog()).toBeVisible()
    expect(screen.getByRole('radio', { name: 'Episode' })).toHaveFocus()
    expect(screen.getByRole('radio', { name: 'Episode' })).toBeChecked()
    expect(button('Save')).toBeDisabled()
    // There is nothing to clear, so the line is not there at all.
    expect(
      within(dialog()).queryByRole('button', { name: 'Clear bookmark' }),
    ).not.toBeInTheDocument()
  })

  it('leaves the focus where the reader put it when the form draws again', async () => {
    const user = userEvent.setup()
    renderMark(ep(650))

    await open(user)
    act(() => {
      button('Cancel').focus()
    })
    // The draft changes, the form draws again; only its arrival moves focus.
    fireEvent.change(field('Last episode you watched'), {
      target: { value: '700' },
    })

    expect(field('Last episode you watched')).toHaveValue('700')
    expect(button('Cancel')).toHaveFocus()
  })

  it('opens on the bookmark as it stands', async () => {
    const user = userEvent.setup()
    renderMark({ mode: 'season', season: 2, episode: 3 })

    await open(user)

    expect(screen.getByRole('radio', { name: 'Season' })).toBeChecked()
    expect(seasonSelect()).toHaveValue('2')
    expect(field('Episode in that season')).toHaveValue('3')
    expect(button('Save')).toBeEnabled()
  })

  it('saves an anime episode, closes, and writes the cookie', async () => {
    const user = userEvent.setup()
    renderMark()

    await open(user)
    await user.type(field('Last episode you watched'), '92')
    await user.click(button('Save'))
    // The stored bookmark moves inside an async transition, which commits
    // after `router.invalidate()` resolves, not when the click returns. Under
    // load the click can return first, so every way out of the dialog waits
    // here, and the ones that save nothing are checked in their final state too.
    await settle()

    expect(stored()).toBe('92')
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(document.cookie).toContain('zs_one-piece=92')
    expect(screen.getByRole('button', { name: /EP 92/u })).toBeInTheDocument()
  })

  it('saves a season and an episode within it', async () => {
    const user = userEvent.setup()
    renderMark()

    await open(user)
    await user.click(screen.getByRole('radio', { name: 'Season' }))

    // No season yet: the field waits, and so does Save.
    expect(field('Episode in that season')).toBeDisabled()
    expect(dialog()).toHaveTextContent('Choose a season first.')

    await user.selectOptions(seasonSelect(), '2')
    await user.type(field('Episode in that season'), '3')
    await user.click(button('Save'))
    await settle()

    expect(stored()).toBe('s2e3')
    expect(document.cookie).toContain('zs_one-piece=s2e3')
    expect(screen.getByRole('button', { name: /S02E03/u })).toBeInTheDocument()
  })

  it('saves a manga chapter', async () => {
    const user = userEvent.setup()
    renderMark()

    await open(user)
    await user.click(screen.getByRole('radio', { name: 'Chapter' }))
    await user.type(field('Last chapter you read'), '1044')
    await user.click(button('Save'))
    await settle()

    expect(stored()).toBe('c1044')
    expect(screen.getByRole('button', { name: /CH 1044/u })).toBeInTheDocument()
  })

  it('keeps a draft per unit, converting only between episode and season', async () => {
    const user = userEvent.setup()
    renderMark(ep(20))

    await open(user)
    await user.click(screen.getByRole('radio', { name: 'Season' }))

    // Episode 20 is the twentieth of season 1, exactly.
    expect(seasonSelect()).toHaveValue('1')
    expect(field('Episode in that season')).toHaveValue('20')

    await user.click(screen.getByRole('radio', { name: 'Chapter' }))

    // An episode is not a chapter: nothing is carried across.
    expect(field('Last chapter you read')).toHaveValue('')
    expect(button('Save')).toBeDisabled()

    await user.type(field('Last chapter you read'), '300')
    await user.click(screen.getByRole('radio', { name: 'Episode' }))

    expect(field('Last episode you watched')).toHaveValue('20')

    await user.click(screen.getByRole('radio', { name: 'Chapter' }))

    expect(field('Last chapter you read')).toHaveValue('300')

    // A new season empties its number; the episode keeps what it held.
    await user.click(screen.getByRole('radio', { name: 'Season' }))
    await user.selectOptions(seasonSelect(), '2')

    expect(field('Episode in that season')).toHaveValue('')

    await user.click(screen.getByRole('radio', { name: 'Episode' }))

    expect(field('Last episode you watched')).toHaveValue('20')
    expect(button('Save')).toBeEnabled()

    await user.click(screen.getByRole('radio', { name: 'Season' }))
    await user.type(field('Episode in that season'), '3')
    await user.click(screen.getByRole('radio', { name: 'Episode' }))

    expect(field('Last episode you watched')).toHaveValue('64')
    // Nothing has been saved yet.
    expect(stored()).toBe('20')
  })

  it('saves the unit on screen and nothing from the others', async () => {
    const user = userEvent.setup()
    renderMark(ep(20))

    await open(user)
    await user.click(screen.getByRole('radio', { name: 'Chapter' }))
    await user.type(field('Last chapter you read'), '300')
    await user.click(screen.getByRole('radio', { name: 'Season' }))
    await user.selectOptions(seasonSelect(), '2')
    await user.type(field('Episode in that season'), '3')
    await user.click(button('Save'))
    await settle()

    expect(stored()).toBe('s2e3')
    expect(document.cookie).toContain('zs_one-piece=s2e3')
  })

  it('opens every unit on the saved bookmark it can say exactly', async () => {
    const user = userEvent.setup()
    renderMark({ mode: 'chapter', chapter: 1044 })

    await open(user)

    expect(field('Last chapter you read')).toHaveValue('1044')

    await user.click(screen.getByRole('radio', { name: 'Episode' }))

    expect(field('Last episode you watched')).toHaveValue('')

    await user.click(screen.getByRole('radio', { name: 'Season' }))

    expect(seasonSelect()).toHaveValue('')
    expect(field('Episode in that season')).toHaveValue('')
  })

  it('fills the episode from a season bookmark', async () => {
    const user = userEvent.setup()
    renderMark({ mode: 'season', season: 2, episode: 3 })

    await open(user)
    await user.click(screen.getByRole('radio', { name: 'Episode' }))

    expect(field('Last episode you watched')).toHaveValue('64')
  })

  it('shows the problem of a unit left out of range when the reader comes back', async () => {
    const user = userEvent.setup()
    renderMark(ep(20))

    await open(user)
    await user.clear(field('Last episode you watched'))
    await user.type(field('Last episode you watched'), '99999')
    await user.click(screen.getByRole('radio', { name: 'Chapter' }))

    expect(within(dialog()).queryByRole('alert')).not.toBeInTheDocument()

    await user.click(screen.getByRole('radio', { name: 'Episode' }))

    expect(within(dialog()).getByRole('alert')).toHaveTextContent(/1 to/u)
    expect(button('Save')).toBeDisabled()
  })

  it('steps the number with the two controls', async () => {
    const user = userEvent.setup()
    renderMark(ep(650))

    await open(user)
    await user.click(button('One more'))
    await user.click(button('One more'))
    await user.click(button('One less'))

    expect(field('Last episode you watched')).toHaveValue('651')
  })

  it('keeps stepping while a stepper is held, and stops when let go', async () => {
    const user = userEvent.setup()
    renderMark(ep(650))
    await open(user)

    vi.useFakeTimers()
    try {
      fireEvent.pointerDown(button('One more'), { button: 0 })
      // The press rolls the numeral in once; the repeat that follows changes
      // the value in the same field rather than rebuilding it on every tick.
      const numeral = field('Last episode you watched')
      // One step on the press, one when the hold starts repeating, and one
      // a shorter interval after that.
      act(() => {
        vi.advanceTimersByTime(400)
      })
      act(() => {
        vi.advanceTimersByTime(84)
      })
      fireEvent.pointerUp(button('One more'))
      act(() => {
        vi.advanceTimersByTime(1000)
      })

      expect(field('Last episode you watched')).toBe(numeral)
    } finally {
      vi.useRealTimers()
    }

    expect(field('Last episode you watched')).toHaveValue('653')
  })

  it('names the saga the number falls in, filler included', async () => {
    const user = userEvent.setup()
    renderWithProviders(
      <SagaTableContext value={loadSagas}>
        <EpisodeMark />
      </SagaTableContext>,
      { bookmark: ep(650) },
    )

    await open(user)

    const saga = await within(dialog()).findByText('Arc · Dressrosa')

    expect(saga).toBeVisible()

    await user.clear(field('Last episode you watched'))
    await user.type(field('Last episode you watched'), '750')

    expect(within(dialog()).getByText('Arc · Dressrosa · Filler')).toBeVisible()

    await user.clear(field('Last episode you watched'))
    await user.type(field('Last episode you watched'), '100')

    expect(within(dialog()).getByText('Arc · Alabasta')).toBeVisible()

    // A name that already says what it is goes without the prefix.
    await user.clear(field('Last episode you watched'))
    await user.type(field('Last episode you watched'), '900')

    expect(within(dialog()).getByText('Wano Country Saga')).toBeVisible()
  })

  it('names no season past the first on Game of Thrones, and describes the field without it', async () => {
    // Its only heading is season 1, so every later number would read
    // "Season 1"; the series leaves the line blank instead (#856).
    const seasons: SagaTable = {
      episode: [{ from: 1, name: 'Season 1' }],
      chapter: [{ from: 1, name: 'Season 1' }],
      filler: [],
    }
    const loadSeasons = vi
      .fn<() => Promise<SagaTable>>()
      .mockResolvedValue(seasons)
    const user = userEvent.setup()
    renderWithProviders(
      <SagaTableContext value={loadSeasons}>
        <EpisodeMark />
      </SagaTableContext>,
      {
        bookmark: ep(43),
        path: '/game-of-thrones/en',
        series: GAME_OF_THRONES_SERIES,
      },
    )

    await open(user)
    await settle()

    expect(within(dialog()).queryByText(/^Season 1/u)).not.toBeInTheDocument()
    // The blank line adds nothing to the field's description.
    expect(field('Last episode you watched')).toHaveAccessibleDescription(
      /^\s*From 1 to 73\.$/u,
    )
  })

  it('says nothing about validity until the field has been left', async () => {
    const user = userEvent.setup()
    renderMark()

    await open(user)
    await user.type(field('Last episode you watched'), '99999')

    expect(screen.queryByRole('alert')).not.toBeInTheDocument()

    await user.tab()

    expect(screen.getByRole('alert')).toHaveTextContent(
      'Enter a number from 1 to 1300.',
    )
    expect(field('Last episode you watched')).toHaveAttribute(
      'aria-invalid',
      'true',
    )
    expect(button('Save')).toBeDisabled()
  })

  it('forgets the bookmark and closes', async () => {
    const user = userEvent.setup()
    renderMark(ep(650))

    await open(user)
    await user.click(button('Clear bookmark'))
    await settle()

    expect(stored()).toBe('none')
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Set episode' })).toBeVisible()
  })

  it('closes without saving on Cancel', async () => {
    const user = userEvent.setup()
    renderMark(ep(650))

    await open(user)
    await user.clear(field('Last episode you watched'))
    await user.type(field('Last episode you watched'), '700')
    await user.click(button('Cancel'))
    await settle()

    expect(stored()).toBe('650')
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('closes without saving on Escape', async () => {
    const user = userEvent.setup()
    renderMark(ep(650))

    await open(user)
    await user.keyboard('{Escape}')
    await settle()

    expect(stored()).toBe('650')
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('closes without saving on a click on the backdrop', async () => {
    const user = userEvent.setup()
    renderMark(ep(650))

    const element = await open(user)
    await user.click(element)
    await settle()

    expect(stored()).toBe('650')
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('speaks the active locale', async () => {
    const user = userEvent.setup()
    renderWithProviders(<EpisodeMark />, { locale: 'it' })

    await user.click(screen.getByRole('button', { name: 'Imposta episodio' }))

    const shown = await screen.findByRole('dialog', {
      name: 'A che punto sei?',
    })

    expect(shown).toBeVisible()

    const chapter = await within(shown).findByRole('radio', {
      name: 'Capitolo',
    })

    expect(chapter).toBeInTheDocument()
  })
})

const SYNC_ID = '0f8fad5b-d9cb-469f-a165-70867728950e'
const devicesDialog = (): HTMLElement =>
  screen.getByRole('dialog', { name: 'More devices' })

describe('EpisodeMark with more devices', () => {
  beforeAll(async () => {
    await preloadBookmarkForm()
  })

  beforeEach(() => {
    document.cookie = 'zs_one-piece=; Max-Age=0; Path=/'
    vi.spyOn(globalThis, 'fetch').mockImplementation(async () => {
      await Promise.resolve()
      return Response.json({ id: SYNC_ID })
    })
  })

  it('swaps the form for the code, under a head of its own', async () => {
    const user = userEvent.setup()
    renderMark(ep(650))

    await open(user)
    await user.click(button('More devices?'))
    await screen.findByRole('img', { name: 'QR code of the link' })

    expect(devicesDialog()).toBeVisible()
    expect(
      screen.queryByRole('dialog', { name: 'Where are you up to?' }),
    ).not.toBeInTheDocument()
    expect(
      within(devicesDialog()).queryByRole('button', { name: 'Save' }),
    ).not.toBeInTheDocument()
    // The cross is still the way out, beside the way back.
    expect(
      within(devicesDialog()).getByRole('button', { name: 'Cancel' }),
    ).toBeVisible()
  })

  it('comes back to the form with the draft as it was, and the focus on the link', async () => {
    const user = userEvent.setup()
    renderMark(ep(650))

    await open(user)
    await user.clear(field('Last episode you watched'))
    await user.type(field('Last episode you watched'), '700')
    await user.click(button('More devices?'))
    await screen.findByRole('img', { name: 'QR code of the link' })
    await user.click(
      within(devicesDialog()).getByRole('button', { name: 'Back' }),
    )

    expect(dialog()).toBeVisible()
    expect(field('Last episode you watched')).toHaveValue('700')
    expect(button('More devices?')).toHaveFocus()
    expect(stored()).toBe('650')
  })

  it('closes the dialog on Disconnect, with the bookmark as it was', async () => {
    const user = userEvent.setup()
    renderMark(ep(650))

    await open(user)
    await user.click(button('More devices?'))
    await user.click(
      await screen.findByRole('button', { name: 'Disconnect this device' }),
    )
    await settle()

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(stored()).toBe('650')
  })
})
