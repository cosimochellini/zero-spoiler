import { season7Chronicles } from '~/data/series/game-of-thrones/records/season-7.chronicle'
import {
  describeShowStage,
  type FirstStory,
  type ShowRow,
} from '~/test/thronesShowStories'

/**
 * Every story of the seventh stage, season 7 (episodes 61–67, #2763), written
 * down independently of the data: owner, episode and English title. No book
 * tells the season, so every story is the show's alone, ordered at chapter
 * 344. The new cast's stories are in `season-7.chronicle.ts`; a returning
 * character's are in the module that first filed them. Each cast group's
 * chronicle child adds its rows: Dragonstone (#2765), King's Landing (#2766),
 * Winterfell and the North (#2767), Oldtown and the Citadel (#2768), Beyond
 * the Wall (#2769) and the war in the south (#2770).
 */
const STORIES: ShowRow[] = [
  // King’s Landing (#2766): returning characters only; the group files no new one.
  { id: 'cersei-lannister', episode: 61, title: 'The painted map' },
  { id: 'cersei-lannister', episode: 62, title: 'Lords of the Reach' },
  { id: 'cersei-lannister', episode: 63, title: 'Euron’s gift' },
  { id: 'cersei-lannister', episode: 64, title: 'Gold for the bank' },
  { id: 'cersei-lannister', episode: 65, title: 'Fight to the end' },
  { id: 'cersei-lannister', episode: 67, title: 'A truce at the Dragonpit' },
  { id: 'jaime-lannister', episode: 61, title: 'Losing the war' },
  { id: 'jaime-lannister', episode: 62, title: 'A general for the queen' },
  { id: 'jaime-lannister', episode: 63, title: 'Wine with Olenna' },
  { id: 'jaime-lannister', episode: 64, title: 'The Dothraki charge' },
  { id: 'jaime-lannister', episode: 65, title: 'Beneath the Red Keep' },
  { id: 'jaime-lannister', episode: 67, title: 'The pledge' },
  { id: 'bronn', episode: 64, title: 'A bag of gold' },
  { id: 'bronn', episode: 65, title: 'Out of the river' },
  { id: 'bronn', episode: 67, title: 'On the walls' },
  { id: 'gregor-clegane', episode: 67, title: 'The queen’s order' },
  { id: 'qyburn', episode: 62, title: 'A solution' },
  { id: 'qyburn', episode: 63, title: 'The poison’s name' },
  { id: 'qyburn', episode: 65, title: 'News for the queen' },
  { id: 'qyburn', episode: 67, title: 'The wight' },
  { id: 'euron-greyjoy', episode: 61, title: 'A proposal' },
  { id: 'euron-greyjoy', episode: 62, title: 'The ambush' },
  { id: 'euron-greyjoy', episode: 63, title: 'The captives’ parade' },
  { id: 'euron-greyjoy', episode: 67, title: 'Out of the Dragonpit' },
]

/** Each new character's first story, at its own gate. */
const FIRST: FirstStory[] = []

describeShowStage({
  chronicles: season7Chronicles,
  episodes: { first: 61, last: 67 },
  first: FIRST,
  name: 'seventh',
  stories: STORIES,
})
