import { useElementScrollRestoration } from '@tanstack/react-router'
import { renderHook, waitFor } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { useScrollToHashOnce } from './-scrollBack'

vi.mock(import('@tanstack/react-router'), async (importOriginal) => ({
  ...(await importOriginal()),
  useElementScrollRestoration: vi.fn<typeof useElementScrollRestoration>(),
}))

const ANCHOR = 'arc-water-seven-arc'

/** The arc's shelf, added after the page, as the browser's network answers. */
function addShelf(): HTMLElement {
  const shelf = document.createElement('section')
  shelf.id = ANCHOR
  shelf.scrollIntoView = (): void => {
    // jsdom lays nothing out; the spy counts the calls.
  }
  vi.spyOn(shelf, 'scrollIntoView')
  document.body.append(shelf)
  return shelf
}

describe('useScrollToHashOnce', () => {
  afterEach(() => {
    document.body.replaceChildren()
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
      expect(shelf.scrollIntoView).toHaveBeenCalledExactlyOnceWith()
    })

    // Shelves read again after the bookmark moved are new elements.
    const again = addShelf()
    await new Promise((resolve) => {
      setTimeout(resolve, 0)
    })

    expect(again.scrollIntoView).not.toHaveBeenCalled()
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

    const shelf = addShelf()
    await new Promise((resolve) => {
      setTimeout(resolve, 0)
    })

    expect(shelf.scrollIntoView).not.toHaveBeenCalled()
  })
})
