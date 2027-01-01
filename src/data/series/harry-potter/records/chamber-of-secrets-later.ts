import type { PlaceDossier } from '~/data/types'

import { NOT_SHOWN, type PotterSaga, type PotterVocabulary } from './saga'

/**
 * The same for the second story: what it already names or shows of the third
 * (#2734). Gates and what is still open:
 * docs/content-provenance/harry-potter-third-story.md.
 */
export const chamberOfSecretsLater: Pick<PotterSaga, 'dossiers' | 'entries'> = {
  entries: [
    // Books: Hagrid says its name when the Minister comes for him. Films: the same scene in the second one (quoted).
    {
      id: 'azkaban',
      kind: 'place',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 31,
      revealedAtFilm: 2,
      untold: NOT_SHOWN.untold,
      name: { en: 'Azkaban', it: 'Azkaban' },
      summary: {
        en: 'The prison of the wizards.',
        it: 'La prigione dei maghi.',
      },
      visual: { art: 'azkaban', tint: 'ice' },
    },
  ],
  dossiers: {},
}

export const CHAMBER_OF_SECRETS_LATER_PLACES: Record<
  string,
  PlaceDossier<PotterVocabulary>
> = {
  azkaban: {
    form: 'prison',
    region: 'elsewhere',
    landmark: { en: 'The cells', it: 'Le celle' },
    log: {
      en: 'Hagrid is taken here, though nobody has proved that he did anything.',
      it: 'Hagrid viene portato qui, anche se nessuno ha provato che abbia fatto qualcosa.',
    },
    filedHere: [],
  },
}
