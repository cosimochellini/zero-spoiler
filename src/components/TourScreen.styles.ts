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

const TALL = '@media (min-width: 40rem)'

/** The tour's screen and its views (`TourScreen`, `TourViews`). */
export const styles = stylex.create({
  screen: {
    display: 'grid',
    gridTemplateRows: 'auto minmax(0, 1fr)',
    height: '100%',
  },
  bar: {
    paddingBlock: { [TALL]: space.sm, default: space.xs },
    paddingInline: space.md,
    alignItems: 'center',
    columnGap: space.md,
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 1fr) auto',
    rowGap: space.xs2,
    borderBottomColor: color.rule,
    borderBottomStyle: 'solid',
    borderBottomWidth: rule.hair,
  },
  series: { color: color.muted },
  point: {
    color: color.accent,
    fontFamily: font.mono,
    fontSize: { [TALL]: text.xl, default: text.lg },
    fontVariantNumeric: 'tabular-nums',
    fontWeight: 700,
    letterSpacing: '0.04em',
  },
  slider: {
    accentColor: color.accent,
    cursor: 'pointer',
    gridColumnEnd: -1,
    gridColumnStart: 1,
    minHeight: '2.75rem',
    width: '100%',
  },
  body: {
    padding: { [TALL]: space.lg, default: space.sm },
    overflow: 'auto',
    // Beside the words the view stands mid-screen; on a phone, at its top. A
    // view taller than the screen starts at its top, where a scroll reaches it.
    alignContent: { [TALL]: 'safe center', default: 'start' },
    display: 'grid',
    rowGap: space.md,
  },
  mono: {
    fontFamily: font.mono,
    fontSize: text.xs,
    fontVariantNumeric: 'tabular-nums',
    fontWeight: 700,
    letterSpacing: '0.12em',
    lineHeight: leading.body,
    textTransform: 'uppercase',
  },
  accent: { color: color.accent },

  grid: {
    gap: { [TALL]: space.sm, default: space.xs },
    listStyle: 'none',
    display: 'grid',
    // Three across on a phone, so each drawing is large enough to read.
    gridTemplateColumns: {
      [TALL]: 'repeat(4, minmax(0, 1fr))',
      default: 'repeat(3, minmax(0, 1fr))',
    },
    paddingInlineStart: 0,
  },
  card: {
    padding: { [TALL]: space.xs, default: space.xs2 },
    borderColor: color.rule,
    borderRadius: radius.card,
    borderStyle: 'solid',
    borderWidth: rule.hair,
    color: color.ink,
    display: 'grid',
    justifyItems: 'center',
    rowGap: space.xs2,
    textAlign: 'center',
    transitionDuration: dur.short,
    transitionProperty: 'border-color, color',
    transitionTimingFunction: ease.out,
  },
  // On the fog step the open cards step back, and the block of fog carries it.
  quiet: { borderColor: 'transparent', color: color.muted },
  crest: {
    aspectRatio: '1',
    display: 'block',
    position: 'relative',
    width: { [TALL]: '78%', default: '70%' },
  },
  cardName: {
    color: 'inherit',
    fontFamily: font.display,
    fontSize: { [TALL]: text.base, default: text.xs },
    fontWeight: 800,
    lineHeight: leading.heading,
    overflowWrap: 'anywhere',
  },
  threshold: { color: color.muted },
  reveal: {
    borderColor: color.accent,
    borderRadius: radius.input,
    borderStyle: 'solid',
    borderWidth: rule.fine,
    // Over the bare seal, which has nothing to show: the card keeps its size.
    insetInline: '-12%',
    backgroundColor: color.accent,
    color: color.accentInk,
    cursor: 'pointer',
    fontFamily: font.body,
    fontSize: text.xs,
    fontWeight: 700,
    outlineColor: { 'default': 'transparent', ':focus-visible': color.focus },
    outlineOffset: space.xs3,
    outlineStyle: 'solid',
    outlineWidth: rule.fine,
    position: 'absolute',
    transform: 'translateY(-50%)',
    minHeight: '2.75rem',
    top: '50%',
  },
  note: { color: color.ink2, fontSize: text.base, lineHeight: leading.body },

  // One record large: the seal over its name and facts, centred.
  focus: {
    display: 'grid',
    justifyItems: 'center',
    rowGap: { [TALL]: space.lg, default: space.sm },
    textAlign: 'center',
  },
  focusCrest: {
    aspectRatio: '1',
    display: 'block',
    width: { [TALL]: 'min(16rem, 60%)', default: '8rem' },
  },
  facts: { display: 'grid', justifyItems: 'center', rowGap: space.xs },
  focusName: {
    color: color.ink,
    fontFamily: font.display,
    fontSize: { [TALL]: text.display, default: text.xl },
    fontWeight: 800,
    letterSpacing: '-0.02em',
    lineHeight: leading.heading,
  },
  loud: {
    color: color.accent,
    fontFamily: font.display,
    fontSize: text.lg,
    fontWeight: 800,
    lineHeight: leading.heading,
  },
  fact: {
    color: color.ink2,
    fontSize: { [TALL]: text.base, default: text.xs },
    lineHeight: leading.heading,
  },

  // Two columns that fill in turn, so a long house leaves no hole beside it
  // and twelve cards need little or no scroll.
  groups: {
    columnCount: 2,
    columnGap: { [TALL]: space.md, default: space.sm },
  },
  group: {
    breakInside: 'avoid',
    display: 'grid',
    rowGap: space.xs,
    marginBottom: space.md,
  },
  groupName: { color: color.accent },
  members: {
    listStyle: 'none',
    display: 'grid',
    paddingInlineStart: 0,
    rowGap: space.xs,
  },
  member: {
    alignItems: 'center',
    columnGap: { [TALL]: space.sm, default: space.xs },
    display: 'grid',
    gridTemplateColumns: {
      [TALL]: '3rem minmax(0, 1fr)',
      default: '2.25rem minmax(0, 1fr)',
    },
  },
  // As wide as the column its row gives it.
  memberCrest: { aspectRatio: '1', display: 'block', width: '100%' },
  memberWords: { display: 'grid' },

  bonds: { display: 'grid', rowGap: space.md },
  owner: {
    alignItems: 'center',
    columnGap: space.sm,
    display: 'grid',
    gridTemplateColumns: '3rem minmax(0, 1fr)',
  },
  links: {
    listStyle: 'none',
    display: 'grid',
    paddingInlineStart: 0,
    rowGap: space.xs,
  },
  link: {
    paddingBlock: space.xs,
    columnGap: space.md,
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 2fr) minmax(0, 3fr)',
    borderBottomColor: color.rule,
    borderBottomStyle: 'solid',
    borderBottomWidth: rule.hair,
  },
})
