import { arcTableOf } from '~/data/arcs'
import { type ReaderArchive, withFeatures } from '~/data/features'
import { revealAt } from '~/data/reveal'
import { archiveOf, OPEN_SERIES } from '~/data/series'
import { archiveIn } from '~/data/source'
import type { Entity, SeriesArchive } from '~/data/types'
import { LOCALES } from '~/i18n/locales'
import { hasPage } from '~/lib/progress/series'
import type { Gated } from '~/lib/progress/spoiler'
import { localeAlternates } from '~/lib/seo/paths'
import { absoluteUrl } from '~/lib/seo/site'
import { recordImages } from '~/lib/seo/socialImage'

const document: { pending?: Promise<string> } = {}

const ESCAPES: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&apos;',
}

function escapeXml(value: string): string {
  return value.replaceAll(/["&'<>]/gu, (char) => ESCAPES[char] ?? char)
}

/** A page's address under its series and locale, and a record's square picture. */
interface Suffix {
  image?: string
  path: string
}

/** An index and the record addresses published under it. */
function pathsFor(
  section: string,
  entries: Entity[],
  series: string,
): Suffix[] {
  return [
    { path: section },
    ...entries.map((entity) => ({
      path: `${section}/${entity.id}`,
      image: recordImages(series, 'en', entity.id).square,
    })),
  ]
}

/**
 * The regions whose page (#1921) a reader with no bookmark gets on a page
 * drawn at `point` (`revealAt`): the regions of the places open there, as the
 * places page lists them, that have an outline and a name. The same rule as
 * `regionPage` (`reads: 'list'`), which the sitemap may not import: a route's
 * chunk never loads a projection (`gate:archive`). `sitemap.test.ts` holds
 * the two equal at the demo's end, and holds this one to its pins in each
 * unit. None for a world without region pages (`hasRegionPages`).
 */
export function regionPagesOf(archive: SeriesArchive, point: Gated): string[] {
  const told = archiveIn(archive, null)
  if (told.regionShapesFor === undefined) {
    return []
  }
  const at = revealAt(point, archive.series)
  const words = new Set(
    told.places.flatMap((place) =>
      at.sees(place) ? (told.placeDossierOf(place)?.region ?? []) : [],
    ),
  )
  const ids: string[] = []
  const shapes = told.regionShapesFor(told.regionsFor(words))
  for (const region of shapes) {
    if (region.label !== undefined && words.has(region.id)) {
      ids.push(region.id)
    }
  }
  return ids
}

/**
 * Whether a series' regions have pages: a world map, and region outlines on
 * the server. The region route's guard reads its own flag, `regionPages` on
 * the client world map (`beforeRegionLoad`), which the server may not
 * import; `sitemap.test.ts` holds the two equal for every series, so the
 * sitemap never lists an address that route answers with a 404.
 */
export function hasRegionPages(archive: SeriesArchive): boolean {
  return (
    archive.series.features.worldMap
    && archiveIn(archive, null).regionShapesFor !== undefined
  )
}

/** The region pages a series lists: those open at the demo's end. */
function listedRegionsOf(archive: SeriesArchive): string[] {
  const { series } = archive
  if (!hasRegionPages(archive)) {
    return []
  }
  return regionPagesOf(archive, {
    revealedAtEpisode: series.demoLastEpisode,
    revealedAtChapter: series.demoLastChapter,
  })
}

/** Only the pages the series declares get addresses. */
function suffixes(archive: ReaderArchive, regions: string[]): Suffix[] {
  const { abilities, characters, entities, fruits, places, ships, series } =
    archive
  const { slug } = series
  return [
    { path: '' },
    ...(hasPage(series, 'characters') ?
      pathsFor('/characters', characters, slug)
    : []),
    ...(hasPage(series, 'fruits') ? pathsFor('/fruits', fruits, slug) : []),
    ...(hasPage(series, 'places') ?
      [
        ...pathsFor('/places', [...places, ...ships], slug),
        ...regions.map((region) => ({ path: `/places/regions/${region}` })),
      ]
    : []),
    // The pages with no record page under them.
    ...(['filler', 'ranks'] as const).flatMap((page) =>
      hasPage(series, page) ? { path: `/${page}` } : [],
    ),
    ...(hasPage(series, 'abilities') ?
      pathsFor('/abilities', abilities, slug)
    : []),
    // The arcs with a page (`arcTableOf`, #1997), with no picture yet
    // (#2038).
    ...(hasPage(series, 'arcs') ?
      [
        { path: '/arcs' },
        ...arcTableOf(archive).arcs.map(({ arc }) => ({
          path: `/arcs/${arc.id}`,
        })),
      ]
    : []),
    // The factions (#2005), with no picture yet either.
    ...(hasPage(series, 'factions') ?
      [
        { path: '/factions' },
        ...entities
          .filter(({ kind }) => kind === 'faction')
          .map(({ id }) => ({ path: `/factions/${id}` })),
      ]
    : []),
  ]
}

/** A record's square picture, which is the same in every locale. */
function imageFor(image: string | undefined): string[] {
  return image === undefined ?
      []
    : [
        '    <image:image>',
        `      <image:loc>${escapeXml(absoluteUrl(image))}</image:loc>`,
        '    </image:image>',
      ]
}

function entryFor(path: string, image?: string): string {
  const alternates = localeAlternates(path).map(
    (alternate) =>
      `    <xhtml:link rel="alternate" hreflang="${alternate.hrefLang}" href="${escapeXml(absoluteUrl(alternate.href))}" />`,
  )
  return [
    '  <url>',
    `    <loc>${escapeXml(absoluteUrl(path))}</loc>`,
    ...alternates,
    ...imageFor(image),
    '  </url>',
  ].join('\n')
}

function seriesEntries(filed: SeriesArchive): string[] {
  const archive = withFeatures(filed)
  const regions = listedRegionsOf(filed)
  return suffixes(archive, regions).flatMap(({ path, image }) =>
    LOCALES.map((locale) =>
      entryFor(`/${archive.series.slug}/${locale}${path}`, image),
    ),
  )
}

async function buildSitemap(): Promise<string> {
  const archives = await Promise.all(
    OPEN_SERIES.map(async ({ slug }) => archiveOf(slug)),
  )
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
    ...LOCALES.flatMap((locale) => [
      entryFor(`/${locale}`),
      entryFor(`/${locale}/legal`),
    ]),
    // Every filed record has a page with no bookmark: one both sources tell
    // at its first appearance, one of a single source at its own threshold
    // in that source (#1431). A region's page is listed where it opens with
    // no bookmark too.
    ...archives.flatMap((archive) => seriesEntries(archive)),
    '</urlset>',
    '',
  ].join('\n')
}

/** Every published series page, shared hub and legal page, ready for an HTTP response. */
export async function sitemapXml(): Promise<string> {
  document.pending ??= buildSitemap()
  try {
    return await document.pending
  } catch (error) {
    delete document.pending
    throw error
  }
}
