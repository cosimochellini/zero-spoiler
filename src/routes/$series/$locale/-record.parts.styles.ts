/**
 * The parts the record pages' kinds share, apart from the page grid and the
 * back link in `./-record.styles`: that sheet rides in the first load with
 * the shell, and these are only a record page's, loaded with it.
 *
 * The dossier (`dossierStyles`) is a character's and a place's, with the
 * band heads under it, and also every kind's debut band (`./-debut`) and
 * the stage's log: a change here restyles those too; the stage (`stageStyles`) is every record's that sets
 * one drawing under the lights (a fruit, an ability, an arc), with its
 * bands. The two keep their own values (a lede's measure, a band head's
 * gap), so neither is folded into the other. The leading `-` keeps the file
 * out of the generated route tree.
 */
import * as stylex from '@stylexjs/stylex'

import {
  color,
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

/** The dossier and the band heads under it. */
export const dossierStyles = stylex.create({
  // The diptych: two halves with a wide gutter and no rule between them.
  // The crest half is the narrower one; the words need the width more.
  diptych: {
    alignItems: 'start',
    columnGap: space.xl2,
    display: 'grid',
    gridTemplateColumns: {
      'default': ONE_COLUMN,
      '@media (min-width: 60rem)': 'minmax(0, 5fr) minmax(0, 7fr)',
    },
    rowGap: space.lg,
  },
  plate: {
    padding: space.lg,
    borderColor: color.rule,
    borderRadius: radius.card,
    borderStyle: 'solid',
    borderWidth: rule.hair,
    marginInline: { 'default': 'auto', '@media (min-width: 60rem)': 0 },
    overflow: 'hidden',
    aspectRatio: '1',
    backgroundColor: color.paper2,
    maxWidth: '26rem',
    width: '100%',
  },
  dossier: { gap: space.md, display: 'grid', minWidth: 0 },
  words: { gap: space.sm, display: 'grid', minWidth: 0 },
  kind: { fontFamily: font.body, fontWeight: 600 },
  // The one display line on the page. Names run 4 to 22 characters, so the
  // full display size holds two lines at most in the 7fr column.
  name: {
    color: color.ink,
    fontFamily: font.display,
    fontSize: text.display,
    fontWeight: 800,
    letterSpacing: '-0.035em',
    lineHeight: leading.display,
    overflowWrap: 'anywhere',
    minWidth: 0,
  },
  summary: {
    color: color.ink2,
    fontSize: text.lg,
    lineHeight: leading.body,
    maxWidth: '52ch',
  },
  // The log entry proper, after the facts: body size, a measure that holds
  // three sentences without a wall, about 75 characters a line (#1379).
  entry: {
    color: color.ink2,
    fontSize: text.base,
    lineHeight: leading.body,
    marginBlockStart: space.xs,
    maxWidth: '52ch',
  },

  sectionTitle: {
    color: color.ink,
    fontFamily: font.display,
    fontSize: text.xl,
    fontWeight: 800,
    letterSpacing: '-0.02em',
    lineHeight: leading.heading,
    overflowWrap: 'anywhere',
    minWidth: 0,
  },
  lede: {
    color: color.muted,
    fontSize: text.base,
    lineHeight: leading.body,
    maxWidth: '52ch',
  },
  // The chronicle band: a heading, a lede and one ledger, full width.
  chronicle: { gap: space.lg, display: 'grid', minWidth: 0 },
  // A band's heading and its lede, stacked: the chronicle and relationships.
  bandHead: { gap: space.xs, display: 'grid' },
})

/**
 * The stage a fruit's, an ability's and an arc's page open with, and the
 * bands under it (`Band` in `./-stage`).
 */
export const stageStyles = stylex.create({
  // The stage: the drawing full width on a phone and about half the page on
  // a wide one, the words beside it.
  stage: {
    alignItems: 'center',
    columnGap: space.xl2,
    display: 'grid',
    gridTemplateColumns: {
      'default': ONE_COLUMN,
      '@media (min-width: 60rem)': `${ONE_COLUMN} ${ONE_COLUMN}`,
    },
    rowGap: space.lg,
    minWidth: 0,
  },
  drawing: { justifySelf: 'center', width: 'min(100%, 34rem)' },
  // The fruit's own tint, glowing past the frame's edges as well as in it.
  glow: (hue: string) => ({
    padding: 'clamp(1rem, 5vw, 2.5rem)',
    backgroundImage: `radial-gradient(closest-side, color-mix(in oklch, ${hue} 45%, transparent), transparent)`,
  }),

  words: { gap: space.md, display: 'grid', minWidth: 0 },
  meta: {
    alignItems: 'baseline',
    color: color.muted,
    columnGap: space.md,
    display: 'flex',
    flexWrap: 'wrap',
    fontSize: text.xs,
    letterSpacing: '0.08em',
    lineHeight: leading.body,
    textTransform: 'uppercase',
  },
  kind: { fontFamily: font.body, fontWeight: 600 },
  episode: {
    color: color.ink2,
    fontFamily: font.mono,
    fontVariantNumeric: 'tabular-nums',
    fontWeight: 600,
  },
  name: {
    marginBlock: 0,
    color: color.ink,
    fontFamily: font.display,
    fontSize: text.hero,
    fontWeight: 800,
    letterSpacing: '-0.03em',
    lineHeight: leading.display,
    overflowWrap: 'anywhere',
    minWidth: 0,
  },
  chips: {
    margin: 0,
    padding: 0,
    gap: space.xs,
    display: 'flex',
    flexWrap: 'wrap',
    listStyleType: 'none',
  },
  chip: {
    borderColor: color.rule2,
    borderRadius: radius.pill,
    borderStyle: 'solid',
    borderWidth: rule.hair,
    paddingBlock: space.xs3,
    paddingInline: space.sm,
    color: color.ink2,
    fontFamily: font.mono,
    fontSize: text.xs,
    fontWeight: 600,
    letterSpacing: '0.08em',
    lineHeight: leading.body,
    overflowWrap: 'anywhere',
    textTransform: 'uppercase',
    minWidth: 0,
  },
  sagaChip: { borderColor: color.accent, color: color.accent },
  summary: {
    color: color.ink2,
    fontSize: text.lg,
    lineHeight: leading.body,
    maxWidth: '52ch',
  },

  // The bands under the stage, each with its own heading and hairline.
  band: {
    gap: space.md,
    borderBlockStartColor: color.rule,
    borderBlockStartStyle: 'solid',
    borderBlockStartWidth: rule.hair,
    display: 'grid',
    paddingBlockStart: space.lg,
  },
  bandHead: { gap: space.xs2, display: 'grid' },
  sectionTitle: {
    color: color.ink,
    fontFamily: font.display,
    fontSize: text.xl,
    fontWeight: 800,
    letterSpacing: '-0.02em',
    lineHeight: leading.heading,
  },
  lede: {
    color: color.muted,
    fontSize: text.base,
    lineHeight: leading.body,
    maxWidth: '58ch',
  },
})
