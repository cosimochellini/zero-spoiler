import { describe, expect, it } from 'vitest'

import { recordIn, sidesOf } from '~/test/gates'
import { loadedSeries } from '~/test/series'

import { fruitPage } from './fruitPage.server'
import { characterPage } from './pages.server'
import { readerFor } from './reader.server'

const { archive } = loadedSeries('one-piece')

/** Where Toki's record opens; her log is read in full from here on. */
const TOKI = { chapter: 966, episode: 963 }

/** She tells her age and where her parents came from: ep 964, ch 964-965. */
const PAST = { chapter: 966, episode: 964 }

describe('Toki’s dossier', () => {
  // The country turns against Oden after his dance (970 / 969). #2234.
  it.each(sidesOf(TOKI, archive.series))(
    'opens at $unit $gate without what follows Oden’s dance',
    ({ reached }) => {
      const logIn = (locale: 'en' | 'it'): null | string | undefined =>
        characterPage('kozuki-toki', readerFor(archive, reached, locale))
          ?.detail.log

      expect(logIn('en')).toContain('the daimyo of Kuri.')
      expect(logIn('en')).not.toMatch(/turns against|stays with him/u)
      expect(logIn('it')).toContain('il daimyo di Kuri.')
      expect(logIn('it')).not.toMatch(/rivolta contro|resta con lui/u)
    },
  )

  // Episode 964 tells both; she reaches Wano only later, with her family.
  it.each(sidesOf(TOKI, archive.series))(
    'opens at $unit $gate without her age, her parents or a lone arrival',
    ({ reached }) => {
      const reader = readerFor(archive, reached, 'en')
      const log = characterPage('kozuki-toki', reader)?.detail.log

      expect(log).not.toMatch(/eight hundred|parents|alone/u)
    },
  )

  it('dates her origin where she tells it', () => {
    const origin = archive.datedOf(recordIn(archive, 'kozuki-toki'), 'origin')

    expect(
      origin.map(({ gate, value }) => ({ gate, en: value.en })),
    ).toStrictEqual([
      {
        gate: {
          revealedAtEpisode: PAST.episode,
          revealedAtChapter: PAST.chapter,
        },
        en: 'Eight hundred years ago, parents from Wano Country',
      },
    ])
  })

  // Her eight hundred years come at 964, after the fruit opens with her. #2234.
  it.each(sidesOf(TOKI, archive.series))(
    'opens her fruit at $unit $gate without the centuries it carried her',
    ({ reached }) => {
      const pageIn = (locale: 'en' | 'it'): string =>
        JSON.stringify(
          fruitPage('time-time-fruit', readerFor(archive, reached, locale)),
        )

      expect(pageIn('en')).toContain('forward in time, even by years')
      expect(pageIn('en')).not.toMatch(/centur/u)
      expect(pageIn('it')).toContain('avanti nel tempo, anche di anni')
      expect(pageIn('it')).not.toMatch(/secol/u)
    },
  )
})
