import type { PlaceDossier } from '~/data/types'

import { NOT_SHOWN, type PotterSaga, type PotterVocabulary } from './saga'

/**
 * What the fourth story already names and the earlier issues left out, filed
 * with the fifth (#2810): in its module they would open its heading there. Gates
 * and what is still open: docs/content-provenance/harry-potter-fifth-story.md.
 */
export const gobletOfFireOmitted: Pick<PotterSaga, 'dossiers' | 'entries'> = {
  entries: [
    // Books: Fudge speaks of a gift to the hospital in the fourth. Films: no naming found. Show: the wiki lists a mention in episode 1, and one in a book in episode 2.
    {
      id: 'st-mungos',
      kind: 'place',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 65,
      untold: NOT_SHOWN.untold,
      name: { en: 'St Mungo’s Hospital', it: 'Ospedale San Mungo' },
      summary: {
        en: 'A hospital for witches and wizards.',
        it: 'Un ospedale per streghe e maghi.',
      },
      visual: { art: 'st-mungos', tint: 'green' },
    },
  ],
  dossiers: {},
}

export const GOBLET_OF_FIRE_OMITTED_PLACES: Record<
  string,
  PlaceDossier<PotterVocabulary>
> = {
  'st-mungos': {
    form: 'hospital',
    region: 'elsewhere',
    landmark: { en: 'The wards', it: 'I reparti' },
    log: {
      en: 'It treats the illnesses and wounds that magic causes.',
      it: 'Cura le malattie e le ferite causate dalla magia.',
    },
    filedHere: [
      'dai-llewellyn',
      'hippocrates-smethwyck',
      'augustus-pye',
      'urquhart-rackharrow',
      'janus-thickey',
      'agnes',
    ],
  },
}
