import type { Medium } from '~/lib/progress/spoiler'

import type { StoryStep } from './harryPotterStories'

/** Fred and George share every story of this part. */
const TWINS: Record<Medium, StoryStep[]> = {
  chapter: [
    [98, 'Ears on a string'],
    [99, 'Seventeen at last'],
    [100, 'Sweets for boring lessons'],
    [107, 'Volunteers for a test'],
    [113, 'The last word'],
    [116, 'Why they cannot go'],
    [122, 'Her first day as headmistress'],
    [123, 'The best way to leave school'],
  ],
  episode: [],
  film: [
    [5, 'Seventeen at last'],
    [5, 'The best way to leave school'],
  ],
}

/**
 * What #2825 adds to the stories of `HARRY_POTTER_STORIES`,
 * `SECOND_STORIES`, `THIRD_STORIES` and `FOURTH_STORIES`, by the count each story opens at in each medium. Change a
 * row only with its scene.
 */
export const FIFTH_STORIES: Record<string, Record<Medium, StoryStep[]>> = {
  'piers-polkiss': {
    chapter: [
      [2, 'What Piers saw'],
      [95, 'An evening with the gang'],
    ],
    episode: [],
    film: [[5, 'An evening with the gang']],
  },
  'mrs-polkiss': { chapter: [[2, 'What Piers saw']], episode: [], film: [] },
  'gordon': {
    chapter: [[3, 'The gang’s favourite game']],
    episode: [],
    film: [],
  },
  'malcolm': {
    chapter: [
      [3, 'The gang’s favourite game'],
      [95, 'An evening with the gang'],
    ],
    episode: [],
    film: [[5, 'An evening with the gang']],
  },
  'dennis': {
    chapter: [[3, 'The gang’s favourite game']],
    episode: [],
    film: [],
  },
  'dedalus-diggle': {
    chapter: [
      [5, 'The man in the violet hat'],
      [97, 'Wizards in a Muggle kitchen'],
    ],
    episode: [],
    film: [],
  },
  'great-uncle-algie': {
    chapter: [
      [7, 'Out of the window'],
      [104, 'A plant with boils'],
    ],
    episode: [],
    film: [],
  },
  'nevilles-grandmother': {
    chapter: [
      [9, 'A present for a forgetful boy'],
      [105, 'No more newspaper'],
      [117, 'Nothing to be ashamed of'],
    ],
    episode: [],
    film: [],
  },
  'gregory-the-smarmy': {
    chapter: [[9, 'The passage behind the statue']],
    episode: [],
    film: [],
  },
  'baruffio': { chapter: [[10, 'One wrong letter']], episode: [], film: [] },
  'ronan': {
    chapter: [
      [15, 'A strange answer'],
      [127, 'They are only foals'],
    ],
    episode: [],
    film: [],
  },
  'bane': {
    chapter: [
      [15, 'No one rides a centaur'],
      [127, 'The secret weapon'],
    ],
    episode: [],
    film: [[5, 'The secret weapon']],
  },
  'hermes': {
    chapter: [
      [20, 'An owl for the prefect'],
      [108, 'Advice from an older brother'],
    ],
    episode: [],
    film: [],
  },
  'harry-potter': {
    chapter: [
      [95, 'Cold on a summer evening'],
      [98, 'A summer without news'],
      [102, 'In front of the Wizengamot'],
      [105, 'The quarrel with Seamus'],
      [106, 'A lesson without spells'],
      [107, 'Lines without ink'],
      [109, 'The best of the old teachers'],
      [110, 'A proper teacher'],
      [112, 'A room that knows what they need'],
      [113, 'The last word'],
      [115, 'Under the mistletoe'],
      [118, 'Lessons in closing the mind'],
      [121, 'A warning at the last minute'],
      [123, 'If it is the last thing I do'],
      [125, 'What Harry sees'],
      [130, 'She laughs as she runs'],
      [131, 'What Dumbledore kept back'],
      [132, 'A question for a ghost'],
    ],
    episode: [],
    film: [
      [5, 'Cold on a summer evening'],
      [5, 'A summer without news'],
      [5, 'In front of the Wizengamot'],
      [5, 'The quarrel with Seamus'],
      [5, 'A lesson without spells'],
      [5, 'Lines without ink'],
      [5, 'A proper teacher'],
      [5, 'A room that knows what they need'],
      [5, 'Under the mistletoe'],
      [5, 'Lessons in closing the mind'],
      [5, 'What Harry sees'],
      [5, 'She laughs as she runs'],
      [5, 'What Dumbledore kept back'],
    ],
  },
  'dudley-dursley': {
    chapter: [
      [95, 'Cold on a summer evening'],
      [97, 'A prize for the lawn'],
      [132, 'A word at the station'],
    ],
    episode: [],
    film: [[5, 'Cold on a summer evening']],
  },
  'dementors': {
    chapter: [
      [95, 'Cold on a summer evening'],
      [126, 'Who sent them'],
    ],
    episode: [],
    film: [[5, 'Cold on a summer evening']],
  },
  'mark-evans': { chapter: [[95, 'Two nights before']], episode: [], film: [] },
  'bungy': {
    chapter: [[95, 'A funny item on the news']],
    episode: [],
    film: [],
  },
  'mary-dorkins': {
    chapter: [[95, 'A funny item on the news']],
    episode: [],
    film: [],
  },
  'mrs-figg': {
    chapter: [
      [96, 'The neighbour’s secret'],
      [102, 'The only witness'],
    ],
    episode: [],
    film: [
      [5, 'The neighbour’s secret'],
      [5, 'The only witness'],
    ],
  },
  'mr-tibbles': {
    chapter: [[96, 'A bag full of cat food']],
    episode: [],
    film: [],
  },
  'mundungus-fletcher': {
    chapter: [
      [96, 'A bag full of cat food'],
      [99, 'The toads that were stolen twice'],
      [100, 'Forgiven, or almost'],
      [111, 'The witch with the black veil'],
    ],
    episode: [],
    film: [],
  },
  'mr-prentice': {
    chapter: [[96, 'A neighbour in the street']],
    episode: [],
    film: [],
  },
  'mafalda-hopkirk': {
    chapter: [[96, 'A letter from the Ministry']],
    episode: [],
    film: [[5, 'A letter from the Ministry']],
  },
  'petunia-dursley': {
    chapter: [
      [96, 'A voice in the kitchen'],
      [97, 'A prize for the lawn'],
      [132, 'A word at the station'],
    ],
    episode: [],
    film: [],
  },
  'vernon-dursley': {
    chapter: [
      [96, 'A voice in the kitchen'],
      [97, 'A prize for the lawn'],
      [132, 'A word at the station'],
    ],
    episode: [],
    film: [],
  },
  'nymphadora-tonks': {
    chapter: [
      [97, 'An escort for Harry'],
      [98, 'The woman behind the curtains'],
      [101, 'Awkward questions'],
      [104, 'A dog on the platform'],
      [118, 'Not so loud'],
      [129, 'Help at last'],
      [132, 'A word at the station'],
    ],
    episode: [],
    film: [
      [5, 'An escort for Harry'],
      [5, 'Help at last'],
    ],
  },
  'kingsley-shacklebolt': {
    chapter: [
      [97, 'An escort for Harry'],
      [121, 'The word on her face'],
      [129, 'Help at last'],
    ],
    episode: [],
    film: [
      [5, 'An escort for Harry'],
      [5, 'Help at last'],
    ],
  },
  'alastor-moody': {
    chapter: [
      [97, 'An escort for Harry'],
      [103, 'The faces in the photograph'],
      [116, 'Too much for one ear'],
      [129, 'Help at last'],
      [132, 'A word at the station'],
    ],
    episode: [],
    film: [
      [5, 'An escort for Harry'],
      [5, 'Help at last'],
    ],
  },
  'elphias-doge': {
    chapter: [[97, 'An escort for Harry']],
    episode: [],
    film: [[5, 'An escort for Harry']],
  },
  'emmeline-vance': {
    chapter: [[97, 'An escort for Harry']],
    episode: [],
    film: [[5, 'An escort for Harry']],
  },
  'hestia-jones': {
    chapter: [[97, 'Wizards in a Muggle kitchen']],
    episode: [],
    film: [],
  },
  'sturgis-podmore': {
    chapter: [
      [97, 'Wizards in a Muggle kitchen'],
      [108, 'One o’clock in the morning'],
    ],
    episode: [],
    film: [],
  },
  'ron-weasley': {
    chapter: [
      [98, 'A summer without news'],
      [100, 'Forgiven, or almost'],
      [103, 'Two badges'],
      [105, 'The quarrel with Seamus'],
      [107, 'Behind a statue'],
      [108, 'Advice from an older brother'],
      [109, 'The teacher they already have'],
      [113, 'A song for the Keeper'],
      [115, 'What Cho is feeling'],
      [124, 'A new version of the song'],
      [127, 'How do we get to London?'],
      [129, 'Look, they are brains'],
    ],
    episode: [],
    film: [
      [5, 'A summer without news'],
      [5, 'The quarrel with Seamus'],
      [5, 'What Cho is feeling'],
      [5, 'How do we get to London?'],
    ],
  },
  'hermione-granger': {
    chapter: [
      [98, 'A summer without news'],
      [103, 'Two badges'],
      [106, 'A lesson without spells'],
      [107, 'Volunteers for a test'],
      [109, 'The teacher they already have'],
      [110, 'A proper teacher'],
      [113, 'Money that is not for spending'],
      [115, 'What Cho is feeling'],
      [119, 'An article for free'],
      [121, 'Silver animals'],
      [127, 'The secret weapon'],
      [129, 'A spell without a voice'],
    ],
    episode: [],
    film: [
      [5, 'A summer without news'],
      [5, 'A lesson without spells'],
      [5, 'A proper teacher'],
      [5, 'What Cho is feeling'],
      [5, 'The secret weapon'],
    ],
  },
  'fred-weasley': TWINS,
  'george-weasley': TWINS,
  'mrs-black': {
    chapter: [[98, 'The woman behind the curtains']],
    episode: [],
    film: [],
  },
  'percy-weasley': {
    chapter: [
      [98, 'Father and son'],
      [102, 'The boy who would not look'],
      [108, 'Advice from an older brother'],
      [117, 'The jumper that came back'],
    ],
    episode: [],
    film: [],
  },
  'arthur-weasley': {
    chapter: [
      [98, 'Father and son'],
      [101, 'Five minutes late'],
      [116, 'Through the eyes of a snake'],
      [117, 'A Muggle cure'],
      [118, 'A quarrel in the kitchen'],
    ],
    episode: [],
    film: [[5, 'Through the eyes of a snake']],
  },
  'bill-weasley': {
    chapter: [[98, 'Lessons after work']],
    episode: [],
    film: [],
  },
  'fleur-delacour': {
    chapter: [[98, 'Lessons after work']],
    episode: [],
    film: [],
  },
  'will': {
    chapter: [[99, 'The toads that were stolen twice']],
    episode: [],
    film: [],
  },
  'warty-harris': {
    chapter: [[99, 'The toads that were stolen twice']],
    episode: [],
    film: [],
  },
  'ragnok': { chapter: [[99, 'An angry goblin']], episode: [], film: [] },
  'sirius-black': {
    chapter: [
      [99, 'How much Harry may know'],
      [100, 'A family on the wall'],
      [104, 'A dog on the platform'],
      [108, 'Not a Death Eater'],
      [111, 'A hand in the flames'],
      [116, 'What Harry is afraid of'],
      [118, 'A quarrel in the kitchen'],
      [123, 'A question about his father'],
      [129, 'Through the arch'],
    ],
    episode: [],
    film: [
      [5, 'How much Harry may know'],
      [5, 'A family on the wall'],
      [5, 'What Harry is afraid of'],
      [5, 'Through the arch'],
    ],
  },
  'molly-weasley': {
    chapter: [
      [99, 'How much Harry may know'],
      [100, 'War on the curtains'],
      [103, 'In the drawing room'],
      [117, 'The jumper that came back'],
    ],
    episode: [],
    film: [[5, 'How much Harry may know']],
  },
  'cornelius-fudge': {
    chapter: [
      [99, 'The Minister’s fear'],
      [121, 'A flash of fire'],
      [130, 'The Minister sees for himself'],
    ],
    episode: [],
    film: [
      [5, 'The Minister’s fear'],
      [5, 'A flash of fire'],
      [5, 'The Minister sees for himself'],
    ],
  },
  'millicent-bagnold': {
    chapter: [[99, 'The job that Dumbledore refused']],
    episode: [],
    film: [],
  },
  'kreacher': {
    chapter: [
      [100, 'The elf who talks to himself'],
      [117, 'A present for Kreacher'],
      [126, 'Only the elf is at home'],
      [131, 'The elf who lied'],
    ],
    episode: [],
    film: [[5, 'The elf who talks to himself']],
  },
  'andromeda-tonks': {
    chapter: [[100, 'A burn on the tapestry']],
    episode: [],
    film: [],
  },
  'ted-tonks': {
    chapter: [[100, 'A burn on the tapestry']],
    episode: [],
    film: [],
  },
  'alphard-black': {
    chapter: [[100, 'Gold for a runaway']],
    episode: [],
    film: [],
  },
  'regulus-black': {
    chapter: [[100, 'The better son']],
    episode: [],
    film: [],
  },
  'elladora-black': {
    chapter: [[100, 'Two relatives of Sirius']],
    episode: [],
    film: [],
  },
  'araminta-meliflua': {
    chapter: [[100, 'Two relatives of Sirius']],
    episode: [],
    film: [],
  },
  'rabastan-lestrange': {
    chapter: [
      [100, 'The crime of the two brothers'],
      [129, 'The bell full of time'],
    ],
    episode: [],
    film: [],
  },
  'mr-lestrange': {
    chapter: [
      [100, 'The crime of the two brothers'],
      [129, 'Planets in the dark'],
      [130, 'The end of the hunt'],
    ],
    episode: [],
    film: [],
  },
  'ginny-weasley': {
    chapter: [
      [100, 'War on the curtains'],
      [110, 'The dark-haired one'],
      [112, 'Two letters'],
      [115, 'Three empty places'],
      [117, 'The one who knows how it feels'],
      [120, 'The Seeker with a cold'],
      [126, 'Prisoners in the office'],
      [127, 'Ginny’s favourite spell'],
      [129, 'Planets in the dark'],
      [132, 'News on the train'],
    ],
    episode: [],
    film: [],
  },
  'bob': {
    chapter: [[101, 'Something alive in the box']],
    episode: [],
    film: [[5, 'Something alive in the box']],
  },
  'eric-munch': {
    chapter: [
      [101, 'The man at the security desk'],
      [108, 'One o’clock in the morning'],
    ],
    episode: [],
    film: [],
  },
  'perkins': { chapter: [[101, 'Five minutes late']], episode: [], film: [] },
  'rufus-scrimgeour': {
    chapter: [[101, 'Awkward questions']],
    episode: [],
    film: [],
  },
  'albus-dumbledore': {
    chapter: [
      [102, 'In front of the Wizengamot'],
      [116, 'He will not look at him'],
      [120, 'Tears in front of everyone'],
      [121, 'A flash of fire'],
      [130, 'Two old enemies'],
      [131, 'What Dumbledore kept back'],
    ],
    episode: [],
    film: [
      [5, 'In front of the Wizengamot'],
      [5, 'He will not look at him'],
      [5, 'Tears in front of everyone'],
      [5, 'A flash of fire'],
      [5, 'Two old enemies'],
      [5, 'What Dumbledore kept back'],
    ],
  },
  'amelia-bones': {
    chapter: [[102, 'In front of the Wizengamot']],
    episode: [],
    film: [[5, 'In front of the Wizengamot']],
  },
  'dolores-umbridge': {
    chapter: [
      [102, 'A question in a sweet voice'],
      [105, 'A very long speech'],
      [106, 'A lesson without spells'],
      [107, 'Lines without ink'],
      [109, 'A teacher who marks the teachers'],
      [111, 'No more student groups'],
      [113, 'The last word'],
      [115, 'A rude visitor'],
      [120, 'The magazine nobody may read'],
      [126, 'A message for Snape'],
      [132, 'A goodbye for Umbridge'],
    ],
    episode: [],
    film: [
      [5, 'A question in a sweet voice'],
      [5, 'A very long speech'],
      [5, 'A lesson without spells'],
      [5, 'Lines without ink'],
      [5, 'A teacher who marks the teachers'],
      [5, 'No more student groups'],
      [5, 'A message for Snape'],
    ],
  },
  'marlene-mckinnon': {
    chapter: [[103, 'The first Order']],
    episode: [],
    film: [[5, 'The first Order']],
  },
  'alice-longbottom': {
    chapter: [
      [103, 'The first Order'],
      [117, 'A sweet wrapper'],
    ],
    episode: [],
    film: [[5, 'The first Order']],
  },
  'frank-longbottom': {
    chapter: [
      [103, 'The first Order'],
      [117, 'Nothing to be ashamed of'],
    ],
    episode: [],
    film: [[5, 'The first Order']],
  },
  'gideon-prewett': {
    chapter: [[103, 'Five against two']],
    episode: [],
    film: [],
  },
  'fabian-prewett': {
    chapter: [[103, 'Five against two']],
    episode: [],
    film: [],
  },
  'benjy-fenwick': {
    chapter: [[103, 'The faces in the photograph']],
    episode: [],
    film: [],
  },
  'edgar-bones': {
    chapter: [[103, 'The faces in the photograph']],
    episode: [],
    film: [],
  },
  'caradoc-dearborn': {
    chapter: [[103, 'The faces in the photograph']],
    episode: [],
    film: [],
  },
  'dorcas-meadowes': {
    chapter: [[103, 'The faces in the photograph']],
    episode: [],
    film: [],
  },
  'remus-lupin': {
    chapter: [
      [103, 'In the drawing room'],
      [108, 'Not a Death Eater'],
      [123, 'A question about his father'],
      [129, 'Through the arch'],
      [132, 'A word at the station'],
    ],
    episode: [],
    film: [[5, 'Through the arch']],
  },
  'doris-purkiss': {
    chapter: [[104, 'The singer and the murderer']],
    episode: [],
    film: [],
  },
  'stubby-boardman': {
    chapter: [[104, 'The singer and the murderer']],
    episode: [],
    film: [],
  },
  'luna-lovegood': {
    chapter: [
      [104, 'The girl with the magazine'],
      [113, 'A hat that roars'],
      [119, 'An article for free'],
      [127, 'How do we get to London?'],
      [128, 'Somebody is whispering'],
      [129, 'Planets in the dark'],
      [132, 'Notices on the wall'],
    ],
    episode: [],
    film: [
      [5, 'The girl with the magazine'],
      [5, 'How do we get to London?'],
      [5, 'Somebody is whispering'],
      [5, 'Notices on the wall'],
    ],
  },
  'neville-longbottom': {
    chapter: [
      [104, 'A plant with boils'],
      [105, 'No more newspaper'],
      [111, 'A joke that goes wrong'],
      [112, 'Harry’s wand flies away'],
      [117, 'A sweet wrapper'],
      [126, 'Prisoners in the office'],
      [127, 'How do we get to London?'],
      [129, 'The last one standing'],
      [131, 'It could have been Neville'],
    ],
    episode: [],
    film: [[5, 'How do we get to London?']],
  },
  'anthony-goldstein': {
    chapter: [
      [104, 'The new prefects'],
      [110, 'What the portrait said'],
    ],
    episode: [],
    film: [],
  },
  'padma-patil': {
    chapter: [[104, 'The new prefects']],
    episode: [],
    film: [],
  },
  'ernie-macmillan': {
    chapter: [
      [104, 'The new prefects'],
      [122, 'Five points, and five more'],
      [132, 'Luggage for the rack'],
    ],
    episode: [],
    film: [],
  },
  'hannah-abbott': {
    chapter: [
      [104, 'The new prefects'],
      [125, 'Called in by name'],
      [132, 'Luggage for the rack'],
    ],
    episode: [],
    film: [],
  },
  'draco-malfoy': {
    chapter: [
      [104, 'The new prefects'],
      [107, 'The missing teacher'],
      [111, 'A joke that goes wrong'],
      [113, 'A song for the Keeper'],
      [120, 'Four boys in the library'],
      [121, 'A warning at the last minute'],
      [122, 'Five points, and five more'],
      [126, 'A message for Snape'],
      [127, 'Ginny’s favourite spell'],
      [132, 'Luggage for the rack'],
    ],
    episode: [],
    film: [[5, 'A message for Snape']],
  },
  'pansy-parkinson': {
    chapter: [[104, 'The new prefects']],
    episode: [],
    film: [],
  },
  'euan-abercrombie': {
    chapter: [[105, 'The Hat gives a warning']],
    episode: [],
    film: [],
  },
  'rose-zeller': {
    chapter: [[105, 'The Hat gives a warning']],
    episode: [],
    film: [],
  },
  'sorting-hat': {
    chapter: [[105, 'The Hat gives a warning']],
    episode: [],
    film: [],
  },
  'seamus-finnigan': {
    chapter: [
      [105, 'The quarrel with Seamus'],
      [120, 'Two words for Harry'],
      [121, 'Silver animals'],
    ],
    episode: [],
    film: [
      [5, 'The quarrel with Seamus'],
      [5, 'Two words for Harry'],
    ],
  },
  'dean-thomas': {
    chapter: [
      [105, 'No more newspaper'],
      [132, 'News on the train'],
    ],
    episode: [],
    film: [],
  },
  'patricia-stimpson': {
    chapter: [[106, 'The year of the exams']],
    episode: [],
    film: [],
  },
  'kenneth-towler': {
    chapter: [[106, 'The year of the exams']],
    episode: [],
    film: [],
  },
  'wilbert-slinkhard': {
    chapter: [[106, 'The book that nobody wants to read']],
    episode: [],
    film: [],
  },
  'inigo-imago': {
    chapter: [[106, 'Homework while you sleep']],
    episode: [],
    film: [],
  },
  'sybill-trelawney': {
    chapter: [
      [106, 'Homework while you sleep'],
      [109, 'The great-great-granddaughter'],
      [120, 'Tears in front of everyone'],
      [131, 'It could have been Neville'],
    ],
    episode: [],
    film: [[5, 'Tears in front of everyone']],
  },
  'vicky-frobisher': {
    chapter: [[107, 'Three good candidates']],
    episode: [],
    film: [],
  },
  'geoffrey-hooper': {
    chapter: [[107, 'Three good candidates']],
    episode: [],
    film: [],
  },
  'angelina-johnson': {
    chapter: [
      [107, 'Three good candidates'],
      [113, 'No homework this week'],
    ],
    episode: [],
    film: [],
  },
  'lachlan-the-lanky': {
    chapter: [[107, 'Behind a statue']],
    episode: [],
    film: [],
  },
  'lee-jordan': {
    chapter: [
      [107, 'Volunteers for a test'],
      [124, 'A new version of the song'],
      [125, 'Something shiny in her office'],
    ],
    episode: [],
    film: [],
  },
  'professor-grubbly-plank': {
    chapter: [
      [107, 'The missing teacher'],
      [111, 'A tap at the window'],
    ],
    episode: [],
    film: [],
  },
  'filch': {
    chapter: [
      [108, 'A tip about Dungbombs'],
      [122, 'Her first day as headmistress'],
      [132, 'A very good piece of magic'],
    ],
    episode: [],
    film: [],
  },
  'cho-chang': {
    chapter: [
      [108, 'A tip about Dungbombs'],
      [112, 'The friend who came along'],
      [115, 'Under the mistletoe'],
      [119, 'Tea, lace and confetti'],
      [121, 'Silver animals'],
      [132, 'News on the train'],
    ],
    episode: [],
    film: [[5, 'Under the mistletoe']],
  },
  'nearly-headless-nick': {
    chapter: [
      [108, 'Mind your head'],
      [132, 'A question for a ghost'],
    ],
    episode: [],
    film: [],
  },
  'peeves': {
    chapter: [
      [108, 'Mind your head'],
      [124, 'It unscrews the other way'],
      [132, 'A goodbye for Umbridge'],
    ],
    episode: [],
    film: [],
  },
  'paracelsus': { chapter: [[108, 'Mind your head']], episode: [], film: [] },
  'wilfred-the-wistful': {
    chapter: [[108, 'A cat behind the statue']],
    episode: [],
    film: [],
  },
  'griselda-marchbanks': {
    chapter: [
      [109, 'Two judges walk out'],
      [125, 'Nobody impresses her'],
    ],
    episode: [],
    film: [],
  },
  'tiberius-ogden': {
    chapter: [
      [109, 'Two judges walk out'],
      [125, 'One point more'],
    ],
    episode: [],
    film: [],
  },
  'cassandra-trelawney': {
    chapter: [[109, 'The great-great-granddaughter']],
    episode: [],
    film: [],
  },
  'minerva-mcgonagall': {
    chapter: [
      [109, 'A little cough'],
      [113, 'No homework this week'],
      [120, 'Tears in front of everyone'],
      [123, 'If it is the last thing I do'],
      [124, 'It unscrews the other way'],
      [125, 'Lights at the hut'],
      [132, 'A goodbye for Umbridge'],
    ],
    episode: [],
    film: [[5, 'Tears in front of everyone']],
  },
  'quirrell': {
    chapter: [[109, 'The best of the old teachers']],
    episode: [],
    film: [],
  },
  'terry-boot': {
    chapter: [[110, 'What the portrait said']],
    episode: [],
    film: [],
  },
  'michael-corner': {
    chapter: [
      [110, 'The dark-haired one'],
      [132, 'News on the train'],
    ],
    episode: [],
    film: [],
  },
  'zacharias-smith': {
    chapter: [[110, 'The boy who wants proof']],
    episode: [],
    film: [],
  },
  'susan-bones': {
    chapter: [
      [110, 'Something her aunt told her'],
      [132, 'Luggage for the rack'],
    ],
    episode: [],
    film: [],
  },
  'dennis-creevey': {
    chapter: [[110, 'Too young for Hogsmeade']],
    episode: [],
    film: [],
  },
  'colin-creevey': {
    chapter: [[110, 'Too young for Hogsmeade']],
    episode: [],
    film: [],
  },
  'severus-snape': {
    chapter: [
      [111, 'The post he did not get'],
      [118, 'Lessons in closing the mind'],
      [122, 'What Snape never told'],
      [126, 'A message for Snape'],
    ],
    episode: [],
    film: [
      [5, 'The post he did not get'],
      [5, 'Lessons in closing the mind'],
      [5, 'What Snape never told'],
      [5, 'A message for Snape'],
    ],
  },
  'hedwig': { chapter: [[111, 'A tap at the window']], episode: [], film: [] },
  'dobby': {
    chapter: [
      [112, 'A good place to hide'],
      [121, 'A warning at the last minute'],
    ],
    episode: [],
    film: [],
  },
  'winky': { chapter: [[112, 'A good place to hide']], episode: [], film: [] },
  'barnabas-the-barmy': {
    chapter: [[112, 'Ballet for trolls']],
    episode: [],
    film: [],
  },
  'marietta-edgecombe': {
    chapter: [
      [112, 'The friend who came along'],
      [121, 'The word on her face'],
    ],
    episode: [],
    film: [],
  },
  'alicia-spinnet': {
    chapter: [[113, 'Eyebrows down to her mouth']],
    episode: [],
    film: [],
  },
  'bletchley': {
    chapter: [[113, 'Eyebrows down to her mouth']],
    episode: [],
    film: [],
  },
  'madam-pomfrey': {
    chapter: [[113, 'Eyebrows down to her mouth']],
    episode: [],
    film: [],
  },
  'crabbe': {
    chapter: [
      [113, 'After the whistle'],
      [120, 'Four boys in the library'],
      [126, 'A message for Snape'],
      [132, 'Luggage for the rack'],
    ],
    episode: [],
    film: [[5, 'A message for Snape']],
  },
  'goyle': {
    chapter: [
      [113, 'After the whistle'],
      [120, 'Four boys in the library'],
      [126, 'A message for Snape'],
      [132, 'Luggage for the rack'],
    ],
    episode: [],
    film: [[5, 'A message for Snape']],
  },
  'montague': {
    chapter: [
      [113, 'After the whistle'],
      [122, 'Where is Montague?'],
    ],
    episode: [],
    film: [],
  },
  'ladislaw-zamojski': {
    chapter: [[113, 'Stopped by a boot']],
    episode: [],
    film: [],
  },
  'rubeus-hagrid': {
    chapter: [
      [114, 'Where Hagrid has been'],
      [115, 'A rude visitor'],
      [124, 'Somebody in the forest'],
      [125, 'Lights at the hut'],
    ],
    episode: [],
    film: [
      [5, 'Where Hagrid has been'],
      [5, 'Somebody in the forest'],
    ],
  },
  'karkus': { chapter: [[114, 'Gifts for a chief']], episode: [], film: [] },
  'golgomath': { chapter: [[114, 'Other visitors']], episode: [], film: [] },
  'macnair': {
    chapter: [
      [114, 'Other visitors'],
      [129, 'The last one standing'],
    ],
    episode: [],
    film: [],
  },
  'madame-maxime': {
    chapter: [[114, 'Brilliant magic']],
    episode: [],
    film: [],
  },
  'andrew-kirke': {
    chapter: [
      [115, 'Three empty places'],
      [120, 'The Seeker with a cold'],
    ],
    episode: [],
    film: [],
  },
  'jack-sloper': {
    chapter: [[115, 'Three empty places']],
    episode: [],
    film: [],
  },
  'thestrals': {
    chapter: [
      [115, 'Who can see them'],
      [127, 'How do we get to London?'],
    ],
    episode: [],
    film: [
      [5, 'Who can see them'],
      [5, 'How do we get to London?'],
    ],
  },
  'tenebrus': {
    chapter: [[115, 'The first one out of the trees']],
    episode: [],
    film: [],
  },
  'everard': {
    chapter: [[116, 'A run to another frame']],
    episode: [],
    film: [[5, 'A run to another frame']],
  },
  'phineas-nigellus': {
    chapter: [
      [116, 'A message for Grimmauld Place'],
      [117, 'A Slytherin’s opinion'],
      [131, 'The last of the family'],
    ],
    episode: [],
    film: [[5, 'A message for Grimmauld Place']],
  },
  'dilys-derwent': {
    chapter: [[116, 'Headmistress and Healer']],
    episode: [],
    film: [],
  },
  'professor-dippet': {
    chapter: [[116, 'The portraits lose patience']],
    episode: [],
    film: [],
  },
  'willy-widdershins': {
    chapter: [
      [116, 'The toilets that gave it back'],
      [121, 'The man in bandages'],
    ],
    episode: [],
    film: [],
  },
  'elfrida-cragg': {
    chapter: [[116, 'The portrait with a good view']],
    episode: [],
    film: [],
  },
  'urquhart-rackharrow': {
    chapter: [[116, 'A portrait in the ward']],
    episode: [],
    film: [],
  },
  'dai-llewellyn': {
    chapter: [[116, 'The ward for serious bites']],
    episode: [],
    film: [],
  },
  'augustus-pye': { chapter: [[117, 'A Muggle cure']], episode: [], film: [] },
  'gilderoy-lockhart': {
    chapter: [[117, 'Still signing autographs']],
    episode: [],
    film: [],
  },
  'gladys-gudgeon': {
    chapter: [[117, 'Still signing autographs']],
    episode: [],
    film: [],
  },
  'agnes': { chapter: [[117, 'An answer with a bark']], episode: [], film: [] },
  'janus-thickey': {
    chapter: [[117, 'A name on a closed ward']],
    episode: [],
    film: [],
  },
  'hippocrates-smethwyck': {
    chapter: [[118, 'The right antidote']],
    episode: [],
    film: [],
  },
  'stan-shunpike': { chapter: [[118, 'Not so loud']], episode: [], film: [] },
  'madam-marsh': { chapter: [[118, 'Not so loud']], episode: [], film: [] },
  'mrs-lestrange': {
    chapter: [
      [119, 'Ten empty cells'],
      [129, 'The trap'],
      [130, 'She laughs as she runs'],
    ],
    episode: [],
    film: [
      [5, 'Ten empty cells'],
      [5, 'The trap'],
      [5, 'She laughs as she runs'],
    ],
  },
  'bode': { chapter: [[119, 'A present by the bed']], episode: [], film: [] },
  'miriam-strout': {
    chapter: [[119, 'A present by the bed']],
    episode: [],
    film: [],
  },
  'madam-puddifoot': {
    chapter: [[119, 'Tea, lace and confetti']],
    episode: [],
    film: [],
  },
  'roger-davies': {
    chapter: [
      [119, 'Tea, lace and confetti'],
      [124, 'A new version of the song'],
    ],
    episode: [],
    film: [],
  },
  'rita-skeeter': {
    chapter: [[119, 'An article for free']],
    episode: [],
    film: [],
  },
  'flitwick': {
    chapter: [
      [120, 'The magazine nobody may read'],
      [122, 'Her first day as headmistress'],
      [132, 'A very good piece of magic'],
    ],
    episode: [],
    film: [],
  },
  'theodore-nott': {
    chapter: [[120, 'Four boys in the library']],
    episode: [],
    film: [],
  },
  'augustus-rookwood': {
    chapter: [
      [120, 'News for a master'],
      [130, 'The end of the hunt'],
    ],
    episode: [],
    film: [],
  },
  'avery': { chapter: [[120, 'News for a master']], episode: [], film: [] },
  'summerby': {
    chapter: [[120, 'The Seeker with a cold']],
    episode: [],
    film: [],
  },
  'firenze': {
    chapter: [[121, 'A forest in a classroom']],
    episode: [],
    film: [],
  },
  'parvati-patil': {
    chapter: [[121, 'A forest in a classroom']],
    episode: [],
    film: [],
  },
  'madam-edgecombe': {
    chapter: [[121, 'The word on her face']],
    episode: [],
    film: [],
  },
  'fortescue-headmaster': {
    chapter: [[121, 'The man in bandages']],
    episode: [],
    film: [],
  },
  'dawlish': {
    chapter: [
      [121, 'A flash of fire'],
      [125, 'Lights at the hut'],
      [130, 'Did you see him too?'],
    ],
    episode: [],
    film: [[5, 'A flash of fire']],
  },
  'fawkes': {
    chapter: [
      [121, 'A flash of fire'],
      [130, 'A curse in one gulp'],
    ],
    episode: [],
    film: [[5, 'A flash of fire']],
  },
  'james-potter': {
    chapter: [[122, 'What Snape never told']],
    episode: [],
    film: [[5, 'What Snape never told']],
  },
  'lily-potter': {
    chapter: [[122, 'The girl who steps in']],
    episode: [],
    film: [],
  },
  'stebbins-snapes-year': {
    chapter: [[122, 'Put your quills down']],
    episode: [],
    film: [],
  },
  'grawp': {
    chapter: [[124, 'Somebody in the forest']],
    episode: [],
    film: [[5, 'Somebody in the forest']],
  },
  'eddie-carmichael': {
    chapter: [[125, 'Cleverness for sale']],
    episode: [],
    film: [],
  },
  'harold-dingle': {
    chapter: [[125, 'Cleverness for sale']],
    episode: [],
    film: [],
  },
  'daphne-greengrass': {
    chapter: [[125, 'Called in by name']],
    episode: [],
    film: [],
  },
  'professor-tofty': {
    chapter: [[125, 'One point more']],
    episode: [],
    film: [],
  },
  'pierre-bonaccord': {
    chapter: [[125, 'Question ten']],
    episode: [],
    film: [],
  },
  'fang': { chapter: [[125, 'Lights at the hut']], episode: [], film: [] },
  'bradley': {
    chapter: [[125, 'Two Chasers and one Keeper']],
    episode: [],
    film: [],
  },
  'chambers': {
    chapter: [[125, 'Two Chasers and one Keeper']],
    episode: [],
    film: [],
  },
  'lord-voldemort': {
    chapter: [
      [125, 'What Harry sees'],
      [130, 'Two old enemies'],
    ],
    episode: [],
    film: [
      [5, 'What Harry sees'],
      [5, 'Two old enemies'],
    ],
  },
  'millicent-bulstrode': {
    chapter: [[126, 'Prisoners in the office']],
    episode: [],
    film: [],
  },
  'warrington': {
    chapter: [[126, 'Prisoners in the office']],
    episode: [],
    film: [],
  },
  'magorian': {
    chapter: [[127, 'The secret weapon']],
    episode: [],
    film: [[5, 'The secret weapon']],
  },
  'lucius-malfoy': {
    chapter: [
      [129, 'The trap'],
      [130, 'The end of the hunt'],
    ],
    episode: [],
    film: [[5, 'The trap']],
  },
  'antonin-dolohov': {
    chapter: [
      [129, 'A spell without a voice'],
      [130, 'The end of the hunt'],
    ],
    episode: [],
    film: [],
  },
  'jugson': {
    chapter: [[129, 'A spell without a voice']],
    episode: [],
    film: [],
  },
  'mr-nott': {
    chapter: [[129, 'Nobody stops for Nott']],
    episode: [],
    film: [],
  },
  'mr-crabbe': {
    chapter: [[129, 'The bell full of time']],
    episode: [],
    film: [],
  },
  'williamson': {
    chapter: [[130, 'Did you see him too?']],
    episode: [],
    film: [],
  },
  'mulciber': {
    chapter: [[130, 'The end of the hunt']],
    episode: [],
    film: [],
  },
  'narcissa-malfoy': {
    chapter: [[131, 'The elf who lied']],
    episode: [],
    film: [],
  },
  'buckbeak': { chapter: [[131, 'The elf who lied']], episode: [], film: [] },
}
