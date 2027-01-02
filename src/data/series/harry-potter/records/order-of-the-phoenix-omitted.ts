import type { PlaceDossier } from '~/data/types'

import { NOT_SHOWN, type PotterSaga, type PotterVocabulary } from './saga'

/**
 * What the fifth story already names and the earlier issues left out, filed
 * with the sixth (#2852): in its module they would open its heading there. Gates
 * and what is still open: docs/content-provenance/harry-potter-sixth-story.md.
 */
export const orderOfThePhoenixOmitted: Pick<
  PotterSaga,
  'dossiers' | 'entries'
> = {
  entries: [
    // Books: Fred says its name and address as the twins leave Hogwarts in the fifth (quoted); Harry first visits it in the sixth, at 138. Films: the visit in the sixth.
    {
      id: 'weasleys-wizard-wheezes',
      kind: 'place',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 123,
      revealedAtFilm: 6,
      untold: NOT_SHOWN.untold,
      name: { en: 'Weasleys’ Wizard Wheezes', it: 'Tiri Vispi Weasley' },
      summary: {
        en: 'The joke shop of Fred and George Weasley, in Diagon Alley.',
        it: 'Il negozio di scherzi di Fred e George Weasley, a Diagon Alley.',
      },
      visual: { art: 'weasleys-wizard-wheezes', tint: 'magenta' },
    },
  ],
  dossiers: {},
}

export const ORDER_OF_THE_PHOENIX_OMITTED_PLACES: Record<
  string,
  PlaceDossier<PotterVocabulary>
> = {
  'weasleys-wizard-wheezes': {
    form: 'shop',
    region: 'london',
    landmark: {
      en: 'The jokes that Fred and George invent',
      it: 'Gli scherzi inventati da Fred e George',
    },
    log: {
      en: 'Fred and George leave Hogwarts before the end of their last year to run it.',
      it: 'Fred e George lasciano Hogwarts prima della fine dell’ultimo anno per dedicarsi al negozio.',
    },
    filedHere: ['verity'],
  },
}
