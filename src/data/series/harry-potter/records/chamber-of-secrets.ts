import { chamberOfSecretsCreatures } from './chamber-of-secrets-creatures'
import { chamberOfSecretsHogwarts } from './chamber-of-secrets-hogwarts'
import { chamberOfSecretsLater } from './chamber-of-secrets-later'
import { chamberOfSecretsOmitted } from './chamber-of-secrets-omitted'
import { chamberOfSecretsStudents } from './chamber-of-secrets-students'
import { chamberOfSecretsWizardingWorld } from './chamber-of-secrets-wizarding-world'
import { wizardingWorldRelationships } from './chamber-of-secrets-wizarding-world.relationships'
import { chamberOfSecretsChronicles } from './chamber-of-secrets.chronicle'
import { gobletReturningLaterRelationships } from './goblet-of-fire-returning-later.relationships'
import { gobletOfFireChronicles } from './goblet-of-fire.chronicle'
import { princeReturningLaterRelationships } from './half-blood-prince-returning-later.relationships'
import { phoenixReturningLaterRelationships } from './order-of-the-phoenix-returning-later.relationships'
import { orderOfThePhoenixChronicles } from './order-of-the-phoenix.chronicle'
import { NOT_SHOWN, type PotterSaga } from './saga'

/**
 * The second story: book 2 (chapters 18 to 35) and film 2. The show has not
 * told it, so each record is `NOT_SHOWN`, unless one of the show's episodes
 * already names it. A record the first story names is filed with that story,
 * in `philosophers-stone.ts`: here it would open this story's heading there.
 * The points are the Harry Potter Wiki's, listed with what is still open in
 * `docs/content-provenance/harry-potter-second-story.md`.
 */
export const chamberOfSecrets: PotterSaga = {
  name: { en: 'The Chamber of Secrets', it: 'La camera dei segreti' },
  heading: {
    id: 'the-chamber-of-secrets',
    summary: {
      en: 'The second story: the second book and the second film.',
      it: 'La seconda storia: il secondo libro e il secondo film.',
    },
    visual: { art: 'the-chamber-of-secrets', tint: 'yellow' },
  },
  entries: [
    // Books: he gives Harry his name in the bedroom. Films: the same scene.
    {
      id: 'dobby',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 19,
      revealedAtFilm: 2,
      untold: NOT_SHOWN.untold,
      name: { en: 'Dobby', it: 'Dobby' },
      summary: {
        en: 'A house-elf who comes to warn Harry.',
        it: 'Un elfo domestico che viene ad avvertire Harry.',
      },
      visual: { art: 'dobby', tint: 'green' },
    },
    // Books: his name is printed on a book of Molly's. Films: he signs his books.
    {
      id: 'gilderoy-lockhart',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 20,
      revealedAtFilm: 2,
      untold: NOT_SHOWN.untold,
      name: { en: 'Gilderoy Lockhart', it: 'Gilderoy Allock' },
      summary: {
        en: 'A wizard who writes books.',
        it: 'Un mago che scrive libri.',
      },
      visual: { art: 'gilderoy-lockhart', tint: 'blue' },
    },
    ...chamberOfSecretsWizardingWorld.entries,
    ...chamberOfSecretsHogwarts.entries,
    ...chamberOfSecretsStudents.entries,
    ...chamberOfSecretsCreatures.entries,
    ...chamberOfSecretsLater.entries,
    ...chamberOfSecretsOmitted.entries,
  ],
  dossiers: {
    'dobby': {
      chronicle: [
        ...chamberOfSecretsChronicles.dobby,
        ...gobletOfFireChronicles.dobby,
        ...orderOfThePhoenixChronicles.dobby,
      ],
      relationships: [
        ...wizardingWorldRelationships.dobby,
        ...gobletReturningLaterRelationships.dobby,
        ...phoenixReturningLaterRelationships.dobby,
        ...princeReturningLaterRelationships.dobby,
      ],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 19,
          film: 2,
          value: { en: 'House-elf', it: 'Elfo domestico' },
        },
        {
          ...NOT_SHOWN,
          chapter: 35,
          film: 2,
          value: { en: 'Free house-elf', it: 'Elfo domestico libero' },
        },
        {
          ...NOT_SHOWN,
          chapter: 78,
          value: {
            en: 'Free house-elf who works in the Hogwarts kitchens',
            it: 'Elfo domestico libero, lavora nelle cucine di Hogwarts',
          },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 19,
          film: 2,
          value: {
            en: 'A family of wizards he does not name',
            it: 'Una famiglia di maghi di cui non fa il nome',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 35,
          film: 2,
          value: {
            en: 'None. He served the Malfoys',
            it: 'Nessuna. Serviva i Malfoy',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 78,
          value: { en: 'Hogwarts', it: 'Hogwarts' },
        },
      ],
      log: {
        en: 'Harry finds him on the bed in his own room. He asks Harry not to go back to Hogwarts.',
        it: 'Harry lo trova sul letto della propria camera. Chiede a Harry di non tornare a Hogwarts.',
      },
      status: [{ ...NOT_SHOWN, chapter: 19, film: 2, value: 'alive' }],
    },
    'gilderoy-lockhart': {
      chronicle: [
        ...chamberOfSecretsChronicles['gilderoy-lockhart'],
        ...orderOfThePhoenixChronicles['gilderoy-lockhart'],
      ],
      relationships: [
        ...wizardingWorldRelationships['gilderoy-lockhart'],
        ...phoenixReturningLaterRelationships['gilderoy-lockhart'],
      ],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 20,
          film: 2,
          value: { en: 'Author', it: 'Scrittore' },
        },
        {
          ...NOT_SHOWN,
          chapter: 21,
          film: 2,
          value: {
            en: 'Defence Against the Dark Arts teacher',
            it: 'Insegnante di Difesa contro le Arti Oscure',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 33,
          film: 2,
          value: {
            en: 'Author who took credit for what others did',
            it: 'Scrittore che si prendeva il merito delle imprese altrui',
          },
        },
        // The spell backfires at 33; that his memory is gone is told at 34.
        {
          ...NOT_SHOWN,
          chapter: 34,
          film: 2,
          value: {
            en: 'Author who took credit for what others did, and lost his memory',
            it: 'Scrittore che si prendeva il merito delle imprese altrui e ha perso la memoria',
          },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 21,
          film: 2,
          value: { en: 'Hogwarts', it: 'Hogwarts' },
        },
        {
          ...NOT_SHOWN,
          chapter: 35,
          film: 2,
          value: {
            en: 'None. He has left Hogwarts',
            it: 'Nessuna. Ha lasciato Hogwarts',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 117,
          value: {
            en: 'None. He is a patient at St Mungo’s Hospital',
            it: 'Nessuna. È ricoverato all’Ospedale San Mungo',
          },
        },
      ],
      log: {
        en: 'His picture is on the cover of one of his books.',
        it: 'C’è la sua foto sulla copertina di un suo libro.',
      },
      status: [{ ...NOT_SHOWN, chapter: 20, film: 2, value: 'alive' }],
    },
    ...chamberOfSecretsWizardingWorld.dossiers,
    ...chamberOfSecretsHogwarts.dossiers,
    ...chamberOfSecretsStudents.dossiers,
    ...chamberOfSecretsCreatures.dossiers,
    ...chamberOfSecretsLater.dossiers,
    ...chamberOfSecretsOmitted.dossiers,
  },
}
