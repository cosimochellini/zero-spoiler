import type { PlaceDossier } from '~/data/types'

import { NOT_SHOWN, type PotterSaga, type PotterVocabulary } from './saga'

/**
 * What the first story already names and the earlier issues left out, filed with
 * the fourth (#2779): in its module they would open its heading there. Gates and
 * what is still open: docs/content-provenance/harry-potter-fourth-story.md.
 */
export const philosophersStoneOverlooked: Pick<
  PotterSaga,
  'dossiers' | 'entries'
> = {
  entries: [
    // Books: Hagrid tells Harry about it on the way to London (quoted). Films: the wiki lists a mention in the first one.
    {
      id: 'ministry-of-magic',
      kind: 'place',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 5,
      revealedAtFilm: 1,
      untold: NOT_SHOWN.untold,
      name: { en: 'Ministry of Magic', it: 'Ministero della Magia' },
      summary: {
        en: 'The government of the wizards in Britain.',
        it: 'Il governo dei maghi in Gran Bretagna.',
      },
      visual: { art: 'ministry-of-magic', tint: 'ice' },
    },
  ],
  dossiers: {},
}

export const PHILOSOPHERS_STONE_OVERLOOKED_PLACES: Record<
  string,
  PlaceDossier<PotterVocabulary>
> = {
  'ministry-of-magic': {
    form: 'ministry',
    region: 'elsewhere',
    landmark: { en: 'The offices', it: 'Gli uffici' },
    log: {
      en: 'Its main job is to keep people without magic from finding out about witches and wizards.',
      it: 'Il suo compito principale è nascondere streghe e maghi a chi non ha poteri magici.',
    },
    filedHere: [],
  },
}
