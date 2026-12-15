/**
 * What only a fruit's page draws with: its drawings' switch and its history.
 * The stage and the bands are every staged record's (`../-record.parts.styles`).
 *
 * Lifted out of the route module so a reader following the markup does not
 * have to scroll past the whole sheet to reach the next component. The
 * leading `-` keeps the file out of the generated route tree: everything else
 * in this directory is a route, and the file-based router would otherwise
 * mint `/$locale/fruits/$id/styles` from the name.
 */
import * as stylex from '@stylexjs/stylex'

import {
  color,
  dur,
  ease,
  font,
  leading,
  radius,
  rule,
  space,
  text,
} from '~/styles/tokens.stylex'

// The floor every grid column here takes. `1fr` on its own has `min-content`
// for a floor, and one `white-space: nowrap` child is then enough to push a
// column, and the page with it, wider than a phone.
const ONE_COLUMN = 'minmax(0, 1fr)'

/** The page's sheet. Exported as one object so the route reads as markup. */
export const styles = stylex.create({
  // A fruit's drawings, one over the other in one cell. The one going out
  // waits for the one coming in to cover it, then goes. With reduced motion
  // the global floor (`global.css`) holds every transition at 150ms, the
  // one going out included, so it waits those 150ms: the fade the reader
  // sees is the one coming in, 150ms long.
  looks: { display: 'grid' },
  look: {
    gridColumn: 1,
    gridRow: 1,
    opacity: 0,
    transitionDelay: {
      'default': '150ms',
      '@media (prefers-reduced-motion: no-preference)': dur.short,
    },
    transitionDuration: '0s',
    transitionProperty: 'opacity',
    transitionTimingFunction: ease.out,
    zIndex: 0,
    minWidth: 0,
  },
  lookShown: {
    opacity: 1,
    transitionDelay: '0s',
    transitionDuration: {
      'default': '150ms',
      '@media (prefers-reduced-motion: no-preference)': dur.short,
    },
    zIndex: 1,
  },
  lookSwitch: { display: 'flex', justifyContent: 'center', minWidth: 0 },

  // The history: one rule down the side, a dot per entry, oldest first.
  timeline: {
    margin: 0,
    padding: 0,
    gap: space.md,
    borderInlineStartColor: color.rule2,
    borderInlineStartStyle: 'solid',
    borderInlineStartWidth: rule.hair,
    display: 'grid',
    listStyleType: 'none',
    marginInlineStart: space.xs,
    minWidth: 0,
  },
  entry: {
    columnGap: space.lg,
    display: 'grid',
    gridTemplateColumns: {
      'default': ONE_COLUMN,
      '@media (min-width: 40rem)': `minmax(8rem, 10rem) ${ONE_COLUMN}`,
    },
    paddingInlineStart: space.lg,
    position: 'relative',
    minWidth: 0,
  },
  dot: {
    borderRadius: radius.pill,
    backgroundColor: color.accent,
    insetBlockStart: '0.45em',
    insetInlineStart: '-5px',
    position: 'absolute',
    height: '9px',
    width: '9px',
  },
  dotEater: { backgroundColor: color.ink2 },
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
  said: {
    margin: 0,
    color: color.ink,
    fontSize: text.lg,
    lineHeight: leading.body,
    overflowWrap: 'anywhere',
    minWidth: 0,
  },
  who: {
    color: { 'default': color.ink, ':hover': color.accent },
    fontWeight: 700,
    outlineColor: { 'default': 'transparent', ':focus-visible': color.focus },
    outlineOffset: space.xs3,
    outlineStyle: 'solid',
    outlineWidth: rule.fine,
    textDecorationColor: { 'default': color.rule2, ':hover': color.accent },
    textDecorationLine: 'underline',
    textDecorationThickness: rule.hair,
    textUnderlineOffset: '3px',
  },
})
