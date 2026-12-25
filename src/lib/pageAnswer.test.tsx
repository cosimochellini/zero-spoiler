import { act, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { type ReactElement, useState } from 'react'
import { describe, expect, it, vi } from 'vitest'

import { type Bookmark, serialiseBookmark } from '~/lib/progress/episode'
import { held } from '~/test/held'
import { ep, renderWithProviders, settle } from '~/test/providers'

import { readForPage, usePageAt } from './pageAnswer'
import { type Plain, plain } from './plain'
import { useBookmark } from './progress/BookmarkContext'

interface ProbeProps {
  load: () => Promise<Plain<string>>
}

/** A page that asks on a press, and the bookmark's controls. */
function Probe({ load }: ProbeProps): ReactElement {
  const at = usePageAt()
  const { setBookmark } = useBookmark()
  const [said, setSaid] = useState('nothing')

  const ask = async (): Promise<void> => {
    try {
      setSaid(await readForPage(await load(), at))
    } catch {
      setSaid('refused')
    }
  }

  return (
    <>
      <p>{`page at "${at}"`}</p>
      <p>{said}</p>
      <button
        onClick={() => void ask()}
        type="button"
      >
        ask
      </button>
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

async function press(name: string): Promise<void> {
  await userEvent.click(screen.getByRole('button', { name }))
  await settle()
}

describe('an answer for the page on screen', () => {
  it.each<[string, Bookmark, string]>([
    ['at its bookmark', ep(10), '10'],
    ['at a chapter', { mode: 'chapter', chapter: 20 }, 'c20'],
    ['with no bookmark', null, ''],
  ])('is accepted on a page %s', async (_, bookmark, at) => {
    renderWithProviders(
      <Probe
        load={vi.fn<ProbeProps['load']>().mockResolvedValue(plain('read', at))}
      />,
      { bookmark },
    )
    await press('ask')

    expect(screen.getByText('read')).toBeInTheDocument()
  })

  it('is refused while the bookmark moves, and once it has moved back', async () => {
    const late = held(plain('later', '20'))
    const load = vi
      .fn<ProbeProps['load']>()
      .mockResolvedValueOnce(plain('later', '20'))
      .mockReturnValueOnce(late.promise)
      .mockResolvedValueOnce(plain('own', '10'))
    const { router } = renderWithProviders(<Probe load={load} />, {
      bookmark: ep(10),
    })
    const reread = held(undefined)
    vi.spyOn(router, 'invalidate').mockReturnValue(reread.promise)

    // The cookie is at 20 and the page still at 10.
    await press('20')
    await press('ask')

    expect(screen.getByText('page at "10"')).toBeInTheDocument()
    expect(screen.getByText('refused')).toBeInTheDocument()

    // Read at 20, and here only after the reader is back at 10.
    await press('ask')
    await press('10')
    await act(async () => {
      reread.release()
      await reread.promise
      late.release()
      await late.promise
    })
    await settle()

    expect(screen.getByText('page at "10"')).toBeInTheDocument()
    expect(screen.getByText('refused')).toBeInTheDocument()

    await press('ask')

    expect(screen.getByText('own')).toBeInTheDocument()
  })

  it('is asked for at the new bookmark once the move is done', async () => {
    const { router } = renderWithProviders(
      <Probe
        load={vi
          .fn<ProbeProps['load']>()
          .mockResolvedValue(plain('read', '20'))}
      />,
      { bookmark: ep(10) },
    )
    vi.spyOn(router, 'invalidate').mockResolvedValue()
    await press('20')
    await press('ask')

    expect(screen.getByText('page at "20"')).toBeInTheDocument()
    expect(screen.getByText('read')).toBeInTheDocument()
  })

  it.each<[string, Bookmark, string]>([
    ['one, on a page with none', null, '20'],
    ['none, on a page with one', ep(10), ''],
    ['the same number in the other unit', ep(10), 'c10'],
  ])('is refused when read at %s', async (_, bookmark, read) => {
    const at = bookmark === null ? '' : serialiseBookmark(bookmark)

    await expect(readForPage(plain('read', read), at)).rejects.toThrow(
      'another bookmark',
    )
  })

  it.each(['10', ''])(
    'is refused at "%s" when an older server does not say where it read it',
    async (at) => {
      await expect(readForPage(Response.json('read'), at)).rejects.toThrow(
        'another bookmark',
      )
    },
  )

  it('rejects an error page as the failed call it is', async () => {
    await expect(
      readForPage(new Response('x', { status: 502 }), '10'),
    ).rejects.toThrow('HTTP 502')
  })
})
