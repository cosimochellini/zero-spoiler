import { describe, expect, it } from 'vitest'

import { waterSeven } from '~/data/series/one-piece/records/water-seven'
import { gateCases, opened, recordIds, recordIn } from '~/test/gates'
import { ONE_PIECE_LOADED } from '~/test/series'

import { drawingsFor } from './pages.server'
import { readerFor } from './reader.server'

const { archive } = ONE_PIECE_LOADED

// Filed gates checked against the One Piece Wiki's first appearances.
// A name or the facts on the record can come later than the first appearance.
const RECORDS = [
  { id: 'foxy', episode: 208, chapter: 307 },
  { id: 'porche', episode: 208, chapter: 315 },
  { id: 'hamburg', episode: 208, chapter: 315 },
  { id: 'tonjit', episode: 207, chapter: 305 },
  { id: 'long-ring-long-land', episode: 207, chapter: 305 },
  { id: 'itomimizu', episode: 209, chapter: 307 },
  { id: 'pickles', episode: 210, chapter: 309 },
  { id: 'big-pan', episode: 210, chapter: 315 },
  { id: 'kuzan', episode: 227, chapter: 321 },
  { id: 'yokozuna', episode: 229, chapter: 323 },
  { id: 'water-seven', episode: 229, chapter: 323 },
  { id: 'puffing-tom', episode: 229, chapter: 323 },
  { id: 'iceburg', episode: 230, chapter: 327 },
  { id: 'paulie', episode: 232, chapter: 326 },
  { id: 'kokoro', episode: 229, chapter: 323 },
  { id: 'chimney', episode: 229, chapter: 323 },
  { id: 'kaku', episode: 231, chapter: 326 },
  { id: 'rob-lucci', episode: 230, chapter: 326 },
  { id: 'kalifa', episode: 230, chapter: 327 },
  { id: 'blueno', episode: 240, chapter: 339 },
  { id: 'hattori', episode: 232, chapter: 327 },
  { id: 'kiwi-and-mozu', episode: 265, chapter: 377 },
  { id: 'zambai', episode: 266, chapter: 378 },
  { id: 'peepley-lulu', episode: 233, chapter: 328 },
  { id: 'corgi', episode: 234, chapter: 331 },
  { id: 'franky', episode: 235, chapter: 329 },
  { id: 'tilestone', episode: 238, chapter: 337 },
  { id: 'tom', episode: 248, chapter: 357 },
  { id: 'spandam', episode: 249, chapter: 360 },
  { id: 'jerry', episode: 253, chapter: 362 },
  { id: 'wanze', episode: 258, chapter: 369 },
  { id: 'nero', episode: 259, chapter: 370 },
  { id: 't-bone', episode: 261, chapter: 371 },
  { id: 'jabra', episode: 264, chapter: 385 },
  { id: 'kumadori', episode: 264, chapter: 385 },
  { id: 'fukurou', episode: 264, chapter: 385 },
  { id: 'sodom-and-gomorrah', episode: 264, chapter: 383 },
  { id: 'enies-lobby', episode: 264, chapter: 376 },
  { id: 'oimo-and-kashi', episode: 265, chapter: 385 },
  { id: 'baskerville', episode: 267, chapter: 380 },
  { id: 'jaguar-d-saul', episode: 275, chapter: 392 },
  { id: 'clover', episode: 275, chapter: 392 },
  { id: 'spandine', episode: 276, chapter: 394 },
  { id: 'nico-olvia', episode: 276, chapter: 393 },
  { id: 'funkfreed', episode: 285, chapter: 400 },
  { id: 'monkey-d-garp', episode: 313, chapter: 431 },
  { id: 'thousand-sunny', episode: 324, chapter: 439 },
  { id: 'thatch', episode: 325, chapter: 440 },
]

describe('the Water Seven saga', () => {
  it('files exactly these records', () => {
    expect(recordIds(waterSeven.entries)).toStrictEqual(recordIds(RECORDS))
  })

  it.each(gateCases(RECORDS, archive.series))(
    'opens $id and its drawing at $unit $gate in $locale, never before',
    ({ id, before, reached, locale }) => {
      expect(opened(id, readerFor(archive, before, locale))).toBe(false)
      expect(opened(id, readerFor(archive, reached, locale))).toBe(true)
    },
  )

  it.each([
    { mode: 'episode', frozen: 278, before: 1096, books: 1097 },
    { mode: 'chapter', frozen: 397, before: 1065, books: 1066 },
  ] as const)(
    'draws Saul in the ice until $mode $books puts his hat on Ohara’s books',
    ({ before, books, frozen, mode }) => {
      const [first, ice, last, saved] = [frozen - 1, frozen, before, books].map(
        (at) => {
          const bookmark =
            mode === 'episode' ? { mode, episode: at } : { mode, chapter: at }
          return drawingsFor(
            ['jaguar-d-saul'],
            readerFor(archive, bookmark, 'en'),
          )['jaguar-d-saul']
        },
      )

      expect(ice).toBeDefined()
      expect(ice).not.toStrictEqual(first)
      expect(last).toStrictEqual(ice)
      expect(saved).toBeDefined()
      expect(saved).not.toStrictEqual(ice)
    },
  )

  // #2344: the records that moved would have carried these stories with them.
  it.each([
    ['monkey-d-luffy', 'One step higher', 273, 388],
    ['yokozuna', 'In front of the courthouse', 274, 390],
    ['peepley-lulu', 'Four names', 256, 366],
    ['sodom-and-gomorrah', 'Go on without me', 270, 383],
    ['sodom-and-gomorrah', 'As far as the courthouse', 272, 385],
    ['baskerville', 'Guilty', 274, 390],
  ])(
    'opens %s’s “%s” at episode %i and chapter %i',
    (...[id, title, revealedAtEpisode, revealedAtChapter]) => {
      const story = archive
        .datedOf(recordIn(archive, id), 'chronicle')
        .find(({ value }) => value.title.en === title)

      expect(story?.gate).toStrictEqual({
        revealedAtEpisode,
        revealedAtChapter,
      })
    },
  )

  // #2344: only the databook gives them one.
  it.each(['iceburg', 'paulie', 'kiwi-and-mozu', 'zambai'])(
    'gives %s no birthplace',
    (id) => {
      expect(archive.datedOf(recordIn(archive, id), 'origin')).toHaveLength(0)
    },
  )
})
