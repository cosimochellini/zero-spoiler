import type { Medium } from '~/lib/progress/spoiler'

import type { StoryStep } from './harryPotterStories'

/**
 * What #2745 adds to the stories of `HARRY_POTTER_STORIES` and
 * `SECOND_STORIES`, by the count each story opens at in each medium. Change a
 * row only with its scene.
 */
export const THIRD_STORIES: Record<string, Record<Medium, StoryStep[]>> = {
  'tom-the-barman': {
    chapter: [
      [5, 'A customer everyone knows'],
      [38, 'A room above the pub'],
    ],
    episode: [[2, 'A customer everyone knows']],
    film: [
      [1, 'A customer everyone knows'],
      [3, 'A room above the pub'],
    ],
  },
  'trevor': {
    chapter: [
      [6, 'Lost on the train'],
      [42, 'A potion tested on a toad'],
    ],
    episode: [[2, 'Lost on the train']],
    film: [[1, 'Lost on the train']],
  },
  'sirius-black': {
    chapter: [
      [1, 'A borrowed motorbike'],
      [38, 'The first to get out'],
      [43, 'The portrait in shreds'],
      [45, 'The godfather'],
      [48, 'A knife in the dark'],
      [52, 'The man behind the door'],
      [54, 'Twelve years of waiting'],
      [55, 'A different home'],
      [56, 'Two fugitives in the sky'],
      [57, 'Who sent the broom'],
    ],
    episode: [],
    film: [
      [3, 'The first to get out'],
      [3, 'The portrait in shreds'],
      [3, 'The godfather'],
      [3, 'The man behind the door'],
      [3, 'Twelve years of waiting'],
      [3, 'A different home'],
      [3, 'Two fugitives in the sky'],
      [3, 'Who sent the broom'],
    ],
  },
  'aunt-marge': {
    chapter: [
      [3, 'A postcard from Marge'],
      [37, 'Too much hot air'],
    ],
    episode: [],
    film: [
      [1, 'A postcard from Marge'],
      [3, 'Too much hot air'],
    ],
  },
  'bathilda-bagshot': {
    chapter: [
      [5, 'The book on the past'],
      [36, 'A tickle from the flames'],
    ],
    episode: [],
    film: [],
  },
  'wendelin-the-weird': {
    chapter: [[36, 'A tickle from the flames']],
    episode: [],
    film: [],
  },
  'arthur-weasley': {
    chapter: [
      [36, 'A prize spent in Egypt'],
      [40, 'A warning before the train'],
    ],
    episode: [],
    film: [[3, 'A warning before the train']],
  },
  'colonel-fubster': {
    chapter: [[37, 'The dogs that stay at home']],
    episode: [],
    film: [],
  },
  'vernon-dursley': {
    chapter: [
      [37, 'The form nobody signs'],
      [57, 'A letter from a godfather'],
    ],
    episode: [],
    film: [[3, 'The form nobody signs']],
  },
  'harry-potter': {
    chapter: [
      [37, 'Too much hot air'],
      [40, 'The cold on the train'],
      [44, 'The fall in the storm'],
      [45, 'The godfather'],
      [46, 'A present with no card'],
      [47, 'A spell made of happiness'],
      [50, 'The Cup at last'],
      [54, 'The life Harry spares'],
      [56, 'The one on the other bank'],
      [57, 'A letter from a godfather'],
    ],
    episode: [],
    film: [
      [3, 'Too much hot air'],
      [3, 'The cold on the train'],
      [3, 'The fall in the storm'],
      [3, 'The godfather'],
      [3, 'A spell made of happiness'],
      [3, 'The life Harry spares'],
      [3, 'The one on the other bank'],
    ],
  },
  'ripper': {
    chapter: [[37, 'The favourite dog']],
    episode: [],
    film: [[3, 'The favourite dog']],
  },
  'madam-marsh': {
    chapter: [[38, 'A passenger who feels sick']],
    episode: [],
    film: [],
  },
  'stan-shunpike': {
    chapter: [[38, 'All aboard at night']],
    episode: [],
    film: [[3, 'All aboard at night']],
  },
  'ernie-prang': {
    chapter: [[38, 'All aboard at night']],
    episode: [],
    film: [[3, 'All aboard at night']],
  },
  'cornelius-fudge': {
    chapter: [
      [38, 'The Minister is waiting'],
      [45, 'A story told in the pub'],
    ],
    episode: [],
    film: [
      [3, 'The Minister is waiting'],
      [3, 'A story told in the pub'],
    ],
  },
  'florean-fortescue': {
    chapter: [[39, 'Homework with ice cream']],
    episode: [],
    film: [],
  },
  'cassandra-vablatsky': {
    chapter: [[39, 'A book about the future']],
    episode: [],
    film: [],
  },
  'hermione-granger': {
    chapter: [
      [39, 'The cat nobody wanted'],
      [44, 'A lesson with another teacher'],
      [46, 'A present with no card'],
      [50, 'The blow nobody expected'],
      [52, 'What Hermione had worked out'],
      [56, 'The secret of her timetable'],
    ],
    episode: [],
    film: [
      [3, 'A lesson with another teacher'],
      [3, 'The blow nobody expected'],
      [3, 'What Hermione had worked out'],
      [3, 'The secret of her timetable'],
    ],
  },
  'crookshanks': {
    chapter: [
      [39, 'A cat after a rat'],
      [52, 'The cat and the black dog'],
      [54, 'The cat who knew'],
      [57, 'A test for the new owl'],
    ],
    episode: [],
    film: [[3, 'A cat after a rat']],
  },
  'scabbers': {
    chapter: [
      [39, 'A cat after a rat'],
      [47, 'The empty bed'],
      [51, 'Alive after all'],
      [54, 'The missing toe'],
    ],
    episode: [],
    film: [
      [3, 'A cat after a rat'],
      [3, 'Alive after all'],
      [3, 'The missing toe'],
    ],
  },
  'remus-lupin': {
    chapter: [
      [40, 'The man asleep by the window'],
      [42, 'What scares Neville'],
      [47, 'A spell made of happiness'],
      [49, 'A parchment with bad manners'],
      [52, 'What Hermione had worked out'],
      [53, 'Three friends who did not leave'],
      [55, 'The clouds move away'],
      [57, 'A case already packed'],
    ],
    episode: [],
    film: [
      [3, 'The man asleep by the window'],
      [3, 'What scares Neville'],
      [3, 'A spell made of happiness'],
      [3, 'A parchment with bad manners'],
      [3, 'What Hermione had worked out'],
      [3, 'The clouds move away'],
      [3, 'A case already packed'],
    ],
  },
  'dementors': {
    chapter: [
      [40, 'The cold on the train'],
      [44, 'The fall in the storm'],
      [54, 'The picture in the newspaper'],
      [55, 'Around the lake'],
    ],
    episode: [],
    film: [
      [3, 'The cold on the train'],
      [3, 'The fall in the storm'],
      [3, 'Around the lake'],
    ],
  },
  'albus-dumbledore': {
    chapter: [
      [40, 'The speech to the school'],
      [44, 'A night in the Great Hall'],
      [56, 'A hint to Hermione'],
      [57, 'A debt that will count'],
    ],
    episode: [],
    film: [
      [3, 'The speech to the school'],
      [3, 'A night in the Great Hall'],
      [3, 'A hint to Hermione'],
    ],
  },
  'professor-kettleburn': {
    chapter: [[40, 'The limbs he has left']],
    episode: [],
    film: [[3, 'The limbs he has left']],
  },
  'sybill-trelawney': {
    chapter: [
      [41, 'The dog in the teacup'],
      [50, 'A pupil walks out'],
      [51, 'A voice that is not hers'],
      [57, 'Right for once'],
    ],
    episode: [],
    film: [
      [3, 'The dog in the teacup'],
      [3, 'A pupil walks out'],
      [3, 'A voice that is not hers'],
    ],
  },
  'sir-cadogan': {
    chapter: [
      [41, 'A quest in the corridors'],
      [44, 'Nobody else wanted the job'],
      [48, 'The man with the list'],
    ],
    episode: [],
    film: [],
  },
  'bilius': {
    chapter: [[41, 'The uncle who saw the Grim']],
    episode: [],
    film: [],
  },
  'buckbeak': {
    chapter: [
      [41, 'A bow before the ride'],
      [46, 'A letter about the hippogriff'],
      [49, 'The sentence'],
      [51, 'The evening of the axe'],
      [56, 'Two fugitives in the sky'],
    ],
    episode: [],
    film: [
      [3, 'A bow before the ride'],
      [3, 'The sentence'],
      [3, 'The evening of the axe'],
      [3, 'Two fugitives in the sky'],
    ],
  },
  'rubeus-hagrid': {
    chapter: [
      [41, 'The teacher’s first lesson'],
      [46, 'A letter about the hippogriff'],
      [51, 'The evening of the axe'],
    ],
    episode: [],
    film: [
      [3, 'The teacher’s first lesson'],
      [3, 'The evening of the axe'],
    ],
  },
  'draco-malfoy': {
    chapter: [
      [41, 'The teacher’s first lesson'],
      [48, 'Hoods in the stands'],
      [50, 'The blow nobody expected'],
    ],
    episode: [],
    film: [
      [3, 'The teacher’s first lesson'],
      [3, 'The blow nobody expected'],
    ],
  },
  'severus-snape': {
    chapter: [
      [42, 'A potion tested on a toad'],
      [44, 'A lesson with another teacher'],
      [49, 'A parchment with bad manners'],
      [53, 'A cruel joke'],
      [54, 'Revenge cut short'],
      [57, 'A secret let slip'],
    ],
    episode: [],
    film: [
      [3, 'A lesson with another teacher'],
      [3, 'A parchment with bad manners'],
      [3, 'Revenge cut short'],
    ],
  },
  'neville-longbottom': {
    chapter: [
      [42, 'What scares Neville'],
      [49, 'The list he lost'],
    ],
    episode: [],
    film: [[3, 'What scares Neville']],
  },
  'binky': { chapter: [[43, 'A letter from home']], episode: [], film: [] },
  'lavender-brown': {
    chapter: [[43, 'A letter from home']],
    episode: [],
    film: [],
  },
  'parvati-patil': {
    chapter: [[43, 'A letter from home']],
    episode: [],
    film: [],
  },
  'fat-lady': {
    chapter: [[43, 'The portrait in shreds']],
    episode: [],
    film: [[3, 'The portrait in shreds']],
  },
  'percy-weasley': {
    chapter: [[44, 'The Head Boy on duty']],
    episode: [],
    film: [],
  },
  'cedric-diggory': {
    chapter: [[44, 'The boy who asked for a rematch']],
    episode: [],
    film: [],
  },
  'davey-gudgeon': {
    chapter: [[45, 'A game with a tree']],
    episode: [],
    film: [],
  },
  'fred-weasley': {
    chapter: [[45, 'An old piece of parchment']],
    episode: [],
    film: [[3, 'An old piece of parchment']],
  },
  'george-weasley': {
    chapter: [[45, 'An old piece of parchment']],
    episode: [],
    film: [[3, 'An old piece of parchment']],
  },
  'minerva-mcgonagall': {
    chapter: [
      [45, 'A story told in the pub'],
      [46, 'A present with no card'],
    ],
    episode: [],
    film: [[3, 'A story told in the pub']],
  },
  'madam-rosmerta': {
    chapter: [[45, 'A story told in the pub']],
    episode: [],
    film: [[3, 'A story told in the pub']],
  },
  'peter-pettigrew': {
    chapter: [
      [45, 'Only a finger'],
      [54, 'The missing toe'],
      [55, 'The clouds move away'],
    ],
    episode: [],
    film: [
      [3, 'Only a finger'],
      [3, 'The missing toe'],
      [3, 'The clouds move away'],
    ],
  },
  'james-potter': {
    chapter: [
      [45, 'A secret left with a friend'],
      [53, 'A cruel joke'],
      [54, 'The friend nobody suspected'],
      [56, 'The shape of the silver light'],
    ],
    episode: [],
    film: [],
  },
  'lily-potter': {
    chapter: [
      [45, 'A secret left with a friend'],
      [54, 'The friend nobody suspected'],
    ],
    episode: [],
    film: [],
  },
  'derek': {
    chapter: [[46, 'Lunch with the headmaster']],
    episode: [],
    film: [],
  },
  'professor-vector': {
    chapter: [[47, 'A lesson Hermione cannot have had']],
    episode: [],
    film: [],
  },
  'ron-weasley': {
    chapter: [
      [47, 'The empty bed'],
      [48, 'A knife in the dark'],
      [52, 'Under the tree'],
      [57, 'A test for the new owl'],
    ],
    episode: [],
    film: [[3, 'Under the tree']],
  },
  'cho-chang': { chapter: [[48, 'Ravenclaw’s match']], episode: [], film: [] },
  'roger-davies': {
    chapter: [[48, 'Ravenclaw’s match']],
    episode: [],
    film: [],
  },
  'crabbe': { chapter: [[48, 'Hoods in the stands']], episode: [], film: [] },
  'goyle': { chapter: [[48, 'Hoods in the stands']], episode: [], film: [] },
  'marcus-flint': {
    chapter: [[48, 'Hoods in the stands']],
    episode: [],
    film: [],
  },
  'warrington': {
    chapter: [[50, 'Chasers who do not play fair']],
    episode: [],
    film: [],
  },
  'montague': {
    chapter: [[50, 'Chasers who do not play fair']],
    episode: [],
    film: [],
  },
  'derrick': { chapter: [[50, 'Two clubs in the air']], episode: [], film: [] },
  'bole': { chapter: [[50, 'Two clubs in the air']], episode: [], film: [] },
  'oliver-wood': { chapter: [[50, 'The Cup at last']], episode: [], film: [] },
  'macnair': {
    chapter: [[51, 'The evening of the axe']],
    episode: [],
    film: [[3, 'The evening of the axe']],
  },
}
