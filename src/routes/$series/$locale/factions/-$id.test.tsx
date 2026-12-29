import { screen, within } from '@testing-library/react'
import type { ReactElement } from 'react'
import { describe, expect, it } from 'vitest'

import type { PowerBody } from '~/data/features'
import type { SeriesArchive } from '~/data/types'
import { type Locale, LOCALES } from '~/i18n/locales'
import type { Bookmark } from '~/lib/progress/episode'
import { GAME_OF_THRONES_SERIES, ONE_PIECE_SERIES } from '~/lib/progress/series'
import { factionBands, factionPage } from '~/server/archive/factions.server'
import { readerFor } from '~/server/archive/reader.server'
import { FACTION_ARCHIVE, FAMILY, TROUPE } from '~/test/factions'
import { character, coveredRecord } from '~/test/fixtures'
import { ep, renderUnderSeries } from '~/test/providers'
import { loadedSeries } from '~/test/series'

import { FactionBands, type FactionBandsProps } from './-$id.bands'
import { FactionStage } from './-$id.stage'

/** A faction's page (#2005) drawn from the fixture, which shows every band. */

/** What a page is drawn from. */
interface PageAsk {
  bookmark: Bookmark
  id: string
  locale: Locale
}

/** The stage and the bands of a faction's page, as the route sets them. */
function Page({ bookmark, id, locale }: PageAsk): null | ReactElement {
  const r = readerFor(FACTION_ARCHIVE, bookmark, locale)
  const page = factionPage(id, r)
  const bands = factionBands(id, r)

  return page === undefined ? null : (
      <main>
        <FactionStage slot={page.detail.slot} />
        {bands === undefined ? null : (
          <FactionBands
            bands={bands}
            id={id}
          />
        )}
      </main>
    )
}

async function draw(
  id: string,
  episode: number,
  locale: Locale = 'en',
): Promise<ReturnType<typeof renderUnderSeries>> {
  const bookmark = ep(episode)
  return renderUnderSeries(
    <Page
      bookmark={bookmark}
      id={id}
      locale={locale}
    />,
    {
      bookmark,
      locale,
      path: `/hunter-x-hunter/${locale}/factions/${id}`,
      series: FACTION_ARCHIVE.series,
    },
  )
}

/** The one block that stands for the covered members. */
const FOG = { en: /later in the story/u, it: /più avanti/u }

const headings = (): (null | string)[] =>
  screen.getAllByRole('heading').map(({ textContent }) => textContent)

describe('a faction’s page', () => {
  it.each([
    {
      locale: 'en',
      bands: ['6 Members', '1 Former member'],
      ranks: 'Who holds its ranks →',
    },
    {
      locale: 'it',
      bands: ['6 Membri', '1 Ex membro'],
      ranks: 'Chi ricopre le sue cariche →',
    },
  ] as const)(
    'lists the members, the former ones and the fog, and links the ranks ($locale)',
    async ({ bands, locale, ranks }) => {
      // 'leaver' has left at 25; the first two to die do at 28.
      await draw(TROUPE.id, 27, locale)

      expect(headings()).toStrictEqual([TROUPE.name[locale], ...bands])
      expect(screen.getByText(FOG[locale])).toBeVisible()
      expect(screen.getByRole('link', { name: ranks })).toHaveAttribute(
        'href',
        `/hunter-x-hunter/${locale}/ranks#ranks-phantom-troupe`,
      )
      expect(
        within(screen.getByRole('region', { name: bands[0] })).getAllByRole(
          'link',
        )[0],
      ).toHaveAttribute('href', `/hunter-x-hunter/${locale}/characters/joiner`)
    },
  )

  // One Piece's (#2008) and Game of Thrones' (#2032): the Iron Bank lists
  // nobody at any point.
  it.each(
    [
      { series: ONE_PIECE_SERIES, id: 'five-elders' },
      { series: GAME_OF_THRONES_SERIES, id: 'iron-bank' },
    ].flatMap(({ id, series }) =>
      (
        [
          {
            locale: 'en',
            nobody: 'No members to show at this point of the story.',
          },
          {
            locale: 'it',
            nobody: 'Nessun membro da mostrare a questo punto della storia.',
          },
        ] as const
      ).map((words) => ({ ...words, id, series, slug: series.slug })),
    ),
  )(
    'says nobody is listed on $slug’s page, to a bookmark alone ($locale)',
    async ({ id, locale, nobody, series }) => {
      const isSaid = async (
        bands: Partial<FactionBandsProps['bands']>,
        bookmark: Bookmark = ep(300),
      ): Promise<boolean> => {
        const { unmount } = await renderUnderSeries(
          <FactionBands
            bands={{ covered: [], current: [], former: [], ...bands }}
            id={id}
          />,
          {
            bookmark,
            locale,
            path: `/${series.slug}/${locale}/factions/${id}`,
            series,
          },
        )
        const said = screen.queryByText(nobody) !== null
        unmount()
        return said
      }

      await expect(isSaid({})).resolves.toBe(true)
      // With no bookmark the banner is enough.
      await expect(isSaid({}, null)).resolves.toBe(false)
      await expect(isSaid({ current: [character()] })).resolves.toBe(false)
      await expect(isSaid({ former: [character()] })).resolves.toBe(false)
      await expect(
        isSaid({ covered: [coveredRecord(), coveredRecord()] }),
      ).resolves.toBe(false)
    },
  )

  it('draws no band, no heading and no fog for a faction with no member', async () => {
    await draw(FAMILY.id, 40)

    expect(headings()).toStrictEqual(['Zoldyck family'])
    expect(screen.queryByRole('link')).not.toBeInTheDocument()
    expect(screen.queryByText(/later in the story/u)).not.toBeInTheDocument()
    // The line that says so is One Piece's and Game of Thrones' (#2008, #2032).
    expect(screen.queryByText(/No members/u)).not.toBeInTheDocument()
  })

  it.each(LOCALES)(
    'keeps a covered faction’s name off the page (%s)',
    async (locale) => {
      const { container } = await draw(FAMILY.id, 39, locale)

      expect(container.outerHTML).not.toContain(FAMILY.name[locale])
      expect(container.outerHTML).not.toContain(FAMILY.id)
      expect(screen.getByRole('button')).toBeVisible()
    },
  )
})

/**
 * A fixture Kingsguard body on Game of Thrones' own archive (#2505): Jaime
 * Lannister holds its one seat from the Kingsguard's gate, in both media.
 */
const KINGSGUARD: PowerBody = {
  id: 'kingsguard',
  kind: 'council',
  revealedAtEpisode: 1,
  revealedAtChapter: 5,
  description: [
    {
      episode: 1,
      chapter: 5,
      value: {
        en: 'Fixture body of the Kingsguard. A fixture text long enough to pass the floor on length.',
        it: 'Gruppo di prova della Guardia reale. Un testo di prova abbastanza lungo da superare il minimo.',
      },
    },
  ],
  seats: [
    {
      told: { revealedAtEpisode: 1, revealedAtChapter: 5 },
      title: { en: 'Fixture Sword', it: 'Spada di prova' },
      holders: [{ episode: 1, chapter: 5, value: 'jaime-lannister' }],
    },
  ],
}

const THRONES_ARCHIVE: SeriesArchive = (() => {
  const { archive } = loadedSeries('game-of-thrones')

  return {
    ...archive,
    features: { ...archive.features, power: { bodies: [KINGSGUARD] } },
  }
})()

describe('a Game of Thrones faction’s page', () => {
  it.each([
    { locale: 'en', bookmark: ep(25), ranks: 'Who holds its ranks →' },
    {
      locale: 'it',
      bookmark: { mode: 'chapter', chapter: 100 },
      ranks: 'Chi ricopre le sue cariche →',
    },
  ] as const)(
    'links its body on the ranks page in its own words ($locale, $bookmark.mode)',
    async ({ bookmark, locale, ranks }) => {
      const bands = factionBands(
        'kingsguard',
        readerFor(THRONES_ARCHIVE, bookmark, locale),
      )

      expect(bands?.ranks).toBe(true)

      await renderUnderSeries(
        <FactionBands
          bands={bands ?? { covered: [], current: [], former: [] }}
          id="kingsguard"
        />,
        {
          bookmark,
          locale,
          path: `/game-of-thrones/${locale}/factions/kingsguard`,
          series: GAME_OF_THRONES_SERIES,
        },
      )

      expect(screen.getByRole('link', { name: ranks })).toHaveAttribute(
        'href',
        `/game-of-thrones/${locale}/ranks#ranks-kingsguard`,
      )
    },
  )
})
