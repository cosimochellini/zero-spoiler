// Draws the social pictures into public/og/, ahead of time: each record
// page's wide card WhatsApp and Telegram unfurl (drawing, name, one line, the
// site's name) and square icon search engines show beside a result, and the
// site's own cards for every other page (public/og/site/).
//
//   npm run og:images
//
// Run it after adding records or changing a first drawing, a name, the line
// under it or the layout (`og-pictures.mjs`); `og-images.test.mjs` fails
// until it has been run. Only the pictures whose page changed are drawn
// again, and the ones no record wants any more are deleted. The PNGs and the
// manifest are committed, so neither the build nor the Worker ever draws one.
// Needs Chrome, found as `npm run art:shots` finds it (or CHROME_PATH).
import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs'
import path from 'node:path'
import process from 'node:process'

import { ROOT } from './archive-loader.mjs'
import { chromePath } from './art-shots.mjs'
import { isMain } from './is-main.mjs'
import {
  FIT_NAME,
  FONT_RULES,
  picturesOf,
  SCALE,
  workOf,
} from './og-pictures.mjs'

/** @typedef {import('./og-pictures.mjs').Picture} Picture */

const PUBLIC = path.join(ROOT, 'public')
const MANIFEST = path.join(ROOT, 'scripts', 'og-images.manifest.json')

/**
 * Every PNG under public/og/, as the paths the site serves them at.
 * @returns {string[]} The paths, e.g. `/og/one-piece/franky.png`.
 */
export function publishedPictures() {
  const folder = path.join(PUBLIC, 'og')
  if (!existsSync(folder)) {
    return []
  }
  return readdirSync(folder, { recursive: true })
    .filter((file) => file.endsWith('.png'))
    .map((file) => `/og/${file.split(path.sep).join('/')}`)
}

/**
 * The digests the committed pictures were drawn from, or none.
 * @returns {Record<string, string>} Digest by path.
 */
export function readManifest() {
  return existsSync(MANIFEST) ? JSON.parse(readFileSync(MANIFEST, 'utf8')) : {}
}

/**
 * The site's own fonts, inlined: a page set from a string has no origin to
 * load `/fonts/` from.
 * @returns {string} The `@font-face` rules.
 */
function fontFaces() {
  return FONT_RULES.replaceAll(
    /url\('\/fonts\/(?<file>[^']+)'\)/gu,
    (...match) => {
      const { file } = match.at(-1)
      const font = readFileSync(path.join(PUBLIC, 'fonts', file))
      return `url(data:font/woff2;base64,${font.toBase64()})`
    },
  )
}

/**
 * Loads the face every piece of text on the page is set in, and resolves to
 * the ones still not loaded after that, as `font: text`; an empty list when
 * the page is ready to draw. `document.fonts.ready` alone is not enough: it
 * waits only for loads already started, and a face starts loading once the
 * page is laid out, which a busy machine may not have done yet. The line under
 * a card's name was drawn in a fallback face that way (#2476). Kept as text,
 * like `FIT_NAME`, so a test can run it without a browser. It is not digested:
 * it decides when a picture is drawn, never what it looks like.
 */
export const LOAD_FONTS = `(async () => {
  const missing = []
  for (const element of document.querySelectorAll('body *')) {
    const text = [...element.childNodes]
      .filter((node) => node.nodeType === 3)
      .map((node) => node.data)
      .join('')
      .trim()
    if (text === '') continue
    const style = getComputedStyle(element)
    const font = [style.fontStyle, style.fontWeight, style.fontSize, style.fontFamily].join(' ')
    // A face that fails to load rejects: it is as missing as one that never came.
    const faces = await document.fonts.load(font, text).catch(() => [])
    if (faces.length === 0 || !document.fonts.check(font, text)) {
      missing.push(font + ': ' + text)
    }
  }
  return missing
})()`

/**
 * Waits until every face the page's text is set in has loaded, so no picture
 * is drawn in a fallback face (#2476).
 * @param {{ evaluate: (script: string) => Promise<unknown> }} page The tab.
 * @param {string} file The picture it holds.
 * @returns {Promise<void>} Once the faces are loaded.
 * @throws {Error} When a face is still missing: the picture is not drawn.
 */
export async function loadFonts(page, file) {
  const missing = /** @type {string[]} */ (await page.evaluate(LOAD_FONTS))
  if (missing.length > 0) {
    throw new Error(
      `${file}: a font did not load, so it would be drawn in a fallback face:\n${missing.join('\n')}`,
    )
  }
}

/**
 * Draws one picture in the tab: its page, then its fonts, then its name
 * fitted to them, then the file.
 * @param {{ setViewport: (viewport: object) => Promise<unknown>, setContent: (html: string) => Promise<unknown>, evaluate: (script: string) => Promise<unknown>, screenshot: (options: { path: string, type: 'png' }) => Promise<unknown> }} page The tab.
 * @param {Picture} picture What to draw.
 * @param {string} fonts The fonts' rules, as a style element.
 * @param {string} folder Where the site's files are (`public/`).
 * @returns {Promise<void>} Once the file is written.
 */
export async function drawPicture(page, picture, fonts, folder = PUBLIC) {
  await page.setViewport({
    width: picture.width,
    height: picture.height,
    deviceScaleFactor: SCALE,
  })
  await page.setContent(
    picture.html.replace('<style>', () => `${fonts}<style>`),
  )
  await loadFonts(page, picture.file)
  await page.evaluate(FIT_NAME)
  const file = path.join(folder, picture.file)
  mkdirSync(path.dirname(file), { recursive: true })
  await page.screenshot({ path: file, type: 'png' })
}

/**
 * Draws the pictures with one Chrome tab.
 * @param {Picture[]} pictures What to draw.
 * @returns {Promise<void>} Once every file is written.
 */
async function draw(pictures) {
  const { launch } = await import('puppeteer-core')
  const fonts = `<style>${fontFaces()}</style>`
  await using browser = await launch({ executablePath: chromePath() })
  const page = await browser.newPage()
  for (const [index, picture] of pictures.entries()) {
    await drawPicture(page, picture, fonts)
    if ((index + 1) % 100 === 0) {
      process.stdout.write(`${index + 1}/${pictures.length}\n`)
    }
  }
}

/**
 * The command: draw what changed, delete what is gone, write the manifest.
 * @returns {Promise<void>} Once done.
 */
async function main() {
  const pictures = await picturesOf()
  const { draw: todo, orphans } = workOf(
    pictures,
    readManifest(),
    publishedPictures(),
  )
  await draw(todo)
  for (const file of orphans) {
    rmSync(path.join(PUBLIC, file))
  }
  const manifest = Object.fromEntries(
    pictures.map((picture) => [picture.file, picture.hash]),
  )
  writeFileSync(MANIFEST, `${JSON.stringify(manifest, null, 2)}\n`)
  process.stdout.write(
    `drew ${todo.length}, deleted ${orphans.length}, ${pictures.length} pictures in all\n`,
  )
}

if (isMain(import.meta)) {
  await main()
}
