import * as stylex from '@stylexjs/stylex'
import { Link } from '@tanstack/react-router'
import type { ReactElement } from 'react'

import { CharacterCrest } from '~/components/CharacterCrest'
import { useT } from '~/i18n/LocaleContext'
import { useSeriesParams, useThreshold } from '~/lib/progress/BookmarkContext'
import type { RelationshipView } from '~/lib/view/relationships'
import { dossierStyles as styles } from '~/routes/$series/$locale/-record.parts.styles'
import { settleStyles } from '~/styles/settle'
import {
  color,
  font,
  LARGE_TEXT,
  leading,
  radius,
  rule,
  space,
  TAP,
  text,
} from '~/styles/tokens.stylex'

/** A character's relationships, and the band's place down the page. */
export interface RelationshipBandProps {
  /** Which band down the page this is, for the settle delay. */
  band: number
  relationships: RelationshipView[]
}

/** The people the server can name, with the connection rather than their role. */
export function RelationshipBand({
  band,
  relationships,
}: RelationshipBandProps): null | ReactElement {
  const t = useT()
  if (relationships.length === 0) {
    return null
  }

  return (
    <section
      aria-labelledby="relationships"
      {...stylex.props(
        styles.chronicle,
        settleStyles.band,
        settleStyles.at(band),
      )}
    >
      <div {...stylex.props(styles.bandHead)}>
        <h2
          id="relationships"
          {...stylex.props(styles.sectionTitle, relations.title)}
        >
          {t('character.relationshipsTitle')}
        </h2>
        <p {...stylex.props(styles.lede)}>{t('character.relationshipsLede')}</p>
      </div>
      <ul {...stylex.props(relations.list)}>
        {relationships.map((relation) => (
          <RelationshipCard
            key={relation.person.id}
            relation={relation}
          />
        ))}
      </ul>
    </section>
  )
}

/** One relationship. */
interface RelationshipCardProps {
  relation: RelationshipView
}

/** Current words stay outside the independent native disclosure. */
function RelationshipCard({ relation }: RelationshipCardProps): ReactElement {
  const t = useT()
  const { locale, series } = useSeriesParams()
  const threshold = useThreshold()
  const { history, person, summary, type } = relation
  return (
    <li {...stylex.props(relations.card)}>
      <Link
        aria-hidden="true"
        params={{ series, locale, id: person.id }}
        tabIndex={-1}
        to="/$series/$locale/characters/$id"
        {...stylex.props(relations.avatar)}
      >
        <CharacterCrest visual={person.visual} />
      </Link>
      <div {...stylex.props(relations.body)}>
        <Link
          params={{ series, locale, id: person.id }}
          to="/$series/$locale/characters/$id"
          {...stylex.props(relations.name)}
        >
          {person.name}
        </Link>
        <p {...stylex.props(relations.type)}>{type}</p>
        <p {...stylex.props(styles.lede)}>{summary}</p>
      </div>
      <details {...stylex.props(relations.history)}>
        <summary
          aria-label={t('character.relationshipHistoryFor', {
            name: person.name,
          })}
          {...stylex.props(relations.toggle)}
        >
          {t('character.relationshipHistory')}
        </summary>
        <ol {...stylex.props(relations.steps)}>
          {history.map((stage) => (
            <li
              key={stage.key}
              {...stylex.props(relations.step)}
            >
              <p {...stylex.props(relations.date)}>
                {threshold('character.relationshipAt', stage)}
              </p>
              <h3 {...stylex.props(relations.stageTitle)}>{stage.type}</h3>
              <p {...stylex.props(styles.lede)}>{stage.summary}</p>
            </li>
          ))}
        </ol>
      </details>
    </li>
  )
}

const relations = stylex.create({
  // One long word in English: large text scales it down, to keep it whole on a
  // 320 px phone. At 240 px it still breaks.
  title: { fontSize: `min(${text.xl}, 11.7vw)` },
  list: {
    margin: 0,
    padding: 0,
    // Half the page's gutter goes to the cards there, so long words fit.
    marginInline: { [LARGE_TEXT.phone]: `calc(-1 * ${space.xs})`, default: 0 },
    alignItems: 'start',
    columnGap: space.lg,
    display: 'grid',
    gridTemplateColumns: {
      'default': 'minmax(0, 1fr)',
      '@media (min-width: 40rem)': 'repeat(2, minmax(0, 1fr))',
    },
    listStyleType: 'none',
    rowGap: space.md,
  },
  card: {
    padding: { [LARGE_TEXT.phone]: space.xs, default: space.md },
    borderColor: color.rule,
    borderRadius: radius.card,
    borderStyle: 'solid',
    borderWidth: rule.hair,
    backgroundColor: color.paper2,
    columnGap: space.md,
    display: 'grid',
    // The words need the card's whole width in large text on a phone, so the
    // drawing stands above them.
    gridTemplateColumns: {
      [LARGE_TEXT.phone]: 'minmax(0, 1fr)',
      default: '4.5rem minmax(0, 1fr)',
    },
    rowGap: space.xs,
    minWidth: 0,
  },
  avatar: {
    padding: space.xs,
    borderColor: color.rule,
    borderRadius: radius.pill,
    borderStyle: 'solid',
    borderWidth: rule.hair,
    overflow: 'hidden',
    aspectRatio: '1',
    backgroundColor: color.paper,
    // The drawing sets its own colours; this keeps the link, and the drawing's
    // rings, from the browser's link blue.
    color: color.ink,
    display: 'block',
    width: { [LARGE_TEXT.phone]: 'min(4.5rem, 100%)', default: 'auto' },
  },
  body: { gap: space.xs, display: 'grid', minWidth: 0 },
  history: { gridColumnEnd: '-1', gridColumnStart: '1', minWidth: 0 },
  toggle: {
    'paddingBlock': space.sm,
    'color': { 'default': color.ink2, ':hover': color.accent },
    'cursor': 'pointer',
    'outlineColor': { 'default': 'transparent', ':focus-visible': color.focus },
    'outlineOffset': space.xs3,
    'outlineStyle': 'solid',
    'outlineWidth': rule.fine,
    '::marker': { color: color.accent },
  },
  steps: {
    margin: 0,
    gap: space.md,
    borderInlineStartColor: color.rule,
    borderInlineStartStyle: 'solid',
    borderInlineStartWidth: rule.hair,
    display: 'grid',
    listStyleType: 'none',
    paddingInlineStart: { [LARGE_TEXT.phone]: space.xs2, default: space.lg },
  },
  step: { gap: space.xs2, display: 'grid', minWidth: 0 },
  date: {
    color: color.muted,
    fontFamily: font.mono,
    fontSize: text.xs,
    lineHeight: leading.body,
  },
  // The name's whole line is the link, at least a finger tall (#1379).
  name: {
    alignItems: 'center',
    color: { 'default': color.ink, ':hover': color.accent },
    display: 'flex',
    fontFamily: font.display,
    fontSize: text.lg,
    fontWeight: 800,
    lineHeight: leading.heading,
    outlineColor: color.focus,
    outlineOffset: space.xs2,
    overflowWrap: 'anywhere',
    textDecorationLine: 'underline',
    textUnderlineOffset: '3px',
    minHeight: TAP.target,
  },
  stageTitle: {
    margin: 0,
    color: color.accent,
    fontSize: text.base,
    fontWeight: 600,
    lineHeight: leading.heading,
  },
  type: {
    margin: 0,
    borderColor: color.accent,
    borderRadius: radius.pill,
    borderStyle: 'solid',
    borderWidth: rule.hair,
    paddingBlock: space.xs3,
    paddingInline: space.sm,
    color: color.accent,
    fontSize: text.xs,
    fontWeight: 600,
    justifySelf: 'start',
    lineHeight: leading.body,
  },
})
