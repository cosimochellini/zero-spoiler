import * as stylex from '@stylexjs/stylex'

import {
  color,
  dur,
  ease,
  font,
  LARGE_TEXT,
  leading,
  rule,
  space,
  text,
} from '~/styles/tokens.stylex'

/**
 * The catalogue's declarations, beside the component rather than inside it
 * for length, as `PortEntry.styles` is.
 */
export const styles = stylex.create({
  groups: { gap: space.xs, display: 'grid' },
  group: { display: 'block' },
  // The canon arc, as a summary: pinned to the top of the screen while its
  // rows scroll under it, so a reader deep in a saga still sees which one.
  arc: {
    gap: space.xs,
    alignItems: 'baseline',
    color: color.ink,
    cursor: 'pointer',
    display: 'flex',
    // The count goes under the name.
    flexWrap: { [LARGE_TEXT.phone]: 'wrap', default: 'nowrap' },
    listStyleType: 'none',
    outlineColor: { 'default': 'transparent', ':focus-visible': color.focus },
    outlineOffset: `calc(-1 * ${rule.fine})`,
    outlineStyle: 'solid',
    outlineWidth: rule.fine,
  },
  arcName: {
    overflow: 'hidden',
    flexBasis: { [LARGE_TEXT.phone]: 'calc(100% - 3rem)', default: 'auto' },
    flexGrow: 1,
    fontFamily: font.display,
    fontSize: `min(${text.lg}, 10vw)`,
    fontWeight: 800,
    letterSpacing: '-0.02em',
    lineHeight: leading.heading,
    textOverflow: 'ellipsis',
    whiteSpace: { [LARGE_TEXT.phone]: 'normal', default: 'nowrap' },
    minWidth: 0,
  },
  arcCount: {
    color: color.muted,
    flexShrink: 0,
    fontFamily: font.mono,
    fontSize: text.xs,
    whiteSpace: 'nowrap',
  },
  // Turns a quarter when its `<details>` opens.
  chevron: {
    color: color.accent,
    display: 'inline-block',
    transform: {
      'default': 'none',
      ':is([open] > summary > *)': 'rotate(90deg)',
    },
    transitionDuration: dur.short,
    transitionProperty: 'transform',
    transitionTimingFunction: ease.out,
  },
  groupBody: { gap: space.md, paddingBlock: space.md, display: 'grid' },
  // A filler arc: a gold rule down the side, because every row in it can
  // be skipped together.
  run: {
    gap: space.sm,
    borderInlineStartColor: color.accent,
    borderInlineStartStyle: 'solid',
    borderInlineStartWidth: rule.fine,
    display: 'grid',
    paddingInlineStart: {
      'default': space.sm,
      [LARGE_TEXT.phone]: space.xs,
      '@media (min-width: 40rem)': space.md,
    },
  },
  runName: {
    color: color.accent,
    fontFamily: font.mono,
    fontSize: `min(${text.xs}, 6.8vw)`,
    fontWeight: 700,
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
  },
  rows: {
    margin: 0,
    gap: space.md,
    display: 'grid',
    listStyleType: 'none',
    paddingInlineStart: 0,
  },
  // The place and kind in a narrow first column on a wide screen, above the
  // words on a phone.
  row: {
    columnGap: space.lg,
    display: 'grid',
    gridTemplateColumns: {
      'default': 'minmax(0, 1fr)',
      '@media (min-width: 40rem)': '9rem minmax(0, 1fr)',
    },
    rowGap: space.xs2,
  },
  meta: {
    margin: 0,
    gap: space.xs,
    alignContent: 'start',
    alignItems: 'baseline',
    display: 'flex',
    flexWrap: 'wrap',
  },
  place: {
    color: color.ink2,
    fontFamily: font.mono,
    fontSize: text.xs,
    fontVariantNumeric: 'tabular-nums',
    fontWeight: 700,
    whiteSpace: { [LARGE_TEXT.phone]: 'normal', default: 'nowrap' },
  },
  kind: {
    fontFamily: font.mono,
    fontSize: text.xs,
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
    whiteSpace: { [LARGE_TEXT.phone]: 'normal', default: 'nowrap' },
  },
  kindSkip: { color: color.accent },
  kindMixed: { color: color.ink2 },
  kindExtra: { color: color.muted },
  words: { gap: space.xs2, display: 'grid' },
  title: {
    margin: 0,
    color: color.ink,
    fontSize: `min(${text.base}, 9.2vw)`,
    fontWeight: 700,
    lineHeight: leading.heading,
    overflowWrap: 'anywhere',
    minWidth: 0,
  },
  year: { color: color.muted, fontWeight: 400 },
  summary: {
    margin: 0,
    color: color.ink2,
    lineHeight: leading.body,
    maxWidth: '66ch',
  },
})
