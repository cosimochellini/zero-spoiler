/**
 * What every record's own page is set in: the page's own grid, and the one
 * way back out of it.
 *
 * A character's page and a fruit's page are different macrostructures and
 * share nothing else, but they open and close the same way, and written out
 * twice the two sheets drifted apart by a half-step of padding within a day.
 * The leading `-` keeps the file out of the generated route tree.
 */
import * as stylex from '@stylexjs/stylex'

import {
  color,
  dur,
  ease,
  LARGE_TEXT,
  rule,
  space,
  TAP,
  text,
} from '~/styles/tokens.stylex'

/** The page grid and the back link, shared by every record page. */
export const recordStyles = stylex.create({
  page: {
    gap: space.xl2,
    paddingInline: space.md,
    display: 'grid',
    // Large text on a phone: a line wider than the screen wraps, and a word
    // that is breaks. The implicit column's floor is its widest child's
    // min-content, which took every band and the map past the edge (#2416).
    gridTemplateColumns: 'minmax(0, 1fr)',
    overflowWrap: { [LARGE_TEXT.phone]: 'anywhere', default: 'normal' },
    paddingBlockEnd: space.xl3,
    paddingBlockStart: space.lg,
  },

  back: { marginBlockEnd: `calc(-1 * ${space.xl})` },
  // The rule under the word, and the two colours it takes. What the link is
  // for is said where it is rendered. 44px tall like every control, its
  // words centred in it at their own size.
  backLink: {
    alignItems: 'center',
    color: {
      'default': color.ink2,
      ':hover': color.accent,
      ':active': color.ink,
    },
    display: 'inline-flex',
    fontSize: text.base,
    fontWeight: 600,
    outlineColor: { 'default': 'transparent', ':focus-visible': color.focus },
    outlineOffset: space.xs3,
    outlineStyle: 'solid',
    outlineWidth: rule.fine,
    textDecorationColor: { 'default': color.rule2, ':hover': color.accent },
    textDecorationLine: 'underline',
    textDecorationThickness: rule.hair,
    textUnderlineOffset: '4px',
    transitionDuration: dur.micro,
    transitionProperty: 'color, text-decoration-color',
    transitionTimingFunction: ease.out,
    minHeight: TAP.target,
  },
})
