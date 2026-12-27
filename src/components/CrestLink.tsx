import * as stylex from '@stylexjs/stylex'
import { Link } from '@tanstack/react-router'
import type { ReactElement } from 'react'

import { Marked } from '~/components/CharacterCard'
import { CharacterCrest } from '~/components/CharacterCrest'
import { useLocale } from '~/i18n/LocaleContext'
import { useSeriesParams } from '~/lib/progress/BookmarkContext'
import { useDrawing } from '~/lib/view/drawings'
import type { EaterView } from '~/lib/view/records'
import {
  color,
  dur,
  ease,
  font,
  LARGE_TEXT,
  leading,
  radius,
  rule,
  space,
  TAP,
  text,
} from '~/styles/tokens.stylex'

export interface CrestLinkProps {
  highlight: [number, number] | null
  more: number
  /** The character: a fruit's eater, an ability's user. */
  person: EaterView
  /** The count of the others, said in full: "and 2 more characters…". */
  said: string
}

/**
 * Who ate the fruit, or who uses the ability: one user's crest and name, a
 * link to their page, and "+N" for the others the reader has reached. A
 * screen reader hears the count as `said`, a sentence. Covered eaters are never sent, so they add nothing:
 * no crest, no number and no height.
 *
 * A crest the list left behind is drawn, seal and all, once its strokes
 * arrive. Until then the box keeps its size and holds nothing: the seal is
 * 1.5 KB of markup, and sixty of them would undo what deferring the strokes
 * saves.
 */
export function CrestLink({
  person,
  highlight,
  more,
  said,
}: CrestLinkProps): ReactElement {
  const { locale } = useLocale()
  const { series } = useSeriesParams()
  const { ref, strokes } = useDrawing(person.id, person.visual)
  const drawn = person.visual.deferred !== true || strokes.length > 0

  return (
    <div {...stylex.props(styles.eaters)}>
      <Link
        params={{ series, locale, id: person.id }}
        to="/$series/$locale/characters/$id"
        {...stylex.props(styles.eater)}
      >
        <span
          ref={ref}
          {...stylex.props(styles.crest)}
        >
          {drawn ?
            <CharacterCrest visual={{ ...person.visual, strokes }} />
          : null}
        </span>
        <span {...stylex.props(styles.eaterName)}>
          <Marked
            span={highlight}
            text={person.name}
          />
        </span>
      </Link>
      {more < 1 ? null : (
        <MoreEaters
          more={more}
          said={said}
        />
      )}
    </div>
  )
}

interface MoreEatersProps {
  more: number
  said: string
}

/** How many more characters there are: a number, said in full aloud. */
function MoreEaters({ more, said }: MoreEatersProps): ReactElement {
  return (
    <span {...stylex.props(styles.more)}>
      <span aria-hidden="true">{`+${String(more)}`}</span>
      <span {...stylex.props(styles.hidden)}>{said}</span>
    </span>
  )
}

const styles = stylex.create({
  eaters: {
    alignItems: 'center',
    columnGap: { [LARGE_TEXT.phone]: space.xs2, default: space.xs },
    display: 'flex',
    minWidth: 0,
  },
  // A phone's tap target is 44px tall at least, and the crest sits inside it.
  eater: {
    borderRadius: radius.card,
    alignItems: 'center',
    color: { 'default': color.ink2, ':hover': color.accent },
    columnGap: { [LARGE_TEXT.phone]: space.xs2, default: space.xs },
    display: 'flex',
    outlineColor: { 'default': 'transparent', ':focus-visible': color.focus },
    outlineOffset: space.xs3,
    outlineStyle: 'solid',
    outlineWidth: rule.fine,
    textDecorationLine: 'none',
    transitionDuration: dur.micro,
    transitionProperty: 'color',
    transitionTimingFunction: ease.out,
    minHeight: TAP.target,
    minWidth: 0,
  },
  crest: { flexShrink: 0, height: '1.75rem', width: '1.75rem' },
  eaterName: {
    fontSize: text.xs,
    fontWeight: 600,
    lineHeight: leading.heading,
    overflowWrap: 'anywhere',
    minWidth: 0,
  },
  more: {
    color: color.muted,
    flexShrink: 0,
    fontFamily: font.mono,
    fontSize: text.xs,
    fontVariantNumeric: 'tabular-nums',
    fontWeight: 600,
  },
  // Out of sight and still read: the count as a sentence.
  hidden: {
    overflow: 'hidden',
    clipPath: 'inset(50%)',
    position: 'absolute',
    whiteSpace: 'nowrap',
    height: '1px',
    width: '1px',
  },
})
