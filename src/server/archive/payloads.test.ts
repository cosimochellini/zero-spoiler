import { isDeepStrictEqual } from 'node:util'
import { describe, expect, it } from 'vitest'

import { THRONES_MAP } from '~/components/maps/game-of-thrones'
import { drawnRegionsOf } from '~/components/mapWorld'
import { regionChartOf } from '~/components/regionChart'
import { withFeatures } from '~/data/features'
import { orderByMode } from '~/data/order'
import { sourceOf, toldIn } from '~/data/reveal'
import { descriptionOf } from '~/data/series'
import { archiveIn } from '~/data/source'
import type { Entity, SeriesArchive } from '~/data/types'
import { FACTION_LABELS } from '~/i18n/dictionaries/one-piece/factions'
import { SEA_LABELS } from '~/i18n/dictionaries/one-piece/seas'
import { type Locale, LOCALES } from '~/i18n/locales'
import { type Bookmark, serialiseBookmark } from '~/lib/progress/episode'
import { type Gated, type Source, thresholdIn } from '~/lib/progress/spoiler'
import { regionsFor } from '~/lib/view/chart'
import type { Debuted, DebutView } from '~/lib/view/debut'
import type { MapRegionView } from '~/lib/view/map'
import type { PlacesView } from '~/lib/view/places'
import type { SeatLink } from '~/lib/view/power'
import * as api from '~/server/api'
import * as shared from '~/server/series'
import {
  opPeekPort as peekPort,
  opPlacesPage as placesPage,
} from '~/test/archive'
import { leaksOf } from '~/test/fog'
import { recordPageOf } from '~/test/gates'
import {
  type LoadedSeries as ListedSeries,
  loadedSeries,
  ONE_PIECE_LOADED,
  LOADED_SERIES as SERIES,
} from '~/test/series'
import { drawnFor, heldTo, sweptInFull } from '~/test/visitor'

import { readerAt } from './endpoint.server'
import { factionIndex } from './factions.server'
import { fruitAlbum } from './fruits.server'
import { entityForHandle } from './handle.server'
import { hubPageFor } from './hub.server'
import { characterPage } from './pages.server'
import { ENDPOINTS, type Payload, payloadsFor } from './payloads.server'
import { inkedOf, placesPage as thronesPlacesPage } from './places.server'
import { powerPage } from './power.server'
import {
  ownBookmark,
  pageReader,
  readerFor,
  soleTellerOf,
} from './reader.server'
import type { RegionPage } from './regionPage.server'

const PAYLOADS = payloadsFor(ONE_PIECE_LOADED.archive)

/** A record a page names past the bookmark on purpose. */
type Excuse = (entity: Entity, key: string, bookmark: Bookmark) => boolean

const isArc: Excuse = (entity) => entity.kind === 'arc'

/** What every series' pages name past the bookmark on purpose. */
function byDesignOf({
  archive,
}: ListedSeries): Partial<Record<string, Excuse>> {
  const { demoLastChapter, demoLastEpisode } = archive.series
  /** A peek is the reader lifting the fog on one record, and on that one only. */
  const lifted: Excuse = (entity, handle, bookmark) => {
    const told = archiveIn(archive, sourceOf(bookmark))
    return entityForHandle(handle, told)?.id === entity.id
  }

  return {
    // A visitor with no bookmark lands on the demo under the dial (through Enies
    // Lobby, the Hunter Exam), and on nothing past it in either unit.
    loadHome: (entity, _, bookmark) =>
      bookmark === null
      && entity.revealedAtEpisode <= demoLastEpisode
      && entity.revealedAtChapter <= demoLastChapter,
    // The same bounded public demo is available even with a saved bookmark.
    loadDemoDrawings: (entity) =>
      entity.source === undefined
      && entity.revealedAtEpisode <= demoLastEpisode
      && entity.revealedAtChapter <= demoLastChapter,
    // The hub's tour shows a few records of the same demo (owner, 2026-11-26).
    loadTour: (entity) =>
      entity.source === undefined
      && entity.revealedAtEpisode <= demoLastEpisode
      && entity.revealedAtChapter <= demoLastChapter,
    // The saga names are always shown, so a reader can find their way by them
    // (owner, 2026-10-12).
    loadSagaLabels: isArc,
    liftCharacter: lifted,
    liftDossier: lifted,
    liftFruit: lifted,
    liftRecord: lifted,
    liftPort: lifted,
    liftShip: lifted,
    liftAbility: lifted,
    liftArc: lifted,
    liftFaction: lifted,
  }
}

/** One series' sweep: the pages it serves, and what they name on purpose. */
interface Sweep {
  byDesign: Partial<Record<string, Excuse>>
  payloads: Payload[]
}

/** The sweep of one series: every page, with its own archive's excuses. */
function sweepOf(series: ListedSeries): Sweep {
  // The home page tells the arc the reader is in: a series with no record
  // yet (Game of Thrones, #849) has none, and no reader reaches it closed.
  const payloads = payloadsFor(series.archive).filter(
    ({ name }) => series.archive.entities.length > 0 || name !== 'loadHome',
  )
  return { byDesign: byDesignOf(series), payloads }
}

/**
 * The sweep of every series in `~/data/series`, by slug. A series listed
 * there with no sweep here fails the first test below, so it cannot ship
 * unswept; its bookmarks are its own, in the list.
 */
const SWEEPS: Partial<Record<string, Sweep>> = Object.fromEntries(
  ['one-piece', 'hunter-x-hunter', 'game-of-thrones', 'harry-potter'].flatMap(
    (slug) => {
      const series = SERIES.find((entry) => entry.slug === slug)
      return series === undefined ? [] : [[slug, sweepOf(series)]]
    },
  ),
)

const alphabetically = (a: string, b: string): number => a.localeCompare(b)

/** One bookmark of a sweep, in one locale. */
interface Ask {
  bookmark: Bookmark
  locale: Locale
}

/** Every bookmark of a series' sweep, in every locale. */
const asksOf = ({ bookmarks }: ListedSeries): Ask[] =>
  bookmarks.flatMap((bookmark) =>
    LOCALES.map((locale) => ({ bookmark, locale })),
  )

/**
 * Every key at every bookmark is about 400,000 pages and 11s, most of it the
 * route position. So a page asked for by key is asked for one key in seven
 * at each bookmark, a different seventh each time: every key is still asked
 * for at about fifteen bookmarks, in both locales, and the same ones on
 * every run. Odd, so a key does not land on one locale only.
 *
 * Except at `null` for a page drawn at a point (`sweptInFull`): there each
 * key is its own page, held to its own record's first appearance, and `null`
 * is one bookmark of the sweep, so it is asked for every key in both locales.
 */
const STRIDE = 7

/** The keys asked for at the bookmark and locale at this place in the asks. */
function sampled(keys: string[] | undefined, at: number): string[] {
  return keys === undefined ?
      ['']
    : keys.filter((_, index) => (index + at) % STRIDE === 0)
}

interface KeysAtOptions {
  at: number
  bookmark: Bookmark
}

/** The keys a payload is asked for at one ask: a sample, or all of them. */
function keysAt(
  payload: Pick<Payload, 'drawnAt' | 'keys'>,
  { at, bookmark }: KeysAtOptions,
): string[] {
  const all = payload.keys?.()
  return sweptInFull(payload, bookmark) ? (all ?? ['']) : sampled(all, at)
}

describe('every payload the server sends', () => {
  it('is on the list, and the list holds nothing else', () => {
    // Each wrapper in `api.ts` serves one entry of `ENDPOINTS`: an export
    // with no entry would ship without the sweep below.
    expect(
      PAYLOADS.map(({ name }) => name).toSorted(alphabetically),
    ).toStrictEqual(Object.keys(api).toSorted(alphabetically))
  })

  it('is swept for every series listed, and for no other', () => {
    expect(Object.keys(SWEEPS).toSorted(alphabetically)).toStrictEqual(
      SERIES.map(({ slug }) => slug).toSorted(alphabetically),
    )

    // An entry with no pages, or a series with no bookmark past the landing,
    // would be swept without a single check.
    for (const { bookmarks, slug } of SERIES) {
      expect(SWEEPS[slug]?.payloads.length, slug).toBeGreaterThan(0)
      expect(
        bookmarks.filter((bookmark) => bookmark !== null).length,
        slug,
      ).toBeGreaterThan(0)
    }
  })
})

/**
 * Whether what `JSON.stringify` writes reads back as the very payload. Node's
 * strict deep equality fails on every loss `toStrictEqual` fails on (an
 * `undefined`, a `Map`, a `Date`, `NaN`, `-0`, a class, a hole) at a fifth of
 * its cost, which was most of the plain sweeps' time (#1177). The matcher
 * runs only on a miss, to print the field lost with the ask.
 */
function readsBack(payload: unknown, ask: string): boolean {
  const sent = JSON.stringify(payload)
  const back: unknown = JSON.parse(sent)
  if (isDeepStrictEqual(back, payload)) {
    return true
  }

  expect(back, ask).toStrictEqual(payload)

  return false
}

/** An ask as a failure names it. */
const askOf = (bookmark: Bookmark, locale: Locale, key: string): string =>
  `'${key}' @ ${JSON.stringify(bookmark)} ${locale}`

// A sweep runs one payload at every bookmark the series lists, in both
// locales: Hunter x Hunter's `loadCharacter` takes about a second alone and
// ran past the 5s default on a loaded CI runner (main at b955fa9d, #1078), as
// the art sheet's archive import did (#279). Game of Thrones' takes 17 to 26 s
// in CI and once took 34 (#2300).
const SWEEP_TIMEOUT = 90_000

describe.each(SERIES)('every payload of $slug', (series) => {
  const { byDesign, payloads } = SWEEPS[series.slug] ?? {
    byDesign: {},
    payloads: [],
  }
  const asks = asksOf(series)
  const leaksIn = leaksOf(series)

  it.each(payloads)(
    '$name names nothing the reader has not reached, nor another series',
    (asked) => {
      const { name, run } = asked
      const excuse = byDesign[name] ?? ((): boolean => false)
      const leaks: string[] = []

      for (const [at, { bookmark, locale }] of asks.entries()) {
        const keys = keysAt(asked, { at, bookmark })
        for (const key of keys) {
          const payload = run(bookmark, locale, key)
          const ask = { bookmark, key, payload: asked }
          const held = heldTo(series.archive, ask)
          const drawn = drawnFor(series.archive, ask)
          for (const fog of held) {
            const leaked = leaksIn(payload, fog, {
              drawnFor: drawn,
              excused: (entity) => excuse(entity, key, fog),
            })
            leaks.push(
              ...leaked.map(
                (id) =>
                  `${id} via '${key}' @ ${JSON.stringify(bookmark)} as ${JSON.stringify(fog)} ${locale}`,
              ),
            )
          }
        }
      }

      expect(leaks).toStrictEqual([])
    },
    SWEEP_TIMEOUT,
  )

  // Sent as plain JSON (`~/lib/plain`): what `JSON.stringify` writes has to
  // read back as the very payload, with no `undefined`, `Map` or `Date` lost
  // on the way.
  it.each(payloads.filter(({ plain }) => plain))(
    '$name reads back whole from plain JSON',
    ({ keys, run }) => {
      const all = keys?.()
      for (const [at, { bookmark, locale }] of asks.entries()) {
        for (const key of sampled(all, at)) {
          const ask = askOf(bookmark, locale, key)

          expect(readsBack(run(bookmark, locale, key), ask), ask).toBe(true)
        }
      }
    },
    // Every bookmark of the sweep, which grows with each series' records:
    // Hunter x Hunter's shelves passed five seconds on CI with #1047, and
    // fifteen once Kakin's drawings and stages landed (#1154), so it takes
    // the sweeps' budget.
    SWEEP_TIMEOUT,
  )

  // The sampling above asks for a key at a few bookmarks only, so every key
  // is also asked for at the last two, the furthest a reader gets in each
  // unit: one drawing JSON changes cannot hide between the samples.
  const ceilings = series.bookmarks.slice(-2)

  it.each(payloads.filter(({ keys, plain }) => plain && keys !== undefined))(
    '$name reads back whole from plain JSON for every key at the ceilings',
    ({ keys, run }) => {
      const all = keys?.() ?? []
      for (const bookmark of ceilings) {
        for (const locale of LOCALES) {
          for (const key of all) {
            const ask = askOf(bookmark, locale, key)

            expect(readsBack(run(bookmark, locale, key), ask), ask).toBe(true)
          }
        }
      }
    },
    // Every key at the ceilings: as slow as the sweeps on CI (#1154).
    SWEEP_TIMEOUT,
  )
})

/**
 * The server functions whose address names no series (`~/server/series`),
 * as the plain calls behind them, at a bookmark on one series: the hub reads
 * a saved bookmark cookie for each series, so the series swept has one and
 * every other has none.
 */
const SHARED: Record<
  string,
  (series: ListedSeries, bookmark: Bookmark) => unknown
> = {
  loadHub: (series, bookmark) =>
    hubPageFor(
      new Map(
        bookmark === null ?
          []
        : [[series.description.cookie, serialiseBookmark(bookmark)]],
      ),
      SERIES.map(({ archive }) => archive),
    ),
  loadSeriesDescription: () => SERIES.map(({ slug }) => descriptionOf(slug)),
  loadSeriesDescriptions: () => SERIES.map(({ description }) => description),
}

/**
 * Every string a payload holds, as a key or as a value, however deep, but
 * for what sits under the key `skip`.
 */
function stringsIn(payload: unknown, skip?: string): string[] {
  if (typeof payload === 'string') {
    return [payload]
  }
  if (payload === null || typeof payload !== 'object') {
    return []
  }

  return Object.entries(payload).flatMap(([key, value]) =>
    key === skip ?
      []
    : [...(Array.isArray(payload) ? [] : [key]), ...stringsIn(value, skip)],
  )
}

/** Whether a word is a series' own address or name, public at any bookmark. */
function isPublic(word: string, { archive, slug }: ListedSeries): boolean {
  return word === slug || Object.values(archive.series.name).includes(word)
}

/**
 * Every id and name of every record of every series, as `slug/id`, less the
 * series' own public name, which a record may go by (Harry Potter).
 */
const RECORD_WORDS = new Map(
  SERIES.flatMap((series) =>
    series.archive.entities.flatMap((entity) =>
      [entity.id, ...LOCALES.map((locale) => entity.name[locale])].flatMap(
        (word) =>
          isPublic(word, series) ?
            []
          : [[word, `${series.slug}/${entity.id}`] as const],
      ),
    ),
  ),
)

/**
 * Every record a shared payload names, open or covered, at each bookmark:
 * the sweep's own check against the fog of a reader with no bookmark, and
 * any string anywhere in it that is a record's id or name, whatever key it
 * sits under.
 */
function recordsNamed(series: ListedSeries, name: string): string[] {
  const leaksIn = leaksOf(series)

  return series.bookmarks.flatMap((bookmark) => {
    const payload = SHARED[name]?.(series, bookmark)
    const named = new Set(leaksIn(payload, null))
    for (const word of stringsIn(payload)) {
      const record = RECORD_WORDS.get(word)
      if (record !== undefined) {
        named.add(record)
      }
    }

    return [...named].map((id) => `${id} @ ${JSON.stringify(bookmark)}`)
  })
}

describe('every payload with no series in its address', () => {
  it('is on the list, and the list holds nothing else', () => {
    expect(Object.keys(SHARED).toSorted(alphabetically)).toStrictEqual(
      Object.keys(shared).toSorted(alphabetically),
    )
  })

  // Stricter than the sweep above: no bookmark excuses anything here. The
  // fog of a reader with no bookmark covers every record of the series, open
  // or not, and every other series' records are foreign, so a single id,
  // name or drawing of any record fails. A count is only a number.
  describe.each(SERIES)('at every bookmark of $slug', (series) => {
    it.each(Object.keys(SHARED))('%s names no record at all', (name) => {
      expect(recordsNamed(series, name)).toStrictEqual([])
    })
  })
})

/**
 * A series' group labels in one locale, with the group each names, less a
 * label that is also the name of one of its sagas: every page may print a
 * saga's name at any bookmark, so such a label says nothing a page could
 * leak. Hunter x Hunter's Chimera Ants are "Formichimere" in Italian, the
 * name of their arc too.
 */
function groupsByLabel(
  { archive, groups }: ListedSeries,
  locale: Locale,
): Map<string, string> {
  const sagas = new Set(archive.sagas.map(({ name }) => name[locale]))

  return new Map(
    Object.entries(groups?.[locale] ?? {}).flatMap(([group, label]) =>
      label === undefined || sagas.has(label) ? [] : [[label, group] as const],
    ),
  )
}

/**
 * The series that label groups (One Piece's factions, Hunter x Hunter's
 * bodies of power, #1442), each with its labels by locale, as label → group.
 */
const LABELLED = SERIES.filter(({ groups }) => groups !== undefined).map(
  (series) => ({
    series,
    slug: series.slug,
    factionOf: {
      en: groupsByLabel(series, 'en'),
      it: groupsByLabel(series, 'it'),
    } satisfies Record<Locale, Map<string, string>>,
  }),
)

/** A series' labels in one locale, as label → group. */
function factionOf(slug: string, locale: Locale): Map<string, string> {
  return (
    LABELLED.find((labelled) => labelled.slug === slug)?.factionOf[locale]
    ?? new Map<string, string>()
  )
}

/**
 * The payloads that send an affiliation's own prose, which can read the same
 * as a label ("Seven Warlords of the Sea" on Mihawk's page): the character
 * page's facts (`latestOf` in `wordFactsOf`, `./project.server`) and the
 * demo's steps (`inDemo` in `stepsOf`, `./onboarding.server`), on the landing
 * and in the hub's tour. They send only the entries the reader has reached,
 * and the leak scan reads each at its own gate (`dated` in
 * `~/data/leaks.test.ts`), so here their `affiliation` values are not read;
 * every other key of theirs is.
 */
const AFFILIATION_PROSE = new Set(['loadCharacter', 'loadHome', 'loadTour'])

interface EarlyLabelsOptions {
  groups: Set<null | string>
  locale: Locale
  name: string
  slug: string
}

/** The factions a payload labels whose group the album has not sent. */
function earlyLabels(
  payload: unknown,
  { groups, locale, name, slug }: EarlyLabelsOptions,
): string[] {
  const skip = AFFILIATION_PROSE.has(name) ? 'affiliation' : undefined
  const labels = factionOf(slug, locale)

  return stringsIn(payload, skip)
    .map((word) => labels.get(word))
    .filter(
      (faction): faction is string =>
        faction !== undefined && !groups.has(faction),
    )
}

/**
 * Every ask of a series that labels groups, with the faction groups its
 * fruit album sends (none for a series with no fruits) and its open faction
 * records, the bodies its power page names, and who it seats in a body still standing, as `body|holder`.
 * A body's label comes with the body, at the body's own gate, so the power
 * page may print it from there, and so may a character's seat links, for a
 * body they hold a seat in (`withoutSeats`); every other page, and the rest
 * of a character's, still waits for the album's group, whatever the power
 * page shows.
 */
function groupedAt(
  series: ListedSeries,
  bookmark: Bookmark,
  locale: Locale,
): Grouped {
  const key = `${series.slug} ${JSON.stringify(bookmark)} ${locale}`
  const known = groupedKnown.get(key) ?? groupOf(series, bookmark, locale)
  groupedKnown.set(key, known)
  return known
}

/** One ask's groups, bodies and seats; see `groupedAt`. */
interface Grouped {
  bookmark: Bookmark
  factions: ReturnType<typeof fruitAlbum>['factions']
  groups: Set<null | string>
  locale: Locale
  named: Set<null | string>
  seated: Set<string>
  series: ListedSeries
}

const groupedKnown = new Map<string, Grouped>()

/** Works out one ask's groups for `groupedAt`. */
function groupOf(
  series: ListedSeries,
  bookmark: Bookmark,
  locale: Locale,
): Grouped {
  const r = readerFor(series.archive, bookmark, locale)
  const { factions } = fruitAlbum(r)
  // An open faction record is named from its own gate on (#2005).
  const groups = new Set<null | string>(
    factionIndex(r).open.map(({ id }) => id),
  )
  for (const { faction } of factions) {
    groups.add(faction)
  }
  const named = new Set(groups)
  const seated = new Set<string>()
  const { bodies } = powerPage(r)
  for (const body of bodies) {
    named.add(body.id)
    // A body that has ended seats no one on a character's page.
    const standing = body.ended ? [] : body.seats
    for (const seat of standing) {
      if (seat.state !== 'held') {
        continue
      }
      seated.add(`${body.id}|${seat.holder.id}`)
    }
  }

  return { bookmark, factions, groups, locale, named, seated, series }
}

/** Every ask of a series, grouped (`groupedAt`). */
const groupedOf = (series: ListedSeries): Grouped[] =>
  asksOf(series).map(({ bookmark, locale }) =>
    groupedAt(series, bookmark, locale),
  )

interface WithoutSeatsResult {
  /** The seats the character held at its first appearance (#1828). */
  debutSeats: SeatLink[]
  page: unknown
  seats: SeatLink[]
}

/**
 * A character page as `loadCharacter` sends it, its seats taken out of the
 * facts, and the bodies those seats name: the one place on the page a body's
 * label may come before the album's group.
 */
function withoutSeats(
  { bookmark, locale, series }: Grouped,
  id: string,
): WithoutSeatsResult {
  const page = characterPage(
    id,
    pageReader(series.archive, bookmark, { id, locale }),
  )
  if (page === undefined) {
    return { debutSeats: [], page: null, seats: [] }
  }
  const { debut, ...detail } = page.detail
  const { seats = [], ...facts } = detail.facts
  const { seats: debutSeats = [], ...rest } = debut ?? {}

  return {
    debutSeats,
    page: {
      ...page,
      detail: { ...detail, facts, ...(debut !== undefined && { debut: rest }) },
    },
    seats,
  }
}

/**
 * The groups a character's debut seats are read against: those at the
 * character's own first appearance in the ask's unit, where the debut is
 * drawn (`debutReader`). A page drawn with no bookmark is already there.
 */
function debutHeld({ asked, held }: GroupedPair, key: string): Grouped {
  const { bookmark, locale, series } = asked
  const source = sourceOf(bookmark)
  const entity = series.archive.getCharacter(key)
  if (source === null || entity === undefined) {
    return held
  }

  return groupedAt(series, ownBookmark(entity, source), locale)
}

/**
 * The factions one page labels early at one ask: on the power page, a body
 * the reader has not met; on a character's page, a seat's body they hold no
 * seat in, or any label elsewhere on the page before the album's group. A
 * page drawn at a point (`heldTo`) is held to the groups at both of its.
 */
function earlyAt(payload: Payload, asked: Grouped, key: string): string[] {
  const { bookmark, locale, series } = asked

  return heldTo(series.archive, { bookmark, key, payload }).flatMap((at) =>
    earlyAgainst(payload, key, { asked, held: groupedAt(series, at, locale) }),
  )
}

/** The ask a page is sent at, and the ask whose groups it is read against. */
interface GroupedPair {
  asked: Grouped
  held: Grouped
}

/** `earlyAt`, the page sent at one ask and read against another's groups. */
function earlyAgainst(
  { name, run }: Payload,
  key: string,
  { asked, held }: GroupedPair,
): string[] {
  const { bookmark, locale, series } = asked
  const { slug } = series
  const { groups, named } = held
  if (name !== 'loadCharacter') {
    // A lift is asked for the record under fog, so a faction's own name is
    // what the reader asked to see.
    const lifted =
      name.startsWith('lift') ?
        entityForHandle(
          key,
          readerFor(series.archive, bookmark, locale).archive,
        )
      : undefined

    return earlyLabels(run(bookmark, locale, key), {
      groups: name === 'loadPower' ? named : groups,
      locale,
      name,
      slug,
    }).filter((faction) => faction !== lifted?.id)
  }

  const { debutSeats, page, seats } = withoutSeats(asked, key)

  return [
    ...earlyLabels(page, { groups, locale, name, slug }),
    ...unseatedLabels(seats, held, key),
    ...unseatedLabels(debutSeats, debutHeld({ asked, held }, key), key),
  ]
}

/**
 * The bodies a character's seats name that they hold no seat in at this ask.
 * A council's seat sends no body's name: its title says it. A body whose
 * label is also a saga's name (`groupsByLabel`) leaks nothing by it, so its
 * seats are not asked here: the Chimera Ants' Italian label (#1447).
 */
function unseatedLabels(
  seats: SeatLink[],
  { locale, seated, series }: Grouped,
  key: string,
): string[] {
  const early: string[] = []
  for (const { body } of seats) {
    if (body === undefined) {
      continue
    }
    const faction = factionOf(series.slug, locale).get(body)
    if (faction === undefined || seated.has(`${faction}|${key}`)) {
      continue
    }
    early.push(faction)
  }

  return early
}

/** Every label a page sends early at the asks it is sampled at. */
function earlyLabelsOf(payload: Payload, series: ListedSeries): string[] {
  return groupedOf(series).flatMap((ask, at) =>
    keysAt(payload, { at, bookmark: ask.bookmark }).flatMap((key) =>
      earlyAt(payload, ask, key).map(
        (faction) =>
          `${faction} via ${payload.name} '${key}' @ ${JSON.stringify(ask.bookmark)} ${ask.locale}`,
      ),
    ),
  )
}

/** The unit a bookmark counts in. */
const unitOf = (bookmark: Bookmark): string =>
  bookmark?.mode === 'chapter' ? 'chapter' : 'episode'

/**
 * Each faction's group where the sweep first meets it, in each unit and
 * locale, as `faction unit locale` → the label it came with.
 */
function firstGroups(): Map<string, null | string> {
  const first = new Map<string, null | string>()
  for (const { bookmark, factions, locale } of groupedOf(ONE_PIECE_LOADED)) {
    for (const { faction, label } of factions) {
      const at = `${String(faction)} ${unitOf(bookmark)} ${locale}`
      if (faction !== null && !first.has(at)) {
        first.set(at, label)
      }
    }
  }

  return first
}

/** Every faction's label in every unit and locale, keyed as `firstGroups`. */
const EVERY_LABEL = LOCALES.flatMap((locale) =>
  Object.entries(FACTION_LABELS[locale]).flatMap(([faction, label]) =>
    ['chapter', 'episode'].map((unit) => ({
      at: `${faction} ${unit} ${locale}`,
      faction,
      label,
    })),
  ),
)

// Some group labels name a group the reader meets late ("Kozuki family",
// "Chimera Ants"), so a label is sent with the fruit album's group and with
// its body on the ranks page and a holder's seats, and nowhere else (#988,
// #1442): a page holds it only once an eater the reader has reached stands
// in it, or the body is listed.
// Game of Thrones' place pages take some 36 s once the Iron Throne's seven
// seats add their gates to the sweep (#2506), hence the minute.
describe.each(LABELLED)(
  'a group label of $slug',
  { timeout: 60_000 },
  ({ series }) => {
    it.each(payloadsFor(series.archive))(
      'is not in $name before the fruit album or the ranks page has its group',
      (payload) => {
        expect(earlyLabelsOf(payload, series)).toStrictEqual([])
      },
    )
  },
)

describe('a faction label', () => {
  it('comes with its group from the first bookmark that has it', () => {
    const first = firstGroups()
    const met = EVERY_LABEL.filter(({ at }) => first.has(at))
    const missed = EVERY_LABEL.filter(({ at }) => !first.has(at))

    expect(met.map(({ at }) => first.get(at))).toStrictEqual(
      met.map(({ label }) => label),
    )
    // Three reasons. The sweep's bookmarks fall outside the short stretch an
    // open eater stands in Baroque Works, the Bliking Pirates, Galley-La, the
    // laboratory, God's Army, Ohara's scholars, the Rumbar Pirates, Ace's old
    // crew (460 / 551), Drake's (923 / 929, as he turns into an allosaurus) or Sorbet
    // (Kuma's and Bonney's past, 1130 / 1096 to 1135 / 1101),
    // in both units: their eaters' next entries tag them otherwise. No open eater ever
    // stands in the East Blue's crews, the rebel army, the giants' crew, the
    // Nefertari family, the duck squad, the salvagers' of Jaya and their
    // alliance, the White Berets, the Shandia, the Franky Family, Tom's
    // Workers, the Rolling Pirates, the Victims' Association of Thriller Bark,
    // the Five Elders, the Red Hair Pirates, the Rosy Life
    // Riders, the World Nobles, the Maelstrom Spider Pirates, the Dadan Family,
    // Bluejam's crew, Urouge's, the New Fish-Man Pirates, the Ryugu Kingdom, the
    // Sun Pirates, or the Dressrosa saga's Barrels Pirates, Beautiful Pirates,
    // Chinjao family, New Giant Warrior Pirates, Prodence, gym alliance and Yonta
    // Maria fleet, or the Wano saga's Mt. Atama Thieves, Orochi's ninja and
    // Kyoshiro, Hyogoro and Shimotsuki families, the Egghead saga's Cipher
    // Pol 8, or the Elbaph saga's royal family, Walrus School and
    // Figarland family, so the fruit album never groups them, and Apoo has no fruit
    // filed. NEO MADS and the Davy family are in the manga alone: chapter readers get them, below, and
    // episode readers never. The Supernovas are a body no affiliation tags, being one is no
    // allegiance. A faction added to this list needs a reason.
    expect(new Set(missed.map(({ faction }) => faction))).toStrictEqual(
      new Set([
        'alabasta-rebel-army',
        'alvida-pirates',
        'arlong-pirates',
        'baroque-works',
        'barrels-pirates',
        'beautiful-pirates',
        'black-cat-pirates',
        'bliking-pirates',
        'bluejam-pirates',
        'chinjao-family',
        'cp8',
        'dadan-family',
        'davy-family',
        'drake-pirates',
        'elbaph-royal-family',
        'fallen-monk-pirates',
        'figarland-family',
        'five-elders',
        'franky-family',
        'galley-la',
        'germa-66',
        'giant-warrior-pirates',
        'goa-kingdom',
        'gods-army',
        'hyogoro-family',
        'inuarashi-musketeers',
        'krieg-pirates',
        'kyoshiro-family',
        'maelstrom-spider-pirates',
        'masira-pirates',
        'mokomo-dukedom',
        'mt-atama-thieves',
        'nefertari-family',
        'neo-mads',
        'new-fish-man-pirates',
        'new-giant-warrior-pirates',
        'on-air-pirates',
        'orochi-oniwabanshu',
        'prodence-kingdom',
        'punk-hazard-laboratory',
        'red-hair-pirates',
        'rolling-pirates',
        'rosy-life-riders',
        'rumbar-pirates',
        'ryugu-kingdom',
        'saruyama-alliance',
        'scholars-of-ohara',
        'shandia',
        'shimotsuki-family',
        'shoujou-pirates',
        'sorbet-kingdom',
        'spade-pirates',
        'sun-pirates',
        'super-spot-billed-duck-squad',
        'supernovae',
        'thriller-bark-victims-association',
        'toms-workers',
        'usopp-pirates',
        'vinsmoke-family',
        'walrus-school',
        'whale-forest-guardians',
        'white-berets',
        'world-nobles',
        'xxx-gym-alliance',
        'yonta-maria-grand-fleet',
      ]),
    )
  })

  it.each(['neo-mads', 'davy-family'] as const)(
    'names %s to chapter readers alone',
    (group) => {
      const first = firstGroups()
      const told = EVERY_LABEL.filter(({ faction }) => faction === group)

      expect(
        told.flatMap(({ at }) => (first.has(at) ? [[at, first.get(at)]] : [])),
      ).toStrictEqual(
        LOCALES.map((locale) => [
          `${group} chapter ${locale}`,
          FACTION_LABELS[locale][group],
        ]),
      )
    },
  )
})

/**
 * Every sea name in either locale, with the region it names: read in every
 * locale, so an English name in an Italian page, or the reverse, is caught.
 */
const SEA_OF = new Map(
  LOCALES.flatMap((locale) =>
    Object.entries(SEA_LABELS[locale]).map(([region, name]) => [name, region]),
  ),
)

/**
 * The payload that sends a character's origin as its own prose, which can
 * read the same as a sea ("Grand Line" for Momoo): the character page's
 * facts. It sends only the entries the reader has reached, and the leak scan
 * reads each at its own gate (`dated` in `~/data/leaks.test.ts`), so here its
 * `origin` values are not read; every other key of it is.
 */
const ORIGIN_PROSE = new Set(['loadCharacter'])

/** Every One Piece ask, with the regions its places page opens and names. */
const OPENED = asksOf(ONE_PIECE_LOADED).map(({ bookmark, locale }) => {
  const page = placesPage(bookmark, locale)

  return {
    bookmark,
    locale,
    regions: new Set<string>(regionsFor(page.open.map(({ sea }) => sea))),
    seas: page.seas ?? {},
  }
})

/** The names of these regions in a locale, for the regions the chart names. */
function namesOf(
  regions: Set<string>,
  locale: Locale,
): Partial<Record<string, string>> {
  const labels: Partial<Record<string, string>> = SEA_LABELS[locale]

  return Object.fromEntries(
    [...regions].flatMap((region) => {
      const label = labels[region]
      return label === undefined ? [] : [[region, label]]
    }),
  )
}

const regionsKnown = new Map<string, Set<string>>()

/** The regions the places page opens at a bookmark, once per bookmark. */
function regionsAt(bookmark: Bookmark, locale: Locale): Set<string> {
  const key = `${JSON.stringify(bookmark)} ${locale}`
  const known =
    regionsKnown.get(key)
    ?? new Set<string>(
      regionsFor(placesPage(bookmark, locale).open.map(({ sea }) => sea)),
    )
  regionsKnown.set(key, known)
  return known
}

/** Whether every one of these charts has opened the region. */
function openInAll(opened: Set<string>[], region: string): boolean {
  return opened.every((regions) => regions.has(region))
}

/** Every sea name a page sends early at the asks it is sampled at. */
function earlySeasOf(payload: Payload): string[] {
  const { name, run } = payload
  const skip = ORIGIN_PROSE.has(name) ? 'origin' : undefined

  return OPENED.flatMap(({ bookmark, locale }, at) =>
    keysAt(payload, { at, bookmark }).flatMap((key) => {
      // A page drawn at a point (`heldTo`) names a sea open at both of its.
      const opened = heldTo(ONE_PIECE_LOADED.archive, {
        bookmark,
        key,
        payload,
      }).map((held) => regionsAt(held, locale))
      // A lifted port's own sea is part of what the reader asked for.
      const own =
        name === 'liftPort' ?
          peekPort(key, locale, bookmark)?.dossier?.sea
        : undefined

      return stringsIn(run(bookmark, locale, key), skip)
        .map((word) => SEA_OF.get(word))
        .filter(
          (region): region is string =>
            region !== undefined
            && !openInAll(opened, region)
            && region !== own,
        )
        .map(
          (region) =>
            `${region} via ${name} '${key}' @ ${JSON.stringify(bookmark)} ${locale}`,
        )
    }),
  )
}

// Most seas are named well after the first episode ("New World"), so a sea's
// name is sent with the places page once the chart opens it, with a place's
// page or peek for its own sea, and nowhere else (#993).
describe('a sea name', { timeout: 15_000 }, () => {
  it.each(PAYLOADS)(
    'is not in $name before the chart opens its sea',
    (payload) => {
      expect(earlySeasOf(payload)).toStrictEqual([])
    },
  )

  it('comes with the places page from the bookmark the chart opens its sea', () => {
    for (const { locale, regions, seas } of OPENED) {
      expect(seas).toStrictEqual(namesOf(regions, locale))
    }

    // The sweep meets every named sea in both units and both locales.
    const met = new Set<string>()
    for (const { bookmark, locale, seas } of OPENED) {
      for (const region of Object.keys(seas)) {
        met.add(`${region} ${unitOf(bookmark)} ${locale}`)
      }
    }

    expect(met.size).toBe(
      Object.keys(SEA_LABELS.en).length * LOCALES.length * 2,
    )
  })
})

const THRONES = loadedSeries('game-of-thrones')

/** How many lands Game of Thrones' map draws: every region but the sea. */
const THRONES_LANDS = 11

// Game of Thrones labels its own place words, so its places page names its
// regions from them (`words`), never as seas, and each region the map draws
// comes with its name (#1736). The archive's opening rule and what the
// browser draws must agree, so no name is sent before its region is drawn
// (#993). The pins for each region's first place are in `places.test.ts`.
/** What Game of Thrones' places page sends of its map at one ask. */
interface ThronesMapAt {
  /** The ask, for a failure's message. */
  at: string
  /** What the browser draws from it. */
  drawn: MapRegionView[]
  /** The ids of the regions it draws. */
  drawnIds: Set<string>
  /** Its words' label for each region. */
  labels: Partial<Record<string, string>>
  /** The regions its words name, in order. */
  named: string[]
  /** The regions the archive's rule opens for its open places. */
  opened: Set<string>
  /** The sea names it sends: none, for a series with words of its own. */
  seas: Partial<Record<string, string>> | undefined
  /** The regions it sends. */
  sent: MapRegionView[]
}

/** Game of Thrones' places page at one ask, as its map reads it. */
function thronesMapAt(
  { archive }: ListedSeries,
  { bookmark, locale }: Ask,
): ThronesMapAt {
  const page = thronesPlacesPage(readerFor(archive, bookmark, locale))
  const words = page.open.map(({ sea }) => sea)
  const labels = page.words?.regions ?? {}
  const drawn = drawnRegionsOf(THRONES_MAP, words, {
    seas: page.seas,
    sent: page.regions,
  })

  return {
    at: `${JSON.stringify(bookmark)} ${locale}`,
    drawn,
    drawnIds: new Set(drawn.map(({ id }) => id)),
    labels,
    named: Object.keys(labels).toSorted(alphabetically),
    opened: archive.regionsFor(words),
    seas: page.seas,
    sent: page.regions ?? [],
  }
}

describe('a Game of Thrones region name', { timeout: 15_000 }, () => {
  it('comes with the places page only for a region the map opens, and names it there', () => {
    const met = new Set<string>()
    for (const ask of asksOf(THRONES)) {
      const { at, drawn, drawnIds, labels, named, opened, seas, sent } =
        thronesMapAt(THRONES, ask)

      expect(seas, at).toBeUndefined()
      // The browser draws what the server sent, and nothing of its own.
      expect(drawn, at).toStrictEqual(sent)
      // The page names the regions the rule opens, and no other.
      expect(named, at).toStrictEqual([...opened].toSorted(alphabetically))

      for (const region of drawn) {
        expect(opened.has(region.id), `${region.id} ${at}`).toBe(true)
        expect(region.name, `${region.id} ${at}`).toBe(labels[region.id])

        met.add(`${region.id} ${unitOf(ask.bookmark)} ${ask.locale}`)
      }

      // A region named and not drawn has no outline: the sea alone (owner,
      // 2026-12-02).
      expect(
        named.filter((id) => !drawnIds.has(id)),
        at,
      ).toStrictEqual(named.includes('the-seas') ? ['the-seas'] : [])
    }

    // The sweep meets every land in both units and both locales.
    expect(met.size).toBe(THRONES_LANDS * 2 * LOCALES.length)
  })
})

// A region's own page (#1921) draws the one region it sends, named as the
// places page names it at the same ask, and nothing of its own: the browser
// moves the region into its stretch and adds no other. Both pages are asked
// through their entries of `ENDPOINTS`, so the reader is the one each is
// served with: with no bookmark, the places page's list at the demo's end.
describe('a Game of Thrones region’s page', { timeout: 30_000 }, () => {
  const { archive } = THRONES
  const series = archive.series.slug
  // As `serve` draws an entry: its own projection, for the reader its
  // `reads` picks.
  const placesAt = ({ bookmark, locale }: Ask): PlacesView => {
    const { page, reads } = ENDPOINTS.loadPlaces
    const data = { locale, series }
    return page(data, readerAt(reads, archive, { ...data, bookmark }), null)
  }
  const regionAt = (
    { bookmark, locale }: Ask,
    id: string,
  ): null | RegionPage => {
    const { page, reads } = ENDPOINTS.loadRegion
    const data = { id, locale, series }
    return page(data, readerAt(reads, archive, { ...data, bookmark }), null)
  }
  const words = [
    ...new Set(
      archive.places.flatMap(
        (place) => archive.placeDossierOf(place)?.region ?? [],
      ),
    ),
  ]

  it.each(LOCALES)(
    'opens every region the places page links with no bookmark, in %s',
    (locale) => {
      const ask = { bookmark: null, locale }
      const linked = (placesAt(ask).regions ?? []).map(({ id }) => id)

      expect(linked.length).toBeGreaterThan(0)

      for (const word of linked) {
        expect(regionAt(ask, word)?.region.region.id, word).toBe(word)
      }
    },
  )

  it('draws the one region it sends, as the places page sends it', () => {
    const met = new Set<string>()
    for (const ask of asksOf(THRONES)) {
      const sent = new Map(
        (placesAt(ask).regions ?? []).map((region) => [region.id, region]),
      )
      for (const word of words) {
        const page = regionAt(ask, word)
        const at = `${word} ${JSON.stringify(ask.bookmark)} ${ask.locale}`

        // A page for a region the places page draws, and only for one.
        expect(page === null, at).toBe(!sent.has(word))

        if (page === null) {
          continue
        }
        const { crop, open, region } = page.region
        const drawn = regionChartOf(THRONES_MAP, crop, {
          open,
          regions: [region],
        })

        // The places page sends each outline as a path; this one its points,
        // which the browser moves into the stretch (#2394).
        expect(inkedOf(region), at).toStrictEqual(sent.get(word))
        expect(
          drawnRegionsOf(
            THRONES_MAP,
            open.map(({ sea }) => sea),
            { sent: [region] },
          ),
          at,
        ).toStrictEqual([region])
        expect(
          drawn.regions.map(({ id, name }) => [id, name]),
          at,
        ).toStrictEqual([[word, page.region.words?.regions[word]]])
        expect(Object.keys(page.region.words?.regions ?? {}), at).toStrictEqual(
          [word],
        )

        met.add(`${word} ${unitOf(ask.bookmark)} ${ask.locale}`)
      }
    }

    // The sweep meets every land's page in both units and both locales.
    expect(met.size).toBe(THRONES_LANDS * 2 * LOCALES.length)
  })
})

/** Every record with a page of its own, of every kind a series files. */
function pagedOf({ archive }: ListedSeries): Entity[] {
  const { abilities, fruits, ships } = withFeatures(archive)
  return [
    ...archive.characters,
    ...archive.places,
    ...ships,
    ...fruits,
    ...abilities,
  ]
}

/** Every record or heading a debut links, by its id. */
function linkedBy(debut: DebutView, archive: SeriesArchive): Gated[] {
  const ids = [
    ...debut.also,
    ...debut.places,
    ...(debut.arc === undefined ? [] : [debut.arc]),
  ].map(({ id }) => id)

  return ids.map(
    (id) =>
      archive.getEntity(id)
      ?? archive.arcs.find((arc) => arc.id === id)
      ?? NOWHERE,
  )
}

/** What no reader has reached, for an id that names nothing. */
const NOWHERE: Gated = {
  revealedAtEpisode: Infinity,
  revealedAtChapter: Infinity,
}

/** The point a debut is held to, and the units it is held in. */
interface PastPointOptions {
  point: Gated
  sources: Source[]
}

/** What a debut links past a point, in any of the units. */
function pastPoint(
  linked: Gated[],
  { point, sources }: PastPointOptions,
): string[] {
  return linked
    .filter((gated) =>
      sources.some(
        (source) =>
          !toldIn(gated, source)
          || thresholdIn(gated, source) > thresholdIn(point, source),
      ),
    )
    .map((gated) => JSON.stringify(gated))
}

/** A debut, and the unit it must count in. */
interface ArcFailuresOptions {
  debut: DebutView
  source: Source
}

/**
 * The arc a record's point falls in, counted in one source. An arc the other
 * source alone tells (a heading whose season files that source's records
 * only, as season 6's places do before its characters, #1941) is never a
 * reader's arc in this one.
 */
function arcOf(
  { archive }: ListedSeries,
  record: Entity,
  source: Source,
): Entity | undefined {
  return orderByMode(archive.arcs, source).findLast(
    (candidate) =>
      toldIn(candidate, source)
      && thresholdIn(candidate, source) <= thresholdIn(record, source),
  )
}

/**
 * What is wrong with a debut's arc and its characters, counted in `source`:
 * the unit the debut says it counts in must be `source`, its arc must be the
 * one the record's point falls in, counted in `source`, and every character
 * it names must first appear in that arc. Held with `pastPoint`, which keeps
 * the arc open in every unit the debut is held to.
 */
function arcFailures(
  series: ListedSeries,
  record: Entity,
  { debut, source }: ArcFailuresOptions,
): string[] {
  const unit = debut.unit ?? 'episode'
  const arc = arcOf(series, record, source)
  const named = debut.arc?.id ?? 'no arc'
  const expected = arc?.id ?? 'no arc'
  const outside = debut.also.filter(({ id }) => {
    const character = series.archive.getEntity(id) ?? NOWHERE
    return thresholdIn(character, source) < thresholdIn(arc ?? NOWHERE, source)
  })

  return [
    ...(unit === source ?
      []
    : [`${record.id} counts in ${unit}, not ${source}`]),
    ...(named === expected ?
      []
    : [`${record.id} names ${named} in ${source}, not ${expected}`]),
    ...outside.map(
      ({ id }) => `${record.id} names ${id}, not first in its arc`,
    ),
  ]
}

/** A record page's debut at a bookmark, as its page draws it. */
function debutAt(
  { archive }: ListedSeries,
  record: Entity,
  bookmark: Bookmark,
): Debuted {
  const debut = recordPageOf(
    record.id,
    pageReader(archive, bookmark, { id: record.id, locale: 'en' }),
  )?.detail.debut

  return debut === undefined ? {} : { debut }
}

/** A record's point one unit earlier in this source. */
function minusOne(record: Gated, source: Source): Gated {
  return source === 'episode' ?
      { ...record, revealedAtEpisode: record.revealedAtEpisode - 1 }
    : { ...record, revealedAtChapter: record.revealedAtChapter - 1 }
}

/** The units a record is told in. */
function sourcesOf(record: Gated): Source[] {
  const teller = soleTellerOf(record)
  return teller === undefined ? ['episode', 'chapter'] : [teller]
}

/**
 * The units a record's page is drawn in with no bookmark: its own, or the
 * one medium a record both media tell is drawn in (`pageSourceOf`, #2599).
 */
function drawnInOf(series: ListedSeries, record: Entity): Source[] {
  const drawnIn = withFeatures(series.archive).pageSourceOf(record)
  return drawnIn === undefined ? sourcesOf(record) : [drawnIn]
}

/** What is wrong with a record's debut with no bookmark. */
function visitorFailures(series: ListedSeries, record: Entity): string[] {
  const debut = debutAt(series, record, null).debut
  if (debut === undefined) {
    return [`${record.id} has no debut with no bookmark`]
  }

  return [
    ...pastPoint(linkedBy(debut, series.archive), {
      point: record,
      sources: drawnInOf(series, record),
    }).map((past) => `${record.id} with no bookmark names ${past}`),
    ...arcFailures(series, record, { debut, source: debut.unit ?? 'episode' }),
  ]
}

/** What is wrong with a record's debut around its gate in one unit. */
function gateFailures(
  series: ListedSeries,
  record: Entity,
  source: Source,
): string[] {
  const { series: description } = series.archive
  const at = debutAt(series, record, ownBookmark(record, source)).debut
  if (at === undefined) {
    return [`${record.id} has no debut at its ${source}`]
  }
  const ceiling = ownBookmark(
    {
      revealedAtEpisode: description.episodeCeiling,
      revealedAtChapter: description.chapterCeiling,
    },
    source,
  )
  const early = minusOne(record, source)

  return [
    ...pastPoint(linkedBy(at, series.archive), {
      point: record,
      sources: [source],
    }).map((past) => `${record.id} at its ${source} names ${past}`),
    ...arcFailures(series, record, { debut: at, source }),
    ...(isDeepStrictEqual(debutAt(series, record, ceiling).debut, at) ?
      []
    : [`${record.id} moves with the ${source} bookmark`]),
    ...((
      thresholdIn(early, source) > 0
      && debutAt(series, record, ownBookmark(early, source)).debut !== undefined
    ) ?
      [`${record.id} has a debut one ${source} early`]
    : []),
  ]
}

/** What is wrong with a record's debut, with no bookmark and at its gates. */
function debutFailures(series: ListedSeries, record: Entity): string[] {
  return [
    ...visitorFailures(series, record),
    ...sourcesOf(record).flatMap((source) =>
      gateFailures(series, record, source),
    ),
  ]
}

// Every record page's debut (#1828), at each gate−1 and gate of the record
// in each unit: covered below, open at it with nothing past it, and the
// same at the unit's last bookmark, since a page's debut does not follow the
// bookmark. With no bookmark it is held to both of the record's points, or
// to its own source's. In each case its arc is the one the record's point
// falls in, in the unit the debut counts in (the bookmark's, or with none the
// one it says), and each character it names first appears in that arc.
// Pins beside it: `./debut.test.ts`.
describe.each(SERIES)('the debut on every $slug record page', (series) => {
  it(
    'opens with the record, names nothing past it, and reads no bookmark',
    () => {
      const failures = pagedOf(series).flatMap((record) =>
        debutFailures(series, record),
      )

      expect(failures).toStrictEqual([])
    },
    SWEEP_TIMEOUT,
  )
})
