import type { PlaceDossier } from '~/data/types'

import { gobletMinistryRelationships } from './goblet-of-fire-ministry.relationships'
import { gobletOfFireChronicles } from './goblet-of-fire.chronicle'
import { princeReturningLaterRelationships } from './half-blood-prince-returning-later.relationships'
import { phoenixReturningLaterRelationships } from './order-of-the-phoenix-returning-later.relationships'
import { orderOfThePhoenixChronicles } from './order-of-the-phoenix.chronicle'
import { NOT_SHOWN, type PotterSaga, type PotterVocabulary } from './saga'

/**
 * The Ministry of Magic and the press (#2784):
 * book 4 is chapters 58 to 94, and the show has not told it. Gates and what is
 * still open: docs/content-provenance/harry-potter-fourth-story.md.
 */
export const gobletOfFireMinistry: Pick<PotterSaga, 'dossiers' | 'entries'> = {
  entries: [
    // Books: Voldemort and Wormtail talk about her. Films: no naming found in the fourth.
    {
      id: 'bertha-jorkins',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 58,
      untold: NOT_SHOWN.untold,
      name: { en: 'Bertha Jorkins', it: 'Bertha Jorkins' },
      summary: {
        en: 'A witch from the Ministry of Magic who disappeared.',
        it: 'Una strega del Ministero della Magia scomparsa nel nulla.',
      },
      visual: { art: 'bertha-jorkins', tint: 'lavender' },
    },
    // Books: Arthur says who got him the tickets (quoted). Films: not in the fourth.
    {
      id: 'ludo-bagman',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 62,
      untold: NOT_SHOWN.untold,
      name: { en: 'Ludo Bagman', it: 'Ludo Bagman' },
      summary: {
        en: 'The Ministry of Magic official who got the Weasleys their World Cup tickets.',
        it: 'Il funzionario del Ministero della Magia che ha procurato ai Weasley i biglietti per la Coppa del Mondo.',
      },
      visual: { art: 'ludo-bagman', tint: 'yellow' },
    },
    // Books: Arthur tells the story at the Burrow (quoted). Films: not in the fourth.
    {
      id: 'otto-bagman',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 62,
      untold: NOT_SHOWN.untold,
      name: { en: 'Otto Bagman', it: 'Otto Bagman' },
      summary: {
        en: 'The brother of Ludo Bagman.',
        it: 'Il fratello di Ludo Bagman.',
      },
      visual: { art: 'otto-bagman', tint: 'green' },
    },
    // Books: Arthur introduces him to the others (quoted). Films: the same meeting in the fourth one; Arthur says that they work together at the Ministry.
    {
      id: 'amos-diggory',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 63,
      revealedAtFilm: 4,
      untold: NOT_SHOWN.untold,
      name: { en: 'Amos Diggory', it: 'Amos Diggory' },
      summary: {
        en: 'The father of Cedric Diggory. He works at the Ministry of Magic.',
        it: 'Il padre di Cedric Diggory. Lavora al Ministero della Magia.',
      },
      visual: { art: 'amos-diggory', tint: 'ocher' },
    },
    // Books: Arthur greets him by name (quoted). Films: not in the fourth.
    {
      id: 'basil',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 64,
      untold: NOT_SHOWN.untold,
      name: { en: 'Basil', it: 'Basil' },
      summary: {
        en: 'A Ministry of Magic wizard whom Arthur Weasley meets at the World Cup.',
        it: 'Un mago del Ministero della Magia che Arthur Weasley incontra alla Coppa del Mondo.',
      },
      visual: { art: 'basil', tint: 'orange' },
    },
    // Books: Arthur points him out. Films: not in the fourth.
    {
      id: 'cuthbert-mockridge',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 64,
      untold: NOT_SHOWN.untold,
      name: { en: 'Cuthbert Mockridge', it: 'Cuthbert Mockridge' },
      summary: {
        en: 'A Ministry of Magic wizard who deals with the goblins.',
        it: 'Un mago del Ministero della Magia che si occupa dei rapporti con i folletti.',
      },
      visual: { art: 'cuthbert-mockridge', tint: 'blue' },
    },
    // Books: Arthur says who he is. Films: not in the fourth.
    {
      id: 'gilbert-wimple',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 64,
      untold: NOT_SHOWN.untold,
      name: { en: 'Gilbert Wimple', it: 'Gilbert Wimple' },
      summary: {
        en: 'A Ministry of Magic wizard who works on experimental charms.',
        it: 'Un mago del Ministero della Magia che si occupa di incantesimi sperimentali.',
      },
      visual: { art: 'gilbert-wimple', tint: 'magenta' },
    },
    // Books: Arthur points him out. Films: not in the fourth.
    {
      id: 'arnold-peasegood',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 64,
      untold: NOT_SHOWN.untold,
      name: { en: 'Arnold Peasegood', it: 'Arnold Peasegood' },
      summary: {
        en: 'A Ministry of Magic wizard who makes people forget the magic they have seen.',
        it: 'Un mago del Ministero della Magia che fa dimenticare alle persone la magia che hanno visto.',
      },
      visual: { art: 'arnold-peasegood', tint: 'sand' },
    },
    // Books: Arthur points him out (quoted). Films: not in the fourth.
    {
      id: 'bode',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 64,
      untold: NOT_SHOWN.untold,
      name: { en: 'Bode', it: 'Bode' },
      // His first name, held to the chapter that tells it.
      shortNames: {
        add: [
          {
            episode: NOT_SHOWN.episode,
            chapter: 119,
            name: { en: 'Broderick', it: 'Broderick' },
          },
        ],
      },
      summary: {
        en: 'A wizard with a secret job at the Ministry of Magic.',
        it: 'Un mago con un lavoro segreto al Ministero della Magia.',
      },
      visual: { art: 'bode', tint: 'violet' },
    },
    // Books: Arthur points him out (quoted). Films: not in the fourth.
    {
      id: 'croaker',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 64,
      untold: NOT_SHOWN.untold,
      name: { en: 'Croaker', it: 'Croaker' },
      summary: {
        en: 'A Ministry of Magic wizard whose work is secret.',
        it: 'Un mago del Ministero della Magia che fa un lavoro segreto.',
      },
      visual: { art: 'croaker', tint: 'acid' },
    },
    // Books: Mr Crouch warns Arthur about him (quoted). Films: not in the fourth.
    {
      id: 'ali-bashir',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 64,
      untold: NOT_SHOWN.untold,
      name: { en: 'Ali Bashir', it: 'Ali Bashir' },
      summary: {
        en: 'A seller of flying carpets.',
        it: 'Un venditore di tappeti volanti.',
      },
      visual: { art: 'ali-bashir', tint: 'red' },
    },
    // Books: Fudge tries to introduce him at the World Cup. Films: not in the fourth.
    {
      id: 'bulgarian-minister',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 65,
      untold: NOT_SHOWN.untold,
      name: { en: 'Mr Oblansk', it: 'Signor Oblansk' },
      summary: {
        en: 'The Bulgarian Minister for Magic.',
        it: 'Il Ministro della Magia bulgaro.',
      },
      visual: { art: 'bulgarian-minister', tint: 'wine' },
    },
    // Books: Cedric names him after the ball (quoted). Films: not in the fourth.
    {
      id: 'boris-the-bewildered',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 80,
      untold: NOT_SHOWN.untold,
      name: { en: 'Boris the Bewildered', it: 'Boris il Basito' },
      summary: {
        en: 'A wizard who has a statue at Hogwarts.',
        it: 'Un mago che ha una statua a Hogwarts.',
      },
      visual: { art: 'boris-the-bewildered', tint: 'azure' },
    },
    // Books: Rita calls him by name in the pub. Films: he is in the second and the fourth, with no naming found.
    {
      id: 'bozo',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 81,
      untold: NOT_SHOWN.untold,
      name: { en: 'Bozo', it: 'Bozo' },
      summary: {
        en: 'A photographer for the Daily Prophet.',
        it: 'Un fotografo della Gazzetta del Profeta.',
      },
      visual: { art: 'bozo', tint: 'pink' },
    },
    // Books: Dumbledore tells Hagrid about him (quoted). Films: not in the fourth.
    {
      id: 'aberforth-dumbledore',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 81,
      untold: NOT_SHOWN.untold,
      name: { en: 'Aberforth Dumbledore', it: 'Aberforth Silente' },
      summary: {
        en: 'The brother of Albus Dumbledore.',
        it: 'Il fratello di Albus Silente.',
      },
      visual: { art: 'aberforth-dumbledore', tint: 'cyan' },
    },
    // Books: Mr Crouch names her at the edge of the forest (quoted). Films: not in the fourth.
    {
      id: 'mrs-fudge',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 85,
      untold: NOT_SHOWN.untold,
      name: { en: 'Mrs Fudge', it: 'Signora Caramell' },
      summary: {
        en: 'The wife of Cornelius Fudge.',
        it: 'La moglie di Cornelius Caramell.',
      },
      visual: { art: 'mrs-fudge', tint: 'vermilion' },
    },
    // Books: three hearings in the Pensieve. Films: one of them in the fourth. A plain description, not a name anyone says.
    {
      id: 'ministry-courtroom',
      kind: 'place',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 87,
      revealedAtFilm: 4,
      untold: NOT_SHOWN.untold,
      name: { en: 'Ministry courtroom', it: 'Aula del tribunale' },
      summary: {
        en: 'The room where the Ministry of Magic puts people on trial.',
        it: 'La sala dove il Ministero della Magia processa le persone.',
      },
      visual: { art: 'ministry-courtroom', tint: 'sand' },
    },
    // Books: Ron talks about his History of Magic exam (quoted). Films: not in the fourth.
    {
      id: 'bodrod-the-bearded',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 88,
      untold: NOT_SHOWN.untold,
      name: { en: 'Bodrod the Bearded', it: 'Bodrod il Barbuto' },
      summary: {
        en: 'A goblin rebel, according to Ron Weasley.',
        it: 'Un folletto ribelle, secondo Ron Weasley.',
      },
      visual: { art: 'bodrod-the-bearded', tint: 'green' },
    },
    // Books: Ron gives the name with Bodrod’s (quoted). Films: not in the fourth; an earlier video game does not count.
    {
      id: 'urg-the-unclean',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 88,
      untold: NOT_SHOWN.untold,
      name: { en: 'Urg the Unclean', it: 'Urg l’Impuro' },
      summary: {
        en: 'A goblin rebel, according to Ron Weasley.',
        it: 'Un folletto ribelle, secondo Ron Weasley.',
      },
      visual: { art: 'urg-the-unclean', tint: 'ocher' },
    },
  ],
  dossiers: {
    'bertha-jorkins': {
      chronicle: gobletOfFireChronicles['bertha-jorkins'],
      relationships: gobletMinistryRelationships['bertha-jorkins'],
      role: {
        en: 'Ministry of Magic official',
        it: 'Funzionaria del Ministero della Magia',
      },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 58,
          value: { en: 'Ministry of Magic', it: 'Ministero della Magia' },
        },
      ],
      log: {
        en: 'Lord Voldemort says that he killed her, and Frank Bryce hears him.',
        it: 'Lord Voldemort dice di averla uccisa, e Frank Bryce lo sente.',
      },
      status: [{ ...NOT_SHOWN, chapter: 58, value: 'deceased' }],
    },
    'ludo-bagman': {
      chronicle: gobletOfFireChronicles['ludo-bagman'],
      relationships: gobletMinistryRelationships['ludo-bagman'],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 62,
          value: {
            en: 'Ministry of Magic official',
            it: 'Funzionario del Ministero della Magia',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 64,
          value: {
            en: 'Head of Magical Games and Sports, and a former Quidditch player',
            it: 'Capo dell’Ufficio per i Giochi e gli Sport Magici, ex giocatore di Quidditch',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 94,
          value: {
            en: 'Ministry of Magic official on the run from the goblins he owes money to',
            it: 'Funzionario del Ministero della Magia in fuga dai folletti a cui deve dei soldi',
          },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 62,
          value: { en: 'Ministry of Magic', it: 'Ministero della Magia' },
        },
      ],
      log: {
        en: 'Arthur Weasley likes him, and once did him a favour.',
        it: 'Arthur Weasley lo trova simpatico, e una volta gli ha fatto un favore.',
      },
      status: [{ ...NOT_SHOWN, chapter: 62, value: 'alive' }],
    },
    'otto-bagman': {
      chronicle: gobletOfFireChronicles['otto-bagman'],
      relationships: gobletMinistryRelationships['otto-bagman'],
      role: { en: 'Ludo Bagman’s brother', it: 'Fratello di Ludo Bagman' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 62,
          value: { en: 'None known', it: 'Nessuna nota' },
        },
      ],
      log: {
        en: 'He got into trouble over a lawnmower with unnatural powers, and Arthur Weasley helped him out.',
        it: 'Si è messo nei guai per un tosaerba con poteri innaturali, e Arthur Weasley lo ha aiutato.',
      },
      status: [{ ...NOT_SHOWN, chapter: 62, value: 'alive' }],
    },
    'amos-diggory': {
      chronicle: gobletOfFireChronicles['amos-diggory'],
      relationships: gobletMinistryRelationships['amos-diggory'],
      role: {
        en: 'Ministry of Magic official, and Cedric’s father',
        it: 'Funzionario del Ministero della Magia e padre di Cedric',
      },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 63,
          film: 4,
          value: { en: 'Ministry of Magic', it: 'Ministero della Magia' },
        },
      ],
      log: {
        en: 'He and Cedric travel to the World Cup with Harry and the Weasleys.',
        it: 'Lui e Cedric vanno alla Coppa del Mondo con Harry e i Weasley.',
      },
      status: [{ ...NOT_SHOWN, chapter: 63, film: 4, value: 'alive' }],
    },
    'basil': {
      chronicle: gobletOfFireChronicles.basil,
      relationships: gobletMinistryRelationships.basil,
      role: {
        en: 'Ministry of Magic official',
        it: 'Funzionario del Ministero della Magia',
      },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 64,
          value: { en: 'Ministry of Magic', it: 'Ministero della Magia' },
        },
      ],
      log: {
        en: 'He has been up all night. He tells the Weasleys and the Diggorys where to camp.',
        it: 'È in piedi da tutta la notte. Dice ai Weasley e ai Diggory dove accamparsi.',
      },
      status: [{ ...NOT_SHOWN, chapter: 64, value: 'alive' }],
    },
    'cuthbert-mockridge': {
      chronicle: gobletOfFireChronicles['cuthbert-mockridge'],
      relationships: gobletMinistryRelationships['cuthbert-mockridge'],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 64,
          value: {
            en: 'Head of the Goblin Liaison Office',
            it: 'Capo dell’Ufficio delle Relazioni con i Folletti',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 136,
          value: {
            en: 'Former head of the Goblin Liaison Office',
            it: 'Ex capo dell’Ufficio delle Relazioni con i Folletti',
          },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 64,
          value: { en: 'Ministry of Magic', it: 'Ministero della Magia' },
        },
      ],
      log: {
        en: 'He walks past the Weasleys’ tent at the World Cup, and Arthur says who he is.',
        it: 'Passa davanti alla tenda dei Weasley alla Coppa del Mondo, e Arthur spiega chi è.',
      },
      status: [{ ...NOT_SHOWN, chapter: 64, value: 'alive' }],
    },
    'gilbert-wimple': {
      chronicle: gobletOfFireChronicles['gilbert-wimple'],
      relationships: gobletMinistryRelationships['gilbert-wimple'],
      role: {
        en: 'Member of the Committee on Experimental Charms',
        it: 'Membro del Comitato per gli Incantesimi Sperimentali',
      },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 64,
          value: { en: 'Ministry of Magic', it: 'Ministero della Magia' },
        },
      ],
      log: {
        en: 'Arthur Weasley points him out at the World Cup. He has horns.',
        it: 'Arthur Weasley lo indica agli altri alla Coppa del Mondo. Ha le corna.',
      },
      status: [{ ...NOT_SHOWN, chapter: 64, value: 'alive' }],
    },
    'arnold-peasegood': {
      chronicle: gobletOfFireChronicles['arnold-peasegood'],
      relationships: gobletMinistryRelationships['arnold-peasegood'],
      role: { en: 'Obliviator', it: 'Obliviatore' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 64,
          value: { en: 'Ministry of Magic', it: 'Ministero della Magia' },
        },
      ],
      log: {
        en: 'He is at the World Cup, where Arthur Weasley says what his job is.',
        it: 'È alla Coppa del Mondo, dove Arthur Weasley spiega che lavoro fa.',
      },
      status: [{ ...NOT_SHOWN, chapter: 64, value: 'alive' }],
    },
    'bode': {
      chronicle: [
        ...gobletOfFireChronicles.bode,
        ...orderOfThePhoenixChronicles.bode,
      ],
      relationships: [
        ...gobletMinistryRelationships.bode,
        ...phoenixReturningLaterRelationships.bode,
      ],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 64,
          value: {
            en: 'Unspeakable in the Department of Mysteries',
            it: 'Indicibile dell’Ufficio Misteri',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 119,
          value: {
            en: 'Former Unspeakable, killed at St Mungo’s Hospital',
            it: 'Ex Indicibile, ucciso all’Ospedale San Mungo',
          },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 64,
          value: { en: 'Ministry of Magic', it: 'Ministero della Magia' },
        },
      ],
      log: {
        en: 'He passes by at the World Cup with Croaker. Arthur Weasley has no idea what the two of them do.',
        it: 'Passa con Croaker alla Coppa del Mondo. Arthur Weasley non ha idea di che cosa facciano i due.',
      },
      status: [
        { ...NOT_SHOWN, chapter: 64, value: 'alive' },
        { ...NOT_SHOWN, chapter: 119, value: 'deceased' },
      ],
      epithet: [
        {
          ...NOT_SHOWN,
          chapter: 119,
          value: { en: 'Broderick Bode', it: 'Broderick Bode' },
        },
      ],
    },
    'croaker': {
      chronicle: gobletOfFireChronicles.croaker,
      relationships: gobletMinistryRelationships.croaker,
      role: {
        en: 'Unspeakable in the Department of Mysteries',
        it: 'Indicibile dell’Ufficio Misteri',
      },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 64,
          value: { en: 'Ministry of Magic', it: 'Ministero della Magia' },
        },
      ],
      log: {
        en: 'He is at the World Cup with Bode. Arthur Weasley says that their work is top secret.',
        it: 'È alla Coppa del Mondo con Bode. Arthur Weasley dice che il loro lavoro è segretissimo.',
      },
      status: [{ ...NOT_SHOWN, chapter: 64, value: 'alive' }],
    },
    'ali-bashir': {
      chronicle: gobletOfFireChronicles['ali-bashir'],
      relationships: gobletMinistryRelationships['ali-bashir'],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 64,
          value: { en: 'Carpet seller', it: 'Venditore di tappeti' },
        },
        {
          ...NOT_SHOWN,
          chapter: 80,
          value: {
            en: 'Carpet seller caught smuggling flying carpets',
            it: 'Venditore sorpreso a contrabbandare tappeti volanti',
          },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 64,
          value: { en: 'None known', it: 'Nessuna nota' },
        },
      ],
      log: {
        en: 'He wants to sell his carpets in Britain, where they are banned, and is angry with Arthur Weasley.',
        it: 'Vuole vendere i suoi tappeti in Gran Bretagna, dove sono vietati, ed è arrabbiato con Arthur Weasley.',
      },
      status: [{ ...NOT_SHOWN, chapter: 64, value: 'alive' }],
    },
    'bulgarian-minister': {
      chronicle: gobletOfFireChronicles['bulgarian-minister'],
      relationships: gobletMinistryRelationships['bulgarian-minister'],
      role: {
        en: 'Bulgarian Minister for Magic',
        it: 'Ministro della Magia bulgaro',
      },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 65,
          value: {
            en: 'Bulgarian Ministry of Magic',
            it: 'Ministero della Magia bulgaro',
          },
        },
      ],
      log: {
        en: 'He lets Cornelius Fudge mime everything to him all day, then turns out to speak English.',
        it: 'Lascia che Cornelius Caramell gli spieghi tutto a gesti per un giorno intero, poi si scopre che parla inglese.',
      },
      status: [{ ...NOT_SHOWN, chapter: 65, value: 'alive' }],
    },
    'boris-the-bewildered': {
      chronicle: gobletOfFireChronicles['boris-the-bewildered'],
      relationships: gobletMinistryRelationships['boris-the-bewildered'],
      role: {
        en: 'Wizard with a statue at Hogwarts',
        it: 'Mago con una statua a Hogwarts',
      },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 80,
          value: { en: 'None known', it: 'Nessuna nota' },
        },
      ],
      log: {
        en: 'Cedric uses the statue to explain to Harry where the prefects’ bathroom is.',
        it: 'Cedric usa la statua per spiegare a Harry dov’è il bagno dei prefetti.',
      },
      status: [{ ...NOT_SHOWN, chapter: 80, value: 'unknown' }],
    },
    'bozo': {
      chronicle: gobletOfFireChronicles.bozo,
      relationships: gobletMinistryRelationships.bozo,
      role: {
        en: 'Photographer for the Daily Prophet',
        it: 'Fotografo della Gazzetta del Profeta',
      },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 81,
          value: { en: 'The Daily Prophet', it: 'La Gazzetta del Profeta' },
        },
      ],
      log: {
        en: 'In the Three Broomsticks, Rita talks to him about a story on Ludo Bagman.',
        it: 'Ai Tre Manici di Scopa, Rita parla con lui di un articolo su Ludo Bagman.',
      },
      status: [{ ...NOT_SHOWN, chapter: 81, value: 'alive' }],
    },
    'aberforth-dumbledore': {
      chronicle: gobletOfFireChronicles['aberforth-dumbledore'],
      relationships: [
        ...gobletMinistryRelationships['aberforth-dumbledore'],
        ...princeReturningLaterRelationships['aberforth-dumbledore'],
      ],
      role: {
        en: 'Albus Dumbledore’s brother',
        it: 'Fratello di Albus Silente',
      },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 81,
          value: { en: 'None known', it: 'Nessuna nota' },
        },
        {
          ...NOT_SHOWN,
          chapter: 103,
          value: {
            en: 'The first Order of the Phoenix',
            it: 'Primo Ordine della Fenice',
          },
        },
      ],
      log: {
        en: 'He was once put on trial for using charms on a goat, and did not hide from the newspapers.',
        it: 'Una volta fu processato per degli incantesimi su una capra, e non si nascose dai giornali.',
      },
      status: [{ ...NOT_SHOWN, chapter: 81, value: 'alive' }],
    },
    'mrs-fudge': {
      chronicle: gobletOfFireChronicles['mrs-fudge'],
      relationships: gobletMinistryRelationships['mrs-fudge'],
      role: {
        en: 'Cornelius Fudge’s wife',
        it: 'Moglie di Cornelius Caramell',
      },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 85,
          value: { en: 'None known', it: 'Nessuna nota' },
        },
      ],
      log: {
        en: 'Mr Crouch, ill and confused, says that he is going to a concert with her and her husband.',
        it: 'Il signor Crouch, malato e confuso, dice che andrà a un concerto con lei e il marito.',
      },
      status: [{ ...NOT_SHOWN, chapter: 85, value: 'unknown' }],
    },
    'bodrod-the-bearded': {
      chronicle: gobletOfFireChronicles['bodrod-the-bearded'],
      relationships: gobletMinistryRelationships['bodrod-the-bearded'],
      role: { en: 'Goblin rebel', it: 'Folletto ribelle' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 88,
          value: { en: 'None known', it: 'Nessuna nota' },
        },
      ],
      log: {
        en: 'Ron forgets the names of the goblin rebels in an exam and makes some up. This is his example.',
        it: 'A un esame Ron dimentica i nomi dei folletti ribelli e ne inventa alcuni. Questo è il suo esempio.',
      },
      status: [{ ...NOT_SHOWN, chapter: 88, value: 'unknown' }],
    },
    'urg-the-unclean': {
      chronicle: gobletOfFireChronicles['urg-the-unclean'],
      relationships: gobletMinistryRelationships['urg-the-unclean'],
      role: { en: 'Goblin rebel', it: 'Folletto ribelle' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 88,
          value: { en: 'None known', it: 'Nessuna nota' },
        },
      ],
      log: {
        en: 'After his exam, Ron says that all the goblin rebels have names like this one.',
        it: 'Dopo l’esame, Ron dice che tutti i folletti ribelli hanno nomi come questo.',
      },
      status: [{ ...NOT_SHOWN, chapter: 88, value: 'unknown' }],
    },
  },
}

export const GOBLET_OF_FIRE_MINISTRY_PLACES: Record<
  string,
  PlaceDossier<PotterVocabulary>
> = {
  'ministry-courtroom': {
    form: 'courtroom',
    region: 'elsewhere',
    landmark: { en: 'The rows of benches', it: 'Le file di panche' },
    log: {
      en: 'Harry sees a hearing from years ago here, in one of Dumbledore’s memories.',
      it: 'Qui Harry vede un’udienza di molti anni prima, in un ricordo di Silente.',
    },
    filedHere: [],
  },
}
