import * as stylex from '@stylexjs/stylex'

import { color, font, leading, space, text } from '~/styles/tokens.stylex'

/**
 * The fog's declarations: the two banks that drift in a run of covered
 * entries (`FogRun`), and the words a pressed veil says (`SpoilerVeil`).
 */
// The only motion the fog makes: a slow drift and a breath. Transform and
// opacity only, so it stays on the compositor.
const drift = stylex.keyframes({
  from: { transform: 'translate3d(-12%, -4%, 0) scale(1)' },
  to: { transform: 'translate3d(12%, 5%, 0) scale(1.08)' },
})

const breathe = stylex.keyframes({
  from: { opacity: 0.25 },
  to: { opacity: 0.6 },
})

const MOTION = '@media (prefers-reduced-motion: no-preference)'

// Slow enough to read as weather rather than as an animation.
const NEAR_DRIFT = '19s'
const FAR_DRIFT = '27s'

export const styles = stylex.create({
  layer: {
    inset: '-30%',
    animationDirection: 'alternate',
    animationIterationCount: 'infinite',
    animationName: { [MOTION]: `${drift}, ${breathe}`, default: 'none' },
    animationTimingFunction: 'ease-in-out',
    position: 'absolute',
  },
  // Two banks of fog in the theme's own greys, each a few soft clouds that
  // fade to nothing, so the frame's paper shows between them.
  near: {
    animationDuration: `${NEAR_DRIFT}, 7s`,
    backgroundImage: `radial-gradient(ellipse 34% 11% at 32% 38%, ${color.ink2}, transparent), radial-gradient(ellipse 30% 9% at 66% 58%, ${color.muted}, transparent), radial-gradient(ellipse 26% 8% at 40% 72%, ${color.ink2}, transparent)`,
    opacity: 0.4,
  },
  far: {
    animationDirection: 'alternate-reverse',
    animationDuration: `${FAR_DRIFT}, 11s`,
    backgroundImage: `radial-gradient(ellipse 40% 16% at 62% 34%, ${color.rule2}, transparent), radial-gradient(ellipse 36% 14% at 34% 62%, ${color.rule2}, transparent)`,
    opacity: 0.3,
  },

  question: {
    paddingInline: space.xs2,
    backgroundColor: color.paper,
    color: color.ink,
    fontFamily: font.display,
    fontSize: text.base,
    fontWeight: 800,
    letterSpacing: '-0.02em',
    lineHeight: leading.heading,
    overflowWrap: 'anywhere',
    minWidth: 0,
  },
  confirm: {
    paddingInline: space.xs2,
    backgroundColor: color.paper,
    color: color.accent,
    fontFamily: font.body,
    fontSize: text.base,
    fontWeight: 700,
    textDecorationLine: 'underline',
    textUnderlineOffset: '2px',
  },
  // On one line, in a table cell or beside a heading: the answer is whole
  // at every width, and the question gives way to it.
  questionLine: {
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
  confirmLine: { flexShrink: 0, whiteSpace: 'nowrap' },
})
