import * as stylex from '@stylexjs/stylex'
import type { ReactElement } from 'react'

import { styles as fog } from '~/components/fog.styles'
import { fogRun } from '~/components/fogWords'
import { useT } from '~/i18n/LocaleContext'
import { useBookmark, useReaderMode } from '~/lib/progress/BookmarkContext'
import type { BookmarkMode } from '~/lib/progress/episode'
import { type Gated, thresholdIn } from '~/lib/progress/spoiler'
import {
  color,
  font,
  LARGE_TEXT,
  leading,
  radius,
  rule,
  space,
  text,
} from '~/styles/tokens.stylex'

/** A run of covered entries: their thresholds, or the numbers themselves. */
export type FogRunProps =
  | {
      /** How many entries, when not every one has a threshold to name. */
      count: number
      mode?: BookmarkMode
      /** The thresholds, already in `mode`'s unit. */
      thresholds: number[]
    }
  | {
      covered: Gated[]
      /** The unit to say them in, when it is not the reader's (the dial's). */
      mode?: BookmarkMode
    }

/**
 * A run of covered entries as one block (#1827): how many there are and the
 * next few thresholds, in a band of drifting fog. It stands where the run's
 * tiles stood, for every reader, with or without a bookmark, so a page of fog
 * is one line of it rather than a hundred repeats of "Entry under fog".
 * Nothing of an entry is in it but its threshold, which its tile printed
 * already. Nothing at all for an empty run.
 */
export function FogRun(props: FogRunProps): null | ReactElement {
  const t = useT()
  const { series } = useBookmark()
  const reader = useReaderMode()
  const mode = props.mode ?? reader
  const run =
    'covered' in props ?
      {
        count: props.covered.length,
        thresholds: props.covered.map((gated) => thresholdIn(gated, mode)),
      }
    : props

  if (run.count === 0) {
    return null
  }

  return (
    <div {...stylex.props(styles.run)}>
      <span
        aria-hidden="true"
        {...stylex.props(styles.fog)}
      >
        <span {...stylex.props(fog.layer, fog.near)} />
        <span {...stylex.props(fog.layer, fog.far)} />
      </span>
      <p {...stylex.props(styles.line)}>
        <span {...stylex.props(styles.chip)}>
          {fogRun(t, {
            count: run.count,
            mode,
            series,
            thresholds: run.thresholds,
          })}
        </span>
      </p>
    </div>
  )
}

const styles = stylex.create({
  // As wide as the grid it stands in, with the dashed edge the route uses for
  // the stretch the reader has not reached.
  run: {
    borderColor: color.rule2,
    borderRadius: radius.card,
    borderStyle: 'dashed',
    borderWidth: rule.hair,
    overflow: 'hidden',
    paddingBlock: space.lg,
    paddingInline: { [LARGE_TEXT.phone]: space.xs, default: space.md },
    backgroundColor: color.paper2,
    isolation: 'isolate',
    position: 'relative',
  },
  // Off the screen the browser skips the fog, and with it the drift, so the
  // filler guide's fifty blocks animate the few in view. Its box is the
  // block's, set by the insets, so skipping its content moves nothing.
  fog: {
    inset: 0,
    contentVisibility: 'auto',
    pointerEvents: 'none',
    position: 'absolute',
    zIndex: -1,
  },
  line: {
    color: color.ink2,
    fontFamily: font.display,
    fontSize: `min(${text.lg}, 10vw)`,
    fontWeight: 800,
    letterSpacing: '-0.02em',
    lineHeight: leading.heading,
    textWrap: 'pretty',
  },
  // The words sit on the page's paper, as a covered tile's did, so the fog
  // drifting behind never lowers their contrast: Ink 2 on Paper at every
  // phase, every wrapped line its own chip.
  chip: {
    paddingInline: space.xs2,
    backgroundColor: color.paper,
    boxDecorationBreak: 'clone',
  },
})
