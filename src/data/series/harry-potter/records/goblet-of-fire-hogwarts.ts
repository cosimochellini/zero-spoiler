import type { PlaceDossier } from '~/data/types'

import { gobletHogwartsRelationships } from './goblet-of-fire-hogwarts.relationships'
import { gobletOfFireChronicles } from './goblet-of-fire.chronicle'
import { princeReturningLaterRelationships } from './half-blood-prince-returning-later.relationships'
import { phoenixReturningLaterRelationships } from './order-of-the-phoenix-returning-later.relationships'
import { orderOfThePhoenixChronicles } from './order-of-the-phoenix.chronicle'
import { NOT_SHOWN, type PotterSaga, type PotterVocabulary } from './saga'

/**
 * The students, staff and rooms of Hogwarts in the fourth story (#2785):
 * book 4 is chapters 58 to 94, and the show has not told it. Gates and what is
 * still open: docs/content-provenance/harry-potter-fourth-story.md.
 */
export const gobletOfFireHogwarts: Pick<PotterSaga, 'dossiers' | 'entries'> = {
  entries: [
    // Books: Ron explains the name in his bedroom. The owl arrives at chapter 57, still without one. Films: not in the fourth.
    {
      id: 'pigwidgeon',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 62,
      untold: NOT_SHOWN.untold,
      name: { en: 'Pigwidgeon', it: 'Leotordo' },
      summary: {
        en: 'The tiny, excitable owl that belongs to Ron Weasley.',
        it: 'Il gufo minuscolo e agitato di Ron Weasley.',
      },
      visual: { art: 'pigwidgeon', tint: 'ice' },
    },
    // Books: Harry meets her before the World Cup final. Films: not in the fourth.
    {
      id: 'winky',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 65,
      untold: NOT_SHOWN.untold,
      name: { en: 'Winky', it: 'Winky' },
      summary: {
        en: 'A house-elf who is afraid of heights.',
        it: 'Un’elfa domestica che ha paura dell’altezza.',
      },
      visual: { art: 'winky', tint: 'sand' },
    },
    // Books: Colin tells Harry that his brother Dennis is starting. Films: not in the fourth.
    {
      id: 'dennis-creevey',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 69,
      untold: NOT_SHOWN.untold,
      name: { en: 'Dennis Creevey', it: 'Dennis Canon' },
      summary: {
        en: 'The younger brother of Colin Creevey.',
        it: 'Il fratello minore di Colin Canon.',
      },
      visual: { art: 'dennis-creevey', tint: 'orange' },
    },
    // Books: Professor McGonagall calls him at the Sorting. Films: not in the fourth.
    {
      id: 'stewart-ackerley',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 69,
      untold: NOT_SHOWN.untold,
      name: { en: 'Stewart Ackerley', it: 'Stewart Ackerley' },
      summary: {
        en: 'A Ravenclaw student, three years below Harry.',
        it: 'Uno studente di Corvonero, tre anni più indietro di Harry.',
      },
      visual: { art: 'stewart-ackerley', tint: 'blue' },
    },
    // Books: Professor McGonagall calls him at the Sorting. Films: not in the fourth.
    {
      id: 'malcolm-baddock',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 69,
      untold: NOT_SHOWN.untold,
      name: { en: 'Malcolm Baddock', it: 'Malcolm Baddock' },
      summary: {
        en: 'A Slytherin student, three years below Harry.',
        it: 'Uno studente di Serpeverde, tre anni più indietro di Harry.',
      },
      visual: { art: 'malcolm-baddock', tint: 'green' },
    },
    // Books: Professor McGonagall calls her at the Sorting. Films: not in the fourth.
    {
      id: 'eleanor-branstone',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 69,
      untold: NOT_SHOWN.untold,
      name: { en: 'Eleanor Branstone', it: 'Eleanor Branstone' },
      summary: {
        en: 'A Hufflepuff student, three years below Harry.',
        it: 'Una studentessa di Tassorosso, tre anni più indietro di Harry.',
      },
      visual: { art: 'eleanor-branstone', tint: 'yellow' },
    },
    // Books: Professor McGonagall calls him at the Sorting (quoted). Films: not in the fourth.
    {
      id: 'owen-cauldwell',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 69,
      untold: NOT_SHOWN.untold,
      name: { en: 'Owen Cauldwell', it: 'Owen Cauldwell' },
      summary: {
        en: 'A Hufflepuff student, three years below Harry.',
        it: 'Uno studente di Tassorosso, tre anni più indietro di Harry.',
      },
      visual: { art: 'owen-cauldwell', tint: 'ocher' },
    },
    // Books: Professor McGonagall calls her at the Sorting. Films: not in the fourth.
    {
      id: 'emma-dobbs',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 69,
      untold: NOT_SHOWN.untold,
      name: { en: 'Emma Dobbs', it: 'Emma Dobbs' },
      summary: {
        en: 'A Hogwarts student, three years below Harry.',
        it: 'Una studentessa di Hogwarts, tre anni più indietro di Harry.',
      },
      visual: { art: 'emma-dobbs', tint: 'lavender' },
    },
    // Books: Professor McGonagall calls her at the Sorting. Films: not in the fourth.
    {
      id: 'laura-madley',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 69,
      untold: NOT_SHOWN.untold,
      name: { en: 'Laura Madley', it: 'Laura Madley' },
      summary: {
        en: 'A Hufflepuff student, three years below Harry.',
        it: 'Una studentessa di Tassorosso, tre anni più indietro di Harry.',
      },
      visual: { art: 'laura-madley', tint: 'pink' },
    },
    // Books: Professor McGonagall calls her at the Sorting (quoted). Films: not in the fourth.
    {
      id: 'natalie-mcdonald',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 69,
      untold: NOT_SHOWN.untold,
      name: { en: 'Natalie McDonald', it: 'Natalie McDonald' },
      summary: {
        en: 'A Gryffindor student, three years below Harry.',
        it: 'Una studentessa di Grifondoro, tre anni più indietro di Harry.',
      },
      visual: { art: 'natalie-mcdonald', tint: 'red' },
    },
    // Books: Professor McGonagall calls him at the Sorting. Films: not in the fourth.
    {
      id: 'graham-pritchard',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 69,
      untold: NOT_SHOWN.untold,
      name: { en: 'Graham Pritchard', it: 'Graham Pritchard' },
      summary: {
        en: 'A Slytherin student, three years below Harry.',
        it: 'Uno studente di Serpeverde, tre anni più indietro di Harry.',
      },
      visual: { art: 'graham-pritchard', tint: 'teal' },
    },
    // Books: Professor McGonagall calls her at the Sorting. Films: not in the fourth.
    {
      id: 'orla-quirke',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 69,
      untold: NOT_SHOWN.untold,
      name: { en: 'Orla Quirke', it: 'Orla Quirke' },
      summary: {
        en: 'A Ravenclaw student, three years below Harry.',
        it: 'Una studentessa di Corvonero, tre anni più indietro di Harry.',
      },
      visual: { art: 'orla-quirke', tint: 'azure' },
    },
    // Books: Professor McGonagall calls him at the Sorting. Films: not in the fourth.
    {
      id: 'kevin-whitby',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 69,
      untold: NOT_SHOWN.untold,
      name: { en: 'Kevin Whitby', it: 'Kevin Whitby' },
      summary: {
        en: 'A Hufflepuff student, three years below Harry.',
        it: 'Uno studente di Tassorosso, tre anni più indietro di Harry.',
      },
      visual: { art: 'kevin-whitby', tint: 'acid' },
    },
    // Books: Hannah Abbott talks about her. Films: Ron jokes about her at the dance lesson in the fourth (quoted).
    {
      id: 'eloise-midgen',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 70,
      revealedAtFilm: 4,
      untold: NOT_SHOWN.untold,
      name: { en: 'Eloise Midgen', it: 'Eloise Midgen' },
      summary: {
        en: 'A girl whose looks other Hogwarts pupils talk about.',
        it: 'Una ragazza del cui aspetto parlano gli altri studenti di Hogwarts.',
      },
      visual: { art: 'eloise-midgen', tint: 'magenta' },
    },
    // Books: Dumbledore names him to Fred and George. Films: not in the fourth.
    {
      id: 'summers',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 73,
      untold: NOT_SHOWN.untold,
      name: { en: 'Summers', it: 'Summers' },
      summary: {
        en: 'A Hufflepuff student who tries to enter the Triwizard Tournament, though he is too young.',
        it: 'Uno studente di Tassorosso che cerca di iscriversi al Torneo Tremaghi, anche se è troppo giovane.',
      },
      visual: { art: 'summers', tint: 'cyan' },
    },
    // Books: the Fat Lady says her name to Harry. Films: not in the fourth.
    {
      id: 'violet',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 74,
      untold: NOT_SHOWN.untold,
      name: { en: 'Violet', it: 'Violet' },
      summary: {
        en: 'A witch in a painting at Hogwarts, and a friend of the Fat Lady.',
        it: 'Una strega in un quadro di Hogwarts, amica della Signora Grassa.',
      },
      visual: { art: 'violet', tint: 'violet' },
    },
    // Books: the first visit. Films: not in the fourth. A plain description, not a name anyone says.
    {
      id: 'hogwarts-kitchens',
      kind: 'place',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 78,
      untold: NOT_SHOWN.untold,
      name: { en: 'The Hogwarts kitchens', it: 'Le cucine di Hogwarts' },
      summary: {
        en: 'The kitchens under the Great Hall, where house-elves cook for the whole school.',
        it: 'Le cucine sotto la Sala Grande, dove gli elfi domestici preparano da mangiare per tutta la scuola.',
      },
      visual: { art: 'hogwarts-kitchens', tint: 'sand' },
    },
    // Books: Harry finds partners for himself and Ron; she is in Ravenclaw. Films: in the cast of the fourth, which shows her in Gryffindor.
    {
      id: 'padma-patil',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 79,
      revealedAtFilm: 4,
      untold: NOT_SHOWN.untold,
      name: { en: 'Padma Patil', it: 'Padma Patil' },
      summary: {
        en: 'Parvati Patil’s twin sister.',
        it: 'La sorella gemella di Calì Patil.',
      },
      visual: { art: 'padma-patil', tint: 'teal' },
    },
    // Books: a rumour before the ball. Films: a band plays in the fourth, which leaves it without a name.
    {
      id: 'weird-sisters',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 79,
      untold: NOT_SHOWN.untold,
      name: { en: 'The Weird Sisters', it: 'Le Sorelle Stravagarie' },
      summary: {
        en: 'A very popular band among witches and wizards.',
        it: 'Un gruppo musicale molto amato da streghe e maghi.',
      },
      visual: { art: 'weird-sisters', tint: 'lavender' },
    },
    // Books: Snape says his name in the garden. Films: only in a scene cut from the fourth.
    {
      id: 'stebbins',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 80,
      untold: NOT_SHOWN.untold,
      name: { en: 'Stebbins', it: 'Stebbins' },
      summary: {
        en: 'A Hogwarts student who spends the Yule Ball with Fawcett, a girl from the school.',
        it: 'Uno studente di Hogwarts che passa il Ballo del Ceppo con Fawcett, una ragazza della scuola.',
      },
      visual: { art: 'stebbins', tint: 'green' },
    },
    // Books: Cedric names it after the Yule Ball (quoted). Films: he tells Harry about it in the fourth.
    {
      id: 'prefects-bathroom',
      kind: 'place',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 80,
      revealedAtFilm: 4,
      untold: NOT_SHOWN.untold,
      name: { en: 'Prefects’ bathroom', it: 'Bagno dei Prefetti' },
      summary: {
        en: 'A Hogwarts bathroom reserved for the prefects.',
        it: 'Un bagno di Hogwarts riservato ai prefetti.',
      },
      visual: { art: 'prefects-bathroom', tint: 'azure' },
    },
    // Books: in the article that Harry, Ron and Hermione read. Films: no naming found in the fourth.
    {
      id: 'fridwulfa',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 81,
      untold: NOT_SHOWN.untold,
      name: { en: 'Fridwulfa', it: 'Fridwulfa' },
      summary: {
        en: 'A giantess, and the mother of Rubeus Hagrid.',
        it: 'Una gigantessa, madre di Rubeus Hagrid.',
      },
      visual: { art: 'fridwulfa', tint: 'orange' },
    },
    // Books: she gives her name at the start of the lesson (quoted). Films: in the cast of the fifth, seen among the teachers.
    {
      id: 'professor-grubbly-plank',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 81,
      revealedAtFilm: 5,
      untold: NOT_SHOWN.untold,
      name: { en: 'Professor Grubbly-Plank', it: 'Professoressa Caporal' },
      summary: {
        en: 'An elderly witch who has taught at Hogwarts.',
        it: 'Un’anziana strega che ha insegnato a Hogwarts.',
      },
      visual: { art: 'professor-grubbly-plank', tint: 'blue' },
    },
    // Books: the meeting with Sirius. Films: not in the fourth. A plain description, not a name anyone says.
    {
      id: 'cave-above-hogsmeade',
      kind: 'place',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 84,
      untold: NOT_SHOWN.untold,
      name: { en: 'Cave above Hogsmeade', it: 'Grotta sopra Hogsmeade' },
      summary: {
        en: 'A cave in the mountain above the village.',
        it: 'Una grotta nella montagna sopra il villaggio.',
      },
      visual: { art: 'cave-above-hogsmeade', tint: 'wine' },
    },
    // Books: Bertha names her in a memory. Films: not in the fourth.
    {
      id: 'florence',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 87,
      untold: NOT_SHOWN.untold,
      name: { en: 'Florence', it: 'Florence' },
      summary: {
        en: 'A girl who was at Hogwarts at the same time as Bertha Jorkins.',
        it: 'Una ragazza che era a Hogwarts negli stessi anni di Bertha Jorkins.',
      },
      visual: { art: 'florence', tint: 'pink' },
    },
    // Books: the families visit before the third task. Films: not in the fourth.
    {
      id: 'mrs-diggory',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 88,
      untold: NOT_SHOWN.untold,
      name: { en: 'Mrs Diggory', it: 'Signora Diggory' },
      summary: {
        en: 'The wife of Amos Diggory and the mother of Cedric.',
        it: 'La moglie di Amos Diggory e la madre di Cedric.',
      },
      visual: { art: 'mrs-diggory', tint: 'yellow' },
    },
    // Books: Mrs Weasley says his name to Harry and Bill (quoted). Films: not in the fourth.
    {
      id: 'apollyon-pringle',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 88,
      untold: NOT_SHOWN.untold,
      name: { en: 'Apollyon Pringle', it: 'Apollyon Pringle' },
      summary: {
        en: 'The caretaker of Hogwarts when Molly and Arthur Weasley were students.',
        it: 'Il custode di Hogwarts quando Molly e Arthur Weasley erano studenti.',
      },
      visual: { art: 'apollyon-pringle', tint: 'ice' },
    },
    // Books: Mrs Weasley remembers him on her visit. Films: not in the fourth.
    {
      id: 'ogg',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 88,
      untold: NOT_SHOWN.untold,
      name: { en: 'Ogg', it: 'Ogg' },
      summary: {
        en: 'The gamekeeper of Hogwarts before Hagrid.',
        it: 'Il guardiacaccia di Hogwarts prima di Hagrid.',
      },
      visual: { art: 'ogg', tint: 'acid' },
    },
  ],
  dossiers: {
    'pigwidgeon': {
      chronicle: gobletOfFireChronicles.pigwidgeon,
      relationships: gobletHogwartsRelationships.pigwidgeon,
      role: { en: 'Ron’s owl', it: 'Gufo di Ron' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 62,
          value: { en: 'Ron Weasley', it: 'Ron Weasley' },
        },
      ],
      log: {
        en: 'Ginny chose his name. Ron tried to change it, but the owl answers to no other.',
        it: 'Il nome lo ha scelto Ginny. Ron ha provato a cambiarlo, ma il gufo non risponde a nessun altro.',
      },
      status: [{ ...NOT_SHOWN, chapter: 62, value: 'alive' }],
    },
    'winky': {
      chronicle: [
        ...gobletOfFireChronicles.winky,
        ...orderOfThePhoenixChronicles.winky,
      ],
      relationships: gobletHogwartsRelationships.winky,
      role: [
        {
          ...NOT_SHOWN,
          chapter: 65,
          value: {
            en: 'Mr Crouch’s house-elf',
            it: 'Elfa domestica del signor Crouch',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 66,
          value: {
            en: 'House-elf dismissed by Mr Crouch',
            it: 'Elfa domestica licenziata dal signor Crouch',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 78,
          value: {
            en: 'House-elf in the Hogwarts kitchens',
            it: 'Elfa domestica nelle cucine di Hogwarts',
          },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 65,
          value: { en: 'The Crouch family', it: 'Famiglia Crouch' },
        },
        {
          ...NOT_SHOWN,
          chapter: 66,
          value: { en: 'None known', it: 'Nessuna nota' },
        },
        {
          ...NOT_SHOWN,
          chapter: 78,
          value: { en: 'Hogwarts', it: 'Hogwarts' },
        },
      ],
      log: {
        en: 'She keeps a seat for her master high up in the stadium, with her hands over her eyes.',
        it: 'Tiene il posto al suo padrone in cima allo stadio, con le mani sugli occhi.',
      },
      status: [{ ...NOT_SHOWN, chapter: 65, value: 'alive' }],
    },
    'dennis-creevey': {
      chronicle: [
        ...gobletOfFireChronicles['dennis-creevey'],
        ...orderOfThePhoenixChronicles['dennis-creevey'],
      ],
      relationships: [
        ...gobletHogwartsRelationships['dennis-creevey'],
        ...phoenixReturningLaterRelationships['dennis-creevey'],
      ],
      role: { en: 'Hogwarts student', it: 'Studente di Hogwarts' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 69,
          value: { en: 'Gryffindor', it: 'Grifondoro' },
        },
        {
          ...NOT_SHOWN,
          chapter: 112,
          factions: ['gryffindor'],
          value: {
            en: 'Gryffindor, and Dumbledore’s Army',
            it: 'Grifondoro ed Esercito di Silente',
          },
        },
      ],
      log: {
        en: 'He falls in the lake on his way to the castle, and is delighted about it.',
        it: 'Cade nel lago mentre va al castello, e ne è felicissimo.',
      },
      status: [{ ...NOT_SHOWN, chapter: 69, value: 'alive' }],
    },
    'stewart-ackerley': {
      chronicle: gobletOfFireChronicles['stewart-ackerley'],
      relationships: gobletHogwartsRelationships['stewart-ackerley'],
      role: { en: 'Hogwarts student', it: 'Studente di Hogwarts' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 69,
          value: { en: 'Ravenclaw', it: 'Corvonero' },
        },
      ],
      log: {
        en: 'He trembles with nerves when he is called to the Sorting Hat.',
        it: 'Trema per l’agitazione quando lo chiamano al Cappello Parlante.',
      },
      status: [{ ...NOT_SHOWN, chapter: 69, value: 'alive' }],
    },
    'malcolm-baddock': {
      chronicle: gobletOfFireChronicles['malcolm-baddock'],
      relationships: gobletHogwartsRelationships['malcolm-baddock'],
      role: { en: 'Hogwarts student', it: 'Studente di Hogwarts' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 69,
          value: { en: 'Slytherin', it: 'Serpeverde' },
        },
      ],
      log: {
        en: 'Draco Malfoy applauds when he joins the Slytherin table. Fred and George hiss.',
        it: 'Draco Malfoy applaude quando si unisce al tavolo di Serpeverde. Fred e George fischiano.',
      },
      status: [{ ...NOT_SHOWN, chapter: 69, value: 'alive' }],
    },
    'eleanor-branstone': {
      chronicle: gobletOfFireChronicles['eleanor-branstone'],
      relationships: gobletHogwartsRelationships['eleanor-branstone'],
      role: { en: 'Hogwarts student', it: 'Studentessa di Hogwarts' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 69,
          value: { en: 'Hufflepuff', it: 'Tassorosso' },
        },
      ],
      log: {
        en: 'The Sorting Hat puts her in Hufflepuff, the house of Cedric Diggory.',
        it: 'Il Cappello Parlante la manda a Tassorosso, la casa di Cedric Diggory.',
      },
      status: [{ ...NOT_SHOWN, chapter: 69, value: 'alive' }],
    },
    'owen-cauldwell': {
      chronicle: gobletOfFireChronicles['owen-cauldwell'],
      relationships: gobletHogwartsRelationships['owen-cauldwell'],
      role: { en: 'Hogwarts student', it: 'Studente di Hogwarts' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 69,
          value: { en: 'Hufflepuff', it: 'Tassorosso' },
        },
      ],
      log: {
        en: 'Professor McGonagall calls his name, and the Sorting Hat shouts “Hufflepuff”.',
        it: 'La professoressa McGranitt dice il suo nome, e il Cappello Parlante grida “Tassorosso”.',
      },
      status: [{ ...NOT_SHOWN, chapter: 69, value: 'alive' }],
    },
    'emma-dobbs': {
      chronicle: gobletOfFireChronicles['emma-dobbs'],
      relationships: gobletHogwartsRelationships['emma-dobbs'],
      role: { en: 'Hogwarts student', it: 'Studentessa di Hogwarts' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 69,
          value: { en: 'Hogwarts', it: 'Hogwarts' },
        },
      ],
      log: {
        en: 'She is called to the Sorting Hat with the other new pupils.',
        it: 'Viene chiamata al Cappello Parlante con gli altri nuovi studenti.',
      },
      status: [{ ...NOT_SHOWN, chapter: 69, value: 'alive' }],
    },
    'laura-madley': {
      chronicle: gobletOfFireChronicles['laura-madley'],
      relationships: gobletHogwartsRelationships['laura-madley'],
      role: { en: 'Hogwarts student', it: 'Studentessa di Hogwarts' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 69,
          value: { en: 'Hufflepuff', it: 'Tassorosso' },
        },
      ],
      log: {
        en: 'She joins the same house as Eleanor Branstone, at the same Sorting.',
        it: 'Va nella stessa casa di Eleanor Branstone, allo stesso Smistamento.',
      },
      status: [{ ...NOT_SHOWN, chapter: 69, value: 'alive' }],
    },
    'natalie-mcdonald': {
      chronicle: gobletOfFireChronicles['natalie-mcdonald'],
      relationships: gobletHogwartsRelationships['natalie-mcdonald'],
      role: { en: 'Hogwarts student', it: 'Studentessa di Hogwarts' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 69,
          value: { en: 'Gryffindor', it: 'Grifondoro' },
        },
      ],
      log: {
        en: 'Nearly Headless Nick applauds when she joins the Gryffindor table.',
        it: 'Nick-Quasi-Senza-Testa applaude quando si unisce al tavolo di Grifondoro.',
      },
      status: [{ ...NOT_SHOWN, chapter: 69, value: 'alive' }],
    },
    'graham-pritchard': {
      chronicle: gobletOfFireChronicles['graham-pritchard'],
      relationships: gobletHogwartsRelationships['graham-pritchard'],
      role: { en: 'Hogwarts student', it: 'Studente di Hogwarts' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 69,
          value: { en: 'Slytherin', it: 'Serpeverde' },
        },
      ],
      log: {
        en: 'The Sorting Hat puts him in Slytherin, like Malcolm Baddock.',
        it: 'Il Cappello Parlante lo manda a Serpeverde, come Malcolm Baddock.',
      },
      status: [{ ...NOT_SHOWN, chapter: 69, value: 'alive' }],
    },
    'orla-quirke': {
      chronicle: gobletOfFireChronicles['orla-quirke'],
      relationships: gobletHogwartsRelationships['orla-quirke'],
      role: { en: 'Hogwarts student', it: 'Studentessa di Hogwarts' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 69,
          value: { en: 'Ravenclaw', it: 'Corvonero' },
        },
      ],
      log: {
        en: 'The Sorting Hat puts her in Ravenclaw, like Stewart Ackerley.',
        it: 'Il Cappello Parlante la manda a Corvonero, come Stewart Ackerley.',
      },
      status: [{ ...NOT_SHOWN, chapter: 69, value: 'alive' }],
    },
    'kevin-whitby': {
      chronicle: gobletOfFireChronicles['kevin-whitby'],
      relationships: gobletHogwartsRelationships['kevin-whitby'],
      role: { en: 'Hogwarts student', it: 'Studente di Hogwarts' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 69,
          value: { en: 'Hufflepuff', it: 'Tassorosso' },
        },
      ],
      log: {
        en: 'He is the last new student to be Sorted that evening.',
        it: 'È l’ultimo nuovo studente a essere smistato quella sera.',
      },
      status: [{ ...NOT_SHOWN, chapter: 69, value: 'alive' }],
    },
    'eloise-midgen': {
      chronicle: gobletOfFireChronicles['eloise-midgen'],
      relationships: [
        ...gobletHogwartsRelationships['eloise-midgen'],
        ...princeReturningLaterRelationships['eloise-midgen'],
      ],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 70,
          film: 4,
          value: { en: 'Hogwarts student', it: 'Studentessa di Hogwarts' },
        },
        {
          ...NOT_SHOWN,
          chapter: 143,
          value: {
            en: 'Former Hogwarts student',
            it: 'Ex studentessa di Hogwarts',
          },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 70,
          film: 4,
          value: { en: 'Hogwarts', it: 'Hogwarts' },
        },
        {
          ...NOT_SHOWN,
          chapter: 143,
          value: {
            en: 'None. Her father took her away from Hogwarts',
            it: 'Nessuna. Il padre l’ha portata via da Hogwarts',
          },
        },
      ],
      log: {
        en: 'Another student says that she tried to remove her spots with a curse.',
        it: 'Una compagna racconta che ha provato a togliersi i brufoli con una maledizione.',
      },
      status: [{ ...NOT_SHOWN, chapter: 70, film: 4, value: 'alive' }],
    },
    'summers': {
      chronicle: gobletOfFireChronicles.summers,
      relationships: gobletHogwartsRelationships.summers,
      role: { en: 'Hogwarts student', it: 'Studente di Hogwarts' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 73,
          value: { en: 'Hufflepuff', it: 'Tassorosso' },
        },
      ],
      log: {
        en: 'He tries to cross the Age Line around the goblet, and grows a long white beard.',
        it: 'Prova a superare la Linea dell’Età intorno al calice, e gli cresce una lunga barba bianca.',
      },
      status: [{ ...NOT_SHOWN, chapter: 73, value: 'alive' }],
    },
    'violet': {
      chronicle: gobletOfFireChronicles.violet,
      relationships: gobletHogwartsRelationships.violet,
      role: { en: 'Witch in a painting', it: 'Strega in un quadro' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 74,
          value: { en: 'Hogwarts', it: 'Hogwarts' },
        },
      ],
      log: {
        en: 'She tells the Fat Lady about the fourth champion before Harry gets back to his tower.',
        it: 'Racconta alla Signora Grassa del quarto campione prima che Harry torni alla sua torre.',
      },
      status: [{ ...NOT_SHOWN, chapter: 74, value: 'unknown' }],
    },
    'padma-patil': {
      chronicle: [
        ...gobletOfFireChronicles['padma-patil'],
        ...orderOfThePhoenixChronicles['padma-patil'],
      ],
      relationships: [
        ...gobletHogwartsRelationships['padma-patil'],
        ...phoenixReturningLaterRelationships['padma-patil'],
        ...princeReturningLaterRelationships['padma-patil'],
      ],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 79,
          film: 4,
          value: { en: 'Hogwarts student', it: 'Studentessa di Hogwarts' },
        },
        {
          ...NOT_SHOWN,
          chapter: 104,
          value: { en: 'Ravenclaw prefect', it: 'Prefetta di Corvonero' },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 79,
          film: 4,
          value: { en: 'Hogwarts', it: 'Hogwarts' },
        },
        {
          ...NOT_SHOWN,
          chapter: 104,
          factions: ['ravenclaw'],
          value: { en: 'Ravenclaw', it: 'Corvonero' },
        },
        {
          ...NOT_SHOWN,
          chapter: 112,
          factions: ['ravenclaw'],
          value: {
            en: 'Ravenclaw, and Dumbledore’s Army',
            it: 'Corvonero ed Esercito di Silente',
          },
        },
      ],
      log: {
        en: 'She agrees to go to the Yule Ball with Ron.',
        it: 'Accetta di andare al Ballo del Ceppo con Ron.',
      },
      status: [{ ...NOT_SHOWN, chapter: 79, film: 4, value: 'alive' }],
    },
    'weird-sisters': {
      chronicle: gobletOfFireChronicles['weird-sisters'],
      relationships: gobletHogwartsRelationships['weird-sisters'],
      role: { en: 'Band', it: 'Gruppo musicale' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 79,
          value: { en: 'None known', it: 'Nessuna nota' },
        },
      ],
      log: {
        en: 'Students say that Dumbledore has booked them for the Yule Ball.',
        it: 'Gli studenti dicono che Silente li ha ingaggiati per il Ballo del Ceppo.',
      },
      status: [{ ...NOT_SHOWN, chapter: 79, value: 'alive' }],
    },
    'stebbins': {
      chronicle: gobletOfFireChronicles.stebbins,
      relationships: gobletHogwartsRelationships.stebbins,
      role: { en: 'Hogwarts student', it: 'Studente di Hogwarts' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 80,
          value: { en: 'Hogwarts', it: 'Hogwarts' },
        },
      ],
      log: {
        en: 'Snape finds the two of them in the rose bushes and takes ten points from each.',
        it: 'Piton trova i due tra i cespugli di rose e toglie dieci punti a ciascuno.',
      },
      status: [{ ...NOT_SHOWN, chapter: 80, value: 'alive' }],
    },
    'fridwulfa': {
      chronicle: gobletOfFireChronicles.fridwulfa,
      relationships: gobletHogwartsRelationships.fridwulfa,
      role: {
        en: 'Giantess, Hagrid’s mother',
        it: 'Gigantessa, madre di Hagrid',
      },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 81,
          value: { en: 'The giants', it: 'I giganti' },
        },
      ],
      log: {
        en: 'Rita Skeeter names her in a newspaper article about Hagrid.',
        it: 'Rita Skeeter fa il suo nome in un articolo di giornale su Hagrid.',
      },
      status: [{ ...NOT_SHOWN, chapter: 81, value: 'unknown' }],
    },
    'professor-grubbly-plank': {
      chronicle: [
        ...gobletOfFireChronicles['professor-grubbly-plank'],
        ...orderOfThePhoenixChronicles['professor-grubbly-plank'],
      ],
      relationships: [
        ...gobletHogwartsRelationships['professor-grubbly-plank'],
        ...phoenixReturningLaterRelationships['professor-grubbly-plank'],
      ],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 81,
          film: 5,
          value: { en: 'Hogwarts teacher', it: 'Insegnante di Hogwarts' },
        },
        {
          ...NOT_SHOWN,
          chapter: 81,
          value: {
            en: 'Substitute Care of Magical Creatures teacher',
            it: 'Supplente di Cura delle Creature Magiche',
          },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 81,
          film: 5,
          value: { en: 'Hogwarts', it: 'Hogwarts' },
        },
      ],
      log: {
        en: 'At Hogwarts she is called Professor.',
        it: 'A Hogwarts la chiamano professoressa.',
      },
      status: [{ ...NOT_SHOWN, chapter: 81, film: 5, value: 'alive' }],
    },
    'florence': {
      chronicle: gobletOfFireChronicles.florence,
      relationships: gobletHogwartsRelationships.florence,
      role: { en: 'Former Hogwarts student', it: 'Ex studentessa di Hogwarts' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 87,
          value: { en: 'None known', it: 'Nessuna nota' },
        },
      ],
      log: {
        en: 'In Dumbledore’s Pensieve, a young Bertha says that she saw a boy kissing her.',
        it: 'Nel Pensatoio di Silente, una giovane Bertha dice di aver visto un ragazzo che la baciava.',
      },
      status: [{ ...NOT_SHOWN, chapter: 87, value: 'unknown' }],
    },
    'mrs-diggory': {
      chronicle: gobletOfFireChronicles['mrs-diggory'],
      relationships: gobletHogwartsRelationships['mrs-diggory'],
      role: { en: 'Cedric’s mother', it: 'Madre di Cedric' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 88,
          value: { en: 'The Diggory family', it: 'Famiglia Diggory' },
        },
      ],
      log: {
        en: 'She lays a hand on her husband’s arm to stop him from arguing with Mrs Weasley.',
        it: 'Posa una mano sul braccio del marito per non farlo litigare con la signora Weasley.',
      },
      status: [{ ...NOT_SHOWN, chapter: 88, value: 'alive' }],
    },
    'apollyon-pringle': {
      chronicle: gobletOfFireChronicles['apollyon-pringle'],
      relationships: gobletHogwartsRelationships['apollyon-pringle'],
      role: {
        en: 'Former caretaker of Hogwarts',
        it: 'Ex custode di Hogwarts',
      },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 88,
          value: { en: 'None known', it: 'Nessuna nota' },
        },
      ],
      log: {
        en: 'Mrs Weasley says that he once caught Arthur, who still has the marks of the punishment.',
        it: 'La signora Weasley racconta che una volta sorprese Arthur, che porta ancora i segni della punizione.',
      },
      status: [{ ...NOT_SHOWN, chapter: 88, value: 'unknown' }],
    },
    'ogg': {
      chronicle: gobletOfFireChronicles.ogg,
      relationships: gobletHogwartsRelationships.ogg,
      role: {
        en: 'Former gamekeeper of Hogwarts',
        it: 'Ex guardiacaccia di Hogwarts',
      },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 88,
          value: { en: 'None known', it: 'Nessuna nota' },
        },
      ],
      log: {
        en: 'Mrs Weasley talks about him at length when she visits Harry at Hogwarts.',
        it: 'La signora Weasley parla a lungo di lui quando va a trovare Harry a Hogwarts.',
      },
      status: [{ ...NOT_SHOWN, chapter: 88, value: 'unknown' }],
    },
  },
}

export const GOBLET_OF_FIRE_HOGWARTS_PLACES: Record<
  string,
  PlaceDossier<PotterVocabulary>
> = {
  'hogwarts-kitchens': {
    form: 'kitchen',
    region: 'school-grounds',
    landmark: {
      en: 'The great brick fireplace',
      it: 'Il grande camino di mattoni',
    },
    log: {
      en: 'Harry, Ron and Hermione visit them and find Dobby at work.',
      it: 'Harry, Ron e Hermione ci vanno e trovano Dobby al lavoro.',
    },
    filedHere: [],
  },
  'prefects-bathroom': {
    form: 'bathroom',
    region: 'school-grounds',
    landmark: {
      en: 'The door on the fifth floor',
      it: 'La porta al quinto piano',
    },
    log: {
      en: 'Cedric tells Harry to go there with his golden egg.',
      it: 'Cedric dice a Harry di andarci con il suo uovo d’oro.',
    },
    filedHere: [],
  },
  'cave-above-hogsmeade': {
    form: 'cave',
    region: 'hogsmeade-area',
    landmark: {
      en: 'The mountain above the village',
      it: 'La montagna sopra il villaggio',
    },
    log: {
      en: 'Sirius, who is hiding there with Buckbeak, leads Harry, Ron and Hermione to it.',
      it: 'Sirius, che ci si nasconde con Fierobecco, ci porta Harry, Ron e Hermione.',
    },
    filedHere: [],
  },
}
