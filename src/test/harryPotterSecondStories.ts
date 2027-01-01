import type { Medium } from '~/lib/progress/spoiler'

import type { StoryStep } from './harryPotterStories'

/**
 * What #2688 adds to `HARRY_POTTER_STORIES`, by the count each story opens at
 * in each medium: the whole chronicle of a character the second story files,
 * and the later part of a returning one's. Change a row only with its scene.
 */
export const SECOND_STORIES: Record<string, Record<Medium, StoryStep[]>> = {
  'james-potter': {
    chapter: [[1, 'The night the Potters die']],
    episode: [[1, 'The night the Potters die']],
    film: [[1, 'The night the Potters die']],
  },
  'lily-potter': {
    chapter: [
      [1, 'The night the Potters die'],
      [17, 'A mother’s protection'],
    ],
    episode: [[1, 'The night the Potters die']],
    film: [
      [1, 'The night the Potters die'],
      [1, 'A mother’s protection'],
    ],
  },
  'madam-malkin': {
    chapter: [[5, 'Robes for Hogwarts']],
    episode: [[2, 'Robes for Hogwarts']],
    film: [],
  },
  'bill-weasley': {
    chapter: [[6, 'The brothers who have left school']],
    episode: [[2, 'The brothers who are not at school']],
    film: [],
  },
  'charlie-weasley': {
    chapter: [
      [6, 'The brothers who have left school'],
      [14, 'The dragon on the tower'],
    ],
    episode: [[2, 'The brothers who are not at school']],
    film: [],
  },
  'scabbers': {
    chapter: [[6, 'A bite on the train']],
    episode: [[2, 'A bite on the train']],
    film: [],
  },
  'sorting-hat': {
    chapter: [[7, 'The Sorting of the new students']],
    episode: [[2, 'The song and the houses']],
    film: [],
  },
  'fat-lady': {
    chapter: [
      [7, 'The portrait that asks for a password'],
      [9, 'Out after dark'],
    ],
    episode: [[2, 'What the portrait knows']],
    film: [[1, 'The portrait that asks for a password']],
  },
  'hedwig': {
    chapter: [[20, 'The car at the window']],
    episode: [[2, 'A name for an owl']],
    film: [[2, 'The car at the window']],
  },
  'mr-granger': {
    chapter: [[21, 'The quarrel in the bookshop']],
    episode: [[2, 'Goodbye on the platform']],
    film: [[2, 'The quarrel in the bookshop']],
  },
  'mrs-granger': {
    chapter: [[21, 'The quarrel in the bookshop']],
    episode: [[2, 'Goodbye on the platform']],
    film: [[2, 'The quarrel in the bookshop']],
  },
  'miranda-goshawk': {
    chapter: [[5, 'The book of spells']],
    episode: [],
    film: [],
  },
  'cornelius-fudge': {
    chapter: [
      [5, 'The Minister’s letters'],
      [31, 'Two men leave Hogwarts'],
    ],
    episode: [],
    film: [[2, 'Two men leave Hogwarts']],
  },
  'lee-jordan': {
    chapter: [
      [6, 'The box on the platform'],
      [11, 'The match from the stands'],
    ],
    episode: [],
    film: [],
  },
  'hannah-abbott': {
    chapter: [
      [7, 'The Sorting of the new students'],
      [28, 'Talk in the library'],
    ],
    episode: [],
    film: [],
  },
  'susan-bones': {
    chapter: [[7, 'The Sorting of the new students']],
    episode: [],
    film: [],
  },
  'terry-boot': {
    chapter: [
      [7, 'The Sorting of the new students'],
      [28, 'Practice that gets out of hand'],
    ],
    episode: [],
    film: [],
  },
  'lavender-brown': {
    chapter: [
      [7, 'The Sorting of the new students'],
      [10, 'Something Parvati has heard'],
    ],
    episode: [],
    film: [],
  },
  'millicent-bulstrode': {
    chapter: [
      [7, 'The Sorting of the new students'],
      [28, 'Practice that gets out of hand'],
    ],
    episode: [],
    film: [],
  },
  'justin-finch-fletchley': {
    chapter: [
      [7, 'The Sorting of the new students'],
      [23, 'A new classmate'],
      [28, 'Two at once'],
    ],
    episode: [],
    film: [[2, 'Two at once']],
  },
  'seamus-finnigan': {
    chapter: [
      [7, 'The Sorting of the new students'],
      [11, 'The match from the stands'],
    ],
    episode: [],
    film: [],
  },
  'nearly-headless-nick': {
    chapter: [
      [7, 'The ghosts of Hogwarts'],
      [25, 'The party for a death'],
      [28, 'Two at once'],
    ],
    episode: [],
    film: [[2, 'Two at once']],
  },
  'bloody-baron': {
    chapter: [[7, 'The ghosts of Hogwarts']],
    episode: [],
    film: [],
  },
  'fat-friar': {
    chapter: [[7, 'The ghosts of Hogwarts']],
    episode: [],
    film: [],
  },
  'mrs-norris': {
    chapter: [
      [9, 'Out after dark'],
      [25, 'The writing on the wall'],
    ],
    episode: [],
    film: [[2, 'The writing on the wall']],
  },
  'madam-hooch': {
    chapter: [[9, 'The first flying lesson']],
    episode: [],
    film: [[1, 'The first flying lesson']],
  },
  'parvati-patil': {
    chapter: [
      [9, 'Words on the grass'],
      [10, 'Something Parvati has heard'],
    ],
    episode: [],
    film: [],
  },
  'pansy-parkinson': {
    chapter: [[9, 'Words on the grass']],
    episode: [],
    film: [],
  },
  'madam-pomfrey': {
    chapter: [
      [9, 'A broken wrist'],
      [27, 'A night in the hospital wing'],
    ],
    episode: [],
    film: [[2, 'A night in the hospital wing']],
  },
  'oliver-wood': {
    chapter: [
      [9, 'A Seeker for Gryffindor'],
      [11, 'Gryffindor against Slytherin'],
      [24, 'Slytherin’s new Seeker'],
    ],
    episode: [],
    film: [
      [1, 'A Seeker for Gryffindor'],
      [1, 'Gryffindor against Slytherin'],
      [2, 'Slytherin’s new Seeker'],
    ],
  },
  'angelina-johnson': {
    chapter: [[11, 'Gryffindor against Slytherin']],
    episode: [],
    film: [[1, 'Gryffindor against Slytherin']],
  },
  'alicia-spinnet': {
    chapter: [[11, 'Gryffindor against Slytherin']],
    episode: [],
    film: [[1, 'Gryffindor against Slytherin']],
  },
  'katie-bell': {
    chapter: [[11, 'Gryffindor against Slytherin']],
    episode: [],
    film: [[1, 'Gryffindor against Slytherin']],
  },
  'marcus-flint': {
    chapter: [
      [11, 'Gryffindor against Slytherin'],
      [24, 'Slytherin’s new Seeker'],
    ],
    episode: [],
    film: [
      [1, 'Gryffindor against Slytherin'],
      [2, 'Slytherin’s new Seeker'],
    ],
  },
  'adrian-pucey': {
    chapter: [[11, 'Gryffindor against Slytherin']],
    episode: [],
    film: [[1, 'Gryffindor against Slytherin']],
  },
  'dean-thomas': {
    chapter: [[11, 'The match from the stands']],
    episode: [],
    film: [],
  },
  'bletchley': {
    chapter: [[11, 'The match from the stands']],
    episode: [],
    film: [],
  },
  'fang': {
    chapter: [
      [15, 'A detention in the forest'],
      [32, 'Following the spiders'],
    ],
    episode: [],
    film: [
      [1, 'A detention in the forest'],
      [2, 'Following the spiders'],
    ],
  },
  'dobby': {
    chapter: [
      [19, 'A visitor on the bed'],
      [27, 'A night in the hospital wing'],
      [35, 'Dobby’s sock'],
    ],
    episode: [],
    film: [
      [2, 'A visitor on the bed'],
      [2, 'A night in the hospital wing'],
      [2, 'Dobby’s sock'],
    ],
  },
  'harry-potter': {
    chapter: [
      [19, 'A visitor on the bed'],
      [25, 'The writing on the wall'],
      [28, 'The Duelling Club'],
      [29, 'An hour as someone else'],
      [30, 'A diary that answers'],
      [34, 'The fight in the Chamber'],
      [35, 'The name on the sword'],
    ],
    episode: [],
    film: [
      [2, 'A visitor on the bed'],
      [2, 'The writing on the wall'],
      [2, 'The Duelling Club'],
      [2, 'An hour as someone else'],
      [2, 'A diary that answers'],
      [2, 'The fight in the Chamber'],
      [2, 'The name on the sword'],
    ],
  },
  'mr-mason': {
    chapter: [[19, 'A dinner that goes wrong']],
    episode: [],
    film: [[2, 'A dinner that goes wrong']],
  },
  'mrs-mason': {
    chapter: [[19, 'A dinner that goes wrong']],
    episode: [],
    film: [[2, 'A dinner that goes wrong']],
  },
  'vernon-dursley': {
    chapter: [[19, 'A dinner that goes wrong']],
    episode: [],
    film: [[2, 'A dinner that goes wrong']],
  },
  'petunia-dursley': {
    chapter: [[19, 'A dinner that goes wrong']],
    episode: [],
    film: [[2, 'A dinner that goes wrong']],
  },
  'mafalda-hopkirk': {
    chapter: [[19, 'A warning by owl']],
    episode: [],
    film: [],
  },
  'ron-weasley': {
    chapter: [
      [20, 'The car at the window'],
      [22, 'A car in the sky'],
      [24, 'Slytherin’s new Seeker'],
      [29, 'An hour as someone else'],
      [32, 'Following the spiders'],
    ],
    episode: [],
    film: [
      [2, 'The car at the window'],
      [2, 'A car in the sky'],
      [2, 'Slytherin’s new Seeker'],
      [2, 'An hour as someone else'],
      [2, 'Following the spiders'],
    ],
  },
  'fred-weasley': {
    chapter: [[20, 'The car at the window']],
    episode: [],
    film: [[2, 'The car at the window']],
  },
  'george-weasley': {
    chapter: [[20, 'The car at the window']],
    episode: [],
    film: [[2, 'The car at the window']],
  },
  'molly-weasley': {
    chapter: [
      [20, 'Harry at the Burrow'],
      [23, 'The letter that shouts'],
    ],
    episode: [],
    film: [
      [2, 'Harry at the Burrow'],
      [2, 'The letter that shouts'],
    ],
  },
  'arthur-weasley': {
    chapter: [
      [20, 'Harry at the Burrow'],
      [21, 'The quarrel in the bookshop'],
    ],
    episode: [],
    film: [
      [2, 'Harry at the Burrow'],
      [2, 'The quarrel in the bookshop'],
    ],
  },
  'ginny-weasley': {
    chapter: [
      [20, 'Harry at the Burrow'],
      [30, 'Valentine’s Day'],
      [33, 'The second message'],
      [34, 'The boy from the diary'],
      [35, 'Out of the Chamber'],
    ],
    episode: [],
    film: [
      [2, 'Harry at the Burrow'],
      [2, 'The second message'],
      [2, 'The boy from the diary'],
      [2, 'Out of the Chamber'],
    ],
  },
  'perkins': { chapter: [[20, 'A night of raids']], episode: [], film: [] },
  'mundungus-fletcher': {
    chapter: [[20, 'A night of raids']],
    episode: [],
    film: [],
  },
  'mortlake': { chapter: [[20, 'A night of raids']], episode: [], film: [] },
  'celestina-warbeck': {
    chapter: [[20, 'A song on the radio']],
    episode: [],
    film: [],
  },
  'errol': {
    chapter: [
      [20, 'Letters without an answer'],
      [23, 'The letter that shouts'],
    ],
    episode: [],
    film: [[2, 'The letter that shouts']],
  },
  'mr-borgin': {
    chapter: [[21, 'The shop in Knockturn Alley']],
    episode: [],
    film: [],
  },
  'draco-malfoy': {
    chapter: [
      [21, 'The shop in Knockturn Alley'],
      [24, 'Slytherin’s new Seeker'],
      [28, 'The Duelling Club'],
      [29, 'An hour as someone else'],
    ],
    episode: [],
    film: [
      [2, 'Slytherin’s new Seeker'],
      [2, 'The Duelling Club'],
      [2, 'An hour as someone else'],
    ],
  },
  'gilderoy-lockhart': {
    chapter: [
      [21, 'The quarrel in the bookshop'],
      [23, 'The first lesson'],
      [28, 'The Duelling Club'],
      [30, 'Valentine’s Day'],
      [33, 'The truth about Lockhart'],
      [34, 'Lockhart forgets'],
    ],
    episode: [],
    film: [
      [2, 'The quarrel in the bookshop'],
      [2, 'The first lesson'],
      [2, 'The Duelling Club'],
      [2, 'The truth about Lockhart'],
      [2, 'Lockhart forgets'],
    ],
  },
  'lucius-malfoy': {
    chapter: [
      [21, 'The quarrel in the bookshop'],
      [31, 'Two men leave Hogwarts'],
      [35, 'Dobby’s sock'],
    ],
    episode: [],
    film: [
      [2, 'The quarrel in the bookshop'],
      [2, 'Two men leave Hogwarts'],
      [2, 'Dobby’s sock'],
    ],
  },
  'hetty-bayliss': {
    chapter: [[22, 'A car in the sky']],
    episode: [],
    film: [[2, 'A car in the sky']],
  },
  'angus-fleet': {
    chapter: [[22, 'A car in the sky']],
    episode: [],
    film: [[2, 'A car in the sky']],
  },
  'professor-sprout': {
    chapter: [[23, 'The plants that scream']],
    episode: [],
    film: [[2, 'The plants that scream']],
  },
  'ogden': { chapter: [[23, 'A birthday present']], episode: [], film: [] },
  'colin-creevey': {
    chapter: [
      [23, 'The boy with the camera'],
      [27, 'The camera did not help'],
    ],
    episode: [],
    film: [[2, 'The camera did not help']],
  },
  'hermione-granger': {
    chapter: [
      [24, 'Slytherin’s new Seeker'],
      [29, 'An hour as someone else'],
      [31, 'Found with a mirror'],
      [33, 'The page in her hand'],
    ],
    episode: [],
    film: [
      [2, 'Slytherin’s new Seeker'],
      [2, 'An hour as someone else'],
      [2, 'Found with a mirror'],
      [2, 'The page in her hand'],
    ],
  },
  'gladys-gudgeon': {
    chapter: [[24, 'Letters to Lockhart']],
    episode: [],
    film: [],
  },
  'veronica-smethley': {
    chapter: [[24, 'Letters to Lockhart']],
    episode: [],
    film: [],
  },
  'patrick-delaney-podmore': {
    chapter: [[25, 'The party for a death']],
    episode: [],
    film: [],
  },
  'wailing-widow': {
    chapter: [[25, 'The party for a death']],
    episode: [],
    film: [],
  },
  'moaning-myrtle': {
    chapter: [
      [25, 'The party for a death'],
      [33, 'How Myrtle died'],
    ],
    episode: [],
    film: [[2, 'How Myrtle died']],
  },
  'peeves': { chapter: [[25, 'The party for a death']], episode: [], film: [] },
  'filch': {
    chapter: [[25, 'A letter on Filch’s desk']],
    episode: [],
    film: [],
  },
  'madam-nettles': {
    chapter: [[25, 'A letter on Filch’s desk']],
    episode: [],
    film: [],
  },
  'warlock-prod': {
    chapter: [[25, 'A letter on Filch’s desk']],
    episode: [],
    film: [],
  },
  'godric-gryffindor': {
    chapter: [
      [26, 'The quarrel of the founders'],
      [35, 'The name on the sword'],
    ],
    episode: [],
    film: [
      [2, 'The quarrel of the founders'],
      [2, 'The name on the sword'],
    ],
  },
  'salazar-slytherin': {
    chapter: [[26, 'The quarrel of the founders']],
    episode: [],
    film: [[2, 'The quarrel of the founders']],
  },
  'helga-hufflepuff': {
    chapter: [[26, 'The quarrel of the founders']],
    episode: [],
    film: [[2, 'The quarrel of the founders']],
  },
  'rowena-ravenclaw': {
    chapter: [[26, 'The quarrel of the founders']],
    episode: [],
    film: [[2, 'The quarrel of the founders']],
  },
  'professor-binns': {
    chapter: [[26, 'A question in History of Magic']],
    episode: [],
    film: [],
  },
  'madam-pince': {
    chapter: [[27, 'A book from the Restricted Section']],
    episode: [],
    film: [],
  },
  'severus-snape': {
    chapter: [[28, 'The Duelling Club']],
    episode: [],
    film: [[2, 'The Duelling Club']],
  },
  'miss-fawcett': {
    chapter: [[28, 'Practice that gets out of hand']],
    episode: [],
    film: [],
  },
  'ernie-macmillan': {
    chapter: [
      [28, 'Talk in the library'],
      [32, 'Ernie says sorry'],
    ],
    episode: [],
    film: [],
  },
  'professor-sinistra': {
    chapter: [[28, 'To the hospital wing']],
    episode: [],
    film: [],
  },
  'fawkes': {
    chapter: [
      [29, 'The bird that burns'],
      [34, 'The fight in the Chamber'],
    ],
    episode: [],
    film: [
      [2, 'The bird that burns'],
      [2, 'The fight in the Chamber'],
    ],
  },
  'albus-dumbledore': {
    chapter: [
      [29, 'The bird that burns'],
      [31, 'Two men leave Hogwarts'],
      [35, 'The name on the sword'],
    ],
    episode: [],
    film: [
      [2, 'The bird that burns'],
      [2, 'Two men leave Hogwarts'],
      [2, 'The name on the sword'],
    ],
  },
  'crabbe': {
    chapter: [[29, 'An hour as someone else']],
    episode: [],
    film: [[2, 'An hour as someone else']],
  },
  'goyle': {
    chapter: [[29, 'An hour as someone else']],
    episode: [],
    film: [[2, 'An hour as someone else']],
  },
  'tom-riddle': {
    chapter: [
      [30, 'A diary that answers'],
      [34, 'The boy from the diary'],
      [35, 'Out of the Chamber'],
    ],
    episode: [],
    film: [
      [2, 'A diary that answers'],
      [2, 'The boy from the diary'],
      [2, 'Out of the Chamber'],
    ],
  },
  'professor-dippet': {
    chapter: [[30, 'A diary that answers']],
    episode: [],
    film: [[2, 'A diary that answers']],
  },
  'rubeus-hagrid': {
    chapter: [
      [30, 'A diary that answers'],
      [31, 'Two men leave Hogwarts'],
      [35, 'Hagrid comes back'],
    ],
    episode: [],
    film: [
      [2, 'A diary that answers'],
      [2, 'Two men leave Hogwarts'],
      [2, 'Hagrid comes back'],
    ],
  },
  'aragog': {
    chapter: [[32, 'Following the spiders']],
    episode: [],
    film: [[2, 'Following the spiders']],
  },
  'mosag': { chapter: [[32, 'A wife for Aragog']], episode: [], film: [] },
  'chamber-monster': {
    chapter: [
      [33, 'The page in her hand'],
      [34, 'The fight in the Chamber'],
    ],
    episode: [],
    film: [
      [2, 'The page in her hand'],
      [2, 'The fight in the Chamber'],
    ],
  },
  'olive-hornby': {
    chapter: [[33, 'How Myrtle died']],
    episode: [],
    film: [[2, 'How Myrtle died']],
  },
  'lord-voldemort': {
    chapter: [[34, 'The boy from the diary']],
    episode: [],
    film: [[2, 'The boy from the diary']],
  },
  'tom-riddles-father': {
    chapter: [[34, 'The names he was given']],
    episode: [],
    film: [],
  },
  'marvolo': {
    chapter: [[34, 'The names he was given']],
    episode: [],
    film: [],
  },
  'penelope-clearwater': {
    chapter: [[35, 'Percy’s secret']],
    episode: [],
    film: [],
  },
}
