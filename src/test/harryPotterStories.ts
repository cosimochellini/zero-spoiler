import type { Medium } from '~/lib/progress/spoiler'

/** One story: the count it opens at and its English title. */
export type StoryStep = [count: number, title: string]

/**
 * Every story of Harry Potter's first story, by the count it opens at in each
 * medium, in the order told. The counts are where the Harry Potter Wiki's
 * chapter, episode and film pages finish telling it (#2586), by two
 * independent checks; `docs/chronicle-verification.md` names the page behind
 * each. Change a row only with the scene that moves it.
 */
export const HARRY_POTTER_STORIES: Record<
  string,
  Record<Medium, StoryStep[]>
> = {
  'albus-dumbledore': {
    chapter: [
      [1, 'A baby on the doorstep'],
      [7, 'A corridor closed to everyone'],
      [12, 'The Mirror of Erised'],
      [17, 'The last points of the year'],
    ],
    episode: [
      [1, 'A baby on the doorstep'],
      [2, 'The break-in at Gringotts'],
    ],
    film: [
      [1, 'A baby on the doorstep'],
      [1, 'A corridor closed to everyone'],
      [1, 'The Mirror of Erised'],
      [1, 'The last points of the year'],
    ],
  },
  'minerva-mcgonagall': {
    chapter: [
      [1, 'McGonagall’s doubts about the Dursleys'],
      [9, 'The new Gryffindor Seeker'],
      [15, 'Fifty points each'],
    ],
    episode: [
      [1, 'In no mood to celebrate'],
      [1, 'A visit to two Muggle parents'],
    ],
    film: [
      [1, 'McGonagall’s doubts about the Dursleys'],
      [1, 'The new Gryffindor Seeker'],
      [1, 'Fifty points each'],
    ],
  },
  'rubeus-hagrid': {
    chapter: [
      [1, 'A baby on the doorstep'],
      [4, 'The umbrella and the tail'],
      [5, 'The package in vault 713'],
      [11, 'A name let slip'],
      [14, 'A dragon in the hut'],
      [16, 'What Hagrid told a stranger'],
    ],
    episode: [
      [1, 'A baby on the doorstep'],
      [1, 'A spell that goes astray'],
      [2, 'The package in vault 713'],
    ],
    film: [
      [1, 'A baby on the doorstep'],
      [1, 'The umbrella and the tail'],
      [1, 'A name let slip'],
      [1, 'A dragon in the hut'],
      [1, 'What Hagrid told a stranger'],
    ],
  },
  'harry-potter': {
    chapter: [
      [1, 'A baby on the doorstep'],
      [4, 'The letter reaches Harry'],
      [7, 'Not Slytherin'],
      [9, 'The new Gryffindor Seeker'],
      [12, 'The Mirror of Erised'],
      [17, 'The Stone in Harry’s pocket'],
    ],
    episode: [
      [1, 'A baby on the doorstep'],
      [1, 'The letter reaches Harry'],
      [2, 'At home in Gryffindor'],
    ],
    film: [
      [1, 'A baby on the doorstep'],
      [1, 'The letter reaches Harry'],
      [1, 'Not Slytherin'],
      [1, 'The new Gryffindor Seeker'],
      [1, 'The Mirror of Erised'],
      [1, 'The Stone in Harry’s pocket'],
    ],
  },
  'lord-voldemort': {
    chapter: [
      [1, 'The night Voldemort disappears'],
      [15, 'Voldemort is alive'],
      [17, 'The face under the turban'],
    ],
    episode: [[1, 'The night Voldemort disappears']],
    film: [
      [1, 'The night Voldemort disappears'],
      [1, 'Voldemort is alive'],
      [1, 'The face under the turban'],
    ],
  },
  'petunia-dursley': {
    chapter: [
      [1, 'Her sister’s son'],
      [2, 'The haircut'],
      [4, 'What Petunia knew'],
    ],
    episode: [
      [1, 'Her sister’s son'],
      [1, 'The haircut'],
      [1, 'What Petunia knew'],
    ],
    film: [[1, 'What Petunia knew']],
  },
  'dudley-dursley': {
    chapter: [
      [2, 'A birthday at the zoo'],
      [3, 'The second bedroom'],
      [4, 'The umbrella and the tail'],
    ],
    episode: [
      [1, 'A birthday at the zoo'],
      [1, 'A spell that goes astray'],
    ],
    film: [
      [1, 'A birthday at the zoo'],
      [1, 'The umbrella and the tail'],
    ],
  },
  'vernon-dursley': {
    chapter: [
      [2, 'The cat with the map'],
      [3, 'The house out at sea'],
      [4, 'A useless gun'],
      [6, 'The platform that does not exist'],
    ],
    episode: [
      [1, 'The cat with the map'],
      [1, 'The house out at sea'],
      [1, 'A useless gun'],
      [2, 'The platform that does not exist'],
    ],
    film: [
      [1, 'The house out at sea'],
      [1, 'A useless gun'],
    ],
  },
  'ollivander': {
    chapter: [[5, 'Two wands with the same core']],
    episode: [[2, 'Two wands with the same core']],
    film: [[1, 'Two wands with the same core']],
  },
  'quirrell': {
    chapter: [
      [5, 'A nervous teacher in the pub'],
      [10, 'The alarm at the Hallowe’en feast'],
      [17, 'The face under the turban'],
    ],
    episode: [[2, 'A cough at the feast']],
    film: [
      [1, 'The alarm at the Hallowe’en feast'],
      [1, 'The face under the turban'],
    ],
  },
  'ron-weasley': {
    chapter: [
      [6, 'The same compartment'],
      [10, 'The troll in the bathroom'],
      [14, 'The dragon’s bite'],
      [16, 'The game of chess'],
    ],
    episode: [
      [2, 'The same compartment'],
      [2, 'Like home'],
    ],
    film: [
      [1, 'The same compartment'],
      [1, 'The troll in the bathroom'],
      [1, 'The game of chess'],
    ],
  },
  'hermione-granger': {
    chapter: [
      [6, 'The search for a toad'],
      [9, 'The trapdoor under the dog'],
      [10, 'The lie to McGonagall'],
      [11, 'Hermione suspects Snape'],
      [13, 'Who Nicolas Flamel is'],
      [16, 'The riddle of the potions'],
    ],
    episode: [
      [2, 'The search for a toad'],
      [2, 'The house she did not want'],
    ],
    film: [
      [1, 'The search for a toad'],
      [1, 'The lie to McGonagall'],
      [1, 'Hermione suspects Snape'],
      [1, 'Who Nicolas Flamel is'],
    ],
  },
  'neville-longbottom': {
    chapter: [
      [6, 'Neville finds his toad'],
      [9, 'The fall from the broom'],
      [13, 'Neville fights back'],
      [17, 'Ten points for Neville'],
    ],
    episode: [[2, 'Neville finds his toad']],
    film: [
      [1, 'Neville finds his toad'],
      [1, 'The fall from the broom'],
      [1, 'Ten points for Neville'],
    ],
  },
  'draco-malfoy': {
    chapter: [
      [6, 'The refused friendship'],
      [9, 'A sham duel'],
      [15, 'The flight in the forest'],
    ],
    episode: [[2, 'The refused friendship']],
    film: [
      [1, 'The refused friendship'],
      [1, 'The flight in the forest'],
    ],
  },
  'crabbe': {
    chapter: [
      [6, 'The refused friendship'],
      [13, 'Two against one in the stands'],
    ],
    episode: [[2, 'The refused friendship']],
    film: [[1, 'The refused friendship']],
  },
  'goyle': {
    chapter: [
      [6, 'The refused friendship'],
      [6, 'A hand in the sweets'],
      [13, 'Two against one in the stands'],
    ],
    episode: [
      [2, 'The refused friendship'],
      [2, 'Stopped by a rat'],
    ],
    film: [[1, 'The refused friendship']],
  },
  'percy-weasley': {
    chapter: [
      [6, 'The new prefect'],
      [7, 'The way to the common room'],
    ],
    episode: [[2, 'The way to the common room']],
    film: [[1, 'The way to the common room']],
  },
  'fred-weasley': {
    chapter: [
      [6, 'The twins’ switch'],
      [11, 'Gryffindor’s Beaters'],
      [12, 'The Christmas jumpers'],
    ],
    episode: [[2, 'Breakfast at the Burrow']],
    film: [[1, 'Gryffindor’s Beaters']],
  },
  'george-weasley': {
    chapter: [
      [6, 'Harry’s trunk'],
      [11, 'Gryffindor’s Beaters'],
      [12, 'The Christmas jumpers'],
    ],
    episode: [[2, 'Breakfast at the Burrow']],
    film: [[1, 'Gryffindor’s Beaters']],
  },
  'ginny-weasley': {
    chapter: [
      [6, 'The boy at the station'],
      [6, 'Running after the train'],
    ],
    episode: [[2, 'The boy at the station']],
    film: [[1, 'The boy at the station']],
  },
  'severus-snape': {
    chapter: [
      [7, 'A look from the teachers’ table'],
      [8, 'The first Potions lesson'],
      [11, 'Snape’s robes on fire'],
      [17, 'The wrong suspect'],
    ],
    episode: [[2, 'A look from the teachers’ table']],
    film: [
      [1, 'A look from the teachers’ table'],
      [1, 'Snape’s robes on fire'],
      [1, 'The wrong suspect'],
    ],
  },
  'filch': {
    chapter: [
      [9, 'Filch hunts for students at night'],
      [15, 'The walk to the detention'],
    ],
    episode: [],
    film: [
      [1, 'Filch hunts for students at night'],
      [1, 'The walk to the detention'],
    ],
  },
  'peeves': {
    chapter: [
      [9, 'Peeves raises the alarm'],
      [16, 'The voice of the Bloody Baron'],
    ],
    episode: [],
    film: [],
  },
  'flitwick': {
    chapter: [
      [10, 'The feather lesson'],
      [16, 'Flitwick’s flying keys'],
    ],
    episode: [],
    film: [[1, 'The feather lesson']],
  },
  'firenze': {
    chapter: [[15, 'A centaur saves Harry']],
    episode: [],
    film: [[1, 'A centaur saves Harry']],
  },
}
