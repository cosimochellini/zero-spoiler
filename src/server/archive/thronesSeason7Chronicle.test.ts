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
const STORIES: ShowRow[] = []

/** Each new character's first story, at its own gate. */
const FIRST: FirstStory[] = []

describeShowStage({
  chronicles: season7Chronicles,
  episodes: { first: 61, last: 67 },
  first: FIRST,
  name: 'seventh',
  stories: STORIES,
})
