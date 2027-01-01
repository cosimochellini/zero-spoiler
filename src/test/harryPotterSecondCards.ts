import type { Medium } from '~/lib/progress/spoiler'

import type { CardStep } from './harryPotterCards'

export type Pages = Record<string, Record<Medium, CardStep[]>>

/**
 * Every page of cards of the characters the second story files, as in
 * `HARRY_POTTER_CARD_PAGES`. The counts are where the Harry Potter Wiki's
 * plot pages tell the cards (#2687); where the film's text differs, the card
 * has no film. Change a row only with the scene that moves it.
 */
export const SECOND_STORY_CARD_PAGES: Pages = {
  'james-potter': {
    chapter: [
      [
        1,
        [
          'lily-potter: Wife',
          'harry-potter: Son',
          'lord-voldemort: Wizard who kills him',
        ],
      ],
    ],
    episode: [
      [
        1,
        [
          'lily-potter: Wife',
          'harry-potter: Son',
          'lord-voldemort: Wizard who kills him',
        ],
      ],
    ],
    film: [
      [
        1,
        [
          'lily-potter: Wife',
          'harry-potter: Son',
          'lord-voldemort: Wizard who kills him',
        ],
      ],
    ],
  },
  'lily-potter': {
    chapter: [
      [
        1,
        [
          'james-potter: Husband',
          'harry-potter: Son',
          'petunia-dursley: Sister',
          'lord-voldemort: Wizard who kills her',
        ],
      ],
      [
        17,
        [
          'james-potter: Husband',
          'harry-potter: Son she dies for',
          'petunia-dursley: Sister',
          'lord-voldemort: Wizard who kills her',
        ],
      ],
    ],
    episode: [
      [
        1,
        [
          'james-potter: Husband',
          'harry-potter: Son',
          'petunia-dursley: Sister',
          'lord-voldemort: Wizard who kills her',
        ],
      ],
    ],
    film: [
      [
        1,
        [
          'james-potter: Husband',
          'harry-potter: Son she dies for',
          'petunia-dursley: Sister',
          'lord-voldemort: Wizard who kills her',
        ],
      ],
    ],
  },
  'madam-malkin': {
    chapter: [[5, ['harry-potter: Customer']]],
    episode: [],
    film: [],
  },
  'bill-weasley': {
    chapter: [
      [
        6,
        [
          'charlie-weasley: Brother',
          'ron-weasley: Younger brother',
          'ginny-weasley: Younger sister',
        ],
      ],
      [
        21,
        [
          'molly-weasley: Mother',
          'arthur-weasley: Father',
          'charlie-weasley: Brother',
          'ron-weasley: Younger brother',
          'ginny-weasley: Younger sister',
        ],
      ],
    ],
    episode: [
      [
        2,
        [
          'charlie-weasley: Brother',
          'ron-weasley: Younger brother',
          'ginny-weasley: Younger sister',
        ],
      ],
    ],
    film: [],
  },
  'charlie-weasley': {
    chapter: [
      [6, ['ron-weasley: Younger brother', 'ginny-weasley: Younger sister']],
      [
        14,
        [
          'bill-weasley: Brother',
          'ron-weasley: Younger brother',
          'ginny-weasley: Younger sister',
          'rubeus-hagrid: Friend with a dragon',
        ],
      ],
      [
        21,
        [
          'molly-weasley: Mother',
          'arthur-weasley: Father',
          'bill-weasley: Brother',
          'ron-weasley: Younger brother',
          'rubeus-hagrid: Friend with a dragon',
        ],
      ],
    ],
    episode: [
      [2, ['ron-weasley: Younger brother', 'ginny-weasley: Younger sister']],
    ],
    film: [
      [1, ['ron-weasley: Younger brother', 'ginny-weasley: Younger sister']],
    ],
  },
  'mr-granger': {
    chapter: [
      [
        21,
        [
          'mrs-granger: Wife',
          'hermione-granger: Daughter',
          'arthur-weasley: Wizard who is glad to meet him',
        ],
      ],
    ],
    episode: [[2, ['mrs-granger: Wife', 'hermione-granger: Daughter']]],
    film: [
      [
        2,
        [
          'mrs-granger: Wife',
          'hermione-granger: Daughter',
          'arthur-weasley: Wizard who is glad to meet him',
        ],
      ],
    ],
  },
  'mrs-granger': {
    chapter: [
      [
        21,
        [
          'mr-granger: Husband',
          'hermione-granger: Daughter',
          'arthur-weasley: Wizard who is glad to meet her',
        ],
      ],
    ],
    episode: [[2, ['mr-granger: Husband', 'hermione-granger: Daughter']]],
    film: [
      [
        2,
        [
          'mr-granger: Husband',
          'hermione-granger: Daughter',
          'arthur-weasley: Wizard who is glad to meet her',
        ],
      ],
    ],
  },
  'cornelius-fudge': {
    chapter: [
      [5, ['albus-dumbledore: Headmaster he turns to for advice']],
      [
        31,
        [
          'rubeus-hagrid: Man he takes to prison',
          'albus-dumbledore: Headmaster who defends Hagrid',
          'lucius-malfoy: School governor who joins him',
        ],
      ],
      [
        35,
        [
          'rubeus-hagrid: Man he wrongly sends to prison',
          'albus-dumbledore: Headmaster who defends Hagrid',
          'lucius-malfoy: School governor who joins him',
        ],
      ],
    ],
    episode: [],
    film: [
      [
        2,
        [
          'rubeus-hagrid: Man he wrongly sends to prison',
          'albus-dumbledore: Headmaster who defends Hagrid',
          'lucius-malfoy: School governor who joins him',
        ],
      ],
    ],
  },
  'mr-mason': {
    chapter: [[18, ['mrs-mason: Wife', 'vernon-dursley: Man who invites him']]],
    episode: [],
    film: [[2, ['mrs-mason: Wife', 'vernon-dursley: Man who invites him']]],
  },
  'mrs-mason': {
    chapter: [[18, ['mr-mason: Husband', 'vernon-dursley: Host']]],
    episode: [],
    film: [[2, ['mr-mason: Husband', 'vernon-dursley: Host']]],
  },
  'mafalda-hopkirk': {
    chapter: [
      [
        19,
        ['harry-potter: Boy she warns', 'dobby: House-elf behind the spell'],
      ],
    ],
    episode: [],
    film: [],
  },
  'molly-weasley': {
    chapter: [
      [
        20,
        [
          'arthur-weasley: Husband',
          'ron-weasley: Son she scolds',
          'ginny-weasley: Daughter',
          'harry-potter: Friend of her son',
          'fred-weasley: Son',
        ],
      ],
      [
        23,
        [
          'arthur-weasley: Husband',
          'ron-weasley: Son she shouts at by letter',
          'ginny-weasley: Daughter',
          'harry-potter: Friend of her son',
          'fred-weasley: Son',
        ],
      ],
    ],
    episode: [],
    film: [
      [
        2,
        [
          'arthur-weasley: Husband',
          'ron-weasley: Son she shouts at by letter',
          'ginny-weasley: Daughter',
          'harry-potter: Friend of her son',
          'fred-weasley: Son',
        ],
      ],
    ],
  },
  'arthur-weasley': {
    chapter: [
      [
        20,
        [
          'molly-weasley: Wife',
          'ron-weasley: Son',
          'ginny-weasley: Daughter',
          'harry-potter: Guest he asks about Muggles',
          'perkins: Colleague',
        ],
      ],
      [
        21,
        [
          'molly-weasley: Wife',
          'ron-weasley: Son',
          'ginny-weasley: Daughter',
          'harry-potter: Guest he asks about Muggles',
          'lucius-malfoy: Enemy',
        ],
      ],
    ],
    episode: [],
    film: [
      [
        2,
        [
          'molly-weasley: Wife',
          'ron-weasley: Son',
          'ginny-weasley: Daughter',
          'harry-potter: Guest he asks about Muggles',
          'lucius-malfoy: Enemy',
        ],
      ],
    ],
  },
  'lucius-malfoy': {
    chapter: [
      [20, ['draco-malfoy: Son']],
      [
        21,
        [
          'draco-malfoy: Son',
          'arthur-weasley: Enemy',
          'mr-borgin: Shopkeeper he sells to',
        ],
      ],
      [
        31,
        [
          'draco-malfoy: Son',
          'arthur-weasley: Enemy',
          'mr-borgin: Shopkeeper he sells to',
          'albus-dumbledore: Headmaster he has suspended',
        ],
      ],
      [
        35,
        [
          'draco-malfoy: Son',
          'arthur-weasley: Enemy',
          'albus-dumbledore: Headmaster he fails to remove',
          'dobby: House-elf he loses',
          'ginny-weasley: Girl he slips the diary to',
        ],
      ],
    ],
    episode: [],
    film: [
      [
        2,
        [
          'draco-malfoy: Son',
          'arthur-weasley: Enemy',
          'albus-dumbledore: Headmaster he fails to remove',
          'dobby: House-elf he loses',
          'ginny-weasley: Girl he slips the diary to',
        ],
      ],
    ],
  },
  'perkins': {
    chapter: [[20, ['arthur-weasley: Colleague']]],
    episode: [],
    film: [],
  },
  'mundungus-fletcher': {
    chapter: [[20, ['arthur-weasley: Wizard he attacks from behind']]],
    episode: [],
    film: [],
  },
  'mr-borgin': {
    chapter: [
      [
        21,
        ['lucius-malfoy: Customer he flatters', 'draco-malfoy: Customer’s son'],
      ],
    ],
    episode: [],
    film: [],
  },
  'gladys-gudgeon': {
    chapter: [[24, ['gilderoy-lockhart: Writer she admires']]],
    episode: [],
    film: [],
  },
  'veronica-smethley': {
    chapter: [[24, ['gilderoy-lockhart: Writer she admires']]],
    episode: [],
    film: [],
  },
  'gilderoy-lockhart': {
    chapter: [
      [21, ['harry-potter: Famous boy he poses with']],
      [
        28,
        [
          'harry-potter: Famous boy he poses with',
          'severus-snape: Teacher who disarms him',
        ],
      ],
      [
        33,
        [
          'harry-potter: Boy he tries to silence',
          'ron-weasley: Boy whose wand he takes',
          'severus-snape: Teacher who disarms him',
        ],
      ],
    ],
    episode: [],
    film: [
      [
        2,
        [
          'harry-potter: Boy he tries to silence',
          'ron-weasley: Boy whose wand he takes',
          'severus-snape: Teacher who disarms him',
        ],
      ],
    ],
  },
  'dobby': {
    chapter: [
      [19, ['harry-potter: Boy he warns']],
      [27, ['harry-potter: Boy he wants to send home']],
      [
        35,
        [
          'harry-potter: Boy who sets him free',
          'lucius-malfoy: Master he leaves',
        ],
      ],
    ],
    episode: [],
    film: [
      [
        2,
        [
          'harry-potter: Boy who sets him free',
          'lucius-malfoy: Master he leaves',
        ],
      ],
    ],
  },
  'scabbers': {
    chapter: [[6, ['ron-weasley: Boy he belongs to']]],
    episode: [[2, ['ron-weasley: Boy he belongs to']]],
    film: [[1, ['ron-weasley: Boy he belongs to']]],
  },
  'mrs-norris': {
    chapter: [
      [8, ['filch: Master']],
      [26, ['filch: Master', 'harry-potter: Boy who finds her']],
      [
        33,
        [
          'filch: Master',
          'harry-potter: Boy who finds her',
          'chamber-monster: Monster that petrifies her',
        ],
      ],
    ],
    episode: [],
    film: [
      [1, ['filch: Master']],
      [
        2,
        [
          'filch: Master',
          'harry-potter: Boy who finds her',
          'chamber-monster: Monster that petrifies her',
        ],
      ],
    ],
  },
  'fang': {
    chapter: [
      [8, ['rubeus-hagrid: Master']],
      [
        15,
        [
          'rubeus-hagrid: Master',
          'harry-potter: Boy he goes into the forest with',
          'draco-malfoy: Boy he goes into the forest with',
        ],
      ],
      [
        32,
        [
          'rubeus-hagrid: Master',
          'harry-potter: Boy he follows the spiders with',
          'ron-weasley: Boy he follows the spiders with',
        ],
      ],
    ],
    episode: [],
    film: [
      [
        1,
        [
          'rubeus-hagrid: Master',
          'harry-potter: Boy he goes into the forest with',
          'draco-malfoy: Boy he goes into the forest with',
        ],
      ],
      [
        2,
        [
          'rubeus-hagrid: Master',
          'harry-potter: Boy he follows the spiders with',
          'ron-weasley: Boy he follows the spiders with',
        ],
      ],
    ],
  },
  'hedwig': {
    chapter: [
      [
        20,
        [
          'harry-potter: Boy she belongs to',
          'rubeus-hagrid: Man who bought her',
          'vernon-dursley: Man who locks her up one summer',
        ],
      ],
    ],
    episode: [[2, ['harry-potter: Boy she belongs to']]],
    film: [
      [
        2,
        [
          'harry-potter: Boy she belongs to',
          'rubeus-hagrid: Man who bought her',
          'vernon-dursley: Man who locks her up one summer',
        ],
      ],
    ],
  },
  'errol': {
    chapter: [
      [20, ['ron-weasley: Boy whose letters he carries']],
      [
        23,
        [
          'ron-weasley: Boy he brings a Howler to',
          'molly-weasley: Witch who sends him',
        ],
      ],
    ],
    episode: [],
    film: [
      [
        2,
        [
          'ron-weasley: Boy he brings a Howler to',
          'molly-weasley: Witch who sends him',
        ],
      ],
    ],
  },
  'fawkes': {
    chapter: [
      [
        29,
        [
          'albus-dumbledore: Wizard he lives with',
          'harry-potter: Boy who sees him burn',
        ],
      ],
      [
        34,
        [
          'albus-dumbledore: Wizard he lives with',
          'harry-potter: Boy he saves',
          'chamber-monster: Monster he blinds',
        ],
      ],
    ],
    episode: [],
    film: [
      [
        2,
        [
          'albus-dumbledore: Wizard he lives with',
          'harry-potter: Boy he saves',
          'chamber-monster: Monster he blinds',
        ],
      ],
    ],
  },
  'tom-riddle': {
    chapter: [
      [
        30,
        [
          'harry-potter: Boy who writes in his diary',
          'rubeus-hagrid: Student he accuses',
          'professor-dippet: Headmaster',
          'tom-riddles-father: Father he is named after',
          'marvolo: Grandfather he is named after',
        ],
      ],
      [
        34,
        [
          'lord-voldemort: The name he takes',
          'harry-potter: Boy he wants to kill',
          'ginny-weasley: Girl he controls',
          'rubeus-hagrid: Student he frames',
          'salazar-slytherin: Ancestor',
        ],
      ],
    ],
    episode: [],
    film: [
      [
        2,
        [
          'lord-voldemort: The name he takes',
          'harry-potter: Boy he wants to kill',
          'ginny-weasley: Girl he controls',
          'rubeus-hagrid: Student he frames',
          'salazar-slytherin: Ancestor',
        ],
      ],
    ],
  },
  'tom-riddles-father': {
    chapter: [
      [30, ['tom-riddle: Son']],
      [34, ['tom-riddle: Son he leaves']],
    ],
    episode: [],
    film: [],
  },
  'marvolo': {
    chapter: [[30, ['tom-riddle: Grandson']]],
    episode: [],
    film: [],
  },
  'aragog': {
    chapter: [
      [
        32,
        [
          'rubeus-hagrid: Man who raised him',
          'harry-potter: Boy he leaves to his children',
        ],
      ],
      [
        33,
        [
          'rubeus-hagrid: Man who raised him',
          'mosag: Mate',
          'harry-potter: Boy he leaves to his children',
          'chamber-monster: Creature he fears',
        ],
      ],
    ],
    episode: [],
    film: [
      [
        2,
        [
          'rubeus-hagrid: Man who raised him',
          'harry-potter: Boy he leaves to his children',
        ],
      ],
    ],
  },
  'mosag': {
    chapter: [[32, ['aragog: Mate', 'rubeus-hagrid: Man who found her']]],
    episode: [],
    film: [],
  },
  'chamber-monster': {
    chapter: [
      [
        33,
        [
          'salazar-slytherin: Wizard who left it there',
          'moaning-myrtle: Girl it killed',
          'hermione-granger: Girl who works out what it is',
        ],
      ],
      [
        34,
        [
          'tom-riddle: Heir who sets it on Harry',
          'harry-potter: Boy who kills it',
          'salazar-slytherin: Wizard who left it there',
          'moaning-myrtle: Girl it killed',
          'hermione-granger: Girl who works out what it is',
        ],
      ],
    ],
    episode: [],
    film: [
      [
        2,
        [
          'tom-riddle: Heir who sets it on Harry',
          'harry-potter: Boy who kills it',
          'salazar-slytherin: Wizard who left it there',
          'moaning-myrtle: Girl it killed',
          'hermione-granger: Girl who works out what it is',
        ],
      ],
    ],
  },
  'sorting-hat': {
    chapter: [
      [7, ['harry-potter: Student it hesitates over']],
      [
        29,
        [
          'harry-potter: Student it hesitates over',
          'albus-dumbledore: Headmaster who keeps it',
        ],
      ],
      [
        34,
        [
          'harry-potter: Boy it gives a sword',
          'albus-dumbledore: Headmaster who keeps it',
          'fawkes: Phoenix that carries it',
        ],
      ],
    ],
    episode: [[2, ['harry-potter: Student it puts in Gryffindor']]],
    film: [
      [1, ['harry-potter: Student it hesitates over']],
      [
        2,
        [
          'harry-potter: Boy it gives a sword',
          'albus-dumbledore: Headmaster who keeps it',
          'fawkes: Phoenix that carries it',
        ],
      ],
    ],
  },
  'fat-lady': {
    chapter: [
      [7, ['percy-weasley: Student who gives her the password']],
      [
        9,
        [
          'percy-weasley: Student who gives her the password',
          'neville-longbottom: Student left outside',
        ],
      ],
    ],
    episode: [],
    film: [[1, ['percy-weasley: Student who gives her the password']]],
  },
  'madam-hooch': {
    chapter: [
      [
        9,
        [
          'neville-longbottom: Student who falls',
          'harry-potter: Student who does not listen',
        ],
      ],
    ],
    episode: [],
    film: [
      [
        1,
        [
          'neville-longbottom: Student who falls',
          'harry-potter: Student who does not listen',
        ],
      ],
    ],
  },
  'nearly-headless-nick': {
    chapter: [
      [7, ['harry-potter: Student of his house']],
      [
        8,
        [
          'harry-potter: Student of his house',
          'fat-friar: Ghost he argues with',
        ],
      ],
      [
        25,
        [
          'harry-potter: Guest at his party',
          'fat-friar: Ghost he argues with',
          'patrick-delaney-podmore: Ghost who turns him down',
        ],
      ],
      [
        28,
        [
          'harry-potter: Student who finds him',
          'justin-finch-fletchley: Student attacked with him',
          'patrick-delaney-podmore: Ghost who turns him down',
        ],
      ],
      [
        33,
        [
          'harry-potter: Student who finds him',
          'justin-finch-fletchley: Student attacked with him',
          'chamber-monster: Monster that petrifies him',
        ],
      ],
    ],
    episode: [],
    film: [
      [1, ['harry-potter: Student of his house']],
      [
        2,
        [
          'harry-potter: Student who finds him',
          'justin-finch-fletchley: Student attacked with him',
          'chamber-monster: Monster that petrifies him',
        ],
      ],
    ],
  },
  'bloody-baron': {
    chapter: [
      [
        7,
        [
          'peeves: Poltergeist who fears him',
          'nearly-headless-nick: Ghost of another house',
        ],
      ],
    ],
    episode: [],
    film: [],
  },
  'fat-friar': {
    chapter: [
      [
        7,
        [
          'peeves: Poltergeist he wants to forgive',
          'nearly-headless-nick: Ghost he argues with',
        ],
      ],
    ],
    episode: [],
    film: [],
  },
  'madam-pomfrey': {
    chapter: [
      [9, ['neville-longbottom: Student she heals']],
      [17, ['neville-longbottom: Student she heals', 'harry-potter: Patient']],
      [
        27,
        [
          'neville-longbottom: Student she heals',
          'harry-potter: Patient whose bones she grows back',
        ],
      ],
      [
        29,
        [
          'harry-potter: Patient whose bones she grows back',
          'hermione-granger: Patient',
        ],
      ],
    ],
    episode: [],
    film: [
      [
        2,
        [
          'harry-potter: Patient whose bones she grows back',
          'hermione-granger: Patient',
        ],
      ],
    ],
  },
  'professor-sprout': {
    chapter: [
      [23, ['hermione-granger: Student who knows the answer']],
      [
        26,
        [
          'hermione-granger: Student who knows the answer',
          'mrs-norris: Cat her plants can cure',
        ],
      ],
    ],
    episode: [],
    film: [
      [
        2,
        [
          'hermione-granger: Student who knows the answer',
          'mrs-norris: Cat her plants can cure',
        ],
      ],
    ],
  },
  'patrick-delaney-podmore': {
    chapter: [[25, ['nearly-headless-nick: Ghost he does not let in']]],
    episode: [],
    film: [],
  },
  'wailing-widow': {
    chapter: [[25, ['nearly-headless-nick: Ghost who invites her']]],
    episode: [],
    film: [],
  },
  'moaning-myrtle': {
    chapter: [
      [25, ['peeves: Poltergeist who teases her']],
      [
        27,
        [
          'peeves: Poltergeist who teases her',
          'hermione-granger: Girl who makes a potion in her bathroom',
        ],
      ],
      [
        33,
        [
          'harry-potter: Boy who asks how she died',
          'olive-hornby: Girl who teased her',
          'chamber-monster: Monster that killed her',
          'hermione-granger: Girl who makes a potion in her bathroom',
          'peeves: Poltergeist who teases her',
        ],
      ],
      [
        34,
        [
          'harry-potter: Boy who asks how she died',
          'olive-hornby: Girl who teased her',
          'chamber-monster: Monster that killed her',
          'tom-riddle: Boy who let the monster out',
          'hermione-granger: Girl who makes a potion in her bathroom',
        ],
      ],
    ],
    episode: [],
    film: [
      [
        2,
        [
          'harry-potter: Boy who asks how she died',
          'olive-hornby: Girl who teased her',
          'chamber-monster: Monster that killed her',
          'tom-riddle: Boy who let the monster out',
          'hermione-granger: Girl who makes a potion in her bathroom',
        ],
      ],
    ],
  },
  'professor-binns': {
    chapter: [
      [
        26,
        [
          'hermione-granger: Student who asks about the Chamber',
          'salazar-slytherin: Founder he tells the class about',
        ],
      ],
    ],
    episode: [],
    film: [],
  },
  'godric-gryffindor': {
    chapter: [
      [
        26,
        [
          'salazar-slytherin: Founder he quarrels with',
          'helga-hufflepuff: Founder with him',
          'rowena-ravenclaw: Founder with him',
        ],
      ],
      [
        35,
        [
          'harry-potter: Boy who finds his sword',
          'salazar-slytherin: Founder he quarrels with',
          'helga-hufflepuff: Founder with him',
          'rowena-ravenclaw: Founder with him',
        ],
      ],
    ],
    episode: [],
    film: [
      [
        2,
        [
          'harry-potter: Boy who finds his sword',
          'salazar-slytherin: Founder he quarrels with',
          'helga-hufflepuff: Founder with him',
          'rowena-ravenclaw: Founder with him',
        ],
      ],
    ],
  },
  'helga-hufflepuff': {
    chapter: [
      [
        26,
        [
          'salazar-slytherin: Founder she quarrels with',
          'godric-gryffindor: Founder with her',
          'rowena-ravenclaw: Founder with her',
        ],
      ],
    ],
    episode: [],
    film: [
      [
        2,
        [
          'salazar-slytherin: Founder she quarrels with',
          'godric-gryffindor: Founder with her',
          'rowena-ravenclaw: Founder with her',
        ],
      ],
    ],
  },
  'rowena-ravenclaw': {
    chapter: [
      [
        26,
        [
          'salazar-slytherin: Founder she quarrels with',
          'godric-gryffindor: Founder with her',
          'helga-hufflepuff: Founder with her',
        ],
      ],
    ],
    episode: [],
    film: [
      [
        2,
        [
          'salazar-slytherin: Founder she quarrels with',
          'godric-gryffindor: Founder with her',
          'helga-hufflepuff: Founder with her',
        ],
      ],
    ],
  },
  'salazar-slytherin': {
    chapter: [
      [
        26,
        [
          'godric-gryffindor: Founder he quarrels with',
          'helga-hufflepuff: Founder he quarrels with',
          'rowena-ravenclaw: Founder he quarrels with',
        ],
      ],
      [
        33,
        [
          'godric-gryffindor: Founder he quarrels with',
          'helga-hufflepuff: Founder he quarrels with',
          'rowena-ravenclaw: Founder he quarrels with',
          'chamber-monster: Monster he leaves behind',
        ],
      ],
      [
        34,
        [
          'godric-gryffindor: Founder he quarrels with',
          'helga-hufflepuff: Founder he quarrels with',
          'rowena-ravenclaw: Founder he quarrels with',
          'chamber-monster: Monster he leaves behind',
          'tom-riddle: Heir',
        ],
      ],
    ],
    episode: [],
    film: [
      [
        2,
        [
          'godric-gryffindor: Founder he quarrels with',
          'helga-hufflepuff: Founder he quarrels with',
          'rowena-ravenclaw: Founder he quarrels with',
          'chamber-monster: Monster he leaves behind',
          'tom-riddle: Heir',
        ],
      ],
    ],
  },
  'madam-pince': {
    chapter: [[27, ['hermione-granger: Student with a signed note']]],
    episode: [],
    film: [],
  },
  'professor-sinistra': {
    chapter: [
      [
        28,
        [
          'justin-finch-fletchley: Student she carries',
          'flitwick: Colleague who helps her',
        ],
      ],
    ],
    episode: [],
    film: [],
  },
  'professor-dippet': {
    chapter: [
      [
        30,
        [
          'tom-riddle: Student he cannot help',
          'albus-dumbledore: Teacher at his school',
          'rubeus-hagrid: Student he expels',
        ],
      ],
    ],
    episode: [],
    film: [],
  },
  'lee-jordan': {
    chapter: [
      [6, ['fred-weasley: Friend', 'george-weasley: Friend']],
      [
        11,
        [
          'fred-weasley: Friend',
          'george-weasley: Friend',
          'harry-potter: Player he talks about',
          'minerva-mcgonagall: Teacher who keeps him in order',
        ],
      ],
    ],
    episode: [],
    film: [],
  },
  'seamus-finnigan': {
    chapter: [
      [7, ['nearly-headless-nick: Ghost he questions']],
      [11, ['dean-thomas: Friend', 'nearly-headless-nick: Ghost he questions']],
    ],
    episode: [],
    film: [],
  },
  'lavender-brown': {
    chapter: [
      [10, ['parvati-patil: Girl in her house']],
      [
        28,
        [
          'parvati-patil: Girl in her house',
          'gilderoy-lockhart: Teacher she helps',
        ],
      ],
    ],
    episode: [],
    film: [],
  },
  'hannah-abbott': {
    chapter: [
      [
        28,
        [
          'ernie-macmillan: Friend',
          'harry-potter: Boy she is unsure about',
          'justin-finch-fletchley: Friend',
        ],
      ],
      [
        32,
        [
          'ernie-macmillan: Friend',
          'harry-potter: Boy she apologises to',
          'justin-finch-fletchley: Friend',
        ],
      ],
    ],
    episode: [],
    film: [],
  },
  'justin-finch-fletchley': {
    chapter: [
      [23, ['harry-potter: Boy he is glad to meet']],
      [
        28,
        [
          'harry-potter: Boy he is afraid of',
          'ernie-macmillan: Friend',
          'nearly-headless-nick: Ghost found with him',
        ],
      ],
      [
        33,
        [
          'harry-potter: Boy he is afraid of',
          'nearly-headless-nick: Ghost found with him',
          'chamber-monster: Monster that petrifies him',
        ],
      ],
      [
        35,
        [
          'harry-potter: Boy he apologises to',
          'nearly-headless-nick: Ghost found with him',
          'chamber-monster: Monster that petrifies him',
        ],
      ],
    ],
    episode: [],
    film: [
      [
        2,
        [
          'harry-potter: Boy he is afraid of',
          'nearly-headless-nick: Ghost found with him',
          'chamber-monster: Monster that petrifies him',
        ],
      ],
    ],
  },
  'terry-boot': {
    chapter: [[28, ['gilderoy-lockhart: Teacher who opens the Duelling Club']]],
    episode: [],
    film: [],
  },
  'millicent-bulstrode': {
    chapter: [
      [28, ['hermione-granger: Girl she fights']],
      [29, ['hermione-granger: Girl who wants to look like her']],
    ],
    episode: [],
    film: [[2, ['hermione-granger: Girl who wants to look like her']]],
  },
  'oliver-wood': {
    chapter: [
      [
        9,
        [
          'harry-potter: New Seeker',
          'minerva-mcgonagall: Teacher who finds him a Seeker',
        ],
      ],
      [
        11,
        [
          'harry-potter: Seeker he trains',
          'minerva-mcgonagall: Teacher who finds him a Seeker',
          'marcus-flint: Rival captain',
        ],
      ],
    ],
    episode: [],
    film: [
      [
        1,
        [
          'harry-potter: Seeker he trains',
          'minerva-mcgonagall: Teacher who finds him a Seeker',
          'marcus-flint: Rival captain',
        ],
      ],
    ],
  },
  'parvati-patil': {
    chapter: [
      [
        9,
        [
          'neville-longbottom: Classmate she defends',
          'pansy-parkinson: Girl who makes fun of her',
        ],
      ],
      [
        10,
        [
          'neville-longbottom: Classmate she defends',
          'pansy-parkinson: Girl who makes fun of her',
          'lavender-brown: Girl in her house',
        ],
      ],
    ],
    episode: [],
    film: [],
  },
  'pansy-parkinson': {
    chapter: [
      [
        9,
        [
          'parvati-patil: Girl she makes fun of',
          'neville-longbottom: Boy she laughs at',
        ],
      ],
    ],
    episode: [],
    film: [],
  },
  'dean-thomas': {
    chapter: [
      [
        11,
        [
          'seamus-finnigan: Friend',
          'ron-weasley: Classmate who does not understand football',
          'harry-potter: Classmate he supports',
        ],
      ],
    ],
    episode: [],
    film: [],
  },
  'angelina-johnson': {
    chapter: [
      [
        11,
        [
          'oliver-wood: Captain',
          'alicia-spinnet: Chaser with her',
          'katie-bell: Chaser with her',
        ],
      ],
    ],
    episode: [],
    film: [
      [
        1,
        [
          'oliver-wood: Captain',
          'alicia-spinnet: Chaser with her',
          'katie-bell: Chaser with her',
        ],
      ],
    ],
  },
  'alicia-spinnet': {
    chapter: [
      [
        11,
        [
          'oliver-wood: Captain',
          'angelina-johnson: Chaser with her',
          'katie-bell: Chaser with her',
        ],
      ],
      [
        24,
        [
          'oliver-wood: Captain',
          'angelina-johnson: Chaser with her',
          'katie-bell: Chaser with her',
          'draco-malfoy: Boy she shouts at',
        ],
      ],
    ],
    episode: [],
    film: [
      [
        1,
        [
          'oliver-wood: Captain',
          'angelina-johnson: Chaser with her',
          'katie-bell: Chaser with her',
        ],
      ],
    ],
  },
  'katie-bell': {
    chapter: [
      [
        11,
        [
          'oliver-wood: Captain',
          'angelina-johnson: Chaser with her',
          'alicia-spinnet: Chaser with her',
        ],
      ],
    ],
    episode: [],
    film: [
      [
        1,
        [
          'oliver-wood: Captain',
          'angelina-johnson: Chaser with her',
          'alicia-spinnet: Chaser with her',
        ],
      ],
    ],
  },
  'marcus-flint': {
    chapter: [
      [11, ['oliver-wood: Rival captain']],
      [
        24,
        [
          'oliver-wood: Rival captain',
          'draco-malfoy: Seeker he brings into the team',
          'lucius-malfoy: Man who pays for the brooms',
        ],
      ],
    ],
    episode: [],
    film: [
      [1, ['oliver-wood: Rival captain']],
      [
        2,
        [
          'oliver-wood: Rival captain',
          'draco-malfoy: Seeker he brings into the team',
          'lucius-malfoy: Man who pays for the brooms',
        ],
      ],
    ],
  },
  'adrian-pucey': {
    chapter: [[11, ['marcus-flint: Captain in Harry’s first match']]],
    episode: [],
    film: [[1, ['marcus-flint: Captain in Harry’s first match']]],
  },
  'bletchley': {
    chapter: [
      [
        11,
        [
          'marcus-flint: Captain',
          'angelina-johnson: Player who scores against him',
        ],
      ],
    ],
    episode: [],
    film: [],
  },
  'colin-creevey': {
    chapter: [
      [23, ['harry-potter: His hero', 'draco-malfoy: Boy who mocks him']],
      [
        33,
        [
          'harry-potter: His hero',
          'chamber-monster: Monster that petrifies him',
        ],
      ],
    ],
    episode: [],
    film: [
      [
        2,
        [
          'harry-potter: His hero',
          'chamber-monster: Monster that petrifies him',
        ],
      ],
    ],
  },
  'ernie-macmillan': {
    chapter: [
      [
        28,
        [
          'harry-potter: Boy he accuses',
          'justin-finch-fletchley: Friend he tells to hide',
          'hannah-abbott: Friend',
        ],
      ],
      [
        32,
        [
          'harry-potter: Boy he apologises to',
          'justin-finch-fletchley: Friend he tells to hide',
          'hannah-abbott: Friend',
        ],
      ],
    ],
    episode: [],
    film: [],
  },
  'miss-fawcett': {
    chapter: [[28, ['gilderoy-lockhart: Teacher who opens the Duelling Club']]],
    episode: [],
    film: [],
  },
  'olive-hornby': {
    chapter: [[33, ['moaning-myrtle: Girl she teases']]],
    episode: [],
    film: [[2, ['moaning-myrtle: Girl she teases']]],
  },
  'penelope-clearwater': {
    chapter: [
      [
        35,
        [
          'percy-weasley: Boyfriend',
          'hermione-granger: Girl attacked with her',
        ],
      ],
    ],
    episode: [],
    film: [],
  },
}

/** Named in the story, but with nobody of the archive to be tied to. */
export const CARDLESS = new Set([
  'miranda-goshawk',
  'celestina-warbeck',
  'mortlake',
  'hetty-bayliss',
  'angus-fleet',
  'ogden',
  'madam-nettles',
  'warlock-prod',
])

/** The pages the second story adds to the first story's characters. */
export const RETURNING_CARD_PAGES: Pages = {
  'albus-dumbledore': {
    chapter: [
      [
        29,
        [
          'harry-potter: Pupil he believes',
          'minerva-mcgonagall: His deputy',
          'rubeus-hagrid: Man he trusts',
          'neville-longbottom: Pupil he rewards',
          'fawkes: His phoenix',
        ],
      ],
      [
        31,
        [
          'harry-potter: Pupil he believes',
          'minerva-mcgonagall: His deputy',
          'rubeus-hagrid: Man he defends',
          'lucius-malfoy: Governor who has him suspended',
          'fawkes: His phoenix',
        ],
      ],
      [
        35,
        [
          'harry-potter: Pupil he reassures',
          'minerva-mcgonagall: His deputy',
          'rubeus-hagrid: Man he defends',
          'lucius-malfoy: Governor who wanted him gone',
          'fawkes: His phoenix',
        ],
      ],
    ],
    episode: [],
    film: [
      [
        2,
        [
          'harry-potter: Pupil he reassures',
          'minerva-mcgonagall: His deputy',
          'rubeus-hagrid: Man he defends',
          'lucius-malfoy: Governor who wanted him gone',
          'fawkes: His phoenix',
        ],
      ],
    ],
  },
  'minerva-mcgonagall': {
    chapter: [
      [
        22,
        [
          'albus-dumbledore: Headmaster she works for',
          'harry-potter: Pupil she punishes',
          'ron-weasley: Pupil she punishes',
          'hermione-granger: Pupil she punishes',
          'draco-malfoy: Pupil she punishes',
        ],
      ],
      [
        31,
        [
          'albus-dumbledore: Headmaster she works for',
          'harry-potter: Pupil she punishes',
          'ron-weasley: Pupil she punishes',
          'hermione-granger: Pupil who is attacked',
        ],
      ],
    ],
    episode: [],
    film: [
      [
        2,
        [
          'albus-dumbledore: Headmaster she works for',
          'harry-potter: Pupil she punishes',
          'ron-weasley: Pupil she punishes',
          'hermione-granger: Pupil who is attacked',
        ],
      ],
    ],
  },
  'rubeus-hagrid': {
    chapter: [
      [
        30,
        [
          'harry-potter: Friend',
          'ron-weasley: Friend',
          'hermione-granger: Friend',
          'albus-dumbledore: Wizard who trusts him',
          'tom-riddle: Student who accuses him',
        ],
      ],
      [
        31,
        [
          'harry-potter: Friend',
          'ron-weasley: Friend',
          'albus-dumbledore: Wizard who trusts him',
          'tom-riddle: Student who accuses him',
          'cornelius-fudge: Minister who takes him away',
        ],
      ],
      [
        32,
        [
          'harry-potter: Friend',
          'albus-dumbledore: Wizard who trusts him',
          'tom-riddle: Student who accuses him',
          'cornelius-fudge: Minister who takes him away',
          'aragog: Spider he raised',
        ],
      ],
      [
        35,
        [
          'harry-potter: Friend',
          'albus-dumbledore: Wizard who trusts him',
          'tom-riddle: Student who framed him',
          'cornelius-fudge: Minister who locks him up by mistake',
          'aragog: Spider he raised',
        ],
      ],
    ],
    episode: [],
    film: [
      [
        2,
        [
          'harry-potter: Friend',
          'albus-dumbledore: Wizard who trusts him',
          'tom-riddle: Student who framed him',
          'cornelius-fudge: Minister who locks him up by mistake',
          'aragog: Spider he raised',
        ],
      ],
    ],
  },
  'harry-potter': {
    chapter: [
      [
        19,
        [
          'ron-weasley: Best friend',
          'hermione-granger: Friend',
          'albus-dumbledore: Headmaster who explains',
          'lord-voldemort: Enemy',
          'dobby: House-elf who warns him',
        ],
      ],
      [
        21,
        [
          'ron-weasley: Best friend',
          'hermione-granger: Friend',
          'lord-voldemort: Enemy',
          'dobby: House-elf who warns him',
          'gilderoy-lockhart: Writer who uses his fame',
        ],
      ],
      [
        27,
        [
          'ron-weasley: Best friend',
          'hermione-granger: Friend',
          'lord-voldemort: Enemy',
          'dobby: House-elf who wants him to leave',
          'gilderoy-lockhart: Writer who uses his fame',
        ],
      ],
      [
        30,
        [
          'ron-weasley: Best friend',
          'hermione-granger: Friend',
          'lord-voldemort: Enemy',
          'dobby: House-elf who wants him to leave',
          'tom-riddle: Boy from the diary',
        ],
      ],
      [
        33,
        [
          'ron-weasley: Best friend',
          'hermione-granger: Friend who finds the answer',
          'lord-voldemort: Enemy',
          'dobby: House-elf who wants him to leave',
          'tom-riddle: Boy from the diary',
        ],
      ],
      [
        34,
        [
          'ron-weasley: Best friend',
          'hermione-granger: Friend who finds the answer',
          'albus-dumbledore: Headmaster who explains',
          'dobby: House-elf who wants him to leave',
          'tom-riddle: Enemy from the diary',
        ],
      ],
      [
        35,
        [
          'ron-weasley: Best friend',
          'hermione-granger: Friend who finds the answer',
          'albus-dumbledore: Headmaster who reassures him',
          'dobby: House-elf he sets free',
          'tom-riddle: Enemy from the diary',
        ],
      ],
    ],
    episode: [],
    film: [
      [
        2,
        [
          'ron-weasley: Best friend',
          'hermione-granger: Friend who finds the answer',
          'albus-dumbledore: Headmaster who reassures him',
          'dobby: House-elf he sets free',
          'tom-riddle: Enemy from the diary',
        ],
      ],
    ],
  },
  'lord-voldemort': {
    chapter: [
      [
        34,
        [
          'harry-potter: Boy who stands in his way',
          'tom-riddle: Himself at sixteen',
          'quirrell: Servant whose body he shared',
          'salazar-slytherin: Ancestor',
          'firenze: Centaur who drives him away',
        ],
      ],
    ],
    episode: [],
    film: [
      [
        2,
        [
          'harry-potter: Boy who stands in his way',
          'tom-riddle: Himself at sixteen',
          'quirrell: Servant whose body he shared',
          'salazar-slytherin: Ancestor',
          'firenze: Centaur who drives him away',
        ],
      ],
    ],
  },
  'vernon-dursley': {
    chapter: [
      [
        18,
        [
          'petunia-dursley: Wife',
          'dudley-dursley: Son',
          'harry-potter: Nephew he keeps from magic',
          'rubeus-hagrid: Visitor he cannot stop',
          'mr-mason: Client he invites to dinner',
        ],
      ],
      [
        19,
        [
          'petunia-dursley: Wife',
          'dudley-dursley: Son',
          'harry-potter: Nephew he locks in',
          'mr-mason: Client he invites to dinner',
        ],
      ],
    ],
    episode: [],
    film: [
      [
        2,
        [
          'petunia-dursley: Wife',
          'dudley-dursley: Son',
          'harry-potter: Nephew he locks in',
          'mr-mason: Client he invites to dinner',
        ],
      ],
    ],
  },
  'ron-weasley': {
    chapter: [
      [
        20,
        [
          'harry-potter: Best friend',
          'hermione-granger: Friend he first offends',
          'draco-malfoy: Boy who insults him',
          'molly-weasley: Mother',
          'arthur-weasley: Father',
        ],
      ],
      [
        23,
        [
          'harry-potter: Best friend',
          'hermione-granger: Friend he first offends',
          'draco-malfoy: Boy who insults him',
          'molly-weasley: Mother who sends him a Howler',
          'arthur-weasley: Father',
        ],
      ],
      [
        24,
        [
          'harry-potter: Best friend',
          'hermione-granger: Friend he first offends',
          'draco-malfoy: Boy he tries to curse',
          'molly-weasley: Mother who sends him a Howler',
          'arthur-weasley: Father',
        ],
      ],
      [
        33,
        [
          'harry-potter: Best friend',
          'hermione-granger: Friend he first offends',
          'draco-malfoy: Boy he tries to curse',
          'ginny-weasley: Sister he goes to save',
          'molly-weasley: Mother who sends him a Howler',
        ],
      ],
    ],
    episode: [],
    film: [
      [
        2,
        [
          'harry-potter: Best friend',
          'hermione-granger: Friend he first offends',
          'draco-malfoy: Boy he tries to curse',
          'ginny-weasley: Sister he goes to save',
          'molly-weasley: Mother who sends him a Howler',
        ],
      ],
    ],
  },
  'hermione-granger': {
    chapter: [
      [
        21,
        [
          'harry-potter: Friend',
          'ron-weasley: Friend',
          'rubeus-hagrid: Friend',
          'mr-granger: Father',
          'mrs-granger: Mother',
        ],
      ],
      [
        24,
        [
          'harry-potter: Friend',
          'ron-weasley: Friend',
          'draco-malfoy: Boy who insults her',
          'mr-granger: Father',
          'mrs-granger: Mother',
        ],
      ],
      [
        33,
        [
          'harry-potter: Friend',
          'ron-weasley: Friend',
          'draco-malfoy: Boy who insults her',
          'chamber-monster: Monster that petrifies her',
          'rubeus-hagrid: Friend',
        ],
      ],
    ],
    episode: [],
    film: [
      [
        2,
        [
          'harry-potter: Friend',
          'ron-weasley: Friend',
          'draco-malfoy: Boy who insults her',
          'chamber-monster: Monster that petrifies her',
          'rubeus-hagrid: Friend',
        ],
      ],
    ],
  },
  'draco-malfoy': {
    chapter: [
      [
        20,
        [
          'harry-potter: Rival',
          'ron-weasley: Boy he insults',
          'crabbe: Boy who follows him',
          'goyle: Boy who follows him',
          'lucius-malfoy: Father',
        ],
      ],
      [
        24,
        [
          'harry-potter: Rival Seeker',
          'hermione-granger: Girl he insults',
          'crabbe: Boy who follows him',
          'goyle: Boy who follows him',
          'lucius-malfoy: Father',
        ],
      ],
    ],
    episode: [],
    film: [
      [
        2,
        [
          'harry-potter: Rival Seeker',
          'hermione-granger: Girl he insults',
          'crabbe: Boy who follows him',
          'goyle: Boy who follows him',
          'lucius-malfoy: Father',
        ],
      ],
    ],
  },
  'crabbe': {
    chapter: [
      [
        29,
        [
          'draco-malfoy: Boy he follows',
          'goyle: Companion',
          'ron-weasley: Boy who takes his place',
        ],
      ],
    ],
    episode: [],
    film: [
      [
        2,
        [
          'draco-malfoy: Boy he follows',
          'goyle: Companion',
          'ron-weasley: Boy who takes his place',
        ],
      ],
    ],
  },
  'goyle': {
    chapter: [
      [
        29,
        [
          'draco-malfoy: Boy he follows',
          'crabbe: Companion',
          'harry-potter: Boy who takes his place',
        ],
      ],
    ],
    episode: [],
    film: [
      [
        2,
        [
          'draco-malfoy: Boy he follows',
          'crabbe: Companion',
          'harry-potter: Boy who takes his place',
        ],
      ],
    ],
  },
  'percy-weasley': {
    chapter: [
      [
        20,
        [
          'molly-weasley: Mother',
          'ron-weasley: Younger brother',
          'fred-weasley: Younger brother',
          'george-weasley: Younger brother',
          'ginny-weasley: Younger sister',
        ],
      ],
      [
        35,
        [
          'penelope-clearwater: Girlfriend',
          'molly-weasley: Mother',
          'arthur-weasley: Father',
          'ron-weasley: Younger brother',
          'ginny-weasley: Younger sister',
        ],
      ],
    ],
    episode: [],
    film: [
      [
        2,
        [
          'molly-weasley: Mother',
          'ron-weasley: Younger brother',
          'fred-weasley: Younger brother',
          'george-weasley: Younger brother',
          'ginny-weasley: Younger sister',
        ],
      ],
    ],
  },
  'fred-weasley': {
    chapter: [
      [
        20,
        [
          'george-weasley: Twin brother',
          'ron-weasley: Younger brother',
          'molly-weasley: Mother',
          'arthur-weasley: Father',
          'harry-potter: Friend he rescues',
        ],
      ],
    ],
    episode: [],
    film: [
      [
        2,
        [
          'george-weasley: Twin brother',
          'ron-weasley: Younger brother',
          'molly-weasley: Mother',
          'arthur-weasley: Father',
          'harry-potter: Friend he rescues',
        ],
      ],
    ],
  },
  'george-weasley': {
    chapter: [
      [
        20,
        [
          'fred-weasley: Twin brother',
          'ron-weasley: Younger brother',
          'molly-weasley: Mother',
          'arthur-weasley: Father',
          'harry-potter: Friend he rescues',
        ],
      ],
    ],
    episode: [],
    film: [
      [
        2,
        [
          'fred-weasley: Twin brother',
          'ron-weasley: Younger brother',
          'molly-weasley: Mother',
          'arthur-weasley: Father',
          'harry-potter: Friend he rescues',
        ],
      ],
    ],
  },
  'ginny-weasley': {
    chapter: [
      [
        20,
        [
          'molly-weasley: Mother',
          'arthur-weasley: Father',
          'ron-weasley: Older brother',
          'percy-weasley: Older brother',
          'harry-potter: Guest she is shy with',
        ],
      ],
      [
        34,
        [
          'harry-potter: Boy who saves her',
          'tom-riddle: Boy in the diary',
          'ron-weasley: Older brother',
          'molly-weasley: Mother',
          'arthur-weasley: Father',
        ],
      ],
      [
        35,
        [
          'harry-potter: Boy who saves her',
          'tom-riddle: Boy in the diary',
          'lucius-malfoy: Man who gives her the diary',
          'ron-weasley: Older brother',
          'molly-weasley: Mother',
        ],
      ],
    ],
    episode: [],
    film: [
      [
        2,
        [
          'harry-potter: Boy who saves her',
          'tom-riddle: Boy in the diary',
          'lucius-malfoy: Man who gives her the diary',
          'ron-weasley: Older brother',
          'molly-weasley: Mother',
        ],
      ],
    ],
  },
  'severus-snape': {
    chapter: [
      [
        28,
        [
          'harry-potter: Pupil he protects',
          'quirrell: Colleague he suspected',
          'hermione-granger: Pupil who sets fire to his robes',
          'gilderoy-lockhart: Colleague he disarms',
          'filch: Caretaker who warns him',
        ],
      ],
    ],
    episode: [],
    film: [
      [
        2,
        [
          'harry-potter: Pupil he protects',
          'quirrell: Colleague he suspected',
          'hermione-granger: Pupil who sets fire to his robes',
          'gilderoy-lockhart: Colleague he disarms',
          'filch: Caretaker who warns him',
        ],
      ],
    ],
  },
  'filch': {
    chapter: [
      [
        26,
        [
          'harry-potter: Pupil he blames',
          'mrs-norris: His cat',
          'severus-snape: Teacher he turns to',
        ],
      ],
      [
        27,
        [
          'harry-potter: Pupil he blames',
          'mrs-norris: His cat',
          'hermione-granger: Pupil he catches',
          'severus-snape: Teacher he turns to',
          'peeves: Poltergeist who defies him',
        ],
      ],
    ],
    episode: [],
    film: [
      [
        2,
        [
          'harry-potter: Pupil he blames',
          'mrs-norris: His cat',
          'severus-snape: Teacher he turns to',
        ],
      ],
    ],
  },
  'peeves': {
    chapter: [
      [
        25,
        [
          'filch: Caretaker he annoys',
          'harry-potter: Pupil who tricks him',
          'moaning-myrtle: Ghost he teases',
          'percy-weasley: Student he ignores',
          'neville-longbottom: Boy he hits',
        ],
      ],
      [
        28,
        [
          'filch: Caretaker he annoys',
          'harry-potter: Pupil he gives away',
          'moaning-myrtle: Ghost he teases',
          'percy-weasley: Student he ignores',
          'neville-longbottom: Boy he hits',
        ],
      ],
    ],
    episode: [],
    film: [],
  },
}
