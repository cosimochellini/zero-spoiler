import { screen } from '@testing-library/react'
import type { ReactElement } from 'react'
import { describe, expect, it, vi } from 'vitest'

import { plain } from '~/lib/plain'
import type { Bookmark } from '~/lib/progress/episode'
import { ONE_PIECE_SERIES } from '~/lib/progress/series'
import { useDrawing } from '~/lib/view/drawings'
import type { Drawing } from '~/lib/view/records'
import { loadDrawings } from '~/server/api'
import { copyOf } from '~/server/copy.server'
import { ep, renderWithProviders } from '~/test/providers'

import { Route } from './$locale'

vi.mock(import('~/server/api'), async (importOriginal) => ({
  ...(await importOriginal()),
  loadDrawings: vi.fn<typeof loadDrawings>(),
}))

// The page inside the layout: one drawing the list left behind.
vi.mock(import('~/routes/-LocaleShell'), () => ({ LocaleShell: Page }))

const VISUAL: Drawing = { deferred: true, strokes: [], tint: 'red' }

function Page(): ReactElement {
  const { ref, strokes } = useDrawing('test-layout', VISUAL)
  return <p ref={ref}>{strokes[0]?.d ?? 'empty'}</p>
}

// Alone, the page has nothing to ask with, and stays empty.
const Layout = Route.options.component ?? Page

describe('the series layout', () => {
  // Two bookmarks, so no fixed one passes: only the server's own word does.
  it.each<[string, Bookmark]>([
    ['10', ep(10)],
    ['c20', { mode: 'chapter', chapter: 20 }],
  ])(
    'hands a drawing the bookmark it was read at, %s (#2401)',
    async (at, bookmark) => {
      vi.spyOn(Route, 'useRouteContext').mockReturnValue({
        copy: copyOf(ONE_PIECE_SERIES, 'en'),
        locale: 'en',
        series: ONE_PIECE_SERIES,
      })
      vi.mocked(loadDrawings).mockResolvedValue(
        plain({ 'test-layout': [{ d: `read at ${at}` }] }, at),
      )
      renderWithProviders(<Layout />, { bookmark })

      await expect(
        screen.findByText(`read at ${at}`),
      ).resolves.toBeInTheDocument()
    },
  )
})
