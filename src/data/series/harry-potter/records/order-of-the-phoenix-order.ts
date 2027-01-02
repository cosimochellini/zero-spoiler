import type { LocalizedText, PlaceDossier, Timeline } from '~/data/types'

import { princeReturningLaterRelationships } from './half-blood-prince-returning-later.relationships'
import { phoenixOrderRelationships } from './order-of-the-phoenix-order.relationships'
import { orderOfThePhoenixChronicles } from './order-of-the-phoenix.chronicle'
import { NOT_SHOWN, type PotterSaga, type PotterVocabulary } from './saga'

/**
 * The Order, its headquarters and Privet Drive (#2814):
 * book 5 is chapters 95 to 132, and the show has not told it. Gates and what is
 * still open: docs/content-provenance/harry-potter-fifth-story.md.
 */
/** Shared by elphias-doge, emmeline-vance. */
const ELPHIAS_DOGE_AFFILIATION: Timeline<LocalizedText> = [
  {
    ...NOT_SHOWN,
    chapter: 97,
    film: 5,
    value: { en: 'None known', it: 'Nessuna nota' },
  },
  {
    ...NOT_SHOWN,
    chapter: 98,
    film: 5,
    value: { en: 'The Order of the Phoenix', it: 'Ordine della Fenice' },
  },
]

/** Shared by sturgis-podmore, hestia-jones. */
const STURGIS_PODMORE_AFFILIATION: Timeline<LocalizedText> = [
  {
    ...NOT_SHOWN,
    chapter: 97,
    value: { en: 'None known', it: 'Nessuna nota' },
  },
  {
    ...NOT_SHOWN,
    chapter: 98,
    value: { en: 'The Order of the Phoenix', it: 'Ordine della Fenice' },
  },
]

export const orderOfThePhoenixOrder: Pick<PotterSaga, 'dossiers' | 'entries'> =
  {
    entries: [
      // Books: on the evening news at the start of the fifth. Films: not in the fifth.
      {
        id: 'bungy',
        kind: 'character',
        revealedAtEpisode: NOT_SHOWN.episode,
        revealedAtChapter: 95,
        untold: NOT_SHOWN.untold,
        name: { en: 'Bungy', it: 'Bungy' },
        summary: {
          en: 'A budgerigar that has learned to water-ski.',
          it: 'Un pappagallino che ha imparato a fare sci d’acqua.',
        },
        visual: { art: 'bungy', tint: 'acid' },
      },
      // Books: on the evening news at the start of the fifth. Films: not in the fifth.
      {
        id: 'mary-dorkins',
        kind: 'character',
        revealedAtEpisode: NOT_SHOWN.episode,
        revealedAtChapter: 95,
        untold: NOT_SHOWN.untold,
        name: { en: 'Mary Dorkins', it: 'Mary Dorkins' },
        summary: {
          en: 'A Muggle reporter who works for the television news.',
          it: 'Una giornalista babbana che lavora per il telegiornale.',
        },
        visual: { art: 'mary-dorkins', tint: 'pink' },
      },
      // Books: Harry says his name to Dudley (quoted). Films: in the fifth Harry speaks of a ten-year-old without a name.
      {
        id: 'mark-evans',
        kind: 'character',
        revealedAtEpisode: NOT_SHOWN.episode,
        revealedAtChapter: 95,
        untold: NOT_SHOWN.untold,
        name: { en: 'Mark Evans', it: 'Mark Evans' },
        summary: {
          en: 'A ten-year-old boy from Little Whinging.',
          it: 'Un bambino di dieci anni di Little Whinging.',
        },
        visual: { art: 'mark-evans', tint: 'green' },
        // The Dark Mark is in many texts.
        shortNames: { drop: ['Mark'] },
      },
      // Books: Mrs Figg says his name on the way to Privet Drive (quoted). Films: not in the fifth.
      {
        id: 'mr-prentice',
        kind: 'character',
        revealedAtEpisode: NOT_SHOWN.episode,
        revealedAtChapter: 96,
        untold: NOT_SHOWN.untold,
        name: { en: 'Mr Prentice', it: 'Signor Prentice' },
        summary: {
          en: 'A man who lives in Little Whinging.',
          it: 'Un uomo che vive a Little Whinging.',
        },
        visual: { art: 'mr-prentice', tint: 'ice' },
      },
      // Books: Lupin presents him at Privet Drive (quoted). Films: only the credits of the fifth name him.
      {
        id: 'elphias-doge',
        kind: 'character',
        revealedAtEpisode: NOT_SHOWN.episode,
        revealedAtChapter: 97,
        revealedAtFilm: 5,
        untold: NOT_SHOWN.untold,
        name: { en: 'Elphias Doge', it: 'Elphias Doge' },
        summary: {
          en: 'An old wizard with white hair and a wheezy voice.',
          it: 'Un vecchio mago con i capelli bianchi e la voce affannata.',
        },
        visual: { art: 'elphias-doge', tint: 'yellow' },
      },
      // Books: Lupin presents her at Privet Drive (quoted). Films: only the credits of the fifth name her.
      {
        id: 'emmeline-vance',
        kind: 'character',
        revealedAtEpisode: NOT_SHOWN.episode,
        revealedAtChapter: 97,
        revealedAtFilm: 5,
        untold: NOT_SHOWN.untold,
        name: { en: 'Emmeline Vance', it: 'Emmeline Vance' },
        summary: {
          en: 'A stately witch who wears an emerald green shawl.',
          it: 'Una strega dall’aria solenne che porta uno scialle verde smeraldo.',
        },
        visual: { art: 'emmeline-vance', tint: 'green' },
      },
      // Books: Lupin presents him at Privet Drive. Films: no naming found in the fifth.
      {
        id: 'sturgis-podmore',
        kind: 'character',
        revealedAtEpisode: NOT_SHOWN.episode,
        revealedAtChapter: 97,
        untold: NOT_SHOWN.untold,
        name: { en: 'Sturgis Podmore', it: 'Sturgis Podmore' },
        summary: {
          en: 'A wizard with a square jaw and thick hair the colour of straw.',
          it: 'Un mago con la mascella quadrata e folti capelli color paglia.',
        },
        visual: { art: 'sturgis-podmore', tint: 'sand' },
      },
      // Books: Lupin presents her at Privet Drive (quoted). Films: not in the fifth.
      {
        id: 'hestia-jones',
        kind: 'character',
        revealedAtEpisode: NOT_SHOWN.episode,
        revealedAtChapter: 97,
        untold: NOT_SHOWN.untold,
        name: { en: 'Hestia Jones', it: 'Hestia Jones' },
        summary: {
          en: 'A witch with pink cheeks and black hair.',
          it: 'Una strega con le guance rosa e i capelli neri.',
        },
        visual: { art: 'hestia-jones', tint: 'flamingo' },
      },
      // Books: Moody gives Harry a note with the address. Films: the fifth.
      {
        id: 'grimmauld-place',
        kind: 'place',
        revealedAtEpisode: NOT_SHOWN.episode,
        revealedAtChapter: 97,
        revealedAtFilm: 5,
        untold: NOT_SHOWN.untold,
        name: {
          en: 'Number twelve, Grimmauld Place',
          it: 'Grimmauld Place, numero 12',
        },
        summary: {
          en: 'A house in London, hidden by magic.',
          it: 'Una casa di Londra, nascosta dalla magia.',
        },
        visual: { art: 'grimmauld-place', tint: 'blue' },
      },
      // Books: Mundungus tells the story at dinner (quoted). Films: not in the fifth.
      {
        id: 'will',
        kind: 'character',
        revealedAtEpisode: NOT_SHOWN.episode,
        revealedAtChapter: 99,
        untold: NOT_SHOWN.untold,
        name: { en: 'Will', it: 'Will' },
        summary: {
          en: 'A thief whom Mundungus Fletcher knows.',
          it: 'Un ladro che Mundungus Fletcher conosce.',
        },
        visual: { art: 'will', tint: 'teal' },
      },
      // Books: Mundungus says his name at dinner. Films: not in the fifth.
      {
        id: 'warty-harris',
        kind: 'character',
        revealedAtEpisode: NOT_SHOWN.episode,
        revealedAtChapter: 99,
        untold: NOT_SHOWN.untold,
        name: { en: 'Warty Harris', it: 'Warty Harris' },
        summary: {
          en: 'A wizard who owned some toads, until a thief took them.',
          it: 'Un mago che aveva dei rospi, finché un ladro non glieli ha presi.',
        },
        visual: { art: 'warty-harris', tint: 'acid' },
      },
      // Books: Moody names her over the photograph (quoted). Films: Sirius does it in the fifth (quoted).
      {
        id: 'marlene-mckinnon',
        kind: 'character',
        revealedAtEpisode: NOT_SHOWN.episode,
        revealedAtChapter: 103,
        revealedAtFilm: 5,
        untold: NOT_SHOWN.untold,
        name: { en: 'Marlene McKinnon', it: 'Marlene McKinnon' },
        summary: {
          en: 'A witch of the first Order of the Phoenix. Her whole family was killed too.',
          it: 'Una strega del primo Ordine della Fenice. Anche tutta la sua famiglia fu uccisa.',
        },
        visual: { art: 'marlene-mckinnon', tint: 'red' },
        // Her family’s surname is told in an earlier story.
        shortNames: { drop: ['McKinnon'] },
      },
      // Books: Moody shows her in the photograph; the fourth speaks of Frank’s wife without a name. Films: Sirius names her in the fifth (quoted).
      {
        id: 'alice-longbottom',
        kind: 'character',
        revealedAtEpisode: NOT_SHOWN.episode,
        revealedAtChapter: 103,
        revealedAtFilm: 5,
        untold: NOT_SHOWN.untold,
        name: { en: 'Alice Longbottom', it: 'Alice Paciock' },
        summary: {
          en: 'Neville’s mother. Death Eaters tortured her and her husband Frank.',
          it: 'La madre di Neville. I Mangiamorte torturarono lei e il marito Frank.',
        },
        visual: { art: 'alice-longbottom', tint: 'pink' },
      },
      // Books: Moody names him over the photograph (quoted). Films: perhaps in the photograph of the fifth, with no naming found.
      {
        id: 'benjy-fenwick',
        kind: 'character',
        revealedAtEpisode: NOT_SHOWN.episode,
        revealedAtChapter: 103,
        untold: NOT_SHOWN.untold,
        name: { en: 'Benjy Fenwick', it: 'Benjy Fenwick' },
        summary: {
          en: 'A wizard of the first Order of the Phoenix who was killed.',
          it: 'Un mago del primo Ordine della Fenice che fu ucciso.',
        },
        visual: { art: 'benjy-fenwick', tint: 'ocher' },
      },
      // Books: Moody names him over the photograph (quoted). Films: in the photograph of the fifth, with no naming found.
      {
        id: 'edgar-bones',
        kind: 'character',
        revealedAtEpisode: NOT_SHOWN.episode,
        revealedAtChapter: 103,
        untold: NOT_SHOWN.untold,
        name: { en: 'Edgar Bones', it: 'Edgar Bones' },
        summary: {
          en: 'Amelia Bones’s brother, killed with his family.',
          it: 'Il fratello di Amelia Bones, ucciso insieme alla sua famiglia.',
        },
        visual: { art: 'edgar-bones', tint: 'cyan' },
      },
      // Books: Moody names him over the photograph (quoted). Films: perhaps in the photograph of the fifth, with no naming found.
      {
        id: 'caradoc-dearborn',
        kind: 'character',
        revealedAtEpisode: NOT_SHOWN.episode,
        revealedAtChapter: 103,
        untold: NOT_SHOWN.untold,
        name: { en: 'Caradoc Dearborn', it: 'Caradoc Dearborn' },
        summary: {
          en: 'A wizard of the first Order of the Phoenix who disappeared.',
          it: 'Un mago del primo Ordine della Fenice che scomparve.',
        },
        visual: { art: 'caradoc-dearborn', tint: 'lavender' },
      },
      // Books: Moody names him over the photograph (quoted). Films: in the photograph of the fifth, with no naming found.
      {
        id: 'gideon-prewett',
        kind: 'character',
        revealedAtEpisode: NOT_SHOWN.episode,
        revealedAtChapter: 103,
        untold: NOT_SHOWN.untold,
        name: { en: 'Gideon Prewett', it: 'Gideon Prewett' },
        summary: {
          en: 'A wizard of the first Order of the Phoenix, killed together with his brother Fabian.',
          it: 'Un mago del primo Ordine della Fenice, ucciso insieme al fratello Fabian.',
        },
        visual: { art: 'gideon-prewett', tint: 'orange' },
      },
      // Books: Moody names him while he shows Gideon’s picture (quoted). Films: in the photograph of the fifth, with no naming found.
      {
        id: 'fabian-prewett',
        kind: 'character',
        revealedAtEpisode: NOT_SHOWN.episode,
        revealedAtChapter: 103,
        untold: NOT_SHOWN.untold,
        name: { en: 'Fabian Prewett', it: 'Fabian Prewett' },
        summary: {
          en: 'Gideon Prewett’s brother. The two were killed together.',
          it: 'Il fratello di Gideon Prewett. I due furono uccisi insieme.',
        },
        visual: { art: 'fabian-prewett', tint: 'azure' },
      },
      // Books: Moody names her over the photograph (quoted). Films: in the photograph of the fifth, with no naming found.
      {
        id: 'dorcas-meadowes',
        kind: 'character',
        revealedAtEpisode: NOT_SHOWN.episode,
        revealedAtChapter: 103,
        untold: NOT_SHOWN.untold,
        name: { en: 'Dorcas Meadowes', it: 'Dorcas Meadowes' },
        summary: {
          en: 'A witch of the first Order of the Phoenix, killed by Lord Voldemort himself.',
          it: 'Una strega del primo Ordine della Fenice, uccisa da Lord Voldemort in persona.',
        },
        visual: { art: 'dorcas-meadowes', tint: 'wine' },
      },
    ],
    dossiers: {
      'bungy': {
        chronicle: orderOfThePhoenixChronicles.bungy,
        relationships: phoenixOrderRelationships.bungy,
        role: {
          en: 'Water-skiing budgerigar',
          it: 'Pappagallino che fa sci d’acqua',
        },
        affiliation: [
          {
            ...NOT_SHOWN,
            chapter: 95,
            value: {
              en: 'The Five Feathers, in Barnsley',
              it: 'Five Feathers, a Barnsley',
            },
          },
        ],
        log: {
          en: 'The evening news talks about this bird while Harry listens under the window.',
          it: 'Il telegiornale della sera ne parla mentre Harry ascolta sotto la finestra.',
        },
        status: [{ ...NOT_SHOWN, chapter: 95, value: 'alive' }],
      },
      'mary-dorkins': {
        chronicle: orderOfThePhoenixChronicles['mary-dorkins'],
        relationships: phoenixOrderRelationships['mary-dorkins'],
        role: { en: 'Television reporter', it: 'Giornalista televisiva' },
        affiliation: [
          {
            ...NOT_SHOWN,
            chapter: 95,
            value: { en: 'The evening news', it: 'Telegiornale della sera' },
          },
        ],
        log: {
          en: 'She reports on a budgerigar that can water-ski.',
          it: 'Fa un servizio su un pappagallino che sa fare sci d’acqua.',
        },
        status: [{ ...NOT_SHOWN, chapter: 95, value: 'alive' }],
      },
      'mark-evans': {
        chronicle: orderOfThePhoenixChronicles['mark-evans'],
        relationships: phoenixOrderRelationships['mark-evans'],
        role: {
          en: 'Boy from Little Whinging',
          it: 'Bambino di Little Whinging',
        },
        affiliation: [
          {
            ...NOT_SHOWN,
            chapter: 95,
            value: { en: 'None known', it: 'Nessuna nota' },
          },
        ],
        log: {
          en: 'Dudley beat him up two nights before, and Harry tells Dudley that he knows.',
          it: 'Dudley lo ha picchiato due sere prima, e Harry gli dice che lo sa.',
        },
        status: [{ ...NOT_SHOWN, chapter: 95, value: 'alive' }],
      },
      'mr-prentice': {
        chronicle: orderOfThePhoenixChronicles['mr-prentice'],
        relationships: phoenixOrderRelationships['mr-prentice'],
        role: {
          en: 'Resident of Little Whinging',
          it: 'Abitante di Little Whinging',
        },
        affiliation: [
          {
            ...NOT_SHOWN,
            chapter: 96,
            value: { en: 'None known', it: 'Nessuna nota' },
          },
        ],
        log: {
          en: 'Mrs Figg sees him at the end of the street, but tells Harry not to put his wand away.',
          it: 'La signora Figg lo vede in fondo alla strada, ma dice a Harry di non mettere via la bacchetta.',
        },
        status: [{ ...NOT_SHOWN, chapter: 96, value: 'alive' }],
      },
      'elphias-doge': {
        chronicle: orderOfThePhoenixChronicles['elphias-doge'],
        relationships: phoenixOrderRelationships['elphias-doge'],
        role: [
          {
            ...NOT_SHOWN,
            chapter: 97,
            film: 5,
            value: {
              en: 'Wizard in the guard that comes for Harry',
              it: 'Mago della scorta venuta a prendere Harry',
            },
          },
          {
            ...NOT_SHOWN,
            chapter: 98,
            film: 5,
            value: {
              en: 'Member of the Order of the Phoenix',
              it: 'Membro dell’Ordine della Fenice',
            },
          },
        ],
        affiliation: ELPHIAS_DOGE_AFFILIATION,
        log: {
          en: 'He comes to Privet Drive with the guard that takes Harry away.',
          it: 'Arriva a Privet Drive con la scorta che porta via Harry.',
        },
        status: [{ ...NOT_SHOWN, chapter: 97, film: 5, value: 'alive' }],
      },
      'emmeline-vance': {
        chronicle: orderOfThePhoenixChronicles['emmeline-vance'],
        relationships: [
          ...phoenixOrderRelationships['emmeline-vance'],
          ...princeReturningLaterRelationships['emmeline-vance'],
        ],
        role: [
          {
            ...NOT_SHOWN,
            chapter: 97,
            film: 5,
            value: {
              en: 'Witch in the guard that comes for Harry',
              it: 'Strega della scorta venuta a prendere Harry',
            },
          },
          {
            ...NOT_SHOWN,
            chapter: 98,
            film: 5,
            value: {
              en: 'Member of the Order of the Phoenix',
              it: 'Membro dell’Ordine della Fenice',
            },
          },
          {
            ...NOT_SHOWN,
            chapter: 133,
            value: {
              en: 'Member of the Order of the Phoenix, murdered',
              it: 'Membro dell’Ordine della Fenice, assassinata',
            },
          },
        ],
        affiliation: ELPHIAS_DOGE_AFFILIATION,
        log: {
          en: 'During the flight Harry sees her with her wand out, looking out for danger.',
          it: 'Durante il volo Harry la vede con la bacchetta in mano, attenta a ogni pericolo.',
        },
        status: [
          { ...NOT_SHOWN, chapter: 97, film: 5, value: 'alive' },
          { ...NOT_SHOWN, chapter: 133, value: 'deceased' },
        ],
      },
      'sturgis-podmore': {
        chronicle: orderOfThePhoenixChronicles['sturgis-podmore'],
        relationships: phoenixOrderRelationships['sturgis-podmore'],
        role: [
          {
            ...NOT_SHOWN,
            chapter: 97,
            value: {
              en: 'Wizard in the guard that comes for Harry',
              it: 'Mago della scorta venuta a prendere Harry',
            },
          },
          {
            ...NOT_SHOWN,
            chapter: 98,
            value: {
              en: 'Member of the Order of the Phoenix',
              it: 'Membro dell’Ordine della Fenice',
            },
          },
          {
            ...NOT_SHOWN,
            chapter: 108,
            value: {
              en: 'Member of the Order of the Phoenix, sentenced to six months in Azkaban',
              it: 'Membro dell’Ordine della Fenice, condannato a sei mesi ad Azkaban',
            },
          },
          {
            ...NOT_SHOWN,
            chapter: 120,
            value: {
              en: 'Member of the Order of the Phoenix, sent to Azkaban for what he did under the Imperius Curse',
              it: 'Membro dell’Ordine della Fenice, finito ad Azkaban per ciò che ha fatto sotto la Maledizione Imperius',
            },
          },
        ],
        affiliation: STURGIS_PODMORE_AFFILIATION,
        log: {
          en: 'He winks at Harry, then studies the Dursleys’ microwave with Kingsley.',
          it: 'Fa l’occhiolino a Harry, poi esamina il microonde dei Dursley insieme a Kingsley.',
        },
        status: [{ ...NOT_SHOWN, chapter: 97, value: 'alive' }],
      },
      'hestia-jones': {
        chronicle: orderOfThePhoenixChronicles['hestia-jones'],
        relationships: phoenixOrderRelationships['hestia-jones'],
        role: [
          {
            ...NOT_SHOWN,
            chapter: 97,
            value: {
              en: 'Witch in the guard that comes for Harry',
              it: 'Strega della scorta venuta a prendere Harry',
            },
          },
          {
            ...NOT_SHOWN,
            chapter: 98,
            value: {
              en: 'Member of the Order of the Phoenix',
              it: 'Membro dell’Ordine della Fenice',
            },
          },
        ],
        affiliation: STURGIS_PODMORE_AFFILIATION,
        log: {
          en: 'She finds a potato peeler in the Dursleys’ kitchen, and it makes her laugh.',
          it: 'Trova un pelapatate nella cucina dei Dursley, e la cosa la fa ridere.',
        },
        status: [{ ...NOT_SHOWN, chapter: 97, value: 'alive' }],
      },
      'will': {
        chronicle: orderOfThePhoenixChronicles.will,
        relationships: phoenixOrderRelationships.will,
        role: { en: 'Thief', it: 'Ladro' },
        affiliation: [
          {
            ...NOT_SHOWN,
            chapter: 99,
            value: { en: 'None known', it: 'Nessuna nota' },
          },
        ],
        log: {
          en: 'Mundungus stole some toads from him, then sold them back to him without his noticing.',
          it: 'Mundungus gli ha rubato dei rospi e poi glieli ha rivenduti, senza che lui se ne accorgesse.',
        },
        status: [{ ...NOT_SHOWN, chapter: 99, value: 'alive' }],
      },
      'warty-harris': {
        chronicle: orderOfThePhoenixChronicles['warty-harris'],
        relationships: phoenixOrderRelationships['warty-harris'],
        role: {
          en: 'Owner of stolen toads',
          it: 'Proprietario di rospi rubati',
        },
        affiliation: [
          {
            ...NOT_SHOWN,
            chapter: 99,
            value: { en: 'None known', it: 'Nessuna nota' },
          },
        ],
        log: {
          en: 'In the story Mundungus tells at dinner, he is the first owner of the toads.',
          it: 'Nella storia che Mundungus racconta a cena, è il primo proprietario dei rospi.',
        },
        status: [{ ...NOT_SHOWN, chapter: 99, value: 'alive' }],
      },
      'marlene-mckinnon': {
        chronicle: orderOfThePhoenixChronicles['marlene-mckinnon'],
        relationships: phoenixOrderRelationships['marlene-mckinnon'],
        role: {
          en: 'Member of the first Order of the Phoenix',
          it: 'Membro del primo Ordine della Fenice',
        },
        affiliation: [
          {
            ...NOT_SHOWN,
            chapter: 103,
            film: 5,
            value: {
              en: 'The first Order of the Phoenix',
              it: 'Primo Ordine della Fenice',
            },
          },
        ],
        log: {
          en: 'Harry sees her in an old photograph, taken two weeks before she was killed.',
          it: 'Harry la vede in una vecchia fotografia, scattata due settimane prima che fosse uccisa.',
        },
        status: [{ ...NOT_SHOWN, chapter: 103, film: 5, value: 'deceased' }],
      },
      'alice-longbottom': {
        chronicle: orderOfThePhoenixChronicles['alice-longbottom'],
        relationships: phoenixOrderRelationships['alice-longbottom'],
        role: [
          {
            ...NOT_SHOWN,
            chapter: 103,
            film: 5,
            value: {
              en: 'Member of the first Order of the Phoenix',
              it: 'Membro del primo Ordine della Fenice',
            },
          },
          {
            ...NOT_SHOWN,
            chapter: 117,
            value: {
              en: 'Member of the first Order of the Phoenix, a patient at St Mungo’s Hospital',
              it: 'Membro del primo Ordine della Fenice, ricoverata all’Ospedale San Mungo',
            },
          },
        ],
        affiliation: [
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
          en: 'Harry sees her next to Frank in an old photograph of the Order.',
          it: 'Harry la vede accanto a Frank in una vecchia fotografia dell’Ordine.',
        },
        status: [{ ...NOT_SHOWN, chapter: 103, film: 5, value: 'alive' }],
      },
      'benjy-fenwick': {
        chronicle: orderOfThePhoenixChronicles['benjy-fenwick'],
        relationships: phoenixOrderRelationships['benjy-fenwick'],
        role: {
          en: 'Member of the first Order of the Phoenix',
          it: 'Membro del primo Ordine della Fenice',
        },
        affiliation: [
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
          en: 'Moody shows him to Harry in the photograph, and says that only bits of him were found.',
          it: 'Moody lo mostra a Harry nella fotografia, e dice che di lui trovarono solo dei pezzi.',
        },
        status: [{ ...NOT_SHOWN, chapter: 103, value: 'deceased' }],
      },
      'edgar-bones': {
        chronicle: orderOfThePhoenixChronicles['edgar-bones'],
        relationships: phoenixOrderRelationships['edgar-bones'],
        role: {
          en: 'Member of the first Order of the Phoenix',
          it: 'Membro del primo Ordine della Fenice',
        },
        affiliation: [
          {
            ...NOT_SHOWN,
            chapter: 103,
            value: {
              en: 'The Bones family, and the first Order of the Phoenix',
              it: 'Famiglia Bones e primo Ordine della Fenice',
            },
          },
        ],
        log: {
          en: 'Moody shows him to Harry in the photograph, and calls him a great wizard.',
          it: 'Moody lo mostra a Harry nella fotografia, e dice che era un grande mago.',
        },
        status: [{ ...NOT_SHOWN, chapter: 103, value: 'deceased' }],
      },
      'caradoc-dearborn': {
        chronicle: orderOfThePhoenixChronicles['caradoc-dearborn'],
        relationships: phoenixOrderRelationships['caradoc-dearborn'],
        role: {
          en: 'Member of the first Order of the Phoenix',
          it: 'Membro del primo Ordine della Fenice',
        },
        affiliation: [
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
          en: 'Moody tells Harry that he vanished six months after the photograph, and his body was never found.',
          it: 'Moody racconta a Harry che sparì sei mesi dopo la fotografia, e che il suo corpo non fu mai trovato.',
        },
        status: [{ ...NOT_SHOWN, chapter: 103, value: 'presumed-dead' }],
      },
      'gideon-prewett': {
        chronicle: orderOfThePhoenixChronicles['gideon-prewett'],
        relationships: phoenixOrderRelationships['gideon-prewett'],
        role: {
          en: 'Member of the first Order of the Phoenix',
          it: 'Membro del primo Ordine della Fenice',
        },
        affiliation: [
          {
            ...NOT_SHOWN,
            chapter: 103,
            value: {
              en: 'The Prewett family, and the first Order of the Phoenix',
              it: 'Famiglia Prewett e primo Ordine della Fenice',
            },
          },
        ],
        log: {
          en: 'Moody shows him to Harry in the photograph, and says it took five Death Eaters to kill the brothers.',
          it: 'Moody lo mostra a Harry nella fotografia, e dice che ci vollero cinque Mangiamorte per uccidere i fratelli.',
        },
        status: [{ ...NOT_SHOWN, chapter: 103, value: 'deceased' }],
      },
      'fabian-prewett': {
        chronicle: orderOfThePhoenixChronicles['fabian-prewett'],
        relationships: phoenixOrderRelationships['fabian-prewett'],
        role: { en: 'Gideon’s brother', it: 'Fratello di Gideon' },
        affiliation: [
          {
            ...NOT_SHOWN,
            chapter: 103,
            value: { en: 'The Prewett family', it: 'Famiglia Prewett' },
          },
        ],
        log: {
          en: 'Moody says that he and Gideon fought like heroes.',
          it: 'Moody dice che lui e Gideon combatterono da eroi.',
        },
        status: [{ ...NOT_SHOWN, chapter: 103, value: 'deceased' }],
      },
      'dorcas-meadowes': {
        chronicle: orderOfThePhoenixChronicles['dorcas-meadowes'],
        relationships: phoenixOrderRelationships['dorcas-meadowes'],
        role: {
          en: 'Member of the first Order of the Phoenix',
          it: 'Membro del primo Ordine della Fenice',
        },
        affiliation: [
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
          en: 'Moody shows her to Harry in the photograph, and tells him how she died.',
          it: 'Moody la mostra a Harry nella fotografia, e gli racconta come è morta.',
        },
        status: [{ ...NOT_SHOWN, chapter: 103, value: 'deceased' }],
      },
    },
  }

export const ORDER_OF_THE_PHOENIX_ORDER_PLACES: Record<
  string,
  PlaceDossier<PotterVocabulary>
> = {
  'grimmauld-place': {
    form: 'building',
    region: 'london',
    landmark: {
      en: 'The address on Moody’s note',
      it: 'L’indirizzo sul biglietto di Moody',
    },
    log: {
      en: 'The guard brings Harry to this address after they leave Privet Drive.',
      it: 'La scorta porta Harry a questo indirizzo dopo la partenza da Privet Drive.',
    },
    filedHere: ['kreacher', 'mrs-black', 'phineas-nigellus'],
  },
}
