import { creatureRelationships } from './chamber-of-secrets-creatures.relationships'
import { chamberOfSecretsChronicles } from './chamber-of-secrets.chronicle'
import { gobletReturningLaterRelationships } from './goblet-of-fire-returning-later.relationships'
import { princeReturningLaterRelationships } from './half-blood-prince-returning-later.relationships'
import { phoenixReturningLaterRelationships } from './order-of-the-phoenix-returning-later.relationships'
import { orderOfThePhoenixChronicles } from './order-of-the-phoenix.chronicle'
import { azkabanReturningSecondRelationships } from './prisoner-of-azkaban-returning-second.relationships'
import { prisonerOfAzkabanChronicles } from './prisoner-of-azkaban.chronicle'
import { NOT_SHOWN, type PotterSaga } from './saga'

/**
 * The animals the first story already names (#2682): in the second story's
 * module they would open its heading there. Gates and what is still open:
 * docs/content-provenance/harry-potter-second-story.md.
 */
export const philosophersStoneCreatures: Pick<
  PotterSaga,
  'dossiers' | 'entries'
> = {
  entries: [
    // Books: Ron shows him on the train. Films: the same journey. Show: the train in episode 2.
    {
      id: 'scabbers',
      kind: 'character',
      revealedAtEpisode: 2,
      revealedAtChapter: 6,
      revealedAtFilm: 1,
      name: { en: 'Scabbers', it: 'Crosta' },
      summary: {
        en: 'The rat that Ron Weasley takes with him to Hogwarts.',
        it: 'Il topo che Ron Weasley porta con sé a Hogwarts.',
      },
      visual: { art: 'scabbers', tint: 'sand' },
    },
    // Books: Hagrid complains about her. Films: in the first one with Filch. Show: not in episodes 1 and 2.
    {
      id: 'mrs-norris',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 8,
      revealedAtFilm: 1,
      untold: NOT_SHOWN.untold,
      name: { en: 'Mrs Norris', it: 'Mrs Purr' },
      summary: {
        en: 'The cat of Filch, the caretaker of Hogwarts.',
        it: 'La gatta di Gazza, il custode di Hogwarts.',
      },
      visual: { art: 'mrs-norris', tint: 'ocher' },
    },
    // Books: Hagrid calls him at the door of the hut. Films: Draco asks to take him into the forest. Show: not in episodes 1 and 2.
    {
      id: 'fang',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 8,
      revealedAtFilm: 1,
      untold: NOT_SHOWN.untold,
      name: { en: 'Fang', it: 'Thor' },
      summary: {
        en: 'The big dog that lives with Hagrid.',
        it: 'Il grosso cane che vive con Hagrid.',
      },
      visual: { art: 'fang', tint: 'ice' },
    },
    // Books: Harry says her name in the flying car; the first one names her in narration only. Films: Harry talks to her in the second one. Show: Harry picks her name in episode 2.
    {
      id: 'hedwig',
      kind: 'character',
      revealedAtEpisode: 2,
      revealedAtChapter: 20,
      revealedAtFilm: 2,
      name: { en: 'Hedwig', it: 'Edvige' },
      summary: {
        en: 'The white owl of Harry Potter.',
        it: 'La civetta bianca di Harry Potter.',
      },
      visual: { art: 'hedwig', tint: 'azure' },
    },
  ],
  dossiers: {
    'scabbers': {
      chronicle: [
        ...chamberOfSecretsChronicles.scabbers,
        ...prisonerOfAzkabanChronicles.scabbers,
      ],
      relationships: [
        ...creatureRelationships.scabbers,
        ...azkabanReturningSecondRelationships.scabbers,
      ],
      role: [
        {
          episode: 2,
          chapter: 6,
          film: 1,
          value: { en: 'Ron’s rat', it: 'Topo di Ron' },
        },
        {
          ...NOT_SHOWN,
          chapter: 54,
          film: 3,
          value: {
            en: 'Peter Pettigrew, who hid as Ron’s rat',
            it: 'Peter Minus, che si fingeva il topo di Ron',
          },
        },
      ],
      affiliation: [
        {
          episode: 2,
          chapter: 6,
          film: 1,
          value: { en: 'The Weasley family', it: 'Famiglia Weasley' },
        },
        {
          ...NOT_SHOWN,
          chapter: 54,
          film: 3,
          value: { en: 'Lord Voldemort', it: 'Lord Voldemort' },
        },
      ],
      log: {
        en: 'Ron takes him along to Hogwarts.',
        it: 'Ron lo porta con sé a Hogwarts.',
      },
      status: [{ episode: 2, chapter: 6, film: 1, value: 'alive' }],
    },
    'mrs-norris': {
      chronicle: chamberOfSecretsChronicles['mrs-norris'],
      relationships: creatureRelationships['mrs-norris'],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 8,
          film: 1,
          value: { en: 'Filch’s cat', it: 'Gatta di Gazza' },
        },
        {
          ...NOT_SHOWN,
          chapter: 26,
          film: 2,
          value: {
            en: 'Filch’s cat, petrified',
            it: 'Gatta di Gazza, pietrificata',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 35,
          film: 2,
          value: { en: 'Filch’s cat', it: 'Gatta di Gazza' },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 8,
          film: 1,
          value: { en: 'Hogwarts', it: 'Hogwarts' },
        },
      ],
      log: {
        en: 'When she sees students break a rule, Filch is never far behind.',
        it: 'Quando vede degli studenti infrangere una regola, Gazza non è mai lontano.',
      },
      status: [{ ...NOT_SHOWN, chapter: 8, film: 1, value: 'alive' }],
    },
    'fang': {
      chronicle: [
        ...chamberOfSecretsChronicles.fang,
        ...orderOfThePhoenixChronicles.fang,
      ],
      relationships: [
        ...creatureRelationships.fang,
        ...azkabanReturningSecondRelationships.fang,
        ...princeReturningLaterRelationships.fang,
      ],
      role: { en: 'Hagrid’s dog', it: 'Cane di Hagrid' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 8,
          film: 1,
          value: { en: 'Hogwarts', it: 'Hogwarts' },
        },
      ],
      log: {
        en: 'He looks fierce, but he is friendly.',
        it: 'Ha un’aria feroce, ma è affettuoso.',
      },
      status: [{ ...NOT_SHOWN, chapter: 8, film: 1, value: 'alive' }],
    },
    'hedwig': {
      chronicle: [
        ...chamberOfSecretsChronicles.hedwig,
        ...orderOfThePhoenixChronicles.hedwig,
      ],
      relationships: [
        ...creatureRelationships.hedwig,
        ...gobletReturningLaterRelationships.hedwig,
        ...phoenixReturningLaterRelationships.hedwig,
      ],
      role: { en: 'Harry’s owl', it: 'Civetta di Harry' },
      affiliation: [
        {
          episode: 2,
          chapter: 20,
          film: 2,
          value: { en: 'Harry Potter', it: 'Harry Potter' },
        },
      ],
      log: {
        en: 'In the summer she is shut in her cage, and Harry cannot let her out.',
        it: 'D’estate è chiusa in gabbia, e Harry non può farla uscire.',
      },
      // The show has not told the scene of the log.
      episodeLog: {
        en: 'Harry thinks of several names before he picks hers.',
        it: 'Harry pensa a diversi nomi prima di scegliere il suo.',
      },
      status: [{ episode: 2, chapter: 20, film: 2, value: 'alive' }],
    },
  },
}
