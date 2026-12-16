import { describe, expect, it } from 'vitest'

import { toldIn } from '~/data/reveal'
import { hunterExam } from '~/data/series/hunter-x-hunter/records/hunter-exam'
import { trickTower } from '~/data/series/hunter-x-hunter/records/trick-tower'
import { zevil } from '~/data/series/hunter-x-hunter/records/zevil'
import type { Entity, LocalizedText, Opened } from '~/data/types'
import { type Locale, LOCALES } from '~/i18n/locales'
import type { Bookmark } from '~/lib/progress/episode'
import { thresholdIn } from '~/lib/progress/spoiler'
import { foldName, matchFolded } from '~/lib/search/fold'
import type { RecordView, SearchableCharacter, Slot } from '~/lib/view/records'
import { leaksOf } from '~/test/fog'
import {
  bookmarkAt as bookmark,
  gateCases,
  recordIds,
  recordIn,
} from '~/test/gates'
import { loadedSeries } from '~/test/series'

import { onboardingPage } from './onboarding.server'
import {
  characterPage,
  charactersPage,
  drawingsFor,
  shelvesPage,
} from './pages.server'
import { placePage } from './placePage.server'
import { placesPage } from './places.server'
import { characterOf, factsOf } from './project.server'
import { type Reader, readerFor } from './reader.server'

const series = loadedSeries('hunter-x-hunter')
const { archive } = series
const leaksIn = leaksOf(series)

// The named scenes of episodes 1–6 / chapters 1–12, not the wiki debut floors;
// the first eight rows' scenes are their debuts too (Hunter x Hunter Wiki
// infoboxes and the Episode 1–2 and Chapter 1–4 summaries, read 2026-12-15).
const RECORDS = [
  { id: 'gon-freecss', episode: 1, chapter: 1, kind: 'character' },
  { id: 'mito-freecss', episode: 1, chapter: 1, kind: 'character' },
  { id: 'whale-island', episode: 1, chapter: 1, kind: 'place' },
  { id: 'leorio-paradinight', episode: 1, chapter: 2, kind: 'character' },
  { id: 'kurapika', episode: 1, chapter: 2, kind: 'character' },
  { id: 'katzo', episode: 1, chapter: 2, kind: 'character' },
  { id: 'dolle-harbor', episode: 2, chapter: 3, kind: 'place' },
  { id: 'kiriko', episode: 2, chapter: 4, kind: 'character' },
  { id: 'tonpa', episode: 3, chapter: 5, kind: 'character' },
  { id: 'hisoka', episode: 3, chapter: 5, kind: 'character' },
  { id: 'todo', episode: 3, chapter: 5, kind: 'character' },
  { id: 'geretta', episode: 3, chapter: 5, kind: 'character' },
  {
    id: 'cherry',
    episode: 3,
    chapter: 5,
    kind: 'character',
    source: 'chapter',
  },
  { id: 'hanzo', episode: 3, chapter: 6, kind: 'character' },
  { id: 'nicholas', episode: 3, chapter: 6, kind: 'character' },
  { id: 'satotz', episode: 3, chapter: 6, kind: 'character' },
  { id: 'killua', episode: 4, chapter: 6, kind: 'character' },
  { id: 'menchi', episode: 6, chapter: 10, kind: 'character' },
  { id: 'buhara', episode: 6, chapter: 10, kind: 'character' },
  { id: 'netero', episode: 6, chapter: 12, kind: 'character' },
  { id: 'zaban-city', episode: 3, chapter: 5, kind: 'place' },
  { id: 'milsy-wetlands', episode: 4, chapter: 7, kind: 'place' },
  { id: 'visca-forest-preserve', episode: 6, chapter: 10, kind: 'place' },
  { id: 'split-mountain', episode: 6, chapter: 12, kind: 'place' },
] as const

const UNITS = ['episode', 'chapter'] as const
type Unit = (typeof UNITS)[number]

function pageOf(entity: Entity, r: Reader): unknown {
  return entity.kind === 'character' ?
      characterPage(entity.id, r)
    : placePage(entity.id, r)
}

function searched(id: string, r: Reader): SearchableCharacter {
  const found = shelvesPage(r)
    .flatMap((shelf) => shelf.open)
    .find((record) => record.id === id)
  if (found === undefined) {
    throw new Error(`Missing searchable Hunter Exam character: ${id}`)
  }
  return found
}

function localized(value: LocalizedText | string, locale: Locale): string {
  return typeof value === 'string' ? value : value[locale]
}

// One anime episode can supersede several distinct manga steps.
function lastAtGate(
  entry: Opened<unknown>,
  later: Opened<unknown>[],
  mode: Unit,
): boolean {
  return later.every(
    (next) => thresholdIn(next.gate, mode) !== thresholdIn(entry.gate, mode),
  )
}

// A record one source alone names is read in that unit only (#833).
const CASES = gateCases([...RECORDS], archive.series).map((row) => ({
  ...row,
  mode: row.unit,
}))
const CHARACTERS = CASES.filter(({ kind }) => kind === 'character')
const FACTS = CHARACTERS.flatMap((row) =>
  (['affiliation', 'epithet', 'origin', 'status'] as const).flatMap((field) =>
    archive
      .datedOf(recordIn(archive, row.id), field)
      .filter((entry) => toldIn(entry.gate, row.mode))
      .filter((entry, index, entries) =>
        lastAtGate(entry, entries.slice(index + 1), row.mode),
      )
      .filter((entry, index, entries) => {
        const previous = entries[index - 1]
        return (
          previous === undefined
          || localized(previous.value, row.locale)
            !== localized(entry.value, row.locale)
        )
      })
      .map((entry) => ({ ...row, field, entry })),
  ),
)
const FORMS = [
  {
    id: 'zaban-city',
    episode: 3,
    chapter: 5,
    form: 'city',
    en: 'City',
    it: 'Città',
  },
  {
    id: 'milsy-wetlands',
    episode: 4,
    chapter: 7,
    form: 'wetland',
    en: 'Wetlands',
    it: 'Palude',
  },
  {
    id: 'visca-forest-preserve',
    episode: 6,
    chapter: 10,
    form: 'forest',
    en: 'Forest preserve',
    it: 'Riserva forestale',
  },
  {
    id: 'split-mountain',
    episode: 6,
    chapter: 12,
    form: 'mountain',
    en: 'Mountain',
    it: 'Montagna',
  },
]
const FORM_CASES = gateCases(FORMS, archive.series).map((row) => ({
  ...row,
  mode: row.unit,
}))

function featuredAt(mode: Unit, count: number, locale: Locale): string[] {
  const r = readerFor(archive, bookmark(mode, count), locale)
  return charactersPage(r).featuredOpen.map(({ id }) => id)
}

function filedAt(id: string, r: Reader): Slot<RecordView>[] | undefined {
  const page = placePage(id, r)
  if (page === undefined || !('detail' in page) || !page.detail.slot.open) {
    throw new Error(`Expected open place: ${id}`)
  }
  return page.detail.slot.record.dossier?.filedHere
}

// Trick Tower and Zevil Island file their own records, listed by their tests.
const LATER = new Set(
  [...trickTower.entries, ...zevil.entries].map(({ id }) => id),
)

describe('the Hunter Exam’s first two phases', () => {
  it('files exactly these records', () => {
    expect(
      recordIds(hunterExam.entries.filter(({ id }) => !LATER.has(id))),
    ).toStrictEqual(recordIds([...RECORDS]))
  })

  it('gives a new visitor the exam and its five leads without later records', () => {
    const demo = onboardingPage(null, readerFor(archive, null, 'en'))

    expect(demo.arcs.map(({ id }) => id)).toStrictEqual(['hunter-exam-arc'])
    expect(demo.cast.map(({ id }) => id)).toStrictEqual([
      'gon-freecss',
      'kurapika',
      'leorio-paradinight',
      'hisoka',
      'killua',
    ])
    expect(JSON.stringify(demo)).not.toContain('Ging Freecss')
  })

  it.each(CASES)(
    'opens $id only at its named scene in $mode ($locale)',
    (row) => {
      const { id, episode, chapter, kind, before, locale } = row
      const entity = recordIn(archive, id)

      expect(entity).toMatchObject({
        kind,
        revealedAtEpisode: episode,
        revealedAtChapter: chapter,
      })

      const hidden = readerFor(archive, before, locale)
      const reached = readerFor(archive, row.reached, locale)
      const covered = pageOf(entity, hidden)
      const opened = pageOf(entity, reached)

      expect(covered).toMatchObject({ detail: { slot: { open: false } } })
      expect(opened).toMatchObject({
        detail: {
          slot: { open: true, record: { id, name: entity.name[locale] } },
        },
      })
      expect(drawingsFor([id], hidden)).toStrictEqual({})
      expect(drawingsFor([id], reached)[id]?.length).toBeGreaterThan(3)

      const pages = [
        covered,
        charactersPage(hidden),
        shelvesPage(hidden),
        placesPage(hidden),
        drawingsFor([id], hidden),
      ]

      expect(leaksIn(pages, before)).toStrictEqual([])
      expect(JSON.stringify(pages)).not.toContain(`"${id}"`)
    },
  )

  it.each(CHARACTERS)(
    'makes $id searchable by either locale’s name in $mode ($locale)',
    ({ id, mode, episode, chapter, locale }) => {
      const entity = recordIn(archive, id)
      const r = readerFor(
        archive,
        bookmark(mode, mode === 'episode' ? episode : chapter),
        locale,
      )
      const entry = searched(id, r)

      expect(matchFolded(entry, foldName(entity.name.it)).matches).toBe(true)
      expect(matchFolded(entry, foldName(entity.name.en)).matches).toBe(true)
    },
  )

  it.each(FACTS)(
    'gates $id’s $field in $mode ($locale)',
    ({ id, mode, locale, field, entry }) => {
      const entity = recordIn(archive, id)
      const threshold =
        mode === 'episode' ?
          entry.gate.revealedAtEpisode
        : entry.gate.revealedAtChapter
      const before = readerFor(archive, bookmark(mode, threshold - 1), locale)
      const at = readerFor(archive, bookmark(mode, threshold), locale)

      expect(factsOf(entity, before)).not.toHaveProperty(
        field,
        localized(entry.value, locale),
      )
      expect(factsOf(entity, at)).toHaveProperty(
        field,
        localized(entry.value, locale),
      )
    },
  )

  it.each(FORM_CASES)(
    'opens $form’s label with $id in $mode ($locale)',
    (row) => {
      const before = readerFor(archive, row.before, row.locale)
      const at = readerFor(archive, row.reached, row.locale)

      expect(placesPage(before).words?.forms ?? {}).not.toHaveProperty(row.form)
      expect(placesPage(at).words?.forms).toHaveProperty(
        row.form,
        row[row.locale],
      )
      expect(placePage(row.id, before)).toMatchObject({
        detail: { slot: { open: false } },
      })
      expect(placePage(row.id, at)).toMatchObject({
        detail: {
          slot: {
            record: {
              dossier: { words: { forms: { [row.form]: row[row.locale] } } },
            },
          },
        },
      })
    },
  )

  it.each(
    [
      {
        place: 'zaban-city',
        character: 'killua',
        mode: 'episode' as const,
        before: 3,
        at: 4,
      },
      {
        place: 'zaban-city',
        character: 'killua',
        mode: 'chapter' as const,
        before: 5,
        at: 6,
      },
      {
        place: 'visca-forest-preserve',
        character: 'netero',
        mode: 'chapter' as const,
        before: 10,
        at: 12,
      },
    ].flatMap((row) => LOCALES.map((locale) => ({ ...row, locale }))),
  )('gates $character on $place’s dossier in $mode ($locale)', (row) => {
    const before = readerFor(
      archive,
      bookmark(row.mode, row.before),
      row.locale,
    )
    const at = readerFor(archive, bookmark(row.mode, row.at), row.locale)

    expect(JSON.stringify(placePage(row.place, before))).not.toContain(
      `"${row.character}"`,
    )

    const character = filedAt(row.place, at)?.find(
      (slot) => slot.open && slot.record.id === row.character,
    )

    expect(character).toMatchObject({
      open: true,
      record: { id: row.character },
    })
  })

  it.each(UNITS.flatMap((mode) => LOCALES.map((locale) => ({ mode, locale }))))(
    'gates the two new featured characters in $mode ($locale)',
    ({ mode, locale }) => {
      const hisoka = mode === 'episode' ? 3 : 5
      const killua = mode === 'episode' ? 4 : 6

      expect(featuredAt(mode, hisoka - 1, locale)).not.toContain('hisoka')
      expect(featuredAt(mode, hisoka, locale)).toContain('hisoka')
      expect(featuredAt(mode, killua - 1, locale)).not.toContain('killua')
      expect(featuredAt(mode, killua, locale)).toContain('killua')
    },
  )

  it.each(LOCALES)(
    'keeps deferred names and identities absent (%s)',
    (locale) => {
      const r = readerFor(archive, bookmark('episode', 6), locale)
      const sent = JSON.stringify([
        shelvesPage(r),
        charactersPage(r),
        placesPage(r),
        ...archive.characters.map(({ id }) => characterPage(id, r)),
      ])

      expect(sent).not.toMatch(/Gittarackur|Illumi|Mamen|Beans|Zoldyck|Morow/iu)

      expect(archive.getEntity('illumi-zoldyck')).toBeUndefined()
      expect(archive.getEntity('mamen-beans')).toBeUndefined()
    },
  )
})

// The seven who pass are Hunters from the briefing that licenses them,
// episode 21 and chapter 37 (#920); Killua, disqualified, stays an applicant.
const PASSED = [
  'gon-freecss',
  'kurapika',
  'leorio-paradinight',
  'hisoka',
  'hanzo',
  'pokkle',
  'gittarackur',
].flatMap((id) =>
  UNITS.flatMap((mode) => LOCALES.map((locale) => ({ id, mode, locale }))),
)
const APPLICANT = { en: 'Hunter Exam applicant', it: 'Aspirante Hunter' }
// Netflix S03E09, inside Yorknew City: the issue's own probe.
const IN_YORKNEW: Bookmark = { mode: 'season', season: 3, episode: 9 }

function roleAt(id: string, at: Bookmark, locale: Locale): string | undefined {
  return characterOf(recordIn(archive, id), readerFor(archive, at, locale)).role
}

describe('the roles the Hunter Exam changes', () => {
  it.each(PASSED)(
    'makes $id a Hunter at the briefing in $mode ($locale)',
    (row) => {
      const licensed = row.mode === 'episode' ? 21 : 37

      expect(roleAt(row.id, bookmark(row.mode, licensed - 1), row.locale)).toBe(
        APPLICANT[row.locale],
      )
      expect(roleAt(row.id, bookmark(row.mode, licensed), row.locale)).toBe(
        'Hunter',
      )
    },
  )

  it.each(LOCALES)('reads Gon and Killua as the issue asks (%s)', (locale) => {
    expect(roleAt('gon-freecss', bookmark('episode', 20), locale)).toBe(
      APPLICANT[locale],
    )
    expect(roleAt('gon-freecss', bookmark('episode', 22), locale)).toBe(
      'Hunter',
    )
    expect(roleAt('gon-freecss', IN_YORKNEW, locale)).toBe('Hunter')
    expect(roleAt('killua', bookmark('episode', 22), locale)).toBe(
      APPLICANT[locale],
    )
    expect(roleAt('killua', IN_YORKNEW, locale)).toBe(APPLICANT[locale])
  })

  it('steps the onboarding dial from applicant to Hunter', () => {
    const r = readerFor(archive, null, 'en')
    const gon = onboardingPage(null, r).cast.find(
      ({ id }) => id === 'gon-freecss',
    )

    expect(gon?.role).toStrictEqual([
      { revealedAtEpisode: 1, revealedAtChapter: 1, value: APPLICANT.en },
      { revealedAtEpisode: 21, revealedAtChapter: 37, value: 'Hunter' },
    ])
  })
})
