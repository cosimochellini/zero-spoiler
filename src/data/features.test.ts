import { describe, expect, it } from 'vitest'

import type { Bookmark } from '~/lib/progress/episode'
import { powerPage, seatsHeldBy } from '~/server/archive/power.server'
import { readerFor } from '~/server/archive/reader.server'
import {
  EARLY,
  FIXTURE_BODY,
  LATE,
  MIDWAY,
  POWER_ARCHIVE,
  THRONE,
} from '~/test/power'

import {
  type Holding,
  type ReaderSeat,
  type Seat,
  withFeatures,
} from './features'
import type { Entity, SeriesArchive } from './types'

/**
 * The gates `withFeatures` hands a feature's dated entries out with: the
 * later of the entry's own and its records', told by the one source they
 * name, and a throw when two name different ones (#2058). The seat rules the
 * power page reads those gates by are held at the end.
 */

const chapter = (at: number): Bookmark => ({ mode: 'chapter', chapter: at })

/** A record pinned after every entry dated below, told by the anime alone. */
const LATER: Pick<
  Entity,
  'revealedAtChapter' | 'revealedAtEpisode' | 'source'
> = { revealedAtEpisode: 200, revealedAtChapter: 250, source: 'episode' }

/** The fixture archive with one body of these seats. */
function withSeats(...seats: Seat[]): SeriesArchive {
  return {
    ...POWER_ARCHIVE,
    features: {
      ...POWER_ARCHIVE.features,
      power: { bodies: [{ ...FIXTURE_BODY, seats }] },
    },
  }
}

/** The first seat of the first body, as `withFeatures` hands it out. */
function firstSeat(archive: SeriesArchive): ReaderSeat | undefined {
  return withFeatures(archive).bodies[0]?.seats[0]
}

/** `EARLY` seated at the body's gate. */
const SEATED: Holding = {
  episode: EARLY.revealedAtEpisode,
  chapter: EARLY.revealedAtChapter,
  value: EARLY.id,
}

/** A seat held by `EARLY` from the body's gate, told `MIDWAY` by the manga. */
const TOLD_LATE: Seat = {
  ...THRONE,
  told: {
    revealedAtEpisode: MIDWAY.episode,
    revealedAtChapter: MIDWAY.chapter,
    source: 'chapter',
  },
  holders: [SEATED],
}

/** A fruit pinned after the redrawing below, which is dated at the start. */
const FRUIT: Entity = { ...EARLY, ...LATER, id: 'fixture-fruit' }

/** The fixture archive with `FRUIT` as its one redrawn fruit. */
const FRUIT_ARCHIVE: SeriesArchive = {
  ...POWER_ARCHIVE,
  features: {
    ...POWER_ARCHIVE.features,
    fruits: {
      eatersOf: () => [],
      fruitFormOf: () => undefined,
      fruitLogOf: () => undefined,
      fruits: [FRUIT],
      fruitsOfForm: () => [],
      getFruit: (id) => (id === FRUIT.id ? FRUIT : undefined),
      fruitRedrawn: {
        [FRUIT.id]: [{ episode: 1, chapter: 1, look: 'real', value: [] }],
      },
    },
  },
}

describe('withFeatures', () => {
  it('gives a holding the later of its own, its seat’s and its body’s gate, and the seat’s source', () => {
    expect(firstSeat(withSeats(TOLD_LATE))?.holders[0]?.gate).toStrictEqual({
      revealedAtEpisode: MIDWAY.episode,
      revealedAtChapter: MIDWAY.chapter,
      source: 'chapter',
    })
  })

  it('gives a visit to a place of one source the place’s pair and source', () => {
    const port: Entity = { ...EARLY, ...LATER, id: 'fixture-port' }
    const archive: SeriesArchive = {
      ...POWER_ARCHIVE,
      placeDossierOf: (entity) =>
        entity.id === port.id ?
          {
            arc: 'fixture-arc',
            filedHere: [],
            form: 'port',
            landmark: { en: 'A pier.', it: 'Un molo.' },
            log: { en: 'A log.', it: 'Un diario.' },
            region: 'far',
            visits: [
              {
                episode: 1,
                chapter: 1,
                value: { en: 'Back.', it: 'Di nuovo.' },
              },
            ],
          }
        : undefined,
    }
    const [visit] = withFeatures(archive).placeDossierOf(port)?.visits ?? []

    expect(visit?.gate).toStrictEqual({
      revealedAtEpisode: 200,
      revealedAtChapter: 250,
      source: 'episode',
    })
  })

  it('gives a fruit’s redrawing dated before the fruit the fruit’s pair', () => {
    expect(
      withFeatures(FRUIT_ARCHIVE).fruitRedrawn[FRUIT.id]?.[0]?.gate,
    ).toStrictEqual({
      revealedAtEpisode: 200,
      revealedAtChapter: 250,
      source: 'episode',
    })
  })

  it('throws on a seat or a holding told by another source than its body', () => {
    // The fixture body is told by both media, with a manga-only version.
    const body = { ...FIXTURE_BODY, source: 'chapter' as const }
    const archive = (seats: Seat[]): SeriesArchive => ({
      ...POWER_ARCHIVE,
      features: {
        ...POWER_ARCHIVE.features,
        power: { bodies: [{ ...body, seats }] },
      },
    })
    const animeTold = { ...THRONE.told, source: 'episode' as const }

    expect(() =>
      withFeatures(archive([{ ...THRONE, holders: [], told: animeTold }])),
    ).toThrow('warlords Fixture Throne names two different sources')
    expect(() =>
      withFeatures(
        archive([{ ...THRONE, holders: [{ ...SEATED, source: 'episode' }] }]),
      ),
    ).toThrow('warlords Fixture Throne @')
    expect(() => withFeatures(archive([TOLD_LATE]))).not.toThrow()
  })
})

/** A vacant seat from the body's gate, so the body stays listed. */
const STOOL: Seat = {
  told: THRONE.told,
  title: { en: 'Fixture Stool', it: 'Sgabello di prova' },
  holders: [{ ...SEATED, value: null }],
}

/** The throne, passed `MIDWAY` from `EARLY` to `next`. */
function passedTo(next: Entity): SeriesArchive {
  const archive = withSeats(
    { ...THRONE, holders: [SEATED, { ...MIDWAY, value: next.id }] },
    STOOL,
  )

  return {
    ...archive,
    getCharacter: (id) => (id === next.id ? next : archive.getCharacter(id)),
  }
}

/** The throne's holder at a chapter, or its state. */
function throneAt(archive: SeriesArchive, at: number): string | undefined {
  const seat = powerPage(readerFor(archive, chapter(at), 'en')).bodies[0]
    ?.seats[0]

  return seat?.state === 'held' ? seat.holder.id : seat?.state
}

describe('the seat rules', () => {
  it('fog a seat passed to a holder the reader has not met', () => {
    const archive = passedTo(LATE)

    expect(throneAt(archive, MIDWAY.chapter - 1)).toBe(EARLY.id)
    expect(throneAt(archive, MIDWAY.chapter)).toBe('unknown')
    expect(throneAt(archive, LATE.revealedAtChapter)).toBe(LATE.id)
  })

  it('keep the holder before a change to someone only the other medium has', () => {
    const archive = passedTo({
      ...LATE,
      id: 'late-episode-only',
      source: 'episode',
    })

    expect(throneAt(archive, LATE.revealedAtChapter)).toBe(EARLY.id)
  })

  it('name no holder on their own page before the seat is told', () => {
    const archive = withSeats(TOLD_LATE)
    const held = (at: number): string[] =>
      seatsHeldBy(EARLY, readerFor(archive, chapter(at), 'en')).map(
        ({ title }) => title,
      )

    expect(held(MIDWAY.chapter - 1)).toStrictEqual([])
    expect(held(MIDWAY.chapter)).toStrictEqual(['Fixture Throne'])
  })
})
