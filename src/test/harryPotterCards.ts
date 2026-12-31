import type { Medium } from '~/lib/progress/spoiler'

/** One page of cards: the count it opens at, then its cards as `person: type`. */
export type CardStep = [count: number, cards: string[]]

/**
 * Every page of cards of Harry Potter's first story, by the count it opens at
 * in each medium: who is on it and, in English, as what. The summaries are
 * not here. The counts are where the Harry Potter Wiki's chapter, episode and
 * film pages tell the cards (#2585); a medium with no step has not told the
 * owner. Four are later on purpose: Goyle on Ron (told in chapter 6),
 * Hagrid on Hermione at 15 (told in 14) and Filch on Peeves at 13 wait behind
 * an entry the film shares, and McGonagall on Hermione waits for Hermione's
 * record in episode 2. Change a row only with the scene that moves it.
 */
export const HARRY_POTTER_CARD_PAGES: Record<
  string,
  Record<Medium, CardStep[]>
> = {
  'albus-dumbledore': {
    chapter: [
      [
        1,
        [
          'harry-potter: Baby he leaves with his aunt',
          'minerva-mcgonagall: Witch who waits for him',
          'rubeus-hagrid: Man he trusts',
        ],
      ],
      [
        4,
        [
          'harry-potter: Baby he leaves with his aunt',
          'minerva-mcgonagall: His deputy',
          'rubeus-hagrid: Man he trusts',
        ],
      ],
      [
        12,
        [
          'harry-potter: Pupil he finds at the mirror',
          'minerva-mcgonagall: His deputy',
          'rubeus-hagrid: Man he trusts',
        ],
      ],
      [
        17,
        [
          'harry-potter: Pupil he watches over',
          'minerva-mcgonagall: His deputy',
          'rubeus-hagrid: Man he trusts',
          'neville-longbottom: Pupil he rewards',
        ],
      ],
    ],
    episode: [
      [
        1,
        [
          'harry-potter: Baby he leaves with his aunt',
          'minerva-mcgonagall: Witch who waits for him',
          'rubeus-hagrid: Man he trusts',
        ],
      ],
      [
        2,
        [
          'harry-potter: Baby he leaves with his aunt',
          'minerva-mcgonagall: His deputy',
          'rubeus-hagrid: Man he trusts',
        ],
      ],
    ],
    film: [
      [
        1,
        [
          'harry-potter: Pupil he watches over',
          'minerva-mcgonagall: His deputy',
          'rubeus-hagrid: Man he trusts',
          'neville-longbottom: Pupil he rewards',
        ],
      ],
    ],
  },
  'minerva-mcgonagall': {
    chapter: [
      [
        1,
        [
          'albus-dumbledore: Wizard she waits for',
          'harry-potter: Baby left with his relatives',
        ],
      ],
      [
        4,
        [
          'albus-dumbledore: Headmaster she works for',
          'harry-potter: Baby left with his relatives',
        ],
      ],
      [
        7,
        [
          'albus-dumbledore: Headmaster she works for',
          'harry-potter: First-year she welcomes',
        ],
      ],
      [
        9,
        [
          'albus-dumbledore: Headmaster she works for',
          'harry-potter: Seeker she chooses',
        ],
      ],
      [
        15,
        [
          'albus-dumbledore: Headmaster she works for',
          'harry-potter: Pupil she chooses and punishes',
          'hermione-granger: Pupil she punishes',
          'draco-malfoy: Pupil she punishes',
        ],
      ],
    ],
    episode: [
      [
        1,
        [
          'albus-dumbledore: Wizard she waits for',
          'harry-potter: Baby left with his relatives',
        ],
      ],
      [
        2,
        [
          'albus-dumbledore: Headmaster she works for',
          'harry-potter: First-year she welcomes',
          'hermione-granger: Pupil she invites',
        ],
      ],
    ],
    film: [
      [
        1,
        [
          'albus-dumbledore: Headmaster she works for',
          'harry-potter: Pupil she chooses and punishes',
          'hermione-granger: Pupil she punishes',
          'draco-malfoy: Pupil she punishes',
        ],
      ],
    ],
  },
  'rubeus-hagrid': {
    chapter: [
      [
        1,
        [
          'albus-dumbledore: Wizard who trusts him',
          'harry-potter: Baby he brings',
        ],
      ],
      [
        4,
        [
          'harry-potter: Boy he comes to fetch',
          'albus-dumbledore: Wizard who trusts him',
          'vernon-dursley: Uncle who hid the letters',
          'dudley-dursley: Boy he gives a tail',
        ],
      ],
      [
        14,
        [
          'harry-potter: Friend',
          'ron-weasley: Friend',
          'hermione-granger: Friend',
          'albus-dumbledore: Wizard who trusts him',
          'dudley-dursley: Boy he gives a tail',
        ],
      ],
      [
        15,
        [
          'harry-potter: Friend',
          'ron-weasley: Friend',
          'hermione-granger: Friend who gets him to talk',
          'albus-dumbledore: Wizard who trusts him',
          'dudley-dursley: Boy he gives a tail',
        ],
      ],
      [
        17,
        [
          'harry-potter: Friend',
          'ron-weasley: Friend',
          'hermione-granger: Friend who gets him to talk',
          'albus-dumbledore: Wizard who trusts him',
          'quirrell: Stranger who tricks him',
        ],
      ],
    ],
    episode: [
      [
        1,
        [
          'harry-potter: Boy he comes to fetch',
          'albus-dumbledore: Wizard who trusts him',
          'vernon-dursley: Uncle who hid the letters',
          'dudley-dursley: Boy he gives a tail',
        ],
      ],
    ],
    film: [
      [
        1,
        [
          'harry-potter: Friend',
          'ron-weasley: Friend',
          'hermione-granger: Friend',
          'albus-dumbledore: Wizard who trusts him',
          'dudley-dursley: Boy he gives a tail',
        ],
      ],
    ],
  },
  'harry-potter': {
    chapter: [
      [
        1,
        [
          'lord-voldemort: Wizard who killed his parents',
          'albus-dumbledore: Wizard who leaves him there',
          'rubeus-hagrid: Man who brings him',
          'petunia-dursley: Aunt',
          'dudley-dursley: Cousin',
        ],
      ],
      [
        4,
        [
          'rubeus-hagrid: Man who tells him he is a wizard',
          'lord-voldemort: Wizard who killed his parents',
          'petunia-dursley: Aunt who hid the truth',
          'vernon-dursley: Uncle',
          'dudley-dursley: Cousin who bullies him',
        ],
      ],
      [
        7,
        [
          'ron-weasley: Friend',
          'hermione-granger: First-year in his house',
          'rubeus-hagrid: Man who tells him he is a wizard',
          'draco-malfoy: Boy whose friendship he refuses',
          'severus-snape: Teacher who stares at him',
        ],
      ],
      [
        8,
        [
          'ron-weasley: Friend',
          'hermione-granger: First-year in his house',
          'rubeus-hagrid: Man who tells him he is a wizard',
          'draco-malfoy: Boy whose friendship he refuses',
          'severus-snape: Teacher who humiliates him',
        ],
      ],
      [
        10,
        [
          'ron-weasley: Friend',
          'hermione-granger: Friend',
          'rubeus-hagrid: Man who tells him he is a wizard',
          'draco-malfoy: Boy whose friendship he refuses',
          'severus-snape: Teacher who humiliates him',
        ],
      ],
      [
        13,
        [
          'ron-weasley: Friend',
          'hermione-granger: Friend',
          'rubeus-hagrid: Man who tells him he is a wizard',
          'draco-malfoy: Boy whose friendship he refuses',
          'severus-snape: Teacher he suspects',
        ],
      ],
      [
        17,
        [
          'ron-weasley: Best friend',
          'hermione-granger: Friend',
          'albus-dumbledore: Headmaster who explains',
          'severus-snape: Teacher he suspects wrongly',
          'lord-voldemort: Enemy',
        ],
      ],
    ],
    episode: [
      [
        1,
        [
          'rubeus-hagrid: Man who tells him he is a wizard',
          'lord-voldemort: Wizard who killed his parents',
          'petunia-dursley: Aunt who hid the truth',
          'vernon-dursley: Uncle',
          'dudley-dursley: Cousin who bullies him',
        ],
      ],
      [
        2,
        [
          'ron-weasley: Friend',
          'hermione-granger: First-year in his house',
          'rubeus-hagrid: Man who tells him he is a wizard',
          'draco-malfoy: Boy whose friendship he refuses',
          'severus-snape: Teacher who stares at him',
        ],
      ],
    ],
    film: [
      [
        1,
        [
          'ron-weasley: Best friend',
          'hermione-granger: Friend',
          'albus-dumbledore: Headmaster who explains',
          'severus-snape: Teacher he suspects wrongly',
          'lord-voldemort: Enemy',
        ],
      ],
    ],
  },
  'lord-voldemort': {
    chapter: [
      [1, ['harry-potter: Child he could not kill']],
      [
        15,
        [
          'harry-potter: Child he could not kill',
          'firenze: Centaur who drives him away',
        ],
      ],
      [
        17,
        [
          'harry-potter: Boy who stands in his way',
          'quirrell: Servant whose body he shared',
          'firenze: Centaur who drives him away',
        ],
      ],
    ],
    episode: [[1, ['harry-potter: Child he could not kill']]],
    film: [
      [
        1,
        [
          'harry-potter: Boy who stands in his way',
          'quirrell: Servant whose body he shared',
          'firenze: Centaur who drives him away',
        ],
      ],
    ],
  },
  'petunia-dursley': {
    chapter: [
      [1, ['dudley-dursley: Son', 'harry-potter: Nephew']],
      [
        2,
        [
          'vernon-dursley: Husband',
          'dudley-dursley: Son',
          'harry-potter: Nephew',
        ],
      ],
      [
        4,
        [
          'vernon-dursley: Husband',
          'dudley-dursley: Son',
          'harry-potter: Nephew she keeps in the dark',
          'rubeus-hagrid: Visitor who frightens her',
        ],
      ],
    ],
    episode: [
      [
        1,
        [
          'vernon-dursley: Husband',
          'dudley-dursley: Son',
          'harry-potter: Nephew she keeps in the dark',
          'rubeus-hagrid: Visitor who frightens her',
        ],
      ],
    ],
    film: [
      [
        1,
        [
          'vernon-dursley: Husband',
          'dudley-dursley: Son',
          'harry-potter: Nephew she keeps in the dark',
          'rubeus-hagrid: Visitor who frightens her',
        ],
      ],
    ],
  },
  'dudley-dursley': {
    chapter: [
      [1, ['petunia-dursley: Mother', 'harry-potter: Cousin']],
      [
        2,
        [
          'petunia-dursley: Mother',
          'vernon-dursley: Father',
          'harry-potter: Cousin he bullies',
        ],
      ],
      [
        4,
        [
          'petunia-dursley: Mother',
          'vernon-dursley: Father',
          'harry-potter: Cousin he bullies',
          'rubeus-hagrid: Man who gives him a tail',
        ],
      ],
    ],
    episode: [
      [
        1,
        [
          'petunia-dursley: Mother',
          'vernon-dursley: Father',
          'harry-potter: Cousin he bullies',
          'rubeus-hagrid: Man who gives him a tail',
        ],
      ],
    ],
    film: [
      [
        1,
        [
          'petunia-dursley: Mother',
          'vernon-dursley: Father',
          'harry-potter: Cousin he bullies',
          'rubeus-hagrid: Man who gives him a tail',
        ],
      ],
    ],
  },
  'vernon-dursley': {
    chapter: [
      [
        2,
        [
          'petunia-dursley: Wife',
          'dudley-dursley: Son',
          'harry-potter: Nephew he punishes',
        ],
      ],
      [
        3,
        [
          'petunia-dursley: Wife',
          'dudley-dursley: Son',
          'harry-potter: Nephew he keeps from magic',
        ],
      ],
      [
        4,
        [
          'petunia-dursley: Wife',
          'dudley-dursley: Son',
          'harry-potter: Nephew he keeps from magic',
          'rubeus-hagrid: Visitor he cannot stop',
        ],
      ],
    ],
    episode: [
      [
        1,
        [
          'petunia-dursley: Wife',
          'dudley-dursley: Son',
          'harry-potter: Nephew he keeps from magic',
          'rubeus-hagrid: Visitor he cannot stop',
        ],
      ],
    ],
    film: [
      [
        1,
        [
          'petunia-dursley: Wife',
          'dudley-dursley: Son',
          'harry-potter: Nephew he keeps from magic',
          'rubeus-hagrid: Visitor he cannot stop',
        ],
      ],
    ],
  },
  'ollivander': {
    chapter: [[5, ['harry-potter: Customer']]],
    episode: [[2, ['harry-potter: Customer']]],
    film: [[1, ['harry-potter: Customer']]],
  },
  'quirrell': {
    chapter: [
      [5, ['harry-potter: Boy he meets in London']],
      [
        13,
        [
          'severus-snape: Colleague who questions him',
          'harry-potter: Boy he meets in London',
        ],
      ],
      [
        17,
        [
          'lord-voldemort: Master',
          'harry-potter: Boy he tries to kill',
          'severus-snape: Colleague who suspected him',
        ],
      ],
    ],
    episode: [[2, ['harry-potter: Boy he meets in London']]],
    film: [
      [
        1,
        [
          'lord-voldemort: Master',
          'harry-potter: Boy he tries to kill',
          'severus-snape: Colleague who suspected him',
        ],
      ],
    ],
  },
  'ron-weasley': {
    chapter: [
      [
        6,
        [
          'harry-potter: Friend',
          'draco-malfoy: Boy who insults him',
          'percy-weasley: Older brother',
          'fred-weasley: Older brother',
          'george-weasley: Older brother',
        ],
      ],
      [
        10,
        [
          'harry-potter: Friend',
          'hermione-granger: Friend he first offends',
          'draco-malfoy: Boy who insults him',
          'percy-weasley: Older brother',
          'ginny-weasley: Younger sister',
        ],
      ],
      [
        16,
        [
          'harry-potter: Best friend',
          'hermione-granger: Friend he first offends',
          'draco-malfoy: Boy who insults him',
          'percy-weasley: Older brother',
          'ginny-weasley: Younger sister',
        ],
      ],
    ],
    episode: [
      [
        2,
        [
          'harry-potter: Friend',
          'draco-malfoy: Boy who insults him',
          'percy-weasley: Older brother',
          'fred-weasley: Older brother',
          'george-weasley: Older brother',
        ],
      ],
    ],
    film: [
      [
        1,
        [
          'harry-potter: Best friend',
          'hermione-granger: Friend he first offends',
          'draco-malfoy: Boy who insults him',
          'percy-weasley: Older brother',
          'ginny-weasley: Younger sister',
        ],
      ],
    ],
  },
  'hermione-granger': {
    chapter: [
      [6, ['neville-longbottom: Boy she helps']],
      [
        7,
        [
          'neville-longbottom: Boy she helps',
          'harry-potter: First-year in her house',
          'ron-weasley: First-year in her house',
        ],
      ],
      [
        10,
        [
          'harry-potter: Friend',
          'ron-weasley: Friend',
          'neville-longbottom: Boy she helps',
        ],
      ],
      [
        11,
        [
          'harry-potter: Friend',
          'ron-weasley: Friend',
          'neville-longbottom: Boy she helps',
          'severus-snape: Teacher she suspects',
        ],
      ],
      [
        14,
        [
          'harry-potter: Friend',
          'ron-weasley: Friend',
          'neville-longbottom: Boy she helps',
          'severus-snape: Teacher she suspects',
          'rubeus-hagrid: Friend',
        ],
      ],
      [
        16,
        [
          'harry-potter: Friend',
          'ron-weasley: Friend',
          'neville-longbottom: Friend she has to stop',
          'severus-snape: Teacher she suspects',
          'rubeus-hagrid: Friend',
        ],
      ],
      [
        17,
        [
          'harry-potter: Friend',
          'ron-weasley: Friend',
          'neville-longbottom: Friend she has to stop',
          'severus-snape: Teacher she suspects wrongly',
          'rubeus-hagrid: Friend',
        ],
      ],
    ],
    episode: [
      [
        2,
        [
          'neville-longbottom: Boy she helps',
          'harry-potter: First-year in her house',
          'ron-weasley: First-year in her house',
        ],
      ],
    ],
    film: [
      [
        1,
        [
          'harry-potter: Friend',
          'ron-weasley: Friend',
          'neville-longbottom: Friend she has to stop',
          'severus-snape: Teacher she suspects wrongly',
          'rubeus-hagrid: Friend',
        ],
      ],
    ],
  },
  'neville-longbottom': {
    chapter: [
      [6, ['hermione-granger: Girl who helps him']],
      [
        7,
        [
          'hermione-granger: Girl who helps him',
          'harry-potter: First-year in his house',
        ],
      ],
      [
        9,
        [
          'hermione-granger: Girl who helps him',
          'harry-potter: Boy who defends him',
          'draco-malfoy: Boy who torments him',
        ],
      ],
      [
        13,
        [
          'hermione-granger: Girl who helps him',
          'harry-potter: Boy who defends him',
          'draco-malfoy: Boy who torments him',
          'crabbe: Boy he fights',
          'goyle: Boy he fights',
        ],
      ],
      [
        16,
        [
          'hermione-granger: Friend who stops him',
          'harry-potter: Boy who defends him',
          'draco-malfoy: Boy who torments him',
          'crabbe: Boy he fights',
          'goyle: Boy he fights',
        ],
      ],
      [
        17,
        [
          'hermione-granger: Friend who stops him',
          'harry-potter: Boy who defends him',
          'draco-malfoy: Boy who torments him',
          'albus-dumbledore: Headmaster who rewards him',
        ],
      ],
    ],
    episode: [
      [
        2,
        [
          'hermione-granger: Girl who helps him',
          'harry-potter: First-year in his house',
        ],
      ],
    ],
    film: [
      [
        1,
        [
          'hermione-granger: Friend who stops him',
          'harry-potter: Boy who defends him',
          'draco-malfoy: Boy who torments him',
          'albus-dumbledore: Headmaster who rewards him',
        ],
      ],
    ],
  },
  'draco-malfoy': {
    chapter: [
      [
        6,
        [
          'harry-potter: Boy who turns him down',
          'ron-weasley: Boy he insults',
          'crabbe: Boy who follows him',
          'goyle: Boy who follows him',
        ],
      ],
      [
        9,
        [
          'harry-potter: Boy who turns him down',
          'ron-weasley: Boy he insults',
          'crabbe: Boy who follows him',
          'goyle: Boy who follows him',
          'neville-longbottom: Boy he torments',
        ],
      ],
      [
        15,
        [
          'harry-potter: Rival',
          'ron-weasley: Boy he insults',
          'crabbe: Boy who follows him',
          'goyle: Boy who follows him',
          'neville-longbottom: Boy he torments',
        ],
      ],
    ],
    episode: [
      [
        2,
        [
          'harry-potter: Boy who turns him down',
          'ron-weasley: Boy he insults',
          'crabbe: Boy who follows him',
          'goyle: Boy who follows him',
        ],
      ],
    ],
    film: [
      [
        1,
        [
          'harry-potter: Rival',
          'ron-weasley: Boy he insults',
          'crabbe: Boy who follows him',
          'goyle: Boy who follows him',
          'neville-longbottom: Boy he torments',
        ],
      ],
    ],
  },
  'crabbe': {
    chapter: [
      [6, ['draco-malfoy: Boy he follows', 'goyle: Companion']],
      [
        13,
        [
          'draco-malfoy: Boy he follows',
          'goyle: Companion',
          'neville-longbottom: Boy he fights',
        ],
      ],
    ],
    episode: [[2, ['draco-malfoy: Boy he follows', 'goyle: Companion']]],
    film: [[1, ['draco-malfoy: Boy he follows', 'goyle: Companion']]],
  },
  'goyle': {
    chapter: [
      [6, ['draco-malfoy: Boy he follows', 'crabbe: Companion']],
      [
        7,
        [
          'draco-malfoy: Boy he follows',
          'crabbe: Companion',
          'ron-weasley: Boy whose rat bites him',
        ],
      ],
      [
        13,
        [
          'draco-malfoy: Boy he follows',
          'crabbe: Companion',
          'ron-weasley: Boy whose rat bites him',
          'neville-longbottom: Boy he fights',
        ],
      ],
    ],
    episode: [
      [
        2,
        [
          'draco-malfoy: Boy he follows',
          'crabbe: Companion',
          'ron-weasley: Boy whose rat bites him',
        ],
      ],
    ],
    film: [[1, ['draco-malfoy: Boy he follows', 'crabbe: Companion']]],
  },
  'percy-weasley': {
    chapter: [
      [
        6,
        [
          'ron-weasley: Younger brother',
          'fred-weasley: Younger brother',
          'george-weasley: Younger brother',
          'ginny-weasley: Younger sister',
        ],
      ],
      [
        7,
        [
          'ron-weasley: Younger brother',
          'fred-weasley: Younger brother',
          'george-weasley: Younger brother',
          'ginny-weasley: Younger sister',
          'harry-potter: First-year in his house',
        ],
      ],
    ],
    episode: [
      [
        2,
        [
          'ron-weasley: Younger brother',
          'fred-weasley: Younger brother',
          'george-weasley: Younger brother',
          'ginny-weasley: Younger sister',
          'harry-potter: First-year in his house',
        ],
      ],
    ],
    film: [
      [
        1,
        [
          'ron-weasley: Younger brother',
          'fred-weasley: Younger brother',
          'george-weasley: Younger brother',
          'ginny-weasley: Younger sister',
          'harry-potter: First-year in his house',
        ],
      ],
    ],
  },
  'fred-weasley': {
    chapter: [
      [
        6,
        [
          'george-weasley: Twin brother',
          'ron-weasley: Younger brother',
          'percy-weasley: Older brother',
          'ginny-weasley: Younger sister',
        ],
      ],
      [
        11,
        [
          'george-weasley: Twin brother',
          'ron-weasley: Younger brother',
          'percy-weasley: Older brother',
          'ginny-weasley: Younger sister',
          'harry-potter: Teammate',
        ],
      ],
    ],
    episode: [
      [
        2,
        [
          'george-weasley: Twin brother',
          'ron-weasley: Younger brother',
          'percy-weasley: Older brother',
          'ginny-weasley: Younger sister',
        ],
      ],
    ],
    film: [
      [
        1,
        [
          'george-weasley: Twin brother',
          'ron-weasley: Younger brother',
          'percy-weasley: Older brother',
          'ginny-weasley: Younger sister',
          'harry-potter: Teammate',
        ],
      ],
    ],
  },
  'george-weasley': {
    chapter: [
      [
        6,
        [
          'fred-weasley: Twin brother',
          'ron-weasley: Younger brother',
          'percy-weasley: Older brother',
          'ginny-weasley: Younger sister',
        ],
      ],
      [
        11,
        [
          'fred-weasley: Twin brother',
          'ron-weasley: Younger brother',
          'percy-weasley: Older brother',
          'ginny-weasley: Younger sister',
          'harry-potter: Teammate',
        ],
      ],
    ],
    episode: [
      [
        2,
        [
          'fred-weasley: Twin brother',
          'ron-weasley: Younger brother',
          'percy-weasley: Older brother',
          'ginny-weasley: Younger sister',
        ],
      ],
    ],
    film: [
      [
        1,
        [
          'fred-weasley: Twin brother',
          'ron-weasley: Younger brother',
          'percy-weasley: Older brother',
          'ginny-weasley: Younger sister',
          'harry-potter: Teammate',
        ],
      ],
    ],
  },
  'ginny-weasley': {
    chapter: [
      [
        6,
        [
          'ron-weasley: Older brother',
          'percy-weasley: Older brother',
          'fred-weasley: Older brother',
          'george-weasley: Older brother',
          'harry-potter: Boy she sees at the station',
        ],
      ],
    ],
    episode: [
      [
        2,
        [
          'ron-weasley: Older brother',
          'percy-weasley: Older brother',
          'fred-weasley: Older brother',
          'george-weasley: Older brother',
          'harry-potter: Boy she sees at the station',
        ],
      ],
    ],
    film: [
      [
        1,
        [
          'ron-weasley: Older brother',
          'percy-weasley: Older brother',
          'fred-weasley: Older brother',
          'george-weasley: Older brother',
          'harry-potter: Boy she sees at the station',
        ],
      ],
    ],
  },
  'severus-snape': {
    chapter: [
      [7, ['harry-potter: First-year he stares at']],
      [8, ['harry-potter: Pupil he humiliates']],
      [
        11,
        [
          'harry-potter: Pupil he humiliates',
          'hermione-granger: Pupil who sets fire to his robes',
        ],
      ],
      [
        12,
        [
          'harry-potter: Pupil he humiliates',
          'hermione-granger: Pupil who sets fire to his robes',
          'filch: Caretaker who warns him',
        ],
      ],
      [
        13,
        [
          'harry-potter: Pupil he humiliates',
          'hermione-granger: Pupil who sets fire to his robes',
          'quirrell: Colleague he questions',
          'filch: Caretaker who warns him',
        ],
      ],
      [
        17,
        [
          'harry-potter: Pupil he protects',
          'quirrell: Colleague he suspected',
          'hermione-granger: Pupil who sets fire to his robes',
          'filch: Caretaker who warns him',
        ],
      ],
    ],
    episode: [[2, ['harry-potter: First-year he stares at']]],
    film: [
      [
        1,
        [
          'harry-potter: Pupil he protects',
          'quirrell: Colleague he suspected',
          'hermione-granger: Pupil who sets fire to his robes',
          'filch: Caretaker who warns him',
        ],
      ],
    ],
  },
  'filch': {
    chapter: [
      [
        9,
        [
          'harry-potter: Pupil he hunts at night',
          'peeves: Poltergeist who defies him',
        ],
      ],
      [
        12,
        [
          'harry-potter: Pupil he hunts at night',
          'severus-snape: Teacher he turns to',
        ],
      ],
      [
        13,
        [
          'harry-potter: Pupil he hunts at night',
          'severus-snape: Teacher he turns to',
          'peeves: Poltergeist who defies him',
        ],
      ],
      [
        14,
        [
          'harry-potter: Pupil he hunts at night',
          'hermione-granger: Pupil he catches',
          'severus-snape: Teacher he turns to',
          'peeves: Poltergeist who defies him',
        ],
      ],
    ],
    episode: [],
    film: [
      [
        1,
        [
          'harry-potter: Pupil he hunts at night',
          'severus-snape: Teacher he turns to',
        ],
      ],
    ],
  },
  'peeves': {
    chapter: [
      [
        7,
        [
          'percy-weasley: Prefect he ignores',
          'neville-longbottom: First-year he hits',
        ],
      ],
      [
        9,
        [
          'filch: Caretaker he annoys',
          'harry-potter: Pupil he gives away',
          'percy-weasley: Prefect he ignores',
          'neville-longbottom: First-year he hits',
        ],
      ],
      [
        16,
        [
          'filch: Caretaker he annoys',
          'harry-potter: Pupil who tricks him',
          'percy-weasley: Prefect he ignores',
          'neville-longbottom: First-year he hits',
        ],
      ],
    ],
    episode: [],
    film: [],
  },
  'flitwick': {
    chapter: [
      [
        10,
        [
          'hermione-granger: Best pupil in the lesson',
          'ron-weasley: Pupil',
          'harry-potter: Pupil',
        ],
      ],
    ],
    episode: [],
    film: [
      [
        1,
        [
          'hermione-granger: Best pupil in the lesson',
          'ron-weasley: Pupil',
          'harry-potter: Pupil',
        ],
      ],
    ],
  },
  'firenze': {
    chapter: [
      [
        15,
        ['harry-potter: Boy he saves', 'lord-voldemort: Enemy he drives away'],
      ],
    ],
    episode: [],
    film: [
      [
        1,
        ['harry-potter: Boy he saves', 'lord-voldemort: Enemy he drives away'],
      ],
    ],
  },
}
