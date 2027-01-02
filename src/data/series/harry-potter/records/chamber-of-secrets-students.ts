import { studentRelationships } from './chamber-of-secrets-students.relationships'
import { chamberOfSecretsChronicles } from './chamber-of-secrets.chronicle'
import { gobletReturningLaterRelationships } from './goblet-of-fire-returning-later.relationships'
import { gobletOfFireChronicles } from './goblet-of-fire.chronicle'
import { princeReturningLaterRelationships } from './half-blood-prince-returning-later.relationships'
import { phoenixReturningLaterRelationships } from './order-of-the-phoenix-returning-later.relationships'
import { orderOfThePhoenixChronicles } from './order-of-the-phoenix.chronicle'
import { azkabanReturningSecondRelationships } from './prisoner-of-azkaban-returning-second.relationships'
import { NOT_SHOWN, type PotterSaga } from './saga'

/**
 * The students the second story brings in (#2681). Gates and what is still
 * open: docs/content-provenance/harry-potter-second-story.md.
 */
export const chamberOfSecretsStudents: Pick<
  PotterSaga,
  'dossiers' | 'entries'
> = {
  entries: [
    // Books: he tells Harry his name and asks for a photo. Films: Harry says his name in the second one.
    {
      id: 'colin-creevey',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 23,
      revealedAtFilm: 2,
      untold: NOT_SHOWN.untold,
      name: { en: 'Colin Creevey', it: 'Colin Canon' },
      summary: {
        en: 'A Gryffindor student who always has his camera with him.',
        it: 'Uno studente di Grifondoro che ha sempre con sé la macchina fotografica.',
      },
      visual: { art: 'colin-creevey', tint: 'ocher' },
    },
    // Books: Hannah says his name in the library. Films: in the cast of the second one, where he does not speak. Show: seen in episode 2, not named by any source read.
    {
      id: 'ernie-macmillan',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 28,
      revealedAtFilm: 2,
      untold: NOT_SHOWN.untold,
      name: { en: 'Ernie Macmillan', it: 'Ernie Macmillan' },
      summary: {
        en: 'A student of Hufflepuff.',
        it: 'Uno studente di Tassorosso.',
      },
      visual: { art: 'ernie-macmillan', tint: 'sand' },
    },
    // Books: Lockhart talks to her at the Duelling Club. Films: not in the second one.
    {
      id: 'miss-fawcett',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 28,
      untold: NOT_SHOWN.untold,
      name: { en: 'Fawcett', it: 'Fawcett' },
      summary: {
        en: 'A girl at the Duelling Club of Hogwarts.',
        it: 'Una ragazza del Club dei Duellanti di Hogwarts.',
      },
      visual: { art: 'miss-fawcett', tint: 'pink' },
    },
    // Books: Myrtle tells Harry about her. Films: the same talk.
    {
      id: 'olive-hornby',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 33,
      revealedAtFilm: 2,
      untold: NOT_SHOWN.untold,
      name: { en: 'Olive Hornby', it: 'Olive Hornby' },
      summary: {
        en: 'A girl who was at Hogwarts with Moaning Myrtle.',
        it: 'Una ragazza che era a Hogwarts con Mirtilla Malcontenta.',
      },
      visual: { art: 'olive-hornby', tint: 'violet' },
    },
    // Books: Ginny tells her brothers about her on the train home. Films: in the cast of the second one, without her part in the story. Show: seen in episode 2, not named by any source read.
    {
      id: 'penelope-clearwater',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 35,
      untold: NOT_SHOWN.untold,
      name: { en: 'Penelope Clearwater', it: 'Penelope Light' },
      summary: {
        en: 'A Ravenclaw prefect in Harry’s second year, and Percy’s girlfriend at the time.',
        it: 'Una prefetta di Corvonero al secondo anno di Harry, allora fidanzata di Percy.',
      },
      visual: { art: 'penelope-clearwater', tint: 'blue' },
    },
  ],
  dossiers: {
    'colin-creevey': {
      chronicle: [
        ...chamberOfSecretsChronicles['colin-creevey'],
        ...gobletOfFireChronicles['colin-creevey'],
        ...orderOfThePhoenixChronicles['colin-creevey'],
      ],
      relationships: [
        ...studentRelationships['colin-creevey'],
        ...gobletReturningLaterRelationships['colin-creevey'],
        ...phoenixReturningLaterRelationships['colin-creevey'],
      ],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 23,
          film: 2,
          value: { en: 'Gryffindor student', it: 'Studente di Grifondoro' },
        },
        {
          ...NOT_SHOWN,
          chapter: 27,
          film: 2,
          value: {
            en: 'Gryffindor student, petrified',
            it: 'Studente di Grifondoro, pietrificato',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 35,
          film: 2,
          value: { en: 'Gryffindor student', it: 'Studente di Grifondoro' },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 23,
          film: 2,
          factions: ['gryffindor'],
          value: { en: 'Gryffindor', it: 'Grifondoro' },
        },
        {
          ...NOT_SHOWN,
          chapter: 112,
          factions: ['gryffindor'],
          value: {
            en: 'Gryffindor, and Dumbledore’s Army',
            it: 'Grifondoro ed Esercito di Silente',
          },
        },
      ],
      log: {
        en: 'He admires Harry, and takes photos of him whenever he can.',
        it: 'Ammira Harry, e lo fotografa appena può.',
      },
      status: [{ ...NOT_SHOWN, chapter: 23, film: 2, value: 'alive' }],
    },
    'ernie-macmillan': {
      chronicle: [
        ...chamberOfSecretsChronicles['ernie-macmillan'],
        ...orderOfThePhoenixChronicles['ernie-macmillan'],
      ],
      relationships: [
        ...studentRelationships['ernie-macmillan'],
        ...gobletReturningLaterRelationships['ernie-macmillan'],
        ...phoenixReturningLaterRelationships['ernie-macmillan'],
        ...princeReturningLaterRelationships['ernie-macmillan'],
      ],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 28,
          film: 2,
          value: { en: 'Hufflepuff student', it: 'Studente di Tassorosso' },
        },
        {
          ...NOT_SHOWN,
          chapter: 104,
          value: { en: 'Hufflepuff prefect', it: 'Prefetto di Tassorosso' },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 28,
          film: 2,
          factions: ['hufflepuff'],
          value: { en: 'Hufflepuff', it: 'Tassorosso' },
        },
        {
          ...NOT_SHOWN,
          chapter: 112,
          factions: ['hufflepuff'],
          value: {
            en: 'Hufflepuff, and Dumbledore’s Army',
            it: 'Tassorosso ed Esercito di Silente',
          },
        },
      ],
      log: {
        en: 'He is in the same year as Harry.',
        it: 'È nello stesso anno di Harry.',
      },
      status: [{ ...NOT_SHOWN, chapter: 28, film: 2, value: 'alive' }],
    },
    'miss-fawcett': {
      chronicle: [
        ...chamberOfSecretsChronicles['miss-fawcett'],
        ...gobletOfFireChronicles['miss-fawcett'],
      ],
      relationships: [
        ...studentRelationships['miss-fawcett'],
        ...gobletReturningLaterRelationships['miss-fawcett'],
      ],
      role: { en: 'Hogwarts student', it: 'Studentessa di Hogwarts' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 28,
          value: { en: 'Hogwarts', it: 'Hogwarts' },
        },
        {
          ...NOT_SHOWN,
          chapter: 73,
          value: { en: 'Ravenclaw', it: 'Corvonero' },
        },
      ],
      log: {
        en: 'Lockhart talks to her when the first practice gets out of hand.',
        it: 'Allock le parla quando la prima prova sfugge di mano.',
      },
      status: [{ ...NOT_SHOWN, chapter: 28, value: 'alive' }],
    },
    'olive-hornby': {
      chronicle: chamberOfSecretsChronicles['olive-hornby'],
      relationships: studentRelationships['olive-hornby'],
      role: { en: 'Former Hogwarts student', it: 'Ex studentessa di Hogwarts' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 33,
          film: 2,
          value: { en: 'Hogwarts', it: 'Hogwarts' },
        },
      ],
      log: {
        en: 'She made fun of Myrtle’s glasses.',
        it: 'Prendeva in giro Mirtilla per gli occhiali.',
      },
      status: [{ ...NOT_SHOWN, chapter: 33, film: 2, value: 'unknown' }],
    },
    'penelope-clearwater': {
      chronicle: chamberOfSecretsChronicles['penelope-clearwater'],
      relationships: [
        ...studentRelationships['penelope-clearwater'],
        ...azkabanReturningSecondRelationships['penelope-clearwater'],
      ],
      role: { en: 'Ravenclaw prefect', it: 'Prefetta di Corvonero' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 35,
          factions: ['ravenclaw'],
          value: { en: 'Ravenclaw', it: 'Corvonero' },
        },
      ],
      log: {
        en: 'Percy wanted to keep their relationship a secret, but Ginny found out.',
        it: 'Percy voleva tenere segreta la loro storia, ma Ginny l’ha scoperta.',
      },
      status: [{ ...NOT_SHOWN, chapter: 35, value: 'alive' }],
    },
  },
}
