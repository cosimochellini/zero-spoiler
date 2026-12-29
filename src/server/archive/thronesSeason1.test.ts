import { describe, expect, it } from 'vitest'

import { orderByMode } from '~/data/order'
import { DRAWINGS, REDRAWINGS } from '~/data/series/game-of-thrones/art'
import { season1 } from '~/data/series/game-of-thrones/records/season-1'
import type { Bookmark } from '~/lib/progress/episode'
import type { CharacterStatus } from '~/lib/view/records'
import {
  drawnIn,
  gateCases,
  opened,
  recordIn,
  sidesOf,
  type Unit,
  unlisted,
} from '~/test/gates'
import { loadedSeries } from '~/test/series'
import { reader } from '~/test/thrones'

import { homePage } from './home.server'
import { onboardingPage } from './onboarding.server'
import { characterPage } from './pages.server'
import { drawingOf } from './project.server'
import { coveredOf, type Reader, readerFor } from './reader.server'

const { archive } = loadedSeries('game-of-thrones')

/** Each record's gate in each medium, as filed (#852, #853, #1006, #1007, #1008); `source` for one medium. */
const RECORDS: {
  chapter: number
  episode: number
  id: string
  source?: 'chapter' | 'episode'
}[] = [
  { id: 'eddard-stark', episode: 1, chapter: 2 },
  { id: 'catelyn-stark', episode: 1, chapter: 3 },
  { id: 'robb-stark', episode: 1, chapter: 2 },
  { id: 'sansa-stark', episode: 1, chapter: 5 },
  { id: 'arya-stark', episode: 1, chapter: 5 },
  { id: 'bran-stark', episode: 1, chapter: 2 },
  { id: 'rickon-stark', episode: 1, chapter: 5 },
  { id: 'jon-snow', episode: 1, chapter: 2 },
  { id: 'benjen-stark', episode: 1, chapter: 6 },
  { id: 'grey-wind', episode: 8, chapter: 11 },
  { id: 'lady-direwolf', episode: 1, chapter: 16 },
  { id: 'nymeria', episode: 2, chapter: 8 },
  { id: 'summer-direwolf', episode: 4, chapter: 18 },
  { id: 'shaggydog', episode: 10, chapter: 25 },
  { id: 'ghost-direwolf', episode: 4, chapter: 6 },
  { id: 'theon-greyjoy', episode: 1, chapter: 2 },
  { id: 'luwin', episode: 1, chapter: 7 },
  { id: 'rodrik-cassel', episode: 1, chapter: 8 },
  { id: 'old-nan', episode: 3, chapter: 15 },
  { id: 'hodor', episode: 4, chapter: 25 },
  { id: 'osha', episode: 6, chapter: 38 },
  { id: 'mordane', episode: 1, chapter: 8 },
  { id: 'jory-cassel', episode: 1, chapter: 2 },
  { id: 'jeor-mormont', episode: 3, chapter: 20 },
  { id: 'aemon', episode: 3, chapter: 22 },
  { id: 'samwell-tarly', episode: 4, chapter: 27 },
  { id: 'alliser-thorne', episode: 3, chapter: 20 },
  { id: 'yoren', episode: 3, chapter: 14 },
  { id: 'cersei-lannister', episode: 1, chapter: 5 },
  { id: 'jaime-lannister', episode: 1, chapter: 5 },
  { id: 'tyrion-lannister', episode: 1, chapter: 5 },
  { id: 'tywin-lannister', episode: 7, chapter: 57 },
  { id: 'joffrey-baratheon', episode: 1, chapter: 5 },
  { id: 'myrcella-baratheon', episode: 1, chapter: 6 },
  { id: 'tommen-baratheon', episode: 1, chapter: 6 },
  { id: 'robert-baratheon', episode: 1, chapter: 5 },
  { id: 'renly-baratheon', episode: 3, chapter: 16 },
  { id: 'lysa-arryn', episode: 5, chapter: 35 },
  { id: 'robin-arryn', episode: 5, chapter: 35 },
  { id: 'bronn', episode: 4, chapter: 32 },
  { id: 'shae', episode: 9, chapter: 63 },
  { id: 'walder-frey', episode: 9, chapter: 60 },
  { id: 'ros', episode: 4, chapter: 25, source: 'episode' },
  { id: 'ilyn-payne', episode: 2, chapter: 16 },
  { id: 'barristan-selmy', episode: 3, chapter: 16 },
  { id: 'syrio-forel', episode: 3, chapter: 23 },
  { id: 'petyr-baelish', episode: 3, chapter: 19 },
  { id: 'varys', episode: 3, chapter: 19 },
  { id: 'pycelle', episode: 3, chapter: 21 },
  { id: 'sandor-clegane', episode: 4, chapter: 5 },
  { id: 'janos-slynt', episode: 4, chapter: 28 },
  { id: 'gendry', episode: 4, chapter: 28 },
  { id: 'gregor-clegane', episode: 4, chapter: 30 },
  { id: 'loras-tyrell', episode: 5, chapter: 30 },
  { id: 'daenerys-targaryen', episode: 1, chapter: 4 },
  { id: 'viserys-targaryen', episode: 1, chapter: 4 },
  { id: 'drogo', episode: 1, chapter: 4 },
  { id: 'jorah-mormont', episode: 1, chapter: 4 },
  { id: 'illyrio-mopatis', episode: 1, chapter: 4 },
  { id: 'irri', episode: 2, chapter: 12 },
  { id: 'doreah', episode: 2, chapter: 12 },
  { id: 'rakharo', episode: 3, chapter: 24 },
  { id: 'mirri-maz-duur', episode: 8, chapter: 62 },
  { id: 'hullen', episode: 1, chapter: 2, source: 'chapter' },
  { id: 'jeyne-poole', episode: 1, chapter: 8, source: 'chapter' },
  { id: 'mikken', episode: 2, chapter: 54 },
  { id: 'hallis-mollen', episode: 2, chapter: 15, source: 'chapter' },
  { id: 'mycah', episode: 2, chapter: 16 },
  { id: 'stiv', episode: 6, chapter: 38 },
  { id: 'wallen', episode: 6, chapter: 38 },
  { id: 'greatjon-umber', episode: 8, chapter: 54 },
  { id: 'smalljon-umber', episode: 53, chapter: 64 },
  { id: 'rickard-karstark', episode: 17, chapter: 54 },
  { id: 'roose-bolton', episode: 14, chapter: 54 },
  { id: 'galbart-glover', episode: 8, chapter: 56 },
  { id: 'robett-glover', episode: 57, chapter: 54 },
  { id: 'maege-mormont', episode: 8, chapter: 54 },
  { id: 'dacey-mormont', episode: 9, chapter: 64, source: 'chapter' },
  // Wendel is the books' alone: the show never says his name (#1628).
  { id: 'wendel-manderly', episode: 29, chapter: 56, source: 'chapter' },
  { id: 'marillion', episode: 4, chapter: 29 },
  { id: 'willis-wode', episode: 4, chapter: 29 },
  // Donnel is the books' alone: no quoted line names him on screen (#1741).
  { id: 'donnel-waynwood', episode: 35, chapter: 35, source: 'chapter' },
  { id: 'nestor-royce', episode: 5, chapter: 35, source: 'chapter' },
  { id: 'mya-stone', episode: 5, chapter: 35, source: 'chapter' },
  { id: 'vardis-egen', episode: 6, chapter: 35 },
  { id: 'mord', episode: 6, chapter: 39 },
  { id: 'lyn-corbray', episode: 6, chapter: 39, source: 'chapter' },
  { id: 'anya-waynwood', episode: 38, chapter: 39 },
  { id: 'shagga', episode: 8, chapter: 43 },
  { id: 'timett', episode: 8, chapter: 57 },
  { id: 'chella', episode: 8, chapter: 57 },
  { id: 'meryn-trant', episode: 8, chapter: 30 },
  { id: 'boros-blount', episode: 19, chapter: 34 },
  { id: 'mandon-moore', episode: 19, chapter: 52 },
  { id: 'arys-oakheart', episode: 8, chapter: 58, source: 'chapter' },
  { id: 'lancel-lannister', episode: 3, chapter: 31 },
  { id: 'dontos-hollard', episode: 11, chapter: 58 },
  { id: 'hugh-of-the-vale', episode: 4, chapter: 30 },
  { id: 'tobho-mott', episode: 4, chapter: 28 },
  { id: 'mhaegen', episode: 5, chapter: 36, source: 'episode' },
  { id: 'vayon-poole', episode: 8, chapter: 17 },
  { id: 'tomard', episode: 7, chapter: 23 },
  { id: 'harwin', episode: 1, chapter: 2, source: 'chapter' },
  { id: 'alyn', episode: 1, chapter: 13, source: 'chapter' },
  { id: 'beric-dondarrion', episode: 6, chapter: 28 },
  { id: 'thoros-of-myr', episode: 22, chapter: 30 },
  { id: 'balon-swann', episode: 4, chapter: 30, source: 'chapter' },
  { id: 'robar-royce', episode: 4, chapter: 30, source: 'chapter' },
  { id: 'yohn-royce', episode: 38, chapter: 30 },
  { id: 'jason-mallister', episode: 4, chapter: 29, source: 'chapter' },
  { id: 'masha-heddle', episode: 4, chapter: 29 },
  { id: 'kevan-lannister', episode: 8, chapter: 57 },
  { id: 'addam-marbrand', episode: 10, chapter: 63 },
  // Pod's show gate moved to Blackwater, where his name is first said, and
  // Rorge and Biter, never named on screen, became the books' alone (#1457).
  { id: 'podrick-payne', episode: 19, chapter: 63 },
  { id: 'stevron-frey', episode: 9, chapter: 60 },
  { id: 'edmure-tully', episode: 23, chapter: 72 },
  { id: 'hoster-tully', episode: 23, chapter: 72 },
  { id: 'brynden-tully', episode: 23, chapter: 35 },
  { id: 'hot-pie', episode: 10, chapter: 75 },
  // Lommy's show gate moved to episode 31, where his name is first said
  // (#1457).
  { id: 'lommy', episode: 31, chapter: 75 },
  { id: 'jaqen-hghar', episode: 12, chapter: 79 },
  { id: 'rorge', episode: 12, chapter: 79, source: 'chapter' },
  { id: 'biter', episode: 12, chapter: 79, source: 'chapter' },
  // The Night's Watch (#1007).
  { id: 'will', episode: 1, chapter: 1 },
  { id: 'gared', episode: 1, chapter: 1 },
  { id: 'waymar-royce', episode: 1, chapter: 1 },
  { id: 'grenn', episode: 3, chapter: 20 },
  { id: 'pypar', episode: 3, chapter: 20 },
  { id: 'rast', episode: 3, chapter: 27 },
  { id: 'dareon', episode: 7, chapter: 20 },
  { id: 'halder', episode: 7, chapter: 20 },
  { id: 'todder', episode: 30, chapter: 20 },
  // Othell's show gate moved to "Mockingbird", where the show first names
  // him (#2514).
  { id: 'othell-yarwyck', episode: 37, chapter: 49 },
  { id: 'bowen-marsh', episode: 41, chapter: 22 },
  { id: 'jaremy-rykker', episode: 7, chapter: 22 },
  // Othor's book gate moved to Jon VII, where he is named (#1425).
  { id: 'othor', episode: 8, chapter: 53 },
  { id: 'jafer-flowers', episode: 8, chapter: 53 },
  { id: 'donal-noye', episode: 3, chapter: 20, source: 'chapter' },
  { id: 'chett', episode: 5, chapter: 42, source: 'chapter' },
  // Daenerys's storyline in Essos (#1008); Qotho's book gate moved to the
  // wedding in Daenerys II (#1355).
  { id: 'qotho', episode: 6, chapter: 12 },
  { id: 'cohollo', episode: 4, chapter: 37, source: 'chapter' },
  { id: 'haggo', episode: 8, chapter: 62, source: 'chapter' },
  { id: 'jhiqui', episode: 2, chapter: 12 },
  { id: 'aggo', episode: 11, chapter: 62 },
  { id: 'jhogo', episode: 3, chapter: 24, source: 'chapter' },
  { id: 'quaro', episode: 8, chapter: 62, source: 'chapter' },
  { id: 'mago', episode: 8, chapter: 62 },
  { id: 'eroeh', episode: 10, chapter: 69, source: 'chapter' },
  // Places (#853): the first scene set there in each medium.
  { id: 'haunted-forest', episode: 1, chapter: 1 },
  { id: 'winterfell', episode: 1, chapter: 2 },
  { id: 'pentos', episode: 1, chapter: 4 },
  { id: 'kings-landing', episode: 1, chapter: 19 },
  { id: 'the-wall', episode: 1, chapter: 22 },
  { id: 'winter-town', episode: 1, chapter: 38 },
  { id: 'inn-at-the-crossroads', episode: 2, chapter: 16 },
  { id: 'darry', episode: 2, chapter: 17, source: 'chapter' },
  { id: 'castle-black', episode: 2, chapter: 20 },
  { id: 'dothraki-sea', episode: 2, chapter: 24 },
  { id: 'red-keep', episode: 3, chapter: 21 },
  { id: 'vaes-dothrak', episode: 4, chapter: 37 },
  { id: 'the-eyrie', episode: 5, chapter: 35 },
  { id: 'wolfswood', episode: 6, chapter: 38 },
  { id: 'kingswood', episode: 6, chapter: 44, source: 'episode' },
  { id: 'lannister-camp', episode: 7, chapter: 63 },
  { id: 'lhazar', episode: 8, chapter: 62 },
  { id: 'the-twins', episode: 9, chapter: 60 },
  { id: 'great-sept-of-baelor', episode: 9, chapter: 66 },
  { id: 'riverrun', episode: 23, chapter: 72 },
  { id: 'moles-town', episode: 33, chapter: 71 },
  { id: 'bloody-gate', episode: 35, chapter: 35 },
  { id: 'moat-cailin', episode: 38, chapter: 56 },
  // Named only (#1035, #1248): each opens where each medium first names it.
  { id: 'bear-island', episode: 1, chapter: 13 },
  { id: 'eastwatch', episode: 4, chapter: 20 },
  { id: 'pyke', episode: 4, chapter: 25 },
  { id: 'white-harbor', episode: 6, chapter: 15 },
  { id: 'the-neck', episode: 8, chapter: 5 },
  // Named only (#1249).
  { id: 'casterly-rock', episode: 1, chapter: 3 },
  { id: 'lannisport', episode: 3, chapter: 21 },
  { id: 'harrenhal', episode: 4, chapter: 29 },
  { id: 'the-fingers', episode: 4, chapter: 14 },
  { id: 'the-trident', episode: 5, chapter: 3 },
  { id: 'tumblestone', episode: 5, chapter: 64 },
  { id: 'golden-tooth', episode: 8, chapter: 41 },
  { id: 'red-fork', episode: 10, chapter: 3 },
  { id: 'gods-eye', episode: 10, chapter: 67 },
  // Named only (#1251).
  { id: 'asshai', episode: 1, chapter: 12 },
  { id: 'lys', episode: 2, chapter: 4 },
  { id: 'qarth', episode: 2, chapter: 24 },
  { id: 'braavos', episode: 3, chapter: 4 },
  { id: 'qohor', episode: 3, chapter: 4 },
  { id: 'myr', episode: 4, chapter: 4 },
  { id: 'valyria', episode: 4, chapter: 3 },
  { id: 'tyrosh', episode: 7, chapter: 4 },
  { id: 'volantis', episode: 7, chapter: 4 },
  { id: 'mother-of-mountains', episode: 7, chapter: 37 },
  // Named only (#1250).
  { id: 'narrow-sea', episode: 1, chapter: 3 },
  { id: 'the-citadel', episode: 3, chapter: 22 },
  { id: 'horn-hill', episode: 4, chapter: 27 },
  { id: 'dragonstone', episode: 7, chapter: 4 },
  { id: 'the-arbor', episode: 7, chapter: 40 },
  // Visited, left out by #853 (#1252).
  { id: 'street-of-the-sisters', episode: 4, chapter: 19 },
  { id: 'street-of-steel', episode: 4, chapter: 28 },
  { id: 'mountains-of-the-moon', episode: 4, chapter: 29, source: 'chapter' },
  { id: 'green-fork', episode: 4, chapter: 29, source: 'chapter' },
  { id: 'gates-of-the-moon', episode: 5, chapter: 35, source: 'chapter' },
  { id: 'western-market', episode: 4, chapter: 37, source: 'chapter' },
  { id: 'womb-of-the-world', episode: 6, chapter: 47, source: 'chapter' },
  { id: 'whispering-wood', episode: 9, chapter: 64, source: 'chapter' },
]

/**
 * Every status change within season 1 / *A Game of Thrones*, pinned in both
 * media; `source` for a change one medium alone tells.
 */
const CHANGES: {
  chapter: number
  episode: number
  id: string
  source?: 'chapter' | 'episode'
  value: CharacterStatus
}[] = [
  { id: 'eddard-stark', episode: 7, chapter: 50, value: 'captured' },
  { id: 'eddard-stark', episode: 9, chapter: 66, value: 'deceased' },
  { id: 'sansa-stark', episode: 8, chapter: 52, value: 'captured' },
  { id: 'lady-direwolf', episode: 2, chapter: 17, value: 'deceased' },
  { id: 'mordane', episode: 10, chapter: 68, value: 'deceased' },
  { id: 'jory-cassel', episode: 5, chapter: 36, value: 'deceased' },
  { id: 'robert-baratheon', episode: 7, chapter: 50, value: 'deceased' },
  { id: 'syrio-forel', episode: 8, chapter: 51, value: 'presumed-dead' },
  { id: 'tyrion-lannister', episode: 4, chapter: 29, value: 'captured' },
  { id: 'tyrion-lannister', episode: 6, chapter: 41, value: 'alive' },
  { id: 'jaime-lannister', episode: 9, chapter: 64, value: 'captured' },
  { id: 'viserys-targaryen', episode: 6, chapter: 47, value: 'deceased' },
  { id: 'drogo', episode: 10, chapter: 69, value: 'deceased' },
  {
    id: 'mirri-maz-duur',
    episode: 10,
    chapter: 69,
    value: 'captured',
    source: 'chapter',
  },
  { id: 'mirri-maz-duur', episode: 10, chapter: 73, value: 'deceased' },
  {
    id: 'hullen',
    episode: 8,
    chapter: 51,
    value: 'deceased',
    source: 'chapter',
  },
  // Statuses the Winterfell and northern chronicles tell (#1361).
  { id: 'osha', episode: 6, chapter: 38, value: 'captured' },
  {
    id: 'jeyne-poole',
    episode: 8,
    chapter: 52,
    value: 'captured',
    source: 'chapter',
  },
  // Hoster opens at one pin alive in the book and a corpse on screen; the
  // book kills him in A Storm of Swords (#1242).
  {
    id: 'hoster-tully',
    episode: 23,
    chapter: 72,
    value: 'alive',
    source: 'chapter',
  },
  { id: 'hoster-tully', episode: 23, chapter: 179, value: 'deceased' },
  { id: 'mycah', episode: 2, chapter: 17, value: 'deceased' },
  // Later deaths (#1242).
  { id: 'lommy', episode: 31, chapter: 75, value: 'alive', source: 'chapter' },
  { id: 'lommy', episode: 31, chapter: 93, value: 'deceased' },
  {
    id: 'rorge',
    episode: 37,
    chapter: 263,
    value: 'deceased',
    source: 'chapter',
  },
  {
    id: 'biter',
    episode: 37,
    chapter: 268,
    value: 'deceased',
    source: 'chapter',
  },
  { id: 'kevan-lannister', episode: 60, chapter: 344, value: 'deceased' },
  // The southern cast's later deaths (#1286).
  {
    id: 'cersei-lannister',
    episode: 72,
    chapter: 344,
    value: 'deceased',
    source: 'episode',
  },
  {
    id: 'jaime-lannister',
    episode: 72,
    chapter: 344,
    value: 'deceased',
    source: 'episode',
  },
  { id: 'tywin-lannister', episode: 40, chapter: 221, value: 'deceased' },
  { id: 'joffrey-baratheon', episode: 32, chapter: 204, value: 'deceased' },
  {
    id: 'myrcella-baratheon',
    episode: 50,
    chapter: 344,
    value: 'deceased',
    source: 'episode',
  },
  {
    id: 'tommen-baratheon',
    episode: 60,
    chapter: 344,
    value: 'deceased',
    source: 'episode',
  },
  { id: 'renly-baratheon', episode: 15, chapter: 107, value: 'deceased' },
  { id: 'lysa-arryn', episode: 37, chapter: 224, value: 'deceased' },
  { id: 'shae', episode: 40, chapter: 221, value: 'deceased' },
  {
    id: 'walder-frey',
    episode: 60,
    chapter: 344,
    value: 'deceased',
    source: 'episode',
  },
  // Later deaths of the Wall and the Riverlands from the drawing audit (#1290).
  { id: 'yoren', episode: 13, chapter: 93, value: 'deceased' },
  { id: 'jeor-mormont', episode: 24, chapter: 177, value: 'deceased' },
  { id: 'aemon', episode: 47, chapter: 261, value: 'deceased' },
  {
    id: 'alliser-thorne',
    episode: 53,
    chapter: 344,
    value: 'deceased',
    source: 'episode',
  },
  {
    id: 'brynden-tully',
    episode: 58,
    chapter: 264,
    value: 'deceased',
    source: 'episode',
  },
  // The northern lords' deaths (#1288).
  {
    id: 'mikken',
    episode: 16,
    chapter: 120,
    value: 'deceased',
    source: 'chapter',
  },
  {
    id: 'alyn',
    episode: 21,
    chapter: 178,
    value: 'deceased',
    source: 'chapter',
  },
  {
    id: 'greatjon-umber',
    episode: 53,
    chapter: 344,
    value: 'deceased',
    source: 'episode',
  },
  { id: 'smalljon-umber', episode: 59, chapter: 195, value: 'deceased' },
  { id: 'rickard-karstark', episode: 25, chapter: 164, value: 'deceased' },
  {
    id: 'roose-bolton',
    episode: 52,
    chapter: 344,
    value: 'deceased',
    source: 'episode',
  },
  {
    id: 'galbart-glover',
    episode: 57,
    chapter: 344,
    value: 'presumed-dead',
    source: 'episode',
  },
  {
    id: 'maege-mormont',
    episode: 57,
    chapter: 344,
    value: 'deceased',
    source: 'episode',
  },
  {
    id: 'dacey-mormont',
    episode: 29,
    chapter: 195,
    value: 'deceased',
    source: 'chapter',
  },
  {
    id: 'wendel-manderly',
    episode: 29,
    chapter: 195,
    value: 'deceased',
    source: 'chapter',
  },
  {
    id: 'stevron-frey',
    episode: 14,
    chapter: 109,
    value: 'deceased',
    source: 'chapter',
  },
  { id: 'stiv', episode: 6, chapter: 38, value: 'deceased' },
  { id: 'wallen', episode: 6, chapter: 38, value: 'deceased' },
  {
    id: 'willis-wode',
    episode: 5,
    chapter: 35,
    value: 'deceased',
    source: 'episode',
  },
  { id: 'vardis-egen', episode: 6, chapter: 41, value: 'deceased' },
  { id: 'hugh-of-the-vale', episode: 4, chapter: 30, value: 'deceased' },
  { id: 'vayon-poole', episode: 8, chapter: 52, value: 'deceased' },
  {
    id: 'tomard',
    episode: 7,
    chapter: 50,
    value: 'deceased',
    source: 'chapter',
  },
  {
    id: 'masha-heddle',
    episode: 8,
    chapter: 57,
    value: 'deceased',
    source: 'chapter',
  },
  { id: 'will', episode: 1, chapter: 1, value: 'deceased' },
  { id: 'gared', episode: 1, chapter: 2, value: 'deceased' },
  { id: 'waymar-royce', episode: 1, chapter: 1, value: 'deceased' },
  {
    id: 'jaremy-rykker',
    episode: 8,
    chapter: 61,
    value: 'deceased',
    source: 'chapter',
  },
  { id: 'othor', episode: 8, chapter: 53, value: 'deceased' },
  { id: 'jafer-flowers', episode: 8, chapter: 53, value: 'deceased' },
  // Later deaths of the Night's Watch (#1295).
  {
    id: 'grenn',
    episode: 39,
    chapter: 199,
    value: 'deceased',
    source: 'episode',
  },
  {
    id: 'pypar',
    episode: 39,
    chapter: 199,
    value: 'deceased',
    source: 'episode',
  },
  { id: 'rast', episode: 35, chapter: 199, value: 'deceased' },
  {
    id: 'dareon',
    episode: 41,
    chapter: 260,
    value: 'deceased',
    source: 'chapter',
  },
  {
    id: 'othell-yarwyck',
    episode: 53,
    chapter: 344,
    value: 'deceased',
    source: 'episode',
  },
  {
    id: 'bowen-marsh',
    episode: 53,
    chapter: 344,
    value: 'deceased',
    source: 'episode',
  },
  { id: 'qotho', episode: 9, chapter: 65, value: 'deceased' },
  {
    id: 'cohollo',
    episode: 9,
    chapter: 65,
    value: 'deceased',
    source: 'chapter',
  },
  {
    id: 'haggo',
    episode: 9,
    chapter: 65,
    value: 'deceased',
    source: 'chapter',
  },
  {
    id: 'quaro',
    episode: 9,
    chapter: 65,
    value: 'deceased',
    source: 'chapter',
  },
  { id: 'mago', episode: 8, chapter: 63, value: 'deceased', source: 'episode' },
  {
    id: 'eroeh',
    episode: 10,
    chapter: 69,
    value: 'deceased',
    source: 'chapter',
  },
  // The King's Landing court's deaths the drawing audit found (#1289).
  {
    id: 'meryn-trant',
    episode: 50,
    chapter: 344,
    value: 'deceased',
    source: 'episode',
  },
  { id: 'mandon-moore', episode: 19, chapter: 141, value: 'deceased' },
  {
    id: 'arys-oakheart',
    episode: 8,
    chapter: 247,
    value: 'deceased',
    source: 'chapter',
  },
  {
    id: 'lancel-lannister',
    episode: 60,
    chapter: 344,
    value: 'deceased',
    source: 'episode',
  },
  { id: 'dontos-hollard', episode: 33, chapter: 205, value: 'deceased' },
  { id: 'beric-dondarrion', episode: 70, chapter: 268, value: 'deceased' },
  {
    id: 'thoros-of-myr',
    episode: 66,
    chapter: 344,
    value: 'deceased',
    source: 'episode',
  },
  {
    id: 'robar-royce',
    episode: 15,
    chapter: 110,
    value: 'deceased',
    source: 'chapter',
  },
  // The southern characters' deaths from the drawing audit (#1287).
  {
    id: 'ros',
    episode: 26,
    chapter: 175,
    value: 'deceased',
    source: 'episode',
  },
  {
    id: 'barristan-selmy',
    episode: 44,
    chapter: 344,
    value: 'deceased',
    source: 'episode',
  },
  {
    id: 'petyr-baelish',
    episode: 67,
    chapter: 344,
    value: 'deceased',
    source: 'episode',
  },
  {
    id: 'varys',
    episode: 72,
    chapter: 344,
    value: 'deceased',
    source: 'episode',
  },
  // #1983: the books' epilogue kills him too.
  { id: 'pycelle', episode: 60, chapter: 344, value: 'deceased' },
  { id: 'sandor-clegane', episode: 40, chapter: 218, value: 'presumed-dead' },
  {
    id: 'sandor-clegane',
    episode: 57,
    chapter: 344,
    value: 'alive',
    source: 'episode',
  },
  {
    id: 'sandor-clegane',
    episode: 72,
    chapter: 344,
    value: 'deceased',
    source: 'episode',
  },
  { id: 'janos-slynt', episode: 43, chapter: 279, value: 'deceased' },
  // Two different deaths, one per medium, in one entry; the engine reads
  // it as an anchor that can only add fog (see season-1.ts).
  { id: 'gregor-clegane', episode: 72, chapter: 243, value: 'deceased' },
  {
    id: 'loras-tyrell',
    episode: 60,
    chapter: 344,
    value: 'deceased',
    source: 'episode',
  },
  // The second group of placeholder characters' deaths (#1296).
  {
    id: 'donal-noye',
    episode: 39,
    chapter: 208,
    value: 'deceased',
    source: 'chapter',
  },
  {
    id: 'chett',
    episode: 28,
    chapter: 190,
    value: 'deceased',
    source: 'chapter',
  },
  // The leads' and the Essos cast's deaths (#1292): Jon dead on screen and
  // left for dead in the book, then back in the show alone.
  {
    id: 'jon-snow',
    episode: 50,
    chapter: 341,
    value: 'deceased',
    source: 'episode',
  },
  {
    id: 'jon-snow',
    episode: 50,
    chapter: 341,
    value: 'presumed-dead',
    source: 'chapter',
  },
  {
    id: 'jon-snow',
    episode: 52,
    chapter: 344,
    value: 'alive',
    source: 'episode',
  },
  {
    id: 'daenerys-targaryen',
    episode: 73,
    chapter: 344,
    value: 'deceased',
    source: 'episode',
  },
  {
    id: 'jorah-mormont',
    episode: 70,
    chapter: 344,
    value: 'deceased',
    source: 'episode',
  },
  {
    id: 'irri',
    episode: 16,
    chapter: 114,
    value: 'deceased',
    source: 'episode',
  },
  { id: 'doreah', episode: 20, chapter: 86, value: 'deceased' },
  {
    id: 'rakharo',
    episode: 12,
    chapter: 86,
    value: 'deceased',
    source: 'episode',
  },
]

/**
 * Every role and affiliation step after the first, pinned in both media, by
 * its English text; `source` for a step one medium alone tells.
 */
const STEPS: {
  chapter: number
  en: string
  episode: number
  id: string
  source?: 'chapter' | 'episode'
}[] = [
  { chapter: 7, en: 'Hand of the King', episode: 2, id: 'eddard-stark' },
  {
    chapter: 21,
    en: 'House Stark, small council',
    episode: 3,
    id: 'eddard-stark',
  },
  { chapter: 72, en: 'King in the North', episode: 10, id: 'robb-stark' },
  {
    chapter: 20,
    en: 'Recruit of the Night’s Watch',
    episode: 3,
    id: 'jon-snow',
  },
  {
    chapter: 49,
    en: 'Sworn brother of the Night’s Watch, steward to the Lord Commander',
    episode: 7,
    id: 'jon-snow',
  },
  { chapter: 20, en: 'Night’s Watch', episode: 3, id: 'jon-snow' },
  {
    chapter: 56,
    en: 'Castellan of Winterfell',
    episode: 8,
    id: 'rodrik-cassel',
    source: 'chapter',
  },
  { chapter: 54, en: 'Captive servant at Winterfell', episode: 7, id: 'osha' },
  // Joffrey makes him his fool in Sansa I of A Clash of Kings (#1424).
  {
    chapter: 76,
    en: 'Knight and court fool',
    episode: 12,
    id: 'dontos-hollard',
  },
  { chapter: 54, en: 'Winterfell, captive', episode: 7, id: 'osha' },
  {
    chapter: 49,
    en: 'Steward to Maester Aemon',
    episode: 7,
    id: 'samwell-tarly',
  },
  // The books tell his office at his gate; the show from "Kill the Boy",
  // where he first sits among the officers with lines (#2514).
  {
    chapter: 22,
    en: 'Head of the stewards of the Night’s Watch',
    episode: 45,
    id: 'bowen-marsh',
  },
  {
    chapter: 50,
    en: 'Queen, mother of the new king',
    episode: 7,
    id: 'cersei-lannister',
  },
  {
    chapter: 58,
    en: 'Lord Commander of the Kingsguard',
    episode: 8,
    id: 'jaime-lannister',
  },
  {
    chapter: 70,
    en: 'Acting Hand of the King',
    episode: 10,
    id: 'tyrion-lannister',
  },
  { chapter: 58, en: 'Hand of the King', episode: 10, id: 'tywin-lannister' },
  {
    chapter: 50,
    en: 'King of the Seven Kingdoms',
    episode: 7,
    id: 'joffrey-baratheon',
  },
  {
    chapter: 50,
    en: 'The late king’s brother, fled from King’s Landing',
    episode: 7,
    id: 'renly-baratheon',
  },
  {
    chapter: 70,
    en: 'Claimant to the Iron Throne',
    episode: 10,
    id: 'renly-baratheon',
  },
  { chapter: 41, en: 'Tyrion’s sellsword', episode: 6, id: 'bronn' },
  { chapter: 41, en: 'House Lannister', episode: 6, id: 'bronn' },
  {
    chapter: 48,
    en: 'Littlefinger’s brothel',
    episode: 7,
    id: 'ros',
    source: 'episode',
  },
  {
    chapter: 58,
    en: 'Knight dismissed from the Kingsguard',
    episode: 8,
    id: 'barristan-selmy',
  },
  {
    chapter: 58,
    en: 'Formerly of the Kingsguard',
    episode: 8,
    id: 'barristan-selmy',
  },
  {
    chapter: 58,
    en: 'Member of the Kingsguard',
    episode: 8,
    id: 'sandor-clegane',
  },
  { chapter: 58, en: 'Kingsguard', episode: 8, id: 'sandor-clegane' },
  {
    chapter: 58,
    en: 'Lord of Harrenhal, commander of the City Watch',
    episode: 8,
    id: 'janos-slynt',
  },
  // The books' side of the step, Arya I of A Clash of Kings, is #1465's.
  { chapter: 75, en: 'Night’s Watch recruit', episode: 10, id: 'gendry' },
  // The books' side of the step, Arya I of A Clash of Kings, is #1465's.
  { chapter: 75, en: 'Night’s Watch recruits', episode: 10, id: 'gendry' },
  {
    chapter: 44,
    en: 'Knight stripped of his lands and titles by the Hand',
    episode: 6,
    id: 'gregor-clegane',
  },
  {
    chapter: 12,
    en: 'Khaleesi, Drogo’s wife',
    episode: 2,
    id: 'daenerys-targaryen',
  },
  {
    chapter: 73,
    en: 'Khaleesi at the head of her own khalasar',
    episode: 10,
    id: 'daenerys-targaryen',
  },
  {
    chapter: 12,
    en: 'House Targaryen, Drogo’s khalasar',
    episode: 2,
    id: 'daenerys-targaryen',
  },
  {
    chapter: 73,
    en: 'House Targaryen, her own khalasar',
    episode: 10,
    id: 'daenerys-targaryen',
  },
  { chapter: 73, en: 'Daenerys’s bloodrider', episode: 11, id: 'rakharo' },
  { chapter: 73, en: 'Daenerys’s khalasar', episode: 10, id: 'rakharo' },
  { chapter: 73, en: 'Daenerys’s khalasar', episode: 11, id: 'aggo' },
  {
    chapter: 73,
    en: 'Daenerys’s khalasar',
    episode: 10,
    id: 'jhogo',
    source: 'chapter',
  },
  {
    chapter: 69,
    en: 'Jhaqo’s khalasar',
    episode: 10,
    id: 'mago',
    source: 'chapter',
  },
  {
    chapter: 72,
    en: 'House Umber, sworn to Robb Stark, King in the North',
    episode: 10,
    id: 'greatjon-umber',
  },
  {
    chapter: 72,
    en: 'House Karstark, sworn to Robb Stark, King in the North',
    episode: 17,
    id: 'rickard-karstark',
    source: 'chapter',
  },
  {
    chapter: 56,
    en: 'Commander of the northern foot',
    episode: 14,
    id: 'roose-bolton',
    source: 'chapter',
  },
  {
    chapter: 72,
    en: 'House Glover, sworn to Robb Stark, King in the North',
    episode: 10,
    id: 'galbart-glover',
  },
  {
    chapter: 72,
    en: 'House Mormont, sworn to Robb Stark, King in the North',
    episode: 10,
    id: 'maege-mormont',
  },
  {
    chapter: 44,
    en: 'House Stark, Beric Dondarrion’s company',
    episode: 6,
    id: 'harwin',
    source: 'chapter',
  },
  // Eddard XI, not the Hand's guard, which Fat Tom commands (#1355).
  {
    chapter: 44,
    en: 'Leader of twenty of Eddard’s men',
    episode: 6,
    id: 'alyn',
    source: 'chapter',
  },
  {
    chapter: 44,
    en: 'House Stark, Beric Dondarrion’s company',
    episode: 6,
    id: 'alyn',
    source: 'chapter',
  },
  {
    chapter: 44,
    en: 'Leader of the riders sent against Gregor Clegane',
    episode: 6,
    id: 'beric-dondarrion',
    source: 'chapter',
  },
  {
    chapter: 44,
    en: 'Beric Dondarrion’s company',
    episode: 22,
    id: 'thoros-of-myr',
    source: 'chapter',
  },
  {
    chapter: 56,
    en: 'House Tully, Robb Stark’s host',
    episode: 23,
    id: 'brynden-tully',
    source: 'chapter',
  },
  {
    chapter: 49,
    en: 'Sworn brother of the Night’s Watch, ranger',
    episode: 7,
    id: 'grenn',
  },
  {
    chapter: 49,
    en: 'Sworn brother of the Night’s Watch',
    episode: 7,
    id: 'pypar',
  },
  {
    chapter: 49,
    en: 'Sworn brother of the Night’s Watch, steward',
    episode: 8,
    id: 'dareon',
  },
  {
    chapter: 49,
    en: 'Sworn brother of the Night’s Watch, builder',
    episode: 8,
    id: 'halder',
  },
  {
    chapter: 49,
    en: 'Sworn brother of the Night’s Watch',
    episode: 31,
    id: 'todder',
  },
  {
    chapter: 49,
    en: 'Sworn brother of the Night’s Watch, ranger',
    episode: 7,
    id: 'rast',
    source: 'episode',
  },
  {
    chapter: 49,
    en: 'Kennel hand at Castle Black',
    episode: 7,
    id: 'chett',
    source: 'chapter',
  },
  { chapter: 73, en: 'Daenerys’s bloodrider', episode: 12, id: 'aggo' },
  {
    chapter: 73,
    en: 'Daenerys’s bloodrider',
    episode: 10,
    id: 'jhogo',
    source: 'chapter',
  },
  {
    chapter: 69,
    en: 'Jhaqo’s bloodrider',
    episode: 10,
    id: 'mago',
    source: 'chapter',
  },
]

/** Each record in each locale and in each unit that tells it, at its gate. */
const GATES = gateCases(RECORDS, archive.series)

const byText = (a: string, b: string): number => a.localeCompare(b)

/** A redrawn record, character or place. */
describe('the first season’s cast', () => {
  it('files exactly these records', () => {
    // Season 1's own records: a later season files its own beside them.
    expect(season1.entries.map(({ id }) => id).toSorted(byText)).toStrictEqual(
      RECORDS.map(({ id }) => id).toSorted(byText),
    )
  })

  it.each(GATES)(
    'opens $id at its named scene by $unit in $locale',
    ({ id, locale, reached }) => {
      expect(opened(id, readerFor(archive, reached, locale))).toBe(true)
    },
  )

  // Gate 1 has no bookmark below it: nothing is read before episode 1.
  it.each(GATES.filter(({ gate }) => gate > 1))(
    'keeps $id closed one $unit before it in $locale',
    ({ before, id, locale }) => {
      expect(opened(id, readerFor(archive, before, locale))).toBe(false)
    },
  )

  it.each(RECORDS.filter(({ source }) => source !== undefined))(
    'never opens the one-medium $id to a reader of the other',
    ({ id, source }) => {
      const last =
        source === 'episode' ?
          reader('chapter', archive.series.chapterCeiling)
        : reader('episode', archive.series.episodeCeiling)

      expect(opened(id, last)).toBe(false)
    },
  )
})

describe.each(
  CHANGES.flatMap((change) =>
    sidesOf(change, archive.series).map((side) => ({ ...change, ...side })),
  ),
)('$id becomes $value by $unit', ({ id, value, ...side }) => {
  it('at its pin, not one before', () => {
    const owner = recordIn(archive, id)
    const before = readerFor(archive, side.before, 'en')
    const reached = readerFor(archive, side.reached, 'en')

    expect(archive.latestOf(before, owner, 'status')).not.toBe(value)
    expect(archive.latestOf(reached, owner, 'status')).toBe(value)
  })
})

describe('the status changes one medium alone tells', () => {
  it.each(CHANGES.filter(({ source }) => source !== undefined))(
    'never makes $id $value for a reader of the other medium',
    ({ id, source, value }) => {
      const last =
        source === 'episode' ?
          reader('chapter', archive.series.chapterCeiling)
        : reader('episode', archive.series.episodeCeiling)

      expect(archive.latestOf(last, recordIn(archive, id), 'status')).not.toBe(
        value,
      )
    },
  )
})

describe.each(
  STEPS.flatMap((step) =>
    sidesOf(step, archive.series).map((side) => ({ ...step, ...side })),
  ),
)('$id: “$en” by $unit', ({ id, en, before, reached }) => {
  // A page names a role or an affiliation as a whole string of its own.
  const shown = (bookmark: Bookmark): boolean =>
    JSON.stringify(
      characterPage(id, readerFor(archive, bookmark, 'en')) ?? null,
    ).includes(JSON.stringify(en))

  it('at its pin, not one before', () => {
    expect(shown(before)).toBe(false)
    expect(shown(reached)).toBe(true)
  })
})

describe('the steps one medium alone tells', () => {
  it.each(STEPS.filter(({ source }) => source !== undefined))(
    'never shows “$en” to a reader of the other medium',
    ({ id, en, source }) => {
      const other: Unit = source === 'chapter' ? 'episode' : 'chapter'
      const last =
        other === 'chapter' ?
          archive.series.chapterCeiling
        : archive.series.episodeCeiling
      const page = JSON.stringify(
        characterPage(id, reader(other, last)) ?? null,
      )

      expect(page).not.toContain(JSON.stringify(en))
    },
  )
})

/**
 * The frozen logs #1355 and #1424 corrected, by their English text: each
 * holds at its record's gate in every unit that tells the record.
 */
const LOGS: { en: string; id: string }[] = [
  {
    id: 'robin-arryn',
    en: 'He is Lysa’s only son and the young lord of the Eyrie. His mother rules the Vale in his name.',
  },
  {
    id: 'haggo',
    en: 'He is one of Khal Drogo’s bloodriders, the warriors who ride at his side. Mago comes to him to complain when the khaleesi takes a captive from Mago.',
  },
  {
    id: 'eroeh',
    en: 'Daenerys takes her from Mago during the attack on her town. When the khalasar breaks apart, Mago seizes her again, rapes her and gives her to his new khal, whose bloodriders kill her.',
  },
  {
    id: 'dontos-hollard',
    en: 'He is a knight at King Joffrey’s court, where he turns up drunk.',
  },
]

describe.each(
  LOGS.flatMap((log) =>
    GATES.filter(({ id, locale }) => id === log.id && locale === 'en').map(
      ({ gate, unit }) => ({ ...log, gate, unit }),
    ),
  ),
)('$id’s log by $unit', ({ en, gate, id, unit }) => {
  it('says what its gate tells', () => {
    const page = JSON.stringify(characterPage(id, reader(unit, gate)))

    expect(page).toContain(JSON.stringify(en))
  })
})

/**
 * The frozen summaries #1424 corrected, by their English text: each holds at
 * its record's gate in every unit that tells the record. Dontos's summary
 * once told Sansa's rescue, which the books tell at chapter 76.
 */
const SUMMARIES: { en: string; id: string }[] = [
  { id: 'dontos-hollard', en: 'A drunken knight at King Joffrey’s court.' },
]

describe.each(
  SUMMARIES.flatMap((summary) =>
    GATES.filter(({ id, locale }) => id === summary.id && locale === 'en').map(
      ({ gate, unit }) => ({ ...summary, gate, unit }),
    ),
  ),
)('$id’s summary by $unit', ({ en, gate, id, unit }) => {
  it('says what its gate tells', () => {
    expect(recordIn(archive, id).summary.en).toBe(en)
    expect(opened(id, reader(unit, gate))).toBe(true)
  })
})

describe('the season’s leads', () => {
  // The home page ranks the leads by how often the reached stories name them.
  // The Essos (#1360), Night’s Watch (#1363), King’s Landing, riverlands
  // and Vale (#1362) and Winterfell and northern (#1361) casts have
  // chronicles.
  // The book opens the leads over chapters 2 to 5, so its first rows are short
  // and name nobody still closed.
  it.each<[Unit, number, string[]]>([
    [
      'episode',
      1,
      [
        'eddard-stark',
        'jon-snow',
        'sansa-stark',
        'catelyn-stark',
        'cersei-lannister',
        'joffrey-baratheon',
      ],
    ],
    [
      'episode',
      10,
      // Robb passes Jon once Othell's season 1 stories, which the show no
      // longer tells, stop naming Jon (#2514), and Joffrey falls behind
      // Catelyn and Robb once the scenes several chronicles tell count once
      // (#2527).
      [
        'eddard-stark',
        'tyrion-lannister',
        'catelyn-stark',
        'robb-stark',
        'joffrey-baratheon',
        'jon-snow',
      ],
    ],
    ['chapter', 2, ['eddard-stark', 'bran-stark', 'jon-snow', 'robb-stark']],
    [
      'chapter',
      3,
      ['eddard-stark', 'bran-stark', 'jon-snow', 'robb-stark', 'catelyn-stark'],
    ],
    [
      'chapter',
      4,
      [
        'eddard-stark',
        'bran-stark',
        'jon-snow',
        'robb-stark',
        'daenerys-targaryen',
        'jorah-mormont',
      ],
    ],
    [
      'chapter',
      10,
      [
        'eddard-stark',
        'bran-stark',
        'joffrey-baratheon',
        'jon-snow',
        'cersei-lannister',
        'robb-stark',
      ],
    ],
  ])(
    'heads the home page at %s %i with the leads its stories name most',
    (unit, count, cast) => {
      const page = homePage(reader(unit, count))

      expect(page.cast.map(({ id }) => id)).toStrictEqual(cast)
    },
  )

  it('lists the five featured characters and the seven who carry a storyline with them', () => {
    expect(archive.leads['season-1']).toStrictEqual([
      'eddard-stark',
      'jon-snow',
      'daenerys-targaryen',
      'tyrion-lannister',
      'arya-stark',
      'catelyn-stark',
      'robb-stark',
      'bran-stark',
      'sansa-stark',
      'cersei-lannister',
      'joffrey-baratheon',
      'jorah-mormont',
    ])
    expect(archive.featuredCharacters).toHaveLength(5)
  })
})

/** The twelve leads, in the order the demo's cast shows them. */
const CAST = [
  'eddard-stark',
  'jon-snow',
  'robb-stark',
  'bran-stark',
  'catelyn-stark',
  'daenerys-targaryen',
  'jorah-mormont',
  'tyrion-lannister',
  'arya-stark',
  'sansa-stark',
  'cersei-lannister',
  'joffrey-baratheon',
]

describe('the first season’s demo', () => {
  it('gives a new visitor the season, its twelve leads and its places, and covers the rest', () => {
    const visitor = readerFor(archive, null, 'en')
    const demo = onboardingPage(null, visitor)

    expect(demo.arcs.map(({ id }) => id)).toStrictEqual(['season-1'])
    expect(demo.cast.map(({ id }) => id)).toStrictEqual(CAST)
    // The places the first ten episodes and their chapters both reach; Darry,
    // the Kingswood and six of #1252's places are one medium's, so the
    // two-unit demo skips them.
    expect(demo.places.map(({ id }) => id)).toStrictEqual([
      'haunted-forest',
      'winterfell',
      'casterly-rock',
      'narrow-sea',
      'pentos',
      'asshai',
      'bear-island',
      'kings-landing',
      'the-wall',
      'winter-town',
      'lys',
      'inn-at-the-crossroads',
      'castle-black',
      'dothraki-sea',
      'qarth',
      'braavos',
      'qohor',
      'red-keep',
      'lannisport',
      'the-citadel',
      'valyria',
      'myr',
      'the-fingers',
      'street-of-the-sisters',
      'eastwatch',
      'pyke',
      'horn-hill',
      'street-of-steel',
      'harrenhal',
      'vaes-dothrak',
      'the-trident',
      'the-eyrie',
      'tumblestone',
      'white-harbor',
      'wolfswood',
      'tyrosh',
      'volantis',
      'dragonstone',
      'mother-of-mountains',
      'the-arbor',
      'lannister-camp',
      'the-neck',
      'golden-tooth',
      'lhazar',
      'the-twins',
      'great-sept-of-baelor',
      'red-fork',
      'gods-eye',
    ])

    // Past the demo, the next six charted records along the route, covered
    // and in episode order; a later season's records join them in that
    // order. Season 1's own past the demo are the four places later seasons
    // first show.
    const { demoLastChapter, demoLastEpisode } = archive.series
    // The chart a visitor with no bookmark is read from.
    const pastDemo = orderByMode(visitor.archive.chart, 'episode').filter(
      (entity) =>
        entity.source !== undefined
        || entity.revealedAtEpisode > demoLastEpisode
        || entity.revealedAtChapter > demoLastChapter,
    )
    const season1Ids = new Set(season1.entries.map(({ id }) => id))

    expect(demo.tail).toStrictEqual(
      pastDemo.slice(0, 6).map((entity) => coveredOf(entity, visitor.archive)),
    )
    expect(
      pastDemo.flatMap(({ id, kind, revealedAtEpisode }) =>
        season1Ids.has(id) ? [[kind, revealedAtEpisode]] : [],
      ),
    ).toStrictEqual([
      ['place', 23],
      ['place', 33],
      ['place', 35],
      ['place', 38],
    ])

    // Ros is the show's alone, so the two-unit demo cannot carry her.
    expect(JSON.stringify(demo)).not.toContain('"ros"')
  })
})

// Beheaded with Ice in "Baelor" (episode 9) and in Arya V (chapter 66).
describe.each([
  { unit: 'episode' as const, pin: 9 },
  { unit: 'chapter' as const, pin: 66 },
])('Eddard Stark’s death stage by $unit', ({ unit, pin }) => {
  const [stage] = REDRAWINGS['eddard-stark'] ?? []
  const ned = recordIn(archive, 'eddard-stark')

  it('keeps Ice standing one before the pin', () => {
    expect(drawingOf(ned, reader(unit, pin - 1)).strokes).toStrictEqual(
      DRAWINGS['eddard-stark'],
    )
  })

  it('lays Ice down at the pin', () => {
    expect(stage).toBeDefined()
    expect(drawingOf(ned, reader(unit, pin)).strokes).toStrictEqual(
      stage?.value,
    )
  })
})

/**
 * The Winterfell household's stages (#854), the southern cast's (#1051) and
 * the Night's Watch's and Essos cast's (#1052), the northern household's
 * (#1054), the Vale cast's (#1055), the King's Landing cast's (#1056) and
 * the Riverlands cast's (#1057), each pinned in the units that tell it:
 * Bran's climb, which the book alone shows after his threshold, the deaths
 * (Willis Wode's the show's alone; Vardis Egen's, Mycah's and Masha
 * Heddle's the book's alone; and the later deaths of #1242, Stevron Frey's
 * and Hoster Tully's the book's alone; and the Night's Watch's of #1295,
 * Grenn's, Pypar's, Othell Yarwyck's and Bowen Marsh's the show's alone,
 * Gared's, Dareon's and Jaremy Rykker's the book's alone, with
 * the mutiny against Jon), Barristan's thrown sword, Syrio's snapped
 * blade, and the reveals of Jorah's master, Aemon's house and Mirri's blood
 * magic, the Winterfell audit's deaths, returns, crown, Reek and Needle
 * (#1285), and the southern cast's later looks and deaths (#1286), Bronn's
 * banner the book's alone. `stage` counts a record's stages from 0, for a record redrawn
 * more than once.
 */
const STAGES: {
  chapter: number
  episode: number
  id: keyof typeof DRAWINGS
  source?: 'chapter' | 'episode'
  stage?: number
}[] = [
  { id: 'lady-direwolf', episode: 2, chapter: 17 },
  { id: 'jory-cassel', episode: 5, chapter: 36 },
  { id: 'mordane', episode: 10, chapter: 68 },
  { id: 'robert-baratheon', episode: 7, chapter: 50 },
  { id: 'barristan-selmy', episode: 8, chapter: 58 },
  { id: 'syrio-forel', episode: 8, chapter: 51 },
  { id: 'jorah-mormont', episode: 5, chapter: 13 },
  { id: 'viserys-targaryen', episode: 6, chapter: 47 },
  { id: 'aemon', episode: 9, chapter: 61 },
  { id: 'mirri-maz-duur', episode: 9, chapter: 65 },
  { id: 'drogo', episode: 10, chapter: 69 },
  { id: 'mirri-maz-duur', episode: 10, chapter: 73, stage: 1 },
  { id: 'tomard', episode: 7, chapter: 50, source: 'chapter' },
  { id: 'hullen', episode: 8, chapter: 51, source: 'chapter' },
  { id: 'vayon-poole', episode: 8, chapter: 52, source: 'chapter' },
  { id: 'willis-wode', episode: 5, chapter: 35, source: 'episode' },
  { id: 'vardis-egen', episode: 6, chapter: 41, source: 'chapter' },
  // Marillion's end in the sky cells, the books' alone (#1854).
  { id: 'marillion', episode: 43, chapter: 249, source: 'chapter' },
  { id: 'mycah', episode: 2, chapter: 17, source: 'chapter' },
  { id: 'masha-heddle', episode: 8, chapter: 57, source: 'chapter' },
  // Places destroyed, damaged or rebuilt later (#1236).
  { id: 'winterfell', episode: 20, chapter: 140 },
  { id: 'winterfell', episode: 43, chapter: 309, stage: 1 },
  // Retaken, its Stark banner hung again: the show's alone (#1981).
  { id: 'winterfell', episode: 59, chapter: 344, source: 'episode', stage: 2 },
  { id: 'winterfell', episode: 70, chapter: 344, source: 'episode', stage: 3 },
  { id: 'winter-town', episode: 20, chapter: 143, source: 'chapter' },
  // Yielded to the Lannisters, its banner struck (#1874).
  { id: 'riverrun', episode: 58, chapter: 270 },
  { id: 'darry', episode: 20, chapter: 138, source: 'chapter' },
  { id: 'darry', episode: 41, chapter: 256, source: 'chapter', stage: 1 },
  { id: 'moles-town', episode: 38, chapter: 199 },
  { id: 'great-sept-of-baelor', episode: 60, chapter: 344, source: 'episode' },
  { id: 'kings-landing', episode: 72, chapter: 344, source: 'episode' },
  { id: 'red-keep', episode: 72, chapter: 344, source: 'episode' },
  // Jon X tells the tunnel sealed; Jon VIII only proposes it (#1741).
  { id: 'the-wall', episode: 39, chapter: 217, source: 'chapter' },
  { id: 'castle-black', episode: 39, chapter: 199, source: 'chapter' },
  {
    id: 'castle-black',
    episode: 41,
    chapter: 231,
    source: 'chapter',
    stage: 1,
  },
  { id: 'eastwatch', episode: 67, chapter: 344, source: 'episode' },
  // Later deaths (#1242).
  // The show's at his gate, where it opens him dead (#1683, #1779).
  { id: 'lommy', episode: 31, chapter: 93, source: 'episode' },
  { id: 'lommy', episode: 31, chapter: 93, source: 'chapter', stage: 1 },
  { id: 'stevron-frey', episode: 14, chapter: 109, source: 'chapter' },
  { id: 'hoster-tully', episode: 23, chapter: 179, source: 'chapter' },
  { id: 'rorge', episode: 37, chapter: 263, source: 'chapter' },
  { id: 'biter', episode: 37, chapter: 268, source: 'chapter' },
  { id: 'kevan-lannister', episode: 60, chapter: 344 },
  // The Vale, Riverlands and Night's Watch stages of the drawing audit
  // (#1290): deaths, Jaqen's coin and Pod's axe.
  { id: 'yoren', episode: 13, chapter: 93 },
  // Gendry's helm, lost at the holdfast in both media (#1716).
  { id: 'gendry', episode: 13, chapter: 93 },
  { id: 'jaqen-hghar', episode: 20, chapter: 121 },
  { id: 'jeor-mormont', episode: 24, chapter: 177 },
  { id: 'podrick-payne', episode: 34, chapter: 235, source: 'episode' },
  { id: 'aemon', episode: 47, chapter: 261, stage: 1 },
  // The mutiny's dagger, the show's alone (#1853).
  { id: 'alliser-thorne', episode: 50, chapter: 341, source: 'episode' },
  {
    id: 'alliser-thorne',
    episode: 53,
    chapter: 344,
    source: 'episode',
    stage: 1,
  },
  { id: 'brynden-tully', episode: 58, chapter: 264, source: 'episode' },
  // The northern lords' deaths and reveals (#1288).
  { id: 'jeyne-poole', episode: 29, chapter: 243, source: 'chapter' },
  { id: 'mikken', episode: 16, chapter: 120, source: 'chapter' },
  { id: 'alyn', episode: 21, chapter: 178, source: 'chapter' },
  { id: 'greatjon-umber', episode: 53, chapter: 344, source: 'episode' },
  { id: 'smalljon-umber', episode: 59, chapter: 195 },
  { id: 'rickard-karstark', episode: 25, chapter: 164 },
  { id: 'roose-bolton', episode: 29, chapter: 195 },
  {
    id: 'roose-bolton',
    episode: 52,
    chapter: 344,
    source: 'episode',
    stage: 1,
  },
  { id: 'galbart-glover', episode: 57, chapter: 344, source: 'episode' },
  { id: 'maege-mormont', episode: 57, chapter: 344, source: 'episode' },
  { id: 'dacey-mormont', episode: 29, chapter: 195, source: 'chapter' },
  { id: 'wendel-manderly', episode: 29, chapter: 195, source: 'chapter' },
  // The Winterfell characters redrawn from the drawing audit (#1285).
  { id: 'catelyn-stark', episode: 29, chapter: 195 },
  {
    id: 'catelyn-stark',
    episode: 30,
    chapter: 225,
    source: 'chapter',
    stage: 1,
  },
  { id: 'robb-stark', episode: 10, chapter: 81, source: 'chapter' },
  { id: 'robb-stark', episode: 29, chapter: 195, stage: 1 },
  { id: 'bran-stark', episode: 56, chapter: 344, source: 'episode' },
  { id: 'rickon-stark', episode: 59, chapter: 344, source: 'episode' },
  { id: 'benjen-stark', episode: 7, chapter: 25 },
  {
    id: 'benjen-stark',
    episode: 56,
    chapter: 344,
    source: 'episode',
    stage: 1,
  },
  {
    id: 'benjen-stark',
    episode: 66,
    chapter: 344,
    source: 'episode',
    stage: 2,
  },
  { id: 'grey-wind', episode: 29, chapter: 198 },
  { id: 'summer-direwolf', episode: 55, chapter: 344, source: 'episode' },
  { id: 'shaggydog', episode: 53, chapter: 344, source: 'episode' },
  // Theon's kraken banner over Winterfell and its return to the sea
  // (#1473), before his stages as Reek and his death.
  { id: 'theon-greyjoy', episode: 16, chapter: 120 },
  { id: 'theon-greyjoy', episode: 20, chapter: 140, stage: 1 },
  { id: 'theon-greyjoy', episode: 30, chapter: 284, stage: 2 },
  // The kraken back in the sea when he escapes the Boltons (#1667).
  { id: 'theon-greyjoy', episode: 50, chapter: 323, stage: 3 },
  {
    id: 'theon-greyjoy',
    episode: 70,
    chapter: 344,
    source: 'episode',
    stage: 4,
  },
  { id: 'luwin', episode: 20, chapter: 143 },
  { id: 'rodrik-cassel', episode: 16, chapter: 140 },
  { id: 'hodor', episode: 55, chapter: 344, source: 'episode' },
  { id: 'osha', episode: 54, chapter: 344, source: 'episode' },
  { id: 'arya-stark', episode: 13, chapter: 93 },
  // Her costume at Harrenhal and its end, stage 2 (#1472).
  { id: 'arya-stark', episode: 14, chapter: 104, stage: 1 },
  { id: 'arya-stark', episode: 18, chapter: 138, stage: 2 },
  { id: 'arya-stark', episode: 31, chapter: 218, stage: 3 },
  { id: 'arya-stark', episode: 43, chapter: 248, stage: 4 },
  // Her costume as a shellfish seller in Braavos, the show's alone in the
  // engine, and its end, stage 5 (#1852).
  { id: 'arya-stark', episode: 48, chapter: 260, source: 'episode', stage: 5 },
  { id: 'arya-stark', episode: 50, chapter: 260, stage: 6 },
  // Her acolyte's robe, the books' alone, and her serving girl's pie and
  // knife at the Twins, the show's alone (#1981).
  { id: 'arya-stark', episode: 49, chapter: 336, source: 'chapter', stage: 7 },
  { id: 'arya-stark', episode: 56, chapter: 344, source: 'episode', stage: 8 },
  { id: 'arya-stark', episode: 60, chapter: 344, source: 'episode', stage: 9 },
  // The King's Landing court redrawn from the drawing audit (#1289).
  { id: 'meryn-trant', episode: 50, chapter: 344, source: 'episode' },
  // The show's at his gate, where it kills him (#1683, #1779).
  { id: 'mandon-moore', episode: 19, chapter: 141, source: 'episode' },
  {
    id: 'mandon-moore',
    episode: 19,
    chapter: 141,
    source: 'chapter',
    stage: 1,
  },
  { id: 'arys-oakheart', episode: 8, chapter: 247, source: 'chapter' },
  { id: 'lancel-lannister', episode: 44, chapter: 256 },
  {
    id: 'lancel-lannister',
    episode: 60,
    chapter: 344,
    source: 'episode',
    stage: 1,
  },
  { id: 'dontos-hollard', episode: 33, chapter: 205 },
  { id: 'mhaegen', episode: 11, chapter: 80, source: 'episode' },
  { id: 'beric-dondarrion', episode: 25, chapter: 178 },
  { id: 'beric-dondarrion', episode: 70, chapter: 268, stage: 1 },
  { id: 'thoros-of-myr', episode: 25, chapter: 178 },
  {
    id: 'thoros-of-myr',
    episode: 66,
    chapter: 344,
    source: 'episode',
    stage: 1,
  },
  { id: 'robar-royce', episode: 15, chapter: 110, source: 'chapter' },
  // Boros Blount's white cloak taken and given back, the books' alone
  // (#1470).
  { id: 'boros-blount', episode: 19, chapter: 123, source: 'chapter' },
  {
    id: 'boros-blount',
    episode: 21,
    chapter: 156,
    source: 'chapter',
    stage: 1,
  },
  // The southern characters redrawn from the drawing audit (#1287).
  { id: 'ros', episode: 20, chapter: 143, source: 'episode' },
  { id: 'ros', episode: 26, chapter: 175, source: 'episode', stage: 1 },
  {
    id: 'barristan-selmy',
    episode: 21,
    chapter: 201,
    source: 'chapter',
    stage: 1,
  },
  // His sword back on its rack in the show, from his show role step
  // (#1779).
  {
    id: 'barristan-selmy',
    episode: 23,
    chapter: 201,
    source: 'episode',
    stage: 2,
  },
  // His sword back on its rack in the books, stage 4 (#1762).
  {
    id: 'barristan-selmy',
    episode: 38,
    chapter: 215,
    source: 'chapter',
    stage: 3,
  },
  {
    id: 'barristan-selmy',
    episode: 44,
    chapter: 344,
    source: 'episode',
    stage: 4,
  },
  { id: 'petyr-baelish', episode: 38, chapter: 224 },
  {
    id: 'petyr-baelish',
    episode: 67,
    chapter: 344,
    source: 'episode',
    stage: 1,
  },
  { id: 'varys', episode: 41, chapter: 273, source: 'episode' },
  // #1983: the books' own Targaryen stage, and Pycelle's death in both.
  { id: 'varys', episode: 60, chapter: 344, source: 'chapter', stage: 1 },
  { id: 'varys', episode: 72, chapter: 344, source: 'episode', stage: 2 },
  { id: 'pycelle', episode: 13, chapter: 99 },
  { id: 'pycelle', episode: 60, chapter: 344, stage: 1 },
  { id: 'sandor-clegane', episode: 40, chapter: 218 },
  {
    id: 'sandor-clegane',
    episode: 57,
    chapter: 344,
    source: 'episode',
    stage: 1,
  },
  {
    id: 'sandor-clegane',
    episode: 72,
    chapter: 344,
    source: 'episode',
    stage: 2,
  },
  { id: 'janos-slynt', episode: 12, chapter: 82 },
  { id: 'janos-slynt', episode: 31, chapter: 213, stage: 1 },
  { id: 'janos-slynt', episode: 43, chapter: 279, stage: 2 },
  { id: 'gregor-clegane', episode: 38, chapter: 243, source: 'chapter' },
  {
    id: 'gregor-clegane',
    episode: 50,
    chapter: 344,
    source: 'episode',
    stage: 1,
  },
  {
    id: 'gregor-clegane',
    episode: 72,
    chapter: 344,
    source: 'episode',
    stage: 2,
  },
  { id: 'loras-tyrell', episode: 60, chapter: 344, source: 'episode' },
  // The southern cast's later looks and deaths (#1286).
  // Cersei's walk of atonement, stage 5 (#1850), and her crowning on the
  // Iron Throne, the show's alone, stage 6 (#1946).
  { id: 'cersei-lannister', episode: 50, chapter: 337 },
  {
    id: 'cersei-lannister',
    episode: 60,
    chapter: 344,
    source: 'episode',
    stage: 1,
  },
  {
    id: 'cersei-lannister',
    episode: 72,
    chapter: 344,
    source: 'episode',
    stage: 2,
  },
  // Jaime's golden hand, stage 3's drawing child (#1645).
  { id: 'jaime-lannister', episode: 31, chapter: 253 },
  {
    id: 'jaime-lannister',
    episode: 56,
    chapter: 344,
    source: 'episode',
    stage: 1,
  },
  {
    id: 'jaime-lannister',
    episode: 72,
    chapter: 344,
    source: 'episode',
    stage: 2,
  },
  { id: 'tywin-lannister', episode: 40, chapter: 221 },
  { id: 'joffrey-baratheon', episode: 7, chapter: 50 },
  { id: 'joffrey-baratheon', episode: 32, chapter: 204, stage: 1 },
  { id: 'myrcella-baratheon', episode: 42, chapter: 344, source: 'episode' },
  {
    id: 'myrcella-baratheon',
    episode: 50,
    chapter: 344,
    source: 'episode',
    stage: 1,
  },
  // Tommen's crown, stage 4 (#1755).
  { id: 'tommen-baratheon', episode: 35, chapter: 216 },
  {
    id: 'tommen-baratheon',
    episode: 60,
    chapter: 344,
    source: 'episode',
    stage: 1,
  },
  // Renly's crown, stage 2 (#1471).
  { id: 'renly-baratheon', episode: 13, chapter: 96 },
  { id: 'renly-baratheon', episode: 15, chapter: 107, stage: 1 },
  { id: 'lysa-arryn', episode: 37, chapter: 224 },
  { id: 'bronn', episode: 41, chapter: 242, source: 'chapter' },
  { id: 'bronn', episode: 73, chapter: 344, source: 'episode', stage: 1 },
  { id: 'shae', episode: 40, chapter: 221 },
  { id: 'walder-frey', episode: 29, chapter: 195 },
  { id: 'walder-frey', episode: 60, chapter: 344, source: 'episode', stage: 1 },
  // The second group of placeholder characters redrawn (#1296).
  { id: 'donal-noye', episode: 39, chapter: 208, source: 'chapter' },
  { id: 'chett', episode: 28, chapter: 190, source: 'chapter' },
  { id: 'qotho', episode: 9, chapter: 65 },
  { id: 'cohollo', episode: 9, chapter: 65, source: 'chapter' },
  { id: 'haggo', episode: 9, chapter: 65, source: 'chapter' },
  { id: 'quaro', episode: 9, chapter: 65, source: 'chapter' },
  // The Night's Watch's deaths and the mutiny against Jon (#1295).
  { id: 'gared', episode: 1, chapter: 2, source: 'chapter' },
  { id: 'grenn', episode: 39, chapter: 199, source: 'episode' },
  { id: 'pypar', episode: 39, chapter: 199, source: 'episode' },
  { id: 'rast', episode: 35, chapter: 199 },
  { id: 'dareon', episode: 41, chapter: 260, source: 'chapter' },
  { id: 'othell-yarwyck', episode: 50, chapter: 341, source: 'episode' },
  {
    id: 'othell-yarwyck',
    episode: 53,
    chapter: 344,
    source: 'episode',
    stage: 1,
  },
  { id: 'bowen-marsh', episode: 50, chapter: 341 },
  { id: 'bowen-marsh', episode: 53, chapter: 344, source: 'episode', stage: 1 },
  { id: 'jaremy-rykker', episode: 8, chapter: 61, source: 'chapter' },
  // The leads and the Essos cast redrawn from the drawing audit (#1292).
  // Ned's death, as the status table above pins it (#1410).
  { id: 'eddard-stark', episode: 9, chapter: 66 },
  { id: 'eddard-stark', episode: 31, chapter: 204, stage: 1 },
  // Jon's feigned desertion to the wildlings and his escape back to the
  // Wall (#1474).
  { id: 'jon-snow', episode: 20, chapter: 142 },
  // Jon VI, back at Castle Black (#1628).
  { id: 'jon-snow', episode: 29, chapter: 192, stage: 1 },
  { id: 'jon-snow', episode: 50, chapter: 341, stage: 2 },
  { id: 'jon-snow', episode: 52, chapter: 344, source: 'episode', stage: 3 },
  { id: 'jon-snow', episode: 67, chapter: 344, source: 'episode', stage: 4 },
  { id: 'daenerys-targaryen', episode: 10, chapter: 73 },
  {
    id: 'daenerys-targaryen',
    episode: 73,
    chapter: 344,
    source: 'episode',
    stage: 1,
  },
  {
    id: 'jorah-mormont',
    episode: 70,
    chapter: 344,
    source: 'episode',
    stage: 1,
  },
  { id: 'irri', episode: 16, chapter: 114, source: 'episode' },
  { id: 'doreah', episode: 20, chapter: 86 },
  { id: 'rakharo', episode: 12, chapter: 86, source: 'episode' },
]

describe('the table of stages', () => {
  it('lists every stage of each record it redraws', () => {
    expect(unlisted(STAGES, REDRAWINGS)).toStrictEqual([])
  })
})

/** The drawings the table's stages are read against. */
const ART = { drawings: DRAWINGS, redrawings: REDRAWINGS }

describe.each(
  STAGES.flatMap((stage) =>
    sidesOf(stage, archive.series).map((side) => ({ ...stage, ...side })),
  ),
)(
  '$id is redrawn by $unit at $episode/$chapter',
  ({ id, episode, chapter, source, unit, stage: index = 0, ...side }) => {
    const stage = REDRAWINGS[id]?.[index]
    // The drawing just before is the last earlier stage this unit reads, by
    // the table: a stage the other medium alone tells is never shown here.
    const previous = drawnIn(STAGES, ART, { id, unit, below: index })

    it('at its pin, not one before', () => {
      const owner = recordIn(archive, id)

      expect(stage?.episode).toBe(episode)
      expect(stage?.chapter).toBe(chapter)
      // The row's medium is the one the engine reads for this stage.
      expect(owner.source ?? REDRAWINGS[id]?.[index]?.source).toBe(source)
      expect(
        drawingOf(owner, readerFor(archive, side.before, 'en')).strokes,
      ).toStrictEqual(previous)
      expect(
        drawingOf(owner, readerFor(archive, side.reached, 'en')).strokes,
      ).toStrictEqual(stage?.value)
    })
  },
)

/** A reader at the end of this medium, who has reached all of it. */
function atTheEnd(unit: Unit): Reader {
  return unit === 'episode' ?
      reader('episode', archive.series.episodeCeiling)
    : reader('chapter', archive.series.chapterCeiling)
}

/**
 * Whether this stage is a new look: one that does not draw the first
 * drawing again (Darry rebuilt), which every reader sees anyway.
 */
function isNewLook(id: keyof typeof DRAWINGS, index: number): boolean {
  return (
    JSON.stringify(REDRAWINGS[id]?.[index]?.value)
    !== JSON.stringify(DRAWINGS[id])
  )
}

/** Whether these strokes are this stage's drawing. */
function shows(
  strokes: unknown,
  id: keyof typeof DRAWINGS,
  index: number,
): boolean {
  return (
    JSON.stringify(strokes) === JSON.stringify(REDRAWINGS[id]?.[index]?.value)
  )
}

describe('the stages one medium alone tells', () => {
  // A reader of the other medium who has reached its end sees the last
  // stage their medium tells (Lancel's Sparrow star, before the show alone
  // kills him), or the first drawing when it tells none, both read off the
  // table: a stage that lost its `source` is drawn for them and fails here.
  // Lommy's two stages share one drawing, walked below instead, and so do
  // Varys's Targaryen post in each medium (#1983).
  it.each(
    STAGES.filter(
      ({ id, source, stage = 0 }) =>
        source !== undefined
        && id !== 'lommy'
        && (id !== 'varys' || stage >= 2),
    ),
  )(
    'never redraws $id for a reader of the other medium',
    ({ id, source, stage: index = 0 }) => {
      const other: Unit = source === 'chapter' ? 'episode' : 'chapter'
      const drawn = drawingOf(recordIn(archive, id), atTheEnd(other)).strokes

      expect(isNewLook(id, index) && shows(drawn, id, index)).toBe(false)
      expect(drawn).toStrictEqual(drawnIn(STAGES, ART, { id, unit: other }))
    },
  )
})

describe('Lommy’s death in each medium', () => {
  it.each([
    { unit: 'episode', stage: 0 },
    { unit: 'chapter', stage: 1 },
  ] as const)('is the $unit’s own stage at its end', ({ unit, stage }) => {
    const drawn = drawingOf(recordIn(archive, 'lommy'), atTheEnd(unit)).strokes

    expect(drawn).toStrictEqual(REDRAWINGS['lommy']?.at(stage)?.value)
  })

  it('stays the first drawing for a book reader before chapter 93', () => {
    const drawn = drawingOf(
      recordIn(archive, 'lommy'),
      reader('chapter', 92),
    ).strokes

    expect(drawn).toStrictEqual(DRAWINGS.lommy)
  })
})

describe('Varys’s Targaryen post in each medium (#1983)', () => {
  // The same drawing, the show's from episode 41 and the books' own from
  // the epilogue: before it, a book reader sees the first drawing.
  it.each([
    { unit: 'episode', count: 41 },
    { unit: 'chapter', count: 344 },
  ] as const)('is drawn by $unit at $count', ({ unit, count }) => {
    const drawn = (at: number): unknown =>
      drawingOf(recordIn(archive, 'varys'), reader(unit, at)).strokes

    expect(drawn(count - 1)).toStrictEqual(DRAWINGS.varys)
    expect(drawn(count)).toStrictEqual(REDRAWINGS['varys']?.at(0)?.value)
    expect(drawn(count)).toStrictEqual(REDRAWINGS['varys']?.at(1)?.value)
  })
})
