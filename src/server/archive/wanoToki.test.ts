import { describe, expect, it } from 'vitest'

import { sidesOf } from '~/test/gates'
import { loadedSeries } from '~/test/series'

import { characterPage } from './pages.server'
import { readerFor } from './reader.server'

const { archive } = loadedSeries('one-piece')

/** Where Toki's record opens; her log is read in full from here on. */
const TOKI = { chapter: 966, episode: 963 }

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
})
