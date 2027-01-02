import { princeReturningLaterRelationships } from './half-blood-prince-returning-later.relationships'
import { phoenixPortraitsRelationships } from './order-of-the-phoenix-portraits.relationships'
import { orderOfThePhoenixChronicles } from './order-of-the-phoenix.chronicle'
import { NOT_SHOWN, type PotterSaga } from './saga'

/**
 * A family and the named portraits of the fifth story (#2815):
 * book 5 is chapters 95 to 132, and the show has not told it. Gates and what is
 * still open: docs/content-provenance/harry-potter-fifth-story.md.
 */
export const orderOfThePhoenixPortraits: Pick<
  PotterSaga,
  'dossiers' | 'entries'
> = {
  entries: [
    // Books: Sirius tells Harry that she is his mother; her first name is not given. Films: a voice behind a curtain in the fifth, with no naming found.
    {
      id: 'mrs-black',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 98,
      untold: NOT_SHOWN.untold,
      name: { en: 'Mrs Black', it: 'Signora Black' },
      summary: {
        en: 'Sirius Black’s mother, an old woman in a portrait.',
        it: 'La madre di Sirius Black, una vecchia in un ritratto.',
      },
      visual: { art: 'mrs-black', tint: 'wine' },
    },
    // Books: Sirius tells Harry about her; Tonks speaks of her mother earlier, without a name. Films: no naming found in the fifth.
    {
      id: 'andromeda-tonks',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 100,
      untold: NOT_SHOWN.untold,
      name: { en: 'Andromeda Tonks', it: 'Andromeda Tonks' },
      summary: {
        en: 'Sirius’s favourite cousin and Tonks’s mother.',
        it: 'La cugina preferita di Sirius e madre di Tonks.',
      },
      visual: { art: 'andromeda-tonks', tint: 'azure' },
    },
    // Books: Sirius names him as he talks about Andromeda. Films: not in the fifth.
    {
      id: 'ted-tonks',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 100,
      untold: NOT_SHOWN.untold,
      name: { en: 'Ted Tonks', it: 'Ted Tonks' },
      summary: {
        en: 'A Muggle-born wizard, Tonks’s father.',
        it: 'Un mago nato babbano, padre di Tonks.',
      },
      visual: { art: 'ted-tonks', tint: 'orange' },
    },
    // Books: Sirius shows Harry his name on the family tapestry. Films: a portrait in Dumbledore’s office in the fifth, called only Phineas; the cast gives the full name.
    {
      id: 'phineas-nigellus',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 100,
      revealedAtFilm: 5,
      untold: NOT_SHOWN.untold,
      name: { en: 'Phineas Nigellus', it: 'Phineas Nigellus' },
      summary: {
        en: 'Sirius’s great-great-grandfather, once headmaster of Hogwarts.',
        it: 'Il trisavolo di Sirius, un tempo preside di Hogwarts.',
      },
      visual: { art: 'phineas-nigellus', tint: 'green' },
    },
    // Books: Sirius shows Harry his name on the family tapestry. Films: no naming found in the fifth.
    {
      id: 'regulus-black',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 100,
      untold: NOT_SHOWN.untold,
      name: { en: 'Regulus Black', it: 'Regulus Black' },
      summary: {
        en: 'Sirius’s younger brother.',
        it: 'Il fratello minore di Sirius.',
      },
      visual: { art: 'regulus-black', tint: 'ice' },
    },
    // Books: Sirius calls him Uncle Alphard. Films: no naming found in the fifth.
    {
      id: 'alphard-black',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 100,
      untold: NOT_SHOWN.untold,
      name: { en: 'Alphard Black', it: 'Alphard Black' },
      summary: { en: 'Sirius’s uncle.', it: 'Lo zio di Sirius.' },
      visual: { art: 'alphard-black', tint: 'yellow' },
    },
    // Books: Sirius tells Harry about her in front of the family tapestry. Films: no naming found in the fifth.
    {
      id: 'araminta-meliflua',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 100,
      untold: NOT_SHOWN.untold,
      name: { en: 'Araminta Meliflua', it: 'Araminta Meliflua' },
      summary: {
        en: 'A cousin of Sirius’s mother.',
        it: 'Una cugina della madre di Sirius.',
      },
      visual: { art: 'araminta-meliflua', tint: 'magenta' },
    },
    // Books: Sirius calls her Aunt Elladora. Films: no naming found in the fifth.
    {
      id: 'elladora-black',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 100,
      untold: NOT_SHOWN.untold,
      name: { en: 'Elladora Black', it: 'Elladora Black' },
      summary: {
        en: 'A witch of the Black family. Sirius calls her his aunt.',
        it: 'Una strega della famiglia Black. Sirius la chiama zia.',
      },
      visual: { art: 'elladora-black', tint: 'violet' },
    },
    // Books: Dumbledore calls him by name in his office. Films: the same errand in the fifth.
    {
      id: 'everard',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 116,
      revealedAtFilm: 5,
      untold: NOT_SHOWN.untold,
      name: { en: 'Everard', it: 'Everard' },
      summary: {
        en: 'A former headmaster of Hogwarts, now in a portrait.',
        it: 'Un ex preside di Hogwarts, ora in un ritratto.',
      },
      visual: { art: 'everard', tint: 'teal' },
    },
    // Books: Dumbledore calls her Dilys; Harry reads her full name at the hospital. Films: not in the fifth.
    {
      id: 'dilys-derwent',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 116,
      untold: NOT_SHOWN.untold,
      name: { en: 'Dilys Derwent', it: 'Dilys Derwent' },
      summary: {
        en: 'A former headmistress of Hogwarts, now in a portrait. She was a Healer before that.',
        it: 'Una ex preside di Hogwarts, ora in un ritratto. Prima era una Guaritrice.',
      },
      visual: { art: 'dilys-derwent', tint: 'lavender' },
    },
    // Books: Everard names her to Dumbledore. Films: not in the fifth.
    {
      id: 'elfrida-cragg',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 116,
      untold: NOT_SHOWN.untold,
      name: { en: 'Elfrida Cragg', it: 'Elfrida Cragg' },
      summary: {
        en: 'A witch with a portrait at the Ministry of Magic.',
        it: 'Una strega che ha un ritratto al Ministero della Magia.',
      },
      visual: { art: 'elfrida-cragg', tint: 'pink' },
    },
    // Books: Harry sees his portrait at St Mungo’s, with the name on a label. Films: not in the fifth.
    {
      id: 'urquhart-rackharrow',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 116,
      untold: NOT_SHOWN.untold,
      name: { en: 'Urquhart Rackharrow', it: 'Urquhart Rackharrow' },
      summary: {
        en: 'A wizard of the seventeenth century, now in a portrait.',
        it: 'Un mago del Seicento, ora in un ritratto.',
      },
      visual: { art: 'urquhart-rackharrow', tint: 'acid' },
    },
    // Books: seen in Dumbledore’s office at 116 without a name; Dumbledore says it at 121. Films: no naming found in the fifth.
    {
      id: 'fortescue-headmaster',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 121,
      untold: NOT_SHOWN.untold,
      name: { en: 'Fortescue', it: 'Fortebraccio' },
      summary: {
        en: 'A former headmaster of Hogwarts, now in a portrait. He has a red nose.',
        it: 'Un ex preside di Hogwarts, ora in un ritratto. Ha il naso rosso.',
      },
      visual: { art: 'fortescue-headmaster', tint: 'blue' },
      // The ice cream seller of the third story has the same surname.
      commonWord: true,
    },
  ],
  dossiers: {
    'mrs-black': {
      chronicle: orderOfThePhoenixChronicles['mrs-black'],
      relationships: [
        ...phoenixPortraitsRelationships['mrs-black'],
        ...princeReturningLaterRelationships['mrs-black'],
      ],
      role: {
        en: 'Sirius’s mother, in a portrait',
        it: 'Madre di Sirius, in un ritratto',
      },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 98,
          value: { en: 'The Black family', it: 'Famiglia Black' },
        },
      ],
      log: {
        en: 'A loud noise wakes her, and she screams insults until the curtains are closed.',
        it: 'Un forte rumore la sveglia, e lei urla insulti finché le tende non vengono chiuse.',
      },
      status: [
        { ...NOT_SHOWN, chapter: 98, value: 'unknown' },
        { ...NOT_SHOWN, chapter: 99, value: 'deceased' },
      ],
    },
    'andromeda-tonks': {
      chronicle: orderOfThePhoenixChronicles['andromeda-tonks'],
      relationships: phoenixPortraitsRelationships['andromeda-tonks'],
      role: { en: 'Tonks’s mother', it: 'Madre di Tonks' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 100,
          value: { en: 'The Tonks family', it: 'Famiglia Tonks' },
        },
      ],
      log: {
        en: 'She is not on the Black family tapestry, because she married a Muggle-born wizard.',
        it: 'Non è sull’arazzo della famiglia Black, perché ha sposato un mago nato babbano.',
      },
      status: [{ ...NOT_SHOWN, chapter: 100, value: 'alive' }],
    },
    'ted-tonks': {
      chronicle: orderOfThePhoenixChronicles['ted-tonks'],
      relationships: phoenixPortraitsRelationships['ted-tonks'],
      role: { en: 'Tonks’s father', it: 'Padre di Tonks' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 100,
          value: { en: 'The Tonks family', it: 'Famiglia Tonks' },
        },
      ],
      log: {
        en: 'Sirius says that Andromeda married him, against the ideas of the Black family.',
        it: 'Sirius racconta che Andromeda lo ha sposato, contro le idee della famiglia Black.',
      },
      status: [{ ...NOT_SHOWN, chapter: 100, value: 'unknown' }],
    },
    'phineas-nigellus': {
      chronicle: orderOfThePhoenixChronicles['phineas-nigellus'],
      relationships: [
        ...phoenixPortraitsRelationships['phineas-nigellus'],
        ...princeReturningLaterRelationships['phineas-nigellus'],
      ],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 100,
          film: 5,
          value: {
            en: 'Former headmaster of Hogwarts',
            it: 'Ex preside di Hogwarts',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 116,
          film: 5,
          value: {
            en: 'Former headmaster who carries messages between his portraits',
            it: 'Ex preside che porta messaggi da un suo ritratto all’altro',
          },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 100,
          film: 5,
          value: {
            en: 'The Black family, and Hogwarts',
            it: 'Famiglia Black e Hogwarts',
          },
        },
      ],
      log: {
        en: 'Sirius says that Hogwarts never had a less popular headmaster.',
        it: 'Sirius dice che Hogwarts non ha mai avuto un preside meno amato.',
      },
      status: [{ ...NOT_SHOWN, chapter: 100, film: 5, value: 'deceased' }],
    },
    'regulus-black': {
      chronicle: orderOfThePhoenixChronicles['regulus-black'],
      relationships: phoenixPortraitsRelationships['regulus-black'],
      role: { en: 'Sirius’s brother', it: 'Fratello di Sirius' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 100,
          value: { en: 'The Black family', it: 'Famiglia Black' },
        },
      ],
      log: {
        en: 'Sirius says that he joined the Death Eaters, tried to back out and was killed.',
        it: 'Sirius racconta che si unì ai Mangiamorte, cercò di tirarsi indietro e fu ucciso.',
      },
      status: [{ ...NOT_SHOWN, chapter: 100, value: 'deceased' }],
    },
    'alphard-black': {
      chronicle: orderOfThePhoenixChronicles['alphard-black'],
      relationships: phoenixPortraitsRelationships['alphard-black'],
      role: { en: 'Sirius’s uncle', it: 'Zio di Sirius' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 100,
          value: { en: 'The Black family', it: 'Famiglia Black' },
        },
      ],
      log: {
        en: 'He left Sirius some gold. Sirius thinks that this is why his name is no longer on the family tapestry.',
        it: 'Ha lasciato dell’oro a Sirius. Secondo Sirius è per questo che il suo nome non è più sull’arazzo di famiglia.',
      },
      status: [{ ...NOT_SHOWN, chapter: 100, value: 'deceased' }],
    },
    'araminta-meliflua': {
      chronicle: orderOfThePhoenixChronicles['araminta-meliflua'],
      relationships: phoenixPortraitsRelationships['araminta-meliflua'],
      role: {
        en: 'Cousin of Sirius’s mother',
        it: 'Cugina della madre di Sirius',
      },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 100,
          value: { en: 'The Black family', it: 'Famiglia Black' },
        },
      ],
      log: {
        en: 'She tried to force through a law that would make it legal to hunt Muggles.',
        it: 'Cercò di far approvare a tutti i costi una legge che rendesse legale la caccia ai Babbani.',
      },
      status: [{ ...NOT_SHOWN, chapter: 100, value: 'unknown' }],
    },
    'elladora-black': {
      chronicle: orderOfThePhoenixChronicles['elladora-black'],
      relationships: phoenixPortraitsRelationships['elladora-black'],
      role: {
        en: 'Member of the Black family',
        it: 'Membro della famiglia Black',
      },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 100,
          value: { en: 'The Black family', it: 'Famiglia Black' },
        },
      ],
      log: {
        en: 'She began the custom of beheading the house-elves who were too old to carry a tea tray.',
        it: 'Fu lei a introdurre l’usanza di decapitare gli elfi domestici troppo vecchi per portare il vassoio del tè.',
      },
      status: [{ ...NOT_SHOWN, chapter: 100, value: 'unknown' }],
    },
    'everard': {
      chronicle: orderOfThePhoenixChronicles.everard,
      relationships: phoenixPortraitsRelationships.everard,
      role: {
        en: 'Former headmaster of Hogwarts',
        it: 'Ex preside di Hogwarts',
      },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 116,
          film: 5,
          value: { en: 'Hogwarts', it: 'Hogwarts' },
        },
      ],
      log: {
        en: 'Dumbledore sends him to his other portrait, at the Ministry, to get help for Mr Weasley.',
        it: 'Silente lo manda nell’altro suo ritratto, al Ministero, a cercare aiuto per il signor Weasley.',
      },
      status: [{ ...NOT_SHOWN, chapter: 116, film: 5, value: 'deceased' }],
    },
    'dilys-derwent': {
      chronicle: orderOfThePhoenixChronicles['dilys-derwent'],
      relationships: phoenixPortraitsRelationships['dilys-derwent'],
      role: {
        en: 'Former headmistress of Hogwarts',
        it: 'Ex preside di Hogwarts',
      },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 116,
          value: {
            en: 'Hogwarts, and St Mungo’s Hospital',
            it: 'Hogwarts e Ospedale San Mungo',
          },
        },
      ],
      log: {
        en: 'From her other portrait, at St Mungo’s, she sees Mr Weasley arrive.',
        it: 'Dall’altro suo ritratto, al San Mungo, vede arrivare il signor Weasley.',
      },
      status: [{ ...NOT_SHOWN, chapter: 116, value: 'deceased' }],
    },
    'elfrida-cragg': {
      chronicle: orderOfThePhoenixChronicles['elfrida-cragg'],
      relationships: phoenixPortraitsRelationships['elfrida-cragg'],
      role: { en: 'Witch in a portrait', it: 'Strega in un ritratto' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 116,
          value: { en: 'None known', it: 'Nessuna nota' },
        },
      ],
      log: {
        en: 'Everard runs to her portrait to see Mr Weasley carried away.',
        it: 'Everard corre fino al suo ritratto per vedere il signor Weasley che viene portato via.',
      },
      status: [{ ...NOT_SHOWN, chapter: 116, value: 'unknown' }],
    },
    'urquhart-rackharrow': {
      chronicle: orderOfThePhoenixChronicles['urquhart-rackharrow'],
      relationships: phoenixPortraitsRelationships['urquhart-rackharrow'],
      role: {
        en: 'Inventor of the Entrail-Expelling Curse',
        it: 'Inventore di una maledizione che espelle le viscere',
      },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 116,
          value: { en: 'None known', it: 'Nessuna nota' },
        },
      ],
      log: {
        en: 'His portrait hangs in the hospital ward where Mr Weasley is.',
        it: 'Il suo ritratto è appeso nel reparto d’ospedale dove si trova il signor Weasley.',
      },
      status: [{ ...NOT_SHOWN, chapter: 116, value: 'deceased' }],
    },
    'fortescue-headmaster': {
      chronicle: orderOfThePhoenixChronicles['fortescue-headmaster'],
      relationships: phoenixPortraitsRelationships['fortescue-headmaster'],
      role: {
        en: 'Former headmaster of Hogwarts',
        it: 'Ex preside di Hogwarts',
      },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 121,
          value: { en: 'Hogwarts', it: 'Hogwarts' },
        },
      ],
      log: {
        en: 'From the wall he shouts that the Ministry made no deals with petty criminals in his day.',
        it: 'Dalla parete urla che ai suoi tempi il Ministero non scendeva a patti con i delinquenti da quattro soldi.',
      },
      status: [{ ...NOT_SHOWN, chapter: 121, value: 'deceased' }],
    },
  },
}
