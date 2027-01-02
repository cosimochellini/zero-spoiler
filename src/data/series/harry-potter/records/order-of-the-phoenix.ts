import type { LocalizedText, Timeline } from '~/data/types'

import { princeReturningLaterRelationships } from './half-blood-prince-returning-later.relationships'
import { orderOfThePhoenixHogwarts } from './order-of-the-phoenix-hogwarts'
import { orderOfThePhoenixLast } from './order-of-the-phoenix-last'
import { orderOfThePhoenixMinistry } from './order-of-the-phoenix-ministry'
import { orderOfThePhoenixOmitted } from './order-of-the-phoenix-omitted'
import { orderOfThePhoenixOrder } from './order-of-the-phoenix-order'
import { orderOfThePhoenixPortraits } from './order-of-the-phoenix-portraits'
import { orderOfThePhoenixChronicles } from './order-of-the-phoenix.chronicle'
import { phoenixLeadRelationships } from './order-of-the-phoenix.relationships'
import { NOT_SHOWN, type PotterSaga } from './saga'

/** Shared by nymphadora-tonks, kingsley-shacklebolt. */
const AUROR_ROLE: Timeline<LocalizedText> = [
  { ...NOT_SHOWN, chapter: 97, film: 5, value: { en: 'Auror', it: 'Auror' } },
  {
    ...NOT_SHOWN,
    chapter: 98,
    film: 5,
    value: {
      en: 'Auror, and member of the Order of the Phoenix',
      it: 'Auror e membro dell’Ordine della Fenice',
    },
  },
]

/** Shared by nymphadora-tonks, kingsley-shacklebolt. */
const AUROR_AFFILIATION: Timeline<LocalizedText> = [
  {
    ...NOT_SHOWN,
    chapter: 97,
    film: 5,
    value: { en: 'Ministry of Magic', it: 'Ministero della Magia' },
  },
  {
    ...NOT_SHOWN,
    chapter: 98,
    film: 5,
    value: {
      en: 'Ministry of Magic, and the Order of the Phoenix',
      it: 'Ministero della Magia e Ordine della Fenice',
    },
  },
]

/**
 * The fifth story: book 5 (chapters 95 to 132) and film 5. The show has not
 * told it, so each record is `NOT_SHOWN`, unless one of the show's episodes
 * already names it. A record an earlier story names is filed with that story,
 * in its `-omitted.ts` module: here it would open this story's
 * heading there. The points are the Harry Potter Wiki's, listed with what is
 * still open in `docs/content-provenance/harry-potter-fifth-story.md`.
 */
export const orderOfThePhoenix: PotterSaga = {
  name: { en: 'The Order of the Phoenix', it: 'L’Ordine della Fenice' },
  heading: {
    id: 'the-order-of-the-phoenix',
    summary: {
      en: 'The fifth story: the fifth book and the fifth film.',
      it: 'La quinta storia: il quinto libro e il quinto film.',
    },
    visual: { art: 'the-order-of-the-phoenix', tint: 'violet' },
  },
  entries: [
    // Books: Lupin presents her at Privet Drive (quoted). Films: Moody uses her first name in the fifth (quoted).
    {
      id: 'nymphadora-tonks',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 97,
      revealedAtFilm: 5,
      untold: NOT_SHOWN.untold,
      name: { en: 'Nymphadora Tonks', it: 'Ninfadora Tonks' },
      summary: {
        en: 'A young Auror who can change her looks at will. She wants everyone to call her Tonks.',
        it: 'Una giovane Auror che cambia aspetto quando vuole. Vuole che tutti la chiamino Tonks.',
      },
      visual: { art: 'nymphadora-tonks', tint: 'violet' },
    },
    // Books: Lupin presents him at Privet Drive (quoted). Films: Moody says his first name in the fifth (quoted).
    {
      id: 'kingsley-shacklebolt',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 97,
      revealedAtFilm: 5,
      untold: NOT_SHOWN.untold,
      name: { en: 'Kingsley Shacklebolt', it: 'Kingsley Shacklebolt' },
      summary: {
        en: 'A tall, bald Auror with a slow, deep voice and a gold earring.',
        it: 'Un Auror alto e calvo, con la voce lenta e profonda e un orecchino d’oro.',
      },
      visual: { art: 'kingsley-shacklebolt', tint: 'blue' },
    },
    // Books: Ron and Hermione tell Harry about him; Harry meets him later. Films: the fifth shows him at Grimmauld Place.
    {
      id: 'kreacher',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 98,
      revealedAtFilm: 5,
      untold: NOT_SHOWN.untold,
      name: { en: 'Kreacher', it: 'Kreacher' },
      summary: {
        en: 'An old, bad-tempered house-elf.',
        it: 'Un vecchio elfo domestico dal brutto carattere.',
      },
      visual: { art: 'kreacher', tint: 'ocher' },
    },
    // Books: Fudge names her at Harry’s hearing. Films: she is at the same hearing in the fifth, and says her full name later in it.
    {
      id: 'dolores-umbridge',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 102,
      revealedAtFilm: 5,
      untold: NOT_SHOWN.untold,
      name: { en: 'Dolores Umbridge', it: 'Dolores Umbridge' },
      summary: {
        en: 'A Ministry witch with a sweet, girlish voice.',
        it: 'Una strega del Ministero con una voce dolce, da bambina.',
      },
      visual: { art: 'dolores-umbridge', tint: 'pink' },
    },
    // Books: Ginny introduces her on the train, where she reads a magazine upside down. Films: Hermione introduces her on the carriage to the castle.
    {
      id: 'luna-lovegood',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 104,
      revealedAtFilm: 5,
      untold: NOT_SHOWN.untold,
      name: { en: 'Luna Lovegood', it: 'Luna Lovegood' },
      summary: {
        en: 'A Ravenclaw student, one year below Harry, whom other students call Loony.',
        it: 'Una studentessa di Corvonero, un anno più indietro di Harry, che gli altri studenti chiamano Lunatica.',
      },
      visual: { art: 'luna-lovegood', tint: 'azure' },
    },
    ...orderOfThePhoenixOrder.entries,
    ...orderOfThePhoenixPortraits.entries,
    ...orderOfThePhoenixMinistry.entries,
    ...orderOfThePhoenixHogwarts.entries,
    ...orderOfThePhoenixLast.entries,
    ...orderOfThePhoenixOmitted.entries,
  ],
  dossiers: {
    'nymphadora-tonks': {
      chronicle: orderOfThePhoenixChronicles['nymphadora-tonks'],
      relationships: [
        ...phoenixLeadRelationships['nymphadora-tonks'],
        ...princeReturningLaterRelationships['nymphadora-tonks'],
      ],
      role: [
        ...AUROR_ROLE,
        {
          ...NOT_SHOWN,
          chapter: 140,
          value: {
            en: 'Auror on guard at Hogsmeade, and member of the Order of the Phoenix',
            it: 'Auror di guardia a Hogsmeade e membro dell’Ordine della Fenice',
          },
        },
      ],
      affiliation: AUROR_AFFILIATION,
      log: {
        en: 'She comes to Privet Drive with the guard that takes Harry away, and hates being called by her first name.',
        it: 'Arriva a Privet Drive con la scorta che porta via Harry, e non sopporta che la si chiami per nome.',
      },
      status: [{ ...NOT_SHOWN, chapter: 97, film: 5, value: 'alive' }],
    },
    'kingsley-shacklebolt': {
      chronicle: orderOfThePhoenixChronicles['kingsley-shacklebolt'],
      relationships: [
        ...phoenixLeadRelationships['kingsley-shacklebolt'],
        ...princeReturningLaterRelationships['kingsley-shacklebolt'],
      ],
      role: [
        ...AUROR_ROLE,
        {
          ...NOT_SHOWN,
          chapter: 133,
          value: {
            en: 'Auror who guards the Muggle Prime Minister',
            it: 'Auror che protegge il Primo Ministro dei babbani',
          },
        },
      ],
      affiliation: AUROR_AFFILIATION,
      log: {
        en: 'He is in the guard that comes to take Harry away from Privet Drive.',
        it: 'Fa parte della scorta che viene a portare via Harry da Privet Drive.',
      },
      status: [{ ...NOT_SHOWN, chapter: 97, film: 5, value: 'alive' }],
    },
    'kreacher': {
      chronicle: orderOfThePhoenixChronicles.kreacher,
      relationships: [
        ...phoenixLeadRelationships.kreacher,
        ...princeReturningLaterRelationships.kreacher,
      ],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 98,
          film: 5,
          value: {
            en: 'House-elf at number twelve, Grimmauld Place',
            it: 'Elfo domestico al numero dodici di Grimmauld Place',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 100,
          film: 5,
          value: {
            en: 'House-elf of the Black family',
            it: 'Elfo domestico della famiglia Black',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 131,
          value: {
            en: 'House-elf who lied to Harry about Sirius',
            it: 'Elfo domestico che ha mentito a Harry su Sirius',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 135,
          value: {
            en: 'House-elf who belongs to Harry, and works at Hogwarts',
            it: 'Elfo domestico di Harry, lavora a Hogwarts',
          },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 98,
          film: 5,
          value: { en: 'None known', it: 'Nessuna nota' },
        },
        {
          ...NOT_SHOWN,
          chapter: 100,
          film: 5,
          value: { en: 'The Black family', it: 'Famiglia Black' },
        },
        {
          ...NOT_SHOWN,
          chapter: 135,
          value: { en: 'Harry Potter', it: 'Harry Potter' },
        },
      ],
      log: {
        en: 'Ron calls him a nutter, and Hermione does not agree.',
        it: 'Ron dice che è matto, e Hermione non è d’accordo.',
      },
      status: [{ ...NOT_SHOWN, chapter: 98, film: 5, value: 'alive' }],
    },
    'dolores-umbridge': {
      chronicle: orderOfThePhoenixChronicles['dolores-umbridge'],
      relationships: [
        ...phoenixLeadRelationships['dolores-umbridge'],
        ...princeReturningLaterRelationships['dolores-umbridge'],
      ],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 102,
          film: 5,
          value: {
            en: 'Senior Undersecretary to the Minister for Magic',
            it: 'Sottosegretario Anziano del Ministro della Magia',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 105,
          film: 5,
          value: {
            en: 'Defence Against the Dark Arts teacher, sent by the Ministry',
            it: 'Insegnante di Difesa contro le Arti Oscure, mandata dal Ministero',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 109,
          film: 5,
          value: {
            en: 'Defence Against the Dark Arts teacher and High Inquisitor of Hogwarts',
            it: 'Insegnante di Difesa contro le Arti Oscure e Inquisitore Supremo di Hogwarts',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 122,
          film: 5,
          value: {
            en: 'Headmistress and High Inquisitor of Hogwarts',
            it: 'Preside e Inquisitore Supremo di Hogwarts',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 126,
          value: {
            en: 'Headmistress of Hogwarts, who sent the Dementors after Harry',
            it: 'Preside di Hogwarts, che ha mandato i Dissennatori contro Harry',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 132,
          film: 5,
          value: {
            en: 'Former Headmistress and High Inquisitor of Hogwarts',
            it: 'Ex preside ed ex Inquisitore Supremo di Hogwarts',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 148,
          value: {
            en: 'Ministry of Magic official, once High Inquisitor of Hogwarts',
            it: 'Funzionaria del Ministero della Magia, un tempo Inquisitore Supremo di Hogwarts',
          },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 102,
          film: 5,
          value: { en: 'The Ministry of Magic', it: 'Ministero della Magia' },
        },
        {
          ...NOT_SHOWN,
          chapter: 105,
          film: 5,
          value: {
            en: 'Hogwarts and the Ministry of Magic',
            it: 'Hogwarts e Ministero della Magia',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 132,
          film: 5,
          value: { en: 'None known', it: 'Nessuna nota' },
        },
        {
          ...NOT_SHOWN,
          chapter: 148,
          value: { en: 'Ministry of Magic', it: 'Ministero della Magia' },
        },
      ],
      log: {
        en: 'Cornelius Fudge names her among the people who question Harry at his hearing.',
        it: 'Cornelius Caramell la nomina tra le persone che interrogano Harry all’udienza.',
      },
      status: [{ ...NOT_SHOWN, chapter: 102, film: 5, value: 'alive' }],
    },
    'luna-lovegood': {
      chronicle: orderOfThePhoenixChronicles['luna-lovegood'],
      relationships: [
        ...phoenixLeadRelationships['luna-lovegood'],
        ...princeReturningLaterRelationships['luna-lovegood'],
      ],
      role: { en: 'Hogwarts student', it: 'Studentessa di Hogwarts' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 104,
          film: 5,
          value: { en: 'Ravenclaw', it: 'Corvonero' },
        },
        {
          ...NOT_SHOWN,
          chapter: 112,
          film: 5,
          value: {
            en: 'Ravenclaw, and Dumbledore’s Army',
            it: 'Corvonero ed Esercito di Silente',
          },
        },
      ],
      log: {
        en: 'She tells Harry that he is not going mad: she too can see the winged horses that pull the carriages.',
        it: 'Dice a Harry che non sta impazzendo: anche lei vede i cavalli alati che tirano le carrozze.',
      },
      status: [{ ...NOT_SHOWN, chapter: 104, film: 5, value: 'alive' }],
    },
    ...orderOfThePhoenixOrder.dossiers,
    ...orderOfThePhoenixPortraits.dossiers,
    ...orderOfThePhoenixMinistry.dossiers,
    ...orderOfThePhoenixHogwarts.dossiers,
    ...orderOfThePhoenixLast.dossiers,
    ...orderOfThePhoenixOmitted.dossiers,
  },
}
