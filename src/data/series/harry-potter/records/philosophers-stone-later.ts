import type { PlaceDossier } from '~/data/types'

import { gobletReturningLaterRelationships } from './goblet-of-fire-returning-later.relationships'
import { gobletOfFireChronicles } from './goblet-of-fire.chronicle'
import { princeReturningLaterRelationships } from './half-blood-prince-returning-later.relationships'
import { phoenixReturningLaterRelationships } from './order-of-the-phoenix-returning-later.relationships'
import { orderOfThePhoenixChronicles } from './order-of-the-phoenix.chronicle'
import { azkabanCreatureRelationships } from './prisoner-of-azkaban-creatures.relationships'
import { azkabanWorldRelationships } from './prisoner-of-azkaban-wizarding-world.relationships'
import { prisonerOfAzkabanChronicles } from './prisoner-of-azkaban.chronicle'
import { NOT_SHOWN, type PotterSaga, type PotterVocabulary } from './saga'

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
      // Books: Vernon thinks of calling her to look after Harry. Films: Vernon reads her postcard aloud in the first one. Show: no page read lists her.
      {
        id: 'aunt-marge',
        kind: 'character',
        revealedAtEpisode: NOT_SHOWN.episode,
        revealedAtChapter: 2,
        revealedAtFilm: 1,
        untold: NOT_SHOWN.untold,
        name: { en: 'Aunt Marge', it: 'Zia Marge' },
        summary: {
          en: 'A relative of the Dursleys.',
          it: 'Una parente dei Dursley.',
        },
        visual: { art: 'aunt-marge', tint: 'magenta' },
        // “Aunt” is an ordinary word: Petunia is an aunt too.
        shortNames: { drop: ['Aunt'] },
      },
      // Books: Hagrid calls him by name at the bar. Films: in the cast of the first one. Show: in the cast of episode 1; it waits for the pub, in episode 2.
      {
        id: 'tom-the-barman',
        kind: 'character',
        revealedAtEpisode: 2,
        revealedAtChapter: 5,
        revealedAtFilm: 1,
        name: { en: 'Tom', it: 'Tom' },
        summary: {
          en: 'The barman of a wizards’ pub in London.',
          it: 'Il barista di un pub di maghi a Londra.',
        },
        visual: { art: 'tom-the-barman', tint: 'sand' },
      },
      // Books: printed on the list of school books. Films: no naming found. Show: the wiki lists her name on a cover in episode 2, which may not be readable.
      {
        id: 'bathilda-bagshot',
        kind: 'character',
        revealedAtEpisode: NOT_SHOWN.episode,
        revealedAtChapter: 5,
        untold: NOT_SHOWN.untold,
        name: { en: 'Bathilda Bagshot', it: 'Bathilda Bath' },
        summary: {
          en: 'The author of a book on the history of magic.',
          it: 'L’autrice di un libro sulla storia della magia.',
        },
        visual: { art: 'bathilda-bagshot', tint: 'wine' },
      },
      // Books: Neville calls him when he finds him. Films: the same journey. Show: the same search in episode 2.
      {
        id: 'trevor',
        kind: 'character',
        revealedAtEpisode: 2,
        revealedAtChapter: 6,
        revealedAtFilm: 1,
        name: { en: 'Trevor', it: 'Oscar' },
        summary: {
          en: 'The toad that belongs to Neville Longbottom.',
          it: 'Il rospo di Neville Paciock.',
        },
        visual: { art: 'trevor', tint: 'green' },
      },
      // Books: the first-years cross it. Films and show: the same crossing. A plain description, not a name anyone says.
      {
        id: 'hogwarts-lake',
        kind: 'place',
        revealedAtEpisode: 2,
        revealedAtChapter: 6,
        revealedAtFilm: 1,
        name: { en: 'Hogwarts lake', it: 'Lago di Hogwarts' },
        summary: {
          en: 'The large lake below the castle.',
          it: 'Il grande lago sotto il castello.',
        },
        visual: { art: 'hogwarts-lake', tint: 'blue' },
      },
    ],
    dossiers: {
      'sirius-black': {
        chronicle: [
          ...prisonerOfAzkabanChronicles['sirius-black'],
          ...gobletOfFireChronicles['sirius-black'],
          ...orderOfThePhoenixChronicles['sirius-black'],
        ],
        relationships: [
          ...azkabanWorldRelationships['sirius-black'],
          ...gobletReturningLaterRelationships['sirius-black'],
          ...phoenixReturningLaterRelationships['sirius-black'],
          ...princeReturningLaterRelationships['sirius-black'],
        ],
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
          {
            ...NOT_SHOWN,
            chapter: 98,
            film: 5,
            value: {
              en: 'Harry’s godfather, and a member of the Order of the Phoenix',
              it: 'Padrino di Harry e membro dell’Ordine della Fenice',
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
          {
            ...NOT_SHOWN,
            chapter: 98,
            film: 5,
            value: {
              en: 'The Order of the Phoenix',
              it: 'Ordine della Fenice',
            },
          },
        ],
        log: {
          en: 'He is still young when Lord Voldemort kills Harry’s parents.',
          it: 'È ancora giovane quando Lord Voldemort uccide i genitori di Harry.',
        },
        status: [
          { ...NOT_SHOWN, chapter: 1, film: 3, value: 'alive' },
          { ...NOT_SHOWN, chapter: 129, film: 5, value: 'deceased' },
        ],
      },
      'aunt-marge': {
        chronicle: prisonerOfAzkabanChronicles['aunt-marge'],
        relationships: azkabanWorldRelationships['aunt-marge'],
        role: [
          {
            ...NOT_SHOWN,
            chapter: 2,
            film: 1,
            value: {
              en: 'Relative of the Dursleys',
              it: 'Parente dei Dursley',
            },
          },
          {
            ...NOT_SHOWN,
            chapter: 3,
            film: 3,
            value: {
              en: 'Vernon Dursley’s sister',
              it: 'Sorella di Vernon Dursley',
            },
          },
        ],
        affiliation: [
          {
            ...NOT_SHOWN,
            chapter: 2,
            film: 1,
            value: { en: 'The Dursley family', it: 'Famiglia Dursley' },
          },
        ],
        log: {
          en: 'She does not live with the Dursleys, but she keeps in touch with them.',
          it: 'Non vive con i Dursley, ma si tiene in contatto con loro.',
        },
        status: [{ ...NOT_SHOWN, chapter: 2, film: 1, value: 'alive' }],
      },
      'tom-the-barman': {
        chronicle: prisonerOfAzkabanChronicles['tom-the-barman'],
        relationships: azkabanWorldRelationships['tom-the-barman'],
        role: [
          {
            episode: 2,
            chapter: 5,
            film: 1,
            value: {
              en: 'Barman of the Leaky Cauldron',
              it: 'Barista del Paiolo Magico',
            },
          },
          {
            ...NOT_SHOWN,
            chapter: 38,
            film: 3,
            value: {
              en: 'Landlord of the Leaky Cauldron',
              it: 'Proprietario del Paiolo Magico',
            },
          },
        ],
        affiliation: [
          {
            episode: 2,
            chapter: 5,
            film: 1,
            value: { en: 'The Leaky Cauldron', it: 'Il Paiolo Magico' },
          },
        ],
        log: {
          en: 'He greets Hagrid at the bar and recognises Harry.',
          it: 'Saluta Hagrid al bancone e riconosce Harry.',
        },
        status: [{ episode: 2, chapter: 5, film: 1, value: 'alive' }],
      },
      'bathilda-bagshot': {
        chronicle: prisonerOfAzkabanChronicles['bathilda-bagshot'],
        role: { en: 'Author', it: 'Scrittrice' },
        affiliation: [
          {
            ...NOT_SHOWN,
            chapter: 5,
            value: { en: 'None known', it: 'Nessuna nota' },
          },
        ],
        log: {
          en: 'Hogwarts first-years have to buy her book.',
          it: 'Gli studenti del primo anno di Hogwarts devono comprare il suo libro.',
        },
        status: [{ ...NOT_SHOWN, chapter: 5, value: 'unknown' }],
      },
      'trevor': {
        chronicle: prisonerOfAzkabanChronicles.trevor,
        relationships: azkabanCreatureRelationships.trevor,
        role: { en: 'Neville’s toad', it: 'Rospo di Neville' },
        affiliation: [
          {
            episode: 2,
            chapter: 6,
            film: 1,
            value: { en: 'Neville Longbottom', it: 'Neville Paciock' },
          },
        ],
        log: {
          en: 'He gets lost on the train to Hogwarts, and Hermione helps to look for him.',
          it: 'Si perde sul treno per Hogwarts, e Hermione aiuta a cercarlo.',
        },
        status: [{ episode: 2, chapter: 6, film: 1, value: 'alive' }],
      },
    },
  }

export const PHILOSOPHERS_STONE_LATER_PLACES: Record<
  string,
  PlaceDossier<PotterVocabulary>
> = {
  'hogwarts-lake': {
    form: 'lake',
    region: 'school-grounds',
    landmark: {
      en: 'The castle above the water',
      it: 'Il castello sopra l’acqua',
    },
    log: {
      en: 'New students cross it in small boats on their first evening.',
      it: 'I nuovi studenti lo attraversano su piccole barche la prima sera.',
    },
    filedHere: [],
  },
}
