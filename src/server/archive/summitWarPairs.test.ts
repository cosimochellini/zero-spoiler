import { describe, expect, it } from 'vitest'

import type { Bookmark } from '~/lib/progress/episode'
import { drawingsFor } from '~/server/archive/pages.server'
import { readerFor } from '~/server/archive/reader.server'
import { recordIn, sidesOf } from '~/test/gates'
import { loadedSeries } from '~/test/series'

const { archive } = loadedSeries('one-piece')

// Dated facts of the Summit War records whose pair was wrong (#2240), with
// the first dated entry that shows each one.
const FACTS = [
  // Camie and Pappag give their names in 386, not 385, and Dadan's kingdom is
  // named three chapters after her (#2334).
  {
    owner: 'camie',
    field: 'status',
    shows: 'alive',
    episode: 386,
    chapter: 493,
  },
  {
    owner: 'camie',
    field: 'affiliation',
    shows: 'Staff at her friend Hatchan’s takoyaki stand',
    episode: 386,
    chapter: 493,
  },
  {
    owner: 'pappag',
    field: 'status',
    shows: 'alive',
    episode: 386,
    chapter: 493,
  },
  {
    owner: 'pappag',
    field: 'affiliation',
    shows: 'Camie’s pet and master',
    episode: 386,
    chapter: 493,
  },
  {
    owner: 'curly-dadan',
    field: 'origin',
    shows: 'Mount Colubo, Goa Kingdom, East Blue',
    episode: 496,
    chapter: 585,
  },
  {
    owner: 'basil-hawkins',
    field: 'affiliation',
    shows: 'Beasts Pirates, headliner; Hawkins Pirates, captain',
    episode: 894,
    chapter: 911,
  },
  {
    owner: 'x-drake',
    field: 'affiliation',
    shows: 'Beasts Pirates, headliner; Drake Pirates, captain',
    episode: 894,
    chapter: 912,
  },
  {
    owner: 'capone-bege',
    field: 'affiliation',
    shows: 'Big Mom Pirates, member; Fire Tank Pirates, captain',
    episode: 756,
    chapter: 807,
  },
  {
    owner: 'capone-bege',
    field: 'affiliation',
    shows: 'Big Mom Pirates, combatant; Fire Tank Pirates, captain',
    episode: 826,
    chapter: 857,
  },
  {
    owner: 'capone-bege',
    field: 'devilFruit',
    shows: 'castle-castle-fruit',
    episode: 763,
    chapter: 812,
  },
  {
    owner: 'capone-bege',
    field: 'affiliation',
    shows: 'Fire Tank Pirates, on the run',
    episode: 843,
    chapter: 872,
  },
  {
    owner: 'sentomaru',
    field: 'affiliation',
    shows: 'In command of the Seraphim at Egghead, on Dr. Vegapunk’s side',
    episode: 1100,
    chapter: 1069,
  },
  {
    owner: 'emporio-ivankov',
    field: 'epithet',
    shows: 'Miracle Person',
    episode: 438,
    chapter: 537,
  },
  {
    owner: 'emporio-ivankov',
    field: 'affiliation',
    shows: 'Impel Down level 5.5, ruler',
    episode: 438,
    chapter: 537,
  },
  {
    owner: 'emporio-ivankov',
    field: 'origin',
    shows: 'Kamabakka Kingdom',
    episode: 439,
    chapter: 537,
  },
  {
    owner: 'emporio-ivankov',
    field: 'devilFruit',
    shows: 'horm-horm-fruit',
    episode: 440,
    chapter: 538,
  },
  {
    owner: 'emporio-ivankov',
    field: 'relationships',
    shows: 'Prisoner who seeks his help',
    episode: 439,
    chapter: 537,
  },
  {
    owner: 'emporio-ivankov',
    field: 'relationships',
    shows: 'Patient he treats',
    episode: 439,
    chapter: 537,
  },
  {
    owner: 'emporio-ivankov',
    field: 'relationships',
    shows: 'Revolutionary leader',
    episode: 441,
    chapter: 539,
  },
  {
    owner: 'monkey-d-dragon',
    field: 'relationships',
    shows: 'Revolutionary comrade',
    episode: 441,
    chapter: 539,
  },
  {
    owner: 'bon-clay',
    field: 'relationships',
    shows: 'Healer he seeks',
    episode: 440,
    chapter: 538,
  },
  {
    owner: 'marshall-d-teach',
    field: 'chronicle',
    shows: 'A bargaining chip',
    episode: 513,
    chapter: 595,
  },
  {
    owner: 'edward-newgate',
    field: 'chronicle',
    shows: 'Twenty-three ships, gone',
    episode: 417,
    chapter: 523,
  },
  {
    owner: 'monkey-d-dragon',
    field: 'chronicle',
    shows: 'A friend inside Impel Down',
    episode: 441,
    chapter: 539,
  },
  {
    owner: 'shanks',
    field: 'chronicle',
    shows: 'A single blow',
    episode: 1112,
    chapter: 1079,
  },
  {
    owner: 'hibari',
    field: 'chronicle',
    shows: 'Grus says no',
    episode: 1090,
    chapter: 1061,
  },
] as const

// Records whose first steps opened later than both media tell them (#2263),
// with the fields whose first step belongs to the record's own pair.
const OPENINGS = [
  {
    owner: 'catarina-devon',
    fields: ['status', 'affiliation', 'epithet', 'relationships'],
    episode: 484,
    chapter: 576,
  },
  {
    owner: 'vasco-shot',
    fields: ['status', 'affiliation', 'epithet', 'relationships'],
    episode: 484,
    chapter: 576,
  },
  {
    owner: 'san-juan-wolf',
    fields: ['status', 'affiliation', 'epithet', 'relationships'],
    episode: 484,
    chapter: 576,
  },
  {
    owner: 'avalo-pizarro',
    fields: ['status', 'affiliation', 'epithet', 'relationships'],
    episode: 484,
    chapter: 576,
  },
  {
    owner: 'jozu',
    fields: ['status', 'affiliation', 'epithet', 'devilFruit'],
    episode: 463,
    chapter: 556,
  },
  {
    owner: 'atmos',
    fields: ['status', 'affiliation', 'epithet'],
    episode: 465,
    chapter: 556,
  },
  {
    owner: 'lacroix',
    fields: ['status', 'affiliation'],
    episode: 464,
    chapter: 555,
  },
  {
    owner: 'salome',
    fields: ['status', 'affiliation'],
    episode: 484,
    chapter: 575,
  },
] as const

describe('the Summit War facts', () => {
  it.each(FACTS)(
    'opens $owner’s $field “$shows” at $episode/$chapter',
    ({ owner, field, shows, episode, chapter }) => {
      const first = archive
        .datedOf(recordIn(archive, owner), field)
        .find(({ value }) => JSON.stringify(value).includes(`"${shows}"`))

      expect(first?.gate).toMatchObject({
        revealedAtEpisode: episode,
        revealedAtChapter: chapter,
      })
    },
  )

  it.each(OPENINGS)(
    'open $owner’s first steps at $episode/$chapter',
    ({ owner, fields, episode, chapter }) => {
      const record = recordIn(archive, owner)
      const gates = fields.map(
        (field) => archive.datedOf(record, field)[0]?.gate,
      )

      expect(gates).toMatchObject(
        fields.map(() => ({
          revealedAtEpisode: episode,
          revealedAtChapter: chapter,
        })),
      )
    },
  )

  // A bounty is a number, so no quoted text finds it.
  it('raises Bege’s bounty at 763/812', () => {
    const raised = archive
      .datedOf(recordIn(archive, 'capone-bege'), 'bounty')
      .find(({ value }) => value === 300_000_000)

    expect(raised?.gate).toMatchObject({
      revealedAtEpisode: 763,
      revealedAtChapter: 812,
    })
  })
})

/** Ivankov's drawing at a bookmark, as text to look a stroke up in. */
function ivankovAt(bookmark: Bookmark): string {
  const reader = readerFor(archive, bookmark, 'en')

  return JSON.stringify(drawingsFor(['emporio-ivankov'], reader))
}

describe('the drawings of Ivankov', () => {
  it.each([
    {
      shows: 'the needle',
      stroke:
        'M10 192L16 164L26 161L39 174L30 192ZM25 162L30 157L42 169L39 174M36 162L58 140',
      episode: 439,
      chapter: 537,
    },
    {
      shows: 'the pennant',
      stroke: 'M116 192V162L154 170L116 183Z',
      episode: 441,
      chapter: 539,
    },
  ])('show $shows from $episode/$chapter', ({ stroke, ...pin }) => {
    const shown = sidesOf(pin, archive.series).map(({ before, reached }) => [
      ivankovAt(before).includes(stroke),
      ivankovAt(reached).includes(stroke),
    ])

    expect(shown).toStrictEqual([
      [false, true],
      [false, true],
    ])
  })
})
