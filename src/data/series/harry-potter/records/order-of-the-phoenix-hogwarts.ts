import type { LocalizedText, PlaceDossier, Timeline } from '~/data/types'

import { princeReturningLaterRelationships } from './half-blood-prince-returning-later.relationships'
import { phoenixHogwartsRelationships } from './order-of-the-phoenix-hogwarts.relationships'
import { orderOfThePhoenixChronicles } from './order-of-the-phoenix.chronicle'
import { NOT_SHOWN, type PotterSaga, type PotterVocabulary } from './saga'

/** Andrew Kirke and Jack Sloper lose their places in the same way. */
const REPLACED_BEATER_ROLE: Timeline<LocalizedText> = [
  {
    ...NOT_SHOWN,
    chapter: 115,
    value: { en: 'Gryffindor Beater', it: 'Battitore di Grifondoro' },
  },
  {
    ...NOT_SHOWN,
    chapter: 143,
    value: { en: 'Former Gryffindor Beater', it: 'Ex Battitore di Grifondoro' },
  },
]

/**
 * The students, staff and rooms of Hogwarts in the fifth story (#2817):
 * book 5 is chapters 95 to 132, and the show has not told it. Gates and what is
 * still open: docs/content-provenance/harry-potter-fifth-story.md.
 */
export const orderOfThePhoenixHogwarts: Pick<
  PotterSaga,
  'dossiers' | 'entries'
> = {
  entries: [
    // Books: Hermione names him on the train (quoted). Films: only in writing on a prop in the fifth, which nobody reads out.
    {
      id: 'anthony-goldstein',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 104,
      untold: NOT_SHOWN.untold,
      name: { en: 'Anthony Goldstein', it: 'Anthony Goldstein' },
      summary: {
        en: 'A Ravenclaw prefect, in the same year as Harry.',
        it: 'Un prefetto di Corvonero, dello stesso anno di Harry.',
      },
      visual: { art: 'anthony-goldstein', tint: 'blue' },
    },
    // Books: Professor McGonagall calls him at the Sorting. Films: not in the fifth.
    {
      id: 'euan-abercrombie',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 105,
      untold: NOT_SHOWN.untold,
      name: { en: 'Euan Abercrombie', it: 'Euan Abercrombie' },
      summary: {
        en: 'A Gryffindor student, four years below Harry.',
        it: 'Uno studente di Grifondoro, quattro anni più indietro di Harry.',
      },
      visual: { art: 'euan-abercrombie', tint: 'red' },
    },
    // Books: Professor McGonagall calls her at the Sorting. Films: not in the fifth.
    {
      id: 'rose-zeller',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 105,
      untold: NOT_SHOWN.untold,
      name: { en: 'Rose Zeller', it: 'Rose Zeller' },
      summary: {
        en: 'A Hufflepuff student, four years below Harry.',
        it: 'Una studentessa di Tassorosso, quattro anni più indietro di Harry.',
      },
      visual: { art: 'rose-zeller', tint: 'yellow' },
    },
    // Books: the twins talk about their own exam year (quoted). Films: not in the fifth.
    {
      id: 'patricia-stimpson',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 106,
      untold: NOT_SHOWN.untold,
      name: { en: 'Patricia Stimpson', it: 'Patricia Stimpson' },
      summary: {
        en: 'A Hogwarts student in the same year as Fred and George Weasley.',
        it: 'Una studentessa di Hogwarts dello stesso anno di Fred e George Weasley.',
      },
      visual: { art: 'patricia-stimpson', tint: 'lavender' },
    },
    // Books: the twins talk about their own exam year (quoted). Films: not in the fifth.
    {
      id: 'kenneth-towler',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 106,
      untold: NOT_SHOWN.untold,
      name: { en: 'Kenneth Towler', it: 'Kenneth Towler' },
      summary: {
        en: 'A Hogwarts student in the same year as Fred and George Weasley.',
        it: 'Uno studente di Hogwarts dello stesso anno di Fred e George Weasley.',
      },
      visual: { art: 'kenneth-towler', tint: 'orange' },
    },
    // Books: Angelina tells Harry about the trial. Films: not in the fifth.
    {
      id: 'vicky-frobisher',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 107,
      untold: NOT_SHOWN.untold,
      name: { en: 'Vicky Frobisher', it: 'Vicky Frobisher' },
      summary: {
        en: 'A Gryffindor student who belongs to the Charms Club.',
        it: 'Una studentessa di Grifondoro che fa parte del Club di Incantesimi.',
      },
      visual: { art: 'vicky-frobisher', tint: 'magenta' },
    },
    // Books: Angelina tells Harry about the trial (quoted). Films: not in the fifth.
    {
      id: 'geoffrey-hooper',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 107,
      untold: NOT_SHOWN.untold,
      name: { en: 'Geoffrey Hooper', it: 'Geoffrey Hooper' },
      summary: {
        en: 'A Gryffindor student who, according to Angelina Johnson, is always complaining.',
        it: 'Uno studente di Grifondoro che, secondo Angelina Johnson, si lamenta sempre.',
      },
      visual: { art: 'geoffrey-hooper', tint: 'sand' },
    },
    // Books: the newspaper says that she resigned in protest; Harry sees her at the exams. Films: only in a newspaper on screen in the fifth, a prop, so no naming.
    {
      id: 'griselda-marchbanks',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 109,
      untold: NOT_SHOWN.untold,
      name: { en: 'Griselda Marchbanks', it: 'Griselda Marchbanks' },
      summary: {
        en: 'An elderly witch who supports Albus Dumbledore.',
        it: 'Un’anziana strega che sostiene Albus Silente.',
      },
      visual: { art: 'griselda-marchbanks', tint: 'violet' },
    },
    // Books: one of three Ravenclaw boys at the meeting. Films: in the fifth, which never says his name.
    {
      id: 'michael-corner',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 110,
      untold: NOT_SHOWN.untold,
      name: { en: 'Michael Corner', it: 'Michael Corner' },
      summary: {
        en: 'A student of Ravenclaw.',
        it: 'Uno studente di Corvonero.',
      },
      visual: { art: 'michael-corner', tint: 'cyan' },
    },
    // Books: he gives his name when Ron asks who he is (quoted). Films: in the fifth, which never says his name.
    {
      id: 'zacharias-smith',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 110,
      untold: NOT_SHOWN.untold,
      name: { en: 'Zacharias Smith', it: 'Zacharias Smith' },
      summary: {
        en: 'A Hufflepuff student who often doubts what Harry says.',
        it: 'Uno studente di Tassorosso che spesso dubita di quello che dice Harry.',
      },
      visual: { art: 'zacharias-smith', tint: 'acid' },
    },
    // Books: Cho calls her by her first name; the surname comes at 121. Films: only on the signed list in the fifth, which nobody reads out.
    {
      id: 'marietta-edgecombe',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 112,
      untold: NOT_SHOWN.untold,
      name: { en: 'Marietta', it: 'Marietta' },
      summary: {
        en: 'A Ravenclaw student, and a friend of Cho Chang.',
        it: 'Una studentessa di Corvonero, amica di Cho Chang.',
      },
      visual: { art: 'marietta-edgecombe', tint: 'pink' },
    },
    // Books: Dobby tells Harry about it (quoted). Films: in the fifth Neville finds the door, and Hermione names the room.
    {
      id: 'room-of-requirement',
      kind: 'place',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 112,
      revealedAtFilm: 5,
      untold: NOT_SHOWN.untold,
      name: { en: 'Room of Requirement', it: 'Stanza delle Necessità' },
      summary: {
        en: 'A hidden room at Hogwarts that appears only to those who really need it.',
        it: 'Una stanza nascosta di Hogwarts che appare solo a chi ne ha davvero bisogno.',
      },
      visual: { art: 'room-of-requirement', tint: 'ice' },
    },
    // Books: his tapestry marks the place on the seventh floor (quoted). Films: no naming found.
    {
      id: 'barnabas-the-barmy',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 112,
      untold: NOT_SHOWN.untold,
      name: { en: 'Barnabas the Barmy', it: 'Barnaba il Babbeo' },
      summary: {
        en: 'A wizard who tried to teach trolls to dance ballet.',
        it: 'Un mago che cercò di insegnare la danza classica ai troll.',
      },
      visual: { art: 'barnabas-the-barmy', tint: 'green' },
    },
    // Books: Angelina tells Harry about the new Beaters. Films: not in the fifth.
    {
      id: 'andrew-kirke',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 115,
      untold: NOT_SHOWN.untold,
      name: { en: 'Andrew Kirke', it: 'Andrew Kirke' },
      summary: {
        en: 'A Gryffindor Beater in Harry’s fifth year.',
        it: 'Un Battitore di Grifondoro al quinto anno di Harry.',
      },
      visual: { art: 'andrew-kirke', tint: 'flamingo' },
    },
    // Books: Angelina tells Harry about the new Beaters. Films: not in the fifth.
    {
      id: 'jack-sloper',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 115,
      untold: NOT_SHOWN.untold,
      name: { en: 'Jack Sloper', it: 'Jack Sloper' },
      summary: {
        en: 'A Gryffindor Beater in Harry’s fifth year, next to Andrew Kirke.',
        it: 'Un Battitore di Grifondoro al quinto anno di Harry, accanto ad Andrew Kirke.',
      },
      visual: { art: 'jack-sloper', tint: 'ocher' },
    },
    // Books: Harry’s date with Cho. Films: not in the fifth.
    {
      id: 'madam-puddifoot',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 119,
      untold: NOT_SHOWN.untold,
      name: { en: 'Madam Puddifoot', it: 'Madama Piediburro' },
      summary: {
        en: 'The owner of a tea shop in Hogsmeade.',
        it: 'La proprietaria di una sala da tè di Hogsmeade.',
      },
      visual: { art: 'madam-puddifoot', tint: 'wine' },
    },
    // Books: Cho says its name on the way (quoted). Films: not in the fifth.
    {
      id: 'madam-puddifoots-tea-shop',
      kind: 'place',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 119,
      untold: NOT_SHOWN.untold,
      name: {
        en: 'Madam Puddifoot’s Tea Shop',
        it: 'Sala da tè di Madama Piediburro',
      },
      summary: {
        en: 'A small tea shop in Hogsmeade, popular with couples.',
        it: 'Una piccola sala da tè di Hogsmeade, frequentata dalle coppie.',
      },
      visual: { art: 'madam-puddifoots-tea-shop', tint: 'pink' },
    },
    // Books: Ginny talks about him after the match. Films: not in the fifth.
    {
      id: 'summerby',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 120,
      untold: NOT_SHOWN.untold,
      name: { en: 'Summerby', it: 'Summerby' },
      summary: {
        en: 'A Hufflepuff student who plays Quidditch as a Seeker.',
        it: 'Uno studente di Tassorosso che gioca a Quidditch come Cercatore.',
      },
      visual: { art: 'summerby', tint: 'yellow' },
    },
    // Books: Firenze’s first lesson. Films: not in the fifth.
    {
      id: 'classroom-eleven',
      kind: 'place',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 121,
      untold: NOT_SHOWN.untold,
      name: { en: 'Classroom eleven', it: 'Aula undici' },
      summary: {
        en: 'A classroom on the ground floor of Hogwarts, on the other side of the entrance from the Great Hall.',
        it: 'Un’aula al piano terra di Hogwarts, dal lato dell’ingresso opposto alla Sala Grande.',
      },
      visual: { art: 'classroom-eleven', tint: 'green' },
    },
    // Books: the match at 124; Ron talks about saving his shot (quoted). Films: not in the fifth.
    {
      id: 'bradley',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 124,
      untold: NOT_SHOWN.untold,
      name: { en: 'Bradley', it: 'Bradley' },
      summary: {
        en: 'A Ravenclaw student who plays Quidditch as a Chaser.',
        it: 'Uno studente di Corvonero che gioca a Quidditch come Cacciatore.',
      },
      visual: { art: 'bradley', tint: 'azure' },
    },
    // Books: Ron tells how he saved the shot. Films: not in the fifth.
    {
      id: 'chambers',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 125,
      untold: NOT_SHOWN.untold,
      name: { en: 'Chambers', it: 'Chambers' },
      summary: {
        en: 'A Chaser in the Ravenclaw Quidditch team.',
        it: 'Gioca nella squadra di Quidditch di Corvonero.',
      },
      visual: { art: 'chambers', tint: 'lavender' },
    },
    // Books: he offers it for twelve Galleons, and Hermione pours it away. Films: not in the fifth.
    {
      id: 'eddie-carmichael',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 125,
      untold: NOT_SHOWN.untold,
      name: { en: 'Eddie Carmichael', it: 'Eddie Carmichael' },
      summary: {
        en: 'A Ravenclaw student, one year above Harry.',
        it: 'Uno studente di Corvonero, un anno più avanti di Harry.',
      },
      visual: { art: 'eddie-carmichael', tint: 'teal' },
    },
    // Books: the students prepare for the exams; he is named again at 126. Films: not in the fifth.
    {
      id: 'harold-dingle',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 125,
      untold: NOT_SHOWN.untold,
      name: { en: 'Harold Dingle', it: 'Harold Dingle' },
      summary: {
        en: 'A Hogwarts student who sells things to the others around exam time.',
        it: 'Uno studente di Hogwarts che nel periodo degli esami vende cose agli altri.',
      },
      visual: { art: 'harold-dingle', tint: 'orange' },
    },
    // Books: one of four names called for the exam. Films: not in the fifth.
    {
      id: 'daphne-greengrass',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 125,
      untold: NOT_SHOWN.untold,
      name: { en: 'Daphne Greengrass', it: 'Daphne Greengrass' },
      summary: {
        en: 'A Hogwarts student in the same year as Harry.',
        it: 'Una studentessa di Hogwarts dello stesso anno di Harry.',
      },
      visual: { art: 'daphne-greengrass', tint: 'magenta' },
    },
    // Books: he examines Harry in several subjects. Films: not in the fifth.
    {
      id: 'professor-tofty',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 125,
      untold: NOT_SHOWN.untold,
      name: { en: 'Professor Tofty', it: 'Professor Tofty' },
      summary: {
        en: 'An elderly wizard who examines the students of Hogwarts.',
        it: 'Un anziano mago che esamina gli studenti di Hogwarts.',
      },
      visual: { art: 'professor-tofty', tint: 'ice' },
    },
    // Books: in a memory that Harry sees (quoted). Not the Stebbins of chapter 80. Films: no naming found.
    {
      id: 'stebbins-snapes-year',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 122,
      untold: NOT_SHOWN.untold,
      name: {
        en: 'Stebbins, in James’s year',
        it: 'Stebbins, dell’anno di James',
      },
      summary: {
        en: 'Someone who was at Hogwarts in the same year as James Potter.',
        it: 'Una persona che era a Hogwarts nello stesso anno di James Potter.',
      },
      visual: { art: 'stebbins-snapes-year', tint: 'sand' },
    },
  ],
  dossiers: {
    'anthony-goldstein': {
      chronicle: orderOfThePhoenixChronicles['anthony-goldstein'],
      relationships: phoenixHogwartsRelationships['anthony-goldstein'],
      role: { en: 'Ravenclaw prefect', it: 'Prefetto di Corvonero' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 104,
          value: { en: 'Ravenclaw', it: 'Corvonero' },
        },
        {
          ...NOT_SHOWN,
          chapter: 112,
          value: {
            en: 'Ravenclaw, and Dumbledore’s Army',
            it: 'Corvonero ed Esercito di Silente',
          },
        },
      ],
      log: {
        en: 'Hermione comes back from the prefects’ carriage and names him with Padma Patil.',
        it: 'Hermione torna dalla carrozza dei prefetti e fa il suo nome insieme a quello di Padma Patil.',
      },
      status: [{ ...NOT_SHOWN, chapter: 104, value: 'alive' }],
    },
    'euan-abercrombie': {
      chronicle: orderOfThePhoenixChronicles['euan-abercrombie'],
      relationships: phoenixHogwartsRelationships['euan-abercrombie'],
      role: { en: 'Hogwarts student', it: 'Studente di Hogwarts' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 105,
          value: { en: 'Gryffindor', it: 'Grifondoro' },
        },
      ],
      log: {
        en: 'He is the first new student to be Sorted. His big ears stop the hat from falling over his face.',
        it: 'È il primo nuovo studente a essere smistato. Le orecchie sporgenti fermano il cappello, che gli sta largo.',
      },
      status: [{ ...NOT_SHOWN, chapter: 105, value: 'alive' }],
    },
    'rose-zeller': {
      chronicle: orderOfThePhoenixChronicles['rose-zeller'],
      relationships: phoenixHogwartsRelationships['rose-zeller'],
      role: { en: 'Hogwarts student', it: 'Studentessa di Hogwarts' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 105,
          value: { en: 'Hufflepuff', it: 'Tassorosso' },
        },
      ],
      log: {
        en: 'She is the last new student to be Sorted that evening.',
        it: 'È l’ultima nuova studentessa a essere smistata quella sera.',
      },
      status: [{ ...NOT_SHOWN, chapter: 105, value: 'alive' }],
    },
    'patricia-stimpson': {
      chronicle: orderOfThePhoenixChronicles['patricia-stimpson'],
      relationships: phoenixHogwartsRelationships['patricia-stimpson'],
      role: { en: 'Hogwarts student', it: 'Studentessa di Hogwarts' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 106,
          value: { en: 'Hogwarts', it: 'Hogwarts' },
        },
      ],
      log: {
        en: 'George remembers that she kept feeling faint before the O.W.L. exams.',
        it: 'George ricorda che prima degli esami dei G.U.F.O. si sentiva sempre svenire.',
      },
      status: [{ ...NOT_SHOWN, chapter: 106, value: 'alive' }],
    },
    'kenneth-towler': {
      chronicle: orderOfThePhoenixChronicles['kenneth-towler'],
      relationships: phoenixHogwartsRelationships['kenneth-towler'],
      role: { en: 'Hogwarts student', it: 'Studente di Hogwarts' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 106,
          value: { en: 'Hogwarts', it: 'Hogwarts' },
        },
      ],
      log: {
        en: 'He came out in boils before his exams, because Fred had put a powder in his pyjamas.',
        it: 'Prima degli esami si riempì di bolle, perché Fred gli aveva messo una polvere nel pigiama.',
      },
      status: [{ ...NOT_SHOWN, chapter: 106, value: 'alive' }],
    },
    'vicky-frobisher': {
      chronicle: orderOfThePhoenixChronicles['vicky-frobisher'],
      relationships: phoenixHogwartsRelationships['vicky-frobisher'],
      role: { en: 'Hogwarts student', it: 'Studentessa di Hogwarts' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 107,
          value: { en: 'Gryffindor', it: 'Grifondoro' },
        },
      ],
      log: {
        en: 'She flies better than Ron at the Keeper trial, but says that her club would come before Quidditch.',
        it: 'Alla prova per il Portiere vola meglio di Ron, ma dice che il suo club verrebbe prima del Quidditch.',
      },
      status: [{ ...NOT_SHOWN, chapter: 107, value: 'alive' }],
    },
    'geoffrey-hooper': {
      chronicle: orderOfThePhoenixChronicles['geoffrey-hooper'],
      relationships: phoenixHogwartsRelationships['geoffrey-hooper'],
      role: { en: 'Hogwarts student', it: 'Studente di Hogwarts' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 107,
          value: { en: 'Gryffindor', it: 'Grifondoro' },
        },
      ],
      log: {
        en: 'He flies better than Ron at the Keeper trial, but Angelina does not want him in the team.',
        it: 'Alla prova per il Portiere vola meglio di Ron, ma Angelina non lo vuole in squadra.',
      },
      status: [{ ...NOT_SHOWN, chapter: 107, value: 'alive' }],
    },
    'griselda-marchbanks': {
      chronicle: orderOfThePhoenixChronicles['griselda-marchbanks'],
      relationships: phoenixHogwartsRelationships['griselda-marchbanks'],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 109,
          value: {
            en: 'Former member of the Wizengamot',
            it: 'Ex membro del Wizengamot',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 125,
          value: {
            en: 'Head of the O.W.L. examiners',
            it: 'A capo degli esaminatori dei G.U.F.O.',
          },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 109,
          value: { en: 'None known', it: 'Nessuna nota' },
        },
        {
          ...NOT_SHOWN,
          chapter: 125,
          value: {
            en: 'Wizarding Examinations Authority',
            it: 'Commissione Magica d’Esame',
          },
        },
      ],
      log: {
        en: 'The Daily Prophet writes about her, one of the oldest members of the Wizengamot until she left it.',
        it: 'La Gazzetta del Profeta scrive di lei, che era tra i membri più anziani del Wizengamot prima di lasciarlo.',
      },
      status: [{ ...NOT_SHOWN, chapter: 109, value: 'alive' }],
    },
    'michael-corner': {
      chronicle: orderOfThePhoenixChronicles['michael-corner'],
      relationships: [
        ...phoenixHogwartsRelationships['michael-corner'],
        ...princeReturningLaterRelationships['michael-corner'],
      ],
      role: { en: 'Hogwarts student', it: 'Studente di Hogwarts' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 110,
          value: { en: 'Ravenclaw', it: 'Corvonero' },
        },
        {
          ...NOT_SHOWN,
          chapter: 112,
          value: {
            en: 'Ravenclaw, and Dumbledore’s Army',
            it: 'Corvonero ed Esercito di Silente',
          },
        },
      ],
      log: {
        en: 'He comes to the meeting at the Hog’s Head with Anthony Goldstein and Terry Boot.',
        it: 'Va alla riunione alla Testa di Porco con Anthony Goldstein e Terry Boot.',
      },
      status: [{ ...NOT_SHOWN, chapter: 110, value: 'alive' }],
    },
    'zacharias-smith': {
      chronicle: orderOfThePhoenixChronicles['zacharias-smith'],
      relationships: [
        ...phoenixHogwartsRelationships['zacharias-smith'],
        ...princeReturningLaterRelationships['zacharias-smith'],
      ],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 110,
          value: { en: 'Hogwarts student', it: 'Studente di Hogwarts' },
        },
        {
          ...NOT_SHOWN,
          chapter: 146,
          value: {
            en: 'Hufflepuff student and Quidditch commentator',
            it: 'Studente di Tassorosso e commentatore di Quidditch',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 151,
          value: { en: 'Hufflepuff student', it: 'Studente di Tassorosso' },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 110,
          value: { en: 'Hufflepuff', it: 'Tassorosso' },
        },
        {
          ...NOT_SHOWN,
          chapter: 112,
          value: {
            en: 'Hufflepuff, and Dumbledore’s Army',
            it: 'Tassorosso ed Esercito di Silente',
          },
        },
      ],
      log: {
        en: 'At the Hog’s Head he says that Dumbledore never told them exactly how Cedric Diggory died.',
        it: 'Alla Testa di Porco dice che Silente non ha mai spiegato come è morto di preciso Cedric Diggory.',
      },
      status: [{ ...NOT_SHOWN, chapter: 110, value: 'alive' }],
    },
    'marietta-edgecombe': {
      chronicle: orderOfThePhoenixChronicles['marietta-edgecombe'],
      relationships: [
        ...phoenixHogwartsRelationships['marietta-edgecombe'],
        ...princeReturningLaterRelationships['marietta-edgecombe'],
      ],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 112,
          value: { en: 'Hogwarts student', it: 'Studentessa di Hogwarts' },
        },
        {
          ...NOT_SHOWN,
          chapter: 121,
          value: {
            en: 'Student who told Dolores Umbridge about Dumbledore’s Army',
            it: 'Studentessa che ha rivelato a Dolores Umbridge l’Esercito di Silente',
          },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 112,
          value: {
            en: 'Ravenclaw, and Dumbledore’s Army',
            it: 'Corvonero ed Esercito di Silente',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 121,
          value: { en: 'Ravenclaw', it: 'Corvonero' },
        },
      ],
      log: {
        en: 'Cho sets fire to her sleeve by accident in the first lesson of Dumbledore’s Army.',
        it: 'Cho le dà fuoco alla manica per sbaglio nella prima lezione dell’Esercito di Silente.',
      },
      status: [{ ...NOT_SHOWN, chapter: 112, value: 'alive' }],
      epithet: [
        {
          ...NOT_SHOWN,
          chapter: 121,
          value: { en: 'Marietta Edgecombe', it: 'Marietta Edgecombe' },
        },
      ],
    },
    'barnabas-the-barmy': {
      chronicle: orderOfThePhoenixChronicles['barnabas-the-barmy'],
      relationships: phoenixHogwartsRelationships['barnabas-the-barmy'],
      role: {
        en: 'Wizard shown on a Hogwarts tapestry',
        it: 'Mago raffigurato su un arazzo di Hogwarts',
      },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 112,
          value: { en: 'None known', it: 'Nessuna nota' },
        },
      ],
      log: {
        en: 'The door of the secret room appears opposite the tapestry that shows him with the trolls.',
        it: 'La porta della stanza segreta appare di fronte all’arazzo che lo mostra con i troll.',
      },
      status: [{ ...NOT_SHOWN, chapter: 112, value: 'unknown' }],
    },
    'andrew-kirke': {
      chronicle: orderOfThePhoenixChronicles['andrew-kirke'],
      relationships: [
        ...phoenixHogwartsRelationships['andrew-kirke'],
        ...princeReturningLaterRelationships['andrew-kirke'],
      ],
      role: REPLACED_BEATER_ROLE,
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 115,
          value: { en: 'Gryffindor', it: 'Grifondoro' },
        },
      ],
      log: {
        en: 'Angelina picks him because Fred and George may no longer play.',
        it: 'Angelina lo sceglie perché Fred e George non possono più giocare.',
      },
      status: [{ ...NOT_SHOWN, chapter: 115, value: 'alive' }],
    },
    'jack-sloper': {
      chronicle: orderOfThePhoenixChronicles['jack-sloper'],
      relationships: [
        ...phoenixHogwartsRelationships['jack-sloper'],
        ...princeReturningLaterRelationships['jack-sloper'],
      ],
      role: REPLACED_BEATER_ROLE,
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 115,
          value: { en: 'Gryffindor', it: 'Grifondoro' },
        },
      ],
      log: {
        en: 'Angelina is not impressed by his trial, but the others were worse.',
        it: 'La sua prova non convince Angelina, ma gli altri erano peggio.',
      },
      status: [{ ...NOT_SHOWN, chapter: 115, value: 'alive' }],
    },
    'madam-puddifoot': {
      chronicle: orderOfThePhoenixChronicles['madam-puddifoot'],
      relationships: phoenixHogwartsRelationships['madam-puddifoot'],
      role: { en: 'Owner of a tea shop', it: 'Proprietaria di una sala da tè' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 119,
          value: {
            en: 'Madam Puddifoot’s Tea Shop',
            it: 'Sala da tè di Madama Piediburro',
          },
        },
      ],
      log: {
        en: 'She serves coffee to Harry and Cho on Valentine’s Day.',
        it: 'Serve il caffè a Harry e Cho il giorno di San Valentino.',
      },
      status: [{ ...NOT_SHOWN, chapter: 119, value: 'alive' }],
    },
    'summerby': {
      chronicle: orderOfThePhoenixChronicles.summerby,
      relationships: phoenixHogwartsRelationships.summerby,
      role: { en: 'Hufflepuff Seeker', it: 'Cercatore di Tassorosso' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 120,
          value: { en: 'Hufflepuff', it: 'Tassorosso' },
        },
      ],
      log: {
        en: 'Ginny catches the Snitch before him. She says that he had a cold and sneezed.',
        it: 'Ginny prende il Boccino prima di lui. Dice che aveva il raffreddore e ha starnutito.',
      },
      status: [{ ...NOT_SHOWN, chapter: 120, value: 'alive' }],
    },
    'bradley': {
      chronicle: orderOfThePhoenixChronicles.bradley,
      relationships: phoenixHogwartsRelationships.bradley,
      role: { en: 'Ravenclaw Chaser', it: 'Cacciatore di Corvonero' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 124,
          value: { en: 'Ravenclaw', it: 'Corvonero' },
        },
      ],
      log: {
        en: 'He plays against Gryffindor in the last match of the year.',
        it: 'Gioca contro Grifondoro nell’ultima partita dell’anno.',
      },
      status: [{ ...NOT_SHOWN, chapter: 124, value: 'alive' }],
    },
    'chambers': {
      chronicle: orderOfThePhoenixChronicles.chambers,
      relationships: phoenixHogwartsRelationships.chambers,
      role: { en: 'Ravenclaw Chaser', it: 'Cacciatore di Corvonero' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 125,
          value: { en: 'Ravenclaw', it: 'Corvonero' },
        },
      ],
      log: {
        en: 'In the last match of the year, Ron stops a shot by Chambers.',
        it: 'Nell’ultima partita dell’anno Ron para un tiro di Chambers.',
      },
      status: [{ ...NOT_SHOWN, chapter: 125, value: 'alive' }],
    },
    'eddie-carmichael': {
      chronicle: orderOfThePhoenixChronicles['eddie-carmichael'],
      relationships: phoenixHogwartsRelationships['eddie-carmichael'],
      role: { en: 'Hogwarts student', it: 'Studente di Hogwarts' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 125,
          value: { en: 'Ravenclaw', it: 'Corvonero' },
        },
      ],
      log: {
        en: 'Before the exams he tries to sell Harry and Ron a potion that he says helps the brain.',
        it: 'Prima degli esami cerca di vendere a Harry e Ron una pozione che, secondo lui, aiuta il cervello.',
      },
      status: [{ ...NOT_SHOWN, chapter: 125, value: 'alive' }],
    },
    'harold-dingle': {
      chronicle: orderOfThePhoenixChronicles['harold-dingle'],
      relationships: phoenixHogwartsRelationships['harold-dingle'],
      role: { en: 'Hogwarts student', it: 'Studente di Hogwarts' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 125,
          value: { en: 'Hogwarts', it: 'Hogwarts' },
        },
      ],
      log: {
        en: 'He sells a powder as dragon claw. It is really dried Doxy droppings, and Hermione takes it away.',
        it: 'Vende una polvere come artiglio di drago. In realtà è sterco di Doxy essiccato, e Hermione la sequestra.',
      },
      status: [{ ...NOT_SHOWN, chapter: 125, value: 'alive' }],
    },
    'daphne-greengrass': {
      chronicle: orderOfThePhoenixChronicles['daphne-greengrass'],
      relationships: phoenixHogwartsRelationships['daphne-greengrass'],
      role: { en: 'Hogwarts student', it: 'Studentessa di Hogwarts' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 125,
          value: { en: 'Hogwarts', it: 'Hogwarts' },
        },
      ],
      log: {
        en: 'She is called to the practical Charms exam together with Hermione.',
        it: 'Viene chiamata all’esame pratico di Incantesimi insieme a Hermione.',
      },
      status: [{ ...NOT_SHOWN, chapter: 125, value: 'alive' }],
    },
    'professor-tofty': {
      chronicle: orderOfThePhoenixChronicles['professor-tofty'],
      relationships: phoenixHogwartsRelationships['professor-tofty'],
      role: { en: 'O.W.L. examiner', it: 'Esaminatore dei G.U.F.O.' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 125,
          value: {
            en: 'Wizarding Examinations Authority',
            it: 'Commissione Magica d’Esame',
          },
        },
      ],
      log: {
        en: 'He asks Harry to conjure a Patronus for an extra point.',
        it: 'Chiede a Harry di evocare un Patronus per un punto in più.',
      },
      status: [{ ...NOT_SHOWN, chapter: 125, value: 'alive' }],
    },
    'stebbins-snapes-year': {
      chronicle: orderOfThePhoenixChronicles['stebbins-snapes-year'],
      relationships: phoenixHogwartsRelationships['stebbins-snapes-year'],
      role: {
        en: 'Hogwarts student in James Potter’s time',
        it: 'A Hogwarts negli anni di James Potter',
      },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 122,
          value: { en: 'None known', it: 'Nessuna nota' },
        },
      ],
      log: {
        en: 'At the end of an exam, Professor Flitwick tells Stebbins to put the quill down.',
        it: 'Alla fine di un esame il professor Vitious dice a Stebbins di posare la penna.',
      },
      status: [{ ...NOT_SHOWN, chapter: 122, value: 'unknown' }],
    },
  },
}

export const ORDER_OF_THE_PHOENIX_HOGWARTS_PLACES: Record<
  string,
  PlaceDossier<PotterVocabulary>
> = {
  'room-of-requirement': {
    form: 'room',
    region: 'school-grounds',
    landmark: {
      en: 'The door that appears in the wall',
      it: 'La porta che appare nel muro',
    },
    log: {
      en: 'Dumbledore’s Army chooses it for its secret lessons.',
      it: 'L’Esercito di Silente la sceglie per le sue lezioni segrete.',
    },
    filedHere: ['marietta-edgecombe'],
  },
  'madam-puddifoots-tea-shop': {
    form: 'shop',
    region: 'hogsmeade-area',
    landmark: { en: 'The small round tables', it: 'I tavolini rotondi' },
    log: {
      en: 'Cho takes Harry there on Valentine’s Day.',
      it: 'Cho ci porta Harry il giorno di San Valentino.',
    },
    filedHere: ['madam-puddifoot'],
  },
  'classroom-eleven': {
    form: 'classroom',
    region: 'school-grounds',
    landmark: {
      en: 'The trees that grow out of the floor',
      it: 'Gli alberi che crescono dal pavimento',
    },
    log: {
      en: 'It now looks like a clearing in a forest, and Firenze teaches Divination there.',
      it: 'Ora sembra la radura di una foresta, e Fiorenzo ci insegna Divinazione.',
    },
    filedHere: [],
  },
}
