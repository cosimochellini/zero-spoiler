import { RouterProvider } from '@tanstack/react-router'
import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { ReactElement } from 'react'
import { describe, expect, it, vi } from 'vitest'

import { plain } from '~/lib/plain'
import { useBookmark } from '~/lib/progress/BookmarkContext'
import { ONE_PIECE_SERIES } from '~/lib/progress/series'
import { loadArcStories, loadChronicleRest } from '~/server/api'
import { arcBands, arcPage } from '~/server/archive/arcs.server'
import { opCharacterPage, opReaderFor } from '~/test/archive'
import { story } from '~/test/fixtures'
import { held } from '~/test/held'
import { awaited, ep, seriesRouter, settle } from '~/test/providers'

import { Route as ArcRoute } from './arcs/$id'
import { Route as CharacterRoute } from './characters/$id'

vi.mock(import('~/server/api'), async (importOriginal) => ({
  ...(await importOriginal()),
  loadArcStories: vi.fn<typeof loadArcStories>(),
  loadChronicleRest: vi.fn<typeof loadChronicleRest>(),
}))

const ARC = 'alabasta'
const CHARACTER = 'monkey-d-luffy'
const HERE = ep(300)

interface MovingProps {
  of: typeof CharacterRoute.options.component
}

/** The page inside the series, and the bookmark's controls. */
function Moving({ of: Page }: MovingProps): ReactElement {
  const { setBookmark } = useBookmark()

  return (
    <>
      {[300, 400].map((episode) => (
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
      {Page === undefined ? null : <Page />}
    </>
  )
}

/** The two pages' loader data, as the server sends it at 300. */
function served(): void {
  const r = opReaderFor(HERE, 'en')
  const character = opCharacterPage(CHARACTER, HERE, 'en')
  const arc = arcPage(ARC, r)
  if (character === undefined || arc === undefined) {
    throw new Error('A record of the test is gone')
  }

  vi.spyOn(CharacterRoute, 'useParams').mockReturnValue({ id: CHARACTER })
  vi.spyOn(CharacterRoute, 'useLoaderData').mockReturnValue({
    ...character,
    relationships: Promise.resolve([]),
  })
  vi.spyOn(ArcRoute, 'useParams').mockReturnValue({ id: ARC })
  vi.spyOn(ArcRoute, 'useLoaderData').mockReturnValue({
    ...arc,
    bands: arcBands(ARC, r) ?? null,
  })
}

describe('"Show more" pressed while the bookmark moves (#2405)', () => {
  it.each([
    ['a character’s page', CharacterRoute, loadChronicleRest],
    ['an arc’s page', ArcRoute, loadArcStories],
  ])(
    'draws no later story on %s, and works once moved back',
    async (_, route, load) => {
      served()
      vi.mocked(load)
        .mockResolvedValueOnce(
          plain([{ ...story({ title: 'Too late' }), subjects: [] }], '400'),
        )
        .mockResolvedValueOnce(
          plain([{ ...story({ title: 'In time' }), subjects: [] }], '300'),
        )
      const router = await seriesRouter(
        <Moving of={route.options.component} />,
        { bookmark: HERE, path: '/one-piece/en/x', series: ONE_PIECE_SERIES },
      )
      const reread = held(undefined)
      vi.spyOn(router, 'invalidate').mockReturnValue(reread.promise)
      const user = userEvent.setup()
      const press = async (name: string): Promise<void> => {
        await user.click(screen.getByRole('button', { name }))
        await settle()
      }
      await awaited(() => render(<RouterProvider router={router} />))
      await settle()

      await press('400')
      await press('Show more')

      expect(load).toHaveBeenCalledTimes(1)
      expect(screen.queryByText('Too late')).not.toBeInTheDocument()

      await press('300')
      await act(async () => {
        reread.release()
        await reread.promise
      })
      await settle()

      expect(screen.queryByText('Too late')).not.toBeInTheDocument()

      await press('Show more')

      expect(screen.getByText('In time')).toBeInTheDocument()
    },
  )
})
