import { gobletReturningLaterRelationships } from './goblet-of-fire-returning-later.relationships'
import { gobletOfFireChronicles } from './goblet-of-fire.chronicle'
import { princeReturningLaterRelationships } from './half-blood-prince-returning-later.relationships'
import { phoenixReturningLaterRelationships } from './order-of-the-phoenix-returning-later.relationships'
import { orderOfThePhoenixChronicles } from './order-of-the-phoenix.chronicle'
import { azkabanCreatureRelationships } from './prisoner-of-azkaban-creatures.relationships'
import { prisonerOfAzkabanChronicles } from './prisoner-of-azkaban.chronicle'
import { NOT_SHOWN, type PotterSaga } from './saga'

/**
 * The creatures and the last characters of the third story (#2740):
 * book 3 is chapters 36 to 57, and the show has not told it. Gates and what is
 * still open: docs/content-provenance/harry-potter-third-story.md.
 */
export const prisonerOfAzkabanCreatures: Pick<
  PotterSaga,
  'dossiers' | 'entries'
> = {
  entries: [
    // Books: Marge talks about him when she arrives (quoted). Films: the same visit.
    {
      id: 'ripper',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 37,
      revealedAtFilm: 3,
      untold: NOT_SHOWN.untold,
      name: { en: 'Ripper', it: 'Squarta' },
      summary: {
        en: 'One of Aunt Marge’s dogs, a bulldog.',
        it: 'Uno dei cani di zia Marge, un bulldog.',
      },
      visual: { art: 'ripper', tint: 'sand' },
    },
    // Books: Hermione comes out of the shop with him. Films: he is already hers in the pub.
    {
      id: 'crookshanks',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 39,
      revealedAtFilm: 3,
      untold: NOT_SHOWN.untold,
      name: { en: 'Crookshanks', it: 'Grattastinchi' },
      summary: {
        en: 'The big ginger cat that belongs to Hermione Granger.',
        it: 'Il grosso gatto rosso di Hermione Granger.',
      },
      visual: { art: 'crookshanks', tint: 'orange' },
    },
    // Books: Lupin says what came into the compartment. Films: the same scene.
    {
      id: 'dementors',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 40,
      revealedAtFilm: 3,
      untold: NOT_SHOWN.untold,
      name: { en: 'Dementors', it: 'Dissennatori' },
      summary: {
        en: 'Hooded creatures that make the air turn cold around them.',
        it: 'Creature incappucciate che rendono gelida l’aria intorno a loro.',
      },
      visual: { art: 'dementors', tint: 'ice' },
    },
    // Books: Hagrid introduces him at his first lesson. Films: the same lesson.
    {
      id: 'buckbeak',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 41,
      revealedAtFilm: 3,
      untold: NOT_SHOWN.untold,
      name: { en: 'Buckbeak', it: 'Fierobecco' },
      // Another name, held to the chapter that tells it.
      shortNames: {
        add: [
          {
            episode: NOT_SHOWN.episode,
            chapter: 135,
            name: { en: 'Witherwings', it: 'Alisecco' },
          },
        ],
      },
      summary: {
        en: 'A hippogriff, half eagle and half horse, that Hagrid shows to his class.',
        it: 'Un ippogrifo, metà aquila e metà cavallo, che Hagrid mostra alla sua classe.',
      },
      visual: { art: 'buckbeak', tint: 'azure' },
    },
    // Books: Lavender reads the letter. Films: not in the third.
    {
      id: 'binky',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 43,
      untold: NOT_SHOWN.untold,
      name: { en: 'Binky', it: 'Binky' },
      summary: {
        en: 'The rabbit that belonged to Lavender Brown.',
        it: 'Il coniglio che apparteneva a Lavanda Brown.',
      },
      visual: { art: 'binky', tint: 'pink' },
    },
    // Books: Ron tells Hermione what happened to him. Films: not in the third.
    {
      id: 'bilius',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 41,
      untold: NOT_SHOWN.untold,
      name: { en: 'Bilius', it: 'Bilius' },
      summary: {
        en: 'An uncle of Ron Weasley.',
        it: 'Uno zio di Ron Weasley.',
      },
      visual: { art: 'bilius', tint: 'lavender' },
    },
    // Books: told in the Three Broomsticks. Films: the same talk.
    {
      id: 'peter-pettigrew',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 45,
      revealedAtFilm: 3,
      untold: NOT_SHOWN.untold,
      name: { en: 'Peter Pettigrew', it: 'Peter Minus' },
      summary: {
        en: 'A wizard who was at school with James Potter.',
        it: 'Un mago che andava a scuola con James Potter.',
      },
      visual: { art: 'peter-pettigrew', tint: 'cyan' },
    },
  ],
  dossiers: {
    'ripper': {
      chronicle: prisonerOfAzkabanChronicles.ripper,
      relationships: azkabanCreatureRelationships.ripper,
      role: { en: 'Aunt Marge’s dog', it: 'Cane di zia Marge' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 37,
          film: 3,
          value: { en: 'Aunt Marge', it: 'Zia Marge' },
        },
      ],
      log: {
        en: 'Aunt Marge brings him with her to Privet Drive.',
        it: 'Zia Marge lo porta con sé a Privet Drive.',
      },
      status: [{ ...NOT_SHOWN, chapter: 37, film: 3, value: 'alive' }],
    },
    'crookshanks': {
      chronicle: prisonerOfAzkabanChronicles.crookshanks,
      relationships: azkabanCreatureRelationships.crookshanks,
      role: { en: 'Hermione’s cat', it: 'Gatto di Hermione' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 39,
          film: 3,
          value: { en: 'Hermione Granger', it: 'Hermione Granger' },
        },
      ],
      log: {
        en: 'He chases Scabbers, and Ron complains to Hermione about it.',
        it: 'Dà la caccia a Crosta, e Ron se ne lamenta con Hermione.',
      },
      status: [{ ...NOT_SHOWN, chapter: 39, film: 3, value: 'alive' }],
    },
    'dementors': {
      chronicle: [
        ...prisonerOfAzkabanChronicles.dementors,
        ...gobletOfFireChronicles.dementors,
        ...orderOfThePhoenixChronicles.dementors,
      ],
      relationships: [
        ...azkabanCreatureRelationships.dementors,
        ...gobletReturningLaterRelationships.dementors,
        ...phoenixReturningLaterRelationships.dementors,
      ],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 40,
          film: 3,
          value: { en: 'Guards of Azkaban', it: 'Guardie di Azkaban' },
        },
        {
          ...NOT_SHOWN,
          chapter: 132,
          value: {
            en: 'Former guards of Azkaban',
            it: 'Ex guardie di Azkaban',
          },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 40,
          film: 3,
          value: { en: 'Azkaban', it: 'Azkaban' },
        },
        {
          ...NOT_SHOWN,
          chapter: 132,
          value: { en: 'Lord Voldemort', it: 'Lord Voldemort' },
        },
      ],
      log: {
        en: 'One of them comes into Harry’s compartment on the train, and Harry faints.',
        it: 'Uno di loro entra nello scompartimento di Harry sul treno, e Harry sviene.',
      },
      status: [{ ...NOT_SHOWN, chapter: 40, film: 3, value: 'alive' }],
    },
    'buckbeak': {
      chronicle: [
        ...prisonerOfAzkabanChronicles.buckbeak,
        ...gobletOfFireChronicles.buckbeak,
        ...orderOfThePhoenixChronicles.buckbeak,
      ],
      relationships: [
        ...azkabanCreatureRelationships.buckbeak,
        ...gobletReturningLaterRelationships.buckbeak,
        ...phoenixReturningLaterRelationships.buckbeak,
        ...princeReturningLaterRelationships.buckbeak,
      ],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 41,
          film: 3,
          value: { en: 'Hippogriff', it: 'Ippogrifo' },
        },
        {
          ...NOT_SHOWN,
          chapter: 49,
          film: 3,
          value: {
            en: 'Hippogriff sentenced to death',
            it: 'Ippogrifo condannato a morte',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 56,
          film: 3,
          value: {
            en: 'Hippogriff who escaped with Sirius Black',
            it: 'Ippogrifo fuggito con Sirius Black',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 135,
          value: {
            en: 'Hippogriff who lives with Hagrid under another name',
            it: 'Ippogrifo che vive da Hagrid sotto un altro nome',
          },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 41,
          film: 3,
          value: { en: 'Hagrid', it: 'Hagrid' },
        },
        {
          ...NOT_SHOWN,
          chapter: 56,
          film: 3,
          value: { en: 'Sirius Black', it: 'Sirius Black' },
        },
        {
          ...NOT_SHOWN,
          chapter: 129,
          value: { en: 'None known', it: 'Nessuna nota' },
        },
        { ...NOT_SHOWN, chapter: 135, value: { en: 'Hagrid', it: 'Hagrid' } },
      ],
      log: {
        en: 'He bows to Harry and lets him ride.',
        it: 'Si inchina a Harry e si lascia cavalcare.',
      },
      status: [
        { ...NOT_SHOWN, chapter: 41, film: 3, value: 'alive' },
        { ...NOT_SHOWN, chapter: 51, film: 3, value: 'presumed-dead' },
        { ...NOT_SHOWN, chapter: 56, film: 3, value: 'alive' },
      ],
      epithet: [
        {
          ...NOT_SHOWN,
          chapter: 135,
          value: { en: 'Witherwings', it: 'Alisecco' },
        },
      ],
    },
    'binky': {
      chronicle: prisonerOfAzkabanChronicles.binky,
      relationships: azkabanCreatureRelationships.binky,
      role: { en: 'Lavender’s rabbit', it: 'Coniglio di Lavanda' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 43,
          value: { en: 'Lavender Brown', it: 'Lavanda Brown' },
        },
      ],
      log: {
        en: 'A letter from home tells Lavender that a fox has killed him.',
        it: 'Una lettera da casa dice a Lavanda che una volpe lo ha ucciso.',
      },
      status: [{ ...NOT_SHOWN, chapter: 43, value: 'deceased' }],
    },
    'bilius': {
      chronicle: prisonerOfAzkabanChronicles.bilius,
      relationships: azkabanCreatureRelationships.bilius,
      role: { en: 'Ron’s uncle', it: 'Zio di Ron' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 41,
          value: { en: 'Ron Weasley’s family', it: 'Famiglia di Ron Weasley' },
        },
      ],
      log: {
        en: 'Ron says that he saw the Grim, an omen of death, and died a day later.',
        it: 'Ron racconta che vide il Gramo, un presagio di morte, e morì il giorno dopo.',
      },
      status: [{ ...NOT_SHOWN, chapter: 41, value: 'deceased' }],
    },
    'peter-pettigrew': {
      chronicle: [
        ...prisonerOfAzkabanChronicles['peter-pettigrew'],
        ...gobletOfFireChronicles['peter-pettigrew'],
      ],
      relationships: [
        ...azkabanCreatureRelationships['peter-pettigrew'],
        ...gobletReturningLaterRelationships['peter-pettigrew'],
        ...phoenixReturningLaterRelationships['peter-pettigrew'],
        ...princeReturningLaterRelationships['peter-pettigrew'],
      ],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 45,
          film: 3,
          value: {
            en: 'School friend of James Potter',
            it: 'Amico di scuola di James Potter',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 54,
          film: 3,
          value: {
            en: 'Servant of Lord Voldemort who hid as Ron’s rat',
            it: 'Servo di Lord Voldemort che si fingeva il topo di Ron',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 134,
          film: 6,
          value: {
            en: 'Servant of Lord Voldemort, now at Snape’s house',
            it: 'Servo di Lord Voldemort, ora a casa di Piton',
          },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 45,
          film: 3,
          value: { en: 'None known', it: 'Nessuna nota' },
        },
        {
          ...NOT_SHOWN,
          chapter: 54,
          film: 3,
          value: { en: 'Lord Voldemort', it: 'Lord Voldemort' },
        },
      ],
      log: {
        en: 'Cornelius Fudge tells Madam Rosmerta that Sirius Black killed him.',
        it: 'Cornelius Caramell racconta a Madama Rosmerta che Sirius Black lo ha ucciso.',
      },
      status: [
        { ...NOT_SHOWN, chapter: 45, film: 3, value: 'presumed-dead' },
        { ...NOT_SHOWN, chapter: 54, film: 3, value: 'alive' },
      ],
    },
  },
}
