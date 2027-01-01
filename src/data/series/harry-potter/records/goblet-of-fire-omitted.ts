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
    // Books: Mr Weasley names it at the World Cup, as Bode and Croaker walk past. Films: Crouch names it at Karkaroff’s hearing in the fourth (quoted).
    {
      id: 'department-of-mysteries',
      kind: 'place',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 64,
      revealedAtFilm: 4,
      untold: NOT_SHOWN.untold,
      name: { en: 'Department of Mysteries', it: 'Ufficio Misteri' },
      summary: {
        en: 'A department of the Ministry of Magic. Its work is secret.',
        it: 'Un ufficio del Ministero della Magia. Il suo lavoro è segreto.',
      },
      visual: { art: 'department-of-mysteries', tint: 'violet' },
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
  'department-of-mysteries': {
    form: 'ministry',
    region: 'elsewhere',
    landmark: { en: 'The secret work', it: 'Il lavoro segreto' },
    log: {
      en: 'Even Mr Weasley, who works at the Ministry, does not know what they do here.',
      it: 'Nemmeno il signor Weasley, che lavora al Ministero, sa che cosa si fa qui.',
    },
    filedHere: [],
  },
}
