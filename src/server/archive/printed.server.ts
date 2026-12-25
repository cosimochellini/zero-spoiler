import { groupsOf, placeWordsOf } from '~/data/series'
import type { LocalizedText } from '~/data/types'
import { SEA_LABELS } from '~/i18n/dictionaries/one-piece/seas'
import type { Faction } from '~/lib/view/faction'
import { FACTIONS } from '~/lib/view/factions'
import type { StopView } from '~/lib/view/places'
import type { PlaceWordsView } from '~/lib/view/records'

import type { Reader } from './reader.server'

/**
 * A series files its places and groups in its own words (`Vocabulary` in
 * `~/data/types`); its pages print the place words the registry holds for it
 * (`placeWordsOf`), and the names of its groups (`groupsOf`). These pass a
 * filed word on where a page prints it, and fail on a word the series' pages
 * cannot print: a series filed in other words needs them listed first, and a
 * page that printed nothing in its place would hide that.
 */

/** A word the pages cannot print, named with what it was meant to be. */
function unprintable(kind: string, word: string, series: string): Error {
  return new Error(`The pages of ${series} print no ${kind} called '${word}'`)
}

/** A place's region, one the series' pages print: a sea in One Piece. */
export function printedRegion(region: string, series: string): string {
  if (!Object.hasOwn(placeWordsOf(series).regions, region)) {
    throw unprintable('region', region, series)
  }
  return region
}

/** A place's form, one the series' pages print. */
export function printedForm(form: string, series: string): string {
  if (!Object.hasOwn(placeWordsOf(series).forms, form)) {
    throw unprintable('place form', form, series)
  }
  return form
}

/** The labels of these words, in the reader's locale, each once. */
function labelled(
  labels: Partial<Record<string, LocalizedText>>,
  words: string[],
  r: Reader,
): Partial<Record<string, string>> {
  return Object.fromEntries(
    words.flatMap((word) => {
      const label = Object.hasOwn(labels, word) ? labels[word] : undefined
      return label === undefined ? [] : [[word, label[r.locale]]]
    }),
  )
}

/**
 * The labels of the words these places use, for a series that labels its
 * words itself: only those, so a page never names a region or a form the
 * reader has not reached. `undefined` for a series its copy labels
 * (One Piece), whose pages send none.
 */
export function wordsOf(
  places: Pick<StopView, 'form' | 'sea'>[],
  r: Reader,
): PlaceWordsView | undefined {
  const words = placeWordsOf(r.archive.series.slug)
  if (words.dictionary) {
    return undefined
  }

  return {
    region: words.region[r.locale],
    allRegions: words.allRegions[r.locale],
    regions: labelled(
      words.regions,
      places.map(({ sea }) => sea),
      r,
    ),
    forms: labelled(
      words.forms,
      places.map(({ form }) => form),
      r,
    ),
  }
}

/**
 * The names of the regions these words are, in the reader's locale, for a
 * series that labels its words itself: only those, as `wordsOf` names them.
 * `undefined` for a series its copy labels (One Piece), whose pages send
 * none.
 */
export function regionNamesOf(
  regions: string[],
  r: Reader,
): Partial<Record<string, string>> | undefined {
  const words = placeWordsOf(r.archive.series.slug)
  return words.dictionary ? undefined : labelled(words.regions, regions, r)
}

/**
 * The names of these regions, in the reader's locale, for the series whose
 * copy labels its other place words (One Piece): only those, so a page never
 * names a sea the reader has not opened (#993). `undefined` for a series that
 * labels its words itself, whose regions come with `wordsOf`.
 */
export function seasOf(
  regions: Iterable<string>,
  r: Reader,
): Partial<Record<string, string>> | undefined {
  if (!placeWordsOf(r.archive.series.slug).dictionary) {
    return undefined
  }
  const labels: Partial<Record<string, string>> = SEA_LABELS[r.locale]

  return Object.fromEntries(
    [...regions].flatMap((region) => {
      const label = Object.hasOwn(labels, region) ? labels[region] : undefined
      return label === undefined ? [] : [[region, label]]
    }),
  )
}

/** Whether a group is one of the factions the pages print. */
function isFaction(group: string): group is Faction {
  return FACTIONS.has(group)
}

/** An affiliation's group as the pages print it: a faction. */
export function printedFaction(group: string): Faction {
  if (!isFaction(group)) {
    throw new Error(`The pages print no faction called '${group}'`)
  }
  return group
}

/**
 * A group's name in the reader's locale, as the series labels it: a body of
 * power's on the ranks page and a character's seat links.
 */
export function groupLabel(group: string, r: Reader): string {
  const slug = r.archive.series.slug
  const labels = groupsOf(slug)?.[r.locale] ?? {}
  const label = Object.hasOwn(labels, group) ? labels[group] : undefined
  if (label === undefined) {
    throw unprintable('group', group, slug)
  }
  return label
}
