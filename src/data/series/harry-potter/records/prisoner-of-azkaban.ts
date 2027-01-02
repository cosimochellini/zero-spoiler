import { gobletReturningLaterRelationships } from './goblet-of-fire-returning-later.relationships'
import { gobletOfFireChronicles } from './goblet-of-fire.chronicle'
import { princeReturningLaterRelationships } from './half-blood-prince-returning-later.relationships'
import { phoenixReturningLaterRelationships } from './order-of-the-phoenix-returning-later.relationships'
import { orderOfThePhoenixChronicles } from './order-of-the-phoenix.chronicle'
import { prisonerOfAzkabanCreatures } from './prisoner-of-azkaban-creatures'
import { prisonerOfAzkabanHogwarts } from './prisoner-of-azkaban-hogwarts'
import { prisonerOfAzkabanWizardingWorld } from './prisoner-of-azkaban-wizarding-world'
import { azkabanWorldRelationships } from './prisoner-of-azkaban-wizarding-world.relationships'
import { prisonerOfAzkabanChronicles } from './prisoner-of-azkaban.chronicle'
import { NOT_SHOWN, type PotterSaga } from './saga'

/**
 * The third story: book 3 (chapters 36 to 57) and film 3. The show has not
 * told it, so each record is `NOT_SHOWN`, unless one of the show's episodes
 * already names it. A record an earlier story names is filed with that story,
 * in `philosophers-stone-later.ts` or `chamber-of-secrets-later.ts`: here it
 * would open this story's heading there. The points are the Harry Potter
 * Wiki's, listed with what is still open in
 * `docs/content-provenance/harry-potter-third-story.md`.
 */
export const prisonerOfAzkaban: PotterSaga = {
  name: { en: 'The Prisoner of Azkaban', it: 'Il prigioniero di Azkaban' },
  heading: {
    id: 'the-prisoner-of-azkaban',
    summary: {
      en: 'The third story: the third book and the third film.',
      it: 'La terza storia: il terzo libro e il terzo film.',
    },
    visual: { art: 'the-prisoner-of-azkaban', tint: 'ice' },
  },
  entries: [
    // Books: Hermione reads his name on his case. Films: the same train.
    {
      id: 'remus-lupin',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 40,
      revealedAtFilm: 3,
      untold: NOT_SHOWN.untold,
      name: { en: 'Remus Lupin', it: 'Remus Lupin' },
      summary: {
        en: 'A new teacher who travels to Hogwarts on the same train as Harry.',
        it: 'Un nuovo insegnante che va a Hogwarts sullo stesso treno di Harry.',
      },
      visual: { art: 'remus-lupin', tint: 'ocher' },
    },
    // Books: Harry’s first lesson with her. Films: the same lesson.
    {
      id: 'sybill-trelawney',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 41,
      revealedAtFilm: 3,
      untold: NOT_SHOWN.untold,
      name: { en: 'Sybill Trelawney', it: 'Sibilla Cooman' },
      summary: {
        en: 'The teacher of Divination, the art of telling the future, in Harry’s third year.',
        it: 'L’insegnante di Divinazione, l’arte di predire il futuro, al terzo anno di Harry.',
      },
      visual: { art: 'sybill-trelawney', tint: 'violet' },
    },
    ...prisonerOfAzkabanWizardingWorld.entries,
    ...prisonerOfAzkabanHogwarts.entries,
    ...prisonerOfAzkabanCreatures.entries,
  ],
  dossiers: {
    'remus-lupin': {
      chronicle: [
        ...prisonerOfAzkabanChronicles['remus-lupin'],
        ...orderOfThePhoenixChronicles['remus-lupin'],
      ],
      relationships: [
        ...azkabanWorldRelationships['remus-lupin'],
        ...phoenixReturningLaterRelationships['remus-lupin'],
        ...princeReturningLaterRelationships['remus-lupin'],
      ],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 40,
          film: 3,
          value: {
            en: 'Defence Against the Dark Arts teacher',
            it: 'Insegnante di Difesa contro le Arti Oscure',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 52,
          film: 3,
          value: {
            en: 'Defence Against the Dark Arts teacher, and a werewolf',
            it: 'Insegnante di Difesa contro le Arti Oscure e lupo mannaro',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 57,
          film: 3,
          value: {
            en: 'Former Defence Against the Dark Arts teacher, and a werewolf',
            it: 'Ex insegnante di Difesa contro le Arti Oscure e lupo mannaro',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 98,
          film: 5,
          value: {
            en: 'Member of the Order of the Phoenix, and a werewolf',
            it: 'Membro dell’Ordine della Fenice e lupo mannaro',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 148,
          value: {
            en: 'Member of the Order of the Phoenix, a spy among the werewolves',
            it: 'Membro dell’Ordine della Fenice, spia tra i lupi mannari',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 161,
          value: {
            en: 'Member of the Order of the Phoenix, and a werewolf',
            it: 'Membro dell’Ordine della Fenice e lupo mannaro',
          },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 40,
          film: 3,
          value: { en: 'Hogwarts', it: 'Hogwarts' },
        },
        {
          ...NOT_SHOWN,
          chapter: 57,
          film: 3,
          value: {
            en: 'None. He has left Hogwarts',
            it: 'Nessuna. Ha lasciato Hogwarts',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 98,
          film: 5,
          value: { en: 'The Order of the Phoenix', it: 'Ordine della Fenice' },
        },
      ],
      log: {
        en: 'He is asleep in the compartment that Harry, Ron and Hermione choose.',
        it: 'Dorme nello scompartimento scelto da Harry, Ron e Hermione.',
      },
      status: [{ ...NOT_SHOWN, chapter: 40, film: 3, value: 'alive' }],
    },
    'sybill-trelawney': {
      chronicle: [
        ...prisonerOfAzkabanChronicles['sybill-trelawney'],
        ...gobletOfFireChronicles['sybill-trelawney'],
        ...orderOfThePhoenixChronicles['sybill-trelawney'],
      ],
      relationships: [
        ...azkabanWorldRelationships['sybill-trelawney'],
        ...gobletReturningLaterRelationships['sybill-trelawney'],
        ...phoenixReturningLaterRelationships['sybill-trelawney'],
        ...princeReturningLaterRelationships['sybill-trelawney'],
      ],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 41,
          film: 3,
          value: { en: 'Divination teacher', it: 'Insegnante di Divinazione' },
        },
        {
          ...NOT_SHOWN,
          chapter: 111,
          value: {
            en: 'Divination teacher on probation',
            it: 'Insegnante di Divinazione in verifica',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 120,
          film: 5,
          value: {
            en: 'Divination teacher dismissed by Dolores Umbridge',
            it: 'Insegnante di Divinazione licenziata da Dolores Umbridge',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 147,
          value: {
            en: 'Divination teacher, who shares the classes with Firenze',
            it: 'Insegnante di Divinazione, si divide le classi con Fiorenzo',
          },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 41,
          film: 3,
          value: { en: 'Hogwarts', it: 'Hogwarts' },
        },
      ],
      log: {
        en: 'At Harry’s first lesson with her, an omen of death is seen in his teacup.',
        it: 'Alla prima lezione con lei, nella tazza di Harry appare un presagio di morte.',
      },
      status: [{ ...NOT_SHOWN, chapter: 41, film: 3, value: 'alive' }],
    },
    ...prisonerOfAzkabanWizardingWorld.dossiers,
    ...prisonerOfAzkabanHogwarts.dossiers,
    ...prisonerOfAzkabanCreatures.dossiers,
  },
}
