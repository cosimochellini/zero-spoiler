// The social pictures there should be, each with the page it is captured
// from and a digest of that page: a record's wide card a messaging app
// unfurls and square icon a search engine shows, and the site's own cards
// (the hub's and each series', `sitePictures`). Pure, so the test can hold the
// committed files to it without a browser; `og-images.mjs` draws them.
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import path from 'node:path'

import { importArchive, ROOT } from './archive-loader.mjs'
import { drawingSvg, neutralPalette, seriesPalette } from './art-sheet.mjs'
import { pagedRecords, wordsOf } from './og-words.mjs'

/** @typedef {import('./art-sheet.mjs').Palette} Palette */
/** @typedef {import('../src/lib/view/records.ts').Stroke} Stroke */
/** @typedef {import('../src/data/types.ts').SeriesArchive} SeriesArchive */
/** @typedef {import('../src/server/archive/reader.server.ts').Reader} Reader */
/** @typedef {{ file: string, width: number, height: number, html: string, hash: string }} Picture */

const [
  { OPEN_SERIES, archiveOf },
  { hasPage },
  { LOCALES },
  { pageReader },
  { recordImages, siteImage },
  { withFeatures },
  { EMBLEMS },
] = await Promise.all(
  [
    'data/series/index.ts',
    'lib/progress/series.ts',
    'i18n/locales.ts',
    'server/archive/reader.server.ts',
    'lib/seo/socialImage.ts',
    'data/features.ts',
    'components/seriesEmblems.ts',
  ].map((module) => importArchive(module)),
)

// Laid out at half size and captured at twice the pixels (`SCALE`), so a
// stroke keeps the site's 2px pen at the drawing's own scale and the text
// stays sharp: the card comes out 1200×630, the square 600×600.
export const SCALE = 2
const CARD = { width: 600, height: 315 }
const SQUARE = { width: 300, height: 300 }
const CARD_ART = { x: 0, y: 0, width: 228, height: 285 }
const SQUARE_ART = { x: 0, y: 0, width: 208, height: 260 }

/** How far a long name may shrink to fit its lines (`FIT_NAME`). */
const FIT = { size: 46, floor: 24, lines: 2, leading: 1.04 }

const STYLESHEET = path.join(ROOT, 'src', 'styles', 'global.css')

/**
 * The site's own `@font-face` rules, as `src/styles/global.css` writes them.
 * A font is renamed when it changes, so the rules name every font a picture
 * is set in, and a picture is drawn again when they change.
 */
export const FONT_RULES = (
  readFileSync(STYLESHEET, 'utf8').match(/@font-face\s*\{[^}]*\}/gu) ?? []
).join('\n')

/**
 * Shrinks the name until it fits its lines, a word too wide for the card
 * included: no word is broken in two ("Momonosuke"). Run in the page once
 * the fonts have loaded so it measures the type that is drawn. Kept as text
 * rather than a function: it is digested with the page (`hashOf`), and a
 * function's own source is not the same under Vitest's transform as under
 * Node.
 */
export const FIT_NAME = `(() => {
  const name = document.querySelector('.name')
  if (name === null) return
  const fits = (size) =>
    name.scrollWidth <= name.clientWidth &&
    name.getBoundingClientRect().height <= size * ${FIT.leading} * ${FIT.lines} + 1
  for (let size = ${FIT.size}; size > ${FIT.floor} && !fits(size); size -= 1) {
    name.style.fontSize = (size - 1) + 'px'
  }
})()`

const ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }

/**
 * Text safe to put in an element.
 * @param {string} text The text.
 * @returns {string} The text with markup characters escaped.
 */
function escapeHtml(text) {
  return text.replaceAll(/["&<>]/gu, (char) => ESCAPES[char])
}

/**
 * A name as the card sets it: a hyphen before a part of one or two letters,
 * wherever it stands, never ends a line ("Cha-R", "Jack-Be-Lucky"), while a
 * hyphen before a longer part may still break there ("Dragon-Dragon").
 * @param {string} name The name.
 * @returns {string} The name, escaped.
 */
function nameHtml(name) {
  return escapeHtml(name).replaceAll(/-(?=\p{L}{1,2}(?!\p{L}))/gu, '&#8209;')
}

/**
 * The page a picture is captured from, without the fonts: they are the
 * site's own, and are added when it is drawn.
 * @param {{ width: number, height: number }} size The page's size in CSS pixels.
 * @param {Palette} palette The series' colours.
 * @param {string} body The page's content.
 * @param {string} style Its own rules.
 * @returns {string} The page.
 */
function pageOf(size, palette, body, style) {
  return [
    '<!doctype html><html><head><meta charset="utf-8"><style>',
    `html,body{margin:0}body{width:${size.width}px;height:${size.height}px;overflow:hidden;position:relative;background:${palette.paper};color:${palette.ink}}`,
    style,
    '</style></head><body>',
    body,
    '</body></html>',
  ].join('')
}

/**
 * The square icon: the drawing alone, centred.
 * @param {Stroke[]} strokes The first drawing.
 * @param {string} tint The record's tint.
 * @param {Palette} palette The series' colours.
 * @returns {string} The page.
 */
function squareHtml(strokes, tint, palette) {
  return pageOf(
    SQUARE,
    palette,
    `<div class="art">${drawingSvg({ strokes, tint }, palette, SQUARE_ART)}</div>`,
    `.art{position:absolute;left:${(SQUARE.width - SQUARE_ART.width) / 2}px;top:${(SQUARE.height - SQUARE_ART.height) / 2}px;width:${SQUARE_ART.width}px;height:${SQUARE_ART.height}px}`,
  )
}

/**
 * The wide card: the drawing, the name, the line under it and the site's name.
 * @param {{ strokes: Stroke[], tint: string, name: string, line?: string, brand: string }} card What it prints.
 * @param {Palette} palette The series' colours.
 * @returns {string} The page.
 */
export function cardHtml({ strokes, tint, name, line, brand }, palette) {
  const lineHtml =
    line === undefined ? '' : `<p class="line">${escapeHtml(line)}</p>`
  return pageOf(
    CARD,
    palette,
    [
      `<div class="art">${drawingSvg({ strokes, tint }, palette, CARD_ART)}</div>`,
      '<div class="text"><div class="rule"></div>',
      `<h1 class="name">${nameHtml(name)}</h1>`,
      lineHtml,
      `</div><p class="brand">${escapeHtml(brand)}</p>`,
    ].join(''),
    [
      `.art{position:absolute;left:28px;top:${(CARD.height - CARD_ART.height) / 2}px;width:${CARD_ART.width}px;height:${CARD_ART.height}px}`,
      `.text{position:absolute;left:280px;right:32px;top:0;bottom:44px;display:flex;flex-direction:column;justify-content:center;gap:12px}`,
      `.rule{width:44px;height:4px;border-radius:2px;background:${palette.accent}}`,
      `.name{margin:0;font:800 ${FIT.size}px/${FIT.leading} 'Bricolage Grotesque',sans-serif;letter-spacing:-0.02em}`,
      `.line{margin:0;font:400 21px/1.3 'Instrument Sans',sans-serif;color:${palette.muted}}`,
      `.brand{position:absolute;left:280px;bottom:22px;margin:0;font:600 14px/1 'Bricolage Grotesque',sans-serif;letter-spacing:0.04em;color:${palette.accent}}`,
    ].join(''),
  )
}

/**
 * A short digest of what a picture is drawn from: its page, its fonts, the
 * scale it is captured at, and how its name is fitted.
 * @param {string} html The page.
 * @returns {string} Sixteen hex digits.
 */
export function hashOf(html) {
  return createHash('sha256')
    .update(html)
    .update(FONT_RULES)
    .update(FIT_NAME)
    .update(String(SCALE))
    .digest('hex')
    .slice(0, 16)
}

/**
 * The pictures of one series, without their digests.
 * @param {string} slug The series' slug.
 * @returns {Promise<Omit<Picture, 'hash'>[]>} A square per record, then a card per locale.
 */
async function seriesPictures(slug) {
  const archive = await archiveOf(slug)
  const palette = seriesPalette(slug)
  const records = pagedRecords(withFeatures(archive), hasPage)
  return records.flatMap((entity) => {
    const strokes = archive.drawings[entity.visual.art]
    if (strokes === undefined || strokes.length === 0) {
      throw new Error(
        `${entity.id} has no first drawing to put on its pictures`,
      )
    }
    const { tint } = entity.visual
    const cards = LOCALES.map((locale) => {
      const words = wordsOf(
        entity,
        pageReader(archive, null, { id: entity.id, locale }),
      )
      const brand = `Zero Spoiler · ${archive.series.name[locale]}`
      return {
        file: recordImages(slug, locale, entity.id).card,
        ...CARD,
        html: cardHtml({ strokes, tint, ...words, brand }, palette),
      }
    })
    return [
      {
        file: recordImages(slug, 'en', entity.id).square,
        ...SQUARE,
        html: squareHtml(strokes, tint, palette),
      },
      ...cards,
    ]
  })
}

/**
 * The words on the site's own cards, in each locale. The chips name what
 * follows the bookmark besides the entries themselves (`hub.tour.groups`,
 * `hub.tour.bonds`), each card only what its series has.
 */
const SITE_WORDS = {
  en: {
    hub: 'Wikis without spoilers',
    series: 'The wiki without spoilers',
    crews: 'Crews',
    houses: 'Houses',
    schoolHouses: 'Houses',
    relationships: 'Relationships',
    nen: 'Nen',
  },
  it: {
    hub: 'Wiki senza spoiler',
    series: 'La wiki senza spoiler',
    crews: 'Ciurme',
    houses: 'Casate',
    schoolHouses: 'Case',
    relationships: 'Relazioni',
    nen: 'Nen',
  },
}

/** @type {Record<string, (keyof typeof SITE_WORDS.en)[]>} */
const SITE_CHIPS = {
  'hub': ['crews', 'houses', 'relationships', 'nen'],
  'one-piece': ['crews', 'relationships'],
  'hunter-x-hunter': ['relationships', 'nen'],
  'game-of-thrones': ['houses', 'relationships'],
  'harry-potter': ['schoolHouses', 'relationships'],
}

/** The bookmark: a ribbon hung from the top edge, the open part before it. */
const RIBBON = { width: 30, height: 288, notch: 13 }

/**
 * The parts every site card shares: the chips, the ribbon and the entries
 * under fog after it, as markup and as rules.
 * @param {Palette} palette The card's colours.
 * @param {number} ribbon Where the ribbon's left edge stands.
 * @param {string[]} chips The chips' words.
 * @returns {{ chips: string, after: string, style: string }} The parts.
 */
function bookmarkParts(palette, ribbon, chips) {
  const ghost = `<div class="ghost"><i></i><i></i></div>`
  const items = chips.map((chip) => `<li>${escapeHtml(chip)}</li>`).join('')
  return {
    chips: `<ul class="chips">${items}</ul>`,
    after: `<div class="ghosts">${ghost}${ghost}</div><div class="fog"></div><div class="ribbon"></div>`,
    style: [
      `.chips{display:flex;gap:6px;margin:0;padding:0;list-style:none}`,
      `.chips li{font:700 9px/1 'JetBrains Mono',monospace;letter-spacing:0.12em;text-transform:uppercase;color:${palette.ink2};border:1px solid ${palette.rule2};border-radius:3px;padding:5px 7px 4px}`,
      `.ribbon{position:absolute;left:${ribbon}px;top:0;width:${RIBBON.width}px;height:${RIBBON.height}px;background:${palette.accent};clip-path:polygon(0 0,100% 0,100% 100%,50% calc(100% - ${RIBBON.notch}px),0 100%)}`,
      `.ghosts{position:absolute;left:${ribbon + RIBBON.width + 22}px;bottom:30px;display:flex;gap:12px}`,
      `.ghost{width:104px;height:128px;box-sizing:border-box;border:1px solid ${palette.rule};border-radius:4px;background:${palette.paper2};display:flex;flex-direction:column;justify-content:flex-end;gap:7px;padding:14px}`,
      `.ghost i{display:block;height:8px;width:62%;border-radius:4px;background:${palette.rule}}.ghost i+i{width:38%}`,
      `.fog{position:absolute;left:${ribbon + RIBBON.width}px;right:0;top:0;bottom:0;background:linear-gradient(90deg,${palette.paper}1a,${palette.paper}b3 55%,${palette.paper})}`,
    ].join(''),
  }
}

/**
 * The hub's card: the open series, each on its own colours with its hub
 * emblem, then the bookmark and the fog.
 * @param {string} locale The card's locale.
 * @returns {string} The page.
 */
function hubCardHtml(locale) {
  const words = SITE_WORDS[locale]
  const palette = neutralPalette()
  // ponytail: the ribbon stands after four tiles; a fifth open series needs
  // the tiles narrowed again or a second row.
  const parts = bookmarkParts(
    palette,
    484,
    SITE_CHIPS.hub.map((chip) => words[chip]),
  )
  const tiles = OPEN_SERIES.map(({ slug, description }) => {
    const own = seriesPalette(slug)
    const art = drawingSvg(
      { strokes: EMBLEMS[slug] ?? [], tint: 'accent' },
      own,
      { x: 0, y: 0, width: 64, height: 80 },
    )
    return `<div class="tile" style="background:${own.paper};border-color:${own.rule}"><div class="art">${art}</div><p style="color:${own.ink}">${escapeHtml(description.name[locale])}</p></div>`
  })
  return pageOf(
    CARD,
    palette,
    [
      `<h1 class="mark">Zero Spoiler</h1><p class="line">${escapeHtml(words.hub)}</p>`,
      `<div class="top">${parts.chips}</div>`,
      `<div class="tiles">${tiles.join('')}</div>`,
      parts.after,
    ].join(''),
    [
      parts.style,
      `.mark{position:absolute;left:32px;top:26px;margin:0;font:800 50px/1 'Bricolage Grotesque',sans-serif;letter-spacing:-0.01em;text-transform:uppercase}`,
      `.line{position:absolute;left:33px;top:84px;margin:0;font:400 19px/1.2 'Instrument Sans',sans-serif;color:${palette.ink2}}`,
      `.top{position:absolute;left:33px;top:118px}`,
      `.tiles{position:absolute;left:32px;bottom:30px;display:flex;gap:10px}`,
      `.tile{width:102px;height:128px;box-sizing:border-box;border:1px solid;border-radius:4px;display:flex;flex-direction:column;align-items:center;padding:8px 8px 10px}`,
      `.tile .art{width:64px;height:80px}`,
      `.tile p{margin:auto 0 0;align-self:flex-start;font:800 12.5px/1.1 'Bricolage Grotesque',sans-serif;letter-spacing:-0.01em}`,
    ].join(''),
  )
}

/**
 * A series' card: its hub emblem, its name, then the bookmark and the fog,
 * on its own colours.
 * @param {string} slug The series' slug.
 * @param {string} locale The card's locale.
 * @returns {string} The page.
 */
function seriesCardHtml(slug, locale) {
  const words = SITE_WORDS[locale]
  const palette = seriesPalette(slug)
  const series = OPEN_SERIES.find((open) => open.slug === slug)
  const chips = SITE_CHIPS[slug]
  if (series === undefined || chips === undefined) {
    throw new Error(`no site card words for ${slug}: add it to SITE_CHIPS`)
  }
  const parts = bookmarkParts(
    palette,
    448,
    chips.map((chip) => words[chip]),
  )
  const art = drawingSvg(
    { strokes: EMBLEMS[slug] ?? [], tint: 'accent' },
    palette,
    { x: 0, y: 0, width: 168, height: 210 },
  )
  return pageOf(
    CARD,
    palette,
    [
      `<div class="art">${art}</div>`,
      `<div class="text"><p class="mark">Zero Spoiler</p>`,
      `<h1 class="series">${escapeHtml(series.description.name[locale])}</h1>`,
      `<p class="line">${escapeHtml(words.series)}</p>`,
      parts.chips,
      '</div>',
      parts.after,
    ].join(''),
    [
      parts.style,
      `.art{position:absolute;left:20px;top:${(CARD.height - 210) / 2}px;width:168px;height:210px}`,
      `.text{position:absolute;left:204px;width:236px;top:0;bottom:0;display:flex;flex-direction:column;justify-content:center;gap:10px}`,
      `.mark{margin:0;font:800 13px/1 'Bricolage Grotesque',sans-serif;letter-spacing:0.08em;text-transform:uppercase;color:${palette.accent}}`,
      `.series{margin:0;font:800 44px/1 'Bricolage Grotesque',sans-serif;letter-spacing:-0.02em;text-wrap:balance}`,
      `.line{margin:0 0 4px;font:400 17px/1.25 'Instrument Sans',sans-serif;color:${palette.ink2}}`,
      `.chips{flex-wrap:wrap}`,
    ].join(''),
  )
}

/**
 * The site's own cards: the hub's and each open series', in every locale,
 * for every page no record's card covers (`siteImage`).
 * @returns {Omit<Picture, 'hash'>[]} The cards.
 */
function sitePictures() {
  return LOCALES.flatMap((locale) => [
    { file: siteImage(locale), ...CARD, html: hubCardHtml(locale) },
    ...OPEN_SERIES.map(({ slug }) => ({
      file: siteImage(locale, slug),
      ...CARD,
      html: seriesCardHtml(slug, locale),
    })),
  ])
}

/**
 * Every picture of every open series, with the page it is captured from.
 * @returns {Promise<Picture[]>} The pictures, sorted by file.
 */
export async function picturesOf() {
  const bySeries = await Promise.all(
    OPEN_SERIES.map(({ slug }) => seriesPictures(slug)),
  )
  return [...bySeries.flat(), ...sitePictures()]
    .map((picture) => ({ ...picture, hash: hashOf(picture.html) }))
    .toSorted((a, b) => a.file.localeCompare(b.file))
}

/**
 * What a run has to do: the pictures to draw, and the files to delete.
 * @param {Picture[]} pictures Every picture there should be.
 * @param {Record<string, string>} manifest The committed digests.
 * @param {string[]} published The files there are.
 * @returns {{ draw: Picture[], orphans: string[] }} The work.
 */
export function workOf(pictures, manifest, published) {
  const there = new Set(published)
  const wanted = new Set(pictures.map((picture) => picture.file))
  return {
    draw: pictures.filter(
      (picture) =>
        !there.has(picture.file) || manifest[picture.file] !== picture.hash,
    ),
    orphans: published
      .filter((file) => !wanted.has(file))
      .toSorted((a, b) => a.localeCompare(b)),
  }
}
