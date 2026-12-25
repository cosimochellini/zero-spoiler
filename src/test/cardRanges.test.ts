import { describe, expect, it } from 'vitest'

import type { Relationship, SeriesArchive, Timeline } from '~/data/types'
import type { Locale } from '~/i18n/locales'
import { cardRanges } from '~/test/cardRanges'
import type { Unit } from '~/test/gates'
import { relationshipArchive } from '~/test/relationships'
import { heldFaults, type HeldRow } from '~/test/thronesRelationships'

const card = (
  character: string,
  summary: string,
  type = 'Ally',
): Relationship => ({
  character,
  type: { en: type, it: `${type} (it)` },
  summary: { en: summary, it: `${summary} (it)` },
})

/** The same words in both languages. */
const both = (words: string): Record<Locale, string> => ({
  en: words,
  it: words,
})

/** An owner's snapshots in a series of 20 episodes and 20 chapters. */
function archiveOf(snapshots: Timeline<Relationship[]>): SeriesArchive {
  const archive = relationshipArchive({ extraCharacters: ['guest'], snapshots })

  return {
    ...archive,
    series: { ...archive.series, episodeCeiling: 20, chapterCeiling: 20 },
  }
}

/** The ranges as `from-through person type: words`, then the repeats. */
function listed(snapshots: Timeline<Relationship[]>, unit: Unit): string[] {
  return cardRanges(archiveOf(snapshots), 'owner', unit).map(
    ({ card: { character, summary, type }, carried, from, through }) =>
      `${String(from)}-${String(through)} ${character} ${type.en}: ${summary.en} [${carried.join(',')}]`,
  )
}

describe('how long a card stays on the page', () => {
  it('ends a replaced card one count before its replacement, in each medium', () => {
    const snapshots = [
      { episode: 5, chapter: 7, value: [card('target', 'Old.')] },
      { episode: 9, chapter: 12, value: [card('target', 'New.')] },
    ]

    expect(listed(snapshots, 'episode')).toStrictEqual([
      '5-8 target Ally: Old. []',
      '9-20 target Ally: New. []',
    ])
    expect(listed(snapshots, 'chapter')).toStrictEqual([
      '7-11 target Ally: Old. []',
      '12-20 target Ally: New. []',
    ])
  })

  it('ends a card the next snapshot drops', () => {
    expect(
      listed(
        [
          {
            episode: 5,
            chapter: 7,
            value: [card('target', 'Old.'), card('guest', 'Stays.')],
          },
          { episode: 9, chapter: 12, value: [card('guest', 'Stays.')] },
        ],
        'episode',
      ),
    ).toStrictEqual(['5-8 target Ally: Old. []', '5-20 guest Ally: Stays. [9]'])
  })

  it('runs through every snapshot that repeats the card and names each', () => {
    expect(
      listed(
        [
          { episode: 5, chapter: 7, value: [card('target', 'Same.')] },
          { episode: 9, chapter: 12, value: [card('target', 'Same.')] },
          { episode: 11, chapter: 14, value: [card('target', 'Same.')] },
          { episode: 15, chapter: 18, value: [card('target', 'New.')] },
        ],
        'chapter',
      ),
    ).toStrictEqual([
      '7-17 target Ally: Same. [12,14]',
      '18-20 target Ally: New. []',
    ])
  })

  it('starts again when a card is retyped with the same words, or comes back', () => {
    expect(
      listed(
        [
          { episode: 5, chapter: 7, value: [card('target', 'Same.')] },
          { episode: 9, chapter: 12, value: [card('target', 'Same.', 'Foe')] },
          { episode: 15, chapter: 18, value: [card('target', 'Same.')] },
        ],
        'episode',
      ),
    ).toStrictEqual([
      '5-8 target Ally: Same. []',
      '9-14 target Foe: Same. []',
      '15-20 target Ally: Same. []',
    ])
  })

  it('starts again when only the Italian changes', () => {
    const same = card('target', 'Same.')

    expect(
      listed(
        [
          { episode: 5, chapter: 7, value: [same] },
          {
            episode: 9,
            chapter: 12,
            value: [{ ...same, summary: { ...same.summary, it: 'Altro.' } }],
          },
        ],
        'episode',
      ),
    ).toStrictEqual(['5-8 target Ally: Same. []', '9-20 target Ally: Same. []'])
  })

  it('keeps a snapshot of one medium out of the other', () => {
    const snapshots: Timeline<Relationship[]> = [
      { episode: 5, chapter: 7, value: [card('target', 'Both.')] },
      {
        episode: 9,
        chapter: 12,
        source: 'chapter',
        value: [card('target', 'Books.')],
      },
    ]

    expect(listed(snapshots, 'episode')).toStrictEqual([
      '5-20 target Ally: Both. []',
    ])
    expect(listed(snapshots, 'chapter')).toStrictEqual([
      '7-11 target Ally: Both. []',
      '12-20 target Ally: Books. []',
    ])
  })

  it('names an owner that is not a character', () => {
    expect(() => cardRanges(archiveOf([]), 'nobody', 'episode')).toThrow(
      'nobody is not a character of one-piece',
    )
  })
})

describe('a row held over its range', () => {
  // Rewritten at 9, dropped at 13, back with the first words at 16.
  const archive = archiveOf([
    { episode: 5, chapter: 7, value: [card('target', 'He serves.')] },
    { episode: 9, chapter: 12, value: [card('target', 'He left.', 'Foe')] },
    {
      episode: 11,
      chapter: 14,
      value: [card('target', 'He left. He died.', 'Foe')],
    },
    { episode: 13, chapter: 16, value: [card('guest', 'New.')] },
    { episode: 16, chapter: 19, value: [card('target', 'He serves.')] },
  ])
  const faults = (row: Partial<HeldRow>): string[] =>
    heldFaults(
      archive,
      { owner: 'owner', person: 'target', unit: 'episode', at: 9, ...row },
      'en',
    )

  it('passes the words and type a card keeps, and the ones that are gone', () => {
    expect(
      faults({
        through: 12,
        words: both('He left'),
        type: { en: 'Foe', it: 'Foe (it)' },
        gone: { en: ['serves'] },
        goneType: { en: 'Ally' },
      }),
    ).toStrictEqual([])
  })

  it('fails old words a later card brings back', () => {
    expect(
      faults({ gone: { en: ['serves'] }, goneType: { en: 'Ally' } }),
    ).toStrictEqual([
      'episode 16-20 is still typed "Ally"',
      'episode 16-20 still says "serves"',
    ])
  })

  it('fails old words still on the card at the pin, and not before it', () => {
    expect(
      faults({ at: 8, through: 9, gone: { en: ['serves'] } }),
    ).toStrictEqual(['episode 5-8 still says "serves"'])
  })

  it('holds the words only while the card at the pin stays, with no `through`', () => {
    expect(faults({ words: both('left') })).toStrictEqual([])
    expect(faults({ words: both('died') })).toStrictEqual([
      'episode 9-10 does not say "died"',
    ])
  })

  it('fails a type or words that change before `through`', () => {
    expect(
      faults({ at: 5, through: 9, type: both('Ally'), words: both('serves') }),
    ).toStrictEqual([
      'episode 9-10 is typed "Foe"',
      'episode 9-10 does not say "serves"',
    ])
  })

  it('fails each count of the row with no card', () => {
    expect(faults({ at: 12, through: 14, type: both('Foe') })).toStrictEqual([
      'episode 13 has no card',
      'episode 14 has no card',
    ])
    expect(faults({ at: 14, words: both('left') })).toStrictEqual([
      'episode 14 has no card',
    ])
  })

  it('allows old words to be gone with the card itself', () => {
    expect(
      faults({ at: 13, through: 15, gone: { en: ['serves'] } }),
    ).toStrictEqual([])
  })

  it('fails a person the medium never shows, whose row would check nothing', () => {
    expect(faults({ person: 'other', gone: { en: ['serves'] } })).toStrictEqual(
      ["no episode up to the row's end shows a card on other"],
    )
  })

  it('fails old words over counts that all come before the first card', () => {
    const gone = { en: ['serves'] }

    expect(faults({ at: 2, through: 4, gone })).toStrictEqual([
      "no episode up to the row's end shows a card on target",
    ])
    expect(faults({ at: 2, through: 5, gone })).toStrictEqual([
      'episode 5-8 still says "serves"',
    ])
  })

  it.each([
    { at: 0, through: 9 },
    { at: 0 },
    { at: 21 },
    { at: 9, through: 21 },
    { at: 9, through: 8 },
  ])(
    'fails counts $at to $through, which are no range of the dial',
    (counts) => {
      const text = `episode ${String(counts.at)}-${String(counts.through ?? counts.at)} is not a range within 1-20`

      expect(faults({ ...counts, gone: { en: ['never said'] } })).toStrictEqual(
        [text],
      )
      expect(faults({ ...counts, words: both('never said') })).toStrictEqual([
        text,
      ])
    },
  )

  it('takes the first and the last count of the dial', () => {
    expect(
      faults({ at: 1, through: 20, gone: { en: ['never said'] } }),
    ).toStrictEqual([])
    expect(faults({ at: 20, words: both('serves') })).toStrictEqual([])
  })

  it.each([
    {},
    { gone: {} },
    { gone: { en: [], it: [] } },
    { goneType: {} },
    { words: both('') },
    { type: both('Foe'), words: both('') },
  ])('fails a row with nothing to check: %j', (row) => {
    expect(faults(row)).toStrictEqual([
      'the row has no text to check, or an empty one',
    ])
  })

  it('takes old words filed in one language only', () => {
    expect(faults({ gone: { it: ['serviva'] } })).toStrictEqual([])
    expect(faults({ goneType: { it: 'Capo' } })).toStrictEqual([])
  })
})
