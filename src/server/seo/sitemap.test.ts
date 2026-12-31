import { byString } from 'sort-es'
import { describe, expect, it } from 'vitest'

import { loadMapWorld } from '~/components/maps'
import { arcTableOf } from '~/data/arcs'
import { SERIES } from '~/data/series'
import { characters } from '~/data/series/one-piece/characters'
import { fruits } from '~/data/series/one-piece/fruits'
import { places, ships } from '~/data/series/one-piece/places'
import { SITE_ORIGIN } from '~/lib/seo/site'
import { readerAt } from '~/server/archive/endpoint.server'
import { regionPage } from '~/server/archive/regionPage.server'
import { loadedSeries } from '~/test/series'

import { hasRegionPages, regionPagesOf, sitemapXml } from './sitemap.server'

/** The series filed but not open: none once every series has opened. */
const CLOSED = SERIES.filter(({ open }) => !open)

/** One Piece's indexes: its home, characters, fruits, places, filler, ranks, arcs and factions. */
const SECTION_COUNT = 8
/** One Piece's factions, the two the manga alone names among them (#2008). */
const FACTION_COUNT = 115
const LOCALE_COUNT = 2

const document = await sitemapXml()

/**
 * The pins: every region of Game of Thrones' map with a page (#1921), and
 * the episode and the chapter of the first place filed under it, the same
 * snapshot as `REGION_PINS` in `regionPage.test.ts`. A region's page is
 * listed when both are inside the demo (`THRONES_DEMO`), where a page with
 * no bookmark is drawn; the sea has no page.
 */
const THRONES_REGIONS = [
  { region: 'beyond-the-wall', episode: 1, chapter: 1 },
  { region: 'the-north', episode: 1, chapter: 2 },
  { region: 'the-westerlands', episode: 1, chapter: 3 },
  { region: 'essos', episode: 1, chapter: 3 },
  { region: 'the-crownlands', episode: 1, chapter: 4 },
  { region: 'the-riverlands', episode: 2, chapter: 3 },
  { region: 'the-reach', episode: 3, chapter: 22 },
  { region: 'the-vale', episode: 4, chapter: 14 },
  { region: 'the-iron-islands', episode: 4, chapter: 25 },
  { region: 'the-stormlands', episode: 13, chapter: 96 },
  { region: 'dorne', episode: 31, chapter: 197 },
] as const

/** Game of Thrones' demo: its first season, and the first book's end. */
const THRONES_DEMO = { episode: 10, chapter: 73 } as const

/**
 * A point past every gate in one unit, so a page drawn there is held back
 * by the other unit alone.
 */
const PAST = Number.MAX_SAFE_INTEGER

/**
 * The four edges of each pinned region, one unit at a time: open at its
 * first place's episode or chapter, closed one before it. A rule that reads
 * one unit only, or `<` for `<=`, fails one of them.
 */
const REGION_EDGES = THRONES_REGIONS.flatMap(
  ({ region, episode, chapter }) =>
    [
      {
        region,
        unit: 'episode',
        at: episode,
        opens: true,
        episode,
        chapter: PAST,
      },
      {
        region,
        unit: 'episode',
        at: episode - 1,
        opens: false,
        episode: episode - 1,
        chapter: PAST,
      },
      {
        region,
        unit: 'chapter',
        at: chapter,
        opens: true,
        episode: PAST,
        chapter,
      },
      {
        region,
        unit: 'chapter',
        at: chapter - 1,
        opens: false,
        episode: PAST,
        chapter: chapter - 1,
      },
    ] as const,
)

const REGION_ADDRESS = /\/places\/regions\/(?<region>[^/<]+)$/u

/** Every region word Game of Thrones' places carry. */
function thronesRegionWords(): string[] {
  const { archive } = loadedSeries('game-of-thrones')
  return [
    ...new Set(
      archive.places.flatMap(
        (place) => archive.placeDossierOf(place)?.region ?? [],
      ),
    ),
  ]
}

/** The region words whose page opens with no bookmark, as `loadRegion` draws it. */
function regionsOpenToVisitor(locale: 'en' | 'it'): Set<string> {
  const { archive } = loadedSeries('game-of-thrones')
  return new Set(
    thronesRegionWords().filter(
      (id) =>
        regionPage(
          id,
          readerAt('list', archive, { bookmark: null, id, locale }),
        ) !== null,
    ),
  )
}

/** The pinned regions whose first place is inside the demo in both units. */
function pinnedInDemo(): string[] {
  const inside: string[] = []
  for (const { region, episode, chapter } of THRONES_REGIONS) {
    if (episode <= THRONES_DEMO.episode && chapter <= THRONES_DEMO.chapter) {
      inside.push(region)
    }
  }
  return inside
}

/** Region words neither pinned nor the sea. */
function unpinnedRegions(): string[] {
  const pinned = new Set<string>(THRONES_REGIONS.map(({ region }) => region))
  return thronesRegionWords().filter(
    (word) => word !== 'the-seas' && !pinned.has(word),
  )
}

const LOCATION = /<loc>(?<url>[^<]+)<\/loc>/gu

function locations(): string[] {
  return Array.from(
    document.matchAll(LOCATION),
    (match) => match.groups?.['url'] ?? '',
  )
}

/** The region pages the sitemap lists for a series in a locale. */
function listedRegions(series: string, locale: string): string[] {
  const prefix = `${SITE_ORIGIN}/${series}/${locale}/places/regions/`
  const regions: string[] = []
  for (const url of locations()) {
    if (url.startsWith(prefix)) {
      regions.push(REGION_ADDRESS.exec(url)?.groups?.['region'] ?? url)
    }
  }
  return regions
}

describe('the sitemap', () => {
  it('lists the opened Hunter x Hunter pages and hides unsupported features', () => {
    for (const locale of ['en', 'it']) {
      for (const path of [
        '',
        '/characters',
        '/places',
        '/abilities',
        '/ranks',
        '/characters/gon-freecss',
        '/characters/ging-freecss',
      ]) {
        expect(locations()).toContain(
          `${SITE_ORIGIN}/hunter-x-hunter/${locale}${path}`,
        )
      }
      expect(locations()).not.toContain(
        `${SITE_ORIGIN}/hunter-x-hunter/${locale}/fruits`,
      )
      expect(locations()).not.toContain(
        `${SITE_ORIGIN}/hunter-x-hunter/${locale}/filler`,
      )
    }
  })

  it('lists the opened Game of Thrones pages, the show-only Ros among them', () => {
    for (const locale of ['en', 'it']) {
      for (const path of [
        '',
        '/characters',
        '/places',
        '/characters/eddard-stark',
        '/characters/ros',
      ]) {
        expect(locations()).toContain(
          `${SITE_ORIGIN}/game-of-thrones/${locale}${path}`,
        )
      }
      // The ranks page is its own since #2505.
      expect(locations()).toContain(
        `${SITE_ORIGIN}/game-of-thrones/${locale}/ranks`,
      )
      expect(locations()).not.toContain(
        `${SITE_ORIGIN}/game-of-thrones/${locale}/fruits`,
      )
      expect(locations()).not.toContain(
        `${SITE_ORIGIN}/game-of-thrones/${locale}/filler`,
      )
    }
  })

  it('lists the opened Harry Potter pages, its houses among them, and no arc', () => {
    for (const locale of ['en', 'it']) {
      const root = `${SITE_ORIGIN}/harry-potter/${locale}`
      for (const path of [
        '',
        '/characters',
        '/places',
        '/factions',
        '/characters/harry-potter',
        '/places/diagon-alley',
        '/factions/ravenclaw',
      ]) {
        expect(locations()).toContain(`${root}${path}`)
      }
      for (const path of ['/arcs', '/ranks', '/fruits', '/filler']) {
        expect(locations()).not.toContain(`${root}${path}`)
      }
    }
  })

  it('is a sitemap document with the alternates namespace declared', () => {
    expect(document.startsWith('<?xml version="1.0" encoding="UTF-8"?>')).toBe(
      true,
    )
    expect(document).toContain(
      'xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',
    )
    expect(document).toContain('xmlns:xhtml="http://www.w3.org/1999/xhtml"')
    expect(document).toContain(
      'xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"',
    )
  })

  it('gives each record page its square picture, and an index none', () => {
    const entries = document.split('<url>')
    const entryOf = (path: string): string =>
      entries.find((entry) =>
        entry.includes(`<loc>${SITE_ORIGIN}${path}</loc>`),
      ) ?? ''

    expect(entryOf('/one-piece/it/places/going-merry')).toContain(
      `<image:loc>${SITE_ORIGIN}/og/one-piece/going-merry.png</image:loc>`,
    )
    expect(entryOf('/one-piece/en/characters')).not.toContain('<image:')
  })

  it.skipIf(CLOSED.length === 0)(
    'lists no page of a series that is not open',
    () => {
      for (const { slug } of CLOSED) {
        expect(document, slug).not.toContain(`/${slug}/`)
      }
    },
  )

  it('lists every One Piece page in both languages', () => {
    expect(
      locations().filter((url) => url.includes('/one-piece/')),
    ).toHaveLength(
      (SECTION_COUNT
        + characters.length
        + fruits.length
        + places.length
        + ships.length
        + FACTION_COUNT
        + arcTableOf(loadedSeries('one-piece').archive).arcs.length)
        * LOCALE_COUNT,
    )
  })

  it('lists One Piece’s arc pages, each with its square picture (#2000, #2038)', () => {
    const entries = document.split('<url>')
    for (const locale of ['en', 'it']) {
      expect(locations()).toContain(`${SITE_ORIGIN}/one-piece/${locale}/arcs`)
      const page = `${SITE_ORIGIN}/one-piece/${locale}/arcs/enies-lobby-arc`
      expect(locations()).toContain(page)
      expect(
        entries.find((entry) => entry.includes(`<loc>${page}</loc>`)),
      ).toContain(
        `<image:loc>${SITE_ORIGIN}/og/one-piece/enies-lobby-arc.png</image:loc>`,
      )
    }
    expect(
      locations().filter((url) => url.includes('/one-piece/en/arcs/')),
    ).toHaveLength(33)
  })

  it('lists One Piece’s factions with their pictures, the manga’s two too (#2008, #2471)', () => {
    const entries = document.split('<url>')
    for (const locale of ['en', 'it']) {
      const root = `${SITE_ORIGIN}/one-piece/${locale}/factions`
      const pages = locations().filter((url) => url.startsWith(`${root}/`))

      expect(locations()).toContain(root)
      expect(pages).toHaveLength(FACTION_COUNT)
      for (const id of ['straw-hat-pirates', 'neo-mads', 'davy-family']) {
        expect(pages).toContain(`${root}/${id}`)
      }
      for (const page of pages) {
        const entry = entries.find((at) => at.includes(`<loc>${page}</loc>`))

        expect(entry, page).toContain('hreflang="x-default"')
        expect(entry, page).toContain(
          `<image:loc>${SITE_ORIGIN}/og/one-piece/${page.split('/').at(-1) ?? ''}.png</image:loc>`,
        )
      }
    }
  })

  it('lists Game of Thrones’ eight seasons with their pictures, show material as it is (#2002, #2038)', () => {
    const entries = document.split('<url>')
    for (const locale of ['en', 'it']) {
      expect(locations()).toContain(
        `${SITE_ORIGIN}/game-of-thrones/${locale}/arcs`,
      )
      const pages = locations().filter((url) =>
        url.includes(`/game-of-thrones/${locale}/arcs/`),
      )

      expect(pages).toStrictEqual(
        [1, 2, 3, 4, 5, 6, 7, 8].map(
          (season) =>
            `${SITE_ORIGIN}/game-of-thrones/${locale}/arcs/season-${String(season)}`,
        ),
      )
      for (const page of pages) {
        const entry = entries.find((at) => at.includes(`<loc>${page}</loc>`))

        expect(entry, page).toContain('hreflang="x-default"')
        expect(entry, page).toContain(
          `<image:loc>${SITE_ORIGIN}/og/game-of-thrones/${page.split('/').at(-1) ?? ''}.png</image:loc>`,
        )
      }
    }
  })

  it('lists Hunter x Hunter’s arc pages with their pictures, Kakin’s too (#2001, #2038)', () => {
    const entries = document.split('<url>')
    for (const locale of ['en', 'it']) {
      expect(locations()).toContain(
        `${SITE_ORIGIN}/hunter-x-hunter/${locale}/arcs`,
      )
      // Kakin, told by the manga alone, opens with no bookmark in chapters
      // (#1431).
      for (const id of ['hunter-exam-arc', 'kakin-arc']) {
        const page = `${SITE_ORIGIN}/hunter-x-hunter/${locale}/arcs/${id}`
        const entry = entries.find((at) => at.includes(`<loc>${page}</loc>`))

        expect(entry, page).toContain('hreflang="x-default"')
        expect(entry, page).toContain(
          `<image:loc>${SITE_ORIGIN}/og/hunter-x-hunter/${id}.png</image:loc>`,
        )
      }
      expect(
        locations().filter((url) =>
          url.includes(`/hunter-x-hunter/${locale}/arcs/`),
        ),
      ).toHaveLength(7)
    }
  })

  it('lists Hunter x Hunter’s eleven factions with their pictures, the manga’s three too (#2022, #2471)', () => {
    const entries = document.split('<url>')
    for (const locale of ['en', 'it']) {
      const root = `${SITE_ORIGIN}/hunter-x-hunter/${locale}/factions`
      const pages = [
        'phantom-troupe',
        'hunter-association',
        'zoldyck-family',
        'nostrade-family',
        'ten-dons',
        'shadow-beasts',
        'chimera-ants',
        'zodiacs',
        'xi-yu-family',
        'heil-ly-family',
        'cha-r-family',
      ].map((id) => `${root}/${id}`)

      expect(locations()).toContain(root)
      expect(
        locations().filter((url) => url.startsWith(`${root}/`)),
      ).toStrictEqual(pages)
      for (const page of pages) {
        const entry = entries.find((at) => at.includes(`<loc>${page}</loc>`))

        expect(entry, page).toContain('hreflang="x-default"')
        expect(entry, page).toContain(
          `<image:loc>${SITE_ORIGIN}/og/hunter-x-hunter/${page.split('/').at(-1) ?? ''}.png</image:loc>`,
        )
      }
    }
  })

  it('lists Game of Thrones’ eighteen factions with their pictures (#2032)', () => {
    const entries = document.split('<url>')
    const ids = [
      'city-watch',
      'faith-militant',
      'golden-company',
      'house-arryn',
      'house-baratheon',
      'house-bolton',
      'house-frey',
      'house-greyjoy',
      'house-lannister',
      'house-martell',
      'house-stark',
      'house-targaryen',
      'house-tully',
      'house-tyrell',
      'iron-bank',
      'kingsguard',
      'nights-watch',
      'sand-snakes',
    ]
    for (const locale of ['en', 'it']) {
      const root = `${SITE_ORIGIN}/game-of-thrones/${locale}/factions`
      const pages = locations().filter((url) => url.startsWith(`${root}/`))

      expect(locations()).toContain(root)
      expect(pages.toSorted(byString())).toStrictEqual(
        ids.map((id) => `${root}/${id}`),
      )
      for (const page of pages) {
        const entry = entries.find((at) => at.includes(`<loc>${page}</loc>`))

        expect(entry, page).toContain('hreflang="x-default"')
        expect(entry, page).toContain(
          `<image:loc>${SITE_ORIGIN}/og/game-of-thrones/${page.split('/').at(-1) ?? ''}.png</image:loc>`,
        )
      }
    }
  })

  it('carries both ships’ pages, in both languages', () => {
    for (const locale of ['en', 'it']) {
      expect(locations()).toContain(
        `${SITE_ORIGIN}/one-piece/${locale}/places/going-merry`,
      )
      expect(locations()).toContain(
        `${SITE_ORIGIN}/one-piece/${locale}/places/thousand-sunny`,
      )
    }
  })

  it('names no address twice', () => {
    const unique = new Set(locations())

    expect(unique.size).toBe(locations().length)
  })

  it('addresses every page absolutely, which the format requires', () => {
    expect(locations().every((url) => url.startsWith(`${SITE_ORIGIN}/`))).toBe(
      true,
    )
  })

  it('files the landing pages without a trailing slash, as the canonical does', () => {
    expect(locations()).toContain(`${SITE_ORIGIN}/it`)
    expect(locations()).toContain(`${SITE_ORIGIN}/en`)
  })

  it('carries a record page and its translation', () => {
    const first = characters[0]?.id ?? ''

    expect(locations()).toContain(
      `${SITE_ORIGIN}/one-piece/it/characters/${first}`,
    )
    expect(locations()).toContain(
      `${SITE_ORIGIN}/one-piece/en/characters/${first}`,
    )
  })

  it('carries every place page', () => {
    expect(locations()).toContain(`${SITE_ORIGIN}/one-piece/en/places/alubarna`)
    expect(locations()).toContain(`${SITE_ORIGIN}/one-piece/it/places/alubarna`)
  })

  it('gives every entry both languages and the x-default', () => {
    const entries = document.split('<url>').length - 1
    const alternates = document.split('<xhtml:link').length - 1

    expect(alternates).toBe(entries * (LOCALE_COUNT + 1))
  })

  it('lists the shared hubs and legal pages without legacy archive addresses', () => {
    for (const locale of ['en', 'it']) {
      expect(locations()).toContain(`${SITE_ORIGIN}/${locale}`)
      expect(locations()).toContain(`${SITE_ORIGIN}/${locale}/legal`)
      expect(locations()).toContain(`${SITE_ORIGIN}/one-piece/${locale}`)
      expect(locations()).toContain(`${SITE_ORIGIN}/one-piece/${locale}/ranks`)
      expect(locations()).not.toContain(
        `${SITE_ORIGIN}/one-piece/${locale}/power`,
      )
      expect(locations()).not.toContain(`${SITE_ORIGIN}/${locale}/privacy`)
      expect(locations()).not.toContain(`${SITE_ORIGIN}/${locale}/characters`)
      expect(locations()).not.toContain(`${SITE_ORIGIN}/${locale}/filler`)
    }
  })

  it('keeps reciprocal alternates within the same series', () => {
    const page = document
      .split('<url>')
      .find((entry) =>
        entry.includes(
          `<loc>${SITE_ORIGIN}/one-piece/en/characters/nami</loc>`,
        ),
      )

    expect(page).toContain(
      `hreflang="it" href="${SITE_ORIGIN}/one-piece/it/characters/nami"`,
    )
    expect(page).toContain(
      `hreflang="en" href="${SITE_ORIGIN}/one-piece/en/characters/nami"`,
    )
  })

  it('is built once and handed out again', async () => {
    await expect(sitemapXml()).resolves.toBe(document)
  })

  it('lists the Game of Thrones regions open at the demo’s end, and no other', () => {
    const expected = pinnedInDemo()

    expect(expected).toHaveLength(9)
    expect(new Set(listedRegions('game-of-thrones', 'en'))).toStrictEqual(
      new Set(expected),
    )
    expect(new Set(listedRegions('game-of-thrones', 'it'))).toStrictEqual(
      new Set(expected),
    )
  })

  it('pins every Game of Thrones region but the sea', () => {
    expect(unpinnedRegions()).toStrictEqual([])
  })

  it('lists a region exactly when its page opens with no bookmark', () => {
    expect(new Set(listedRegions('game-of-thrones', 'en'))).toStrictEqual(
      regionsOpenToVisitor('en'),
    )
    expect(new Set(listedRegions('game-of-thrones', 'it'))).toStrictEqual(
      regionsOpenToVisitor('it'),
    )
  })

  it('lists no region page for a series whose map draws its own regions, or has none', () => {
    for (const series of ['one-piece', 'hunter-x-hunter']) {
      expect(listedRegions(series, 'en')).toStrictEqual([])
      expect(listedRegions(series, 'it')).toStrictEqual([])
    }
  })

  it.each(REGION_EDGES)(
    'opens $region at its first place’s $unit, and not one before: $unit $at',
    ({ region, opens, episode, chapter }) => {
      const { archive } = loadedSeries('game-of-thrones')
      const listed = regionPagesOf(archive, {
        revealedAtEpisode: episode,
        revealedAtChapter: chapter,
      })

      expect(listed.includes(region)).toBe(opens)
    },
  )

  it('gives region pages to the series whose world map links them, and no other', async () => {
    for (const { open, slug } of SERIES) {
      if (!open) {
        continue
      }
      const { archive } = loadedSeries(slug)
      const world = await loadMapWorld(slug)

      expect(hasRegionPages(archive), slug).toBe(world?.regionPages === true)
    }
  })
})
