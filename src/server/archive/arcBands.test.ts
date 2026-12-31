import { describe, expect, it } from 'vitest'

import { arcTableOf } from '~/data/arcs'
import { withFeatures } from '~/data/features'
import type { Entity, SeriesArchive } from '~/data/types'
import type { Bookmark } from '~/lib/progress/episode'
import { type Source, thresholdIn } from '~/lib/progress/spoiler'
import type { ArcBands } from '~/lib/view/arcs'
import type { RecordView } from '~/lib/view/records'
import { loadedSeries } from '~/test/series'

import { arcBands, arcPage } from './arcs.server'
import { readerAt } from './endpoint.server'
import { ENDPOINTS } from './payloads.server'
import {
  pageReader,
  reachedByDemo,
  type Reader,
  readerFor,
} from './reader.server'

/**
 * What an arc page lists as first appearing in its arc (#1998), against
 * pins read off the wikis' infoboxes through the MediaWiki API, beside a
 * sweep that holds every arc's debuts to the characters page's own shelves.
 */

const ONE_PIECE = loadedSeries('one-piece').archive
const HUNTER = loadedSeries('hunter-x-hunter').archive
const THRONES = loadedSeries('game-of-thrones').archive

type EpisodeBookmark = Extract<Bookmark, { mode: 'episode' }>
type ChapterBookmark = Extract<Bookmark, { mode: 'chapter' }>

const episode = (count: number): EpisodeBookmark => ({
  mode: 'episode',
  episode: count,
})
const chapter = (count: number): ChapterBookmark => ({
  mode: 'chapter',
  chapter: count,
})

/** An open arc page's bands for a reader. */
function bandsFor(id: string, r: Reader): ArcBands {
  const bands = arcBands(id, r)
  if (bands === undefined) {
    throw new Error(`${id} has no bands for this reader`)
  }
  return bands
}

/** An open arc page's bands for a reader at a bookmark, in English. */
const bandsAt = (
  archive: SeriesArchive,
  id: string,
  bookmark: Bookmark,
): ArcBands => bandsFor(id, readerFor(archive, bookmark, 'en'))

/** An arc page's bands for a visitor, by the reader the endpoint picks. */
const visitorBands = (archive: SeriesArchive, id: string): ArcBands =>
  bandsFor(id, readerAt('band', archive, { bookmark: null, id, locale: 'en' }))

const byText = (a: string, b: string): number => a.localeCompare(b)

/** The ids of a band's open tiles. */
const ids = (band: Pick<RecordView, 'id'>[]): string[] =>
  band.map(({ id }) => id)

/** Whether a record opens in chapters 189–318, past a reader at 188. */
const isAhead = (record: Entity): boolean =>
  record.revealedAtChapter > 188 && record.revealedAtChapter <= 318

/** Each covered entry's kind and threshold in a bookmark's unit. */
const unitPairs = (
  bands: ArcBands,
  bookmark: NonNullable<Bookmark>,
): string[] =>
  bands.covered.map(
    (covered) =>
      `${covered.kind} ${String(bookmark.mode === 'chapter' ? covered.revealedAtChapter : covered.revealedAtEpisode)}`,
  )

/** Where a covered entry opens, as the pins write it. */
const pairs = (bands: ArcBands): string[] =>
  bands.covered.map(
    (covered) =>
      `${covered.kind} ep ${String(covered.revealedAtEpisode)} ch ${String(covered.revealedAtChapter)}`,
  )

/**
 * Enies Lobby (ep 264–312, ch 375–430), from the One Piece Wiki:
 * Baskerville first appears in chapter 379 and episode 267; Jaguar D. Saul
 * in chapter 392 and episode 275; the Zou Zou no Mi is named in chapter 400
 * and episode 285 (Funkfreed turns into a sword for Spandam); the Inu Inu
 * no Mi, Model: Wolf in chapter 401 and episode 286. The island itself is
 * the arc's one place.
 */
describe('an arc page’s bands', () => {
  it('lists the debuts, places and fruits of an arc the reader has passed', () => {
    for (const bookmark of [episode(312), chapter(430)]) {
      const bands = bandsAt(ONE_PIECE, 'enies-lobby-arc', bookmark)

      expect(ids(bands.debuts)).toStrictEqual(
        expect.arrayContaining(['baskerville', 'jaguar-d-saul']),
      )
      expect(ids(bands.places)).toStrictEqual(['enies-lobby'])
      expect(ids(bands.powers)).toStrictEqual(
        expect.arrayContaining([
          'elephant-elephant-fruit',
          'dog-dog-fruit-model-wolf',
        ]),
      )
      expect(bands.covered).toStrictEqual([])
    }
  })

  it('covers what comes after a bookmark inside the arc, ids and names left out', () => {
    const bands = bandsAt(ONE_PIECE, 'enies-lobby-arc', episode(270))
    const sent = JSON.stringify(bands)

    expect(ids(bands.debuts)).toContain('baskerville')
    expect(pairs(bands)).toStrictEqual(
      expect.arrayContaining([
        'character ep 275 ch 392',
        'fruit ep 285 ch 400',
        'fruit ep 286 ch 401',
      ]),
    )
    for (const later of [
      'jaguar-d-saul',
      'Jaguar',
      'elephant-elephant-fruit',
      'Elephant',
      'dog-dog-fruit-model-wolf',
      'Wolf',
    ]) {
      expect(sent).not.toContain(later)
    }
  })

  it('splits a chapter reader at the chapter, between two fruits a chapter apart', () => {
    const bands = bandsAt(ONE_PIECE, 'enies-lobby-arc', chapter(400))

    expect(ids(bands.powers)).toStrictEqual(['elephant-elephant-fruit'])
    expect(pairs(bands)).toContain('fruit ep 286 ch 401')
  })

  /**
   * The One Piece Wiki: the Gomu Gomu no Mi is in chapter 1 and episode 1,
   * the first point of Romance Dawn in both units; Kalifa first uses the
   * Awa Awa no Mi in episode 293, inside Enies Lobby's episodes.
   */
  it('counts a fruit at the arc’s first point, and one inside its episodes', () => {
    const viewer = bandsAt(ONE_PIECE, 'romance-dawn', episode(4))
    const reader = bandsAt(ONE_PIECE, 'romance-dawn', chapter(7))
    const enies = bandsAt(ONE_PIECE, 'enies-lobby-arc', episode(312))

    expect(ids(viewer.powers)).toContain('gum-gum-fruit')
    expect(ids(reader.powers)).toContain('gum-gum-fruit')
    expect(ids(enies.powers)).toContain('bubble-bubble-fruit')
  })

  it('sends no band for a covered arc', () => {
    const r = readerFor(ONE_PIECE, episode(100), 'en')

    expect(arcPage('enies-lobby-arc', r)?.detail.slot.open).toBe(false)
    expect(arcBands('enies-lobby-arc', r)).toBeUndefined()
  })

  /**
   * With no bookmark the header stands at the arc's own first appearance
   * and the bands at the demo's end, episode 336 and chapter 441 (owner,
   * 2026-11-28: through Water Seven, Enies Lobby included), once the demo
   * has reached the arc (owner, 2026-12-13, #2043). Each is drawn by
   * the reader its endpoint picks (`readerAt`).
   */
  it('opens a visitor’s bands up to the demo’s end, the header at the arc’s start', () => {
    const header = arcPage(
      'enies-lobby-arc',
      readerAt('page', ONE_PIECE, {
        bookmark: null,
        id: 'enies-lobby-arc',
        locale: 'en',
      }),
    )
    const bands = visitorBands(ONE_PIECE, 'enies-lobby-arc')

    expect(header?.detail.slot.open).toBe(true)
    expect(header?.detail).not.toHaveProperty('bands')
    expect(ids(bands.debuts)).toStrictEqual(
      expect.arrayContaining(['baskerville', 'jaguar-d-saul']),
    )
    expect(ids(bands.places)).toStrictEqual(['enies-lobby'])
    expect(ids(bands.powers)).toStrictEqual(
      expect.arrayContaining([
        'elephant-elephant-fruit',
        'dog-dog-fruit-model-wolf',
      ]),
    )
    expect(bands.covered).toStrictEqual([])
    expect(bands.demo).toBe(true)
  })

  it('serves the bands and the later stories from the band reader', () => {
    expect(ENDPOINTS.loadArcBands).toMatchObject({
      drawnAt: 'band',
      reads: 'band',
    })
    expect(ENDPOINTS.loadArcStories).toMatchObject({
      drawnAt: 'band',
      reads: 'band',
    })
  })

  /**
   * One Piece's demo ends at episode 336 and chapter 441: a record past it in
   * either unit, or one source only tells, is past it.
   */
  it.each([
    { at: { revealedAtEpisode: 336, revealedAtChapter: 441 }, reached: true },
    { at: { revealedAtEpisode: 337, revealedAtChapter: 441 }, reached: false },
    { at: { revealedAtEpisode: 336, revealedAtChapter: 442 }, reached: false },
    {
      at: { revealedAtEpisode: 300, revealedAtChapter: 400, source: 'chapter' },
      reached: false,
    },
  ] as const)('holds the demo to both units: $at', ({ at, reached }) => {
    expect(reachedByDemo(at, ONE_PIECE.series)).toBe(reached)
  })

  it('claims the demo’s end only for a reader standing there', () => {
    const own = pageReader(ONE_PIECE, null, {
      id: 'enies-lobby-arc',
      locale: 'en',
    })

    expect(bandsFor('enies-lobby-arc', own)).not.toHaveProperty('demo')
  })

  /**
   * Thriller Bark (ep 337–384, ch 442–489) starts one point past the demo,
   * and the Succession Contest is the manga's alone: a visitor's bands stay
   * at the arc's own first appearance, as the header, and open nothing the
   * header's reader does not.
   */
  it.each([
    { archive: ONE_PIECE, id: 'thriller-bark-arc' },
    { archive: HUNTER, id: 'kakin-arc' },
  ])(
    'keeps a visitor’s bands at $id’s own start, past the demo',
    ({ archive, id }) => {
      const bands = visitorBands(archive, id)

      expect(bands).toStrictEqual(
        bandsFor(id, pageReader(archive, null, { id, locale: 'en' })),
      )
      expect(bands.covered.length).toBeGreaterThan(0)
      expect(bands).not.toHaveProperty('demo')
    },
  )

  /**
   * Heavens Arena (ep 27–36, ch 44–63), from the Hunter x Hunter Wiki:
   * Kastro debuts in chapter 52 and episode 31 (2011); Gido sets Battle
   * Waltz spinning in chapter 49 and episode 29 (2011). Each is covered a
   * point before its gate and open at it, in both units.
   */
  it.each([
    { id: 'kastro', band: 'debuts', kind: 'character', gate: episode(31) },
    { id: 'kastro', band: 'debuts', kind: 'character', gate: chapter(52) },
    { id: 'battle-waltz', band: 'powers', kind: 'ability', gate: episode(29) },
    { id: 'battle-waltz', band: 'powers', kind: 'ability', gate: chapter(49) },
  ] as const)('opens $id in its $band at its own gate', (pin) => {
    const at = pin.gate.mode === 'chapter' ? pin.gate.chapter : pin.gate.episode
    const before =
      pin.gate.mode === 'chapter' ? chapter(at - 1) : episode(at - 1)
    const early = bandsAt(HUNTER, 'heavens-arena-arc', before)
    const open = bandsAt(HUNTER, 'heavens-arena-arc', pin.gate)

    expect(ids(early[pin.band])).not.toContain(pin.id)
    expect(unitPairs(early, pin.gate)).toContain(`${pin.kind} ${String(at)}`)
    expect(ids(open[pin.band])).toContain(pin.id)
  })

  /**
   * The Succession Contest is the manga's alone (from chapter 340, pinned in
   * `arcs.test.ts`). The Hunter x Hunter Wiki has Tserriednich first in
   * chapter 343, in a photograph.
   */
  it('lists a manga-only arc for a chapter reader and nobody else', () => {
    const viewer = readerFor(HUNTER, episode(148), 'en')

    expect(arcPage('kakin-arc', viewer)).toBeUndefined()

    const before = bandsAt(HUNTER, 'kakin-arc', chapter(342))
    const at = bandsAt(HUNTER, 'kakin-arc', chapter(343))

    expect(ids(before.debuts)).not.toContain('tserriednich-hui-guo-rou')
    expect(unitPairs(before, chapter(343))).toContain('character 343')
    expect(ids(at.debuts)).toContain('tserriednich-hui-guo-rou')
  })

  /**
   * Kurt is named in episode 77 (2011) alone, which the manga never does
   * (`chimera-ant-ngl.ts`): an anime viewer meets him in the Chimera Ant
   * arc's debuts, and a manga reader neither meets nor counts him. The
   * arc runs chapters 186–318 (the Hunter x Hunter Wiki's arc box); a
   * reader at chapter 188 is covered exactly what opens in 189–318 and is
   * told by the manga, counted here from the whole archive, not the
   * reader's copy.
   */
  it('leaves out a character the reader’s medium does not tell, count included', () => {
    const whole = withFeatures(HUNTER)
    const later = [
      ...whole.characters.filter((record) => isAhead(record)),
      ...whole.abilities.filter((record) => isAhead(record)),
      ...whole.places.filter(
        (place) =>
          whole.placeDossierOf(place)?.arc === 'chimera-ant-arc'
          && place.revealedAtChapter > 188,
      ),
    ]
    const manga = later.filter((record) => record.source !== 'episode')
    const mid = bandsAt(HUNTER, 'chimera-ant-arc', chapter(188))
    const end = bandsAt(HUNTER, 'chimera-ant-arc', chapter(318))
    const viewer = bandsAt(HUNTER, 'chimera-ant-arc', episode(136))

    expect(manga.length).toBeLessThan(later.length)
    expect(mid.covered).toHaveLength(manga.length)
    expect(ids(end.debuts)).not.toContain('kurt')
    expect(ids(viewer.debuts)).toContain('kurt')
  })

  it('is not there for a book reader of Game of Thrones (#2002)', () => {
    const books = readerFor(THRONES, chapter(344), 'en')
    const show = readerFor(THRONES, episode(73), 'en')

    expect(THRONES.arcs.map((arc) => arcBands(arc.id, books))).toStrictEqual(
      THRONES.arcs.map(() => undefined),
    )
    expect(THRONES.arcs.map((arc) => arcPage(arc.id, show))).not.toContain(
      undefined,
    )
  })
})

/** The last point any record of the copy opens at, in a unit. */
function lastIn(archive: SeriesArchive, unit: Source): number {
  return Math.max(
    ...archive.entities.map((entity) => thresholdIn(entity, unit)),
  )
}

/**
 * The engine, against the characters page's own shelving (`shelvesOf`): at
 * the end of the anime every arc with a page lists, as its debuts, the
 * characters its shelf holds. Two derivations of one rule, so a stretch or
 * a shelf that drifts from the other fails here, in either unit: a manga
 * reader's shelves are the manga's own (#2061). Chapters are also held to
 * the wiki's Enies Lobby stretch (ch 375–430).
 */
describe('every arc’s debuts', () => {
  it.each(
    [ONE_PIECE, HUNTER].flatMap((archive) => [
      { archive, at: episode(lastIn(archive, 'episode')) },
      { archive, at: chapter(lastIn(archive, 'chapter')) },
    ]),
  )(
    'match the shelves in $archive.series.slug at $at.mode',
    ({ archive, at }) => {
      const r = readerFor(archive, at, 'en')
      const shelves = new Map(
        r.archive.bookSections.map(({ arc, characters }) => [
          arc.id,
          ids(characters).toSorted(byText),
        ]),
      )

      for (const { arc } of arcTableOf(r.archive).arcs) {
        expect(
          ids(bandsFor(arc.id, r).debuts).toSorted(byText),
          arc.id,
        ).toStrictEqual(shelves.get(arc.id) ?? [])
      }
    },
  )

  it('are the characters a chapter reader first meets in the arc’s chapters', () => {
    const r = readerFor(ONE_PIECE, chapter(430), 'en')
    const inStretch = r.archive.characters.filter(
      (character) =>
        character.revealedAtChapter >= 375
        && character.revealedAtChapter <= 430,
    )

    expect(
      ids(bandsFor('enies-lobby-arc', r).debuts).toSorted(byText),
    ).toStrictEqual(ids(inStretch).toSorted(byText))
  })
})
