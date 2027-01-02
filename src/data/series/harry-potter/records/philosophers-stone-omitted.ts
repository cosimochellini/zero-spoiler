import type { PlaceDossier } from '~/data/types'

import { princeHogwartsRelationships } from './half-blood-prince-hogwarts.relationships'
import { princeReturningLaterRelationships } from './half-blood-prince-returning-later.relationships'
import { phoenixHogwartsRelationships } from './order-of-the-phoenix-hogwarts.relationships'
import { phoenixLastRelationships } from './order-of-the-phoenix-last.relationships'
import { phoenixMinistryRelationships } from './order-of-the-phoenix-ministry.relationships'
import { phoenixOrderRelationships } from './order-of-the-phoenix-order.relationships'
import { orderOfThePhoenixChronicles } from './order-of-the-phoenix.chronicle'
import { NOT_SHOWN, type PotterSaga, type PotterVocabulary } from './saga'

/**
 * What the first story already names and the earlier issues left out, filed
 * with the fifth (#2810): in its module they would open its heading there. Gates
 * and what is still open: docs/content-provenance/harry-potter-fifth-story.md.
 */
export const philosophersStoneOmitted: Pick<
  PotterSaga,
  'dossiers' | 'entries'
> = {
  entries: [
    // Books: the first Sorting; Harry meets him again at 139. Films: in the cast of the sixth. Show: no naming found in episodes 1 and 2.
    {
      id: 'blaise-zabini',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 7,
      revealedAtFilm: 6,
      untold: NOT_SHOWN.untold,
      name: { en: 'Blaise Zabini', it: 'Blaise Zabini' },
      summary: {
        en: 'A Slytherin student in the same year as Harry.',
        it: 'Uno studente di Serpeverde dello stesso anno di Harry.',
      },
      visual: { art: 'blaise-zabini', tint: 'teal' },
    },
    // Books: Harry’s life with the Dursleys in the first one. Films: the first one. Show: the wiki lists it in episodes 1 and 2.
    {
      id: 'little-whinging',
      kind: 'place',
      revealedAtEpisode: 1,
      revealedAtChapter: 2,
      revealedAtFilm: 1,
      name: { en: 'Little Whinging', it: 'Little Whinging' },
      summary: {
        en: 'A quiet town in Surrey where the Dursleys live.',
        it: 'Una tranquilla cittadina del Surrey dove vivono i Dursley.',
      },
      visual: { art: 'little-whinging', tint: 'lavender' },
    },
    // Books: the trip to the zoo in the first one. Films: only the credits of the fifth name him. Show: the wiki lists him in episode 1.
    {
      id: 'piers-polkiss',
      kind: 'character',
      revealedAtEpisode: 1,
      revealedAtChapter: 2,
      revealedAtFilm: 5,
      name: { en: 'Piers Polkiss', it: 'Piers Polkiss' },
      summary: {
        en: 'Dudley Dursley’s best friend, a thin boy with a face like a rat.',
        it: 'Il migliore amico di Dudley Dursley, un ragazzo magro con la faccia da topo.',
      },
      visual: { art: 'piers-polkiss', tint: 'ocher' },
    },
    // Books: the morning of the trip to the zoo in the first one; Vernon names her in the fifth. Films: not in them.
    {
      id: 'mrs-polkiss',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 2,
      untold: NOT_SHOWN.untold,
      name: { en: 'Mrs Polkiss', it: 'Signora Polkiss' },
      summary: {
        en: 'Piers Polkiss’s mother.',
        it: 'La madre di Piers Polkiss.',
      },
      visual: { art: 'mrs-polkiss', tint: 'teal' },
    },
    // Books: in the first one. Films: not in them. Show: episode 1 speaks of Mrs Figg’s cats without their names.
    {
      id: 'mr-tibbles',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 2,
      untold: NOT_SHOWN.untold,
      name: { en: 'Mr Tibbles', it: 'Mr Tibbles' },
      summary: {
        en: 'One of Mrs Figg’s cats.',
        it: 'Uno dei gatti della signora Figg.',
      },
      visual: { art: 'mr-tibbles', tint: 'sand' },
    },
    // Books: Dudley’s gang in the first one. Films: the fifth shows the gang, and neither names nor credits him. Show: the wiki lists him in episode 1.
    {
      id: 'gordon',
      kind: 'character',
      revealedAtEpisode: 1,
      revealedAtChapter: 3,
      name: { en: 'Gordon', it: 'Gordon' },
      summary: {
        en: 'A friend of Dudley Dursley who belongs to his gang.',
        it: 'Un amico di Dudley Dursley che fa parte della sua banda.',
      },
      visual: { art: 'gordon', tint: 'wine' },
    },
    // Books: Dudley’s gang in the first one. Films: the credits of the fifth name him. Show: the wiki lists him in episode 1.
    {
      id: 'malcolm',
      kind: 'character',
      revealedAtEpisode: 1,
      revealedAtChapter: 3,
      revealedAtFilm: 5,
      name: { en: 'Malcolm', it: 'Malcolm' },
      summary: {
        en: 'One of the boys in Dudley Dursley’s gang.',
        it: 'Uno dei ragazzi della banda di Dudley Dursley.',
      },
      visual: { art: 'malcolm', tint: 'cyan' },
    },
    // Books: Dudley’s gang in the first one. Films: seen in the fifth, but not in the credits, with no naming found. Show: the wiki does not list him.
    {
      id: 'dennis',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 3,
      untold: NOT_SHOWN.untold,
      name: { en: 'Dennis', it: 'Dennis' },
      summary: {
        en: 'A boy in Dudley Dursley’s gang.',
        it: 'Un ragazzo della banda di Dudley Dursley.',
      },
      visual: { art: 'dennis', tint: 'orange' },
    },
    // Books: Professor McGonagall says his name in the first chapter (quoted). Films: the first one. Show: the wiki lists him in episode 1.
    {
      id: 'dedalus-diggle',
      kind: 'character',
      revealedAtEpisode: 1,
      revealedAtChapter: 1,
      revealedAtFilm: 1,
      name: { en: 'Dedalus Diggle', it: 'Dedalus Lux' },
      summary: {
        en: 'An excitable wizard. Professor McGonagall thinks he has little sense.',
        it: 'Un mago che si entusiasma facilmente. Secondo la professoressa McGranitt ha poco buon senso.',
      },
      visual: { art: 'dedalus-diggle', tint: 'magenta' },
    },
    // Books: one of the cards Harry looks at on the train. Films: no naming found.
    {
      id: 'paracelsus',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 6,
      untold: NOT_SHOWN.untold,
      name: { en: 'Paracelsus', it: 'Paracelso' },
      summary: {
        en: 'A famous wizard of the past.',
        it: 'Un famoso mago del passato.',
      },
      visual: { art: 'paracelsus', tint: 'wine' },
    },
    // Books: the twins talk about the statue in the Great Hall (quoted). Films: no naming found.
    {
      id: 'gregory-the-smarmy',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 9,
      untold: NOT_SHOWN.untold,
      name: { en: 'Gregory the Smarmy', it: 'Gregory il Viscido' },
      summary: {
        en: 'A wizard who has a statue at Hogwarts.',
        it: 'Un mago che ha una statua a Hogwarts.',
      },
      visual: { art: 'gregory-the-smarmy', tint: 'acid' },
    },
    // Books: Professor Flitwick tells the class about him (quoted). Films: no naming found.
    {
      id: 'baruffio',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 10,
      untold: NOT_SHOWN.untold,
      name: { en: 'Baruffio', it: 'Baruffio' },
      summary: {
        en: 'A wizard known for getting a spell wrong.',
        it: 'Un mago noto per aver sbagliato un incantesimo.',
      },
      visual: { art: 'baruffio', tint: 'orange' },
    },
    // Books: Neville talks about him at his first feast, and again on the train at 104. Films: no naming found.
    {
      id: 'great-uncle-algie',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 7,
      untold: NOT_SHOWN.untold,
      name: { en: 'Great-Uncle Algie', it: 'Prozio Algie' },
      summary: {
        en: 'The great-uncle of Neville Longbottom.',
        it: 'Il prozio di Neville Paciock.',
      },
      visual: { art: 'great-uncle-algie', tint: 'ocher' },
      // "Great" and "Uncle" are ordinary words.
      shortNames: { drop: ['Great', 'Uncle'] },
    },
    // Books: Neville calls her Gran on the platform (quoted); he speaks of her again at 105, and Harry meets her at 117. Films: on the platform in the first. Show: no naming found.
    {
      id: 'nevilles-grandmother',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 6,
      revealedAtFilm: 1,
      untold: NOT_SHOWN.untold,
      name: { en: 'Neville’s grandmother', it: 'La nonna di Neville' },
      // Another name, held to the chapter that tells it.
      shortNames: {
        add: [
          {
            episode: NOT_SHOWN.episode,
            chapter: 141,
            name: { en: 'Augusta', it: 'Augusta' },
          },
        ],
      },
      summary: {
        en: 'The grandmother of Neville Longbottom. She takes him to the train for Hogwarts.',
        it: 'La nonna di Neville Paciock. Lo accompagna al treno per Hogwarts.',
      },
      visual: { art: 'nevilles-grandmother', tint: 'wine' },
    },
    // Books: the first journey. Films: the first. Show: the wiki lists it in episode 2.
    {
      id: 'hogwarts-express',
      kind: 'place',
      revealedAtEpisode: 2,
      revealedAtChapter: 6,
      revealedAtFilm: 1,
      name: { en: 'Hogwarts Express', it: 'Espresso per Hogwarts' },
      summary: {
        en: 'The red steam train that takes the students to Hogwarts and back.',
        it: 'Il treno a vapore rosso che porta gli studenti a Hogwarts e li riporta indietro.',
      },
      visual: { art: 'hogwarts-express', tint: 'vermilion' },
    },
    // Books: Hagrid names it in the first one (quoted), and Harry first goes in at 110. Films: the first says only “pub”; the fifth names it and goes inside.
    {
      id: 'hogs-head',
      kind: 'place',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 16,
      revealedAtFilm: 5,
      untold: NOT_SHOWN.untold,
      name: { en: 'Hog’s Head', it: 'Testa di Porco' },
      summary: {
        en: 'A pub in the village near Hogwarts, where the guests are often strange.',
        it: 'Un pub del villaggio vicino a Hogwarts, dove i clienti sono spesso strani.',
      },
      visual: { art: 'hogs-head', tint: 'teal' },
    },
    // Books: only the surname at the first Sorting (quoted); Hermione tells Harry his first name at 120. Films: no naming found.
    {
      id: 'theodore-nott',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 7,
      untold: NOT_SHOWN.untold,
      name: { en: 'Nott', it: 'Nott' },
      summary: {
        en: 'A Hogwarts student in the same year as Harry.',
        it: 'Uno studente di Hogwarts dello stesso anno di Harry.',
      },
      visual: { art: 'theodore-nott', tint: 'blue' },
    },
    // Books: the first lessons; the story comes back to it at 14 and at 125. Films: seen in the third, with no naming found.
    {
      id: 'astronomy-tower',
      kind: 'place',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 8,
      untold: NOT_SHOWN.untold,
      name: { en: 'Astronomy Tower', it: 'Torre di Astronomia' },
      summary: {
        en: 'The tallest tower of Hogwarts, where the Astronomy lessons take place.',
        it: 'La torre più alta di Hogwarts, dove si tengono le lezioni di Astronomia.',
      },
      visual: { art: 'astronomy-tower', tint: 'violet' },
    },
    // Books: Hagrid meets him in the forest in the first story, and he scolds Firenze for carrying Harry. Films: left out of the first; in the cast of the fifth, where nobody says his name. Show: not in episodes 1 and 2.
    {
      id: 'bane',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 15,
      revealedAtFilm: 5,
      untold: NOT_SHOWN.untold,
      name: { en: 'Bane', it: 'Cassandro' },
      summary: {
        en: 'A centaur of the Forbidden Forest, with black hair and a black coat.',
        it: 'Un centauro della Foresta Proibita, con i capelli e il manto neri.',
      },
      visual: { art: 'bane', tint: 'wine' },
    },
    // Books: Hagrid meets him in the forest in the first story, just before Bane. Films: neither named nor in the cast. Show: not in episodes 1 and 2.
    {
      id: 'ronan',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 15,
      untold: NOT_SHOWN.untold,
      name: { en: 'Ronan', it: 'Conan' },
      summary: {
        en: 'A centaur of the Forbidden Forest, with red hair and a red beard.',
        it: 'Un centauro della Foresta Proibita, con i capelli e la barba rossi.',
      },
      visual: { art: 'ronan', tint: 'orange' },
    },
  ],
  dossiers: {
    'blaise-zabini': {
      relationships: princeHogwartsRelationships['blaise-zabini'],
      role: { en: 'Hogwarts student', it: 'Studente di Hogwarts' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 7,
          film: 6,
          value: { en: 'Slytherin', it: 'Serpeverde' },
        },
        {
          ...NOT_SHOWN,
          chapter: 139,
          film: 6,
          value: {
            en: 'Slytherin, and the Slug Club',
            it: 'Serpeverde e Lumaclub',
          },
        },
      ],
      log: {
        en: 'He is in the same house as Draco Malfoy.',
        it: 'È nella stessa casa di Draco Malfoy.',
      },
      status: [{ ...NOT_SHOWN, chapter: 7, film: 6, value: 'alive' }],
    },
    'piers-polkiss': {
      chronicle: orderOfThePhoenixChronicles['piers-polkiss'],
      relationships: phoenixOrderRelationships['piers-polkiss'],
      role: { en: 'Dudley’s best friend', it: 'Migliore amico di Dudley' },
      affiliation: [
        {
          episode: 1,
          chapter: 2,
          film: 5,
          value: { en: 'None known', it: 'Nessuna nota' },
        },
        {
          ...NOT_SHOWN,
          chapter: 3,
          film: 5,
          value: { en: 'Dudley’s gang', it: 'Banda di Dudley' },
        },
      ],
      log: {
        en: 'He goes to the zoo for Dudley’s birthday, and tells the Dursleys that Harry was talking to a snake.',
        it: 'Va allo zoo per il compleanno di Dudley, e racconta ai Dursley che Harry parlava con un serpente.',
      },
      status: [{ episode: 1, chapter: 2, film: 5, value: 'alive' }],
    },
    'mrs-polkiss': {
      chronicle: orderOfThePhoenixChronicles['mrs-polkiss'],
      relationships: phoenixOrderRelationships['mrs-polkiss'],
      role: { en: 'Piers’s mother', it: 'Madre di Piers' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 2,
          value: { en: 'The Polkiss family', it: 'Famiglia Polkiss' },
        },
      ],
      log: {
        en: 'She brings Piers to the Dursleys’ house on the morning of Dudley’s birthday.',
        it: 'Accompagna Piers a casa dei Dursley la mattina del compleanno di Dudley.',
      },
      status: [{ ...NOT_SHOWN, chapter: 2, value: 'alive' }],
    },
    'mr-tibbles': {
      chronicle: orderOfThePhoenixChronicles['mr-tibbles'],
      relationships: phoenixOrderRelationships['mr-tibbles'],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 2,
          value: { en: 'Mrs Figg’s cat', it: 'Gatto della signora Figg' },
        },
        {
          ...NOT_SHOWN,
          chapter: 96,
          value: {
            en: 'Mrs Figg’s cat, who warned her about the Dementors',
            it: 'Gatto della signora Figg, che l’ha avvertita dei Dissennatori',
          },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 2,
          value: { en: 'Mrs Figg', it: 'Signora Figg' },
        },
      ],
      log: {
        en: 'Mrs Figg shows Harry photographs of her cats, and he is in them.',
        it: 'La signora Figg mostra a Harry le fotografie dei suoi gatti, e c’è anche lui.',
      },
      status: [{ ...NOT_SHOWN, chapter: 2, value: 'alive' }],
    },
    'gordon': {
      chronicle: orderOfThePhoenixChronicles.gordon,
      relationships: phoenixOrderRelationships.gordon,
      role: {
        en: 'Member of Dudley’s gang',
        it: 'Membro della banda di Dudley',
      },
      affiliation: [
        {
          episode: 1,
          chapter: 3,
          value: { en: 'Dudley’s gang', it: 'Banda di Dudley' },
        },
      ],
      log: {
        en: 'In the summer he visits Dudley every day, so Harry stays out of the house as much as he can.',
        it: 'D’estate va da Dudley ogni giorno, e Harry resta fuori casa più che può.',
      },
      status: [{ episode: 1, chapter: 3, value: 'alive' }],
    },
    'malcolm': {
      chronicle: orderOfThePhoenixChronicles.malcolm,
      relationships: phoenixOrderRelationships.malcolm,
      role: {
        en: 'Member of Dudley’s gang',
        it: 'Membro della banda di Dudley',
      },
      affiliation: [
        {
          episode: 1,
          chapter: 3,
          film: 5,
          value: { en: 'Dudley’s gang', it: 'Banda di Dudley' },
        },
      ],
      log: {
        en: 'He spends the summer with Dudley and the gang, who like to bully Harry.',
        it: 'Passa l’estate con Dudley e la banda, che si divertono a tormentare Harry.',
      },
      status: [{ episode: 1, chapter: 3, film: 5, value: 'alive' }],
    },
    'dennis': {
      chronicle: orderOfThePhoenixChronicles.dennis,
      relationships: phoenixOrderRelationships.dennis,
      role: {
        en: 'Member of Dudley’s gang',
        it: 'Membro della banda di Dudley',
      },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 3,
          value: { en: 'Dudley’s gang', it: 'Banda di Dudley' },
        },
      ],
      log: {
        en: 'He comes to the Dursleys’ house every day in the summer, with the rest of the gang.',
        it: 'D’estate viene a casa dei Dursley ogni giorno, con il resto della banda.',
      },
      status: [{ ...NOT_SHOWN, chapter: 3, value: 'alive' }],
    },
    'dedalus-diggle': {
      chronicle: orderOfThePhoenixChronicles['dedalus-diggle'],
      relationships: phoenixOrderRelationships['dedalus-diggle'],
      role: [
        {
          episode: 1,
          chapter: 1,
          film: 1,
          value: {
            en: 'Wizard who loves to celebrate',
            it: 'Mago che ama festeggiare',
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
      affiliation: [
        {
          episode: 1,
          chapter: 1,
          film: 1,
          value: { en: 'None known', it: 'Nessuna nota' },
        },
        {
          ...NOT_SHOWN,
          chapter: 98,
          value: { en: 'The Order of the Phoenix', it: 'Ordine della Fenice' },
        },
      ],
      log: {
        en: 'Shooting stars fall over Kent, and Professor McGonagall is sure that he made them.',
        it: 'Nel Kent cadono stelle cadenti, e la professoressa McGranitt è sicura che sia opera sua.',
      },
      status: [{ episode: 1, chapter: 1, film: 1, value: 'alive' }],
    },
    'paracelsus': {
      chronicle: orderOfThePhoenixChronicles.paracelsus,
      relationships: phoenixMinistryRelationships.paracelsus,
      role: {
        en: 'Wizard on a Chocolate Frog card',
        it: 'Mago su una figurina delle Cioccorane',
      },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 6,
          value: { en: 'None known', it: 'Nessuna nota' },
        },
      ],
      log: {
        en: 'Harry finds his card in a Chocolate Frog on the Hogwarts Express.',
        it: 'Harry trova la sua figurina in una Cioccorana sull’Espresso per Hogwarts.',
      },
      status: [{ ...NOT_SHOWN, chapter: 6, value: 'deceased' }],
    },
    'gregory-the-smarmy': {
      chronicle: orderOfThePhoenixChronicles['gregory-the-smarmy'],
      relationships: phoenixMinistryRelationships['gregory-the-smarmy'],
      role: {
        en: 'Wizard with a statue at Hogwarts',
        it: 'Mago con una statua a Hogwarts',
      },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 9,
          value: { en: 'None known', it: 'Nessuna nota' },
        },
      ],
      log: {
        en: 'Fred and George found a secret passage behind his statue in their first week at school.',
        it: 'Fred e George hanno trovato un passaggio segreto dietro la sua statua nella loro prima settimana di scuola.',
      },
      status: [{ ...NOT_SHOWN, chapter: 9, value: 'unknown' }],
    },
    'baruffio': {
      chronicle: orderOfThePhoenixChronicles.baruffio,
      relationships: phoenixMinistryRelationships.baruffio,
      role: {
        en: 'Wizard who mispronounced a spell',
        it: 'Mago che ha pronunciato male un incantesimo',
      },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 10,
          value: { en: 'None known', it: 'Nessuna nota' },
        },
      ],
      log: {
        en: 'He said “s” instead of “f” and ended up on the floor with a buffalo on his chest.',
        it: 'Disse “s” invece di “f” e si ritrovò a terra con un bufalo sul petto.',
      },
      status: [{ ...NOT_SHOWN, chapter: 10, value: 'unknown' }],
    },
    'great-uncle-algie': {
      chronicle: orderOfThePhoenixChronicles['great-uncle-algie'],
      relationships: phoenixHogwartsRelationships['great-uncle-algie'],
      role: { en: 'Neville’s great-uncle', it: 'Prozio di Neville' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 7,
          value: { en: 'The Longbottom family', it: 'Famiglia Paciock' },
        },
      ],
      log: {
        en: 'He dropped Neville from an upstairs window by accident, and Neville bounced: he was a wizard.',
        it: 'Fece cadere Neville per sbaglio da una finestra, e Neville rimbalzò: era un mago.',
      },
      status: [{ ...NOT_SHOWN, chapter: 7, value: 'alive' }],
    },
    'nevilles-grandmother': {
      chronicle: orderOfThePhoenixChronicles['nevilles-grandmother'],
      relationships: [
        ...phoenixHogwartsRelationships['nevilles-grandmother'],
        ...princeReturningLaterRelationships['nevilles-grandmother'],
      ],
      role: { en: 'Neville’s grandmother', it: 'Nonna di Neville' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 6,
          film: 1,
          value: { en: 'The Longbottom family', it: 'Famiglia Paciock' },
        },
      ],
      log: {
        en: 'Neville tells her on the platform that he has lost his toad again.',
        it: 'Sul binario Neville le dice che ha perso di nuovo il rospo.',
      },
      status: [{ ...NOT_SHOWN, chapter: 6, film: 1, value: 'alive' }],
      epithet: [
        {
          ...NOT_SHOWN,
          chapter: 141,
          value: { en: 'Augusta Longbottom', it: 'Augusta Paciock' },
        },
      ],
    },
    'theodore-nott': {
      chronicle: orderOfThePhoenixChronicles['theodore-nott'],
      relationships: [
        ...phoenixHogwartsRelationships['theodore-nott'],
        ...princeReturningLaterRelationships['theodore-nott'],
      ],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 7,
          value: { en: 'Hogwarts student', it: 'Studente di Hogwarts' },
        },
        {
          ...NOT_SHOWN,
          chapter: 120,
          value: {
            en: 'Hogwarts student, and the son of a Death Eater',
            it: 'Studente di Hogwarts, figlio di un Mangiamorte',
          },
        },
      ],
      affiliation: [
        { ...NOT_SHOWN, chapter: 7, value: { en: 'Hogwarts', it: 'Hogwarts' } },
        {
          ...NOT_SHOWN,
          chapter: 120,
          value: { en: 'Slytherin', it: 'Serpeverde' },
        },
      ],
      log: {
        en: 'Professor McGonagall calls his surname at the Sorting.',
        it: 'La professoressa McGranitt dice il suo cognome allo Smistamento.',
      },
      status: [{ ...NOT_SHOWN, chapter: 7, value: 'alive' }],
      epithet: [
        {
          ...NOT_SHOWN,
          chapter: 120,
          value: { en: 'Theodore Nott', it: 'Theodore Nott' },
        },
      ],
    },
    'bane': {
      chronicle: orderOfThePhoenixChronicles.bane,
      relationships: phoenixLastRelationships.bane,
      role: { en: 'Centaur', it: 'Centauro' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 15,
          film: 5,
          value: {
            en: 'The centaurs of the Forbidden Forest',
            it: 'I centauri della Foresta Proibita',
          },
        },
      ],
      log: {
        en: 'He thinks that centaurs should have nothing to do with humans.',
        it: 'Pensa che i centauri non debbano avere niente a che fare con gli umani.',
      },
      status: [{ ...NOT_SHOWN, chapter: 15, film: 5, value: 'alive' }],
    },
    'ronan': {
      chronicle: orderOfThePhoenixChronicles.ronan,
      relationships: phoenixLastRelationships.ronan,
      role: { en: 'Centaur', it: 'Centauro' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 15,
          value: {
            en: 'The centaurs of the Forbidden Forest',
            it: 'I centauri della Foresta Proibita',
          },
        },
      ],
      log: {
        en: 'Hagrid asks him about the injured unicorn. He only answers that Mars is bright tonight.',
        it: 'Hagrid gli chiede dell’unicorno ferito. Lui risponde solo che Marte è molto luminoso stasera.',
      },
      status: [{ ...NOT_SHOWN, chapter: 15, value: 'alive' }],
    },
  },
}

export const PHILOSOPHERS_STONE_OMITTED_PLACES: Record<
  string,
  PlaceDossier<PotterVocabulary>
> = {
  'little-whinging': {
    form: 'village',
    region: 'surrey',
    landmark: { en: 'The quiet streets', it: 'Le strade tranquille' },
    log: {
      en: 'Harry grows up here with his aunt, his uncle and his cousin Dudley.',
      it: 'Harry cresce qui con la zia, lo zio e il cugino Dudley.',
    },
    filedHere: [
      'mr-tibbles',
      'piers-polkiss',
      'mrs-polkiss',
      'gordon',
      'malcolm',
      'dennis',
      'mark-evans',
      'mr-prentice',
    ],
  },
  'hogwarts-express': {
    form: 'train',
    region: 'elsewhere',
    landmark: {
      en: 'The compartments along the corridor',
      it: 'Gli scompartimenti lungo il corridoio',
    },
    log: {
      en: 'Harry and Ron share a compartment on their first journey to Hogwarts.',
      it: 'Harry e Ron stanno nello stesso scompartimento nel loro primo viaggio verso Hogwarts.',
    },
    filedHere: [],
  },
  'hogs-head': {
    form: 'pub',
    region: 'elsewhere',
    landmark: { en: 'The strange guests', it: 'I clienti strani' },
    log: {
      en: 'Hagrid won a dragon’s egg there from a stranger.',
      it: 'Lì Hagrid ha vinto un uovo di drago da uno sconosciuto.',
    },
    filedHere: ['michael-corner', 'zacharias-smith'],
  },
  'astronomy-tower': {
    form: 'tower',
    region: 'school-grounds',
    landmark: { en: 'The telescopes', it: 'I telescopi' },
    log: {
      en: 'The students go up at midnight to look at the stars and the planets.',
      it: 'Gli studenti ci salgono a mezzanotte per osservare le stelle e i pianeti.',
    },
    filedHere: [],
  },
}
