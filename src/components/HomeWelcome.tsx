import * as stylex from '@stylexjs/stylex'
import { Link } from '@tanstack/react-router'
import { type ReactElement, useSyncExternalStore } from 'react'

import { Button } from '~/components/ui/Button'
import { type PageEntry, usePageLinks } from '~/components/usePageLinks'
import { useLocale, useT } from '~/i18n/LocaleContext'
import type { CommonKey, TranslationKey } from '~/i18n/types'
import { useSeriesParams } from '~/lib/progress/BookmarkContext'
import {
  dismissWelcome,
  subscribeWelcome,
  welcomeOwed,
} from '~/lib/progress/welcome'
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

/** Every page the welcome can point to; a series shows those it declares. */
const PAGES: PageEntry<CommonKey | TranslationKey>[] = [
  {
    page: 'characters',
    to: '/$series/$locale/characters',
    label: 'nav.characters',
  },
  { page: 'places', to: '/$series/$locale/places', label: 'places.title' },
  { page: 'arcs', to: '/$series/$locale/arcs', label: 'arcs.title' },
  {
    page: 'factions',
    to: '/$series/$locale/factions',
    label: 'factions.title',
  },
]

/** The ranks page, in the words of each series that has it. */
const RANKS_PAGE = {
  page: 'ranks',
  to: '/$series/$locale/ranks',
  label: 'ranks.title',
} as const

/** One Piece's own pages, in its words. */
const ONE_PIECE_PAGES: PageEntry<TranslationKey<'one-piece'>>[] = [
  { page: 'fruits', to: '/$series/$locale/fruits', label: 'fruits.title' },
  RANKS_PAGE,
  { page: 'filler', to: '/$series/$locale/filler', label: 'filler.title' },
]

/** Hunter x Hunter's own pages, in its words. */
const HUNTER_PAGES: PageEntry<TranslationKey<'hunter-x-hunter'>>[] = [
  {
    page: 'abilities',
    to: '/$series/$locale/abilities',
    label: 'abilities.title',
  },
  RANKS_PAGE,
]

/** Game of Thrones' own pages, in its words (#2505). */
const THRONES_PAGES: PageEntry<TranslationKey<'game-of-thrones'>>[] = [
  RANKS_PAGE,
]

/**
 * Shown once, on the first home page after a bookmark is saved from the
 * onboarding: what the reader can open now, every page of it already at
 * their point.
 *
 * The server always answers no, so the served HTML and the hydrated page
 * agree, and the welcome appears once the browser has read the flag.
 */
export function HomeWelcome(): null | ReactElement {
  const { locale } = useLocale()
  const t = useT()
  const { series } = useSeriesParams()
  const pages = usePageLinks(PAGES, {
    hunter: HUNTER_PAGES,
    onePiece: ONE_PIECE_PAGES,
    thrones: THRONES_PAGES,
  })
  const shown = useSyncExternalStore(subscribeWelcome, welcomeOwed, () => false)

  if (!shown) {
    return null
  }

  return (
    <section
      aria-labelledby="home-welcome"
      {...stylex.props(styles.welcome)}
    >
      <h2
        id="home-welcome"
        {...stylex.props(styles.title)}
      >
        {t('welcome.title')}
      </h2>
      <p {...stylex.props(styles.lede)}>{t('welcome.lede')}</p>
      <ul {...stylex.props(styles.links)}>
        {pages.map((page) => {
          return (
            <li key={page.to}>
              <Link
                params={{ series, locale }}
                to={page.to}
                {...stylex.props(styles.link)}
              >
                {page.label}
              </Link>
            </li>
          )
        })}
      </ul>
      <Button
        onClick={dismissWelcome}
        sx={styles.dismiss}
      >
        {t('welcome.dismiss')}
      </Button>
    </section>
  )
}

const styles = stylex.create({
  welcome: {
    padding: { [LARGE_TEXT.phone]: space.xs, default: space.lg },
    borderColor: color.accent,
    borderRadius: radius.card,
    borderStyle: 'solid',
    borderWidth: rule.fine,
    gap: space.md,
    backgroundColor: color.paper2,
    display: 'grid',
    justifyItems: 'start',
  },
  title: {
    color: color.ink,
    fontFamily: font.display,
    fontSize: text.xl,
    fontWeight: 800,
    letterSpacing: '-0.02em',
    lineHeight: leading.heading,
  },
  lede: {
    color: color.ink2,
    fontSize: text.base,
    lineHeight: leading.body,
    maxWidth: '52ch',
  },
  links: {
    margin: 0,
    padding: 0,
    gap: space.sm,
    listStyle: 'none',
    display: 'flex',
    flexWrap: 'wrap',
  },
  link: {
    borderColor: { 'default': color.rule2, ':hover': color.accent },
    borderRadius: radius.input,
    borderStyle: 'solid',
    borderWidth: rule.fine,
    paddingBlock: space.xs,
    paddingInline: space.md,
    textDecoration: 'none',
    alignItems: 'center',
    color: color.accent,
    display: 'inline-flex',
    fontWeight: 700,
    outlineColor: { 'default': 'transparent', ':focus-visible': color.focus },
    outlineOffset: space.xs3,
    outlineStyle: 'solid',
    outlineWidth: rule.fine,
    whiteSpace: { [LARGE_TEXT.phone]: 'normal', default: 'nowrap' },
    minHeight: TAP.target,
  },
  dismiss: { color: color.muted },
})
