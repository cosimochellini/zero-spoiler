import { act, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { type ReactElement, useState } from 'react'
import { describe, expect, it, vi } from 'vitest'

import { plain } from '~/lib/plain'
import type { Bookmark } from '~/lib/progress/episode'
import { chronicle, story } from '~/test/fixtures'
import { held } from '~/test/held'
import { ep, renderWithProviders, settle } from '~/test/providers'

import { CharacterChronicle, type LoadRest } from './CharacterChronicle'

/**
 * The ledger, the marks and the links. Which story the reader has reached is
 * decided on the server now, and is asserted there:
 * `src/server/archive/chronicle.test.ts`.
 */
describe('CharacterChronicle', () => {
  it('lists every story it is given, in the order it is given them', () => {
    // The server sends them latest first; the component does not re-sort.
    renderWithProviders(
      <CharacterChronicle
        chronicle={chronicle([
          story({ revealedAtEpisode: 45, title: 'The first poster' }),
          story({ revealedAtEpisode: 1, title: 'A boy in a barrel' }),
        ])}
      />,
    )

    const titles = screen.getAllByRole('heading', { level: 3 })

    expect(titles.map((title) => title.textContent)).toStrictEqual([
      'The first poster',
      'A boy in a barrel',
    ])
    expect(screen.getByText('Episode 1')).toBeInTheDocument()
    expect(screen.getByText('Episode 45')).toBeInTheDocument()
  })

  it('links a name in a story to the character’s own page', () => {
    renderWithProviders(
      <CharacterChronicle
        chronicle={chronicle([
          story({
            body: [
              { kind: 'text', text: 'He frees ' },
              { kind: 'link', id: 'roronoa-zoro', name: 'Zoro' },
              { kind: 'text', text: ' from the post.' },
            ],
          }),
        ])}
      />,
    )

    const link = screen.getByRole('link', { name: 'Zoro' })

    expect(link).toHaveAttribute(
      'href',
      '/one-piece/en/characters/roronoa-zoro',
    )
    expect(screen.getByText(/from the post/u)).toBeInTheDocument()
  })

  it('says the episode in Italian', () => {
    renderWithProviders(
      <CharacterChronicle
        chronicle={chronicle([story({ revealedAtEpisode: 130 })])}
      />,
      { locale: 'it' },
    )

    expect(screen.getByText('Episodio 130')).toBeInTheDocument()
  })

  it('draws nothing at all when no story has been reached', () => {
    const { container } = renderWithProviders(
      <CharacterChronicle chronicle={chronicle()} />,
    )

    // Not an empty list either: a heading over nothing would say that
    // stories are coming, which is itself the spoiler.
    expect(container).toBeEmptyDOMElement()
  })

  it('marks each story in the unit the reader counts in', () => {
    const entry = story({ revealedAtEpisode: 130, revealedAtChapter: 218 })

    renderWithProviders(<CharacterChronicle chronicle={chronicle([entry])} />, {
      bookmark: { mode: 'chapter', chapter: 400 },
    })

    expect(screen.getByText('Chapter 218')).toBeInTheDocument()
    expect(screen.queryByText(/Episode/u)).not.toBeInTheDocument()
  })

  it('has no button when nothing waits', () => {
    renderWithProviders(
      <CharacterChronicle
        chronicle={chronicle([story({ title: 'One' })])}
        loadRest={vi.fn<LoadRest>()}
      />,
    )

    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })

  it('loads the older stories on the click, after the others', async () => {
    const loadRest = vi
      .fn<LoadRest>()
      .mockResolvedValue(
        plain([story({ revealedAtEpisode: 1, title: 'Older' })], ''),
      )
    const user = userEvent.setup()
    renderWithProviders(
      <CharacterChronicle
        chronicle={chronicle(
          [story({ revealedAtEpisode: 45, title: 'Newer' })],
          1,
        )}
        loadRest={loadRest}
      />,
    )

    await user.click(screen.getByRole('button', { name: 'Show more' }))

    await screen.findByText('Older')

    expect(
      screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent),
    ).toStrictEqual(['Newer', 'Older'])

    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })

  it('says so and keeps the button when the stories do not come', async () => {
    const user = userEvent.setup()
    renderWithProviders(
      <CharacterChronicle
        chronicle={chronicle([story({ title: 'Newer' })], 2)}
        loadRest={vi.fn<LoadRest>().mockRejectedValue(new Error('offline'))}
      />,
    )

    await user.click(screen.getByRole('button', { name: 'Show more' }))

    await screen.findByRole('alert')

    expect(screen.getByRole('button', { name: 'Show more' })).toBeEnabled()
  })

  it.each<[string, Bookmark, Response]>([
    ['a later one', ep(10), plain([story({ title: 'Dropped' })], '20')],
    ['one, on a page with none', null, plain([story()], '20')],
    ['one an older server does not name', ep(10), Response.json([story()])],
  ])(
    'draws no story read at another bookmark, %s, and the button works again (#2405)',
    async (_, bookmark, first) => {
      const user = userEvent.setup()
      const loadRest = vi
        .fn<LoadRest>()
        .mockResolvedValueOnce(first)
        .mockResolvedValueOnce(
          plain([story({ title: 'Own' })], bookmark === null ? '' : '10'),
        )
      renderWithProviders(
        <CharacterChronicle
          chronicle={chronicle([story({ title: 'Newer' })], 1)}
          loadRest={loadRest}
        />,
        { bookmark },
      )
      await user.click(screen.getByRole('button', { name: 'Show more' }))

      await expect(screen.findByRole('alert')).resolves.toBeInTheDocument()
      expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(1)

      await user.click(screen.getByRole('button', { name: 'Show more' }))

      await expect(screen.findByText('Own')).resolves.toBeInTheDocument()
      expect(screen.queryByRole('alert')).not.toBeInTheDocument()
    },
  )

  it('leaves a press, and its late answer, with the page it was made on (#2405)', async () => {
    const user = userEvent.setup()
    const late = held(plain([story({ title: 'Dropped' })], '20'))
    const own = held(plain([story({ title: 'Own' })], '10'))
    const loadRest = vi
      .fn<LoadRest>()
      .mockReturnValueOnce(late.promise)
      .mockReturnValueOnce(own.promise)
    renderWithProviders(<Reread loadRest={loadRest} />, { bookmark: ep(10) })
    const more = (): HTMLElement =>
      screen.getByRole('button', { name: 'Show more' })

    await user.click(more())

    expect(more()).toBeDisabled()

    await user.click(screen.getByRole('button', { name: 'read again' }))

    expect(more()).toBeEnabled()

    // The old answer lands under a newer press, and changes nothing.
    await user.click(more())
    await act(async () => {
      late.release()
      await late.promise
    })
    await settle()

    expect(more()).toBeDisabled()
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()

    await act(async () => {
      own.release()
      await own.promise
    })
    await settle()

    expect(screen.getByText('Own')).toBeInTheDocument()
    expect(screen.queryByText('Dropped')).not.toBeInTheDocument()
  })
})

interface RereadProps {
  loadRest: LoadRest
}

/** A page whose records can be read again, as a move does. */
function Reread({ loadRest }: RereadProps): ReactElement {
  const [shown, setShown] = useState(() => chronicle([story()], 1))

  return (
    <>
      <button
        onClick={() => {
          setShown(chronicle([story()], 1))
        }}
        type="button"
      >
        read again
      </button>
      <CharacterChronicle
        chronicle={shown}
        loadRest={loadRest}
      />
    </>
  )
}
