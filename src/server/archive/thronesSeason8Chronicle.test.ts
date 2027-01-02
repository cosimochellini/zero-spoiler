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
const STORIES: ShowRow[] = [
  // The Long Night (#2772): every story of the battle, episode 70.
  { episode: 70, id: 'arya-stark', title: 'The dagger in the godswood' },
  { episode: 70, id: 'beric-dondarrion', title: 'His purpose served' },
  { episode: 70, id: 'bran-stark', title: 'Bait in the godswood' },
  { episode: 70, id: 'brienne-of-tarth', title: 'Holding the left flank' },
  { episode: 70, id: 'daenerys-targaryen', title: 'Fire from the sky' },
  { episode: 70, id: 'davos-seaworth', title: 'The signal no one sees' },
  { episode: 70, id: 'drogon', title: 'Fire against the Night King' },
  { episode: 70, id: 'eddison-tollett', title: 'Saving Sam' },
  { episode: 70, id: 'gendry', title: 'A mace against the dead' },
  { episode: 70, id: 'ghost-direwolf', title: 'The charge into the dark' },
  { episode: 70, id: 'gilly', title: 'The dead in the crypts' },
  { episode: 70, id: 'grey-worm', title: 'The rearguard' },
  { episode: 70, id: 'jaime-lannister', title: 'Side by side with Brienne' },
  { episode: 70, id: 'jon-snow', title: 'Pinned in the courtyard' },
  { episode: 70, id: 'jorah-mormont', title: 'For his queen' },
  { episode: 70, id: 'lyanna-mormont', title: 'The giant at the gate' },
  { episode: 70, id: 'melisandre', title: 'Before dawn' },
  { episode: 70, id: 'missandei', title: 'A word for Daenerys' },
  { episode: 70, id: 'night-king', title: 'The last march on Winterfell' },
  { episode: 70, id: 'podrick-payne', title: 'Among the few' },
  { episode: 70, id: 'rhaegal', title: 'Brother against brother' },
  { episode: 70, id: 'samwell-tarly', title: 'Saved twice' },
  { episode: 70, id: 'sandor-clegane', title: 'Frozen by the fire' },
  { episode: 70, id: 'sansa-stark', title: 'In the crypts' },
  { episode: 70, id: 'theon-greyjoy', title: 'The last guard in the godswood' },
  { episode: 70, id: 'tormund', title: 'The end of the dead' },
  {
    episode: 70,
    id: 'tyrion-lannister',
    title: 'Among those who cannot fight',
  },
  { episode: 70, id: 'varys', title: 'Children in the dark' },
  { episode: 70, id: 'viserion', title: 'Ridden against Winterfell' },
  // The Long Night end.
]

/** Each new character's first story, at its own gate. */
const FIRST: FirstStory[] = []

describeShowStage({
  chronicles: season8Chronicles,
  episodes: { first: 68, last: 73 },
  first: FIRST,
  name: 'eighth',
  stories: STORIES,
})
