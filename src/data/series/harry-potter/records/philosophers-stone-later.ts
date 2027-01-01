import { NOT_SHOWN, type PotterSaga } from './saga'

/**
 * The records of the third story (#2734) that the first one already names or shows:
 * in the third story’s module they would open its heading there. Gates and what
 * is still open: docs/content-provenance/harry-potter-third-story.md.
 */
export const philosophersStoneLater: Pick<PotterSaga, 'dossiers' | 'entries'> =
  {
    entries: [
      // Books: Hagrid says who lent him the motorbike. Films: no naming found in the first one; the news in the third. Show: the wiki lists his motorbike in episode 1, and no page read has his name said.
      {
        id: 'sirius-black',
        kind: 'character',
        revealedAtEpisode: NOT_SHOWN.episode,
        revealedAtChapter: 1,
        revealedAtFilm: 3,
        untold: NOT_SHOWN.untold,
        name: { en: 'Sirius Black', it: 'Sirius Black' },
        summary: {
          en: 'A wizard known to other wizards by name.',
          it: 'Un mago che gli altri maghi conoscono di nome.',
        },
        visual: { art: 'sirius-black', tint: 'ice' },
      },
    ],
    dossiers: {
      'sirius-black': {
        role: [
          {
            ...NOT_SHOWN,
            chapter: 1,
            film: 3,
            value: { en: 'Wizard', it: 'Mago' },
          },
          {
            ...NOT_SHOWN,
            chapter: 1,
            value: {
              en: 'Owner of a flying motorbike',
              it: 'Proprietario di una motocicletta volante',
            },
          },
          {
            ...NOT_SHOWN,
            chapter: 38,
            film: 3,
            value: {
              en: 'Prisoner escaped from Azkaban',
              it: 'Prigioniero evaso da Azkaban',
            },
          },
          {
            ...NOT_SHOWN,
            chapter: 45,
            film: 3,
            value: {
              en: 'Harry’s godfather, escaped from Azkaban',
              it: 'Padrino di Harry, evaso da Azkaban',
            },
          },
          {
            ...NOT_SHOWN,
            chapter: 54,
            film: 3,
            value: {
              en: 'Harry’s godfather, wanted for crimes he did not commit',
              it: 'Padrino di Harry, ricercato per delitti che non ha commesso',
            },
          },
        ],
        affiliation: [
          {
            ...NOT_SHOWN,
            chapter: 1,
            film: 3,
            value: { en: 'None known', it: 'Nessuna nota' },
          },
        ],
        log: {
          en: 'He is still young when Lord Voldemort kills Harry’s parents.',
          it: 'È ancora giovane quando Lord Voldemort uccide i genitori di Harry.',
        },
        status: [{ ...NOT_SHOWN, chapter: 1, film: 3, value: 'alive' }],
      },
    },
  }
