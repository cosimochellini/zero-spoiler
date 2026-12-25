import * as stylex from '@stylexjs/stylex'
import { Link } from '@tanstack/react-router'
import { Fragment, type ReactElement, useState } from 'react'

import { Button } from '~/components/ui/Button'
import { useT } from '~/i18n/LocaleContext'
import { readForPage, usePageAt } from '~/lib/pageAnswer'
import type { Plain } from '~/lib/plain'
import { useSeriesParams, useThreshold } from '~/lib/progress/BookmarkContext'
import type {
  ChronicleEntry,
  ProseSegment,
  StorySubject,
} from '~/lib/view/records'
import {
  color,
  dur,
  ease,
  font,
  leading,
  rule,
  space,
  text,
} from '~/styles/tokens.stylex'

/**
 * A ledger story: a chronicle entry, and, on a page that gathers several
 * chronicles (an arc's, #1999), the characters whose chronicles tell it.
 */
export interface LedgerEntry extends ChronicleEntry {
  subjects?: StorySubject[]
}

/** The stories sent with the page, and how many more the button asks for. */
export interface Chronicle {
  entries: LedgerEntry[]
  rest: number
}

/** Asks the server for the rest of the stories. */
export type LoadRest = () => Promise<Plain<LedgerEntry[]>>

/** The chronicle as it stands at the reader's bookmark. */
export interface CharacterChronicleProps {
  chronicle: Chronicle
  /**
   * Asks the server for the reached stories the page left out. A prop, not an
   * import: a component may not call a server function. The answer comes back
   * unread, so it is held to the page's bookmark here, whoever asks.
   */
  loadRest?: LoadRest | undefined
}

/**
 * The stories the reader has reached, in the order the page sends them (a
 * character's latest first, an arc's in story order), as one ledger down
 * the page: the mark in mono, the title as a heading, the paragraph under
 * it. "Show more" appends the rest the page left out.
 *
 * Every story here is one the server has already decided the reader may
 * read; the component draws what it is given and never a count of what it
 * is not. With nothing reached it draws nothing at all — a heading over an
 * empty list would say that stories are coming, which is the spoiler.
 */
export function CharacterChronicle({
  chronicle,
  loadRest,
}: CharacterChronicleProps): null | ReactElement {
  const { rest, state, more } = useRest(chronicle, loadRest)

  if (chronicle.entries.length === 0) {
    return null
  }

  return (
    <>
      <ol {...stylex.props(styles.ledger)}>
        {[...chronicle.entries, ...rest].map((entry) => {
          return (
            <StoryRow
              // Two stories can share an episode (Kakin files every manga story
              // at episode 148), never an episode, a chapter, a title and a
              // first subject.
              key={`${String(entry.revealedAtEpisode)}-${String(entry.revealedAtChapter)}-${entry.title}-${entry.subjects?.[0]?.id ?? ''}`}
              entry={entry}
            />
          )
        })}
      </ol>
      {more !== undefined && (
        <ShowMore
          onClick={more}
          state={state}
        />
      )}
    </>
  )
}

/** The rest of the stories, the button's state, and what a press asks for. */
interface UseRestResult {
  more: (() => void) | undefined
  rest: LedgerEntry[]
  state: Pressed['state']
}

/** What came of a press, and the chronicle it was made on. */
interface Pressed {
  entries: LedgerEntry[]
  of: Chronicle
  state: 'failed' | 'idle' | 'loading'
}

const UNPRESSED: Omit<Pressed, 'of'> = { entries: [], state: 'idle' }

/**
 * The rest of the stories the reader asked for, and the button's state. Both belong
 * to the chronicle they were asked for: a moved bookmark brings a new one, and
 * these are dropped with it. An answer read at another bookmark than the page's
 * is a failed call. `more` is `undefined` when there is nothing to ask.
 */
function useRest(chronicle: Chronicle, loadRest?: LoadRest): UseRestResult {
  const at = usePageAt()
  const [pressed, setPressed] = useState<null | Pressed>(null)
  const { entries: rest, state } =
    pressed?.of === chronicle ? pressed : UNPRESSED
  const waiting = chronicle.rest > 0 && rest.length === 0

  const ask = async (load: LoadRest): Promise<void> => {
    const press: Pressed = { entries: [], of: chronicle, state: 'loading' }
    // A late answer never takes the place of a newer press.
    const land = (next: Pressed): void => {
      setPressed((was) => (was === press ? next : was))
    }
    setPressed(press)
    try {
      const entries = await readForPage(await load(), at)
      land({ ...press, entries, state: 'idle' })
    } catch {
      land({ ...press, state: 'failed' })
    }
  }

  return {
    rest,
    state,
    more:
      waiting && loadRest !== undefined ? () => void ask(loadRest) : undefined,
  }
}

/** The button's state, and what a press calls. */
interface ShowMoreProps extends Pick<UseRestResult, 'state'> {
  onClick: () => void
}

/** The button under the ledger, and what went wrong if it did. */
function ShowMore({ onClick, state }: ShowMoreProps): ReactElement {
  const t = useT()

  return (
    <div {...stylex.props(styles.more)}>
      <Button
        aria-busy={state === 'loading'}
        disabled={state === 'loading'}
        onClick={onClick}
      >
        {t('character.chronicleMore')}
      </Button>
      {state === 'failed' && (
        <p
          role="alert"
          {...stylex.props(styles.body)}
        >
          {t('character.chronicleMoreError')}
        </p>
      )}
    </div>
  )
}

/** The story a row draws. */
interface StoryRowProps {
  entry: LedgerEntry
}

/**
 * One story: the mark in the reader's unit, whose story it is where the page
 * gathers several chronicles, the title, the paragraph.
 */
function StoryRow({ entry }: StoryRowProps): ReactElement {
  const threshold = useThreshold()

  return (
    <li {...stylex.props(styles.story)}>
      <p {...stylex.props(styles.mark)}>{threshold('chart.opensAt', entry)}</p>
      <div {...stylex.props(styles.words)}>
        {entry.subjects === undefined ? null : (
          <Subjects subjects={entry.subjects} />
        )}
        <h3 {...stylex.props(styles.title)}>{entry.title}</h3>
        <p {...stylex.props(styles.body)}>
          <Prose segments={entry.body} />
        </p>
      </div>
    </li>
  )
}

/** The characters a story belongs to. */
export interface SubjectsProps {
  /** The home page's names, in the paragraph's ink and not the title's. */
  quiet?: boolean
  subjects: StorySubject[]
}

/**
 * Whose chronicles tell the story, each a link to the character's page,
 * joined by a middle dot: one event several chronicles file is one row. The
 * home page's bylines are the same line, `quiet`.
 */
export function Subjects({
  quiet = false,
  subjects,
}: SubjectsProps): ReactElement {
  const { series, locale } = useSeriesParams()

  return (
    <p {...stylex.props(styles.subjects)}>
      {subjects.map((subject, at) => (
        <Fragment key={subject.id}>
          {at > 0 && <span {...stylex.props(styles.dot)}>&nbsp;· </span>}
          <Link
            params={{ series, locale, id: subject.id }}
            to="/$series/$locale/characters/$id"
            {...stylex.props(styles.link, quiet && styles.quiet)}
          >
            {subject.name}
          </Link>
        </Fragment>
      ))}
    </p>
  )
}

/** The paragraph, cut into words and names. */
export interface ProseProps {
  segments: ProseSegment[]
}

/**
 * A paragraph cut into words and names. A name is a link to the character's
 * own page, which is always one the reader may open: the server only builds
 * a link from a story the reader has reached, and a story may only name a
 * character filed no later than its own episode. The home page sets its
 * stories in the same prose.
 */
export function Prose({ segments }: ProseProps): ReactElement {
  const { series, locale } = useSeriesParams()

  return (
    <>
      {keyed(segments).map(({ key, segment }) => {
        return segment.kind === 'text' ?
            <span key={key}>{segment.text}</span>
          : <Link
              key={key}
              params={{ series, locale, id: segment.id }}
              to="/$series/$locale/characters/$id"
              {...stylex.props(styles.link)}
            >
              {segment.name}
            </Link>
      })}
    </>
  )
}

/** A segment, and the key it is drawn under. */
interface KeyedSegment {
  key: string
  segment: ProseSegment
}

/**
 * Segments have no identity of their own, so each is keyed by where in the
 * paragraph it starts: stable for as long as the paragraph is, and the
 * paragraph is only ever replaced whole with the story it belongs to.
 */
function keyed(segments: ProseSegment[]): KeyedSegment[] {
  let offset = 0

  return segments.map((segment) => {
    const key = String(offset)
    offset +=
      segment.kind === 'text' ? segment.text.length : segment.name.length

    return { key, segment }
  })
}

const styles = stylex.create({
  // One rule down the page, the stories hung off it: a ledger read in order,
  // not a grid of cards.
  ledger: {
    margin: 0,
    padding: 0,
    listStyle: 'none',
    borderBlockStartColor: color.rule,
    borderBlockStartStyle: 'solid',
    borderBlockStartWidth: rule.hair,
    display: 'grid',
    minWidth: 0,
  },
  more: {
    gap: space.sm,
    display: 'grid',
    justifyItems: 'start',
    paddingBlockStart: space.lg,
  },
  story: {
    paddingBlock: space.lg,
    alignItems: 'baseline',
    borderBlockEndColor: color.rule,
    borderBlockEndStyle: 'solid',
    borderBlockEndWidth: rule.hair,
    columnGap: space.xl,
    display: 'grid',
    gridTemplateColumns: {
      'default': 'minmax(0, 1fr)',
      '@media (min-width: 40rem)': 'minmax(8rem, 10rem) minmax(0, 1fr)',
    },
    rowGap: space.xs,
    minWidth: 0,
  },
  // The episode in the same voice as the route position: mono, accent,
  // tabular, so a column of them lines up down the ledger.
  mark: {
    margin: 0,
    color: color.accent,
    fontFamily: font.mono,
    fontSize: text.base,
    fontVariantNumeric: 'tabular-nums',
    fontWeight: 700,
    letterSpacing: '0.1em',
    lineHeight: leading.body,
    textTransform: 'uppercase',
  },
  words: { gap: space.xs, display: 'grid', minWidth: 0 },
  // Whose story it is, over the title in the mark's tracking, so a ledger
  // that gathers many chronicles reads by person as well as by date.
  subjects: {
    margin: 0,
    color: color.ink2,
    fontSize: text.base,
    lineHeight: leading.body,
    overflowWrap: 'anywhere',
  },
  // The dot between two names, set apart so a run of six still reads as six.
  // A line may end after it, never before it or inside a name's word.
  dot: { paddingInline: space.xs3, color: color.ink2, whiteSpace: 'pre-wrap' },
  title: {
    margin: 0,
    color: color.ink,
    fontFamily: font.display,
    fontSize: text.xl,
    fontWeight: 800,
    letterSpacing: '-0.02em',
    lineHeight: leading.heading,
    overflowWrap: 'anywhere',
    minWidth: 0,
  },
  // About 75 characters a line, the measure of the dossier's entry (#1379).
  body: {
    margin: 0,
    color: color.ink2,
    fontSize: text.base,
    lineHeight: leading.body,
    maxWidth: '52ch',
  },
  // The same link voice as the facts ledger: colour on hover, the rule under
  // it reserved at rest so nothing shifts when the pointer arrives.
  link: {
    color: {
      'default': color.ink,
      ':hover': color.accent,
      ':active': color.ink2,
    },
    fontWeight: 600,
    outlineColor: { 'default': 'transparent', ':focus-visible': color.focus },
    outlineOffset: space.xs3,
    outlineStyle: 'solid',
    outlineWidth: rule.fine,
    textDecorationColor: { 'default': color.rule2, ':hover': color.accent },
    textDecorationLine: 'underline',
    textDecorationThickness: rule.hair,
    textUnderlineOffset: '3px',
    transitionDuration: dur.micro,
    transitionProperty: 'color, text-decoration-color',
    transitionTimingFunction: ease.out,
  },
  quiet: { color: { 'default': color.ink2, ':hover': color.accent } },
})
