import type { PlaceDossier } from '~/data/types'

import { princeReturningLaterRelationships } from './half-blood-prince-returning-later.relationships'
import { phoenixMinistryRelationships } from './order-of-the-phoenix-ministry.relationships'
import { orderOfThePhoenixChronicles } from './order-of-the-phoenix.chronicle'
import { NOT_SHOWN, type PotterSaga, type PotterVocabulary } from './saga'

/**
 * The Ministry, the hospital and the names from history (#2816):
 * book 5 is chapters 95 to 132, and the show has not told it. Gates and what is
 * still open: docs/content-provenance/harry-potter-fifth-story.md.
 */
export const orderOfThePhoenixMinistry: Pick<
  PotterSaga,
  'dossiers' | 'entries'
> = {
  entries: [
    // Books: Lupin names her when he explains why Fudge fears Dumbledore. Films: not in the fifth.
    {
      id: 'millicent-bagnold',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 99,
      untold: NOT_SHOWN.untold,
      name: { en: 'Millicent Bagnold', it: 'Millicent Bagnold' },
      summary: {
        en: 'The Minister for Magic before Cornelius Fudge.',
        it: 'La Ministra della Magia prima di Cornelius Caramell.',
      },
      visual: { art: 'millicent-bagnold', tint: 'teal' },
    },
    // Books: Tonks speaks of him at breakfast on the day of the hearing. Films: not in the fifth.
    {
      id: 'rufus-scrimgeour',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 101,
      untold: NOT_SHOWN.untold,
      name: { en: 'Scrimgeour', it: 'Scrimgeour' },
      // Another name, held to the chapter that tells it.
      shortNames: {
        add: [
          {
            episode: NOT_SHOWN.episode,
            chapter: 133,
            name: { en: 'Rufus', it: 'Rufus' },
          },
        ],
      },
      summary: {
        en: 'A wizard who works at the Ministry of Magic.',
        it: 'Un mago che lavora al Ministero della Magia.',
      },
      visual: { art: 'rufus-scrimgeour', tint: 'ocher' },
    },
    // Books: the talk at breakfast before the hearing. Films: she questions Mrs Figg at the hearing in the fifth, and her name is in the cast.
    {
      id: 'amelia-bones',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 101,
      revealedAtFilm: 5,
      untold: NOT_SHOWN.untold,
      name: { en: 'Amelia Bones', it: 'Amelia Bones' },
      summary: {
        en: 'A high-ranking Ministry witch, known for being fair.',
        it: 'Una strega di alto rango del Ministero, nota per essere giusta.',
      },
      visual: { art: 'amelia-bones', tint: 'violet' },
    },
    // Books: Harry crosses it with Mr Weasley. Films: seen in the fifth, with no naming found.
    {
      id: 'ministry-atrium',
      kind: 'place',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 101,
      revealedAtFilm: 5,
      untold: NOT_SHOWN.untold,
      name: { en: 'The Atrium', it: 'Atrio' },
      summary: {
        en: 'The entrance hall of the Ministry of Magic.',
        it: 'L’atrio d’ingresso del Ministero della Magia.',
      },
      visual: { art: 'ministry-atrium', tint: 'yellow' },
    },
    // Books: Mr Weasley calls him Eric at the desk. Films: not in the fifth.
    {
      id: 'eric-munch',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 101,
      untold: NOT_SHOWN.untold,
      name: { en: 'Eric', it: 'Eric' },
      summary: {
        en: 'A wizard who checks the visitors of the Ministry of Magic.',
        it: 'Un mago che controlla i visitatori del Ministero della Magia.',
      },
      visual: { art: 'eric-munch', tint: 'azure' },
    },
    // Books: Harry and Mr Weasley meet him at the lifts. Films: in the lift in the fifth, and his name is in the cast.
    {
      id: 'bob',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 101,
      revealedAtFilm: 5,
      untold: NOT_SHOWN.untold,
      name: { en: 'Bob', it: 'Bob' },
      summary: {
        en: 'A big, bearded wizard who works at the Ministry of Magic.',
        it: 'Un mago grosso e barbuto che lavora al Ministero della Magia.',
      },
      visual: { art: 'bob', tint: 'orange' },
    },
    // Books: a sign says its name when Harry visits it (quoted). Films: no naming found in the fifth.
    {
      id: 'auror-headquarters',
      kind: 'place',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 101,
      untold: NOT_SHOWN.untold,
      name: { en: 'Auror Headquarters', it: 'Quartier Generale degli Auror' },
      summary: {
        en: 'The office of the Aurors at the Ministry of Magic.',
        it: 'L’ufficio degli Auror al Ministero della Magia.',
      },
      visual: { art: 'auror-headquarters', tint: 'wine' },
    },
    // Books: the Daily Prophet reports that he has resigned. Films: not in the fifth.
    {
      id: 'tiberius-ogden',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 109,
      untold: NOT_SHOWN.untold,
      name: { en: 'Tiberius Ogden', it: 'Tiberius Ogden' },
      summary: {
        en: 'An old wizard who was a judge of the Wizengamot.',
        it: 'Un vecchio mago che è stato giudice del Wizengamot.',
      },
      visual: { art: 'tiberius-ogden', tint: 'sand' },
    },
    // Books: Dumbledore calls him by his surname in the office. Films: Fudge says it in the same scene of the fifth (quoted).
    {
      id: 'dawlish',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 121,
      revealedAtFilm: 5,
      untold: NOT_SHOWN.untold,
      name: { en: 'Dawlish', it: 'Dawlish' },
      summary: {
        en: 'An Auror who works for the Ministry of Magic.',
        it: 'Un Auror che lavora per il Ministero della Magia.',
      },
      visual: { art: 'dawlish', tint: 'blue' },
    },
    // Books: Umbridge speaks of her in Dumbledore’s office. Films: not in the fifth.
    {
      id: 'madam-edgecombe',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 121,
      untold: NOT_SHOWN.untold,
      name: { en: 'Madam Edgecombe', it: 'Signora Edgecombe' },
      summary: {
        en: 'Marietta Edgecombe’s mother, who works at the Ministry of Magic.',
        it: 'La madre di Marietta Edgecombe, che lavora al Ministero della Magia.',
      },
      visual: { art: 'madam-edgecombe', tint: 'magenta' },
    },
    // Books: he reaches the Atrium with Fudge. Films: no naming found in the fifth.
    {
      id: 'williamson',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 130,
      untold: NOT_SHOWN.untold,
      name: { en: 'Williamson', it: 'Williamson' },
      summary: {
        en: 'An Auror with a ponytail and bright red robes.',
        it: 'Un Auror con la coda di cavallo e una veste rosso vivo.',
      },
      visual: { art: 'williamson', tint: 'red' },
    },
    // Books: Harry reads the sign on the ward. Films: not in the fifth.
    {
      id: 'dai-llewellyn',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 116,
      untold: NOT_SHOWN.untold,
      name: { en: 'Dai Llewellyn', it: 'Dai Llewellyn' },
      summary: {
        en: 'A wizard called “Dangerous”. A ward at St Mungo’s Hospital has his name.',
        it: 'Un mago detto “Dinamite”. Un reparto dell’Ospedale San Mungo porta il suo nome.',
      },
      visual: { art: 'dai-llewellyn', tint: 'cyan' },
    },
    // Books: Harry reads the card on the ward. Films: not in the fifth.
    {
      id: 'hippocrates-smethwyck',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 116,
      untold: NOT_SHOWN.untold,
      name: { en: 'Hippocrates Smethwyck', it: 'Ippocrate Smethwyck' },
      summary: {
        en: 'A Healer at St Mungo’s Hospital.',
        it: 'Un Guaritore dell’Ospedale San Mungo.',
      },
      visual: { art: 'hippocrates-smethwyck', tint: 'lavender' },
    },
    // Books: Harry reads the card on the ward. Films: not in the fifth.
    {
      id: 'augustus-pye',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 116,
      untold: NOT_SHOWN.untold,
      name: { en: 'Augustus Pye', it: 'Augustus Pye' },
      summary: {
        en: 'A wizard who is training to be a Healer.',
        it: 'Un mago che studia per diventare Guaritore.',
      },
      visual: { art: 'augustus-pye', tint: 'acid' },
    },
    // Books: Mr Weasley reads about his arrest in hospital. Films: not in the fifth.
    {
      id: 'willy-widdershins',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 116,
      untold: NOT_SHOWN.untold,
      name: { en: 'Willy Widdershins', it: 'Willy Widdershins' },
      summary: {
        en: 'A wizard who plays nasty tricks on Muggles.',
        it: 'Un mago che fa brutti scherzi ai Babbani.',
      },
      visual: { art: 'willy-widdershins', tint: 'sand' },
    },
    // Books: Harry and his friends end up in the ward at Christmas. Films: not in the fifth.
    {
      id: 'janus-thickey',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 117,
      untold: NOT_SHOWN.untold,
      name: { en: 'Janus Thickey', it: 'Janus Thickey' },
      summary: {
        en: 'A wizard whose name was given to a ward at St Mungo’s Hospital.',
        it: 'Un mago a cui è intitolato un reparto dell’Ospedale San Mungo.',
      },
      visual: { art: 'janus-thickey', tint: 'ice' },
    },
    // Books: Harry sees her in the Janus Thickey ward. Films: not in the fifth.
    {
      id: 'agnes',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 117,
      untold: NOT_SHOWN.untold,
      name: { en: 'Agnes', it: 'Agnes' },
      summary: {
        en: 'A patient at St Mungo’s Hospital. Her face is covered in fur.',
        it: 'Una paziente dell’Ospedale San Mungo. Ha il viso coperto di pelo.',
      },
      visual: { art: 'agnes', tint: 'ocher' },
    },
    // Books: the Daily Prophet gives her name; Harry meets her at 117 without learning it. Films: not in the fifth.
    {
      id: 'miriam-strout',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 119,
      untold: NOT_SHOWN.untold,
      name: { en: 'Miriam Strout', it: 'Miriam Strout' },
      summary: {
        en: 'A Healer at St Mungo’s Hospital.',
        it: 'Una Guaritrice dell’Ospedale San Mungo.',
      },
      visual: { art: 'miriam-strout', tint: 'teal' },
    },
    // Books: the letter with the book list gives his name. Films: the fifth uses a different textbook.
    {
      id: 'wilbert-slinkhard',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 103,
      untold: NOT_SHOWN.untold,
      name: { en: 'Wilbert Slinkhard', it: 'Wilbert Slinkhard' },
      summary: {
        en: 'A wizard who writes about defence against the Dark Arts.',
        it: 'Un mago che scrive di difesa contro le Arti Oscure.',
      },
      visual: { art: 'wilbert-slinkhard', tint: 'blue' },
    },
    // Books: Harry reads her story on the train. Films: not in the fifth.
    {
      id: 'doris-purkiss',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 104,
      untold: NOT_SHOWN.untold,
      name: { en: 'Doris Purkiss', it: 'Doris Purkiss' },
      summary: {
        en: 'A witch who says that Sirius Black is really a singer.',
        it: 'Una strega che sostiene che Sirius Black sia in realtà un cantante.',
      },
      visual: { art: 'doris-purkiss', tint: 'flamingo' },
    },
    // Books: Harry reads about him in The Quibbler. Films: not in the fifth.
    {
      id: 'stubby-boardman',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 104,
      untold: NOT_SHOWN.untold,
      name: { en: 'Stubby Boardman', it: 'Stubby Boardman' },
      summary: {
        en: 'The singer of a band called the Hobgoblins.',
        it: 'Il cantante di un gruppo chiamato Hobgoblins.',
      },
      visual: { art: 'stubby-boardman', tint: 'violet' },
    },
    // Books: the book is on the desks in the first Divination lesson. Films: not in the fifth.
    {
      id: 'inigo-imago',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 106,
      untold: NOT_SHOWN.untold,
      name: { en: 'Inigo Imago', it: 'Inigo Imago' },
      summary: {
        en: 'A wizard who wrote a book about the meaning of dreams.',
        it: 'Un mago che ha scritto un libro sul significato dei sogni.',
      },
      visual: { art: 'inigo-imago', tint: 'green' },
    },
    // Books: Harry finds Ron there. Films: not in the fifth.
    {
      id: 'lachlan-the-lanky',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 107,
      untold: NOT_SHOWN.untold,
      name: { en: 'Lachlan the Lanky', it: 'Lachlan the Lanky' },
      summary: {
        en: 'A wizard who has a statue on the seventh floor of Hogwarts.',
        it: 'Un mago che ha una statua al settimo piano di Hogwarts.',
      },
      visual: { art: 'lachlan-the-lanky', tint: 'azure' },
    },
    // Books: Harry passes the statue on the way to the Owlery. Films: not in the fifth.
    {
      id: 'wilfred-the-wistful',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 108,
      untold: NOT_SHOWN.untold,
      name: { en: 'Wilfred the Wistful', it: 'Wilfred the Wistful' },
      summary: {
        en: 'A wizard who has a statue at Hogwarts.',
        it: 'Un mago che ha una statua a Hogwarts.',
      },
      visual: { art: 'wilfred-the-wistful', tint: 'magenta' },
    },
    // Books: Umbridge names her in the Divination lesson. Films: no naming found in the fifth.
    {
      id: 'cassandra-trelawney',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 109,
      untold: NOT_SHOWN.untold,
      name: { en: 'Cassandra Trelawney', it: 'Cassandra Cooman' },
      summary: {
        en: 'A famous Seer. Professor Trelawney is her great-great-granddaughter.',
        it: 'Una famosa Veggente. La professoressa Cooman è la sua propronipote.',
      },
      visual: { art: 'cassandra-trelawney', tint: 'lavender' },
    },
    // Books: named in the chapter of the match between Gryffindor and Slytherin. Films: not in the fifth.
    {
      id: 'ladislaw-zamojski',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 113,
      untold: NOT_SHOWN.untold,
      name: { en: 'Ladislaw Zamojski', it: 'Ladislaw Zamojski' },
      summary: {
        en: 'A Quidditch player from Poland.',
        it: 'Un giocatore di Quidditch polacco.',
      },
      visual: { art: 'ladislaw-zamojski', tint: 'red' },
    },
    // Books: Harry tries to remember him during the History of Magic exam. Films: not in the fifth.
    {
      id: 'pierre-bonaccord',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 125,
      untold: NOT_SHOWN.untold,
      name: { en: 'Pierre Bonaccord', it: 'Pierre Bonaccord' },
      summary: {
        en: 'The first leader of the International Confederation of Wizards.',
        it: 'Il primo capo della Confederazione Internazionale dei Maghi.',
      },
      visual: { art: 'pierre-bonaccord', tint: 'cyan' },
    },
  ],
  dossiers: {
    'millicent-bagnold': {
      chronicle: orderOfThePhoenixChronicles['millicent-bagnold'],
      relationships: phoenixMinistryRelationships['millicent-bagnold'],
      role: { en: 'Former Minister for Magic', it: 'Ex Ministra della Magia' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 99,
          value: { en: 'The Ministry of Magic', it: 'Ministero della Magia' },
        },
      ],
      log: {
        en: 'When she retired, many people wanted Dumbledore to take her place.',
        it: 'Quando si ritirò, molti volevano Silente al suo posto.',
      },
      status: [{ ...NOT_SHOWN, chapter: 99, value: 'unknown' }],
    },
    'rufus-scrimgeour': {
      chronicle: orderOfThePhoenixChronicles['rufus-scrimgeour'],
      relationships: [
        ...phoenixMinistryRelationships['rufus-scrimgeour'],
        ...princeReturningLaterRelationships['rufus-scrimgeour'],
      ],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 101,
          value: {
            en: 'Ministry of Magic official',
            it: 'Funzionario del Ministero della Magia',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 133,
          value: { en: 'Minister for Magic', it: 'Ministro della Magia' },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 101,
          value: { en: 'The Ministry of Magic', it: 'Ministero della Magia' },
        },
      ],
      log: {
        en: 'Tonks says that he has been asking her and Kingsley strange questions.',
        it: 'Tonks racconta che lui fa strane domande a lei e a Kingsley.',
      },
      status: [{ ...NOT_SHOWN, chapter: 101, value: 'alive' }],
      epithet: [
        {
          ...NOT_SHOWN,
          chapter: 133,
          value: { en: 'Rufus Scrimgeour', it: 'Rufus Scrimgeour' },
        },
      ],
    },
    'amelia-bones': {
      chronicle: orderOfThePhoenixChronicles['amelia-bones'],
      relationships: [
        ...phoenixMinistryRelationships['amelia-bones'],
        ...princeReturningLaterRelationships['amelia-bones'],
      ],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 101,
          film: 5,
          value: {
            en: 'Ministry of Magic official',
            it: 'Funzionaria del Ministero della Magia',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 102,
          value: {
            en: 'Head of the Department of Magical Law Enforcement',
            it: 'Capo dell’Ufficio Applicazione della Legge sulla Magia',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 133,
          value: {
            en: 'Former head of Magical Law Enforcement, murdered',
            it: 'Ex capo dell’Applicazione della Legge sulla Magia, assassinata',
          },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 101,
          film: 5,
          value: { en: 'The Ministry of Magic', it: 'Ministero della Magia' },
        },
      ],
      log: {
        en: 'She is one of the people who will hear Harry’s case, and Tonks says that she is fair.',
        it: 'È tra le persone che giudicheranno Harry, e Tonks dice che è giusta.',
      },
      status: [
        { ...NOT_SHOWN, chapter: 101, film: 5, value: 'alive' },
        { ...NOT_SHOWN, chapter: 133, value: 'deceased' },
      ],
    },
    'eric-munch': {
      chronicle: orderOfThePhoenixChronicles['eric-munch'],
      relationships: phoenixMinistryRelationships['eric-munch'],
      role: {
        en: 'Watchwizard at the Ministry',
        it: 'Mago di guardia al Ministero',
      },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 101,
          value: { en: 'The Ministry of Magic', it: 'Ministero della Magia' },
        },
      ],
      log: {
        en: 'He weighs Harry’s wand at the security desk and then notices his scar.',
        it: 'Pesa la bacchetta di Harry al banco della sicurezza, poi nota la cicatrice.',
      },
      status: [{ ...NOT_SHOWN, chapter: 101, value: 'alive' }],
      epithet: [
        {
          ...NOT_SHOWN,
          chapter: 108,
          value: { en: 'Eric Munch', it: 'Eric Munch' },
        },
      ],
    },
    'bob': {
      chronicle: orderOfThePhoenixChronicles.bob,
      relationships: phoenixMinistryRelationships.bob,
      role: {
        en: 'Ministry of Magic employee',
        it: 'Impiegato del Ministero della Magia',
      },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 101,
          film: 5,
          value: { en: 'The Ministry of Magic', it: 'Ministero della Magia' },
        },
      ],
      log: {
        en: 'He carries a box into the lift, with a chicken inside that breathes fire.',
        it: 'Entra nell’ascensore con una scatola: dentro c’è un pollo che sputa fuoco.',
      },
      status: [{ ...NOT_SHOWN, chapter: 101, film: 5, value: 'alive' }],
    },
    'tiberius-ogden': {
      chronicle: orderOfThePhoenixChronicles['tiberius-ogden'],
      relationships: phoenixMinistryRelationships['tiberius-ogden'],
      role: {
        en: 'Former member of the Wizengamot',
        it: 'Ex membro del Wizengamot',
      },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 109,
          value: { en: 'None known', it: 'Nessuna nota' },
        },
      ],
      log: {
        en: 'He leaves the Wizengamot in protest when Hogwarts is given a High Inquisitor.',
        it: 'Lascia il Wizengamot per protesta quando a Hogwarts arriva un Inquisitore Supremo.',
      },
      status: [{ ...NOT_SHOWN, chapter: 109, value: 'alive' }],
    },
    'dawlish': {
      chronicle: orderOfThePhoenixChronicles.dawlish,
      relationships: [
        ...phoenixMinistryRelationships.dawlish,
        ...princeReturningLaterRelationships.dawlish,
      ],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 121,
          film: 5,
          value: { en: 'Auror', it: 'Auror' },
        },
        {
          ...NOT_SHOWN,
          chapter: 149,
          value: {
            en: 'Auror sent to follow Dumbledore',
            it: 'Auror incaricato di seguire Silente',
          },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 121,
          film: 5,
          value: { en: 'The Ministry of Magic', it: 'Ministero della Magia' },
        },
      ],
      log: {
        en: 'He comes to Dumbledore’s office with Cornelius Fudge.',
        it: 'Arriva nell’ufficio di Silente con Cornelius Caramell.',
      },
      status: [{ ...NOT_SHOWN, chapter: 121, film: 5, value: 'alive' }],
    },
    'madam-edgecombe': {
      chronicle: orderOfThePhoenixChronicles['madam-edgecombe'],
      relationships: phoenixMinistryRelationships['madam-edgecombe'],
      role: {
        en: 'Floo Network official',
        it: 'Funzionaria della Metropolvere',
      },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 121,
          value: { en: 'The Ministry of Magic', it: 'Ministero della Magia' },
        },
      ],
      log: {
        en: 'Dolores Umbridge says that she has helped to watch the fireplaces of Hogwarts.',
        it: 'Dolores Umbridge dice che ha aiutato a sorvegliare i camini di Hogwarts.',
      },
      status: [{ ...NOT_SHOWN, chapter: 121, value: 'alive' }],
    },
    'williamson': {
      chronicle: orderOfThePhoenixChronicles.williamson,
      relationships: phoenixMinistryRelationships.williamson,
      role: { en: 'Auror', it: 'Auror' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 130,
          value: { en: 'The Ministry of Magic', it: 'Ministero della Magia' },
        },
      ],
      log: {
        en: 'He tells Fudge that he has seen Lord Voldemort in the Atrium.',
        it: 'Dice a Caramell di aver visto Lord Voldemort nell’Atrio.',
      },
      status: [{ ...NOT_SHOWN, chapter: 130, value: 'alive' }],
    },
    'dai-llewellyn': {
      chronicle: orderOfThePhoenixChronicles['dai-llewellyn'],
      relationships: phoenixMinistryRelationships['dai-llewellyn'],
      role: {
        en: 'Wizard with a ward named after him',
        it: 'Mago a cui è intitolato un reparto',
      },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 116,
          value: { en: 'None known', it: 'Nessuna nota' },
        },
      ],
      log: {
        en: 'His name is on the door of the ward for serious bites, where Mr Weasley is a patient.',
        it: 'Il suo nome è sulla porta del reparto per i morsi gravi, dove è ricoverato il signor Weasley.',
      },
      status: [{ ...NOT_SHOWN, chapter: 116, value: 'unknown' }],
    },
    'hippocrates-smethwyck': {
      chronicle: orderOfThePhoenixChronicles['hippocrates-smethwyck'],
      relationships: phoenixMinistryRelationships['hippocrates-smethwyck'],
      role: {
        en: 'Healer in charge of the ward for serious bites',
        it: 'Guaritore Responsabile del reparto per i morsi gravi',
      },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 116,
          value: { en: 'St Mungo’s Hospital', it: 'Ospedale San Mungo' },
        },
      ],
      log: {
        en: 'A card on the door says that he is in charge of Mr Weasley’s ward.',
        it: 'Un cartellino sulla porta dice che è lui il responsabile del reparto del signor Weasley.',
      },
      status: [{ ...NOT_SHOWN, chapter: 116, value: 'alive' }],
    },
    'augustus-pye': {
      chronicle: orderOfThePhoenixChronicles['augustus-pye'],
      relationships: phoenixMinistryRelationships['augustus-pye'],
      role: { en: 'Trainee Healer', it: 'Guaritore tirocinante' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 116,
          value: { en: 'St Mungo’s Hospital', it: 'Ospedale San Mungo' },
        },
      ],
      log: {
        en: 'A card on the door of Mr Weasley’s ward gives his name as the trainee.',
        it: 'Un cartellino sulla porta del reparto del signor Weasley lo indica come tirocinante.',
      },
      status: [{ ...NOT_SHOWN, chapter: 116, value: 'alive' }],
    },
    'willy-widdershins': {
      chronicle: orderOfThePhoenixChronicles['willy-widdershins'],
      relationships: phoenixMinistryRelationships['willy-widdershins'],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 116,
          value: {
            en: 'Wizard arrested for his tricks on Muggles',
            it: 'Mago arrestato per i suoi scherzi ai Babbani',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 121,
          value: {
            en: 'Informer for Dolores Umbridge',
            it: 'Informatore di Dolores Umbridge',
          },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 116,
          value: { en: 'None known', it: 'Nessuna nota' },
        },
      ],
      log: {
        en: 'He jinxed toilets so that they threw everything back, until one exploded on him.',
        it: 'Stregava i gabinetti perché rigettassero tutto, finché uno gli è esploso addosso.',
      },
      status: [{ ...NOT_SHOWN, chapter: 116, value: 'alive' }],
    },
    'janus-thickey': {
      chronicle: orderOfThePhoenixChronicles['janus-thickey'],
      relationships: phoenixMinistryRelationships['janus-thickey'],
      role: {
        en: 'Wizard with a ward named after him',
        it: 'Mago a cui è intitolato un reparto',
      },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 117,
          value: { en: 'None known', it: 'Nessuna nota' },
        },
      ],
      log: {
        en: 'His name is on the ward for patients with lasting spell damage.',
        it: 'Il suo nome è sul reparto dei pazienti con danni permanenti da incantesimo.',
      },
      status: [{ ...NOT_SHOWN, chapter: 117, value: 'unknown' }],
    },
    'agnes': {
      chronicle: orderOfThePhoenixChronicles.agnes,
      relationships: phoenixMinistryRelationships.agnes,
      role: {
        en: 'Patient at St Mungo’s Hospital',
        it: 'Paziente dell’Ospedale San Mungo',
      },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 117,
          value: { en: 'None known', it: 'Nessuna nota' },
        },
      ],
      log: {
        en: 'The Healer tells her that her son will visit that evening, and she answers with a bark.',
        it: 'La Guaritrice le dice che il figlio verrà a trovarla la sera, e lei risponde abbaiando.',
      },
      status: [{ ...NOT_SHOWN, chapter: 117, value: 'alive' }],
    },
    'miriam-strout': {
      chronicle: orderOfThePhoenixChronicles['miriam-strout'],
      relationships: phoenixMinistryRelationships['miriam-strout'],
      role: {
        en: 'Healer suspended from St Mungo’s Hospital',
        it: 'Guaritrice sospesa dall’Ospedale San Mungo',
      },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 119,
          value: { en: 'St Mungo’s Hospital', it: 'Ospedale San Mungo' },
        },
      ],
      log: {
        en: 'She let a deadly plant into her ward by mistake, and it killed Bode.',
        it: 'Ha lasciato entrare per errore nel suo reparto una pianta mortale, che ha ucciso Bode.',
      },
      status: [{ ...NOT_SHOWN, chapter: 119, value: 'alive' }],
    },
    'wilbert-slinkhard': {
      chronicle: orderOfThePhoenixChronicles['wilbert-slinkhard'],
      relationships: phoenixMinistryRelationships['wilbert-slinkhard'],
      role: {
        en: 'Author of “Defensive Magical Theory”',
        it: 'Autore di “Teoria della Magia Difensiva”',
      },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 103,
          value: { en: 'None known', it: 'Nessuna nota' },
        },
      ],
      log: {
        en: 'His book is on the list of new textbooks for Harry’s fifth year.',
        it: 'Il suo libro è nella lista dei nuovi testi per il quinto anno di Harry.',
      },
      status: [{ ...NOT_SHOWN, chapter: 103, value: 'unknown' }],
    },
    'doris-purkiss': {
      chronicle: orderOfThePhoenixChronicles['doris-purkiss'],
      relationships: phoenixMinistryRelationships['doris-purkiss'],
      role: {
        en: 'Witch interviewed by The Quibbler',
        it: 'Strega intervistata dal Cavillo',
      },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 104,
          value: { en: 'None known', it: 'Nessuna nota' },
        },
      ],
      log: {
        en: 'She tells The Quibbler that he was at dinner with her on the night of the murders.',
        it: 'Racconta al Cavillo che la notte degli omicidi lui era a cena con lei.',
      },
      status: [{ ...NOT_SHOWN, chapter: 104, value: 'alive' }],
    },
    'stubby-boardman': {
      chronicle: orderOfThePhoenixChronicles['stubby-boardman'],
      relationships: phoenixMinistryRelationships['stubby-boardman'],
      role: { en: 'Retired singer', it: 'Cantante ritirato' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 104,
          value: { en: 'The Hobgoblins', it: 'Hobgoblins' },
        },
      ],
      log: {
        en: 'The Quibbler says that he stopped singing after a turnip hit his ear at a concert.',
        it: 'Il Cavillo scrive che ha smesso di cantare dopo che una rapa lo ha colpito all’orecchio a un concerto.',
      },
      status: [{ ...NOT_SHOWN, chapter: 104, value: 'unknown' }],
    },
    'inigo-imago': {
      chronicle: orderOfThePhoenixChronicles['inigo-imago'],
      relationships: phoenixMinistryRelationships['inigo-imago'],
      role: {
        en: 'Author of “The Dream Oracle”',
        it: 'Autore de “L’Oracolo dei sogni”',
      },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 106,
          value: { en: 'None known', it: 'Nessuna nota' },
        },
      ],
      log: {
        en: 'Professor Trelawney’s class uses his book to study dreams.',
        it: 'La classe della professoressa Cooman studia i sogni sul suo libro.',
      },
      status: [{ ...NOT_SHOWN, chapter: 106, value: 'unknown' }],
    },
    'lachlan-the-lanky': {
      chronicle: orderOfThePhoenixChronicles['lachlan-the-lanky'],
      relationships: phoenixMinistryRelationships['lachlan-the-lanky'],
      role: {
        en: 'Wizard with a statue at Hogwarts',
        it: 'Mago con una statua a Hogwarts',
      },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 107,
          value: { en: 'None known', it: 'Nessuna nota' },
        },
      ],
      log: {
        en: 'Ron hides behind his statue when Harry comes along the corridor.',
        it: 'Ron si nasconde dietro la sua statua quando arriva Harry.',
      },
      status: [{ ...NOT_SHOWN, chapter: 107, value: 'unknown' }],
    },
    'wilfred-the-wistful': {
      chronicle: orderOfThePhoenixChronicles['wilfred-the-wistful'],
      relationships: phoenixMinistryRelationships['wilfred-the-wistful'],
      role: {
        en: 'Wizard with a statue at Hogwarts',
        it: 'Mago con una statua a Hogwarts',
      },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 108,
          value: { en: 'None known', it: 'Nessuna nota' },
        },
      ],
      log: {
        en: 'Mrs Norris slips behind his statue while Harry walks to the Owlery.',
        it: 'Mrs Purr sparisce dietro la sua statua mentre Harry va alla Guferia.',
      },
      status: [{ ...NOT_SHOWN, chapter: 108, value: 'unknown' }],
    },
    'cassandra-trelawney': {
      chronicle: orderOfThePhoenixChronicles['cassandra-trelawney'],
      relationships: phoenixMinistryRelationships['cassandra-trelawney'],
      role: {
        en: 'Seer and ancestor of Professor Trelawney',
        it: 'Veggente e antenata della professoressa Cooman',
      },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 109,
          value: { en: 'The Trelawney family', it: 'Famiglia Cooman' },
        },
      ],
      log: {
        en: 'Dolores Umbridge asks Professor Trelawney about her during an inspection.',
        it: 'Dolores Umbridge chiede di lei alla professoressa Cooman durante un’ispezione.',
      },
      status: [{ ...NOT_SHOWN, chapter: 109, value: 'unknown' }],
    },
    'ladislaw-zamojski': {
      chronicle: orderOfThePhoenixChronicles['ladislaw-zamojski'],
      relationships: phoenixMinistryRelationships['ladislaw-zamojski'],
      role: { en: 'Chaser for Poland', it: 'Cacciatore della Polonia' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 113,
          value: {
            en: 'Poland’s national Quidditch team',
            it: 'Nazionale polacca di Quidditch',
          },
        },
      ],
      log: {
        en: 'At Hogwarts he is spoken of as the best Chaser in Poland.',
        it: 'A Hogwarts si parla di lui come del miglior Cacciatore della Polonia.',
      },
      status: [{ ...NOT_SHOWN, chapter: 113, value: 'alive' }],
    },
    'pierre-bonaccord': {
      chronicle: orderOfThePhoenixChronicles['pierre-bonaccord'],
      relationships: phoenixMinistryRelationships['pierre-bonaccord'],
      role: { en: 'First Supreme Mugwump', it: 'Primo Supremo Pezzo Grosso' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 125,
          value: {
            en: 'International Confederation of Wizards',
            it: 'Confederazione Internazionale dei Maghi',
          },
        },
      ],
      log: {
        en: 'The wizards of Liechtenstein refused to join because he wanted to give trolls rights.',
        it: 'I maghi del Liechtenstein non aderirono perché lui voleva dare dei diritti ai troll.',
      },
      status: [{ ...NOT_SHOWN, chapter: 125, value: 'unknown' }],
    },
  },
}

export const ORDER_OF_THE_PHOENIX_MINISTRY_PLACES: Record<
  string,
  PlaceDossier<PotterVocabulary>
> = {
  'ministry-atrium': {
    form: 'atrium',
    region: 'london',
    landmark: { en: 'The golden fountain', it: 'La fontana d’oro' },
    log: {
      en: 'Mr Weasley brings Harry through here on the day of the hearing.',
      it: 'Il signor Weasley passa di qui con Harry il giorno dell’udienza.',
    },
    filedHere: ['eric-munch', 'bob', 'williamson'],
  },
  'auror-headquarters': {
    form: 'office',
    region: 'london',
    landmark: {
      en: 'The pictures of Dark wizards on the walls',
      it: 'Le foto dei maghi oscuri sulle pareti',
    },
    log: {
      en: 'Mr Weasley and Kingsley Shacklebolt pretend here that they hardly know each other.',
      it: 'Qui il signor Weasley e Kingsley Shacklebolt fingono di conoscersi appena.',
    },
    filedHere: [],
  },
}
