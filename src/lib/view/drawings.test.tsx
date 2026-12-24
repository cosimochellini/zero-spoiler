import { act, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { ReactElement } from 'react'
import { describe, expect, it, vi } from 'vitest'

import { useBookmark } from '~/lib/progress/BookmarkContext'
import type { Bookmark } from '~/lib/progress/episode'
import { ep, renderWithProviders, settle } from '~/test/providers'

import { DrawingsContext, type Load, type Loaded, useDrawing } from './drawings'
import type { Drawing } from './records'

const VISUAL: Drawing = { deferred: true, strokes: [], tint: 'red' }

interface ProbeProps {
  id: string
}

/** A drawing's box, written as its strokes, and the bookmark's controls. */
function Probe({ id }: ProbeProps): ReactElement {
  const { ref, strokes } = useDrawing(id, VISUAL)
  const { setBookmark } = useBookmark()

  return (
    <>
      <p ref={ref}>{strokes[0]?.d ?? 'empty'}</p>
      {[10, 20].map((episode) => (
        <button
          key={episode}
          onClick={() => {
            setBookmark(ep(episode))
          }}
          type="button"
        >
          {episode}
        </button>
      ))}
    </>
  )
}

/** The stroke of a drawing read at a bookmark. */
const drawnAt = (at: null | string): string => `at "${String(at)}"`

/** The answer for one id, read at `at`: its only stroke says where. */
function answer(id: string, at: null | string): Loaded {
  return { at, strokes: { [id]: [{ d: drawnAt(at) }] } }
}

interface Held<T> {
  promise: Promise<T>
  release: () => void
}

/** A step of the test that waits until it is released. */
function held<T>(value: T): Held<T> {
  const line = new EventTarget()
  const promise = new Promise<T>((resolve) => {
    line.addEventListener('release', () => {
      resolve(value)
    })
  })
  return {
    promise,
    release: () => {
      line.dispatchEvent(new Event('release'))
    },
  }
}

/** The page's bookmark, the first answer's, and the page's serialised. */
interface Case {
  own: string
  page: Bookmark
  read: null | string
}

describe('a drawing answered at another bookmark than the page’s (#2401)', () => {
  it.each<[string, Case]>([
    ['a later one', { page: ep(10), read: '20', own: '10' }],
    ['an earlier one', { page: ep(10), read: '5', own: '10' }],
    ['none, once cleared', { page: ep(10), read: '', own: '10' }],
    ['one, on a page with none', { page: null, read: '20', own: '' }],
    [
      'one an older server does not name',
      { page: ep(10), read: null, own: '10' },
    ],
  ])(
    'is not drawn, nor asked for in a loop, for %s',
    async (name, { page: bookmark, read, own }) => {
      const id = `test-${name.replaceAll(/\W+/gu, '-')}`
      const load = vi.fn<Load>().mockResolvedValueOnce(answer(id, read))
      const page = (
        <DrawingsContext value={load}>
          <Probe id={id} />
        </DrawingsContext>
      )
      const { unmount } = renderWithProviders(page, { bookmark })
      await settle()

      expect(screen.getByText('empty')).toBeInTheDocument()
      expect(load).toHaveBeenCalledExactlyOnceWith([id], 'en')

      // Near the screen again: asked for again, and drawn.
      unmount()
      load.mockResolvedValueOnce(answer(id, own))
      renderWithProviders(page, { bookmark })
      await settle()

      expect(screen.getByText(drawnAt(own))).toBeInTheDocument()
      expect(load).toHaveBeenCalledTimes(2)
    },
  )

  it('is asked for afresh after a move there and back that the page never showed', async () => {
    const user = userEvent.setup()
    const id = 'test-there-and-back'
    const late = held(answer(id, '20'))
    const load = vi
      .fn<Load>()
      .mockReturnValueOnce(late.promise)
      .mockResolvedValue(answer(id, '10'))
    const { router } = renderWithProviders(
      <DrawingsContext value={load}>
        <Probe id={id} />
      </DrawingsContext>,
      { bookmark: ep(10) },
    )
    const reread = held(undefined)
    vi.spyOn(router, 'invalidate').mockReturnValue(reread.promise)
    await settle()

    await user.click(screen.getByRole('button', { name: '20' }))
    await user.click(screen.getByRole('button', { name: '10' }))
    await settle()

    // Nothing more is asked for while the bookmark moves.
    expect(load).toHaveBeenCalledExactlyOnceWith([id], 'en')

    await act(async () => {
      reread.release()
      await reread.promise
    })
    await settle()

    expect(screen.getByText(drawnAt('10'))).toBeInTheDocument()

    // The answer from the other bookmark comes last, and changes nothing.
    await act(async () => {
      late.release()
      await late.promise
    })
    await settle()

    expect(screen.getByText(drawnAt('10'))).toBeInTheDocument()
    expect(load).toHaveBeenCalledTimes(2)
  })
})
