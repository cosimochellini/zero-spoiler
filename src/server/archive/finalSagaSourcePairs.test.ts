import { describe, expect, it } from 'vitest'

import { recordIn } from '~/test/gates'
import { loadedSeries } from '~/test/series'

const { archive } = loadedSeries('one-piece')

// The final saga stories and cards whose pair or wording the re-sourcing to
// wiki pages set or moved (#2275), with the first dated entry that shows each.
const FACTS = [
  {
    owner: 'prince-grus',
    field: 'chronicle',
    shows: 'Soldiers of clay',
    episode: 1114,
    chapter: 1080,
  },
  {
    owner: 'doll',
    field: 'relationships',
    shows: 'Doll joins Bluegrass on a Sea Beast Weapon to attack from the sea.',
    episode: 1142,
    chapter: 1108,
  },
  {
    owner: 'bluegrass',
    field: 'relationships',
    shows:
      'Bluegrass carries Doll on a Sea Beast Weapon to take on the giants.',
    episode: 1142,
    chapter: 1108,
  },
  {
    owner: 'nefertari-lili',
    field: 'chronicle',
    shows: 'The full name',
    episode: 1119,
    chapter: 1085,
  },
  {
    owner: 'im',
    field: 'chronicle',
    shows: 'The name Im asks for',
    episode: 1119,
    chapter: 1085,
  },
  {
    owner: 'conney',
    field: 'chronicle',
    shows: 'she is taken for Bonney',
    episode: 1133,
    chapter: 1099,
  },
  {
    owner: 'figarland-garling',
    field: 'chronicle',
    shows: 'Science and Defence',
    episode: 1155,
    chapter: 1125,
  },
  {
    owner: 'joy-boy',
    field: 'chronicle',
    shows: 'The defeat',
    episode: 1149,
    chapter: 1116,
  },
  {
    owner: 'joy-boy',
    field: 'chronicle',
    shows: 'When the time is right',
    episode: 1153,
    chapter: 1122,
  },
  {
    owner: 'emet',
    field: 'chronicle',
    shows: 'Out of the sea',
    episode: 1151,
    chapter: 1119,
  },
  {
    owner: 'emet',
    field: 'chronicle',
    shows: 'At Luffy’s side',
    episode: 1152,
    chapter: 1120,
  },
  {
    owner: 'emet',
    field: 'chronicle',
    shows: 'The stored Haki',
    episode: 1153,
    chapter: 1122,
  },
  {
    owner: 'emet',
    field: 'relationships',
    shows: 'Emet still reaches for Joy Boy',
    episode: 1151,
    chapter: 1119,
  },
  {
    owner: 'emet',
    field: 'relationships',
    shows: 'Emet releases the Haki Joy Boy stored',
    episode: 1153,
    chapter: 1122,
  },
  {
    owner: 'joy-boy',
    field: 'relationships',
    shows: 'Joy Boy stored his Haki inside Emet',
    episode: 1153,
    chapter: 1122,
  },
  {
    owner: 'alpha',
    field: 'chronicle',
    shows: 'The escape',
    episode: 1135,
    chapter: 1101,
  },
  {
    owner: 'clapp',
    field: 'origin',
    shows: 'Sorbet Kingdom',
    episode: 1129,
    chapter: 1095,
  },
] as const

describe('the re-sourced final saga facts', () => {
  it.each(FACTS)(
    'opens $owner’s $field “$shows” at $episode/$chapter',
    ({ owner, field, shows, episode, chapter }) => {
      const first = archive
        .datedOf(recordIn(archive, owner), field)
        .find(({ value }) => JSON.stringify(value).includes(shows))

      expect(first?.gate).toMatchObject({
        revealedAtEpisode: episode,
        revealedAtChapter: chapter,
      })
    },
  )
})

// The giants start to leave Egghead at episode 1150 and chapter 1117: no card
// of Doll's or Bluegrass's may tell of an escape before then.
const ESCAPE = /escap|in fuga|giants’ ship|nave dei giganti/u

describe('the cards before the giants leave', () => {
  it.each(['doll', 'bluegrass'])(
    'keeps the escape off %s’s early cards',
    (owner) => {
      const early = archive
        .datedOf(recordIn(archive, owner), 'relationships')
        .filter(
          ({ gate }) =>
            gate.revealedAtEpisode < 1150 || gate.revealedAtChapter < 1117,
        )
        .flatMap(({ value }) => value)
        .flatMap(({ summary }) => [summary.en, summary.it])

      expect(early.length).toBeGreaterThan(0)
      expect(early.filter((text) => ESCAPE.test(text))).toStrictEqual([])
    },
  )
})

// The anime gives Joy Boy's instruction about the right moment at episode 1153:
// no story or card of Joy Boy's or Emet's may tell it before then.
const RIGHT_MOMENT = /right (?:moment|time)|time was right|momento giusto/u

describe('the texts before Emet releases the Haki', () => {
  it.each(['joy-boy', 'emet'])('keeps the instruction off %s’s', (owner) => {
    const early = (['chronicle', 'relationships'] as const)
      .flatMap((field) => archive.datedOf(recordIn(archive, owner), field))
      .filter(
        ({ gate }) =>
          gate.revealedAtEpisode < 1153 || gate.revealedAtChapter < 1122,
      )

    expect(early.length).toBeGreaterThan(0)
    expect(JSON.stringify(early.map(({ value }) => value))).not.toMatch(
      RIGHT_MOMENT,
    )
  })
})
