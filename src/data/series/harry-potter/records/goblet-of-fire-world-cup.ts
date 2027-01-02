import type { PlaceDossier } from '~/data/types'

import { gobletWorldCupRelationships } from './goblet-of-fire-world-cup.relationships'
import { gobletOfFireChronicles } from './goblet-of-fire.chronicle'
import { princeReturningLaterRelationships } from './half-blood-prince-returning-later.relationships'
import { phoenixReturningLaterRelationships } from './order-of-the-phoenix-returning-later.relationships'
import { orderOfThePhoenixChronicles } from './order-of-the-phoenix.chronicle'
import { NOT_SHOWN, type PotterSaga, type PotterVocabulary } from './saga'

/**
 * The players, campers and places of the Quidditch World Cup (#2783):
 * book 4 is chapters 58 to 94, and the show has not told it. Gates and what is
 * still open: docs/content-provenance/harry-potter-fourth-story.md.
 */
export const gobletOfFireWorldCup: Pick<PotterSaga, 'dossiers' | 'entries'> = {
  entries: [
    // Books: Mr Weasley says where the Portkey is (quoted). Films: the fourth shows the hill, with no naming found.
    {
      id: 'stoatshead-hill',
      kind: 'place',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 63,
      untold: NOT_SHOWN.untold,
      name: { en: 'Stoatshead Hill', it: 'Stoatshead Hill' },
      summary: {
        en: 'A steep hill near The Burrow.',
        it: 'Una collina ripida vicino alla Tana.',
      },
      visual: { art: 'stoatshead-hill', tint: 'green' },
    },
    // Books: the Weasleys arrive the day of the final. Films: the fourth one. A plain description, not a name anyone says.
    {
      id: 'world-cup-campsite',
      kind: 'place',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 64,
      revealedAtFilm: 4,
      untold: NOT_SHOWN.untold,
      name: {
        en: 'Quidditch World Cup campsite',
        it: 'Campeggio della Coppa del Mondo di Quidditch',
      },
      summary: {
        en: 'A field of tents for the witches and wizards who come to the Quidditch World Cup.',
        it: 'Un campo di tende per le streghe e i maghi che vengono alla Coppa del Mondo di Quidditch.',
      },
      visual: { art: 'world-cup-campsite', tint: 'sand' },
    },
    // Books: the final. Films: the fourth shows its opening and little of the match. A plain description, not a name anyone says.
    {
      id: 'world-cup-stadium',
      kind: 'place',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 65,
      revealedAtFilm: 4,
      untold: NOT_SHOWN.untold,
      name: {
        en: 'Quidditch World Cup stadium',
        it: 'Stadio della Coppa del Mondo di Quidditch',
      },
      summary: {
        en: 'The huge stadium built for the Quidditch World Cup.',
        it: 'L’enorme stadio costruito per la Coppa del Mondo di Quidditch.',
      },
      visual: { art: 'world-cup-stadium', tint: 'yellow' },
    },
    // Books: Harry and the Weasleys meet him when they arrive. Films: only in the trailer of the fourth.
    {
      id: 'mr-roberts',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 64,
      untold: NOT_SHOWN.untold,
      name: { en: 'Mr Roberts', it: 'Signor Roberts' },
      summary: {
        en: 'A Muggle who manages a campsite.',
        it: 'Un Babbano che gestisce un campeggio.',
      },
      visual: { art: 'mr-roberts', tint: 'ocher' },
    },
    // Books: named as the Weasleys reach the campsites. Films: not in the fourth.
    {
      id: 'mr-payne',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 64,
      untold: NOT_SHOWN.untold,
      name: { en: 'Mr Payne', it: 'Signor Payne' },
      summary: {
        en: 'A Muggle who manages a campsite.',
        it: 'Un Babbano che gestisce un campeggio.',
      },
      visual: { art: 'mr-payne', tint: 'teal' },
    },
    // Books: Harry passes him at the campsite. Films: not in the fourth.
    {
      id: 'kevin',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 64,
      untold: NOT_SHOWN.untold,
      name: { en: 'Kevin', it: 'Kevin' },
      summary: {
        en: 'A small child from a family of wizards.',
        it: 'Un bambino piccolo di una famiglia di maghi.',
      },
      visual: { art: 'kevin', tint: 'azure' },
    },
    // Books: a Ministry wizard argues with him at the campsite. Films: not in the fourth.
    {
      id: 'archie',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 64,
      untold: NOT_SHOWN.untold,
      name: { en: 'Archie', it: 'Archie' },
      summary: {
        en: 'An old wizard who does not want to wear trousers.',
        it: 'Un vecchio mago che non vuole portare i pantaloni.',
      },
      visual: { art: 'archie', tint: 'lavender' },
    },
    // Books: Seamus talks about her in the first one without her name; Harry meets her at the campsite. Films: not in the fourth.
    {
      id: 'mrs-finnigan',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 64,
      untold: NOT_SHOWN.untold,
      name: { en: 'Mrs Finnigan', it: 'Signora Finnigan' },
      summary: {
        en: 'Seamus Finnigan’s mother, an Irish witch.',
        it: 'La madre di Seamus Finnigan, una strega irlandese.',
      },
      visual: { art: 'mrs-finnigan', tint: 'green' },
    },
    // Books: Ludo Bagman tells Mr Weasley about the bet. Films: not in the fourth.
    {
      id: 'roddy-pontner',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 64,
      untold: NOT_SHOWN.untold,
      name: { en: 'Roddy Pontner', it: 'Roddy Pontner' },
      summary: {
        en: 'A wizard who bets on Quidditch.',
        it: 'Un mago che scommette sul Quidditch.',
      },
      visual: { art: 'roddy-pontner', tint: 'orange' },
    },
    // Books: Ludo Bagman tells Mr Weasley about the bet (quoted). Films: not in the fourth.
    {
      id: 'agatha-timms',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 64,
      untold: NOT_SHOWN.untold,
      name: { en: 'Agatha Timms', it: 'Agatha Timms' },
      summary: {
        en: 'A witch who owns an eel farm.',
        it: 'Una strega che possiede un allevamento di anguille.',
      },
      visual: { art: 'agatha-timms', tint: 'blue' },
    },
    // Books: she sits in the Top Box at the World Cup final. Films: in the cast of the sixth, where she goes to Snape.
    {
      id: 'narcissa-malfoy',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 65,
      revealedAtFilm: 6,
      untold: NOT_SHOWN.untold,
      name: { en: 'Narcissa Malfoy', it: 'Narcissa Malfoy' },
      summary: {
        en: 'Draco Malfoy’s mother and Lucius Malfoy’s wife.',
        it: 'La madre di Draco Malfoy e moglie di Lucius Malfoy.',
      },
      visual: { art: 'narcissa-malfoy', tint: 'ice' },
    },
    // Books: Bulgaria’s mascots at the final. Films: the word is never used in them.
    {
      id: 'veela',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 65,
      untold: NOT_SHOWN.untold,
      name: { en: 'Veela', it: 'Veela' },
      summary: {
        en: 'Magical beings who look like beautiful women. Their dance bewitches those who watch.',
        it: 'Esseri magici che sembrano donne bellissime. La loro danza strega chi le guarda.',
      },
      visual: { art: 'veela', tint: 'pink' },
    },
    // Books: Ireland’s mascots at the final. Films: the fourth has only a firework in that shape.
    {
      id: 'leprechauns',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 65,
      untold: NOT_SHOWN.untold,
      name: { en: 'Leprechauns', it: 'Lepricani' },
      summary: {
        en: 'Tiny flying creatures from Ireland.',
        it: 'Minuscole creature volanti che vengono dall’Irlanda.',
      },
      visual: { art: 'leprechauns', tint: 'acid' },
    },
    // Books: Ludo Bagman names the team at the final. Films: a player in the fourth, with no naming found.
    {
      id: 'dimitrov',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 65,
      untold: NOT_SHOWN.untold,
      name: { en: 'Dimitrov', it: 'Dimitrov' },
      summary: {
        en: 'A Chaser on Bulgaria’s Quidditch team.',
        it: 'Un Cacciatore della squadra di Quidditch della Bulgaria.',
      },
      visual: { art: 'dimitrov', tint: 'magenta' },
    },
    // Books: Ludo Bagman names the team at the final. Films: a player in the fourth, with no naming found.
    {
      id: 'ivanova',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 65,
      untold: NOT_SHOWN.untold,
      name: { en: 'Ivanova', it: 'Ivanova' },
      summary: {
        en: 'A Chaser on Bulgaria’s Quidditch team.',
        it: 'Una Cacciatrice della squadra di Quidditch della Bulgaria.',
      },
      visual: { art: 'ivanova', tint: 'orange' },
    },
    // Books: Ludo Bagman names the team at the final. Films: a player in the fourth, with no naming found.
    {
      id: 'levski',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 65,
      untold: NOT_SHOWN.untold,
      name: { en: 'Levski', it: 'Levski' },
      summary: {
        en: 'A Chaser on Bulgaria’s Quidditch team.',
        it: 'Un Cacciatore della squadra di Quidditch della Bulgaria.',
      },
      visual: { art: 'levski', tint: 'violet' },
    },
    // Books: Ludo Bagman names the team at the final. Films: a player in the fourth, with no naming found.
    {
      id: 'zograf',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 65,
      untold: NOT_SHOWN.untold,
      name: { en: 'Zograf', it: 'Zograf' },
      summary: {
        en: 'The Keeper of Bulgaria’s Quidditch team.',
        it: 'Il Portiere della squadra di Quidditch della Bulgaria.',
      },
      visual: { art: 'zograf', tint: 'flamingo' },
    },
    // Books: Ludo Bagman names the team at the final. Films: a player in the fourth, with no naming found.
    {
      id: 'vulchanov',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 65,
      untold: NOT_SHOWN.untold,
      name: { en: 'Vulchanov', it: 'Vulchanov' },
      summary: {
        en: 'A Beater on Bulgaria’s Quidditch team.',
        it: 'Un Battitore della squadra di Quidditch della Bulgaria.',
      },
      visual: { art: 'vulchanov', tint: 'ocher' },
    },
    // Books: Ludo Bagman names the team at the final. Films: a player in the fourth, with no naming found.
    {
      id: 'volkov',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 65,
      untold: NOT_SHOWN.untold,
      name: { en: 'Volkov', it: 'Volkov' },
      summary: {
        en: 'A Beater on Bulgaria’s Quidditch team.',
        it: 'Un Battitore della squadra di Quidditch della Bulgaria.',
      },
      visual: { art: 'volkov', tint: 'wine' },
    },
    // Books: Ludo Bagman names the team at the final (quoted). Films: a player in the fourth, with no naming found.
    {
      id: 'connolly',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 65,
      untold: NOT_SHOWN.untold,
      name: { en: 'Connolly', it: 'Connolly' },
      summary: {
        en: 'A Beater on Ireland’s Quidditch team.',
        it: 'Un Battitore della squadra di Quidditch dell’Irlanda.',
      },
      visual: { art: 'connolly', tint: 'teal' },
    },
    // Books: Ludo Bagman names the team at the final (quoted). Films: a player in the fourth, with no naming found.
    {
      id: 'ryan',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 65,
      untold: NOT_SHOWN.untold,
      name: { en: 'Ryan', it: 'Ryan' },
      summary: {
        en: 'The Keeper of Ireland’s Quidditch team.',
        it: 'Il Portiere della squadra di Quidditch dell’Irlanda.',
      },
      visual: { art: 'ryan', tint: 'blue' },
    },
    // Books: Ludo Bagman names the team at the final (quoted). Films: a player in the fourth, with no naming found in the sources.
    {
      id: 'troy',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 65,
      untold: NOT_SHOWN.untold,
      name: { en: 'Troy', it: 'Troy' },
      summary: {
        en: 'A Chaser on Ireland’s Quidditch team.',
        it: 'Un Cacciatore della squadra di Quidditch dell’Irlanda.',
      },
      visual: { art: 'troy', tint: 'green' },
    },
    // Books: Ludo Bagman names the team at the final (quoted). Films: a player in the fourth, with no naming found in the sources.
    {
      id: 'mullet',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 65,
      untold: NOT_SHOWN.untold,
      name: { en: 'Mullet', it: 'Mullet' },
      summary: {
        en: 'A Chaser on Ireland’s Quidditch team.',
        it: 'Una Cacciatrice della squadra di Quidditch dell’Irlanda.',
      },
      visual: { art: 'mullet', tint: 'yellow' },
    },
    // Books: Ludo Bagman names the team at the final (quoted). Films: a player in the fourth, with no naming found in the sources.
    {
      id: 'moran',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 65,
      untold: NOT_SHOWN.untold,
      name: { en: 'Moran', it: 'Moran' },
      summary: {
        en: 'A Chaser on Ireland’s Quidditch team.',
        it: 'Una Cacciatrice della squadra di Quidditch dell’Irlanda.',
      },
      visual: { art: 'moran', tint: 'lavender' },
    },
    // Books: Ludo Bagman names the team at the final (quoted). Films: a player in the fourth, with no naming found.
    {
      id: 'quigley',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 65,
      untold: NOT_SHOWN.untold,
      name: { en: 'Quigley', it: 'Quigley' },
      summary: {
        en: 'A Beater on Ireland’s Quidditch team.',
        it: 'Un Battitore della squadra di Quidditch dell’Irlanda.',
      },
      visual: { art: 'quigley', tint: 'azure' },
    },
    // Books: Ludo Bagman names the team at the final (quoted). Films: a player in the fourth, with no naming found.
    {
      id: 'aidan-lynch',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 65,
      untold: NOT_SHOWN.untold,
      name: { en: 'Aidan Lynch', it: 'Aidan Lynch' },
      summary: {
        en: 'The Seeker of Ireland’s Quidditch team.',
        it: 'Il Cercatore della squadra di Quidditch dell’Irlanda.',
      },
      visual: { art: 'aidan-lynch', tint: 'acid' },
    },
    // Books: Ludo Bagman presents him before the final. Films: not in the fourth.
    {
      id: 'hassan-mostafa',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 65,
      untold: NOT_SHOWN.untold,
      name: { en: 'Hassan Mostafa', it: 'Hassan Mostafa' },
      summary: {
        en: 'An Egyptian wizard who referees Quidditch.',
        it: 'Un mago egiziano che fa l’arbitro di Quidditch.',
      },
      visual: { art: 'hassan-mostafa', tint: 'sand' },
    },
    // Books: the night after the final. Films: only in the trailer of the fourth.
    {
      id: 'mrs-roberts',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 66,
      untold: NOT_SHOWN.untold,
      name: { en: 'Mrs Roberts', it: 'Signora Roberts' },
      summary: {
        en: 'The wife of a Muggle who manages a campsite.',
        it: 'La moglie di un Babbano che gestisce un campeggio.',
      },
      visual: { art: 'mrs-roberts', tint: 'magenta' },
    },
    // Books: in the Quidditch book that Harry is reading. Films: not in the fourth.
    {
      id: 'joey-jenkins',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 79,
      untold: NOT_SHOWN.untold,
      name: { en: 'Joey Jenkins', it: 'Joey Jenkins' },
      summary: {
        en: 'A Beater for the Chudley Cannons, a Quidditch team.',
        it: 'Un Battitore dei Cannoni di Chudley, una squadra di Quidditch.',
      },
      visual: { art: 'joey-jenkins', tint: 'orange' },
    },
  ],
  dossiers: {
    'mr-roberts': {
      chronicle: gobletOfFireChronicles['mr-roberts'],
      relationships: gobletWorldCupRelationships['mr-roberts'],
      role: { en: 'Campsite manager', it: 'Gestore di un campeggio' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 64,
          value: { en: 'The Roberts family', it: 'Famiglia Roberts' },
        },
      ],
      log: {
        en: 'He grows suspicious of his strange guests, and wizards keep changing his memory.',
        it: 'Gli ospiti strani lo insospettiscono, e i maghi continuano a modificargli la memoria.',
      },
      status: [{ ...NOT_SHOWN, chapter: 64, value: 'alive' }],
    },
    'mr-payne': {
      chronicle: gobletOfFireChronicles['mr-payne'],
      relationships: gobletWorldCupRelationships['mr-payne'],
      role: { en: 'Campsite manager', it: 'Gestore di un campeggio' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 64,
          value: { en: 'None known', it: 'Nessuna nota' },
        },
      ],
      log: {
        en: 'The Diggorys stay at his campsite, next to the one where the Weasleys are.',
        it: 'I Diggory stanno nel suo campeggio, accanto a quello dei Weasley.',
      },
      status: [{ ...NOT_SHOWN, chapter: 64, value: 'alive' }],
    },
    'kevin': {
      chronicle: gobletOfFireChronicles.kevin,
      relationships: gobletWorldCupRelationships.kevin,
      role: {
        en: 'Child at the Quidditch World Cup',
        it: 'Bambino alla Coppa del Mondo di Quidditch',
      },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 64,
          value: { en: 'None known', it: 'Nessuna nota' },
        },
      ],
      log: {
        en: 'He makes a slug swell with his father’s wand, until his mother stops him.',
        it: 'Fa gonfiare un lumacone con la bacchetta del padre, finché la madre non lo ferma.',
      },
      status: [{ ...NOT_SHOWN, chapter: 64, value: 'alive' }],
    },
    'archie': {
      chronicle: gobletOfFireChronicles.archie,
      relationships: gobletWorldCupRelationships.archie,
      role: {
        en: 'Wizard at the Quidditch World Cup',
        it: 'Mago alla Coppa del Mondo di Quidditch',
      },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 64,
          value: { en: 'None known', it: 'Nessuna nota' },
        },
      ],
      log: {
        en: 'He wears a flowered nightdress to look like a Muggle, and makes Hermione laugh.',
        it: 'Porta una camicia da notte a fiori per sembrare un Babbano, e fa ridere Hermione.',
      },
      status: [{ ...NOT_SHOWN, chapter: 64, value: 'alive' }],
    },
    'mrs-finnigan': {
      chronicle: gobletOfFireChronicles['mrs-finnigan'],
      relationships: [
        ...gobletWorldCupRelationships['mrs-finnigan'],
        ...phoenixReturningLaterRelationships['mrs-finnigan'],
      ],
      role: { en: 'Seamus’s mother', it: 'Madre di Seamus' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 64,
          value: { en: 'The Finnigan family', it: 'Famiglia Finnigan' },
        },
      ],
      log: {
        en: 'She sits with Seamus and Dean in front of a tent covered in shamrocks.',
        it: 'È seduta con Seamus e Dean davanti a una tenda coperta di trifogli.',
      },
      status: [{ ...NOT_SHOWN, chapter: 64, value: 'alive' }],
    },
    'roddy-pontner': {
      chronicle: gobletOfFireChronicles['roddy-pontner'],
      relationships: gobletWorldCupRelationships['roddy-pontner'],
      role: {
        en: 'Wizard who bets on the final',
        it: 'Mago che scommette sulla finale',
      },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 64,
          value: { en: 'None known', it: 'Nessuna nota' },
        },
      ],
      log: {
        en: 'He bets that Bulgaria will score the first goal of the final.',
        it: 'Scommette che sarà la Bulgaria a segnare il primo gol della finale.',
      },
      status: [{ ...NOT_SHOWN, chapter: 64, value: 'alive' }],
    },
    'agatha-timms': {
      chronicle: gobletOfFireChronicles['agatha-timms'],
      relationships: gobletWorldCupRelationships['agatha-timms'],
      role: { en: 'Eel farmer', it: 'Allevatrice di anguille' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 64,
          value: { en: 'None known', it: 'Nessuna nota' },
        },
      ],
      log: {
        en: 'She bets half of her farm that the final will last a week.',
        it: 'Scommette metà del suo allevamento che la finale durerà una settimana.',
      },
      status: [{ ...NOT_SHOWN, chapter: 64, value: 'alive' }],
    },
    'narcissa-malfoy': {
      chronicle: [
        ...gobletOfFireChronicles['narcissa-malfoy'],
        ...orderOfThePhoenixChronicles['narcissa-malfoy'],
      ],
      relationships: [
        ...gobletWorldCupRelationships['narcissa-malfoy'],
        ...phoenixReturningLaterRelationships['narcissa-malfoy'],
        ...princeReturningLaterRelationships['narcissa-malfoy'],
      ],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 65,
          film: 6,
          value: { en: 'Draco’s mother', it: 'Madre di Draco' },
        },
        {
          ...NOT_SHOWN,
          chapter: 134,
          film: 6,
          value: {
            en: 'Draco’s mother, who asks Snape to protect him',
            it: 'Madre di Draco, chiede a Piton di proteggerlo',
          },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 65,
          film: 6,
          value: { en: 'The Malfoy family', it: 'Famiglia Malfoy' },
        },
      ],
      log: {
        en: 'Her son Draco started at Hogwarts in the same year as Harry.',
        it: 'Suo figlio Draco ha iniziato Hogwarts nello stesso anno di Harry.',
      },
      status: [{ ...NOT_SHOWN, chapter: 65, film: 6, value: 'alive' }],
    },
    'veela': {
      chronicle: gobletOfFireChronicles.veela,
      relationships: gobletWorldCupRelationships.veela,
      role: {
        en: 'Mascots of Bulgaria’s team',
        it: 'Mascotte della squadra bulgara',
      },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 65,
          value: {
            en: 'Bulgaria’s national Quidditch team',
            it: 'Nazionale bulgara di Quidditch',
          },
        },
      ],
      log: {
        en: 'They dance before the final, and the crowd cannot look away.',
        it: 'Ballano prima della finale, e il pubblico non riesce a distogliere lo sguardo.',
      },
      status: [{ ...NOT_SHOWN, chapter: 65, value: 'alive' }],
    },
    'leprechauns': {
      chronicle: gobletOfFireChronicles.leprechauns,
      relationships: gobletWorldCupRelationships.leprechauns,
      role: {
        en: 'Mascots of Ireland’s team',
        it: 'Mascotte della squadra irlandese',
      },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 65,
          value: {
            en: 'Ireland’s national Quidditch team',
            it: 'Nazionale irlandese di Quidditch',
          },
        },
      ],
      log: {
        en: 'They draw shapes in the air above the stadium and throw coins to the crowd.',
        it: 'Disegnano figure nell’aria sopra lo stadio e lanciano monete al pubblico.',
      },
      status: [{ ...NOT_SHOWN, chapter: 65, value: 'alive' }],
    },
    'dimitrov': {
      chronicle: gobletOfFireChronicles.dimitrov,
      relationships: gobletWorldCupRelationships.dimitrov,
      role: { en: 'Chaser for Bulgaria', it: 'Cacciatore della Bulgaria' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 65,
          value: {
            en: 'Bulgaria’s national Quidditch team',
            it: 'Nazionale bulgara di Quidditch',
          },
        },
      ],
      log: {
        en: 'He flies straight into Moran during the final, and the referee gives Ireland a penalty.',
        it: 'Durante la finale vola addosso a Moran, e l’arbitro assegna un rigore all’Irlanda.',
      },
      status: [{ ...NOT_SHOWN, chapter: 65, value: 'alive' }],
    },
    'ivanova': {
      chronicle: gobletOfFireChronicles.ivanova,
      relationships: gobletWorldCupRelationships.ivanova,
      role: { en: 'Chaser for Bulgaria', it: 'Cacciatrice della Bulgaria' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 65,
          value: {
            en: 'Bulgaria’s national Quidditch team',
            it: 'Nazionale bulgara di Quidditch',
          },
        },
      ],
      log: {
        en: 'She scores Bulgaria’s only goal in the final.',
        it: 'Segna l’unico gol della Bulgaria nella finale.',
      },
      status: [{ ...NOT_SHOWN, chapter: 65, value: 'alive' }],
    },
    'levski': {
      chronicle: gobletOfFireChronicles.levski,
      relationships: gobletWorldCupRelationships.levski,
      role: { en: 'Chaser for Bulgaria', it: 'Cacciatore della Bulgaria' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 65,
          value: {
            en: 'Bulgaria’s national Quidditch team',
            it: 'Nazionale bulgara di Quidditch',
          },
        },
      ],
      log: {
        en: 'He loses the ball, and Ireland scores the first goal of the final.',
        it: 'Perde la palla, e l’Irlanda segna il primo gol della finale.',
      },
      status: [{ ...NOT_SHOWN, chapter: 65, value: 'alive' }],
    },
    'zograf': {
      chronicle: gobletOfFireChronicles.zograf,
      relationships: gobletWorldCupRelationships.zograf,
      role: { en: 'Keeper for Bulgaria', it: 'Portiere della Bulgaria' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 65,
          value: {
            en: 'Bulgaria’s national Quidditch team',
            it: 'Nazionale bulgara di Quidditch',
          },
        },
      ],
      log: {
        en: 'He fouls Mullet with his elbows and gives Ireland a penalty.',
        it: 'Commette fallo su Mullet con i gomiti e causa un rigore per l’Irlanda.',
      },
      status: [{ ...NOT_SHOWN, chapter: 65, value: 'alive' }],
    },
    'vulchanov': {
      chronicle: gobletOfFireChronicles.vulchanov,
      relationships: gobletWorldCupRelationships.vulchanov,
      role: { en: 'Beater for Bulgaria', it: 'Battitore della Bulgaria' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 65,
          value: {
            en: 'Bulgaria’s national Quidditch team',
            it: 'Nazionale bulgara di Quidditch',
          },
        },
      ],
      log: {
        en: 'He plays in the final against Ireland.',
        it: 'Gioca la finale contro l’Irlanda.',
      },
      status: [{ ...NOT_SHOWN, chapter: 65, value: 'alive' }],
    },
    'volkov': {
      chronicle: gobletOfFireChronicles.volkov,
      relationships: gobletWorldCupRelationships.volkov,
      role: { en: 'Beater for Bulgaria', it: 'Battitore della Bulgaria' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 65,
          value: {
            en: 'Bulgaria’s national Quidditch team',
            it: 'Nazionale bulgara di Quidditch',
          },
        },
      ],
      log: {
        en: 'He flies in with his team before the final against Ireland.',
        it: 'Entra in volo con la squadra prima della finale contro l’Irlanda.',
      },
      status: [{ ...NOT_SHOWN, chapter: 65, value: 'alive' }],
    },
    'connolly': {
      chronicle: gobletOfFireChronicles.connolly,
      relationships: gobletWorldCupRelationships.connolly,
      role: { en: 'Beater for Ireland', it: 'Battitore dell’Irlanda' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 65,
          value: {
            en: 'Ireland’s national Quidditch team',
            it: 'Nazionale irlandese di Quidditch',
          },
        },
      ],
      log: {
        en: 'After the final he helps Lynch to stand in the Top Box.',
        it: 'Dopo la finale aiuta Lynch a stare in piedi in tribuna d’onore.',
      },
      status: [{ ...NOT_SHOWN, chapter: 65, value: 'alive' }],
    },
    'ryan': {
      chronicle: gobletOfFireChronicles.ryan,
      relationships: gobletWorldCupRelationships.ryan,
      role: { en: 'Keeper for Ireland', it: 'Portiere dell’Irlanda' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 65,
          value: {
            en: 'Ireland’s national Quidditch team',
            it: 'Nazionale irlandese di Quidditch',
          },
        },
      ],
      log: {
        en: 'He lets in only one goal during the final.',
        it: 'Subisce un solo gol durante la finale.',
      },
      status: [{ ...NOT_SHOWN, chapter: 65, value: 'alive' }],
    },
    'troy': {
      chronicle: gobletOfFireChronicles.troy,
      relationships: gobletWorldCupRelationships.troy,
      role: { en: 'Chaser for Ireland', it: 'Cacciatore dell’Irlanda' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 65,
          value: {
            en: 'Ireland’s national Quidditch team',
            it: 'Nazionale irlandese di Quidditch',
          },
        },
      ],
      log: {
        en: 'He scores the first goal of the final.',
        it: 'Segna il primo gol della finale.',
      },
      status: [{ ...NOT_SHOWN, chapter: 65, value: 'alive' }],
    },
    'mullet': {
      chronicle: gobletOfFireChronicles.mullet,
      relationships: gobletWorldCupRelationships.mullet,
      role: { en: 'Chaser for Ireland', it: 'Cacciatrice dell’Irlanda' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 65,
          value: {
            en: 'Ireland’s national Quidditch team',
            it: 'Nazionale irlandese di Quidditch',
          },
        },
      ],
      log: {
        en: 'A foul on her gives Ireland a penalty in the final.',
        it: 'Un fallo su di lei vale un rigore per l’Irlanda nella finale.',
      },
      status: [{ ...NOT_SHOWN, chapter: 65, value: 'alive' }],
    },
    'moran': {
      chronicle: gobletOfFireChronicles.moran,
      relationships: gobletWorldCupRelationships.moran,
      role: { en: 'Chaser for Ireland', it: 'Cacciatrice dell’Irlanda' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 65,
          value: {
            en: 'Ireland’s national Quidditch team',
            it: 'Nazionale irlandese di Quidditch',
          },
        },
      ],
      log: {
        en: 'She and the other Irish Chasers pass the ball so fast that Bagman can only say their names.',
        it: 'Lei e gli altri Cacciatori irlandesi passano la palla così in fretta che Bagman riesce solo a dirne i nomi.',
      },
      status: [{ ...NOT_SHOWN, chapter: 65, value: 'alive' }],
    },
    'quigley': {
      chronicle: gobletOfFireChronicles.quigley,
      relationships: gobletWorldCupRelationships.quigley,
      role: { en: 'Beater for Ireland', it: 'Battitore dell’Irlanda' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 65,
          value: {
            en: 'Ireland’s national Quidditch team',
            it: 'Nazionale irlandese di Quidditch',
          },
        },
      ],
      log: {
        en: 'He hits a Bludger at Viktor Krum and breaks his nose.',
        it: 'Colpisce un Bolide verso Viktor Krum e gli rompe il naso.',
      },
      status: [{ ...NOT_SHOWN, chapter: 65, value: 'alive' }],
    },
    'aidan-lynch': {
      chronicle: gobletOfFireChronicles['aidan-lynch'],
      relationships: gobletWorldCupRelationships['aidan-lynch'],
      role: { en: 'Seeker for Ireland', it: 'Cercatore dell’Irlanda' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 65,
          value: {
            en: 'Ireland’s national Quidditch team',
            it: 'Nazionale irlandese di Quidditch',
          },
        },
      ],
      log: {
        en: 'Viktor Krum pretends to dive for the Snitch. Lynch follows him and crashes into the ground.',
        it: 'Viktor Krum finge di scendere in picchiata sul Boccino. Lynch lo segue e si schianta a terra.',
      },
      status: [{ ...NOT_SHOWN, chapter: 65, value: 'alive' }],
    },
    'hassan-mostafa': {
      chronicle: gobletOfFireChronicles['hassan-mostafa'],
      relationships: gobletWorldCupRelationships['hassan-mostafa'],
      role: {
        en: 'Referee of the Quidditch World Cup final',
        it: 'Arbitro della finale della Coppa del Mondo di Quidditch',
      },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 65,
          value: { en: 'None known', it: 'Nessuna nota' },
        },
      ],
      log: {
        en: 'The Veela distract him during the final, and then he wants them off the pitch.',
        it: 'Le Veela lo distraggono durante la finale, e poi lui le vuole fuori dal campo.',
      },
      status: [{ ...NOT_SHOWN, chapter: 65, value: 'alive' }],
    },
    'mrs-roberts': {
      chronicle: gobletOfFireChronicles['mrs-roberts'],
      relationships: gobletWorldCupRelationships['mrs-roberts'],
      role: { en: 'Mr Roberts’s wife', it: 'Moglie del signor Roberts' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 66,
          value: { en: 'The Roberts family', it: 'Famiglia Roberts' },
        },
      ],
      log: {
        en: 'Masked wizards lift her into the air at night, with her husband and children.',
        it: 'Di notte dei maghi mascherati la sollevano in aria, con il marito e i figli.',
      },
      status: [{ ...NOT_SHOWN, chapter: 66, value: 'alive' }],
    },
    'joey-jenkins': {
      chronicle: gobletOfFireChronicles['joey-jenkins'],
      relationships: gobletWorldCupRelationships['joey-jenkins'],
      role: {
        en: 'Beater for the Chudley Cannons',
        it: 'Battitore dei Cannoni di Chudley',
      },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 79,
          value: { en: 'The Chudley Cannons', it: 'Cannoni di Chudley' },
        },
      ],
      log: {
        en: 'Harry watches him hit a Bludger in a moving picture in a book.',
        it: 'Harry lo guarda colpire un Bolide in una figura animata di un libro.',
      },
      status: [{ ...NOT_SHOWN, chapter: 79, value: 'unknown' }],
    },
  },
}

export const GOBLET_OF_FIRE_WORLD_CUP_PLACES: Record<
  string,
  PlaceDossier<PotterVocabulary>
> = {
  'stoatshead-hill': {
    form: 'hill',
    region: 'devon',
    landmark: {
      en: 'The rabbit holes in the grass',
      it: 'Le tane dei conigli nell’erba',
    },
    log: {
      en: 'Harry, Hermione and the Weasleys climb it early in the morning. An old boot at the top is their Portkey.',
      it: 'Harry, Hermione e i Weasley la salgono di mattina presto. In cima, un vecchio stivale è la loro Passaporta.',
    },
    filedHere: ['amos-diggory'],
  },
  'world-cup-campsite': {
    form: 'campsite',
    region: 'elsewhere',
    landmark: { en: 'The long rows of tents', it: 'Le lunghe file di tende' },
    log: {
      en: 'Harry, Hermione and the Weasleys camp here on the night of the final.',
      it: 'Harry, Hermione e i Weasley si accampano qui per la notte della finale.',
    },
    filedHere: [
      'mr-roberts',
      'kevin',
      'archie',
      'mrs-finnigan',
      'cuthbert-mockridge',
      'gilbert-wimple',
      'arnold-peasegood',
      'bode',
      'croaker',
      'mrs-roberts',
    ],
  },
  'world-cup-stadium': {
    form: 'stadium',
    region: 'elsewhere',
    landmark: {
      en: 'The stands around the pitch',
      it: 'Gli spalti intorno al campo',
    },
    log: {
      en: 'Harry watches the final between Ireland and Bulgaria here.',
      it: 'Harry guarda qui la finale tra Irlanda e Bulgaria.',
    },
    filedHere: [
      'winky',
      'bulgarian-minister',
      'narcissa-malfoy',
      'veela',
      'leprechauns',
      'dimitrov',
      'ivanova',
      'levski',
      'zograf',
      'vulchanov',
      'volkov',
      'connolly',
      'ryan',
      'troy',
      'mullet',
      'moran',
      'quigley',
      'aidan-lynch',
      'hassan-mostafa',
    ],
  },
}
