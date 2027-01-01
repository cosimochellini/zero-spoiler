import { season8Chronicles } from '~/data/series/game-of-thrones/records/season-8.chronicle'
import {
  describeShowStage,
  type FirstStory,
  type ShowRow,
} from '~/test/thronesShowStories'

/**
 * Every story of the eighth stage, season 8 (episodes 68–73, #2763), written
 * down independently of the data: owner, episode and English title. No book
 * tells the season, so every story is the show's alone, ordered at chapter
 * 344. The new cast's stories are in `season-8.chronicle.ts`; a returning
 * character's are in the module that first filed them. Each cast group's
 * chronicle child adds its rows: Winterfell before the battle (#2771), the Long
 * Night (#2772), King's Landing (#2773), the road south and the fall (#2774)
 * and the aftermath (#2775).
 */
const STORIES: ShowRow[] = []

/** Each new character's first story, at its own gate. */
const FIRST: FirstStory[] = []

describeShowStage({
  chronicles: season8Chronicles,
  episodes: { first: 68, last: 73 },
  first: FIRST,
  name: 'eighth',
  stories: STORIES,
})
