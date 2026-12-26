import { screen, within } from '@testing-library/react'
import type { ReactElement } from 'react'
import { describe, expect, it } from 'vitest'

import { type Locale, LOCALES } from '~/i18n/locales'
import type { Bookmark } from '~/lib/progress/episode'
import { ONE_PIECE_SERIES } from '~/lib/progress/series'
import { factionBands, factionPage } from '~/server/archive/factions.server'
import { readerFor } from '~/server/archive/reader.server'
import { FACTION_ARCHIVE, FAMILY, TROUPE } from '~/test/factions'
import { character, coveredRecord } from '~/test/fixtures'
import { ep, renderUnderSeries } from '~/test/providers'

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

  it.each([
    { locale: 'en', nobody: 'No members to show at this point of the story.' },
    {
      locale: 'it',
      nobody: 'Nessun membro da mostrare a questo punto della storia.',
    },
  ] as const)(
    'says nobody is listed on One Piece’s page, to a bookmark alone ($locale)',
    async ({ locale, nobody }) => {
      const isSaid = async (
        bands: Partial<FactionBandsProps['bands']>,
        bookmark: Bookmark = ep(300),
      ): Promise<boolean> => {
        const { unmount } = await renderUnderSeries(
          <FactionBands
            bands={{ covered: [], current: [], former: [], ...bands }}
            id="five-elders"
          />,
          {
            bookmark,
            locale,
            path: `/one-piece/${locale}/factions/five-elders`,
            series: ONE_PIECE_SERIES,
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
    // The line that says so is One Piece's alone (#2008).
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
