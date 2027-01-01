import type { PlaceDossier } from '~/data/types'

import { gobletHogwartsRelationships } from './goblet-of-fire-hogwarts.relationships'
import { gobletLastRelationships } from './goblet-of-fire-last.relationships'
import { gobletOfFireChronicles } from './goblet-of-fire.chronicle'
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
    // Books: Harry says its name to Hermione in the first one (quoted). Films: the wiki lists it as mentioned in the first and the third.
    {
      id: 'owlery',
      kind: 'place',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 16,
      revealedAtFilm: 3,
      untold: NOT_SHOWN.untold,
      name: { en: 'Owlery', it: 'Guferia' },
      summary: {
        en: 'The place at Hogwarts where the owls live.',
        it: 'Il posto di Hogwarts dove vivono i gufi.',
      },
      visual: { art: 'owlery', tint: 'ocher' },
    },
    // Books: chapter 16 of the first one. Films: no naming found.
    {
      id: 'giant-squid',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 16,
      untold: NOT_SHOWN.untold,
      name: { en: 'The giant squid', it: 'La piovra gigante' },
      summary: {
        en: 'A giant squid that lives in the Hogwarts lake.',
        it: 'Una piovra gigante che vive nel lago di Hogwarts.',
      },
      visual: { art: 'giant-squid', tint: 'flamingo' },
    },
    // Books: she breaks her leg and cannot take Harry on Dudley’s birthday. Films: no naming found. Show: the wiki lists a mention in episode 1.
    {
      id: 'mrs-figg',
      kind: 'character',
      revealedAtEpisode: 1,
      revealedAtChapter: 2,
      name: { en: 'Mrs Figg', it: 'Signora Figg' },
      summary: {
        en: 'An old neighbour of the Dursleys who has many cats.',
        it: 'Un’anziana vicina dei Dursley che ha molti gatti.',
      },
      visual: { art: 'mrs-figg', tint: 'magenta' },
    },
  ],
  dossiers: {
    'giant-squid': {
      chronicle: gobletOfFireChronicles['giant-squid'],
      relationships: gobletHogwartsRelationships['giant-squid'],
      role: { en: 'Creature of the lake', it: 'Creatura del lago' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 16,
          value: { en: 'Hogwarts lake', it: 'Lago di Hogwarts' },
        },
      ],
      log: {
        en: 'Fred, George and Lee Jordan spend an afternoon tickling its tentacles.',
        it: 'Fred, George e Lee Jordan passano un pomeriggio a farle il solletico ai tentacoli.',
      },
      status: [{ ...NOT_SHOWN, chapter: 16, value: 'alive' }],
    },
    'mrs-figg': {
      chronicle: gobletOfFireChronicles['mrs-figg'],
      relationships: gobletLastRelationships['mrs-figg'],
      role: { en: 'Neighbour of the Dursleys', it: 'Vicina dei Dursley' },
      affiliation: [
        {
          episode: 1,
          chapter: 2,
          value: { en: 'None known', it: 'Nessuna nota' },
        },
      ],
      log: {
        en: 'She looks after Harry when the Dursleys go out, and shows him photographs of her cats.',
        it: 'Bada a Harry quando i Dursley escono, e gli mostra le fotografie dei suoi gatti.',
      },
      status: [{ episode: 1, chapter: 2, value: 'alive' }],
    },
  },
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
  'owlery': {
    form: 'room',
    region: 'school-grounds',
    landmark: {
      en: 'The owls of the school and of the students',
      it: 'I gufi della scuola e degli studenti',
    },
    log: {
      en: 'Harry tells Hermione to go there and send an owl to Dumbledore.',
      it: 'Harry dice a Hermione di andarci e di mandare un gufo a Silente.',
    },
    filedHere: [],
  },
}
