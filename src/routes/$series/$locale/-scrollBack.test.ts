import { useElementScrollRestoration } from '@tanstack/react-router'
import { renderHook, waitFor } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { useScrollToHashOnce } from './-scrollBack'

vi.mock(import('@tanstack/react-router'), async (importOriginal) => ({
  ...(await importOriginal()),
  useElementScrollRestoration: vi.fn<typeof useElementScrollRestoration>(),
}))

const ANCHOR = 'arc-water-seven-arc'

/** Each scroll, in order, with its options: jsdom lays nothing out. */
const scrolled: { how: unknown[]; shelf: HTMLElement }[] = []

/** The arc's shelf, added after the page, as the browser's network answers. */
function addShelf(): HTMLElement {
  const shelf = document.createElement('section')
  shelf.id = ANCHOR
  shelf.scrollIntoView = (...how: unknown[]): void => {
    scrolled.push({ how, shelf })
  }
  document.body.append(shelf)
  return shelf
}

/** One turn of the event loop, for the observer to have seen a change. */
async function aTurn(): Promise<void> {
  await new Promise((resolve) => {
    setTimeout(resolve, 0)
  })
}

describe('useScrollToHashOnce', () => {
  afterEach(() => {
    document.body.replaceChildren()
    scrolled.length = 0
    history.replaceState(null, '', '/')
    vi.mocked(useElementScrollRestoration).mockReset()
  })

  it('scrolls to the hash once its shelf arrives, and only once', async () => {
    history.replaceState(null, '', `/characters#${ANCHOR}`)
    renderHook(() => {
      useScrollToHashOnce()
    })

    const shelf = addShelf()
    await waitFor(() => {
      expect(scrolled).toStrictEqual([{ how: [], shelf }])
    })

    // Shelves read again after the bookmark moved are new elements.
    addShelf()
    await aTurn()

    expect(scrolled).toStrictEqual([{ how: [], shelf }])
  })

  it('leaves a restored position alone: Back and a reload', async () => {
    vi.mocked(useElementScrollRestoration).mockReturnValue({
      scrollX: 0,
      scrollY: 4000,
    })
    history.replaceState(null, '', `/characters#${ANCHOR}`)
    renderHook(() => {
      useScrollToHashOnce()
    })

    addShelf()
    await aTurn()

    expect(scrolled).toStrictEqual([])
  })

  it.each(['keydown', 'pointerdown', 'wheel'])(
    'leaves the page alone after the reader moves: %s',
    async (move) => {
      history.replaceState(null, '', `/characters#${ANCHOR}`)
      renderHook(() => {
        useScrollToHashOnce()
      })

      dispatchEvent(new Event(move))
      addShelf()
      await aTurn()

      expect(scrolled).toStrictEqual([])
    },
  )

  it('stops watching when a restore entry turns up on a later render', async () => {
    history.replaceState(null, '', `/characters#${ANCHOR}`)
    const { rerender } = renderHook(() => {
      useScrollToHashOnce()
    })

    vi.mocked(useElementScrollRestoration).mockReturnValue({
      scrollX: 0,
      scrollY: 4000,
    })
    rerender()
    addShelf()
    await aTurn()

    expect(scrolled).toStrictEqual([])
  })
})
