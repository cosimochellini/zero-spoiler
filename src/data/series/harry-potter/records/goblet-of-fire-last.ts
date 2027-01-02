import type { PlaceDossier } from '~/data/types'

import { gobletLastRelationships } from './goblet-of-fire-last.relationships'
import { gobletOfFireChronicles } from './goblet-of-fire.chronicle'
import { princeReturningLaterRelationships } from './half-blood-prince-returning-later.relationships'
import { phoenixReturningLaterRelationships } from './order-of-the-phoenix-returning-later.relationships'
import { orderOfThePhoenixChronicles } from './order-of-the-phoenix.chronicle'
import { NOT_SHOWN, type PotterSaga, type PotterVocabulary } from './saga'

/**
 * The last characters of the fourth story (#2787):
 * book 4 is chapters 58 to 94, and the show has not told it. Gates and what is
 * still open: docs/content-provenance/harry-potter-fourth-story.md.
 */
export const gobletOfFireLast: Pick<PotterSaga, 'dossiers' | 'entries'> = {
  entries: [
    // Books: the village talks about him by name in the first chapter. Films: in the cast of the fourth; aloud he is only the old Muggle caretaker.
    {
      id: 'frank-bryce',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 58,
      revealedAtFilm: 4,
      untold: NOT_SHOWN.untold,
      name: { en: 'Frank Bryce', it: 'Frank Bryce' },
      summary: {
        en: 'The old Muggle who looked after an old manor and its garden.',
        it: 'Il vecchio babbano che si occupava di una vecchia villa e del suo giardino.',
      },
      visual: { art: 'frank-bryce', tint: 'ocher' },
    },
    // Books: one of the voices at the Hanged Man. Films: not in the fourth.
    {
      id: 'dot',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 58,
      untold: NOT_SHOWN.untold,
      name: { en: 'Dot', it: 'Dot' },
      summary: {
        en: 'A woman from the village of Little Hangleton.',
        it: 'Una donna del villaggio di Little Hangleton.',
      },
      visual: { art: 'dot', tint: 'pink' },
    },
    // Books: Voldemort says her name in the first chapter. Films: he says it in the same scene (quoted).
    {
      id: 'nagini',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 58,
      revealedAtFilm: 4,
      untold: NOT_SHOWN.untold,
      name: { en: 'Nagini', it: 'Nagini' },
      summary: {
        en: 'The huge snake that stays at Lord Voldemort’s side.',
        it: 'L’enorme serpente che sta al fianco di Lord Voldemort.',
      },
      visual: { art: 'nagini', tint: 'green' },
    },
    // Books: the village tells how the three Riddles were found dead; only the surname is given. Films: the gravestone in the fourth has his first name, Thomas.
    {
      id: 'mr-riddle',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 58,
      revealedAtFilm: 4,
      untold: NOT_SHOWN.untold,
      name: { en: 'Mr Riddle', it: 'Signor Riddle' },
      summary: {
        en: 'A rich landowner of an English village.',
        it: 'Un ricco proprietario terriero di un villaggio inglese.',
      },
      visual: { art: 'mr-riddle', tint: 'sand' },
    },
    // Books: the village tells how the three Riddles were found dead; only the surname is given. Films: the gravestone in the fourth has her first name, Mary.
    {
      id: 'mrs-riddle',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 58,
      revealedAtFilm: 4,
      untold: NOT_SHOWN.untold,
      name: { en: 'Mrs Riddle', it: 'Signora Riddle' },
      summary: {
        en: 'The wife of a rich landowner of an English village.',
        it: 'La moglie di un ricco proprietario terriero di un villaggio inglese.',
      },
      visual: { art: 'mrs-riddle', tint: 'lavender' },
    },
    // Books: the first chapter is set here. Films: the opening of the fourth, with no naming found.
    {
      id: 'riddle-house',
      kind: 'place',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 58,
      untold: NOT_SHOWN.untold,
      name: { en: 'The Riddle House', it: 'Casa Riddle' },
      summary: {
        en: 'An abandoned manor on the hill above Little Hangleton.',
        it: 'Una villa abbandonata sulla collina sopra Little Hangleton.',
      },
      visual: { art: 'riddle-house', tint: 'wine' },
    },
    // Books: the first chapter tells its old story. Films: seen in the fourth, with no naming found.
    {
      id: 'little-hangleton',
      kind: 'place',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 58,
      untold: NOT_SHOWN.untold,
      name: { en: 'Little Hangleton', it: 'Little Hangleton' },
      summary: {
        en: 'A small Muggle village in England.',
        it: 'Un piccolo villaggio di babbani in Inghilterra.',
      },
      visual: { art: 'little-hangleton', tint: 'teal' },
    },
    // Books: the villagers meet here in the first chapter. Films: not in the fourth.
    {
      id: 'the-hanged-man',
      kind: 'place',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 58,
      untold: NOT_SHOWN.untold,
      name: { en: 'The Hanged Man', it: 'L’Impiccato' },
      summary: {
        en: 'The pub of Little Hangleton.',
        it: 'Il pub di Little Hangleton.',
      },
      visual: { art: 'the-hanged-man', tint: 'orange' },
    },
    // Books: the village is told from the first chapter; the story goes to the graveyard later. Films: the fourth, near its end. A plain description, not a name anyone says.
    {
      id: 'little-hangleton-graveyard',
      kind: 'place',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 58,
      revealedAtFilm: 4,
      untold: NOT_SHOWN.untold,
      name: {
        en: 'Little Hangleton graveyard',
        it: 'Cimitero di Little Hangleton',
      },
      summary: {
        en: 'An old graveyard near a small village.',
        it: 'Un vecchio cimitero vicino a un piccolo villaggio.',
      },
      visual: { art: 'little-hangleton-graveyard', tint: 'ice' },
    },
    // Books: Sirius tells of him without a first name; his full name comes at 92. Films: Sirius says that Crouch sent his own son to Azkaban (quoted); the rest is in the same film.
    {
      id: 'mr-crouchs-son',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 84,
      revealedAtFilm: 4,
      untold: NOT_SHOWN.untold,
      name: { en: 'Mr Crouch’s son', it: 'Figlio del signor Crouch' },
      // In Italian cards "Figlio" says what a person is to another.
      shortNames: { drop: ['Figlio'] },
      summary: {
        en: 'The son of Barty Crouch. His own father sent him to Azkaban.',
        it: 'Il figlio di Barty Crouch. È stato suo padre a mandarlo ad Azkaban.',
      },
      visual: { art: 'mr-crouchs-son', tint: 'acid' },
    },
    // Books: Sirius tells of her in the cave. Films: not in the fourth.
    {
      id: 'mrs-crouch',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 84,
      untold: NOT_SHOWN.untold,
      name: { en: 'Mrs Crouch', it: 'Signora Crouch' },
      summary: {
        en: 'The wife of Barty Crouch.',
        it: 'La moglie di Barty Crouch.',
      },
      visual: { art: 'mrs-crouch', tint: 'azure' },
    },
    // Books: Sirius gives his surname; Karkaroff says the full name at 87. Films: Karkaroff says the full name (quoted).
    {
      id: 'evan-rosier',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 84,
      revealedAtFilm: 4,
      untold: NOT_SHOWN.untold,
      name: { en: 'Evan Rosier', it: 'Evan Rosier' },
      summary: {
        en: 'A Death Eater killed by the Aurors.',
        it: 'Un Mangiamorte ucciso dagli Auror.',
      },
      visual: { art: 'evan-rosier', tint: 'red' },
    },
    // Books: Sirius gives the surname in the cave. Films: not in the fourth.
    {
      id: 'wilkes',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 84,
      untold: NOT_SHOWN.untold,
      name: { en: 'Wilkes', it: 'Wilkes' },
      summary: {
        en: 'A Death Eater who was at Hogwarts with Snape.',
        it: 'Mangiamorte che era a Hogwarts con Piton.',
      },
      visual: { art: 'wilkes', tint: 'cyan' },
    },
    // Books: Sirius gives the surname in the cave. Films: no naming found in the fourth.
    {
      id: 'avery',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 84,
      untold: NOT_SHOWN.untold,
      name: { en: 'Avery', it: 'Avery' },
      summary: {
        en: 'A wizard who was at Hogwarts with Snape.',
        it: 'Un mago che era a Hogwarts con Piton.',
      },
      visual: { art: 'avery', tint: 'violet' },
    },
    // Books: Sirius speaks of the Lestranges, a married couple. Films: named in the fifth, with her first name.
    {
      id: 'mrs-lestrange',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 84,
      revealedAtFilm: 5,
      untold: NOT_SHOWN.untold,
      name: { en: 'Mrs Lestrange', it: 'Signora Lestrange' },
      summary: {
        en: 'A Death Eater who was sent to Azkaban.',
        it: 'Una Mangiamorte che è stata mandata ad Azkaban.',
      },
      visual: { art: 'mrs-lestrange', tint: 'wine' },
    },
    // Books: Sirius speaks of the Lestranges, a married couple. Films: not in the fourth.
    {
      id: 'mr-lestrange',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 84,
      untold: NOT_SHOWN.untold,
      name: { en: 'Mr Lestrange', it: 'Signor Lestrange' },
      // His first name, held to the chapter that tells it.
      shortNames: {
        add: [
          {
            episode: NOT_SHOWN.episode,
            chapter: 100,
            name: { en: 'Rodolphus', it: 'Rodolphus' },
          },
        ],
      },
      summary: {
        en: 'A Death Eater sent to Azkaban together with his wife.',
        it: 'Un Mangiamorte mandato ad Azkaban insieme alla moglie.',
      },
      visual: { art: 'mr-lestrange', tint: 'blue' },
    },
    // Books: Karkaroff’s hearing, in the Pensieve. Films: not in the fourth.
    {
      id: 'antonin-dolohov',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 87,
      untold: NOT_SHOWN.untold,
      name: { en: 'Antonin Dolohov', it: 'Antonin Dolohov' },
      summary: {
        en: 'A Death Eater who tortured many Muggles.',
        it: 'Un Mangiamorte che ha torturato molti babbani.',
      },
      visual: { art: 'antonin-dolohov', tint: 'orange' },
    },
    // Books: Karkaroff’s hearing, in the Pensieve. Films: not in the fourth.
    {
      id: 'travers',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 87,
      untold: NOT_SHOWN.untold,
      name: { en: 'Travers', it: 'Travers' },
      summary: {
        en: 'A Death Eater who helped to murder the McKinnon family.',
        it: 'Un Mangiamorte che ha aiutato a uccidere la famiglia McKinnon.',
      },
      visual: { art: 'travers', tint: 'green' },
    },
    // Books: Karkaroff’s hearing, in the Pensieve. Films: not in the fourth.
    {
      id: 'mulciber',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 87,
      untold: NOT_SHOWN.untold,
      name: { en: 'Mulciber', it: 'Mulciber' },
      summary: {
        en: 'A Death Eater who used the Imperius Curse to control people.',
        it: 'Un Mangiamorte che usava la Maledizione Imperius per controllare le persone.',
      },
      visual: { art: 'mulciber', tint: 'magenta' },
    },
    // Books: Karkaroff’s hearing, in the Pensieve. Films: the same hearing (quoted).
    {
      id: 'augustus-rookwood',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 87,
      revealedAtFilm: 4,
      untold: NOT_SHOWN.untold,
      name: { en: 'Augustus Rookwood', it: 'Augustus Rookwood' },
      summary: {
        en: 'A Death Eater who spied on the Ministry of Magic.',
        it: 'Un Mangiamorte che faceva la spia al Ministero della Magia.',
      },
      visual: { art: 'augustus-rookwood', tint: 'teal' },
    },
    // Books: Crouch names him at the last hearing, and Dumbledore tells Harry that he is Neville’s father. Films: Karkaroff names him (quoted), with no word of Neville.
    {
      id: 'frank-longbottom',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 87,
      revealedAtFilm: 4,
      untold: NOT_SHOWN.untold,
      name: { en: 'Frank Longbottom', it: 'Frank Paciock' },
      summary: {
        en: 'An Auror who was tortured by Death Eaters, together with his wife.',
        it: 'Un Auror torturato dai Mangiamorte insieme alla moglie.',
      },
      visual: { art: 'frank-longbottom', tint: 'yellow' },
    },
    // Books: Voldemort stops in front of him in the graveyard. Films: Voldemort says his name as he unmasks him (quoted).
    {
      id: 'mr-crabbe',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 90,
      revealedAtFilm: 4,
      untold: NOT_SHOWN.untold,
      name: { en: 'Mr Crabbe', it: 'Signor Tiger' },
      summary: {
        en: 'A Death Eater, and the father of Draco Malfoy’s friend Crabbe.',
        it: 'Un Mangiamorte, padre di Tiger, l’amico di Draco Malfoy.',
      },
      visual: { art: 'mr-crabbe', tint: 'sand' },
    },
    // Books: Voldemort speaks to him right after Crabbe. Films: Voldemort says his name as he unmasks him (quoted).
    {
      id: 'mr-goyle',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 90,
      revealedAtFilm: 4,
      untold: NOT_SHOWN.untold,
      name: { en: 'Mr Goyle', it: 'Signor Goyle' },
      summary: {
        en: 'A Death Eater, and the father of Draco Malfoy’s friend Goyle.',
        it: 'Un Mangiamorte, padre di Goyle, l’amico di Draco Malfoy.',
      },
      visual: { art: 'mr-goyle', tint: 'blue' },
    },
    // Books: he answers in the circle of Death Eaters. Films: no naming found in the fourth.
    {
      id: 'mr-nott',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 90,
      untold: NOT_SHOWN.untold,
      name: { en: 'Mr Nott', it: 'Signor Nott' },
      summary: {
        en: 'A Death Eater who says that he is Lord Voldemort’s most faithful servant.',
        it: 'Un Mangiamorte che si dice il servo più fedele di Lord Voldemort.',
      },
      visual: { art: 'mr-nott', tint: 'lavender' },
    },
  ],
  dossiers: {
    'frank-bryce': {
      chronicle: gobletOfFireChronicles['frank-bryce'],
      relationships: gobletLastRelationships['frank-bryce'],
      role: {
        en: 'Caretaker of an old manor',
        it: 'Custode di una vecchia villa',
      },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 58,
          film: 4,
          value: { en: 'The Riddle family', it: 'Famiglia Riddle' },
        },
      ],
      log: {
        en: 'One night he finds strangers in the empty house and listens at the door.',
        it: 'Una notte trova degli estranei nella casa vuota e ascolta dietro la porta.',
      },
      status: [{ ...NOT_SHOWN, chapter: 58, film: 4, value: 'deceased' }],
    },
    'dot': {
      chronicle: gobletOfFireChronicles.dot,
      relationships: gobletLastRelationships.dot,
      role: {
        en: 'Resident of Little Hangleton',
        it: 'Abitante di Little Hangleton',
      },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 58,
          value: { en: 'None known', it: 'Nessuna nota' },
        },
      ],
      log: {
        en: 'At the pub she says that Frank Bryce has had a horrible temper since he was a child.',
        it: 'Al pub dice che Frank Bryce ha un pessimo carattere fin da bambino.',
      },
      status: [{ ...NOT_SHOWN, chapter: 58, value: 'unknown' }],
    },
    'nagini': {
      chronicle: gobletOfFireChronicles.nagini,
      relationships: [
        ...gobletLastRelationships.nagini,
        ...phoenixReturningLaterRelationships.nagini,
        ...princeReturningLaterRelationships.nagini,
      ],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 58,
          film: 4,
          value: {
            en: 'Lord Voldemort’s snake',
            it: 'Serpente di Lord Voldemort',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 155,
          value: {
            en: 'Lord Voldemort’s snake, and perhaps a Horcrux',
            it: 'Serpente di Lord Voldemort, forse un Horcrux',
          },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 58,
          film: 4,
          value: { en: 'Lord Voldemort', it: 'Lord Voldemort' },
        },
      ],
      log: {
        en: 'She tells Lord Voldemort that someone is outside the door.',
        it: 'Avverte Lord Voldemort che c’è qualcuno fuori dalla porta.',
      },
      status: [{ ...NOT_SHOWN, chapter: 58, film: 4, value: 'alive' }],
    },
    'mr-riddle': {
      chronicle: gobletOfFireChronicles['mr-riddle'],
      relationships: [
        ...gobletLastRelationships['mr-riddle'],
        ...princeReturningLaterRelationships['mr-riddle'],
      ],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 58,
          film: 4,
          value: {
            en: 'Owner of a manor on a hill',
            it: 'Proprietario di una villa in collina',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 90,
          film: 4,
          value: {
            en: 'Grandfather of Lord Voldemort',
            it: 'Nonno di Lord Voldemort',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 149,
          value: {
            en: 'Grandfather of Lord Voldemort, who killed him',
            it: 'Nonno di Lord Voldemort, che lo ha ucciso',
          },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 58,
          film: 4,
          value: { en: 'The Riddle family', it: 'Famiglia Riddle' },
        },
      ],
      log: {
        en: 'He is buried with his wife and their grown-up son.',
        it: 'È sepolto con la moglie e il figlio adulto.',
      },
      status: [{ ...NOT_SHOWN, chapter: 58, film: 4, value: 'deceased' }],
    },
    'mrs-riddle': {
      chronicle: gobletOfFireChronicles['mrs-riddle'],
      relationships: [
        ...gobletLastRelationships['mrs-riddle'],
        ...princeReturningLaterRelationships['mrs-riddle'],
      ],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 58,
          film: 4,
          value: {
            en: 'Wife of the owner of a manor',
            it: 'Moglie del proprietario di una villa',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 90,
          film: 4,
          value: {
            en: 'Grandmother of Lord Voldemort',
            it: 'Nonna di Lord Voldemort',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 149,
          value: {
            en: 'Grandmother of Lord Voldemort, who killed her',
            it: 'Nonna di Lord Voldemort, che l’ha uccisa',
          },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 58,
          film: 4,
          value: { en: 'The Riddle family', it: 'Famiglia Riddle' },
        },
      ],
      log: {
        en: 'She is buried with her husband and their grown-up son.',
        it: 'È sepolta con il marito e il figlio adulto.',
      },
      status: [{ ...NOT_SHOWN, chapter: 58, film: 4, value: 'deceased' }],
    },
    'mr-crouchs-son': {
      chronicle: gobletOfFireChronicles['mr-crouchs-son'],
      relationships: gobletLastRelationships['mr-crouchs-son'],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 84,
          film: 4,
          value: {
            en: 'Death Eater sent to Azkaban',
            it: 'Mangiamorte mandato ad Azkaban',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 92,
          film: 4,
          value: {
            en: 'Death Eater who posed as Alastor Moody',
            it: 'Mangiamorte che si fingeva Alastor Moody',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 93,
          value: {
            en: 'Death Eater whose soul was taken by a Dementor',
            it: 'Mangiamorte a cui un Dissennatore ha tolto l’anima',
          },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 84,
          film: 4,
          value: { en: 'The Crouch family', it: 'Famiglia Crouch' },
        },
        {
          ...NOT_SHOWN,
          chapter: 92,
          film: 4,
          value: { en: 'Lord Voldemort', it: 'Lord Voldemort' },
        },
      ],
      log: {
        en: 'He was accused of being a Death Eater after Lord Voldemort’s fall.',
        it: 'Fu accusato di essere un Mangiamorte dopo la caduta di Lord Voldemort.',
      },
      status: [
        { ...NOT_SHOWN, chapter: 84, film: 4, value: 'presumed-dead' },
        { ...NOT_SHOWN, chapter: 92, film: 4, value: 'alive' },
        { ...NOT_SHOWN, chapter: 93, value: 'unknown' },
      ],
      epithet: [
        {
          ...NOT_SHOWN,
          chapter: 92,
          film: 4,
          value: { en: 'Barty Crouch Junior', it: 'Barty Crouch Jr.' },
        },
      ],
    },
    'mrs-crouch': {
      chronicle: gobletOfFireChronicles['mrs-crouch'],
      relationships: gobletLastRelationships['mrs-crouch'],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 84,
          value: { en: 'Wife of Barty Crouch', it: 'Moglie di Barty Crouch' },
        },
        {
          ...NOT_SHOWN,
          chapter: 92,
          value: {
            en: 'Mother who took her son’s place in Azkaban',
            it: 'Madre che ha preso il posto del figlio ad Azkaban',
          },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 84,
          value: { en: 'The Crouch family', it: 'Famiglia Crouch' },
        },
      ],
      log: {
        en: 'She and her husband were allowed to visit their son in Azkaban.',
        it: 'Lei e il marito ebbero il permesso di visitare il figlio ad Azkaban.',
      },
      status: [{ ...NOT_SHOWN, chapter: 84, value: 'deceased' }],
    },
    'evan-rosier': {
      chronicle: gobletOfFireChronicles['evan-rosier'],
      relationships: gobletLastRelationships['evan-rosier'],
      role: { en: 'Death Eater', it: 'Mangiamorte' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 84,
          film: 4,
          value: { en: 'Lord Voldemort', it: 'Lord Voldemort' },
        },
      ],
      log: {
        en: 'He died the year before Lord Voldemort’s fall.',
        it: 'È morto l’anno prima della caduta di Lord Voldemort.',
      },
      status: [{ ...NOT_SHOWN, chapter: 84, film: 4, value: 'deceased' }],
    },
    'wilkes': {
      chronicle: gobletOfFireChronicles.wilkes,
      relationships: gobletLastRelationships.wilkes,
      role: { en: 'Death Eater', it: 'Mangiamorte' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 84,
          value: { en: 'Lord Voldemort', it: 'Lord Voldemort' },
        },
      ],
      log: {
        en: 'The Aurors killed Wilkes the year before Lord Voldemort’s fall.',
        it: 'Gli Auror hanno ucciso Wilkes l’anno prima della caduta di Lord Voldemort.',
      },
      status: [{ ...NOT_SHOWN, chapter: 84, value: 'deceased' }],
    },
    'avery': {
      chronicle: [
        ...gobletOfFireChronicles.avery,
        ...orderOfThePhoenixChronicles.avery,
      ],
      relationships: [
        ...gobletLastRelationships.avery,
        ...phoenixReturningLaterRelationships.avery,
      ],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 84,
          value: {
            en: 'Wizard accused of being a Death Eater',
            it: 'Mago accusato di essere un Mangiamorte',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 90,
          value: { en: 'Death Eater', it: 'Mangiamorte' },
        },
        {
          ...NOT_SHOWN,
          chapter: 129,
          value: {
            en: 'Death Eater who fought at the Ministry of Magic',
            it: 'Mangiamorte che ha combattuto al Ministero della Magia',
          },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 84,
          value: { en: 'None known', it: 'Nessuna nota' },
        },
        {
          ...NOT_SHOWN,
          chapter: 90,
          value: { en: 'Lord Voldemort', it: 'Lord Voldemort' },
        },
      ],
      log: {
        en: 'He avoided Azkaban by saying that he had acted under the Imperius Curse.',
        it: 'Ha evitato Azkaban dicendo di aver agito sotto la Maledizione Imperius.',
      },
      status: [{ ...NOT_SHOWN, chapter: 84, value: 'alive' }],
    },
    'mrs-lestrange': {
      chronicle: [
        ...gobletOfFireChronicles['mrs-lestrange'],
        ...orderOfThePhoenixChronicles['mrs-lestrange'],
      ],
      relationships: [
        ...gobletLastRelationships['mrs-lestrange'],
        ...phoenixReturningLaterRelationships['mrs-lestrange'],
        ...princeReturningLaterRelationships['mrs-lestrange'],
      ],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 84,
          film: 5,
          value: { en: 'Death Eater', it: 'Mangiamorte' },
        },
        {
          ...NOT_SHOWN,
          chapter: 119,
          film: 5,
          value: {
            en: 'Death Eater who escaped from Azkaban',
            it: 'Mangiamorte evasa da Azkaban',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 129,
          film: 5,
          value: {
            en: 'Death Eater on the run, who killed Sirius Black',
            it: 'Mangiamorte in fuga che ha ucciso Sirius Black',
          },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 84,
          film: 5,
          value: { en: 'Lord Voldemort', it: 'Lord Voldemort' },
        },
      ],
      log: {
        en: 'Harry hears about her from Sirius Black.',
        it: 'Harry sente parlare di lei da Sirius Black.',
      },
      status: [{ ...NOT_SHOWN, chapter: 84, film: 5, value: 'alive' }],
      epithet: [
        {
          ...NOT_SHOWN,
          chapter: 100,
          film: 5,
          value: { en: 'Bellatrix Lestrange', it: 'Bellatrix Lestrange' },
        },
      ],
    },
    'mr-lestrange': {
      chronicle: [
        ...gobletOfFireChronicles['mr-lestrange'],
        ...orderOfThePhoenixChronicles['mr-lestrange'],
      ],
      relationships: [
        ...gobletLastRelationships['mr-lestrange'],
        ...phoenixReturningLaterRelationships['mr-lestrange'],
      ],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 84,
          value: { en: 'Death Eater', it: 'Mangiamorte' },
        },
        {
          ...NOT_SHOWN,
          chapter: 129,
          value: {
            en: 'Death Eater who escaped from Azkaban',
            it: 'Mangiamorte evaso da Azkaban',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 130,
          value: {
            en: 'Death Eater caught again after escaping from Azkaban',
            it: 'Mangiamorte catturato di nuovo dopo l’evasione da Azkaban',
          },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 84,
          value: { en: 'Lord Voldemort', it: 'Lord Voldemort' },
        },
      ],
      log: {
        en: 'Sirius says that he was in the same group of Slytherins as Snape.',
        it: 'Sirius dice che era nello stesso gruppo di Serpeverde di Piton.',
      },
      status: [{ ...NOT_SHOWN, chapter: 84, value: 'alive' }],
      epithet: [
        {
          ...NOT_SHOWN,
          chapter: 100,
          value: { en: 'Rodolphus Lestrange', it: 'Rodolphus Lestrange' },
        },
      ],
    },
    'antonin-dolohov': {
      chronicle: [
        ...gobletOfFireChronicles['antonin-dolohov'],
        ...orderOfThePhoenixChronicles['antonin-dolohov'],
      ],
      relationships: [
        ...gobletLastRelationships['antonin-dolohov'],
        ...phoenixReturningLaterRelationships['antonin-dolohov'],
      ],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 87,
          value: { en: 'Death Eater', it: 'Mangiamorte' },
        },
        {
          ...NOT_SHOWN,
          chapter: 119,
          value: {
            en: 'Death Eater who escaped from Azkaban',
            it: 'Mangiamorte evaso da Azkaban',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 130,
          value: {
            en: 'Death Eater caught again after escaping from Azkaban',
            it: 'Mangiamorte catturato di nuovo dopo l’evasione da Azkaban',
          },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 87,
          value: { en: 'Lord Voldemort', it: 'Lord Voldemort' },
        },
      ],
      log: {
        en: 'His is the first name that Karkaroff gives the court, but he has already been caught.',
        it: 'È il primo nome che Karkaroff fa ai giudici, ma è già stato catturato.',
      },
      status: [{ ...NOT_SHOWN, chapter: 87, value: 'alive' }],
    },
    'travers': {
      chronicle: gobletOfFireChronicles.travers,
      relationships: gobletLastRelationships.travers,
      role: { en: 'Death Eater', it: 'Mangiamorte' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 87,
          value: { en: 'Lord Voldemort', it: 'Lord Voldemort' },
        },
      ],
      log: {
        en: 'Karkaroff gives his name to the court, which already has him.',
        it: 'Karkaroff fa il suo nome ai giudici, che lo hanno già catturato.',
      },
      status: [{ ...NOT_SHOWN, chapter: 87, value: 'alive' }],
    },
    'mulciber': {
      chronicle: [
        ...gobletOfFireChronicles.mulciber,
        ...orderOfThePhoenixChronicles.mulciber,
      ],
      relationships: [
        ...gobletLastRelationships.mulciber,
        ...phoenixReturningLaterRelationships.mulciber,
      ],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 87,
          value: { en: 'Death Eater', it: 'Mangiamorte' },
        },
        {
          ...NOT_SHOWN,
          chapter: 129,
          value: {
            en: 'Death Eater who escaped from Azkaban',
            it: 'Mangiamorte evaso da Azkaban',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 130,
          value: {
            en: 'Death Eater caught again after escaping from Azkaban',
            it: 'Mangiamorte catturato di nuovo dopo l’evasione da Azkaban',
          },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 87,
          value: { en: 'Lord Voldemort', it: 'Lord Voldemort' },
        },
      ],
      log: {
        en: 'Karkaroff says that he forced people to do horrific things.',
        it: 'Karkaroff dice che costringeva le persone a fare cose orribili.',
      },
      status: [{ ...NOT_SHOWN, chapter: 87, value: 'alive' }],
    },
    'augustus-rookwood': {
      chronicle: [
        ...gobletOfFireChronicles['augustus-rookwood'],
        ...orderOfThePhoenixChronicles['augustus-rookwood'],
      ],
      relationships: [
        ...gobletLastRelationships['augustus-rookwood'],
        ...phoenixReturningLaterRelationships['augustus-rookwood'],
      ],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 87,
          film: 4,
          value: {
            en: 'Death Eater and former spy in the Department of Mysteries',
            it: 'Mangiamorte ed ex spia nell’Ufficio Misteri',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 119,
          value: {
            en: 'Former spy at the Ministry of Magic who escaped from Azkaban',
            it: 'Ex spia al Ministero della Magia evasa da Azkaban',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 130,
          value: {
            en: 'Death Eater caught again after escaping from Azkaban',
            it: 'Mangiamorte catturato di nuovo dopo l’evasione da Azkaban',
          },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 87,
          film: 4,
          value: { en: 'Lord Voldemort', it: 'Lord Voldemort' },
        },
      ],
      log: {
        en: 'Karkaroff gives his name to the court to get out of Azkaban.',
        it: 'Karkaroff fa il suo nome ai giudici per uscire da Azkaban.',
      },
      status: [{ ...NOT_SHOWN, chapter: 87, film: 4, value: 'alive' }],
    },
    'frank-longbottom': {
      chronicle: [
        ...gobletOfFireChronicles['frank-longbottom'],
        ...orderOfThePhoenixChronicles['frank-longbottom'],
      ],
      relationships: [
        ...gobletLastRelationships['frank-longbottom'],
        ...phoenixReturningLaterRelationships['frank-longbottom'],
      ],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 87,
          film: 4,
          value: { en: 'Auror', it: 'Auror' },
        },
        {
          ...NOT_SHOWN,
          chapter: 117,
          value: {
            en: 'Former Auror, a patient at St Mungo’s Hospital',
            it: 'Ex Auror, ricoverato all’Ospedale San Mungo',
          },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 87,
          film: 4,
          value: { en: 'The Longbottom family', it: 'Famiglia Paciock' },
        },
        {
          ...NOT_SHOWN,
          chapter: 103,
          film: 5,
          value: {
            en: 'The Longbottom family, and the first Order of the Phoenix',
            it: 'Famiglia Paciock e primo Ordine della Fenice',
          },
        },
      ],
      log: {
        en: 'A court led by Barty Crouch hears that the Cruciatus Curse was used on him.',
        it: 'Un tribunale guidato da Barty Crouch viene a sapere che su di lui è stata usata la Maledizione Cruciatus.',
      },
      status: [{ ...NOT_SHOWN, chapter: 87, film: 4, value: 'alive' }],
    },
    'mr-crabbe': {
      chronicle: [
        ...gobletOfFireChronicles['mr-crabbe'],
        ...orderOfThePhoenixChronicles['mr-crabbe'],
      ],
      relationships: [
        ...gobletLastRelationships['mr-crabbe'],
        ...phoenixReturningLaterRelationships['mr-crabbe'],
      ],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 90,
          film: 4,
          value: { en: 'Death Eater', it: 'Mangiamorte' },
        },
        {
          ...NOT_SHOWN,
          chapter: 130,
          value: {
            en: 'Death Eater caught at the Ministry of Magic',
            it: 'Mangiamorte catturato al Ministero della Magia',
          },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 90,
          film: 4,
          value: { en: 'Lord Voldemort', it: 'Lord Voldemort' },
        },
      ],
      log: {
        en: 'He comes back when Lord Voldemort calls, after thirteen years without looking for him.',
        it: 'Torna quando Lord Voldemort lo chiama, dopo tredici anni senza averlo cercato.',
      },
      status: [{ ...NOT_SHOWN, chapter: 90, film: 4, value: 'alive' }],
    },
    'mr-goyle': {
      chronicle: gobletOfFireChronicles['mr-goyle'],
      relationships: [
        ...gobletLastRelationships['mr-goyle'],
        ...phoenixReturningLaterRelationships['mr-goyle'],
      ],
      role: { en: 'Death Eater', it: 'Mangiamorte' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 90,
          film: 4,
          value: { en: 'Lord Voldemort', it: 'Lord Voldemort' },
        },
      ],
      log: {
        en: 'Lord Voldemort reproaches him in the graveyard for never looking for him.',
        it: 'Nel cimitero Lord Voldemort gli rimprovera di non averlo mai cercato.',
      },
      status: [{ ...NOT_SHOWN, chapter: 90, film: 4, value: 'alive' }],
    },
    'mr-nott': {
      chronicle: [
        ...gobletOfFireChronicles['mr-nott'],
        ...orderOfThePhoenixChronicles['mr-nott'],
      ],
      relationships: [
        ...gobletLastRelationships['mr-nott'],
        ...phoenixReturningLaterRelationships['mr-nott'],
      ],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 90,
          value: { en: 'Death Eater', it: 'Mangiamorte' },
        },
        {
          ...NOT_SHOWN,
          chapter: 130,
          value: {
            en: 'Death Eater caught at the Ministry of Magic',
            it: 'Mangiamorte catturato al Ministero della Magia',
          },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 90,
          value: { en: 'Lord Voldemort', it: 'Lord Voldemort' },
        },
      ],
      log: {
        en: 'Lord Voldemort interrupts him while he bows in the graveyard.',
        it: 'Lord Voldemort lo interrompe mentre si inchina nel cimitero.',
      },
      status: [{ ...NOT_SHOWN, chapter: 90, value: 'alive' }],
    },
  },
}

export const GOBLET_OF_FIRE_LAST_PLACES: Record<
  string,
  PlaceDossier<PotterVocabulary>
> = {
  'riddle-house': {
    form: 'house',
    region: 'elsewhere',
    landmark: { en: 'The boarded windows', it: 'Le finestre sbarrate' },
    log: {
      en: 'Fifty years ago a maid found the three Riddles dead in the drawing room.',
      it: 'Cinquant’anni fa una cameriera trovò i tre Riddle morti in salotto.',
    },
    filedHere: ['frank-bryce', 'nagini', 'mr-riddle', 'mrs-riddle'],
  },
  'little-hangleton': {
    form: 'village',
    region: 'elsewhere',
    landmark: { en: 'The manor on the hill', it: 'La villa sulla collina' },
    log: {
      en: 'Fifty years after the Riddles died, the village still wonders how it happened.',
      it: 'Cinquant’anni dopo la morte dei Riddle, il villaggio si chiede ancora come sia successo.',
    },
    filedHere: [],
  },
  'the-hanged-man': {
    form: 'pub',
    region: 'elsewhere',
    landmark: {
      en: 'The gossip of the village',
      it: 'Le chiacchiere del villaggio',
    },
    log: {
      en: 'On the night after the Riddles die, the whole village comes here to talk about it.',
      it: 'La sera dopo la morte dei Riddle, tutto il villaggio viene qui a parlarne.',
    },
    filedHere: ['dot'],
  },
  'little-hangleton-graveyard': {
    form: 'graveyard',
    region: 'elsewhere',
    landmark: { en: 'The grave of the Riddles', it: 'La tomba dei Riddle' },
    log: {
      en: 'Mr and Mrs Riddle and their son are buried here.',
      it: 'Qui sono sepolti i signori Riddle e il loro figlio.',
    },
    filedHere: ['mr-crabbe', 'mr-goyle', 'mr-nott'],
  },
}
