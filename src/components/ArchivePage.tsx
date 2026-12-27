import * as stylex from '@stylexjs/stylex'
import type { ReactElement, ReactNode } from 'react'

import { settleStyles } from '~/styles/settle'
import {
  color,
  font,
  LARGE_TEXT,
  leading,
  space,
  text,
} from '~/styles/tokens.stylex'

/**
 * The heading and the count are already translated strings rather than
 * dictionary keys, because each archive page names itself: the signal book
 * counts characters and the log counts ports, and the shell has no business
 * knowing which.
 */
export interface ArchivePageProps {
  /** A link back, above the heading: a region's page has one (#1921). */
  back?: ReactNode
  children: ReactNode
  /** Left out when the page has no number to give. */
  count?: string | undefined
  title: string
}

/**
 * The shell both archive listings sit in: the brand line, the count under it,
 * and the listing itself. The heading is there from the first frame and the
 * listing settles under it.
 *
 * The signal book and the ship's log are different page structures – a
 * catalogue and a narrative workflow – but they open the same way, and when
 * the two shells were written out separately they drifted apart by a
 * half-step of padding. One component is what keeps the two pages siblings.
 */
export function ArchivePage({
  back,
  title,
  count,
  children,
}: ArchivePageProps): ReactElement {
  return (
    <main
      id="content"
      // Focusable from code only: the skip link lands here, and a not-found
      // page takes the focus after a navigation (#1374).
      tabIndex={-1}
      {...stylex.props(styles.page)}
    >
      <header {...stylex.props(styles.head)}>
        {back === undefined ? null : <p>{back}</p>}
        <h1 {...stylex.props(styles.title)}>{title}</h1>
        {count === undefined ? null : (
          <p {...stylex.props(styles.count)}>{count}</p>
        )}
      </header>

      <div {...stylex.props(settleStyles.band, settleStyles.at(0))}>
        {children}
      </div>
    </main>
  )
}

const styles = stylex.create({
  page: {
    gap: space.xl,
    paddingInline: space.md,
    // The shell gives a short page the height left over; the heading, the
    // sentence and the link stay together at its top, not spread over it.
    alignContent: 'start',
    display: 'grid',
    // As a record's page: no band widens it past a phone (#2416).
    gridTemplateColumns: 'minmax(0, 1fr)',
    // The whole page is not a control: no ring around it when it is focused.
    outlineStyle: 'none',
    overflowWrap: { [LARGE_TEXT.phone]: 'anywhere', default: 'normal' },
    paddingBlockEnd: space.xl3,
    paddingBlockStart: space.lg,
  },
  // Wordmark-sized, not display-sized: a catalogue's heading is an inventory
  // header and a log's is the name of the book, and the count under either is
  // a fact about the page.
  head: { gap: space.xs, display: 'grid' },
  title: {
    color: color.ink,
    fontFamily: font.display,
    fontSize: `min(${text.xl}, 14vw)`,
    fontWeight: 800,
    letterSpacing: '-0.02em',
    lineHeight: leading.heading,
    overflowWrap: 'anywhere',
    minWidth: 0,
  },
  count: {
    color: color.muted,
    fontSize: text.base,
    lineHeight: leading.body,
    maxWidth: '58ch',
  },
})
