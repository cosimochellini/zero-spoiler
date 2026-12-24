import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { HUNTER_X_HUNTER_SERIES, ONE_PIECE_SERIES } from '~/lib/progress/series'
import { DrawingsContext, type Load } from '~/lib/view/drawings'
import { at, searchable } from '~/test/fixtures'
import { ep, type RenderOptions, renderWithProviders } from '~/test/providers'

import { CharacterTile } from './CharacterTile'

const nami = searchable({ id: 'test-navigator', name: 'Nami', ...at(5) })

/** A page, and the bookmark the server says it read a drawing at. */
interface Page extends RenderOptions {
  read: string
}

describe('CharacterTile', () => {
  it('links an open character with their drawing and name', () => {
    const { container } = renderWithProviders(
      <ul>
        <CharacterTile
          highlight={[0, 3]}
          record={nami}
        />
      </ul>,
      { bookmark: ep(10) },
    )

    expect(screen.getByRole('link', { name: /Nami/u })).toHaveAttribute(
      'href',
      '/one-piece/en/characters/test-navigator',
    )
    expect(screen.getByText('Nam').tagName).toBe('MARK')
    expect(screen.getByText('Episode 5')).toBeVisible()
    expect(container.querySelectorAll('path').length).toBeGreaterThan(3)
  })

  it('names the drawing and the name once clicked, and only then', async () => {
    const user = userEvent.setup()
    const { container } = renderWithProviders(
      <ul>
        <CharacterTile record={nami} />
      </ul>,
      { bookmark: ep(10) },
    )

    expect(
      container.querySelector('[style*="character-test-navigator"]'),
    ).not.toBeInTheDocument()

    await user.click(screen.getByRole('link', { name: /Nami/u }))

    expect(
      container.querySelector('[style*="character-test-navigator-art"]'),
    ).toBeInTheDocument()
    expect(
      container.querySelector('[style*="character-test-navigator-name"]'),
    ).toBeInTheDocument()
  })

  it('leaves the names to the crest card of a featured character', () => {
    const { container } = renderWithProviders(
      <ul>
        <CharacterTile
          morph={false}
          record={nami}
        />
      </ul>,
      { bookmark: ep(10) },
    )

    expect(
      container.querySelector('[style*="character-test-navigator"]'),
    ).not.toBeInTheDocument()
  })

  it('asks for a deferred drawing by id and draws what comes back', async () => {
    const load = vi
      .fn<Load>()
      .mockResolvedValue({
        at: '10',
        strokes: { 'test-deferred': nami.visual.strokes },
      })
    const later = searchable({ id: 'test-deferred', name: 'Later', ...at(5) })
    const { container } = renderWithProviders(
      <DrawingsContext value={load}>
        <ul>
          <CharacterTile
            record={{
              ...later,
              visual: { strokes: [], tint: later.visual.tint, deferred: true },
            }}
          />
        </ul>
      </DrawingsContext>,
      { bookmark: ep(10) },
    )

    expect(container.querySelectorAll('path')).toHaveLength(0)

    await vi.waitFor(() => {
      expect(container.querySelectorAll('path')).toHaveLength(
        nami.visual.strokes.length,
      )
    })

    expect(load).toHaveBeenCalledExactlyOnceWith(['test-deferred'], 'en')
  })

  // `pell` is a character of One Piece and of Hunter x Hunter (#2398). Both
  // tiles ask at once, so one batch for the two would fail as well.
  it.each<[string, Page, Page]>([
    [
      'two series at one bookmark',
      { bookmark: ep(10), read: '10', series: ONE_PIECE_SERIES },
      { bookmark: ep(10), read: '10', series: HUNTER_X_HUNTER_SERIES },
    ],
    [
      'two series with no bookmark',
      { read: '', series: ONE_PIECE_SERIES },
      { read: '', series: HUNTER_X_HUNTER_SERIES },
    ],
    [
      'an episode and a chapter of one number',
      { bookmark: ep(10), read: '10' },
      { bookmark: { mode: 'chapter', chapter: 10 }, read: 'c10' },
    ],
    [
      'two languages',
      { bookmark: ep(10), locale: 'en', read: '10' },
      { bookmark: ep(10), locale: 'it', read: '10' },
    ],
  ])('keeps the drawings of one id apart in %s', async (name, ...pages) => {
    const id = `test-${name.replaceAll(' ', '-')}`
    const shared = searchable({ id, name: 'Pell', ...at(5) })
    const visual = {
      strokes: [],
      tint: shared.visual.tint,
      deferred: true as const,
    }
    const tiles = pages.map(({ read, ...page }, index) => {
      const strokes = nami.visual.strokes.slice(0, index + 1)
      const load = vi
        .fn<Load>()
        .mockResolvedValue({ at: read, strokes: { [id]: strokes } })
      const { container } = renderWithProviders(
        <DrawingsContext value={load}>
          <ul>
            <CharacterTile record={{ ...shared, visual }} />
          </ul>
        </DrawingsContext>,
        page,
      )
      return { container, load, locale: page.locale ?? 'en', strokes }
    })

    for (const { container, load, locale, strokes } of tiles) {
      await vi.waitFor(() => {
        expect(container.querySelectorAll('path')).toHaveLength(strokes.length)
      })

      expect(load).toHaveBeenCalledExactlyOnceWith([id], locale)
    }
  })

  it('asks again when a failed drawing comes near the screen again', async () => {
    type Notify = (entries: { isIntersecting: boolean }[]) => void
    // Observers still watching: a disconnected one hears nothing more.
    const watching = new Set<Notify>()
    vi.stubGlobal(
      'IntersectionObserver',
      class {
        disconnect: () => void
        observe = vi.fn<() => void>()

        constructor(notify: Notify) {
          watching.add(notify)
          this.disconnect = () => {
            watching.delete(notify)
          }
        }
      },
    )
    const near = (): void => {
      for (const notify of watching) {
        notify([{ isIntersecting: true }])
      }
    }
    const load = vi
      .fn<Load>()
      .mockRejectedValueOnce(new Error('offline'))
      .mockResolvedValue({
        at: '10',
        strokes: { 'test-retried': nami.visual.strokes },
      })
    const later = searchable({ id: 'test-retried', name: 'Later', ...at(5) })
    const { container } = renderWithProviders(
      <DrawingsContext value={load}>
        <ul>
          <CharacterTile
            record={{
              ...later,
              visual: { strokes: [], tint: later.visual.tint, deferred: true },
            }}
          />
        </ul>
      </DrawingsContext>,
      { bookmark: ep(10) },
    )

    near()
    await vi.waitFor(() => {
      expect(load).toHaveBeenCalledExactlyOnceWith(['test-retried'], 'en')
    })

    expect(container.querySelectorAll('path')).toHaveLength(0)

    near()
    await vi.waitFor(() => {
      expect(container.querySelectorAll('path')).toHaveLength(
        nami.visual.strokes.length,
      )
    })

    expect(load).toHaveBeenCalledTimes(2)

    vi.unstubAllGlobals()
  })
})
