import type { PlaceDossier } from '~/data/types'

import { gobletReturningLaterRelationships } from './goblet-of-fire-returning-later.relationships'
import { gobletOfFireChronicles } from './goblet-of-fire.chronicle'
import { princeReturningLaterRelationships } from './half-blood-prince-returning-later.relationships'
import { phoenixReturningLaterRelationships } from './order-of-the-phoenix-returning-later.relationships'
import { orderOfThePhoenixChronicles } from './order-of-the-phoenix.chronicle'
import { azkabanWorldRelationships } from './prisoner-of-azkaban-wizarding-world.relationships'
import { prisonerOfAzkabanChronicles } from './prisoner-of-azkaban.chronicle'
import { NOT_SHOWN, type PotterSaga, type PotterVocabulary } from './saga'

/**
 * The people, shops and village of the third story (#2738):
 * book 3 is chapters 36 to 57, and the show has not told it. Gates and what is
 * still open: docs/content-provenance/harry-potter-third-story.md.
 */
export const prisonerOfAzkabanWizardingWorld: Pick<
  PotterSaga,
  'dossiers' | 'entries'
> = {
  entries: [
    // Books: in the school book Harry reads at night. Films: not in the third.
    {
      id: 'wendelin-the-weird',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 36,
      untold: NOT_SHOWN.untold,
      name: { en: 'Wendelin the Weird', it: 'Guendalina la Guercia' },
      summary: {
        en: 'A witch of the Middle Ages who liked being burned at the stake.',
        it: 'Una strega del Medioevo a cui piaceva essere messa al rogo.',
      },
      visual: { art: 'wendelin-the-weird', tint: 'orange' },
    },
    // Books: Marge says who has her dogs. Films: not in the third.
    {
      id: 'colonel-fubster',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 37,
      untold: NOT_SHOWN.untold,
      name: { en: 'Colonel Fubster', it: 'Colonnello Fubster' },
      summary: {
        en: 'A retired colonel who looks after Aunt Marge’s dogs.',
        it: 'Un colonnello in pensione che bada ai cani di zia Marge.',
      },
      visual: { art: 'colonel-fubster', tint: 'green' },
    },
    // Books: he introduces himself at the door of the bus. Films: the same scene.
    {
      id: 'stan-shunpike',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 38,
      revealedAtFilm: 3,
      untold: NOT_SHOWN.untold,
      name: { en: 'Stan Shunpike', it: 'Stan Picchetto' },
      summary: {
        en: 'The young conductor Harry meets on a bus for witches and wizards.',
        it: 'Il giovane bigliettaio che Harry incontra su un autobus per streghe e maghi.',
      },
      visual: { art: 'stan-shunpike', tint: 'violet' },
    },
    // Books: Stan introduces the driver. Films: in the cast of the third.
    {
      id: 'ernie-prang',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 38,
      revealedAtFilm: 3,
      untold: NOT_SHOWN.untold,
      name: { en: 'Ernie Prang', it: 'Ernie Urto' },
      summary: {
        en: 'The old driver of a bus for witches and wizards.',
        it: 'Il vecchio autista di un autobus per streghe e maghi.',
      },
      visual: { art: 'ernie-prang', tint: 'teal' },
    },
    // Books: Stan calls her at her stop. Films: not in the third.
    {
      id: 'madam-marsh',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 38,
      untold: NOT_SHOWN.untold,
      name: { en: 'Madam Marsh', it: 'Madama Marsh' },
      summary: {
        en: 'An elderly witch who travels by bus and feels sick.',
        it: 'Una strega anziana che viaggia in autobus e sta male.',
      },
      visual: { art: 'madam-marsh', tint: 'lavender' },
    },
    // Books: Harry does his homework at his tables. Films: not in the third; his name on a shop sign in the second is not checked.
    {
      id: 'florean-fortescue',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 39,
      untold: NOT_SHOWN.untold,
      name: { en: 'Florean Fortescue', it: 'Florian Fortebraccio' },
      summary: {
        en: 'The ice cream maker Harry meets in Diagon Alley.',
        it: 'Il gelataio che Harry incontra a Diagon Alley.',
      },
      visual: { art: 'florean-fortescue', tint: 'pink' },
    },
    // Books: the book Harry asks for in the shop. Films: not in the third.
    {
      id: 'cassandra-vablatsky',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 39,
      untold: NOT_SHOWN.untold,
      name: { en: 'Cassandra Vablatsky', it: 'Cassandra Vablatsky' },
      summary: {
        en: 'The author of a school book on telling the future.',
        it: 'L’autrice di un libro di scuola su come predire il futuro.',
      },
      visual: { art: 'cassandra-vablatsky', tint: 'cyan' },
    },
    // Books: Ron says who she is at the bar. Films: in the cast of the third.
    {
      id: 'madam-rosmerta',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 45,
      revealedAtFilm: 3,
      untold: NOT_SHOWN.untold,
      name: { en: 'Madam Rosmerta', it: 'Madama Rosmerta' },
      summary: {
        en: 'The landlady of a pub in Hogsmeade.',
        it: 'La proprietaria di un pub di Hogsmeade.',
      },
      visual: { art: 'madam-rosmerta', tint: 'red' },
    },
    // Books: Lupin tells Harry about him. Films: not in the third.
    {
      id: 'davey-gudgeon',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 45,
      untold: NOT_SHOWN.untold,
      name: { en: 'Davey Gudgeon', it: 'Davey Gudgeon' },
      summary: {
        en: 'A boy who was at Hogwarts when Lupin was.',
        it: 'Un ragazzo che era a Hogwarts ai tempi di Lupin.',
      },
      visual: { art: 'davey-gudgeon', tint: 'blue' },
    },
    // Books: named when they wait in the hut. Films: in the cast of the third.
    {
      id: 'macnair',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 51,
      revealedAtFilm: 3,
      untold: NOT_SHOWN.untold,
      name: { en: 'Macnair', it: 'Macnair' },
      summary: {
        en: 'An executioner sent to Hogwarts by the Ministry of Magic.',
        it: 'Un boia mandato a Hogwarts dal Ministero della Magia.',
      },
      visual: { art: 'macnair', tint: 'acid' },
    },
    // Books: the letter from the school. Films: the form Harry wants signed.
    {
      id: 'hogsmeade',
      kind: 'place',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 36,
      revealedAtFilm: 3,
      untold: NOT_SHOWN.untold,
      name: { en: 'Hogsmeade', it: 'Hogsmeade' },
      summary: {
        en: 'A village of witches and wizards near Hogwarts.',
        it: 'Un villaggio di streghe e maghi vicino a Hogwarts.',
      },
      visual: { art: 'hogsmeade', tint: 'ocher' },
    },
    // Books: Stan says its name to Harry. Films: the same scene.
    {
      id: 'knight-bus',
      kind: 'place',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 38,
      revealedAtFilm: 3,
      untold: NOT_SHOWN.untold,
      name: { en: 'Knight Bus', it: 'Nottetempo' },
      summary: {
        en: 'A bus that picks up witches and wizards in trouble.',
        it: 'Un autobus che raccoglie streghe e maghi in difficoltà.',
      },
      visual: { art: 'knight-bus', tint: 'violet' },
    },
    // Books: Harry’s days alone in Diagon Alley. Films: not in the third.
    {
      id: 'fortescues-parlour',
      kind: 'place',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 39,
      untold: NOT_SHOWN.untold,
      name: {
        en: 'Florean Fortescue’s Ice Cream Parlour',
        it: 'Gelateria di Florian Fortebraccio',
      },
      summary: {
        en: 'An ice cream parlour in Diagon Alley.',
        it: 'Una gelateria di Diagon Alley.',
      },
      visual: { art: 'fortescues-parlour', tint: 'pink' },
    },
    // Books: Ron and Hermione go in with Harry. Films: not in the third; its sign in the first two is not checked.
    {
      id: 'magical-menagerie',
      kind: 'place',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 39,
      untold: NOT_SHOWN.untold,
      name: { en: 'Magical Menagerie', it: 'Serraglio Stregato' },
      summary: {
        en: 'A shop of magical animals in Diagon Alley.',
        it: 'Un negozio di animali magici a Diagon Alley.',
      },
      visual: { art: 'magical-menagerie', tint: 'green' },
    },
    // Books: Ron talks about it on the train. Films: the third one.
    {
      id: 'honeydukes',
      kind: 'place',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 40,
      revealedAtFilm: 3,
      untold: NOT_SHOWN.untold,
      name: { en: 'Honeydukes', it: 'Mielandia' },
      summary: {
        en: 'A sweet shop in Hogsmeade.',
        it: 'Un negozio di dolci a Hogsmeade.',
      },
      visual: { art: 'honeydukes', tint: 'yellow' },
    },
    // Books: Hermione talks about it on the train (quoted). Films: she says the same in the village.
    {
      id: 'shrieking-shack',
      kind: 'place',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 40,
      revealedAtFilm: 3,
      untold: NOT_SHOWN.untold,
      name: { en: 'Shrieking Shack', it: 'Stamberga Strillante' },
      summary: {
        en: 'A house near Hogsmeade that is said to be haunted.',
        it: 'Una casa vicino a Hogsmeade che si dice infestata.',
      },
      visual: { art: 'shrieking-shack', tint: 'wine' },
    },
    // Books: Ron and Hermione tell Harry about it after their first visit. Films: the third one.
    {
      id: 'three-broomsticks',
      kind: 'place',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 43,
      revealedAtFilm: 3,
      untold: NOT_SHOWN.untold,
      name: { en: 'The Three Broomsticks', it: 'I Tre Manici di Scopa' },
      summary: { en: 'A pub in Hogsmeade.', it: 'Un pub di Hogsmeade.' },
      visual: { art: 'three-broomsticks', tint: 'orange' },
    },
    // Books: Ron and Hermione tell Harry about it. Films: Lupin names a Zonko product in the third one.
    {
      id: 'zonkos-joke-shop',
      kind: 'place',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 43,
      revealedAtFilm: 3,
      untold: NOT_SHOWN.untold,
      name: { en: 'Zonko’s Joke Shop', it: 'Emporio degli Scherzi di Zonko' },
      summary: {
        en: 'A shop of jokes and tricks in Hogsmeade.',
        it: 'Un negozio di scherzi a Hogsmeade.',
      },
      visual: { art: 'zonkos-joke-shop', tint: 'flamingo' },
    },
  ],
  dossiers: {
    'wendelin-the-weird': {
      chronicle: prisonerOfAzkabanChronicles['wendelin-the-weird'],
      role: { en: 'Medieval witch', it: 'Strega medievale' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 36,
          value: { en: 'None known', it: 'Nessuna nota' },
        },
      ],
      log: {
        en: 'A spell makes the flames tickle. She let herself be caught 47 times, in different disguises.',
        it: 'Un incantesimo le fa sentire solo il solletico delle fiamme. Si fece catturare 47 volte, con travestimenti diversi.',
      },
      status: [{ ...NOT_SHOWN, chapter: 36, value: 'unknown' }],
    },
    'colonel-fubster': {
      chronicle: prisonerOfAzkabanChronicles['colonel-fubster'],
      relationships: azkabanWorldRelationships['colonel-fubster'],
      role: { en: 'Retired colonel', it: 'Colonnello in pensione' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 37,
          value: { en: 'None known', it: 'Nessuna nota' },
        },
      ],
      log: {
        en: 'He keeps the dogs that Aunt Marge does not take to Privet Drive.',
        it: 'Tiene i cani che zia Marge non porta a Privet Drive.',
      },
      status: [{ ...NOT_SHOWN, chapter: 37, value: 'alive' }],
    },
    'stan-shunpike': {
      chronicle: [
        ...prisonerOfAzkabanChronicles['stan-shunpike'],
        ...orderOfThePhoenixChronicles['stan-shunpike'],
      ],
      relationships: [
        ...azkabanWorldRelationships['stan-shunpike'],
        ...princeReturningLaterRelationships['stan-shunpike'],
      ],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 38,
          film: 3,
          value: {
            en: 'Conductor of the Knight Bus',
            it: 'Bigliettaio del Nottetempo',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 143,
          value: {
            en: 'Conductor arrested as a Death Eater',
            it: 'Bigliettaio arrestato come Mangiamorte',
          },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 38,
          film: 3,
          value: { en: 'The Knight Bus', it: 'Il Nottetempo' },
        },
        {
          ...NOT_SHOWN,
          chapter: 143,
          value: { en: 'None. He is in prison', it: 'Nessuna. È in prigione' },
        },
      ],
      log: {
        en: 'He takes Harry aboard at night and tells him about Sirius Black.',
        it: 'Fa salire Harry di notte e gli parla di Sirius Black.',
      },
      status: [{ ...NOT_SHOWN, chapter: 38, film: 3, value: 'alive' }],
    },
    'ernie-prang': {
      chronicle: prisonerOfAzkabanChronicles['ernie-prang'],
      relationships: [
        ...azkabanWorldRelationships['ernie-prang'],
        ...princeReturningLaterRelationships['ernie-prang'],
      ],
      role: { en: 'Driver of the Knight Bus', it: 'Autista del Nottetempo' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 38,
          film: 3,
          value: { en: 'The Knight Bus', it: 'Il Nottetempo' },
        },
      ],
      log: {
        en: 'He wears very thick glasses and drives very fast.',
        it: 'Porta occhiali molto spessi e guida molto veloce.',
      },
      status: [{ ...NOT_SHOWN, chapter: 38, film: 3, value: 'alive' }],
    },
    'madam-marsh': {
      chronicle: [
        ...prisonerOfAzkabanChronicles['madam-marsh'],
        ...orderOfThePhoenixChronicles['madam-marsh'],
      ],
      relationships: azkabanWorldRelationships['madam-marsh'],
      role: {
        en: 'Passenger on the Knight Bus',
        it: 'Passeggera del Nottetempo',
      },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 38,
          value: { en: 'None known', it: 'Nessuna nota' },
        },
      ],
      log: {
        en: 'She gets off at Abergavenny while Harry is on board.',
        it: 'Scende ad Abergavenny mentre Harry è a bordo.',
      },
      status: [{ ...NOT_SHOWN, chapter: 38, value: 'alive' }],
    },
    'florean-fortescue': {
      chronicle: prisonerOfAzkabanChronicles['florean-fortescue'],
      relationships: [
        ...azkabanWorldRelationships['florean-fortescue'],
        ...princeReturningLaterRelationships['florean-fortescue'],
      ],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 39,
          value: { en: 'Ice cream maker', it: 'Gelataio' },
        },
        {
          ...NOT_SHOWN,
          chapter: 138,
          value: {
            en: 'Ice cream maker who was taken away',
            it: 'Gelataio portato via con la forza',
          },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 39,
          value: {
            en: 'His ice cream parlour in Diagon Alley',
            it: 'La sua gelateria a Diagon Alley',
          },
        },
      ],
      log: {
        en: 'He helps Harry with his history essays and gives him free ice cream.',
        it: 'Aiuta Harry con i temi di storia e gli offre il gelato.',
      },
      status: [
        { ...NOT_SHOWN, chapter: 39, value: 'alive' },
        { ...NOT_SHOWN, chapter: 138, value: 'unknown' },
      ],
    },
    'cassandra-vablatsky': {
      chronicle: prisonerOfAzkabanChronicles['cassandra-vablatsky'],
      role: { en: 'Author', it: 'Scrittrice' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 39,
          value: { en: 'None known', it: 'Nessuna nota' },
        },
      ],
      log: {
        en: 'Harry buys her book for Divination, a subject new to him.',
        it: 'Harry compra il suo libro per Divinazione, una materia nuova per lui.',
      },
      status: [{ ...NOT_SHOWN, chapter: 39, value: 'unknown' }],
    },
    'madam-rosmerta': {
      chronicle: prisonerOfAzkabanChronicles['madam-rosmerta'],
      relationships: [
        ...azkabanWorldRelationships['madam-rosmerta'],
        ...princeReturningLaterRelationships['madam-rosmerta'],
      ],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 45,
          film: 3,
          value: {
            en: 'Landlady of the Three Broomsticks',
            it: 'Proprietaria dei Tre Manici di Scopa',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 159,
          value: {
            en: 'Landlady of the Three Broomsticks, under the Imperius Curse',
            it: 'Proprietaria dei Tre Manici di Scopa, sotto la Maledizione Imperius',
          },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 45,
          film: 3,
          value: { en: 'The Three Broomsticks', it: 'I Tre Manici di Scopa' },
        },
      ],
      log: {
        en: 'In her pub the Minister and Professor McGonagall tell her about Sirius Black’s past.',
        it: 'Nel suo pub il Ministro e la professoressa McGranitt le raccontano il passato di Sirius Black.',
      },
      status: [{ ...NOT_SHOWN, chapter: 45, film: 3, value: 'alive' }],
    },
    'davey-gudgeon': {
      chronicle: prisonerOfAzkabanChronicles['davey-gudgeon'],
      role: { en: 'Former Hogwarts student', it: 'Ex studente di Hogwarts' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 45,
          value: { en: 'None known', it: 'Nessuna nota' },
        },
      ],
      log: {
        en: 'He nearly lost an eye in a game: touching the trunk of the Whomping Willow.',
        it: 'Ha quasi perso un occhio in un gioco: toccare il tronco del Platano Picchiatore.',
      },
      status: [{ ...NOT_SHOWN, chapter: 45, value: 'unknown' }],
    },
    'macnair': {
      chronicle: [
        ...prisonerOfAzkabanChronicles.macnair,
        ...gobletOfFireChronicles.macnair,
        ...orderOfThePhoenixChronicles.macnair,
      ],
      relationships: [
        ...azkabanWorldRelationships.macnair,
        ...gobletReturningLaterRelationships.macnair,
        ...phoenixReturningLaterRelationships.macnair,
      ],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 51,
          film: 3,
          value: {
            en: 'Executioner at the Ministry of Magic',
            it: 'Boia del Ministero della Magia',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 90,
          film: 4,
          value: {
            en: 'Executioner at the Ministry of Magic, and a Death Eater',
            it: 'Boia del Ministero della Magia e Mangiamorte',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 130,
          value: {
            en: 'Former executioner, a Death Eater caught at the Ministry of Magic',
            it: 'Ex boia, Mangiamorte catturato al Ministero della Magia',
          },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 51,
          film: 3,
          value: { en: 'Ministry of Magic', it: 'Ministero della Magia' },
        },
        {
          ...NOT_SHOWN,
          chapter: 90,
          film: 4,
          value: { en: 'Lord Voldemort', it: 'Lord Voldemort' },
        },
      ],
      log: {
        en: 'He comes to Hagrid’s hut with an axe, for Buckbeak.',
        it: 'Arriva alla capanna di Hagrid con un’ascia, per Fierobecco.',
      },
      status: [{ ...NOT_SHOWN, chapter: 51, film: 3, value: 'alive' }],
    },
  },
}

export const PRISONER_OF_AZKABAN_WORLD_PLACES: Record<
  string,
  PlaceDossier<PotterVocabulary>
> = {
  'hogsmeade': {
    form: 'village',
    region: 'hogsmeade-area',
    landmark: {
      en: 'The village that students can visit',
      it: 'Il villaggio che gli studenti possono visitare',
    },
    log: {
      en: 'Third-years may go on some weekends, if a parent or guardian has signed a form.',
      it: 'Gli studenti del terzo anno possono andarci in alcuni fine settimana, se un genitore o tutore ha firmato un modulo.',
    },
    filedHere: [],
  },
  'knight-bus': {
    form: 'bus',
    region: 'elsewhere',
    landmark: { en: 'The three purple decks', it: 'I tre piani viola' },
    log: {
      en: 'It appears in front of Harry on the night he runs away from Privet Drive.',
      it: 'Compare davanti a Harry la notte in cui scappa da Privet Drive.',
    },
    filedHere: ['stan-shunpike', 'ernie-prang', 'madam-marsh'],
  },
  'fortescues-parlour': {
    form: 'shop',
    region: 'london',
    landmark: { en: 'The tables in the sun', it: 'I tavolini al sole' },
    log: {
      en: 'Harry does his homework here, outdoors, in the summer before his third year.',
      it: 'Nell’estate prima del terzo anno Harry fa qui i compiti, all’aperto.',
    },
    filedHere: ['florean-fortescue'],
  },
  'magical-menagerie': {
    form: 'shop',
    region: 'london',
    landmark: { en: 'The cages on every wall', it: 'Le gabbie su ogni parete' },
    log: {
      en: 'It is small, noisy and smelly. Ron takes Scabbers there for a check-up.',
      it: 'È piccolo, rumoroso e puzzolente. Ron ci porta Crosta per una visita.',
    },
    filedHere: ['crookshanks'],
  },
  'honeydukes': {
    form: 'shop',
    region: 'hogsmeade-area',
    landmark: {
      en: 'The shelves full of sweets',
      it: 'Gli scaffali pieni di dolci',
    },
    log: {
      en: 'It sells sweets made for witches and wizards.',
      it: 'Vende dolci fatti per streghe e maghi.',
    },
    filedHere: [],
  },
  'shrieking-shack': {
    form: 'building',
    region: 'hogsmeade-area',
    landmark: {
      en: 'Its fame as a haunted house',
      it: 'La fama di casa infestata',
    },
    log: {
      en: 'Hermione knows its fame: no building in Britain is said to be more haunted.',
      it: 'Hermione ne conosce la fama: si dice che nessun edificio in Gran Bretagna sia più infestato.',
    },
    filedHere: [],
  },
  'three-broomsticks': {
    form: 'pub',
    region: 'hogsmeade-area',
    landmark: {
      en: 'The customers of every kind',
      it: 'I clienti di ogni tipo',
    },
    log: {
      en: 'Witches and wizards of every kind go there.',
      it: 'Ci vanno streghe e maghi di ogni tipo.',
    },
    filedHere: ['madam-rosmerta'],
  },
  'zonkos-joke-shop': {
    form: 'shop',
    region: 'hogsmeade-area',
    landmark: {
      en: 'The jokes and tricks for sale',
      it: 'Gli scherzi in vendita',
    },
    log: {
      en: 'In Harry’s third year it sells what a student needs to play a trick on someone.',
      it: 'Al terzo anno di Harry vende quello che serve a uno studente per fare uno scherzo.',
    },
    filedHere: [],
  },
}
