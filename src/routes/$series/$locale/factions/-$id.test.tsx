import { screen, within } from '@testing-library/react'
import type { ReactElement } from 'react'
import { describe, expect, it } from 'vitest'

import { type Locale, LOCALES } from '~/i18n/locales'
import type { Bookmark } from '~/lib/progress/episode'
import { factionBands, factionPage } from '~/server/archive/factions.server'
import { readerFor } from '~/server/archive/reader.server'
import { FACTION_ARCHIVE, FAMILY, TROUPE } from '~/test/factions'
import { ep, renderUnderSeries } from '~/test/providers'

import { FactionBands } from './-$id.bands'
import { FactionStage } from './-$id.stage'

/** A faction's page (#2005) drawn from the fixture: no series files one yet. */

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

  it('draws no band, no heading and no fog for a faction with no member', async () => {
    await draw(FAMILY.id, 40)

    expect(headings()).toStrictEqual(['Zoldyck family'])
    expect(screen.queryByRole('link')).not.toBeInTheDocument()
    expect(screen.queryByText(/later in the story/u)).not.toBeInTheDocument()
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
