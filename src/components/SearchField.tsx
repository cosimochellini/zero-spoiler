import * as stylex from '@stylexjs/stylex'
import { type ReactElement, type ReactNode, useRef } from 'react'

import { searchStyles as styles } from '~/components/SearchField.styles'
import { Button } from '~/components/ui/Button'
import { useSettled } from '~/components/useSettled'

// Long enough that a reader typing "Nami" hears one count and not four, short
// enough that the count still arrives while the query is under their hands.
const ANNOUNCE_DELAY_MS = 250

/**
 * The one control an archive listing has: a field, the × that empties it, and
 * the line saying what the query found.
 *
 * Its words are props rather than dictionary keys, which is the whole reason
 * it can be a component at all: the signal book asks for a character and the
 * specimen sheet for a fruit, and a field that knew which page it was on
 * would be two fields.
 *
 * The status line is the caller's node and not this component's, because the
 * count is over a list this component has never seen and may still be on its
 * way. Each page puts its own boundary around it, so a list that suspends
 * never takes the field down with it — an input that unmounts mid-word loses
 * the word and the focus with it.
 */
export interface SearchFieldProps {
  clearLabel: string
  fieldId: string
  label: string
  onQuery: (query: string) => void
  placeholder: string
  query: string
  /** The `aria-live` line under the field; the caller owns its boundary. */
  status: ReactNode
}

/** The field, its clear button, and whatever line the page puts under them. */
export function SearchField({
  clearLabel,
  fieldId,
  label,
  onQuery,
  placeholder,
  query,
  status,
}: SearchFieldProps): ReactElement {
  const inputRef = useRef<HTMLInputElement>(null)
  return (
    <search {...stylex.props(styles.search)}>
      <label
        htmlFor={fieldId}
        {...stylex.props(styles.label)}
      >
        {label}
      </label>
      <div {...stylex.props(styles.fieldRow)}>
        <input
          autoComplete="off"
          id={fieldId}
          onChange={(event) => {
            onQuery(event.target.value)
          }}
          placeholder={placeholder}
          ref={inputRef}
          spellCheck={false}
          type="search"
          value={query}
          {...stylex.props(styles.field)}
        />
        <ClearSlot
          blank={query.trim() === ''}
          label={clearLabel}
          onClear={() => {
            onQuery('')
            inputRef.current?.focus()
          }}
        />
      </div>
      {status}
    </search>
  )
}

export interface SearchNoMatchProps {
  clearLabel: string
  /** The search field's id: where focus goes once the query is cleared. */
  fieldId: string
  /** What is under fog and why the search does not find it, if anything. */
  note?: string | undefined
  onClear: () => void
}

/**
 * What stands in for a listing's groups while a query has no match: the
 * way back, and what the listing still holds under fog. The line saying so
 * is the field's own status. The groups are folded away rather than left as
 * a page of empty headings to scroll.
 */
export function SearchNoMatch({
  clearLabel,
  fieldId,
  note,
  onClear,
}: SearchNoMatchProps): ReactElement {
  return (
    <div {...stylex.props(styles.noMatch)}>
      <Button
        onClick={() => {
          onClear()
          // This button leaves with the query. Focus goes to the field, not
          // to the top of the page.
          document
            .querySelector<HTMLElement>(`#${CSS.escape(fieldId)}`)
            ?.focus()
        }}
      >
        {clearLabel}
      </Button>
      {note === undefined ? null : (
        <p {...stylex.props(styles.noMatchNote)}>{note}</p>
      )}
    </div>
  )
}

export interface SearchStatusProps {
  noMatch: boolean
  words: string
}

/**
 * The `aria-live` line under the field: how many open records the query
 * finds, or that it finds none. It settles before it is announced. With no
 * match it is the one thing left to read, so it is set as a heading; that
 * settles with the words, so the line never grows before it says why.
 */
export function SearchStatus({
  noMatch,
  words,
}: SearchStatusProps): ReactElement {
  const large = useSettled(noMatch, ANNOUNCE_DELAY_MS)

  return (
    <p
      aria-live="polite"
      {...stylex.props(styles.status, large && styles.statusNoMatch)}
    >
      {useSettled(words, ANNOUNCE_DELAY_MS)}
    </p>
  )
}

export interface SearchResultsProps {
  children: ReactNode
  folded: boolean
}

/**
 * A listing's groups, folded away while a query has no match. Hidden, not
 * unmounted: a lifted tile and a drawing already loaded are still there when
 * the query is cleared. It has no box of its own, so the groups keep their
 * place in the page's grid.
 */
export function SearchResults({
  children,
  folded,
}: SearchResultsProps): ReactElement {
  return (
    <div
      // The attribute says it to assistive technology; the class is what
      // hides it, because `display: contents` wins over `[hidden]`.
      hidden={folded}
      {...stylex.props(styles.results, folded && styles.folded)}
    >
      {children}
    </div>
  )
}

interface ClearSlotProps {
  blank: boolean
  label: string
  onClear: () => void
}

/**
 * The × that empties the field, and the space it keeps whether or not there is
 * anything to clear.
 *
 * The slot is always in the layout, so the field beside it does not change
 * width when a query appears. The button stays mounted and is hidden with
 * `visibility`, which keeps the row's geometry identical in both states and
 * takes it out of the tab order. The `hidden` attribute alone would not: the
 * button's own `display` wins over the user agent's `[hidden]` rule.
 */
function ClearSlot({ blank, label, onClear }: ClearSlotProps): ReactElement {
  return (
    <span {...stylex.props(styles.clearSlot)}>
      <Button
        aria-label={label}
        hidden={blank}
        onClick={onClear}
        sx={blank ? styles.clearHidden : undefined}
        variant="quiet"
      >
        ×
      </Button>
    </span>
  )
}
