// The record shapes and the archive contract every series fills in. Nothing
// here is taken from a series: a series narrows these shapes for its own
// records (One Piece's `Saga` holds its drawing and fruit ids to the ones it
// files) and hands its archive to the server through `SeriesArchive`.
import type { Features, FeatureTimelines } from '~/data/features'
import type { Reveal } from '~/data/reveal'
import type { Locale } from '~/i18n/locales'
import type { Bookmark } from '~/lib/progress/episode'
import type { Series } from '~/lib/progress/series'
import type { Gated, Medium, Source } from '~/lib/progress/spoiler'
import type { ChartPoint } from '~/lib/view/chart'
import type { MapRegionView } from '~/lib/view/map'
import type {
  CharacterStatus,
  EntityKind,
  Stroke,
  TintId,
} from '~/lib/view/records'

/**
 * A string in every published locale. Total over `Locale` on purpose: a record
 * that is missing a translation is a typecheck failure rather than a page with
 * a blank line on it.
 */
export type LocalizedText = Record<Locale, string>

/**
 * What a record shows: a line drawing and the one colour its main stroke
 * takes. No photographs and no official artwork appear anywhere on the site.
 * `art` is the id of the record's drawing in its series' `art` folder; a
 * series narrows it to the ids it draws, so a record cannot point at a
 * drawing that does not exist.
 */
export interface Visual {
  art: string
  tint: TintId
}

/**
 * One archive record.
 *
 * `revealedAtEpisode` and `revealedAtChapter` are the whole spoiler system:
 * the earliest anime episode, and the earliest manga chapter, from which this
 * record is safe to read. Both are inclusive, and both are stored on the
 * record rather than derived, because "when does this become safe" is an
 * editorial judgement, not something a script can work out. A devil fruit is
 * the exception: its judgement is made once, on the dossier entry that names
 * it, and `~/data/series/one-piece/entities` reads both thresholds off that
 * (`OnePieceFruit` in its `records/saga`). A reader who counts in seasons is filed at an absolute episode
 * through `~/lib/progress/seasons`, so no third threshold is kept.
 *
 * The two thresholds are independent: the anime and the manga do not always
 * introduce a record in the same order, so a list is sorted by whichever
 * one the reader counts in (`orderByMode` in `~/data/series/one-piece/characters`).
 *
 * The shape satisfies `Gated` from `~/lib/progress/spoiler` structurally, so
 * entities can be passed straight to `reveal(bookmark, series).sees`
 * (`~/data/reveal`).
 */
export interface Entity {
  /**
   * The name the anime gives a record whose manga name it never says, and
   * the chapter from which the manga says it too: Hunter x Hunter's Hagya is
   * introduced in the episodes as Leol, the name the manga gives him at
   * chapter 240. An episode reader receives the record under it from the
   * record's own episode (`~/data/source`); a chapter reader keeps `name`
   * and reaches this one at `chapter`. No text may say it before then (the
   * leak scan in `~/data/leaks.test`), and the payload sweep holds it as fog
   * until each reader reaches it, and `name` as fog in every payload of an
   * episode reader's copy (`~/test/fog`). A manga that never says it takes a
   * chapter past its last.
   */
  episodeName?: { chapter: number; name: LocalizedText }
  id: string
  kind: EntityKind
  name: LocalizedText
  revealedAtChapter: number
  revealedAtEpisode: number
  /** The film it opens after, on a series with films (`Gated`). */
  revealedAtFilm?: number
  /**
   * Set on a record one source alone tells: `episode` for an anime-original
   * character, `chapter` for one the anime never shows. Absent means both. A
   * reader who counts in the other source never receives it: no open card,
   * no covered one, no count, no handle (`~/data/source`). Both thresholds
   * are still filed, the other one only to order and shelve the record.
   */
  source?: Source
  summary: LocalizedText
  /** The one source that has not told this record yet (`Gated.untold`). */
  untold?: Source
  /**
   * Set on a record whose two thresholds are too far out of step to say how
   * far a chapter reaches into the anime: Shiki is episode 425 but chapter
   * 962, and as an anchor of `~/data/series/one-piece/chapter-table` he held every chapter
   * from 599 to 961 at episode 424. The table leaves such a record out, and
   * a data test holds that nothing dated names it before its own chapter.
   */
  unanchored?: true
  visual: Visual
  /**
   * The episode from which the show says this record's name before the
   * record itself opens: Fish-Man Island is a destination at 320 and a
   * heading at 526. Text dated at or after it may name the record in plain
   * words; text before it may not. Below `revealedAtEpisode` by definition,
   * which a data test holds, and read by the leak scan alone. For a series
   * with two media, it may be the episode a text only the book shows orders
   * at, once the book has said the name; the scan then lets any text from
   * that episode on say it, so use it only for texts the book alone shows.
   */
  nameSaidAt?: number
  /**
   * Set on a record whose name is an ordinary word of the prose — "King" is
   * in "King of the Pirates" from episode 1 — so plain text is never scanned
   * for it. A marker naming it is still held to the marker rules.
   */
  commonWord?: true
  /**
   * What the leak scan reads as this record's short names, past the ones it
   * finds itself (#2243). A character's short names are the words of its
   * name, "Oden" for Kozuki Oden, but for a word another character's name
   * holds too (Kozuki, Charlotte, Saint), a word under three letters (an
   * initial, "Mr."), a lowercase word and a roman numeral. `add` gives a name
   * its own name does not hold (Fujitora for Issho); `drop` takes out a word
   * a text uses for something else, an ordinary word or another person
   * ("Night" of the Night King is the Night's Watch's). A short name is held
   * to the record's gate and its other name facts, like the full name, unless
   * `add` gives it a gate of its own (`GatedName`).
   */
  shortNames?: { add?: (GatedName | string)[]; drop?: string[] }
}

/**
 * A short name the story says at another pair than the record's gate. Text may
 * use it from its own gate on, whatever `source` or name facts the record has.
 *
 * It can open before the record: "Whitebeard" from 94/157, Edward Newgate met
 * at 151/234 (#2250). That gate is the first pair where both media say it.
 *
 * Or it can tell only later who bears it, as with a disguise, a real name or a
 * family: "Joker" from 599/673, Donquixote Doflamingo met at 151/233 (#2286).
 * That gate is the pair that ties the name to the person, not the first that
 * says it ("Joker", of an unknown broker, from 592/666); an exception is
 * documented beside the record.
 *
 * A medium that never says the name takes the number past its end. It can name
 * an arc or a place too, "Wano" for the Wano Country Saga. It is searched
 * whole, each form in its own language.
 */
export interface GatedName {
  chapter: number
  episode: number
  name: LocalizedText
}

/**
 * One fact as it stands from a given episode. A timeline of them is what a
 * dossier field holds: the reader's dial picks the last entry it has reached,
 * so a bounty raised at episode 500 is not on the page of a reader at 300.
 *
 * `chapter` is the manga chapter that tells the fact, set only where it has
 * been checked against a source. Without it a chapter reader reaches the
 * entry at the first chapter that reaches its episode (`~/data/dated`);
 * with it, at that chapter, and the chapter table then holds every earlier
 * chapter below the episode, so the fix sits on the datum rather than in a
 * list far from it.
 */
export interface Dated<T> {
  chapter?: number
  episode: number
  /**
   * The film that tells the fact, on a series with films. Without it no film
   * viewer reaches the entry: nothing derives a film from an episode.
   */
  film?: number
  /**
   * Set on a fact of a record both sources tell that one of them alone tells,
   * as on a record (`Entity.source`): its gate carries it, and a reader of
   * the other source never reaches it. On a record of one source only it
   * may only repeat the record's.
   */
  source?: Source
  /** The one source that has not told this fact yet (`Gated.untold`). */
  untold?: Source
  value: T
}

/** Entries in ascending episode order; the first no earlier than the record's threshold. */
export type Timeline<T> = Dated<T>[]

/**
 * The words a series files its places and its groups under: what kind of
 * place a place is, the region it lies in, and the groups an affiliation
 * names. Strings here; each series narrows them to its own closed lists, as
 * One Piece does to its place forms, its seas and its factions.
 */
export interface Vocabulary {
  form: string
  group: string
  region: string
}

/**
 * The place words a series' pages may print, each region and form of its
 * vocabulary, and where their labels come from. The server prints no other
 * word (`~/server/archive/printed.server.ts`). Held by the registry
 * (`placeWordsOf` in `~/data/series`), never sent whole: a page is sent the
 * labels of the words its open places use, and nothing else.
 */
export type PlaceWords<V extends Vocabulary = Vocabulary> =
  DictionaryPlaceWords<V> | OwnPlaceWords<V>

/**
 * Words the series' copy labels (One Piece's `form.*`, `places.sea`), which
 * every page of it ships: its pages send no label for those. Its seas' names
 * are not in the copy: a page is sent those of the seas its reader has
 * opened (`seasOf` in `~/server/archive/printed.server`, #993).
 */
export interface DictionaryPlaceWords<V extends Vocabulary = Vocabulary> {
  dictionary: true
  forms: Record<V['form'], true>
  regions: Record<V['region'], true>
}

/**
 * A series' own words in each locale, sent with a page for the words its
 * open places use, so a reader is never sent the name of a region or a
 * form no place they have reached is filed under.
 */
export interface OwnPlaceWords<V extends Vocabulary = Vocabulary> {
  /** The region picker's first option: every region. */
  allRegions: LocalizedText
  dictionary: false
  forms: Record<V['form'], LocalizedText>
  /** What a region is called: the picker's name, and a place's fact. */
  region: LocalizedText
  regions: Record<V['region'], LocalizedText>
}

/**
 * One affiliation entry: the prose, and the groups it names as ids of the
 * series' own vocabulary the pages can sort by (One Piece's factions). The
 * tags change exactly when the prose does, because they sit on the same
 * entry, and say no more than it: a group the prose has not named is not a
 * tag.
 *
 * `formerFactions` are the groups the prose says the character had already
 * left when the reader is told: from this entry on they stand among the
 * former members (`factionMembers`), and nowhere before it.
 */
export interface Affiliation<
  V extends Vocabulary = Vocabulary,
> extends Dated<LocalizedText> {
  factions?: V['group'][]
  formerFactions?: V['group'][]
}

/**
 * One origin entry: the prose, and the filed place it names, as a place
 * record's id, so the place's page can say who comes from it. Set only where
 * the prose names one of the filed places, or clearly means it ("Drum
 * Kingdom" is Drum Island); a sea or an island the archive does not file
 * names none. An entry that names a place carries the chapter that tells it,
 * checked like the episode, because the place's page opens it at that pair.
 * Data tests hold both.
 */
export interface Origin extends Dated<LocalizedText> {
  place?: string
}

/**
 * One story of a character's chronicle: a short title and one paragraph, each
 * in every locale.
 *
 * The body may name another character with a marker — `[[roronoa-zoro]]`
 * prints that record's name in the page's language, `[[roronoa-zoro|Zoro]]`
 * prints the text after the bar — and the server turns each into a link to
 * the character's own page. The title carries no markers. A marker may only
 * name a character filed no later than the story's episode, which the data
 * tests hold: a story is read by a viewer who has reached its episode, and
 * must not introduce them to anyone they have not met.
 */
export interface Story {
  body: LocalizedText
  /**
   * The key of the scene, on every telling of it that several chronicles file
   * under different titles (#2046): the arc and home pages show the first one
   * filed, once (`eventsOf`). So all share one gate, and the first leaves out
   * no event another tells. It can say what the scene is about: server only.
   */
  event?: string
  title: LocalizedText
}

/** One authored person-to-person connection, from the dossier owner's perspective. */
export interface Relationship {
  character: string
  summary: LocalizedText
  type: LocalizedText
}

/**
 * What the archive knows about a character beyond the name and the sentence.
 *
 * `log` is frozen at the threshold, like the summary: it says what a viewer
 * who has just met the character could say. A single `role` is frozen too;
 * one the story changes is filed as dated steps. The timelines are not
 * frozen. Each entry is a fact from the episode it is learned in, and the
 * page shows the latest one the reader has reached, so Robin's affiliation
 * changes when she changes it and a bounty rises when the poster is printed.
 * A fact with no entry yet is simply not on the page.
 */
export interface CharacterDossier<V extends Vocabulary = Vocabulary> {
  affiliation: Affiliation<V>[]
  /**
   * What has happened to the character, one story per turning point, each
   * filed at the first episode by whose end a viewer knows all of it. Unlike
   * the other timelines the page prints every story the reader has reached,
   * not only the last, and opens at the character's own threshold so the band
   * itself never announces that something is about to happen.
   *
   * Absent means no chronicle has been written yet, and the page then draws
   * no band at all.
   */
  chronicle?: Timeline<Story>
  epithet?: Timeline<LocalizedText>
  /**
   * The log an episode reader reads in place of `log`, which is then the
   * chapter and film readers’ alone: for a record both media tell whose two gates
   * open on scenes the other medium lacks (Tyene Sand, #2599). Frozen at the
   * record's episode gate, as `log` is at its own. Each copy of the archive
   * keeps only its reader's (`~/data/source`).
   */
  episodeLog?: LocalizedText
  log: LocalizedText
  origin?: Origin[]
  /**
   * Complete selections of at most five distinct people, in authored order.
   * The latest reached selection replaces the list and carries forward until
   * another applies. Earlier reached entries retain each selected pair’s history.
   * Entries are directed facts, not reciprocal links or saga-based rankings.
   */
  relationships?: Timeline<Relationship[]>
  /**
   * The line under the name: one role frozen at the threshold, or dated steps
   * when the story changes it (an applicant who becomes a Hunter). Steps open
   * at the record's own threshold, so a card never goes without a role, and
   * the page prints the latest one the reader has reached.
   */
  role: LocalizedText | Timeline<LocalizedText>
  /**
   * Where the character stands, and from which episode. A vocabulary rather
   * than prose so the page can say it in the reader's language: the labels
   * are in the dictionaries, not here.
   *
   * Absent means the archive has not filed a fate for this character, and the
   * page then prints no row at all — an empty "Status" line would say that
   * something is coming, which is the spoiler itself.
   */
  status?: Timeline<CharacterStatus>
}

/**
 * Every dated field of a record, by what an entry of it holds: the character
 * dossiers' timelines, the features' ones included, derived from the dossier
 * so that a new one does not compile until a series reads it, a ship's fate,
 * a redrawing and a dated role (a single role is no timeline). A series reads
 * the fields it does not file as empty.
 */
export type Fields = {
  [
    K in keyof (CharacterDossier & FeatureTimelines) as NonNullable<
      (CharacterDossier & FeatureTimelines)[K]
    > extends Timeline<unknown> ?
      K
    : never
  ]-?: NonNullable<(CharacterDossier & FeatureTimelines)[K]> extends (
    Timeline<infer T>
  ) ?
    T
  : never
} & { fate: LocalizedText; redrawing: Stroke[]; role: LocalizedText }

/** The name of a dated field. */
export type Field = keyof Fields

/** One dated entry, with the gate a reader must pass to see it. */
export interface Opened<T> extends Dated<T> {
  gate: Gated
}

/** One timeline of an archive, with the record that owns it and its field. */
export interface OwnedTimeline {
  field: Field
  /** `id.field`, for a failure to name. */
  label: string
  owner: Entity
  timeline: Timeline<unknown>
}

/**
 * A character whose origin names a place, and the gate of the earliest entry
 * that names it: the later of that entry and the character, because the
 * entry is what says where they come from.
 */
export interface Native {
  entity: Entity
  gate: Gated
}

/**
 * One stretch of the story as a module: the records filed along it, in the
 * order the anime reaches them, and the dossier of every character among
 * them. An archive is the concatenation of these, so a stretch's records and
 * its dossiers are read and reviewed together.
 */
export interface Saga<V extends Vocabulary = Vocabulary> {
  dossiers: Record<string, CharacterDossier<V> & FeatureTimelines>
  entries: Entity[]
  /**
   * What stands for the saga where it files no arc record: its id, which keys
   * its leads, and the summary and drawing the home page shows. Required of
   * such a saga (`headingsOf`); a saga with arcs is headed by them instead.
   */
  heading?: Pick<Entity, 'id' | 'summary' | 'visual'>
  /**
   * The episode the saga's own heading opens at, where the saga is a season
   * of the show's table: Game of Thrones' seasons open at their first
   * episode, not their first record's (#2065). Without it the heading opens
   * at the earliest record the saga tells in episodes. Its chapter is its
   * first record's either way.
   */
  headingEpisode?: number
  /**
   * The stretch's own name. Most of One Piece's sagas hold several arcs, so
   * no arc record names the whole of one. Not gated: saga names are not
   * spoilers (owner, 2026-10-17).
   */
  name: LocalizedText
}

/**
 * The log entry for a place, beyond the name and the sentence every record
 * carries. Every field obeys the record's own threshold: it says what a
 * viewer who has just arrived could say, so nothing here has to be veiled
 * separately from the place itself.
 */
export interface PlaceDossier<V extends Vocabulary = Vocabulary> {
  form: V['form']
  /** Where it lies, in the series' own words (One Piece: its sea). */
  region: V['region']
  /**
   * The arc the place belongs to: an `arc` record's id. Left out by a series
   * that files no arcs (Game of Thrones), whose place page prints no arc row.
   */
  arc?: string
  /** The one thing the drawing shows and the eye would look for. */
  landmark: LocalizedText
  /** The log entry proper: two or three sentences, safe at the threshold. */
  log: LocalizedText
  /**
   * Records the archive files at this place: the characters met here, the
   * ship received here. Each keeps its own threshold, so a name filed later
   * than the place stays under fog on the place's own page.
   */
  filedHere: string[]
  /**
   * The one medium a record in `filedHere` is met here in, by its id, when
   * its record both media tell but only one meets it here: the books meet
   * Tyene Sand at Sunspear, the show never does (#2599). The other medium's
   * copy of the archive leaves the record out of `filedHere`
   * (`~/data/source`).
   */
  filedHereIn?: Record<string, Medium>
  /**
   * The times the story comes back after the place's own arc: the crew, or
   * one of them, on screen there again, or a scene there that moves the
   * story on. Not a flashback, a cover story or a reaction to the news. Each
   * at the episode and the chapter that show it, as checked against the
   * wiki, oldest first, the note saying only what that episode shows. A
   * visit opens at its own pair and the page sends only those the reader
   * has reached, so a later one says nothing ahead of time.
   */
  visits?: Visit[]
}

/**
 * One return to a place: a dated entry whose value is its note, with the
 * chapter always given, because it is checked rather than derived.
 */
export interface Visit extends Dated<LocalizedText> {
  chapter: number
}

/**
 * A loaded archive: what the server reads of a series. The core every series
 * has, and the features only some have (One Piece's devil fruits, ships and
 * filler guide) as optional slices in `features`. The server
 * reads them through `~/data/features`, which fills a missing one with empty
 * lists and lookups that find nothing, and `~/data/series/index.test.ts`
 * holds each slice to the flag on the series' description. `V` is the
 * series' own words; the server holds every archive by the generic ones and
 * narrows a word only where a page prints it (`~/server/archive/printed`).
 */
export interface SeriesArchive<V extends Vocabulary = Vocabulary> {
  arcs: Entity[]
  bookmarks: Bookmark[]
  bookSections: BookSection[]
  chapterAtEpisode: (episode: number) => number
  characters: Entity[]
  chart: Entity[]
  /**
   * Where a place sits on the series' world map, and its outline: sent with
   * a stop only once the reader has reached it. `null` for a record with
   * none, and for every record of a series without a map.
   */
  chartPointOf: (id: string) => ChartPoint | null
  /** The documented source review of the series, if it has had one. */
  credits?: CreditSample
  datedOf: <F extends Field>(owner: Entity, field: F) => Opened<Fields[F]>[]
  dossierOf: (
    entity: Entity,
  ) => (CharacterDossier<V> & FeatureTimelines) | undefined
  drawings: Record<string, Stroke[]>
  entities: Entity[]
  featuredCharacters: Entity[]
  features: Features<V>
  gateOf: (entry: Dated<unknown>, owner: Gated) => Gated
  getCharacter: (id: string) => Entity | undefined
  getEntity: (id: string) => Entity | undefined
  getPlace: (id: string) => Entity | undefined
  latestOf: <F extends Field>(
    at: Reveal,
    owner: Entity,
    field: F,
  ) => Fields[F] | undefined
  leads: Record<string, string[]>
  nativesOf: (id: string) => Native[]
  placeDossierOf: (entity: Entity) => PlaceDossier<V> | undefined
  places: Entity[]
  reachedOf: <F extends Field>(
    at: Reveal,
    owner: Entity,
    field: F,
  ) => Opened<Fields[F]>[]
  redrawn: (owner: Entity) => { gate: Gated; value: Stroke[] }[]
  /**
   * The regions of the series' world map that places filed under these
   * words (a place dossier's `region`) open: the same rule the map draws
   * by (`regionsFor` on its world, `~/components/maps`), so a region's name
   * reaches a page no earlier than the map draws it (#993). Opens nothing
   * for a series without a map.
   */
  regionsFor: (words: Iterable<string>) => Set<string>
  /**
   * The outlines and label points of these opened regions, for a series
   * whose world map takes its regions from the server: kept in a module of
   * the series' own, never in the browser, so a region nobody has reached
   * is never sent. Absent for a world that draws its own (One Piece's).
   */
  regionShapesFor?: (opened: Set<string>) => MapRegionView[]
  /**
   * A character's role as the reader has reached it, the first step of a
   * dated one before they have; `undefined` with no dossier.
   */
  roleOf: (at: Reveal, entity: Entity) => LocalizedText | undefined
  sagas: Saga<V>[]
  /**
   * The seasons that have a page of their own (Game of Thrones', #2002):
   * each season's heading, opening at the season's first episode. Show
   * material, so a book reader's copy (`~/data/source`) has none; a reader
   * with no bookmark keeps them, gated in both units as every page he lands
   * on (owner, 2026-12-14). Absent for a series whose arcs are records.
   */
  seasonPages?: Entity[]
  series: Series
  stories: FiledStory[]
  timelines: OwnedTimeline[]
}

/**
 * The bounded source review of a series (#719): the entries it covered and
 * the audit files (`docs/content-provenance/sources.json`) of the revisions it
 * read. A sample, not provenance for the whole archive. Server-only.
 */
export interface CreditSample {
  /** Story entries reviewed: their character and the episodes they are at. */
  chronicles: { character: string; episodes: number[] }
  /** Characters whose fields were reviewed, with their wiki pages' files. */
  dossiers: { en: string; id: string; it: string }[]
  /** The audit files of an episode's wiki pages, in both languages. */
  episodeFiles: (episode: number) => string[]
  /** Filler-guide rows reviewed, by episode. */
  filler: number[]
  /** A film reviewed: the episode it is watched after, and its files. */
  film?: { after: number; en: string; it: string }
  /**
   * An episode whose summary was replaced with facts checked against the
   * official synopsis, at `url`.
   */
  replaced?: { episode: number; url: string }
}

/**
 * One arc shelf and the characters first met in it. The arc is a saga's own
 * heading (`Saga.heading`) where the saga files no arc record.
 */
export interface BookSection {
  arc: Entity
  characters: Entity[]
}

/** A dated story with its owning character and opening gate. */
export interface FiledStory {
  character: Entity
  episode: number
  gate: Gated
  story: Story
}
