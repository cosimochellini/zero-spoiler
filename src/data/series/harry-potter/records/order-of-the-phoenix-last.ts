import type { PlaceDossier } from '~/data/types'

import { princeReturningLaterRelationships } from './half-blood-prince-returning-later.relationships'
import { phoenixLastRelationships } from './order-of-the-phoenix-last.relationships'
import { orderOfThePhoenixChronicles } from './order-of-the-phoenix.chronicle'
import { NOT_SHOWN, type PotterSaga, type PotterVocabulary } from './saga'

/**
 * The last characters of the fifth story (#2818):
 * book 5 is chapters 95 to 132, and the show has not told it. Gates and what is
 * still open: docs/content-provenance/harry-potter-fifth-story.md.
 */
export const orderOfThePhoenixLast: Pick<PotterSaga, 'dossiers' | 'entries'> = {
  entries: [
    // Books: Lupin asks Bill about him at Grimmauld Place (quoted). Films: not in the fifth.
    {
      id: 'ragnok',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 99,
      untold: NOT_SHOWN.untold,
      name: { en: 'Ragnok', it: 'Ragnok' },
      summary: {
        en: 'A goblin whom Bill Weasley is trying to win over to the Order of the Phoenix.',
        it: 'Un folletto che Bill Weasley cerca di portare dalla parte dell’Ordine della Fenice.',
      },
      visual: { art: 'ragnok', tint: 'ocher' },
    },
    // Books: Sirius names him beside the family tapestry, with Bellatrix and Rodolphus. Films: no naming found in the fifth.
    {
      id: 'rabastan-lestrange',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 100,
      untold: NOT_SHOWN.untold,
      name: { en: 'Rabastan Lestrange', it: 'Rabastan Lestrange' },
      summary: {
        en: 'A Death Eater, and the brother of Rodolphus Lestrange.',
        it: 'Un Mangiamorte, fratello di Rodolphus Lestrange.',
      },
      visual: { art: 'rabastan-lestrange', tint: 'blue' },
    },
    // Books: Hagrid tells of him when he comes back to Hogwarts. Films: Hagrid speaks of the giants in the fifth, with no naming found.
    {
      id: 'karkus',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 114,
      untold: NOT_SHOWN.untold,
      name: { en: 'Karkus', it: 'Karkus' },
      summary: {
        en: 'The chief of the giants when Hagrid and Madame Maxime reach them.',
        it: 'Il capo dei giganti quando Hagrid e Madame Maxime arrivano da loro.',
      },
      visual: { art: 'karkus', tint: 'sand' },
    },
    // Books: Hagrid tells of him when he comes back to Hogwarts (quoted). Films: Hagrid speaks of the giants in the fifth, with no naming found.
    {
      id: 'golgomath',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 114,
      untold: NOT_SHOWN.untold,
      name: { en: 'Golgomath', it: 'Golgomath' },
      summary: {
        en: 'The giant who becomes chief after Karkus.',
        it: 'Il gigante che diventa capo dopo Karkus.',
      },
      visual: { art: 'golgomath', tint: 'red' },
    },
    // Books: Harry sees them from 104, with no name; Hagrid names them in his lesson. Films: Luna tells Harry about them in the fifth.
    {
      id: 'thestrals',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 115,
      revealedAtFilm: 5,
      untold: NOT_SHOWN.untold,
      name: { en: 'Thestrals', it: 'Thestral' },
      summary: {
        en: 'Winged horses with bony bodies. They pull the school carriages.',
        it: 'Cavalli alati dal corpo scheletrico. Trainano le carrozze della scuola.',
      },
      visual: { art: 'thestrals', tint: 'lavender' },
    },
    // Books: Hagrid presents him to the class (quoted). Films: no Thestral is named in the fifth.
    {
      id: 'tenebrus',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 115,
      untold: NOT_SHOWN.untold,
      name: { en: 'Tenebrus', it: 'Tenebrus' },
      summary: {
        en: 'Hagrid’s favourite Thestral.',
        it: 'Il Thestral preferito di Hagrid.',
      },
      visual: { art: 'tenebrus', tint: 'teal' },
    },
    // Books: Hagrid takes Harry and Hermione to meet him. Films: the same visit in the fifth, with Ron there too.
    {
      id: 'grawp',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 124,
      revealedAtFilm: 5,
      untold: NOT_SHOWN.untold,
      name: { en: 'Grawp', it: 'Grop' },
      summary: {
        en: 'A giant, and Hagrid’s half-brother.',
        it: 'Un gigante, fratellastro di Hagrid.',
      },
      visual: { art: 'grawp', tint: 'green' },
    },
    // Books: he stops Hagrid, Harry and Hermione on their way back from Grawp. Films: in the cast of the fifth, where nobody says his name.
    {
      id: 'magorian',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 124,
      revealedAtFilm: 5,
      untold: NOT_SHOWN.untold,
      name: { en: 'Magorian', it: 'Magorian' },
      summary: {
        en: 'A centaur of the Forbidden Forest, with long black hair.',
        it: 'Un centauro della Foresta Proibita, con lunghi capelli neri.',
      },
      visual: { art: 'magorian', tint: 'ice' },
    },
    // Books: Harry and his friends come in here while they look for the right door. Films: the fifth. A plain description, not a name anyone says.
    {
      id: 'archway-room',
      kind: 'place',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 128,
      revealedAtFilm: 5,
      untold: NOT_SHOWN.untold,
      name: { en: 'The room with the archway', it: 'La sala dell’arco' },
      summary: {
        en: 'A stone room in the Department of Mysteries.',
        it: 'Una sala di pietra nell’Ufficio Misteri.',
      },
      visual: { art: 'archway-room', tint: 'azure' },
    },
    // Books: Harry enters at 128; Lucius Malfoy says what the glass balls are at 129. Films: the fifth, where Lucius explains who can take them (quoted).
    {
      id: 'hall-of-prophecy',
      kind: 'place',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 129,
      revealedAtFilm: 5,
      untold: NOT_SHOWN.untold,
      name: { en: 'Hall of Prophecy', it: 'Sala delle Profezie' },
      summary: {
        en: 'A room in the Department of Mysteries where prophecies are kept.',
        it: 'Una sala dell’Ufficio Misteri dove si conservano le profezie.',
      },
      visual: { art: 'hall-of-prophecy', tint: 'yellow' },
    },
    // Books: Lucius Malfoy calls him by name (quoted). Films: no naming found in the fifth.
    {
      id: 'jugson',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 129,
      untold: NOT_SHOWN.untold,
      name: { en: 'Jugson', it: 'Jugson' },
      summary: {
        en: 'A Death Eater who takes orders from Lucius Malfoy.',
        it: 'Un Mangiamorte che prende ordini da Lucius Malfoy.',
      },
      visual: { art: 'jugson', tint: 'magenta' },
    },
  ],
  dossiers: {
    'ragnok': {
      chronicle: orderOfThePhoenixChronicles.ragnok,
      relationships: phoenixLastRelationships.ragnok,
      role: { en: 'Goblin', it: 'Folletto' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 99,
          value: { en: 'None known', it: 'Nessuna nota' },
        },
      ],
      log: {
        en: 'He is angry with wizards because Ludo Bagman never paid the goblins their gold.',
        it: 'È arrabbiato con i maghi perché Ludo Bagman non ha mai dato ai folletti il loro oro.',
      },
      status: [{ ...NOT_SHOWN, chapter: 99, value: 'alive' }],
    },
    'rabastan-lestrange': {
      chronicle: orderOfThePhoenixChronicles['rabastan-lestrange'],
      relationships: phoenixLastRelationships['rabastan-lestrange'],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 100,
          value: {
            en: 'Death Eater held in Azkaban',
            it: 'Mangiamorte rinchiuso ad Azkaban',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 119,
          value: {
            en: 'Death Eater who escaped from Azkaban',
            it: 'Mangiamorte evaso da Azkaban',
          },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 100,
          value: { en: 'Lord Voldemort', it: 'Lord Voldemort' },
        },
      ],
      log: {
        en: 'He was sent to Azkaban for torturing Frank Longbottom and his wife.',
        it: 'È stato mandato ad Azkaban per aver torturato Frank Paciock e la moglie.',
      },
      status: [{ ...NOT_SHOWN, chapter: 100, value: 'alive' }],
    },
    'karkus': {
      chronicle: orderOfThePhoenixChronicles.karkus,
      relationships: phoenixLastRelationships.karkus,
      role: { en: 'Chief of the giants', it: 'Capo dei giganti' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 114,
          value: { en: 'The giants', it: 'I giganti' },
        },
      ],
      log: {
        en: 'He accepts two gifts from Dumbledore. The night after the second, he is killed in a fight among the giants.',
        it: 'Accetta due doni di Silente. La notte dopo il secondo viene ucciso in una lotta tra giganti.',
      },
      status: [{ ...NOT_SHOWN, chapter: 114, value: 'deceased' }],
    },
    'golgomath': {
      chronicle: orderOfThePhoenixChronicles.golgomath,
      relationships: phoenixLastRelationships.golgomath,
      role: { en: 'Chief of the giants', it: 'Capo dei giganti' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 114,
          value: { en: 'The giants', it: 'I giganti' },
        },
      ],
      log: {
        en: 'He refuses to listen to Hagrid and Madame Maxime, and welcomes the Death Eaters.',
        it: 'Rifiuta di ascoltare Hagrid e Madame Maxime, e accoglie i Mangiamorte.',
      },
      status: [{ ...NOT_SHOWN, chapter: 114, value: 'alive' }],
    },
    'thestrals': {
      chronicle: orderOfThePhoenixChronicles.thestrals,
      relationships: phoenixLastRelationships.thestrals,
      role: {
        en: 'Winged horses of Hogwarts',
        it: 'Cavalli alati di Hogwarts',
      },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 115,
          film: 5,
          value: { en: 'Hogwarts', it: 'Hogwarts' },
        },
      ],
      log: {
        en: 'Only those who have seen death can see them.',
        it: 'Può vederli solo chi ha visto la morte.',
      },
      status: [{ ...NOT_SHOWN, chapter: 115, film: 5, value: 'alive' }],
    },
    'tenebrus': {
      chronicle: orderOfThePhoenixChronicles.tenebrus,
      relationships: phoenixLastRelationships.tenebrus,
      role: { en: 'Thestral', it: 'Thestral' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 115,
          value: { en: 'Hogwarts', it: 'Hogwarts' },
        },
      ],
      log: {
        en: 'He was the first Thestral born in the Forbidden Forest.',
        it: 'È stato il primo Thestral nato nella Foresta Proibita.',
      },
      status: [{ ...NOT_SHOWN, chapter: 115, value: 'alive' }],
    },
    'grawp': {
      chronicle: orderOfThePhoenixChronicles.grawp,
      relationships: [
        ...phoenixLastRelationships.grawp,
        ...princeReturningLaterRelationships.grawp,
      ],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 124,
          film: 5,
          value: { en: 'Hagrid’s half-brother', it: 'Fratellastro di Hagrid' },
        },
        {
          ...NOT_SHOWN,
          chapter: 162,
          value: {
            en: 'Hagrid’s half-brother, much calmer than before',
            it: 'Fratellastro di Hagrid, molto più calmo di prima',
          },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 124,
          film: 5,
          value: { en: 'Hagrid', it: 'Hagrid' },
        },
      ],
      log: {
        en: 'Hagrid hides him in the Forbidden Forest and asks his friends to look after him.',
        it: 'Hagrid lo nasconde nella Foresta Proibita e chiede agli amici di badare a lui.',
      },
      status: [{ ...NOT_SHOWN, chapter: 124, film: 5, value: 'alive' }],
    },
    'magorian': {
      chronicle: orderOfThePhoenixChronicles.magorian,
      relationships: phoenixLastRelationships.magorian,
      role: { en: 'Centaur', it: 'Centauro' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 124,
          film: 5,
          value: {
            en: 'The centaurs of the Forbidden Forest',
            it: 'I centauri della Foresta Proibita',
          },
        },
      ],
      log: {
        en: 'He is one of the centaurs who do not want humans in their forest.',
        it: 'È uno dei centauri che non vogliono umani nella loro foresta.',
      },
      status: [{ ...NOT_SHOWN, chapter: 124, film: 5, value: 'alive' }],
    },
    'jugson': {
      chronicle: orderOfThePhoenixChronicles.jugson,
      relationships: phoenixLastRelationships.jugson,
      role: { en: 'Death Eater', it: 'Mangiamorte' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 129,
          value: { en: 'Lord Voldemort', it: 'Lord Voldemort' },
        },
      ],
      log: {
        en: 'He and Dolohov search the Department of Mysteries for Harry and his friends.',
        it: 'Lui e Dolohov cercano Harry e i suoi amici nell’Ufficio Misteri.',
      },
      status: [{ ...NOT_SHOWN, chapter: 129, value: 'alive' }],
    },
  },
}

export const ORDER_OF_THE_PHOENIX_LAST_PLACES: Record<
  string,
  PlaceDossier<PotterVocabulary>
> = {
  'archway-room': {
    form: 'room',
    region: 'london',
    landmark: { en: 'The old stone archway', it: 'Il vecchio arco di pietra' },
    log: {
      en: 'A veil hangs from the archway. Harry hears voices behind it, but nobody is there.',
      it: 'Dall’arco pende un velo. Harry sente delle voci lì dietro, ma non c’è nessuno.',
    },
    filedHere: [],
  },
  'hall-of-prophecy': {
    form: 'archive',
    region: 'london',
    landmark: {
      en: 'The shelves of glass balls',
      it: 'Gli scaffali di sfere di vetro',
    },
    log: {
      en: 'Each glass ball holds a prophecy. Only the people it is about can take it from the shelf.',
      it: 'Ogni sfera di vetro contiene una profezia. Può prenderla dallo scaffale solo chi ne è il soggetto.',
    },
    filedHere: ['jugson'],
  },
}
