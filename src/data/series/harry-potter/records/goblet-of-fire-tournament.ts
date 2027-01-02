import type { PlaceDossier } from '~/data/types'

import { gobletTournamentRelationships } from './goblet-of-fire-tournament.relationships'
import { gobletOfFireChronicles } from './goblet-of-fire.chronicle'
import { princeReturningLaterRelationships } from './half-blood-prince-returning-later.relationships'
import { phoenixReturningLaterRelationships } from './order-of-the-phoenix-returning-later.relationships'
import { orderOfThePhoenixChronicles } from './order-of-the-phoenix.chronicle'
import { NOT_SHOWN, type PotterSaga, type PotterVocabulary } from './saga'

/**
 * The schools, creatures and places of the tournament (#2786):
 * book 4 is chapters 58 to 94, and the show has not told it. Gates and what is
 * still open: docs/content-provenance/harry-potter-fourth-story.md.
 */
export const gobletOfFireTournament: Pick<PotterSaga, 'dossiers' | 'entries'> =
  {
    entries: [
      // Books: a lost French girl asks for her in the wood; she is first seen at chapter 72. Films: she enters the Great Hall in the fourth, which says nothing of giants.
      {
        id: 'madame-maxime',
        kind: 'character',
        revealedAtEpisode: NOT_SHOWN.episode,
        revealedAtChapter: 66,
        revealedAtFilm: 4,
        untold: NOT_SHOWN.untold,
        name: { en: 'Madame Maxime', it: 'Madame Maxime' },
        summary: {
          en: 'A woman who travels with a group of Beauxbatons students.',
          it: 'Una donna che viaggia con un gruppo di studenti di Beauxbatons.',
        },
        visual: { art: 'madame-maxime', tint: 'wine' },
      },
      // Books: Hermione names it after meeting a lost French girl. Films: Dumbledore welcomes its students in the fourth.
      {
        id: 'beauxbatons',
        kind: 'place',
        revealedAtEpisode: NOT_SHOWN.episode,
        revealedAtChapter: 66,
        revealedAtFilm: 4,
        untold: NOT_SHOWN.untold,
        name: { en: 'Beauxbatons', it: 'Beauxbatons' },
        summary: {
          en: 'A school of magic whose students speak French.',
          it: 'Una scuola di magia i cui studenti parlano francese.',
        },
        visual: { art: 'beauxbatons', tint: 'lavender' },
      },
      // Books: Draco talks about it on the train, and Hermione explains. Films: Dumbledore welcomes its students in the fourth.
      {
        id: 'durmstrang',
        kind: 'place',
        revealedAtEpisode: NOT_SHOWN.episode,
        revealedAtChapter: 68,
        revealedAtFilm: 4,
        untold: NOT_SHOWN.untold,
        name: { en: 'Durmstrang Institute', it: 'Istituto Durmstrang' },
        summary: {
          en: 'A school of magic in the north of Europe.',
          it: 'Una scuola di magia nel nord dell’Europa.',
        },
        visual: { art: 'durmstrang', tint: 'red' },
      },
      // Books: Hagrid shows them at the first lesson of the year. Films: not in the fourth.
      {
        id: 'blast-ended-skrewts',
        kind: 'character',
        revealedAtEpisode: NOT_SHOWN.episode,
        revealedAtChapter: 70,
        untold: NOT_SHOWN.untold,
        name: { en: 'Blast-Ended Skrewts', it: 'Schiopodi Sparacoda' },
        summary: {
          en: 'Creatures that shoot sparks or fire from one end. Hagrid raises them.',
          it: 'Creature che sparano scintille o fuoco da un’estremità. Le alleva Hagrid.',
        },
        visual: { art: 'blast-ended-skrewts', tint: 'orange' },
      },
      // Books: it lands in front of the school, and the guests live in it. Films: the same arrival in the fourth. A plain description, not a name anyone says.
      {
        id: 'beauxbatons-carriage',
        kind: 'place',
        revealedAtEpisode: NOT_SHOWN.episode,
        revealedAtChapter: 72,
        revealedAtFilm: 4,
        untold: NOT_SHOWN.untold,
        name: { en: 'Beauxbatons carriage', it: 'Carrozza di Beauxbatons' },
        summary: {
          en: 'The huge flying carriage of Beauxbatons.',
          it: 'L’enorme carrozza volante di Beauxbatons.',
        },
        visual: { art: 'beauxbatons-carriage', tint: 'azure' },
      },
      // Books: it comes up from the lake, and the guests live on board. Films: the same arrival in the fourth, where Karkaroff is first seen in the Great Hall. A plain description, not a name anyone says.
      {
        id: 'durmstrang-ship',
        kind: 'place',
        revealedAtEpisode: NOT_SHOWN.episode,
        revealedAtChapter: 72,
        revealedAtFilm: 4,
        untold: NOT_SHOWN.untold,
        name: { en: 'Durmstrang ship', it: 'Nave di Durmstrang' },
        summary: {
          en: 'The ship that brings the Durmstrang students to Hogwarts.',
          it: 'La nave che porta gli studenti di Durmstrang a Hogwarts.',
        },
        visual: { art: 'durmstrang-ship', tint: 'teal' },
      },
      // Books: Karkaroff speaks to him after the feast. Films: not in the fourth.
      {
        id: 'poliakoff',
        kind: 'character',
        revealedAtEpisode: NOT_SHOWN.episode,
        revealedAtChapter: 73,
        untold: NOT_SHOWN.untold,
        name: { en: 'Poliakoff', it: 'Poliakoff' },
        summary: {
          en: 'A Durmstrang student who comes to Hogwarts for the tournament.',
          it: 'Uno studente di Durmstrang che viene a Hogwarts per il torneo.',
        },
        visual: { art: 'poliakoff', tint: 'sand' },
      },
      // Books: Ollivander names him before the first task. Films: not in the fourth.
      {
        id: 'gregorovitch',
        kind: 'character',
        revealedAtEpisode: NOT_SHOWN.episode,
        revealedAtChapter: 75,
        untold: NOT_SHOWN.untold,
        name: { en: 'Gregorovitch', it: 'Gregorovitch' },
        summary: {
          en: 'A wizard who makes wands.',
          it: 'Un mago che fabbrica bacchette.',
        },
        visual: { art: 'gregorovitch', tint: 'ocher' },
      },
      // Books: Charlie names the breeds to Hagrid in the forest. Films: Hagrid shows the dragons in the fourth and names this one; Crouch names it again at the draw.
      {
        id: 'hungarian-horntail',
        kind: 'character',
        revealedAtEpisode: NOT_SHOWN.episode,
        revealedAtChapter: 76,
        revealedAtFilm: 4,
        untold: NOT_SHOWN.untold,
        name: { en: 'Hungarian Horntail', it: 'Ungaro Spinato' },
        summary: {
          en: 'A very dangerous dragon with a spiked tail, brought to Hogwarts for the Triwizard Tournament.',
          it: 'Un drago molto pericoloso con la coda irta di punte, portato a Hogwarts per il Torneo Tremaghi.',
        },
        visual: { art: 'hungarian-horntail', tint: 'acid' },
      },
      // Books: Charlie names the breeds to Hagrid in the forest. Films: Crouch names her at the draw in the fourth, and only a model of her is drawn.
      {
        id: 'chinese-fireball',
        kind: 'character',
        revealedAtEpisode: NOT_SHOWN.episode,
        revealedAtChapter: 76,
        revealedAtFilm: 4,
        untold: NOT_SHOWN.untold,
        name: { en: 'Chinese Fireball', it: 'Petardo Cinese' },
        summary: {
          en: 'A dragon of a Chinese breed, brought to Hogwarts for the Triwizard Tournament.',
          it: 'Un drago di razza cinese, portato a Hogwarts per il Torneo Tremaghi.',
        },
        visual: { art: 'chinese-fireball', tint: 'red' },
      },
      // Books: Charlie names the breeds to Hagrid in the forest; this one is silvery blue. Films: Crouch names her at the draw in the fourth, where the wiki says she is yellow.
      {
        id: 'swedish-short-snout',
        kind: 'character',
        revealedAtEpisode: NOT_SHOWN.episode,
        revealedAtChapter: 76,
        revealedAtFilm: 4,
        untold: NOT_SHOWN.untold,
        name: { en: 'Swedish Short-Snout', it: 'Grugnocorto Svedese' },
        summary: {
          en: 'A dragon of a Swedish breed, brought to Hogwarts for the Triwizard Tournament.',
          it: 'Un drago di razza svedese, portato a Hogwarts per il Torneo Tremaghi.',
        },
        visual: { art: 'swedish-short-snout', tint: 'blue' },
      },
      // Books: Charlie names the breeds to Hagrid in the forest; Ron names this breed in the first story, and the record is this one dragon. Films: Crouch calls her the Welsh Green at the draw in the fourth.
      {
        id: 'common-welsh-green',
        kind: 'character',
        revealedAtEpisode: NOT_SHOWN.episode,
        revealedAtChapter: 76,
        revealedAtFilm: 4,
        untold: NOT_SHOWN.untold,
        name: { en: 'Common Welsh Green', it: 'Gallese Comune Verde' },
        summary: {
          en: 'A green dragon of a Welsh breed, brought to Hogwarts for the Triwizard Tournament.',
          it: 'Un drago verde di razza gallese, portato a Hogwarts per il Torneo Tremaghi.',
        },
        visual: { art: 'common-welsh-green', tint: 'green' },
      },
      // Books: Fleur calls her name on the shore. Films: the same rescue in the fourth, where she is in the cast and Fleur says only “my little sister”.
      {
        id: 'gabrielle-delacour',
        kind: 'character',
        revealedAtEpisode: NOT_SHOWN.episode,
        revealedAtChapter: 83,
        revealedAtFilm: 4,
        untold: NOT_SHOWN.untold,
        name: { en: 'Gabrielle Delacour', it: 'Gabrielle Delacour' },
        summary: {
          en: 'Fleur Delacour’s little sister.',
          it: 'La sorella minore di Fleur Delacour.',
        },
        visual: { art: 'gabrielle-delacour', tint: 'pink' },
      },
      // Books: the judges name her when they give the marks. Films: named only on drawings made for the fourth, not in it.
      {
        id: 'murcus',
        kind: 'character',
        revealedAtEpisode: NOT_SHOWN.episode,
        revealedAtChapter: 83,
        untold: NOT_SHOWN.untold,
        name: { en: 'Murcus', it: 'Murcus' },
        summary: {
          en: 'The chief of the merpeople who live in the Hogwarts lake.',
          it: 'Il capo dei Maridi che vivono nel lago di Hogwarts.',
        },
        visual: { art: 'murcus', tint: 'cyan' },
      },
      // Books: Harry swims here in the second task. Films: the same task in the fourth. A plain description, not a name anyone says.
      {
        id: 'merpeople-village',
        kind: 'place',
        revealedAtEpisode: NOT_SHOWN.episode,
        revealedAtChapter: 83,
        revealedAtFilm: 4,
        untold: NOT_SHOWN.untold,
        name: { en: 'Merpeople village', it: 'Villaggio dei Maridi' },
        summary: {
          en: 'The village of the merpeople, at the bottom of the Hogwarts lake.',
          it: 'Il villaggio dei Maridi, in fondo al lago di Hogwarts.',
        },
        visual: { art: 'merpeople-village', tint: 'green' },
      },
      // Books: Bagman shows the champions the young hedges on the Quidditch pitch. Films: the third task in the fourth, where the maze fills a valley.
      {
        id: 'triwizard-maze',
        kind: 'place',
        revealedAtEpisode: NOT_SHOWN.episode,
        revealedAtChapter: 85,
        revealedAtFilm: 4,
        untold: NOT_SHOWN.untold,
        name: { en: 'Triwizard maze', it: 'Labirinto del Torneo Tremaghi' },
        summary: {
          en: 'A maze of hedges grown at Hogwarts for the third task of the tournament.',
          it: 'Un labirinto di siepi cresciuto a Hogwarts per la terza prova del torneo.',
        },
        visual: { art: 'triwizard-maze', tint: 'yellow' },
      },
      // Books: Harry meets her on the way to the cup. Films: not in the fourth. A plain description, not a name.
      {
        id: 'maze-sphinx',
        kind: 'character',
        revealedAtEpisode: NOT_SHOWN.episode,
        revealedAtChapter: 88,
        untold: NOT_SHOWN.untold,
        name: { en: 'Sphinx of the maze', it: 'Sfinge del labirinto' },
        summary: {
          en: 'A creature with a lion’s body and a woman’s head, met in the third task.',
          it: 'Una creatura con il corpo di leone e la testa di donna, incontrata nella terza prova.',
        },
        visual: { art: 'maze-sphinx', tint: 'violet' },
      },
    ],
    dossiers: {
      'madame-maxime': {
        chronicle: [
          ...gobletOfFireChronicles['madame-maxime'],
          ...orderOfThePhoenixChronicles['madame-maxime'],
        ],
        relationships: [
          ...gobletTournamentRelationships['madame-maxime'],
          ...phoenixReturningLaterRelationships['madame-maxime'],
          ...princeReturningLaterRelationships['madame-maxime'],
        ],
        role: [
          {
            ...NOT_SHOWN,
            chapter: 66,
            film: 4,
            value: {
              en: 'Companion of the Beauxbatons students',
              it: 'Accompagnatrice degli studenti di Beauxbatons',
            },
          },
          {
            ...NOT_SHOWN,
            chapter: 72,
            film: 4,
            value: {
              en: 'Headmistress of Beauxbatons',
              it: 'Preside di Beauxbatons',
            },
          },
          {
            ...NOT_SHOWN,
            chapter: 80,
            value: {
              en: 'Headmistress of Beauxbatons. Hagrid believes she is half-giant',
              it: 'Preside di Beauxbatons. Hagrid la crede una mezzogigante',
            },
          },
        ],
        affiliation: [
          {
            ...NOT_SHOWN,
            chapter: 66,
            film: 4,
            value: { en: 'Beauxbatons', it: 'Beauxbatons' },
          },
        ],
        log: {
          en: 'The students she travels with speak French and call her Madame.',
          it: 'Gli studenti che viaggiano con lei parlano francese e la chiamano Madame.',
        },
        status: [{ ...NOT_SHOWN, chapter: 66, film: 4, value: 'alive' }],
      },
      'blast-ended-skrewts': {
        chronicle: gobletOfFireChronicles['blast-ended-skrewts'],
        relationships: gobletTournamentRelationships['blast-ended-skrewts'],
        role: {
          en: 'Creatures raised by Hagrid',
          it: 'Creature allevate da Hagrid',
        },
        affiliation: [
          { ...NOT_SHOWN, chapter: 70, value: { en: 'Hagrid', it: 'Hagrid' } },
        ],
        log: {
          en: 'Hagrid asks his students to feed them, but he does not know what they eat.',
          it: 'Hagrid chiede agli studenti di nutrirli, ma non sa che cosa mangiano.',
        },
        status: [{ ...NOT_SHOWN, chapter: 70, value: 'alive' }],
      },
      'poliakoff': {
        chronicle: gobletOfFireChronicles.poliakoff,
        relationships: gobletTournamentRelationships.poliakoff,
        role: { en: 'Durmstrang student', it: 'Studente di Durmstrang' },
        affiliation: [
          {
            ...NOT_SHOWN,
            chapter: 73,
            value: { en: 'Durmstrang', it: 'Durmstrang' },
          },
        ],
        log: {
          en: 'He asks for wine, and Karkaroff scolds him for the food on his robes.',
          it: 'Chiede del vino, e Karkaroff lo sgrida perché ha la veste sporca di cibo.',
        },
        status: [{ ...NOT_SHOWN, chapter: 73, value: 'alive' }],
      },
      'gregorovitch': {
        chronicle: gobletOfFireChronicles.gregorovitch,
        relationships: gobletTournamentRelationships.gregorovitch,
        role: { en: 'Wand maker', it: 'Fabbricante di bacchette' },
        affiliation: [
          {
            ...NOT_SHOWN,
            chapter: 75,
            value: { en: 'None known', it: 'Nessuna nota' },
          },
        ],
        log: {
          en: 'Ollivander recognises his work when he checks Viktor Krum’s wand.',
          it: 'Olivander riconosce il suo lavoro quando controlla la bacchetta di Viktor Krum.',
        },
        status: [{ ...NOT_SHOWN, chapter: 75, value: 'unknown' }],
      },
      'hungarian-horntail': {
        chronicle: gobletOfFireChronicles['hungarian-horntail'],
        relationships: gobletTournamentRelationships['hungarian-horntail'],
        role: [
          {
            ...NOT_SHOWN,
            chapter: 76,
            film: 4,
            value: {
              en: 'Dragon for the first task',
              it: 'Drago della prima prova',
            },
          },
          {
            ...NOT_SHOWN,
            chapter: 77,
            film: 4,
            value: {
              en: 'Dragon that Harry faces in the first task',
              it: 'Drago che Harry affronta nella prima prova',
            },
          },
        ],
        affiliation: [
          {
            ...NOT_SHOWN,
            chapter: 76,
            film: 4,
            value: { en: 'The Triwizard Tournament', it: 'Il Torneo Tremaghi' },
          },
        ],
        log: {
          en: 'Hagrid takes Harry into the forest at night to see the dragons.',
          it: 'Hagrid porta Harry nella foresta di notte a vedere i draghi.',
        },
        status: [{ ...NOT_SHOWN, chapter: 76, film: 4, value: 'alive' }],
      },
      'chinese-fireball': {
        chronicle: gobletOfFireChronicles['chinese-fireball'],
        relationships: gobletTournamentRelationships['chinese-fireball'],
        role: [
          {
            ...NOT_SHOWN,
            chapter: 76,
            film: 4,
            value: {
              en: 'Dragon for the first task',
              it: 'Drago della prima prova',
            },
          },
          {
            ...NOT_SHOWN,
            chapter: 77,
            film: 4,
            value: {
              en: 'Dragon that Viktor Krum faces in the first task',
              it: 'Drago che Viktor Krum affronta nella prima prova',
            },
          },
        ],
        affiliation: [
          {
            ...NOT_SHOWN,
            chapter: 76,
            film: 4,
            value: { en: 'The Triwizard Tournament', it: 'Il Torneo Tremaghi' },
          },
        ],
        log: {
          en: 'She is red, and the fire she breathes is shaped like a mushroom.',
          it: 'È di colore rosso, e il fuoco che soffia ha la forma di un fungo.',
        },
        status: [{ ...NOT_SHOWN, chapter: 76, film: 4, value: 'alive' }],
      },
      'swedish-short-snout': {
        chronicle: gobletOfFireChronicles['swedish-short-snout'],
        relationships: gobletTournamentRelationships['swedish-short-snout'],
        role: [
          {
            ...NOT_SHOWN,
            chapter: 76,
            film: 4,
            value: {
              en: 'Dragon for the first task',
              it: 'Drago della prima prova',
            },
          },
          {
            ...NOT_SHOWN,
            chapter: 77,
            film: 4,
            value: {
              en: 'Dragon that Cedric Diggory faces in the first task',
              it: 'Drago che Cedric Diggory affronta nella prima prova',
            },
          },
        ],
        affiliation: [
          {
            ...NOT_SHOWN,
            chapter: 76,
            film: 4,
            value: { en: 'The Triwizard Tournament', it: 'Il Torneo Tremaghi' },
          },
        ],
        log: {
          en: 'She is one of the four dragons brought here, one for each champion.',
          it: 'È uno dei quattro draghi portati qui, uno per ogni campione.',
        },
        status: [{ ...NOT_SHOWN, chapter: 76, film: 4, value: 'alive' }],
      },
      'common-welsh-green': {
        chronicle: gobletOfFireChronicles['common-welsh-green'],
        relationships: gobletTournamentRelationships['common-welsh-green'],
        role: [
          {
            ...NOT_SHOWN,
            chapter: 76,
            film: 4,
            value: {
              en: 'Dragon for the first task',
              it: 'Drago della prima prova',
            },
          },
          {
            ...NOT_SHOWN,
            chapter: 77,
            film: 4,
            value: {
              en: 'Dragon that Fleur Delacour faces in the first task',
              it: 'Drago che Fleur Delacour affronta nella prima prova',
            },
          },
        ],
        affiliation: [
          {
            ...NOT_SHOWN,
            chapter: 76,
            film: 4,
            value: { en: 'The Triwizard Tournament', it: 'Il Torneo Tremaghi' },
          },
        ],
        log: {
          en: 'Her breed is one of those that live in the wild in Britain.',
          it: 'La sua razza è una di quelle che vivono allo stato selvatico in Gran Bretagna.',
        },
        status: [{ ...NOT_SHOWN, chapter: 76, film: 4, value: 'alive' }],
      },
      'gabrielle-delacour': {
        chronicle: gobletOfFireChronicles['gabrielle-delacour'],
        relationships: gobletTournamentRelationships['gabrielle-delacour'],
        role: { en: 'Fleur’s sister', it: 'Sorella di Fleur' },
        affiliation: [
          {
            ...NOT_SHOWN,
            chapter: 83,
            film: 4,
            value: { en: 'The Delacour family', it: 'Famiglia Delacour' },
          },
        ],
        log: {
          en: 'In the second task Harry saves her from the lake, and Fleur thanks him.',
          it: 'Nella seconda prova Harry la salva dal lago, e Fleur lo ringrazia.',
        },
        status: [{ ...NOT_SHOWN, chapter: 83, film: 4, value: 'alive' }],
      },
      'murcus': {
        chronicle: gobletOfFireChronicles.murcus,
        relationships: gobletTournamentRelationships.murcus,
        role: { en: 'Chief of the merpeople', it: 'Capo dei Maridi' },
        affiliation: [
          {
            ...NOT_SHOWN,
            chapter: 83,
            value: { en: 'The merpeople of the lake', it: 'I Maridi del lago' },
          },
        ],
        log: {
          en: 'She tells Dumbledore what the champions did at the bottom of the lake.',
          it: 'Racconta a Silente che cosa hanno fatto i campioni in fondo al lago.',
        },
        status: [{ ...NOT_SHOWN, chapter: 83, value: 'alive' }],
      },
      'maze-sphinx': {
        chronicle: gobletOfFireChronicles['maze-sphinx'],
        relationships: gobletTournamentRelationships['maze-sphinx'],
        role: {
          en: 'Guard in the Triwizard maze',
          it: 'Guardiana nel labirinto del Torneo Tremaghi',
        },
        affiliation: [
          {
            ...NOT_SHOWN,
            chapter: 88,
            value: { en: 'The Triwizard Tournament', it: 'Il Torneo Tremaghi' },
          },
        ],
        log: {
          en: 'She blocks Harry’s way with a riddle. He solves it, and she lets him pass.',
          it: 'Sbarra la strada a Harry con un indovinello. Lui lo risolve, e lei lo lascia passare.',
        },
        status: [{ ...NOT_SHOWN, chapter: 88, value: 'alive' }],
      },
    },
  }

export const GOBLET_OF_FIRE_TOURNAMENT_PLACES: Record<
  string,
  PlaceDossier<PotterVocabulary>
> = {
  'beauxbatons': {
    form: 'school',
    region: 'elsewhere',
    landmark: {
      en: 'The students who speak French',
      it: 'Gli studenti che parlano francese',
    },
    log: {
      en: 'Hogwarts is not the only school of magic in Europe. This is another one.',
      it: 'Hogwarts non è l’unica scuola di magia in Europa. Questa è un’altra.',
    },
    filedHere: [],
  },
  'durmstrang': {
    form: 'school',
    region: 'elsewhere',
    landmark: { en: 'The cold of the north', it: 'Il freddo del nord' },
    log: {
      en: 'It is known for teaching the Dark Arts, and it keeps its position secret.',
      it: 'È nota perché insegna le Arti Oscure, e tiene segreta la sua posizione.',
    },
    filedHere: [],
  },
  'beauxbatons-carriage': {
    form: 'carriage',
    region: 'school-grounds',
    landmark: { en: 'The winged horses', it: 'I cavalli alati' },
    log: {
      en: 'Winged horses pull it through the sky to Hogwarts, with the students inside.',
      it: 'I cavalli alati la trainano in cielo fino a Hogwarts, con gli studenti a bordo.',
    },
    filedHere: [],
  },
  'durmstrang-ship': {
    form: 'vessel',
    region: 'school-grounds',
    landmark: {
      en: 'The masts above the lake',
      it: 'Gli alberi sopra il lago',
    },
    log: {
      en: 'It can travel under water. It rises from the Hogwarts lake.',
      it: 'Può viaggiare sott’acqua. Emerge dal lago di Hogwarts.',
    },
    filedHere: ['igor-karkaroff'],
  },
  'merpeople-village': {
    form: 'village',
    region: 'school-grounds',
    landmark: { en: 'The stone houses', it: 'Le case di pietra' },
    log: {
      en: 'In the second task Harry finds Ron, Hermione and two others tied up here.',
      it: 'Nella seconda prova Harry trova qui Ron, Hermione e altre due persone legate.',
    },
    filedHere: ['murcus', 'gabrielle-delacour'],
  },
  'triwizard-maze': {
    form: 'maze',
    region: 'school-grounds',
    landmark: { en: 'The hedges', it: 'Le siepi' },
    log: {
      en: 'The Triwizard Cup will be at its centre, and the champions have to reach it.',
      it: 'La Coppa Tremaghi sarà al centro, e i campioni devono raggiungerla.',
    },
    filedHere: ['maze-sphinx'],
  },
}
