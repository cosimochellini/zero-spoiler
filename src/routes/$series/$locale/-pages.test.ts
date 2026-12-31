import {
  createMemoryHistory,
  createRootRouteWithContext,
  createRoute,
  createRouter,
} from '@tanstack/react-router'
import { describe, expect, it, vi } from 'vitest'

import { SERIES } from '~/data/series'
import type { Locale } from '~/i18n/locales'
import type { SeriesCopy } from '~/i18n/types'
import { HARRY_POTTER_SERIES } from '~/lib/progress/harryPotterSeries'
import {
  GAME_OF_THRONES_SERIES,
  hasPage,
  HUNTER_X_HUNTER_SERIES,
  ONE_PIECE_SERIES,
  type Series,
  type SeriesPage,
} from '~/lib/progress/series'
import { Route as SeriesRoute } from '~/routes/$series'
import { Route as SeriesLocaleRoute } from '~/routes/$series/$locale'
import { Route as AbilitiesRoute } from '~/routes/$series/$locale/abilities'
import { Route as AbilityRoute } from '~/routes/$series/$locale/abilities/$id'
import { Route as ArcsRoute } from '~/routes/$series/$locale/arcs'
import { Route as ArcRoute } from '~/routes/$series/$locale/arcs/$id'
import { Route as CharactersRoute } from '~/routes/$series/$locale/characters'
import { Route as CharacterRoute } from '~/routes/$series/$locale/characters/$id'
import { Route as FactionsRoute } from '~/routes/$series/$locale/factions'
import { Route as FactionRoute } from '~/routes/$series/$locale/factions/$id'
import { Route as FillerRoute } from '~/routes/$series/$locale/filler'
import { Route as FruitsRoute } from '~/routes/$series/$locale/fruits'
import { Route as FruitRoute } from '~/routes/$series/$locale/fruits/$id'
import { Route as PlacesRoute } from '~/routes/$series/$locale/places'
import { Route as PlaceRoute } from '~/routes/$series/$locale/places/$id'
import { Route as RegionRoute } from '~/routes/$series/$locale/places/regions/$region'
import { Route as RanksRoute } from '~/routes/$series/$locale/ranks'
import { seriesCopy, seriesDescription } from '~/routes/-series'
import { routeTree } from '~/routeTree.gen'
import { copyOf } from '~/server/copy.server'

type Guard = (input: unknown) => unknown

function isGuard(value: unknown): value is Guard {
  return typeof value === 'function'
}

/** The one option of a route `guardOf` reads. */
interface GuardOption {
  beforeLoad?: unknown
}

/** A route, as far as `guardOf` reads it. */
interface GuardedRoute {
  options: GuardOption
}

function guardOf(route: GuardedRoute): Guard {
  const guard = route.options.beforeLoad
  if (!isGuard(guard)) {
    throw new TypeError('A route guard is required')
  }
  return guard
}

/** A route context that carries its series. */
interface SeriesContext {
  series: Series
}

function isSeriesContext(value: unknown): value is SeriesContext {
  return typeof value === 'object' && value !== null && 'series' in value
}

/**
 * Every page only some series have, with each of its routes and the address
 * that reaches it. A record id need not exist: the guard answers before the
 * loader would look it up.
 */
const PAGE_ROUTES: {
  /** The series whose world map gives the page, where that narrows it. */
  only?: string[]
  page: SeriesPage
  path: string
  route: { id: string; options: { beforeLoad?: unknown } }
}[] = [
  { page: 'characters', path: 'characters', route: CharactersRoute },
  { page: 'characters', path: 'characters/$id', route: CharacterRoute },
  { page: 'places', path: 'places', route: PlacesRoute },
  { page: 'places', path: 'places/$id', route: PlaceRoute },
  // A region's page: only a world map that gives its regions pages (#1921).
  {
    only: ['game-of-thrones'],
    page: 'places',
    path: 'places/regions/$region',
    route: RegionRoute,
  },
  { page: 'fruits', path: 'fruits', route: FruitsRoute },
  { page: 'fruits', path: 'fruits/$id', route: FruitRoute },
  { page: 'filler', path: 'filler', route: FillerRoute },
  { page: 'ranks', path: 'ranks', route: RanksRoute },
  { page: 'abilities', path: 'abilities', route: AbilitiesRoute },
  { page: 'abilities', path: 'abilities/$id', route: AbilityRoute },
  { page: 'arcs', path: 'arcs', route: ArcsRoute },
  { page: 'arcs', path: 'arcs/$id', route: ArcRoute },
  { page: 'factions', path: 'factions', route: FactionsRoute },
  { page: 'factions', path: 'factions/$id', route: FactionRoute },
]

const root = createRootRouteWithContext<{ series: null | Series }>()()
const seriesGuard = guardOf(SeriesRoute)
const localeGuard = guardOf(SeriesLocaleRoute)
const series = createRoute({
  getParentRoute: () => root,
  path: '$series',
  beforeLoad: async (input) => {
    const context = await seriesGuard(input)
    return isSeriesContext(context) ? context : undefined
  },
})
const seriesLocale = createRoute({
  getParentRoute: () => series,
  path: '$locale',
  beforeLoad: async (input) => {
    await localeGuard(input)
  },
})
const pages = PAGE_ROUTES.map(({ path, route }) => {
  const guard = guardOf(route)
  return createRoute({
    getParentRoute: () => seriesLocale,
    path,
    beforeLoad: async (input) => {
      await guard(input)
    },
  })
})
const tree = root.addChildren([
  series.addChildren([seriesLocale.addChildren(pages)]),
])

vi.mock(import('~/routes/-series'), () => ({
  seriesDescription: vi.fn<(slug: string) => Promise<null | Series>>(),
  seriesCopy: vi.fn<(slug: string, locale: Locale) => Promise<SeriesCopy>>(),
}))

/** Whether the address answers 404. */
async function isNotFound(path: string): Promise<boolean> {
  const router = createRouter({
    routeTree: tree,
    history: createMemoryHistory({ initialEntries: [path] }),
    context: { series: null },
  })
  await router.load()
  return router.state.matches.some(
    (match) => match.status === 'notFound' || match._notFound === true,
  )
}

/** Every page route of every filed series, at an address of its own. */
const CASES = SERIES.flatMap(({ description }) =>
  PAGE_ROUTES.map(({ only, page, path }) => ({
    description,
    page,
    narrowed: only !== undefined && !only.includes(description.slug),
    address: `/${description.slug}/en/${path.replace(/\$\w+/u, 'any-id')}`,
  })),
)

describe('the pages a series declares', () => {
  // Each filed series is described as if it were open, Hunter x Hunter
  // included, so the routes are held to what it declares before it opens.
  // The list above is written by hand, so a page route added under a series
  // and left out of it fails here rather than going unguarded.
  it('covers every page route under a series', () => {
    const { routesById } = createRouter({ routeTree })
    const pageIds = Object.keys(routesById).filter(
      (id) => id.startsWith('/$series/$locale/') && id !== '/$series/$locale/',
    )

    expect(new Set(pageIds)).toStrictEqual(
      new Set(PAGE_ROUTES.map(({ route }) => route.id)),
    )
  })

  it.each(CASES)(
    '$address answers by what $description.slug declares',
    async ({ address, description, narrowed, page }) => {
      vi.mocked(seriesDescription).mockResolvedValue(description)
      vi.mocked(seriesCopy).mockResolvedValue(copyOf(description, 'en'))

      await expect(isNotFound(address)).resolves.toBe(
        narrowed || !hasPage(description, page),
      )
    },
  )

  it.each(['fruits', 'fruits/any-id', 'filler', 'power'])(
    'answers 404 at /hunter-x-hunter/en/%s with Hunter x Hunter open',
    async (path) => {
      vi.mocked(seriesDescription).mockResolvedValue(HUNTER_X_HUNTER_SERIES)
      vi.mocked(seriesCopy).mockResolvedValue(
        copyOf(HUNTER_X_HUNTER_SERIES, 'en'),
      )

      await expect(isNotFound(`/hunter-x-hunter/en/${path}`)).resolves.toBe(
        true,
      )
    },
  )

  it.each(['characters', 'places', 'fruits', 'filler', 'ranks'] as const)(
    'keeps every One Piece page: %s',
    (page) => {
      expect(hasPage(ONE_PIECE_SERIES, page)).toBe(true)
    },
  )

  it('gives Hunter x Hunter its characters, places and ranks', () => {
    expect(hasPage(HUNTER_X_HUNTER_SERIES, 'characters')).toBe(true)
    expect(hasPage(HUNTER_X_HUNTER_SERIES, 'places')).toBe(true)
    // Open before its first body is filed (#1442).
    expect(hasPage(HUNTER_X_HUNTER_SERIES, 'ranks')).toBe(true)
  })

  it('gives Game of Thrones its ranks page before its first body (#2505)', () => {
    expect(hasPage(GAME_OF_THRONES_SERIES, 'ranks')).toBe(true)
  })

  // One Piece (#2000) and Hunter x Hunter (#2001) open their arc pages,
  // and Game of Thrones its seasons' (#2002).
  it.each(
    [ONE_PIECE_SERIES, HUNTER_X_HUNTER_SERIES, GAME_OF_THRONES_SERIES].flatMap(
      (declared) => ['arcs', 'arcs/any-id'].map((path) => ({ declared, path })),
    ),
  )('answers /$declared.slug/en/$path', async ({ declared, path }) => {
    vi.mocked(seriesDescription).mockResolvedValue(declared)
    vi.mocked(seriesCopy).mockResolvedValue(copyOf(declared, 'en'))

    await expect(isNotFound(`/${declared.slug}/en/${path}`)).resolves.toBe(
      false,
    )
  })

  it('gives the arc pages to every series but Harry Potter, seasons for Game of Thrones', () => {
    expect(
      Object.fromEntries(
        SERIES.map(({ description }) => [
          description.slug,
          hasPage(description, 'arcs'),
        ]),
      ),
    ).toStrictEqual({
      'game-of-thrones': true,
      'harry-potter': false,
      'hunter-x-hunter': true,
      'one-piece': true,
    })
  })

  it.each([
    HUNTER_X_HUNTER_SERIES,
    ONE_PIECE_SERIES,
    GAME_OF_THRONES_SERIES,
    HARRY_POTTER_SERIES,
  ])(
    'gives the faction pages to $slug (#2008, #2022, #2032)',
    async (opened) => {
      vi.mocked(seriesDescription).mockResolvedValue(opened)
      vi.mocked(seriesCopy).mockResolvedValue(copyOf(opened, 'en'))

      await expect(isNotFound(`/${opened.slug}/en/factions`)).resolves.toBe(
        false,
      )
      await expect(
        isNotFound(`/${opened.slug}/en/factions/any-id`),
      ).resolves.toBe(false)
    },
  )

  it('gives the faction pages to no other series', () => {
    expect(
      SERIES.map(({ description }) => description)
        .filter((description) => hasPage(description, 'factions'))
        .map(({ slug }) => slug),
    ).toStrictEqual([
      'one-piece',
      'hunter-x-hunter',
      'game-of-thrones',
      'harry-potter',
    ])
  })

  it('gives the abilities page to a series that files the kind', () => {
    expect(hasPage(HUNTER_X_HUNTER_SERIES, 'abilities')).toBe(true)
    expect(hasPage(ONE_PIECE_SERIES, 'abilities')).toBe(false)
  })
})
