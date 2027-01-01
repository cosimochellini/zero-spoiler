import type { PlaceDossier } from '~/data/types'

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
  ],
  dossiers: {
    'piers-polkiss': {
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
}
