import { act, fireEvent, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { type ReactElement, useState } from 'react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { useBookmark } from '~/lib/progress/BookmarkContext'
import type { Bookmark } from '~/lib/progress/episode'
import { HUNTER_X_HUNTER_SERIES } from '~/lib/progress/series'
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

type Notify = (entries: { isIntersecting: boolean }[]) => void

/** The boxes being watched, and how to tell each it is near the screen. */
const watched = new Map<Element, Notify>()

/** Brings the box of one drawing near the screen. */
function near(id: string): void {
  watched.get(screen.getByTestId(id))?.([{ isIntersecting: true }])
}

/** The ids of a list, in page order: `test-<list>-0` and on. */
function idsOf(list: string, count: number): string[] {
  return Array.from({ length: count }, (_, at) => `test-${list}-${String(at)}`)
}

/** Every id with the same stroke, read at `at`. */
function answers(at: string): Load {
  return async (ids) => {
    await Promise.resolve()
    return {
      at,
      strokes: Object.fromEntries(ids.map((id) => [id, [{ d: drawnAt(at) }]])),
    }
  }
}

function Box({ id }: ProbeProps): ReactElement {
  const { ref, strokes } = useDrawing(id, VISUAL)

  return (
    <li
      data-testid={id}
      ref={ref}
    >
      {strokes[0]?.d ?? 'empty'}
    </li>
  )
}

interface ListProps {
  ids: string[]
  /** What stays once the reader filters the list. */
  kept?: string[]
  load: Load
}

/** A list of deferred drawings, a filter, and a button to move to 20. */
function List({ ids, kept = ids, load }: ListProps): ReactElement {
  const [shown, setShown] = useState(ids)
  const { setBookmark } = useBookmark()

  return (
    <DrawingsContext value={load}>
      <button
        onClick={() => {
          setShown(kept)
        }}
        type="button"
      >
        filter
      </button>
      <button
        onClick={() => {
          setBookmark(ep(20))
        }}
        type="button"
      >
        move
      </button>
      <ul>
        {shown.map((id) => (
          <Box
            key={id}
            id={id}
          />
        ))}
      </ul>
    </DrawingsContext>
  )
}

/** The ids of each request, in list order. */
const asks = (
  load: ReturnType<typeof vi.fn<Load>>,
  ids: string[],
): string[][] =>
  load.mock.calls.map(([sent]) => ids.filter((id) => sent.includes(id)))

describe('the group a drawing is asked for in (#2393)', () => {
  beforeEach(() => {
    vi.stubGlobal(
      'IntersectionObserver',
      class {
        box: Element | undefined
        notify: Notify

        constructor(notify: Notify) {
          this.notify = notify
        }

        disconnect(): void {
          if (this.box !== undefined) {
            watched.delete(this.box)
          }
        }

        observe(box: Element): void {
          this.box = box
          watched.set(box, this.notify)
        }
      },
    )
  })

  afterEach(() => {
    vi.unstubAllGlobals()
    watched.clear()
  })

  it('takes the sixteen nearest, down the list and back up, none twice', async () => {
    const ids = idsOf('nearest', 40)
    const load = vi.fn<Load>().mockImplementation(answers('10'))
    renderWithProviders(
      <List
        ids={ids}
        load={load}
      />,
      { bookmark: ep(10) },
    )
    await settle()

    expect(load).not.toHaveBeenCalled()

    // From the middle: 20, and those round it.
    near('test-nearest-20')
    await settle()

    // One already asked for asks for nothing.
    near('test-nearest-25')
    await settle()

    // Then on up the list: the nearest still waiting are on both sides.
    near('test-nearest-12')
    await settle()
    near('test-nearest-4')
    await settle()

    expect(asks(load, ids)).toStrictEqual([
      ids.slice(13, 29),
      [...ids.slice(5, 13), ...ids.slice(29, 37)],
      [...ids.slice(0, 5), ...ids.slice(37, 40)],
    ])
    expect(load.mock.calls.flatMap(([sent]) => sent)).toHaveLength(40)
    expect(screen.queryByText('empty')).not.toBeInTheDocument()
  })

  it('adds nothing to a request that is already as large', async () => {
    const ids = idsOf('large', 30)
    const load = vi.fn<Load>().mockImplementation(answers('10'))
    renderWithProviders(
      <List
        ids={ids}
        load={load}
      />,
      { bookmark: ep(10) },
    )
    for (const id of ids.slice(0, 18)) {
      near(id)
    }
    await settle()

    expect(asks(load, ids)).toStrictEqual([ids.slice(0, 18)])
  })

  it('never joins another series or another bookmark', async () => {
    const lists = [
      { ids: idsOf('own', 3), options: { bookmark: ep(10) }, read: '10' },
      {
        ids: idsOf('series', 3),
        options: { bookmark: ep(10), series: HUNTER_X_HUNTER_SERIES },
        read: '10',
      },
      { ids: idsOf('bookmark', 3), options: { bookmark: ep(20) }, read: '20' },
    ].map(({ ids, options, read }) => {
      const load = vi.fn<Load>().mockImplementation(answers(read))
      renderWithProviders(
        <List
          ids={ids}
          load={load}
        />,
        options,
      )
      return { ids, load }
    })

    for (const { ids, load } of lists) {
      near(ids[1] ?? '')
      await settle()

      expect(asks(load, ids)).toStrictEqual([ids])
      expect(load.mock.calls.flatMap(([sent]) => sent)).toHaveLength(3)
    }
  })

  it('leaves out the tiles a filter took off the page', async () => {
    const ids = idsOf('filtered', 12)
    const kept = ids.filter((_, at) => at % 3 === 0)
    const load = vi.fn<Load>().mockImplementation(answers('10'))
    renderWithProviders(
      <List
        ids={ids}
        kept={kept}
        load={load}
      />,
      { bookmark: ep(10) },
    )
    fireEvent.click(screen.getByRole('button', { name: 'filter' }))
    near('test-filtered-6')
    await settle()

    expect(asks(load, ids)).toStrictEqual([kept])
  })

  it('leaves out the tiles of a page the reader left', async () => {
    const load = vi.fn<Load>().mockImplementation(answers('10'))
    const { unmount } = renderWithProviders(
      <List
        ids={idsOf('left', 5)}
        load={load}
      />,
      { bookmark: ep(10) },
    )
    unmount()
    const ids = idsOf('next', 5)
    renderWithProviders(
      <List
        ids={ids}
        load={load}
      />,
      { bookmark: ep(10) },
    )
    near('test-next-2')
    await settle()

    expect(asks(load, ids)).toStrictEqual([ids])
    expect(load.mock.calls.flatMap(([sent]) => sent)).toHaveLength(5)
  })

  it('groups nothing while the bookmark moves', async () => {
    const ids = idsOf('moving', 5)
    const load = vi.fn<Load>().mockImplementation(answers('10'))
    const { router } = renderWithProviders(
      <List
        ids={ids}
        load={load}
      />,
      { bookmark: ep(10) },
    )
    const reread = held(undefined)
    vi.spyOn(router, 'invalidate').mockReturnValue(reread.promise)

    // Asked for just before the move, and sent once it has begun.
    near('test-moving-2')
    fireEvent.click(screen.getByRole('button', { name: 'move' }))
    await settle()

    expect(load).toHaveBeenCalledExactlyOnceWith(['test-moving-2'], 'en')
  })

  it.each<[string, Load]>([
    ['failed', vi.fn<Load>().mockRejectedValue(new Error('offline'))],
    ['was read at another bookmark', answers('20')],
  ])('asks for the whole group again when it %s', async (name, first) => {
    const ids = idsOf(name.replaceAll(' ', '-'), 5)
    const load = vi
      .fn<Load>()
      .mockImplementationOnce(first)
      .mockImplementation(answers('10'))
    renderWithProviders(
      <List
        ids={ids}
        load={load}
      />,
      { bookmark: ep(10) },
    )
    near(ids[0] ?? '')
    await settle()

    // Dropped, and nothing asked for until a tile is near again.
    expect(screen.getAllByText('empty')).toHaveLength(5)
    expect(load).toHaveBeenCalledTimes(1)

    near(ids[4] ?? '')
    await settle()

    expect(asks(load, ids)).toStrictEqual([ids, ids])
    expect(screen.queryByText('empty')).not.toBeInTheDocument()
  })
})
