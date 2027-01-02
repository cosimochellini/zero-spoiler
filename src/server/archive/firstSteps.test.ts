import { describe, expect, it } from 'vitest'

import { toldIn } from '~/data/reveal'
import type { SeriesArchive } from '~/data/types'
import { bookmarkAt, recordIn } from '~/test/gates'
import { LOADED_SERIES } from '~/test/series'

import { readerFor } from './reader.server'

type Told = [owner: string, chapter: number]

/**
 * The first affiliations a chapter reader learns after the record opens, with
 * the chapter that tells each (#2279). Every other first status or affiliation
 * opens with its record. A new row needs a chapter that tells the value, or
 * the later one it waits for while the sources leave it unsure.
 */
const TOLD_LATER: Record<string, Told[]> = {
  'one-piece': [
    // Names Morgan, whose record opens at 4.
    ['helmeppo', 4],
    ['dracule-mihawk', 69],
    // Mr. 3 tells the crew and its two captains.
    ['dorry', 118],
    ['brogy', 118],
    // Names Kureha, whose record opens at 136.
    ['tony-tony-chopper', 136],
    // Names Tom, whose record opens at 357.
    ['yokozuna', 357],
    ['jaguar-d-saul', 396],
    // Names Hogback, whose record opens at 452.
    ['buhichuck', 452],
    // Chapter 449 shows only the zombies they lead.
    ['absalom', 452],
    ['perona', 452],
    ['lola', 476],
    ['vergo', 673],
    ['baby-5', 692],
    ['momonosuke', 694],
    ['ideo', 799],
    // The country is named a chapter after her.
    ['wanda', 807],
    ['ashura-doji', 924],
    ['yamato', 985],
    // A voice on a call at 1062.
    ['shaka', 1065],
    // On a cover: the crew's doctor.
    ['gerd', 901],
  ],
  'hunter-x-hunter': [
    ['melody', 71],
    ['basho', 71],
    ['baise', 71],
    ['squala', 71],
    ['shachmono-tocino', 71],
    ['dalzollene', 71],
    ['zepile', 87],
    ['zenji', 101],
    ['puhat', 126],
  ],
  'game-of-thrones': [['aurane-waters', 243]],
  // The posts at the school at chapter 4, the Sorting at chapter 7, and one
  // teacher's house at chapter 8 (#2582).
  'harry-potter': [
    ['albus-dumbledore', 4],
    ['minerva-mcgonagall', 4],
    ['rubeus-hagrid', 4],
    ['ron-weasley', 7],
    ['hermione-granger', 7],
    ['neville-longbottom', 7],
    ['draco-malfoy', 7],
    ['crabbe', 7],
    ['goyle', 7],
    ['severus-snape', 8],
    ['gilderoy-lockhart', 21],
  ],
}

/** A first step a chapter reader meets after its record, by `id.field`. */
interface LateStep {
  chapter: number | undefined
  label: string
  opens: number
}

/** Every first status and affiliation that opens after its record's chapter. */
function lateFirstSteps(archive: SeriesArchive): LateStep[] {
  const steps: LateStep[] = []
  for (const character of archive.characters) {
    for (const field of ['status', 'affiliation'] as const) {
      const first = archive
        .datedOf(character, field)
        .find(({ gate }) => toldIn(gate, 'chapter'))
      const opens = first?.gate.revealedAtChapter ?? 0

      if (opens <= character.revealedAtChapter) {
        continue
      }
      const label = `${character.id}.${field}`
      steps.push({ chapter: first?.chapter, label, opens })
    }
  }

  return steps
}

describe.each(LOADED_SERIES)(
  'the first steps of $slug',
  ({ archive, slug }) => {
    const later = TOLD_LATER[slug] ?? []
    const late = lateFirstSteps(archive)

    it('pins every one that opens after its record', () => {
      // Without a chapter of its own a step waits on the derived table, which
      // can hold it back long past the page that tells it.
      const unpinned = late
        .filter(({ chapter }) => chapter === undefined)
        .map(({ label }) => label)

      expect(unpinned).toStrictEqual([])
    })

    it('opens after its record only where the story tells it later', () => {
      const opened = new Map(late.map(({ label, opens }) => [label, opens]))

      expect(opened).toStrictEqual(
        new Map(later.map(([owner, at]) => [`${owner}.affiliation`, at])),
      )
    })

    it.each(later)(
      'tells %s’s affiliation from chapter %i, not one before',
      (owner, chapter) => {
        const shown = [chapter - 1, chapter].map(
          (at) =>
            archive.latestOf(
              readerFor(archive, bookmarkAt('chapter', at), 'en'),
              recordIn(archive, owner),
              'affiliation',
            ) !== undefined,
        )

        expect(shown).toStrictEqual([false, true])
      },
    )
  },
)
