import { byString } from 'sort-es'
import { describe, expect, it, vi } from 'vitest'

import {
  type FillerEntry,
  type ReaderArchive,
  type ReaderBody,
  type ReaderPlaceDossier,
  withFeatures,
} from '~/data/features'
import { toldIn } from '~/data/reveal'
import { groupsOf } from '~/data/series'
import type {
  Entity,
  Field,
  GatedName,
  LocalizedText,
  PlaceWords,
  Story,
} from '~/data/types'
import { type Locale, LOCALES } from '~/i18n/locales'
import { FIRST_CHAPTER, FIRST_EPISODE } from '~/lib/progress/bounds'
import { type Medium, type Source, thresholdIn } from '~/lib/progress/spoiler'
import { tokenize } from '~/lib/prose/markers'
import { COPIES } from '~/server/copy.server'
import { laterNameOf } from '~/test/fog'
import { expectedOf, LOADED_SERIES, ONE_PIECE_LOADED } from '~/test/series'

// These scans take up to a second or two alone, and over five on a loaded
// machine (#2300).
vi.setConfig({ testTimeout: 30_000 })

/**
 * The one scan for a name said too early, over every text an archive
 * prints, run for every series filed: the summaries, roles, logs (a
 * fruit's too), landmarks and builders frozen at a record's threshold, and
 * the affiliations with their group labels, origins, epithets, chronicles,
 * ship fates and place visits dated after it, and the filler guide. A text at episode 1 that wrote
 * "Kaido" or "Marineford" in passing would be a leak the walker in
 * `slices.test.ts` cannot see, because it only reads ids and names.
 *
 * The texts are read through the archive contract, so a series' texts are
 * scanned the day it files them. What a text may say is decided by the
 * records themselves: `nameSaidAt` opens a name before its record,
 * `commonWord` takes a name out of the scan altogether. A record is found by
 * its short names too, "Oden" for Kozuki Oden, which `shortNames` adjusts
 * (#2243); one filed with a gate of its own is held to that gate instead,
 * before its record ("Whitebeard" for Edward Newgate, #2250) or after it
 * ("Joker" for Donquixote Doflamingo, #2286). See `Entity` in `./types`.
 */

/** One text, the record it belongs to, and when a reader reaches it. */
interface Text {
  /** The chapter a reader reaches it at (its gate, `datedOf`). */
  chapter: number
  episode: number
  /** The film a reader reaches it after, in a series that has films. */
  film?: number | undefined
  label: string
  /** The record the text belongs to; a filler entry belongs to none. */
  owner: Pick<Entity, 'id'>
  /** The one source that tells it, if one alone does (its gate's). */
  source: Source | undefined
  text: LocalizedText
  /** The one source that has not told it yet (its gate's). */
  untold?: Source | undefined
}

/** Whether a value is a string in every locale, which is a text to scan. */
function isLocalized(value: unknown): value is LocalizedText {
  return (
    typeof value === 'object'
    && value !== null
    && LOCALES.every((locale) => typeof Reflect.get(value, locale) === 'string')
  )
}

/** Whether a value is a story: a title and a body, each a text. */
function isStory(value: unknown): value is Story {
  return (
    typeof value === 'object'
    && value !== null
    && isLocalized(Reflect.get(value, 'body'))
    && isLocalized(Reflect.get(value, 'title'))
  )
}

/** A story as one text: its title and its paragraph. */
function told({ body, title }: Story): LocalizedText {
  return { en: `${title.en} ${body.en}`, it: `${title.it} ${body.it}` }
}

/** One text found in a value, and the path it was found at. */
interface Found {
  /** `''` for the value itself, else `.key` or `.index` steps. */
  path: string
  text: LocalizedText
}

/**
 * Every text a value holds, however deep: a text in every locale, or a story
 * as one text. A field that nests its prose (a list of texts, an object of
 * them) is scanned as much as one that is a text, so no shape a series files
 * can carry a name past the scan.
 */
function textsIn(value: unknown, path = ''): Found[] {
  if (isLocalized(value)) {
    return [{ path, text: value }]
  }
  if (isStory(value)) {
    return [{ path, text: told(value) }]
  }
  if (typeof value !== 'object' || value === null) {
    return []
  }

  return Object.entries(value).flatMap(([key, inner]) =>
    textsIn(inner, `${path}.${key}`),
  )
}

/** A text frozen at its record's threshold, like the summary. */
function frozen(owner: Entity, field: string, text: LocalizedText): Text {
  return {
    chapter: owner.revealedAtChapter,
    episode: owner.revealedAtEpisode,
    film: owner.revealedAtFilm,
    label: `${owner.id}.${field}`,
    owner,
    source: owner.source,
    text,
    untold: owner.untold,
  }
}

/** The texts of one of a record's timelines, each reached at its own gate. */
function dated(archive: ReaderArchive, owner: Entity, field: Field): Text[] {
  return archive.datedOf(owner, field).flatMap((entry) => {
    return textsIn(entry.value).map(({ path, text }) => ({
      chapter: entry.gate.revealedAtChapter,
      episode: entry.gate.revealedAtEpisode,
      label: `${owner.id}.${field}${path}@${String(entry.episode)}`,
      owner,
      source: entry.gate.source,
      text,
      film: entry.gate.revealedAtFilm,
      untold: entry.gate.untold,
    }))
  })
}

/** The label a series' pages print for a group, or the test is wrong. */
function groupLabel(slug: string, locale: Locale, id: string): string {
  const label = groupsOf(slug)?.[locale][id]
  if (label === undefined) {
    throw new Error(`no ${locale} label for the group ${id} of ${slug}`)
  }

  return label
}

/**
 * The group labels of a character's affiliation entries, each reached at its
 * entry's gate. A label is a dictionary string rather than prose, but a page
 * prints it for the entry all the same, so a label can leak a name the same
 * way.
 */
function factionTexts(archive: ReaderArchive, owner: Entity): Text[] {
  const filedEntries = archive.dossierOf(owner)?.affiliation ?? []
  const { slug } = archive.series

  return archive.datedOf(owner, 'affiliation').flatMap((entry, index) => {
    const factions = filedEntries[index]?.factions ?? []

    return factions.length === 0 ?
        []
      : {
          chapter: entry.gate.revealedAtChapter,
          episode: entry.gate.revealedAtEpisode,
          label: `${owner.id}.faction@${String(entry.episode)}`,
          owner,
          source: entry.gate.source,
          film: entry.gate.revealedAtFilm,
          untold: entry.gate.untold,
          text: {
            en: factions.map((id) => groupLabel(slug, 'en', id)).join('; '),
            it: factions.map((id) => groupLabel(slug, 'it', id)).join('; '),
          },
        }
  })
}

/** A place's later visits, each note reached at its visit's own gate. */
function visitTexts(archive: ReaderArchive, owner: Entity): Text[] {
  return (archive.placeDossierOf(owner)?.visits ?? []).map((visit) => ({
    chapter: visit.gate.revealedAtChapter,
    episode: visit.gate.revealedAtEpisode,
    label: `${owner.id}.visit@${String(visit.episode)}`,
    owner,
    source: visit.gate.source,
    text: visit.value,
  }))
}

/**
 * Every frozen text a record's dossiers print, found by shape rather than by
 * name and however deep: every text is frozen at the threshold, except in the
 * fields read at their own gates (a timeline the archive lists, and a
 * place's visits). A field added to a dossier is scanned the day it is
 * added, and a dated field the archive does not list is scanned at the
 * threshold, which errs towards a reported leak rather than a missed one.
 */
function frozenTexts(
  archive: ReaderArchive,
  owner: Entity,
  gated: Set<string>,
): Text[] {
  const dossiers = [
    archive.dossierOf(owner),
    archive.placeDossierOf(owner),
    archive.shipDossierOf(owner),
  ]

  return dossiers.flatMap((dossier) => {
    const media = logMedia(dossier)

    return (
      Object.entries(dossier ?? {})
        // A gated field filed as a single value (a role no story changes) is
        // frozen like any other.
        .filter(([field, value]) => !gated.has(field) || !Array.isArray(value))
        .flatMap(([field, value]) =>
          textsIn(value, field).map(({ path, text }) => ({
            ...frozen(owner, path, text),
            ...(media[field] !== undefined && { source: media[field] }),
          })),
        )
    )
  })
}

/**
 * The one medium each log of a dossier is read in, when it files an
 * `episodeLog`: that one the show's, its `log` the books' (#2599).
 */
function logMedia(
  dossier: object | undefined,
): Partial<Record<string, Source>> {
  return dossier !== undefined && 'episodeLog' in dossier ?
      { episodeLog: 'episode', log: 'chapter' }
    : {}
}

/**
 * A filler entry's title and line, each at the entry's own episode and the
 * chapter the anime had adapted by then. The page opens a chapter reader no
 * earlier than that chapter, so the scan holds the text to it.
 */
function fillerTexts(entry: FillerEntry): Text[] {
  const where =
    'episode' in entry ?
      `filler-${String(entry.episode)}`
    : `filler-after-${String(entry.after)}-${entry.released}`
  const episode = 'episode' in entry ? entry.episode : entry.after

  return (['title', 'summary'] as const).map((field) => {
    return {
      chapter: entry.chapter,
      episode,
      label: `${where}.${field}`,
      owner: { id: where },
      source: undefined,
      text: entry[field],
    }
  })
}

/** A label a series' own place words give a word, or the test is wrong. */
function labelOf(
  labels: Partial<Record<string, LocalizedText>>,
  word: string,
  place: Entity,
): LocalizedText {
  const label = labels[word]
  if (label === undefined) {
    throw new Error(`${place.id}: no label for ${word}`)
  }

  return label
}

/**
 * The labels of a place's region and form, for a series that labels its
 * words itself: the server sends them with the first open place that uses
 * them (`wordsOf` in `~/server/archive/printed.server.ts`), so each is
 * frozen at the place's threshold. A series whose copy labels them (One
 * Piece) sends none: its labels ship with every page of it whatever the
 * reader has reached, as the rest of the interface copy does, and are not a
 * text any record gates.
 */
function wordTexts(
  archive: ReaderArchive,
  words: PlaceWords,
  place: Entity,
): Text[] {
  const dossier = archive.placeDossierOf(place)
  if (dossier === undefined || words.dictionary) {
    return []
  }

  return [
    frozen(place, 'region', labelOf(words.regions, dossier.region, place)),
    frozen(place, 'form', labelOf(words.forms, dossier.form, place)),
  ]
}

/**
 * The headers of a series that labels its place words itself: what a region
 * is called and the picker's first option. The server sends them with the
 * places page at every bookmark (`wordsOf` in
 * `~/server/archive/printed.server.ts`), so each is read at the first
 * episode and chapter.
 */
function headerTexts(words: PlaceWords): Text[] {
  if (words.dictionary) {
    return []
  }

  return (['region', 'allRegions'] as const).map((field) => ({
    chapter: FIRST_CHAPTER,
    episode: FIRST_EPISODE,
    label: `place-words.${field}`,
    owner: { id: 'place-words' },
    source: undefined,
    text: words[field],
  }))
}

/**
 * Every line of a series' own copy (`~/server/copy.server`). The server
 * sends it with every page of the series at every bookmark, so each is read
 * at the first episode and chapter (#791). The faction labels are not in
 * it: the fruit album sends each with its group (#988), and `factionTexts`
 * reads each at the affiliation that tags it.
 */
function copyTexts(slug: string): Text[] {
  const copies: Partial<
    Record<string, Record<Locale, Record<string, string>>>
  > = COPIES
  const copy = copies[slug]
  if (copy === undefined) {
    return []
  }

  return Object.entries(copy.en).map(([key, en]) => ({
    chapter: FIRST_CHAPTER,
    episode: FIRST_EPISODE,
    label: 'copy.copy',
    owner: { id: `copy:${key}` },
    source: undefined,
    text: { en, it: copy.it[key] ?? '' },
  }))
}

/**
 * A body's seat titles, each at the later of the body's gate and the seat's
 * `told`: the power page prints a title from there, whoever holds the seat
 * (#1087).
 */
function seatTexts(body: ReaderBody): Text[] {
  return body.seats.map(({ told: seat, title }, place) => ({
    chapter: Math.max(body.revealedAtChapter, seat.revealedAtChapter),
    episode: Math.max(body.revealedAtEpisode, seat.revealedAtEpisode),
    label: `${body.id}.seat@${String(place)}`,
    owner: { id: `power:${body.id}` },
    source: seat.source ?? body.source,
    text: title,
  }))
}

/**
 * A body's description versions (#1196), each at its gate: the ranks page
 * prints a version from there, under the name.
 */
function aboutTexts(body: ReaderBody): Text[] {
  return body.description.map(({ gate, value }, at) => ({
    chapter: gate.revealedAtChapter,
    episode: gate.revealedAtEpisode,
    label: `${body.id}.about@${String(at)}`,
    owner: { id: `power:${body.id}` },
    source: gate.source,
    text: value,
  }))
}

/** Every text an archive prints. */
function textsOf(archive: ReaderArchive, placeWords: PlaceWords): Text[] {
  const { entities } = archive
  // The dossier fields whose texts are read at their own gates below.
  const gated = new Set<string>([
    ...archive.timelines.map(({ field }) => field),
    'visits',
  ])

  return [
    ...entities.map((entity) => frozen(entity, 'summary', entity.summary)),
    ...entities.flatMap((entity) => frozenTexts(archive, entity, gated)),
    ...archive.fruits.flatMap((fruit) => {
      const log = archive.fruitLogOf(fruit)

      return log === undefined ? [] : [frozen(fruit, 'log', log)]
    }),
    ...archive.timelines.flatMap(({ field, owner }) =>
      dated(archive, owner, field),
    ),
    ...entities.flatMap((entity) => factionTexts(archive, entity)),
    ...entities.flatMap((entity) => visitTexts(archive, entity)),
    ...archive.places.flatMap((place) => wordTexts(archive, placeWords, place)),
    ...headerTexts(placeWords),
    ...archive.filler.flatMap((entry) => fillerTexts(entry)),
    ...archive.bodies.flatMap((body) => [
      ...aboutTexts(body),
      ...seatTexts(body),
    ]),
    ...copyTexts(archive.series.slug),
  ]
}

/**
 * A text as whole words: punctuation dropped, one space between words, and
 * "The" as "the", so a place filed as "The Neck" is found in the middle of a
 * sentence and one filed as "the Twins" at the start of one.
 */
function asWords(text: string): string {
  const words = ` ${text.replaceAll(/[^\p{L}\p{N}]+/gu, ' ').trim()} `

  return words.replaceAll(' The ', ' the ')
}

/**
 * Whether a word of a name can be a short name: a capital, then two letters
 * or more, and no roman numeral, so neither "D." of Monkey D. Luffy, "Mr."
 * of Mr. 3 nor "IX" of Vander Decken IX is one.
 */
function mayShorten(word: string): boolean {
  return /^\p{Lu}\p{L}{2,}$/u.test(word) && !/^[CILVX]+$/u.test(word)
}

/**
 * Whether a record is filed after this text, so the text may not name it:
 * characters, but also the arcs, places, ships and fruits, whose names are as
 * much a spoiler as a person's — "Marineford" in a text at episode 400 says
 * where the war will be. A record's own texts are behind its own threshold
 * already. A record one source alone tells is never reached by a text the
 * other source tells too, so such a text may never name it. A text is held in
 * every medium that tells it, the films among them, and in no other.
 */
function filedAfter(other: Entity, text: Text): boolean {
  const { chapter, episode, film, owner, source, untold } = text
  const reached: [Medium, number | undefined][] = [
    ['episode', source === 'chapter' ? undefined : episode],
    ['chapter', source === 'episode' ? undefined : chapter],
    ['film', film],
  ]

  return (
    other.id !== owner.id
    && reached.some(
      ([medium, at]) =>
        at !== undefined
        && medium !== untold
        && (!toldIn(other, medium) || thresholdIn(other, medium) > at),
    )
  )
}

/** A record a text names, and the short name it says, if not its name. */
interface Naming {
  other: Entity
  short?: string
}

/** Which name facts a scan honours: the dropped short names, and the rest. */
interface NamedOptions {
  drops: boolean
  facts: boolean
}

/** One archive's scan: its texts, and what each names too early. */
interface Scan {
  /** The records a text names in one locale that it should not. */
  leaked: (text: Text, locale: Locale, facts: boolean) => Entity[]
  /**
   * Every record every text names too early, as `label (locale) names id`
   * lines, `… names id as Short` for a short name, with the name facts on
   * the records honoured or, for the test that checks the facts themselves,
   * ignored. The dropped short names follow the facts unless `drops` says
   * otherwise.
   */
  leaks: (facts: boolean, drops?: boolean) => string[]
  /** One text's lines of `leaks`. */
  linesOf: (text: Text, facts: boolean, drops?: boolean) => string[]
  texts: Text[]
}

/** A probe text in one source at one episode and chapter, saying a name. */
function probeOf(
  source: Source,
  [episode, chapter]: [number, number],
  name: LocalizedText,
): Text {
  return {
    chapter,
    episode,
    label: 'probe',
    owner: { id: 'probe' },
    source,
    text: { en: `On to ${name.en}.`, it: `Verso ${name.it}.` },
  }
}

/** A text read at the very first chapter and episode, in no one source. */
function atTheStart(text: Text): Text {
  return { ...text, chapter: 0, episode: 0, source: undefined }
}

/** Whether a text is a group's description, read at the start (#1196). */
function isAbout({ label }: Text): boolean {
  return label.includes('.about@')
}

/**
 * The other factions a description may name: the series, the group it
 * describes and the faction. The gate scan still holds each name to its gate.
 */
const FACTIONS_SAID: [slug: string, body: string, faction: string][] = [
  // Its seats are theirs, and they run the vote for its chairman.
  ['hunter-x-hunter', 'hunter-association', 'zodiacs'],
  // Their killer was hired by the Troupe's leader: all ten seats fall with it.
  ['hunter-x-hunter', 'ten-dons', 'phantom-troupe'],
  // The powers of One Piece's world are told by one another: which crew is an
  // Emperor's, which pirates were Warlords, whom the government commands. The
  // scan below holds each to a gate no earlier than the faction it names.
  ['one-piece', 'beasts-pirates', 'emperors'],
  ['one-piece', 'big-mom-pirates', 'emperors'],
  ['one-piece', 'blackbeard-pirates', 'emperors'],
  ['one-piece', 'blackbeard-pirates', 'warlords'],
  // Only the text CP9 reads as from 746 / 801 names them, and Hatchan warns of
  // the World Nobles at 390 / 496.
  ['one-piece', 'cp9', 'world-nobles'],
  ['one-piece', 'cross-guild', 'marines'],
  ['one-piece', 'cross-guild', 'warlords'],
  ['one-piece', 'five-elders', 'world-government'],
  ['one-piece', 'red-hair-pirates', 'emperors'],
  ['one-piece', 'straw-hat-pirates', 'emperors'],
  ['one-piece', 'warlords', 'emperors'],
  ['one-piece', 'warlords', 'marines'],
  ['one-piece', 'world-government', 'marines'],
]

/**
 * The records a text names in either language when it is read at the very
 * first chapter and episode, where every record is filed after it.
 */
function namedAtTheStart(scan: Scan, text: Text): string[] {
  return LOCALES.flatMap((locale) =>
    scan
      .leaked(atTheStart(text), locale, true)
      .map(({ id }) => `${text.label} (${locale}) names ${id}`),
  )
}

/** The short names a record files with a gate of their own. */
function gatedNamesOf({ shortNames }: Entity): GatedName[] {
  return (shortNames?.add ?? []).filter((short) => typeof short !== 'string')
}

/**
 * A record's gated short names, each as a record of its own that both media
 * tell from its gate on. The record's `source` and name facts are not its.
 */
function gatedRecordsOf(entity: Entity): Entity[] {
  const { id, kind, summary, visual } = entity

  return gatedNamesOf(entity).map(({ chapter, episode, name }) => ({
    id: `${id}:${name.en}`,
    kind,
    name,
    revealedAtChapter: chapter,
    revealedAtEpisode: episode,
    summary,
    visual,
  }))
}

/** One archive's scan, its name indexes built once for every text. */
function scanOf(archive: ReaderArchive, placeWords: PlaceWords): Scan {
  const texts = textsOf(archive, placeWords)
  // A record's anime name is scanned as a record of its own.
  const entities = [
    ...archive.entities,
    ...archive.entities.flatMap((entity) => laterNameOf(entity) ?? []),
  ]
  // So is a short name with a gate of its own, but it is found whole: it
  // gives no words of its own and takes none from a person's name.
  const scanned = [
    ...entities,
    ...archive.entities.flatMap((entity) => gatedRecordsOf(entity)),
  ]
  const nameWords = new Map<string, string>()

  const wordsOf = (entity: Entity, locale: Locale): string => {
    const key = `${locale}:${entity.id}`
    const known = nameWords.get(key)
    if (known !== undefined) {
      return known
    }

    const words = asWords(entity.name[locale])
    nameWords.set(key, words)
    return words
  }

  // How many characters' names hold each word, per locale, a character's
  // anime name one of them. A word two names share, a family name like
  // Kozuki or a title like Saint, says neither: nor does one a character's
  // two names share, which a text may say of either. A fruit, place or arc
  // named like a person (Yamata no Orochi, Storm's End) does not take the
  // person's word away.
  const holders = new Map<string, number>()
  const people = new Set(entities.filter(({ kind }) => kind === 'character'))
  for (const entity of people) {
    for (const locale of LOCALES) {
      const words = new Set(wordsOf(entity, locale).trim().split(' '))
      for (const word of words) {
        const key = `${locale}:${word}`
        holders.set(key, (holders.get(key) ?? 0) + 1)
      }
    }
  }

  // A record's names as whole words: its name, then its short names. A
  // character's are the words of its name no other character's name holds
  // (`mayShorten` leaves out words under three letters, lowercase words and
  // roman numerals), with its `shortNames` added and, unless `drops` is off,
  // dropped.
  const namesOf = (
    entity: Entity,
    locale: Locale,
    drops: boolean,
  ): string[] => {
    const name = wordsOf(entity, locale)
    const words = name.trim().split(' ')
    const { add = [], drop = [] } = entity.shortNames ?? {}
    const derived =
      people.has(entity) && words.length > 1 ?
        words.filter(
          (word) =>
            mayShorten(word)
            && holders.get(`${locale}:${word}`) === 1
            && (!drops || !drop.includes(word)),
        )
      : []

    const added = add.filter((short) => typeof short === 'string')

    return [
      name,
      ...new Set([...derived, ...added].map((short) => asWords(short))),
    ]
  }

  // The records by the first word of each of their names, per locale. A
  // name can only be in a text if its first word is, so a text looks up its
  // own words here rather than trying every record in the archive against it.
  const byFirstWord = new Map(
    LOCALES.map((locale) => {
      const index = new Map<string, Entity[]>()

      for (const entity of scanned) {
        const firsts = new Set(
          namesOf(entity, locale, false).map(
            (name) => name.trim().split(' ', 1)[0] ?? '',
          ),
        )
        for (const word of firsts) {
          index.set(word, [...(index.get(word) ?? []), entity])
        }
      }

      return [locale, index] as const
    }),
  )

  // The words of a text with its markers reduced to the text they show.
  const shownWords = (text: string, locale: Locale): string =>
    tokenize(text)
      .map((token) => {
        return token.kind === 'words' ?
            token.text
          : (token.marker.shown
              ?? archive.getCharacter(token.marker.id)?.name[locale]
              ?? '')
      })
      .join('')

  // Whether a record the reader has already reached goes by the same name,
  // so the name in a text is that record's and not a leak: the zombie dog
  // Cerberus is met at 339, Shamrock's sword of the same name only at 1168.
  const sharesAReachedName = (
    other: Entity,
    { chapter, episode, source }: Text,
    locale: Locale,
  ): boolean =>
    entities.some((met) => {
      return (
        met.id !== other.id
        && toldIn(met, source ?? null)
        && met.revealedAtEpisode <= episode
        && met.revealedAtChapter <= chapter
        && met.name[locale] === other.name[locale]
      )
    })

  // Each record a text names too early, with the name it says; `drops`
  // says whether the dropped short names are honoured, `facts` the rest.
  const named = (
    text: Text,
    locale: Locale,
    { drops, facts }: NamedOptions,
  ): Naming[] => {
    const { episode } = text
    // Reduced to words once, not once per record it is scanned for.
    const words = asWords(shownWords(text.text[locale], locale))
    const index = byFirstWord.get(locale)
    if (index === undefined) {
      throw new Error(`no first-word index for ${locale}`)
    }

    // Only the records whose name starts with one of the text's words can be
    // in it, which rules out nearly every record before the slow substring
    // scan. Each record once, though more than one of its names may start
    // with a word of the text.
    const candidates = new Set(
      [...new Set(words.split(' '))].flatMap((word) => index.get(word) ?? []),
    )

    return [...candidates]
      .filter((other) => filedAfter(other, text))
      .filter((other) => !facts || other.commonWord !== true)
      .filter((other) => !facts || episode < (other.nameSaidAt ?? Infinity))
      .flatMap((other): Naming[] => {
        const [name = '', ...shorts] = namesOf(other, locale, drops)
        if (words.includes(name)) {
          return [{ other }]
        }
        // Every short name it says, so each dropped word is seen on its own.
        return shorts
          .filter((said) => words.includes(said))
          .map((said) => ({ other, short: said.trim() }))
      })
      .filter(({ other }) => !sharesAReachedName(other, text, locale))
  }

  const linesOf = (text: Text, facts: boolean, drops = facts): string[] =>
    LOCALES.flatMap((locale) => {
      return named(text, locale, { drops, facts }).map(({ other, short }) => {
        const as = short === undefined ? '' : ` as ${short}`

        return `${text.label} (${locale}) names ${other.id}${as}`
      })
    })

  return {
    leaked: (text, locale, facts) => [
      ...new Set(
        named(text, locale, { drops: facts, facts }).map(({ other }) => other),
      ),
    ],
    leaks: (facts, drops = facts) =>
      texts.flatMap((text) => linesOf(text, facts, drops)),
    linesOf,
    texts,
  }
}

/** Whether two records go by the same name in some locale, as the scan sees it. */
function namesakes(entity: Entity, other: Entity): boolean {
  return LOCALES.some((locale) => entity.name[locale] === other.name[locale])
}

/** Every pair of records that share a name in some locale, each pair once. */
function namesakePairs(entities: Entity[]): [Entity, Entity][] {
  return entities.flatMap((entity) => {
    return entities
      .filter((other) => other.id > entity.id && namesakes(entity, other))
      .map((other): [Entity, Entity] => [entity, other])
  })
}

/** The last record filed whose name the scan holds to plain words. */
function lastScanned(entities: Entity[]): Entity {
  const last = entities.findLast(
    (entity) => entity.commonWord !== true && entity.nameSaidAt === undefined,
  )
  if (last === undefined) {
    throw new Error('the archive files no record the scan reads')
  }

  return last
}

/** The records that carry a name fact. */
function withFacts(entities: Entity[]): Entity[] {
  return entities.filter(
    (entity) => entity.commonWord === true || entity.nameSaidAt !== undefined,
  )
}

/** Each short name a record drops, as the `id as Word` its lines end on. */
function droppedOf(entities: Entity[]): string[] {
  return entities.flatMap(({ id, shortNames }) =>
    (shortNames?.drop ?? []).map((word) => `${id} as ${word}`),
  )
}

/** A record with its gated short names moved to its own gate. */
function atItsOwnGate(entity: Entity): Entity {
  const { revealedAtChapter: chapter, revealedAtEpisode: episode } = entity
  const add = gatedNamesOf(entity).map((gated) => ({
    ...gated,
    chapter,
    episode,
  }))

  return { ...entity, shortNames: { ...entity.shortNames, add } }
}

/** A test of a short name's gate against its record's. */
type GateAgainst = (gate: Entity, record: Entity) => boolean

const samePair: GateAgainst = (gate, record) =>
  gate.revealedAtChapter === record.revealedAtChapter
  && gate.revealedAtEpisode === record.revealedAtEpisode

const opensEarly: GateAgainst = (gate, record) =>
  gate.revealedAtChapter < record.revealedAtChapter
  || gate.revealedAtEpisode < record.revealedAtEpisode

/** The `id:Name` of each gated short name whose gate stands so to its record. */
function gatedWhere(entities: Entity[], stands: GateAgainst): string[] {
  return entities.flatMap((entity) =>
    gatedRecordsOf(entity)
      .filter((gate) => stands(gate, entity))
      .map(({ id }) => id),
  )
}

/** The id each `label (locale) names id` line names. */
function namedIn(line: string): string {
  return / names (?<id>\S+)/u.exec(line)?.groups?.['id'] ?? ''
}

describe.each(LOADED_SERIES)(
  'the texts of $slug',
  ({ archive, placeWords, slug }) => {
    const reader = withFeatures(archive)
    const { entities } = reader
    const scan = scanOf(reader, placeWords)
    const expected = expectedOf(slug)
    const ids = (text: Text): string[] =>
      scan.leaked(text, 'en', true).map((other) => other.id)

    it('cover every kind of text the archive prints', () => {
      const kinds = new Set(
        scan.texts.map(({ label }) =>
          label
            .replace(/^[^.]+\./u, '')
            .replace(/@\d+$/u, '')
            .replaceAll(/\.\d+(?=\.|$)/gu, '[]'),
        ),
      )

      expect([...kinds].toSorted(byString())).toStrictEqual(expected.kinds)
    })

    // A description holds roles, never a name (#1196): read at the very
    // first chapter and episode, every record is filed after it, so any name
    // of any record in it fails, not only one filed later. A group may say its
    // own name, and another faction's only when `FACTIONS_SAID` lists the pair.
    it('describe a group with no name but its own or a listed faction’s', () => {
      const listed = FACTIONS_SAID.filter(([series]) => series === slug).map(
        ([, body, faction]) => `${body} names ${faction}`,
      )
      const factions = entities.filter(({ kind }) => kind === 'faction')
      const own = factions.map(({ id }) => `${id} names ${id}`)
      const said = scan.texts
        .filter((text) => isAbout(text))
        .flatMap((text) => namedAtTheStart(scan, text))
        .map((line) => line.replace(/\.about@\d+ \(\w+\)/u, ''))

      expect(
        said.filter((pair) => ![...own, ...listed].includes(pair)),
      ).toStrictEqual([])
      expect(
        listed.filter((pair) => !said.includes(pair)),
        'listed, and in no description',
      ).toStrictEqual([])
    })

    it('name no record the reader has not reached, linked or not', () => {
      // Gathered first and asserted once, so a failure lists every leak in
      // the batch rather than the first one found.
      expect(scan.leaks(true)).toStrictEqual([])
    })

    // A series with no record yet (Game of Thrones, #849) has none to probe.
    it.skipIf(entities.length === 0)(
      'would catch a text at the first episode that names the last record',
      () => {
        const last = lastScanned(entities)

        // The probe is only a probe if the record it names opens later.
        expect(
          last.revealedAtEpisode,
          `${last.id} opens at the first episode`,
        ).toBeGreaterThan(FIRST_EPISODE)
        expect(
          last.revealedAtChapter,
          `${last.id} opens at the first chapter`,
        ).toBeGreaterThan(FIRST_CHAPTER)

        const probe: Text = {
          chapter: FIRST_CHAPTER,
          episode: FIRST_EPISODE,
          label: 'probe',
          owner: { id: 'probe' },
          source: undefined,
          text: { en: `On to ${last.name.en}.`, it: `Verso ${last.name.it}.` },
        }

        for (const locale of LOCALES) {
          expect(scan.leaked(probe, locale, true), locale).toContain(last)
        }
      },
    )

    it.skipIf(entities.every(({ episodeName }) => episodeName === undefined))(
      'hold the anime’s name to the episode and the chapter that say it',
      () => {
        for (const entity of entities) {
          const later = laterNameOf(entity)
          if (later === undefined) {
            continue
          }
          const episode = later.revealedAtEpisode
          const chapter = later.revealedAtChapter

          expect(Number.isSafeInteger(chapter), entity.id).toBe(true)
          expect(
            ids(probeOf('episode', [episode - 1, 1], later.name)),
          ).toContain(later.id)
          expect(
            ids(probeOf('episode', [episode, 1], later.name)),
          ).not.toContain(later.id)
          expect(
            ids(probeOf('chapter', [1, chapter - 1], later.name)),
          ).toContain(later.id)
          expect(
            ids(probeOf('chapter', [1, chapter], later.name)),
          ).not.toContain(later.id)
        }
      },
    )

    it.skipIf(entities.every(({ episodeName }) => episodeName === undefined))(
      'let no name fact of the record exempt the anime’s name',
      () => {
        // Every record that has an anime name, given both facts.
        const faked = reader.entities.map((entity) =>
          entity.episodeName === undefined ?
            entity
          : { ...entity, commonWord: true as const, nameSaidAt: 1 },
        )
        const fakedScan = scanOf({ ...reader, entities: faked }, placeWords)

        for (const entity of faked) {
          const later = laterNameOf(entity)
          if (later === undefined) {
            continue
          }
          const probe = probeOf(
            'chapter',
            [1, later.revealedAtChapter - 1],
            later.name,
          )

          expect(
            fakedScan.leaked(probe, 'en', true).map(({ id }) => id),
          ).toContain(later.id)
        }
      },
    )

    it('say a name early only before its own record opens', () => {
      // A `nameSaidAt` at or after the threshold would change nothing, and is
      // a sign the threshold was moved without it.
      const said = entities.filter((entity) => entity.nameSaidAt !== undefined)

      expect(said.length > 0).toBe(expected.namesSaidEarly)

      for (const entity of said) {
        const saidAt = entity.nameSaidAt ?? Infinity

        expect(Number.isSafeInteger(saidAt), entity.id).toBe(true)
        expect(saidAt, entity.id).toBeGreaterThanOrEqual(FIRST_EPISODE)
        expect(saidAt, entity.id).toBeLessThan(entity.revealedAtEpisode)
      }
    })

    it('give records that share a name the same name facts', () => {
      // The scan matches names, not ids: two records called Marineford, the
      // arc and the place, are one name to it, and the stricter fact would
      // silently govern both. Same name, same fact.
      for (const [entity, other] of namesakePairs(entities)) {
        const pair = `${entity.id} / ${other.id}`

        expect(other.nameSaidAt, pair).toBe(entity.nameSaidAt)
        expect(other.commonWord, pair).toBe(entity.commonWord)
      }
    })

    it('need every name fact for some text to pass', () => {
      // A fact nobody needs is a scan switched off for nothing: with the facts
      // ignored, every record that carries one must be named too early by at
      // least one text. One that is not has outlived its reason, and comes off
      // the record.
      const flagged = new Set(scan.leaks(false).map((line) => namedIn(line)))
      const unneeded = withFacts(entities)
        .filter((entity) => !flagged.has(entity.id))
        .map((entity) => entity.id)

      expect(unneeded).toStrictEqual([])
    })

    it('need every short name a record drops for some text to pass', () => {
      // A dropped word no text says too early is a scan switched off for
      // nothing, or a word the name never held. The other name facts stand:
      // a word said only from `nameSaidAt` on needs no drop. A description
      // is read at the start, as `describe a group …` reads it.
      const lines = [
        ...scan.leaks(true, false),
        ...scan.texts
          .filter((text) => isAbout(text))
          .flatMap((text) => scan.linesOf(atTheStart(text), true, false)),
      ]
      const said = new Set(
        lines.map((line) => line.slice(line.indexOf(' names ') + 7)),
      )
      const unneeded = droppedOf(entities).filter((line) => !said.has(line))

      expect(unneeded).toStrictEqual([])
    })

    it('open a gated short name at a pair other than its record’s', () => {
      // At the record's own pair the gate says nothing: a plain string does.
      expect(gatedWhere(entities, samePair)).toStrictEqual([])
    })

    it('need every gate a short name opens early for some text to pass', () => {
      // At the record's gate, a name that opens before it in either
      // medium must be said too early by some text. If none does, it needs no
      // early gate. One that opens after its record is only stricter than a
      // plain string, so it needs no such text.
      const late = entities.map((entity) => atItsOwnGate(entity))
      const lines = scanOf({ ...reader, entities: late }, placeWords).leaks(
        true,
      )
      const said = new Set(
        lines.map((line) => line.slice(line.indexOf(' names ') + 7)),
      )
      const unneeded = gatedWhere(entities, opensEarly).filter(
        (id) => !said.has(id),
      )

      expect(unneeded).toStrictEqual([])
    })
  },
)

describe('the texts a value holds', () => {
  it('are found however deep a field nests them, by path', () => {
    const name = { en: 'Enhancer', it: 'Rafforzamento' }
    const nested = {
      count: 3,
      ids: ['a', 'b'],
      kind: { name },
      notes: [name, { story: { body: name, title: name } }],
    }

    expect(textsIn(nested).map(({ path }) => path)).toStrictEqual([
      '.kind.name',
      '.notes.0',
      '.notes.1.story',
    ])
  })
})

/** One text, the same in every locale. */
function everywhere(en: string): LocalizedText {
  return { en, it: en }
}

/**
 * The last series filed that files records, the smallest archive to build a
 * fixture on.
 */
function lastFiled(): (typeof LOADED_SERIES)[number] {
  const filed = LOADED_SERIES.findLast(
    ({ archive }) => archive.entities.length > 0,
  )
  if (filed === undefined) {
    throw new Error('no series filed')
  }

  return filed
}

describe('a place word a series labels itself', () => {
  it('has its headers scanned at the first episode, so one naming a later record is caught', () => {
    const base = withFeatures(lastFiled().archive)
    const last = lastScanned(base.entities)
    const words: PlaceWords = {
      allRegions: last.name,
      dictionary: false,
      forms: {},
      region: last.name,
      regions: {},
    }
    // Its places' own words are not what this checks.
    const leaks = scanOf({ ...base, places: [] }, words).leaks(true)

    for (const field of ['region', 'allRegions']) {
      for (const locale of LOCALES) {
        expect(leaks).toContain(
          `place-words.${field} (${locale}) names ${last.id}`,
        )
      }
    }
  })

  it('is scanned at its place’s threshold, so a label naming a later record is caught', () => {
    const base = withFeatures(lastFiled().archive)
    const last = lastScanned(base.entities)
    const port: Entity = {
      id: 'fixture-port',
      kind: 'place',
      name: everywhere('Fixture Port'),
      revealedAtChapter: FIRST_CHAPTER,
      revealedAtEpisode: FIRST_EPISODE,
      summary: everywhere('A port.'),
      visual: { art: 'fixture-port', tint: 'yellow' },
    }
    const dossier: ReaderPlaceDossier = {
      arc: 'fixture-arc',
      filedHere: [],
      form: 'port',
      landmark: everywhere('A pier.'),
      log: everywhere('A log.'),
      region: 'far',
    }
    const archive: ReaderArchive = {
      ...base,
      entities: [...base.entities, port],
      placeDossierOf: (entity) => (entity.id === port.id ? dossier : undefined),
      places: [port],
    }
    const words: PlaceWords = {
      allRegions: everywhere('All regions'),
      dictionary: false,
      forms: { port: last.name },
      region: everywhere('Region'),
      regions: { far: last.name },
    }
    const leaks = scanOf(archive, words).leaks(true)

    for (const field of ['region', 'form']) {
      for (const locale of LOCALES) {
        expect(leaks).toContain(
          `fixture-port.${field} (${locale}) names ${last.id}`,
        )
      }
    }

    expect(
      scanOf(archive, {
        ...words,
        dictionary: true,
        forms: { port: true },
        regions: { far: true },
      }).leaks(true),
    ).toStrictEqual([])
  })
})

describe('a text of a series told by books, films and a show', () => {
  const other: Entity = {
    ...lastScanned(lastFiled().archive.entities),
    id: 'reordered-person',
    revealedAtChapter: 7,
    revealedAtEpisode: 8,
    revealedAtFilm: 2,
    untold: 'episode',
  }
  delete other.source

  const probe: Text = {
    chapter: 7,
    episode: 8,
    film: 2,
    label: 'probe',
    owner: { id: 'probe' },
    source: undefined,
    text: everywhere('Probe'),
    untold: 'episode',
  }

  it.each([
    ['at the same points', probe, false],
    ['a chapter too early', { ...probe, chapter: 6 }, true],
    ['a film too early', { ...probe, film: 1 }, true],
    [
      'that the show tells and the record does not',
      { ...probe, untold: undefined },
      true,
    ],
  ])('may name a later record only %s: %#', (_label, text, expected) => {
    expect(filedAfter(other, text)).toBe(expected)
  })
})

describe('source-specific prose with reordered introductions', () => {
  const other: Entity = {
    ...lastScanned(lastFiled().archive.entities),
    id: 'reordered-person',
    revealedAtEpisode: 4,
    revealedAtChapter: 7,
  }
  delete other.source
  delete other.untold

  it.each([
    ['episode', 4, 1, false],
    ['episode', 3, 7, true],
    ['chapter', 1, 7, false],
    ['chapter', 4, 6, true],
    [undefined, 4, 1, true],
    [undefined, 1, 7, true],
    [undefined, 4, 7, false],
  ] as const)(
    'checks only the applicable thresholds: %s/%i/%i',
    (...[source, episode, chapter, expected]) => {
      expect(
        filedAfter(other, {
          owner: { id: 'probe' },
          label: 'probe',
          text: everywhere('Probe'),
          source,
          episode,
          chapter,
        }),
      ).toBe(expected)
    },
  )
})

/**
 * The first episode that names Whitebeard's home island, Sphinx: Beckman says
 * it in an anime-only line of episode 1087. No chapter names it, only a Vivre
 * Card, so a text a chapter reader can reach never may (#1013). It is filed
 * as no record, so the scan above cannot see it.
 */
const SPHINX_NAMED_AT = 1087

/** The labels of a text that say Sphinx, one per locale it says it in. */
function sphinxIn({ label, text }: Text): string[] {
  return LOCALES.filter((locale) =>
    asWords(text[locale]).includes(' Sphinx '),
  ).map((locale) => `${label} (${locale})`)
}

/**
 * Whether a reader can reach a text before Sphinx is named: in a chapter, or
 * in an episode before 1087. Saldeath's cards mean Impel Down's guard beast,
 * a different Sphinx, so they are left out.
 */
function beforeSphinx({ episode, owner, source }: Text): boolean {
  return (
    owner.id !== 'saldeath'
    && (source !== 'episode' || episode < SPHINX_NAMED_AT)
  )
}

describe('Whitebeard’s home island', () => {
  it('is called Sphinx by no text before the story says it', () => {
    const { archive, placeWords } = ONE_PIECE_LOADED
    const { texts } = scanOf(withFeatures(archive), placeWords)

    const early = texts
      .filter((text) => beforeSphinx(text))
      .flatMap((text) => sphinxIn(text))

    expect(early).toStrictEqual([])
  })
})

/** The pair where both media say whose son Ace is (#2378). */
const PARENTAGE_TOLD = { chapter: 550, episode: 459 }

/**
 * The ways a text calls somebody Roger's child, as `asWords` reads them. A
 * link to Roger reads as its id first: "son of the gold roger Pirate King".
 */
const ROGERS_CHILD = [
  ...['son', 'child', 'heir'].flatMap((child) => [
    `${child} of the Pirate King`,
    `${child} of Roger`,
    `${child} of Gold Roger`,
    `${child} of Gol D Roger`,
    `${child} of gold roger`,
    `${child} of the gold roger`,
    `Pirate King s ${child}`,
    `Roger s ${child}`,
    `Roger s unborn ${child}`,
  ]),
  'figlio del Re dei Pirati',
  'figlio di Roger',
  'figlio di Gold Roger',
  'figlio di Gol D Roger',
  'figlio di gold roger',
  'figlio del gold roger',
]

/** Whether a text calls somebody Roger's child, in either language. */
function tellsParentage({ text }: Text): boolean {
  return LOCALES.some((locale) => {
    const words = asWords(text[locale])

    return ROGERS_CHILD.some((phrase) => words.includes(` ${phrase} `))
  })
}

describe('Ace’s parentage', () => {
  it('is told by no text before the story says it', () => {
    const { archive, placeWords } = ONE_PIECE_LOADED
    const { texts } = scanOf(withFeatures(archive), placeWords)
    const telling = texts.filter((text) => tellsParentage(text))
    const early = telling.filter(
      ({ chapter, episode, source }) =>
        (source !== 'chapter' && episode < PARENTAGE_TOLD.episode)
        || (source !== 'episode' && chapter < PARENTAGE_TOLD.chapter),
    )

    // Later texts do say it, so the pattern is known to match.
    expect(telling).not.toHaveLength(0)
    expect(early.map(({ label }) => label)).toStrictEqual([])
  })
})

/**
 * Short names pinned to the gate of the record each names, as its record
 * files it (#2243): a word of the name (Oden of Kozuki Oden) or a name added
 * on the record (Fujitora for Issho), said in the locale given, with the
 * series, the episode and the chapter the record opens at in both media, and
 * its `source` when one medium alone tells it.
 */
const SHORT_NAMES: {
  chapter: number
  episode: number
  id: string
  locale: Locale
  said: string
  slug: string
  source?: Source
}[] = [
  {
    slug: 'one-piece',
    said: 'Oden',
    id: 'kozuki-oden',
    episode: 960,
    chapter: 960,
    locale: 'en',
  },
  {
    slug: 'one-piece',
    said: 'Toki',
    id: 'kozuki-toki',
    episode: 963,
    chapter: 966,
    locale: 'en',
  },
  {
    slug: 'one-piece',
    said: 'Fujitora',
    id: 'issho',
    episode: 634,
    chapter: 706,
    locale: 'en',
  },
  // Words a fruit's name holds too: Yamata no Orochi, King Cobra.
  {
    slug: 'one-piece',
    said: 'Orochi',
    id: 'kurozumi-orochi',
    episode: 921,
    chapter: 927,
    locale: 'en',
  },
  {
    slug: 'one-piece',
    said: 'Cobra',
    id: 'nefertari-cobra',
    episode: 93,
    chapter: 160,
    locale: 'en',
  },
  {
    slug: 'hunter-x-hunter',
    said: 'Biscuit',
    id: 'biscuit-krueger',
    episode: 62,
    chapter: 137,
    locale: 'en',
  },
  {
    slug: 'game-of-thrones',
    said: 'Tywin',
    id: 'tywin-lannister',
    episode: 7,
    chapter: 57,
    locale: 'en',
  },
  {
    slug: 'game-of-thrones',
    said: 'Littlefinger',
    id: 'petyr-baelish',
    episode: 3,
    chapter: 19,
    locale: 'en',
  },
  {
    slug: 'game-of-thrones',
    said: 'Ditocorto',
    id: 'petyr-baelish',
    episode: 3,
    chapter: 19,
    locale: 'it',
  },
  {
    slug: 'game-of-thrones',
    said: 'Pesce Nero',
    id: 'brynden-tully',
    episode: 23,
    chapter: 35,
    locale: 'it',
  },
  {
    slug: 'one-piece',
    said: 'Skypiea',
    id: 'skypiea',
    episode: 153,
    chapter: 237,
    locale: 'en',
  },
  {
    slug: 'one-piece',
    said: 'Sabaody',
    id: 'sabaody',
    episode: 385,
    chapter: 490,
    locale: 'en',
  },
  {
    slug: 'one-piece',
    said: 'Gloriosa',
    id: 'nyon',
    episode: 412,
    chapter: 522,
    locale: 'en',
  },
  {
    slug: 'game-of-thrones',
    said: 'Darkstar',
    id: 'gerold-dayne',
    episode: 46,
    chapter: 247,
    locale: 'en',
    source: 'chapter',
  },
  {
    slug: 'game-of-thrones',
    said: 'Stella Nera',
    id: 'gerold-dayne',
    episode: 46,
    chapter: 247,
    locale: 'it',
    source: 'chapter',
  },
  // Filed as "The Neck" and as "the Twins": the article's capital is no
  // part of the name.
  {
    slug: 'game-of-thrones',
    said: 'the Neck',
    id: 'the-neck',
    episode: 8,
    chapter: 5,
    locale: 'en',
  },
  {
    slug: 'game-of-thrones',
    said: 'The Twins',
    id: 'the-twins',
    episode: 9,
    chapter: 60,
    locale: 'en',
  },
]

/**
 * Every short name with a gate of its own. One that opens before its record
 * (#2250) has the first episode and chapter pair where both media say it, from
 * the wiki's episode and chapter pages, or a later pair where those leave the
 * first one unsure (Wano, Iron Giant). One that opens after its record (#2286)
 * has the pair that ties it to the person. The books of Game of Thrones have few chapter pages on its wiki, so
 * their chapters rest on the archive's own sourced texts.
 */
const GATED_NAMES: (GatedName & { id: string; slug: string })[] = [
  {
    slug: 'harry-potter',
    id: 'rufus-scrimgeour',
    episode: 8,
    chapter: 133,
    name: { en: 'Rufus', it: 'Rufus' },
  },
  {
    slug: 'harry-potter',
    id: 'buckbeak',
    episode: 8,
    chapter: 135,
    name: { en: 'Witherwings', it: 'Alisecco' },
  },
  {
    slug: 'harry-potter',
    id: 'nevilles-grandmother',
    episode: 8,
    chapter: 141,
    name: { en: 'Augusta', it: 'Augusta' },
  },
  {
    slug: 'harry-potter',
    id: 'professor-dippet',
    episode: 8,
    chapter: 152,
    name: { en: 'Armando', it: 'Armando' },
  },
  {
    slug: 'harry-potter',
    id: 'professor-sprout',
    episode: 8,
    chapter: 154,
    name: { en: 'Pomona', it: 'Pomona' },
  },
  {
    slug: 'harry-potter',
    id: 'mr-lestrange',
    episode: 8,
    chapter: 100,
    name: { en: 'Rodolphus', it: 'Rodolphus' },
  },
  {
    slug: 'harry-potter',
    id: 'bode',
    episode: 8,
    chapter: 119,
    name: { en: 'Broderick', it: 'Broderick' },
  },
  {
    slug: 'one-piece',
    id: 'kuro',
    episode: 9,
    chapter: 23,
    name: { en: 'Klahadore', it: 'Klahadore' },
  },
  {
    slug: 'one-piece',
    id: 'nefertari-vivi',
    episode: 62,
    chapter: 103,
    name: { en: 'Miss Wednesday', it: 'Miss Wednesday' },
  },
  {
    slug: 'one-piece',
    id: 'alabasta',
    episode: 65,
    chapter: 110,
    name: { en: 'Alabasta', it: 'Alabasta' },
  },
  {
    slug: 'one-piece',
    id: 'nico-robin',
    episode: 67,
    chapter: 114,
    name: { en: 'Miss All Sunday', it: 'Miss All Sunday' },
  },
  {
    slug: 'one-piece',
    id: 'crocodile',
    episode: 76,
    chapter: 126,
    name: { en: 'Mr. 0', it: 'Mr. Zero' },
  },
  {
    slug: 'one-piece',
    id: 'drum-island',
    episode: 79,
    chapter: 131,
    name: { en: 'Drum', it: 'Drum' },
  },
  {
    slug: 'one-piece',
    id: 'edward-newgate',
    episode: 94,
    chapter: 157,
    name: { en: 'Whitebeard', it: 'Barbabianca' },
  },
  {
    slug: 'one-piece',
    id: 'marshall-d-teach',
    episode: 95,
    chapter: 159,
    name: { en: 'Blackbeard', it: 'Barbanera' },
  },
  {
    slug: 'one-piece',
    id: 'wano',
    episode: 345,
    chapter: 462,
    name: { en: 'Wano', it: 'Wano' },
  },
  {
    slug: 'one-piece',
    id: 'charlotte-linlin',
    episode: 570,
    chapter: 650,
    name: { en: 'Big Mom', it: 'Big Mom' },
  },
  {
    slug: 'one-piece',
    id: 'ashura-doji',
    episode: 904,
    chapter: 916,
    name: { en: 'Shutenmaru', it: 'Shutenmaru' },
  },
  {
    slug: 'one-piece',
    id: 'emet',
    episode: 1150,
    chapter: 1117,
    name: { en: 'Iron Giant', it: 'Gigante di Ferro' },
  },
  {
    slug: 'hunter-x-hunter',
    id: 'genthru',
    episode: 64,
    chapter: 142,
    name: { en: 'Bomber', it: 'Boomer' },
  },
  // Tied to the person only after the record opens (#2286): the pair is the
  // one that says who bears the name, not the first that says it. A medium
  // that never says the name has the number past its end: episode 74 or
  // chapter 345 of Game of Thrones.
  {
    slug: 'one-piece',
    id: 'usopp',
    episode: 258,
    chapter: 368,
    name: { en: 'Sogeking', it: 'Sogeking' },
  },
  {
    slug: 'one-piece',
    id: 'donquixote-doflamingo',
    episode: 599,
    chapter: 673,
    name: { en: 'Joker', it: 'Joker' },
  },
  {
    slug: 'one-piece',
    id: 'mr-3',
    episode: 433,
    chapter: 532,
    name: { en: 'Galdino', it: 'Galdino' },
  },
  {
    slug: 'one-piece',
    id: 'bon-clay',
    episode: 433,
    chapter: 532,
    name: { en: 'Bentham', it: 'Bentham' },
  },
  {
    slug: 'one-piece',
    id: 'sabo',
    episode: 1081,
    chapter: 1054,
    name: { en: 'Flame Emperor', it: 'Imperatore delle Fiamme' },
  },
  {
    slug: 'one-piece',
    id: 'franky',
    episode: 244,
    chapter: 346,
    name: { en: 'Cutty Flam', it: 'Cutty Flam' },
  },
  {
    slug: 'one-piece',
    id: 'kuzan',
    episode: 276,
    chapter: 393,
    name: { en: 'Kuzan', it: 'Kuzan' },
  },
  {
    slug: 'one-piece',
    id: 'violet',
    episode: 660,
    chapter: 728,
    name: { en: 'Viola', it: 'Viola' },
  },
  {
    slug: 'one-piece',
    id: 'gold-roger',
    episode: 91,
    chapter: 154,
    name: { en: 'Gol D.', it: 'Gol D.' },
  },
  {
    slug: 'one-piece',
    id: 'sanji',
    episode: 763,
    chapter: 812,
    name: { en: 'Vinsmoke', it: 'Vinsmoke' },
  },
  {
    slug: 'one-piece',
    id: 'momonosuke',
    episode: 767,
    chapter: 816,
    name: { en: 'Kozuki', it: 'Kozuki' },
  },
  {
    slug: 'one-piece',
    id: 'riku-doldo-iii',
    episode: 658,
    chapter: 726,
    name: { en: 'Riku', it: 'Riku' },
  },
  {
    slug: 'one-piece',
    id: 'shirahoshi',
    episode: 569,
    chapter: 649,
    name: { en: 'Poseidon', it: 'Poseidon' },
  },
  {
    slug: 'one-piece',
    id: 'nefertari-lili',
    episode: 1119,
    chapter: 1085,
    name: { en: 'Nefertari D.', it: 'Nefertari D.' },
  },
  // Told in the volume print of chapter 1137; the magazine print lacks it.
  {
    slug: 'one-piece',
    id: 'gunko',
    episode: 1167,
    chapter: 1137,
    name: { en: 'Manmayer', it: 'Manmayer' },
  },
  {
    slug: 'one-piece',
    id: 'brook',
    episode: 517,
    chapter: 598,
    name: { en: 'Soul King', it: 'Soul King' },
  },
  {
    slug: 'one-piece',
    id: 'killer',
    episode: 942,
    chapter: 944,
    name: { en: 'Kamazo', it: 'Kamazo' },
  },
  {
    slug: 'one-piece',
    id: 'kiku',
    episode: 936,
    chapter: 948,
    name: { en: 'Kikunojo', it: 'Kikunojo' },
  },
  {
    slug: 'one-piece',
    id: 'gyukimaru',
    episode: 954,
    chapter: 953,
    name: { en: 'Onimaru', it: 'Onimaru' },
  },
  {
    slug: 'one-piece',
    id: 'monkey-d-luffy',
    episode: 633,
    chapter: 703,
    name: { en: 'Lucy', it: 'Lucy' },
  },
  {
    slug: 'one-piece',
    id: 'bakkin',
    episode: 1105,
    chapter: 1073,
    name: { en: 'Buckingham Stussy', it: 'Buckingham Stussy' },
  },
  {
    slug: 'hunter-x-hunter',
    id: 'killua',
    episode: 22,
    chapter: 39,
    name: { en: 'Zoldyck', it: 'Zoldick' },
  },
  // First mention; the tie, 30/284, is pinned in thronesSeason4Dreadfort.test.ts.
  {
    slug: 'game-of-thrones',
    id: 'theon-greyjoy',
    episode: 30,
    chapter: 90,
    name: { en: 'Reek', it: 'Reek' },
  },
  {
    slug: 'game-of-thrones',
    id: 'catelyn-stark',
    episode: 74,
    chapter: 268,
    name: { en: 'Stoneheart', it: 'Stoneheart' },
  },
  {
    slug: 'game-of-thrones',
    id: 'sandor-clegane',
    episode: 4,
    chapter: 16,
    name: { en: 'Hound', it: 'Mastino' },
  },
  {
    slug: 'game-of-thrones',
    id: 'olenna-tyrell',
    episode: 46,
    chapter: 150,
    name: { en: 'Queen of Thorns', it: 'Regina di Spine' },
  },
  {
    slug: 'game-of-thrones',
    id: 'oberyn-martell',
    episode: 38,
    chapter: 182,
    name: { en: 'Red Viper', it: 'Vipera Rossa' },
  },
  {
    slug: 'game-of-thrones',
    id: 'ramsay-snow',
    episode: 38,
    chapter: 140,
    name: { en: 'Ramsay Bolton', it: 'Ramsay Bolton' },
  },
  {
    slug: 'game-of-thrones',
    id: 'sansa-stark',
    episode: 35,
    chapter: 212,
    name: { en: 'Alayne', it: 'Alayne' },
  },
  {
    slug: 'game-of-thrones',
    id: 'arya-stark',
    episode: 10,
    chapter: 75,
    name: { en: 'Arry', it: 'Arry' },
  },
  {
    slug: 'game-of-thrones',
    id: 'arya-stark',
    episode: 48,
    chapter: 345,
    name: { en: 'Lanna', it: 'Lanna' },
  },
  {
    slug: 'game-of-thrones',
    id: 'arya-stark',
    episode: 74,
    chapter: 260,
    name: { en: 'Cat of the Canals', it: 'Cat dei Canali' },
  },
  {
    slug: 'game-of-thrones',
    id: 'asha-greyjoy',
    episode: 74,
    chapter: 98,
    name: { en: 'Esgred', it: 'Esgred' },
  },
  {
    slug: 'game-of-thrones',
    id: 'griff',
    episode: 74,
    chapter: 290,
    name: { en: 'Jon Connington', it: 'Jon Connington' },
  },
  {
    slug: 'game-of-thrones',
    id: 'griff',
    episode: 74,
    chapter: 290,
    name: { en: 'Lord Connington', it: 'lord Connington' },
  },
]

/**
 * Words of a name that are no short name of it, said at the first episode
 * and chapter, where every record is still to come: a family name two
 * records share, a roman numeral, and a word of a gated short name.
 */
const NO_SHORT_NAMES: { id: string; said: string; slug: string }[] = [
  { slug: 'one-piece', said: 'Kozuki', id: 'kozuki-oden' },
  { slug: 'one-piece', said: 'III', id: 'riku-doldo-iii' },
  { slug: 'one-piece', said: 'Mom', id: 'charlotte-linlin:Big Mom' },
]

describe('a short name', () => {
  const scans = new Map(
    LOADED_SERIES.map(({ archive, placeWords, slug }) => [
      slug,
      scanOf(withFeatures(archive), placeWords),
    ]),
  )
  const named = (slug: string, probe: Text, locale: Locale): string[] =>
    (scans.get(slug)?.leaked(probe, locale, true) ?? []).map(({ id }) => id)

  it.each(SHORT_NAMES)(
    'of $slug, $said ($locale), is held to the gate of $id in each medium',
    ({ chapter, episode, id, locale, said, slug, source: teller }) => {
      const name = everywhere(said)
      const at = (source: Source, pair: [number, number]): string[] =>
        named(slug, probeOf(source, pair, name), locale)

      expect(at('episode', [episode - 1, 1])).toContain(id)
      expect(at('chapter', [1, chapter - 1])).toContain(id)
      // From its gate on, a text may say it in a medium that tells the record.
      expect(at('episode', [episode, 1]).includes(id)).toBe(
        teller === 'chapter',
      )
      expect(at('chapter', [1, chapter]).includes(id)).toBe(
        teller === 'episode',
      )
    },
  )

  it.each(GATED_NAMES)(
    'of $slug, $name.en ($name.it), is held to its own gate, not to the gate of $id',
    ({ chapter, episode, id, name, slug }) => {
      const gated = `${id}:${name.en}`

      for (const locale of LOCALES) {
        const at = (source: Source, pair: [number, number]): string[] =>
          named(slug, probeOf(source, pair, name), locale)

        expect(at('episode', [episode - 1, 1]), locale).toContain(gated)
        expect(at('episode', [episode, 1]), locale).not.toContain(gated)
        expect(at('chapter', [1, chapter - 1]), locale).toContain(gated)
        expect(at('chapter', [1, chapter]), locale).not.toContain(gated)

        // Told in both media, even when its record is one medium's alone.
        const shared = probeOf('episode', [episode, chapter], name)

        expect(
          named(slug, { ...shared, source: undefined }, locale),
          locale,
        ).not.toContain(gated)
      }
    },
  )

  it('with a gate of its own is pinned above, each one filed', () => {
    const filed: string[] = []
    for (const { archive, slug } of LOADED_SERIES) {
      const gated = archive.entities.flatMap((entity) => gatedRecordsOf(entity))
      filed.push(...gated.map(({ id, name }) => `${slug} ${id} (${name.it})`))
    }
    const pinned = GATED_NAMES.map(
      ({ id, name, slug }) => `${slug} ${id}:${name.en} (${name.it})`,
    )

    expect(filed.toSorted(byString())).toStrictEqual(
      pinned.toSorted(byString()),
    )
  })

  it('is reported for every one a text says, each on its own line', () => {
    // So `need every short name a record drops …` sees each dropped word.
    const probe = probeOf('chapter', [1, 1], everywhere('Patrek, the Mountain'))
    const lines = scans.get('game-of-thrones')?.linesOf(probe, false) ?? []

    expect(lines).toContain(
      'probe (en) names patrek-of-kings-mountain as Patrek',
    )
    expect(lines).toContain(
      'probe (en) names patrek-of-kings-mountain as Mountain',
    )
  })

  it('belongs to the record’s own name, not to its anime name', () => {
    const record: Entity = {
      episodeName: { chapter: 5, name: everywhere('Leol Fixture') },
      id: 'fixture-person',
      kind: 'character',
      name: everywhere('Hagya Fixture'),
      revealedAtChapter: 1,
      revealedAtEpisode: 1,
      shortNames: { drop: ['Hagya'] },
      summary: everywhere('A person.'),
      visual: { art: 'fixture-person', tint: 'yellow' },
    }

    expect(laterNameOf(record)).not.toHaveProperty('shortNames')
  })

  it.each(NO_SHORT_NAMES)(
    'of $slug is not $said, which names no $id',
    ({ id, said, slug }) => {
      const probe = probeOf('episode', [1, 1], everywhere(said))

      for (const locale of LOCALES) {
        expect(named(slug, probe, locale)).not.toContain(id)
      }
    },
  )
})
