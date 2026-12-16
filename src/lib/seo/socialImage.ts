import type { Locale } from '~/i18n/locales'

/**
 * Where a record's own pictures are published.
 *
 * `scripts/og-images.mjs` draws them ahead of time from the record's first
 * drawing, never a redrawing, so a link shared with a reader who has just
 * met the record cannot show a later look. The files are committed under
 * `public/og/` and served as static assets; the Worker only names them.
 * The card is the wide picture a messaging app unfurls, one per locale
 * because it prints the name; the square is the icon a search engine
 * shows beside a result, the same in every locale.
 */
export interface RecordImages {
  card: string
  square: string
}

/** Every wide social card, a record's or the site's, has one size. */
export const CARD_SIZE = { width: 1200, height: 630 } as const

/** The two pictures of one record, as paths under the site's origin. */
export function recordImages(
  series: string,
  locale: Locale,
  id: string,
): RecordImages {
  return {
    card: `/og/${series}/${locale}/${id}.png`,
    square: `/og/${series}/${id}.png`,
  }
}

/**
 * The card a page without its own shows: the hub's, or a series' for every
 * page of that series a record's own card does not cover. One per locale,
 * because it prints words; drawn by `scripts/og-images.mjs` with the
 * records' pictures. `site` is no series' slug, so it cannot meet one.
 */
export function siteImage(locale: Locale, series?: string): string {
  return series === undefined ?
      `/og/site/${locale}.png`
    : `/og/site/${series}/${locale}.png`
}
