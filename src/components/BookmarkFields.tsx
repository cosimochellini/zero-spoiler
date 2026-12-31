import * as stylex from '@stylexjs/stylex'
import { type ReactElement, useId } from 'react'

import { SagaLine, StepperRow } from '~/components/BookmarkCounter'
import { counterStyles as counter } from '~/components/BookmarkCounter.styles'
import { styles } from '~/components/BookmarkDialog.styles'
import { modeKey } from '~/components/modeKey'
import { useT } from '~/i18n/LocaleContext'
import type { Translate, TranslationKey } from '~/i18n/types'
import { useBookmarkSeries } from '~/lib/progress/BookmarkContext'
import { bookLength } from '~/lib/progress/books'
import { type Draft, type DraftProblem, stepperOf } from '~/lib/progress/draft'
import type { BookmarkMode } from '~/lib/progress/episode'
import type { Season } from '~/lib/progress/seasons'
import type { Book, BookmarkSeries } from '~/lib/progress/series'

const FIELD_KEY: Record<BookmarkMode, TranslationKey> = {
  episode: 'dialog.episodeLabel',
  season: 'dialog.seasonEpisodeLabel',
  chapter: 'dialog.chapterLabel',
  film: 'dialog.filmLabel',
}

/** One message per way a draft can be unusable. */
const ERROR_KEY: Record<DraftProblem, TranslationKey> = {
  book: 'dialog.errorBook',
  empty: 'dialog.errorEmpty',
  range: 'dialog.errorRange',
  season: 'dialog.errorSeason',
}

/** The draft, and the two ways the unit controls change it. */
export interface UnitFieldsProps {
  draft: Draft
  /** A season or book within the unit: the number in it starts empty. */
  onGroup: (group: string) => void
  /**
   * Another unit. Each unit keeps its own draft (`useBookmarkDraft`), so the
   * reader finds what it held; only episode and season are converted, because
   * an episode is not a chapter and a number carried across would be a guess
   * dressed as a fact.
   */
  onMode: (mode: BookmarkMode) => void
}

/**
 * Which unit the reader counts in, and — when that unit is a season, or a
 * book on a series with books — which one. The picker is absent rather than
 * disabled in the other units, because there is nothing there to be asked
 * about.
 */
export function UnitFields({
  draft,
  onGroup,
  onMode,
}: UnitFieldsProps): ReactElement {
  const t = useT()
  const series = useBookmarkSeries()

  return (
    <>
      <ModeChooser
        mode={draft.mode}
        onChoose={onMode}
      />

      {draft.mode === 'season' && (
        <GroupPicker
          label="dialog.seasonLabel"
          onChoose={onGroup}
          options={series.seasons.map((season) => ({
            number: season.number,
            words: seasonOption(t, season),
          }))}
          placeholder="dialog.seasonPlaceholder"
          value={draft.group}
        />
      )}
      {draft.mode === 'chapter' && series.books !== undefined && (
        <GroupPicker
          label="dialog.bookLabel"
          onChoose={onGroup}
          options={series.books.map((book) => ({
            number: book.number,
            words: bookOption(t, book),
          }))}
          placeholder="dialog.bookPlaceholder"
          value={draft.group}
        />
      )}
    </>
  )
}

/** Where the marker sits, by the place of the picked unit's segment. */
const MARKER_AT = [
  styles.markerAt0,
  styles.markerAt1,
  styles.markerAt2,
] as const

/**
 * The units a series is counted in, in the order the control lists them. One
 * with films has three media, so its show is asked for by season alone.
 */
function unitsOf(series: BookmarkSeries): BookmarkMode[] {
  if (series.films !== undefined) {
    return ['chapter', 'film', 'season']
  }
  return series.seasons.length > 0 ?
      ['episode', 'season', 'chapter']
    : ['episode', 'chapter']
}

/** The unit picked, and what picking another calls. */
interface ModeChooserProps {
  mode: BookmarkMode
  onChoose: (mode: BookmarkMode) => void
}

/**
 * The units as a segmented control: two or three radios, each drawn by the
 * label beside it, so the keyboard and the screen reader get a real radio
 * group and the eye gets one track with a marker that slides to the choice.
 */
function ModeChooser({ mode, onChoose }: ModeChooserProps): ReactElement {
  const t = useT()
  const groupId = useId()
  const series = useBookmarkSeries()
  const hasSeasons = series.seasons.length > 0
  const modes = unitsOf(series)
  const marker = MARKER_AT[modes.indexOf(mode)]

  return (
    <fieldset {...stylex.props(styles.modes)}>
      <legend {...stylex.props(styles.label)}>{t('dialog.modeLabel')}</legend>
      <div
        {...stylex.props(
          styles.track,
          !hasSeasons && styles.trackWithoutSeasons,
        )}
      >
        <span
          aria-hidden="true"
          {...stylex.props(
            styles.marker,
            !hasSeasons && styles.markerWithoutSeasons,
            marker,
          )}
        />
        {modes.map((candidate) => {
          return (
            <label
              key={candidate}
              {...stylex.props(styles.mode)}
            >
              <input
                checked={mode === candidate}
                name={groupId}
                onChange={() => {
                  onChoose(candidate)
                }}
                type="radio"
                value={candidate}
                {...stylex.props(styles.radio)}
              />
              <span {...stylex.props(styles.modeLabel)}>
                {t(modeKey(candidate, series))}
              </span>
            </label>
          )
        })}
      </div>
    </fieldset>
  )
}

/** One season or book in the picker: its number and how it reads. */
interface GroupOption {
  number: number
  words: string
}

/** The picker's words, its options, and the group picked. */
interface GroupPickerProps {
  label: TranslationKey
  onChoose: (group: string) => void
  options: GroupOption[]
  placeholder: TranslationKey
  value: string
}

/**
 * The season or the book, as a `<select>` with an empty first option:
 * nothing is assumed. Each option is its number and how it reads.
 */
function GroupPicker({
  label,
  onChoose,
  options,
  placeholder,
  value,
}: GroupPickerProps): ReactElement {
  const t = useT()
  const id = useId()

  return (
    <div {...stylex.props(styles.group)}>
      <label
        htmlFor={id}
        {...stylex.props(styles.label)}
      >
        {t(label)}
      </label>
      <select
        id={id}
        onChange={(event) => {
          onChoose(event.target.value)
        }}
        value={value}
        {...stylex.props(styles.select)}
      >
        <option value="">{t(placeholder)}</option>
        {options.map(({ number, words }) => {
          return (
            <option
              key={number}
              value={String(number)}
            >
              {words}
            </option>
          )
        })}
      </select>
    </div>
  )
}

/**
 * How one season reads in the list. A season still running has no last
 * episode to name, so it gets a sentence of its own rather than a range with
 * a blank at one end.
 */
function seasonOption(t: Translate, season: Season): string {
  return season.last === null ?
      t('dialog.seasonOptionOpen', {
        season: season.number,
        first: season.first,
      })
    : t('dialog.seasonOption', {
        season: season.number,
        first: season.first,
        last: season.last,
      })
}

/** How one book reads in the list: its number and how many chapters. */
function bookOption(t: Translate, book: Book): string {
  return t('dialog.bookOption', { book: book.number, count: bookLength(book) })
}

/** The number under edit, and the two ways the field reports back. */
export interface NumberFieldProps {
  draft: Draft
  onBlur: () => void
  onChange: (number: string) => void
  /** Null until the field has been blurred once; live on every keystroke after. */
  problem: DraftProblem | null
}

/**
 * The number itself, as the dialog's centrepiece: a large text field with
 * `inputMode="numeric"` between two round steppers, then the saga the number
 * falls in, then one line for the hint or the error. `type="text"` rather
 * than `number` because a number input ships its own spinner, and two sets
 * of steppers on one field is worse than none.
 */
export function NumberField({
  draft,
  problem,
  onChange,
  onBlur,
}: NumberFieldProps): ReactElement {
  const t = useT()
  const id = useId()
  const sagaId = useId()
  const messageId = useId()
  const series = useBookmarkSeries()
  const error = problem === null ? null : ERROR_KEY[problem]
  const label =
    draft.mode === 'chapter' && series.books !== undefined ?
      'dialog.bookChapterLabel'
    : FIELD_KEY[draft.mode]

  return (
    <div {...stylex.props(counter.counter)}>
      <label
        htmlFor={id}
        {...stylex.props(styles.label, counter.counterLabel)}
      >
        {t(label)}
      </label>
      <StepperRow
        describedBy={`${sagaId} ${messageId}`}
        draft={draft}
        fieldId={id}
        invalid={error !== null}
        onBlur={onBlur}
        onChange={onChange}
      />
      <SagaLine
        draft={draft}
        id={sagaId}
      />
      <FieldMessage
        draft={draft}
        error={error}
        id={messageId}
      />
    </div>
  )
}

/** The draft the hint is about, the error if any, and the line's id. */
interface FieldMessageProps {
  draft: Draft
  error: null | TranslationKey
  id: string
}

/**
 * One slot for both the hint and the error, reserving a line of text so the
 * layout does not jump the first time a message appears. `role=alert` is
 * withheld until there is something to announce.
 */
function FieldMessage({ draft, error, id }: FieldMessageProps): ReactElement {
  const t = useT()
  const series = useBookmarkSeries()
  const { ceiling } = stepperOf(draft, series)
  // With no season or book chosen yet, the hint is to choose one.
  const group = draft.mode === 'season' ? 'season' : 'book'
  const unchosen = ceiling === null ? ERROR_KEY[group] : null

  return (
    <p
      id={id}
      role={error === null ? undefined : 'alert'}
      {...stylex.props(styles.message, error !== null && styles.messageError)}
    >
      {t(error ?? unchosen ?? 'dialog.hint', { max: ceiling ?? 0 })}
    </p>
  )
}
