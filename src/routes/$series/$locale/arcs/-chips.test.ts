import { describe, expect, it } from 'vitest'

import type { Locale } from '~/i18n/locales'
import type { Bookmark } from '~/lib/progress/episode'
import type { ArcView } from '~/lib/view/arcs'
import type { StageChip } from '~/routes/$series/$locale/-stage'
import { arcPage } from '~/server/archive/arcs.server'
import { readerFor } from '~/server/archive/reader.server'
import { translatorOf } from '~/server/copy.server'
import { loadedSeries } from '~/test/series'

import { arcChips } from './-chips'

/** A reader of one unit at one point, in one language. */
interface ChipReader {
  bookmark: NonNullable<Bookmark>
  locale: Locale
}

/** The chips of an arc's page, open for a reader of one unit. */
function chipsOf(
  slug: string,
  id: string,
  { bookmark, locale }: ChipReader,
): StageChip[] {
  const { archive } = loadedSeries(slug)
  const slot = arcPage(id, readerFor(archive, bookmark, locale))?.detail.slot
  if (slot?.open !== true) {
    throw new Error(`${id} is not open`)
  }
  const record: ArcView = slot.record
  return arcChips(translatorOf(archive.series, locale), record, {
    mode: bookmark.mode,
    series: archive.series,
  })
}

describe('the chips under an open arc’s name', () => {
  it('name a saga of several arcs in the accent ink, then the span', () => {
    expect(
      chipsOf('one-piece', 'enies-lobby-arc', {
        bookmark: { mode: 'episode', episode: 400 },
        locale: 'en',
      }),
    ).toStrictEqual([
      { accent: true, label: 'Water Seven Saga' },
      { label: 'Episodes 264–312' },
    ])
  })

  it('leave out a saga that is the arc alone, the span in the accent (#2001)', () => {
    expect(
      chipsOf('hunter-x-hunter', 'heavens-arena-arc', {
        bookmark: { mode: 'chapter', chapter: 100 },
        locale: 'it',
      }),
    ).toStrictEqual([{ accent: true, label: 'Capitoli 44–63' }])
  })
})
