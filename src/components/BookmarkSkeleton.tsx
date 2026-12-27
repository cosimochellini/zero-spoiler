import * as stylex from '@stylexjs/stylex'
import type { ReactElement } from 'react'

import { Button } from '~/components/ui/Button'
import { useT } from '~/i18n/LocaleContext'
import type { SeriesSlug, Translate, TranslationKey } from '~/i18n/types'
import { useBookmark } from '~/lib/progress/BookmarkContext'
import {
  color,
  font,
  LARGE_TEXT,
  leading,
  radius,
  space,
  text,
} from '~/styles/tokens.stylex'

/**
 * The form's place while its code is on the way: the same blocks where the
 * unit control, the number between its steppers, the saga line and Save
 * will be, so nothing moves when the form arrives. The blocks are hidden from
 * assistive technology, which is told the form is loading instead.
 */
export function BookmarkSkeleton(): ReactElement {
  const t = useT()
  const hasBookmark = useBookmark().bookmark !== null

  return (
    <div {...stylex.props(styles.skeleton)}>
      <p
        role="status"
        {...stylex.props(styles.hidden)}
      >
        {t('dialog.loading')}
      </p>
      <div
        aria-hidden="true"
        {...stylex.props(styles.blocks)}
      >
        <div {...stylex.props(styles.group)}>
          <span {...stylex.props(styles.block, styles.legend)} />
          <span {...stylex.props(styles.block, styles.track)} />
        </div>
        <div {...stylex.props(styles.counter)}>
          <span {...stylex.props(styles.block, styles.label)} />
          <div {...stylex.props(styles.stepper)}>
            <span {...stylex.props(styles.block, styles.step)} />
            <span {...stylex.props(styles.block, styles.number)} />
            <span {...stylex.props(styles.block, styles.step)} />
          </div>
          <span {...stylex.props(styles.block, styles.saga)} />
          <span {...stylex.props(styles.block, styles.hint)} />
        </div>
        <div {...stylex.props(styles.actions)}>
          <span {...stylex.props(styles.block, styles.save)} />
          {hasBookmark && (
            <span {...stylex.props(styles.block, styles.forget)} />
          )}
        </div>
      </div>
    </div>
  )
}

/** The words of the failure and its retry, and what retry calls. */
export interface LoadFailedProps<S extends SeriesSlug> {
  message?: TranslationKey<S>
  onRetry: () => void
  retry?: TranslationKey<S>
  /** The page's translate, typed by the keys the words are. */
  t: Translate<S>
}

/**
 * Something could not be fetched (the form, by default): it says so, and
 * offers to ask again.
 */
export function LoadFailed<S extends SeriesSlug = never>({
  message = 'dialog.loadFailed',
  onRetry,
  retry = 'dialog.retry',
  t,
}: LoadFailedProps<S>): ReactElement {
  return (
    <div {...stylex.props(styles.failed)}>
      <p
        role="alert"
        {...stylex.props(styles.message)}
      >
        {t(message)}
      </p>
      <Button onClick={onRetry}>{t(retry)}</Button>
    </div>
  )
}

// A slow breath of opacity, compositor-only. Reduced motion holds it still.
const breathe = stylex.keyframes({
  from: { opacity: 1 },
  to: { opacity: 0.45 },
})

// Never wider than the dialog, whatever the text's size.
const ONE_COLUMN = 'minmax(0, 1fr)'

// As the counter's (BookmarkCounter.styles.ts).
const NARROW = '@container (max-width: 239.99px)'

const styles = stylex.create({
  skeleton: { display: 'grid', gridTemplateColumns: ONE_COLUMN },
  // Out of sight and still read: the one line a screen reader gets.
  hidden: {
    overflow: 'hidden',
    clipPath: 'inset(50%)',
    position: 'absolute',
    whiteSpace: 'nowrap',
    height: '1px',
    width: '1px',
  },
  blocks: { gap: space.lg, display: 'grid', gridTemplateColumns: ONE_COLUMN },
  block: {
    borderRadius: radius.input,
    animationDirection: 'alternate',
    animationDuration: '900ms',
    animationIterationCount: 'infinite',
    animationName: {
      'default': 'none',
      '@media (prefers-reduced-motion: no-preference)': breathe,
    },
    animationTimingFunction: 'ease-in-out',
    backgroundColor: color.rule,
    display: 'block',
    maxWidth: '100%',
  },
  // Each block is sized to the control it stands for: the line of a label,
  // the 44px segments plus their track, the 56px steppers, the numeral at
  // its display size, the saga line, the 52px Save.
  group: { gap: space.xs, display: 'grid' },
  legend: { height: '1.25rem', width: '6rem' },
  track: {
    borderRadius: radius.card,
    height: { [LARGE_TEXT.phone]: '142px', default: '50px' },
  },
  counter: {
    gap: space.xs,
    containerType: 'inline-size',
    display: 'grid',
    gridTemplateColumns: ONE_COLUMN,
    justifyItems: 'center',
  },
  label: { height: '1.25rem', maxWidth: '80%', width: '14rem' },
  stepper: {
    gap: { [LARGE_TEXT.phone]: space.xs2, default: space.md },
    alignItems: 'center',
    display: 'flex',
    flexWrap: { [NARROW]: 'wrap', default: 'nowrap' },
    justifyContent: 'center',
    width: { [NARROW]: '100%', default: 'auto' },
  },
  step: { borderRadius: radius.pill, height: '56px', width: '56px' },
  number: {
    marginInline: { [NARROW]: `calc((100% - 2.6em) / 2)`, default: 0 },
    fontSize: {
      [LARGE_TEXT.phone]: `min(${text.display}, (100cqi - 112px - 2 * ${space.xs2}) / 2.8)`,
      [NARROW]: `min(${text.display}, 100cqi / 2.8)`,
      default: text.display,
    },
    order: { [NARROW]: -1, default: 0 },
    height: '1.1em',
    width: '2.6em',
  },
  saga: { marginBlock: space.xs2, height: text.xs, width: '10rem' },
  hint: { marginBlock: space.xs2, height: text.base, width: '6rem' },
  actions: {
    gap: space.xs,
    display: 'grid',
    gridTemplateColumns: ONE_COLUMN,
    justifyItems: 'center',
  },
  // The forget line is there only when there is a bookmark to forget.
  forget: { marginBlock: space.sm, height: text.base, width: '10rem' },
  save: { borderRadius: radius.input, height: '52px', width: '100%' },

  failed: {
    gap: space.md,
    paddingBlock: space.xl,
    display: 'grid',
    justifyItems: 'center',
  },
  message: {
    color: color.ink2,
    fontFamily: font.body,
    fontSize: text.base,
    lineHeight: leading.body,
    textAlign: 'center',
  },
})
