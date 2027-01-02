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
  // Winterfell before the battle (#2771): no new character, so every story is
  // a returning character's, in the module that first filed each one.
  { id: 'jon-snow', episode: 68, title: 'Home with a queen' },
  { id: 'daenerys-targaryen', episode: 68, title: 'A cold welcome' },
  { id: 'sansa-stark', episode: 68, title: 'Stores for the winter' },
  { id: 'arya-stark', episode: 68, title: 'Beneath the heart tree' },
  { id: 'bran-stark', episode: 68, title: 'Waiting in the courtyard' },
  { id: 'tyrion-lannister', episode: 68, title: 'An old marriage' },
  { id: 'varys', episode: 68, title: 'Watching from a distance' },
  { id: 'davos-seaworth', episode: 68, title: 'A match for the queen' },
  { id: 'samwell-tarly', episode: 68, title: 'The truth in the crypts' },
  { id: 'jorah-mormont', episode: 68, title: 'In the library' },
  { id: 'gendry', episode: 68, title: 'A weapon to order' },
  { id: 'sandor-clegane', episode: 68, title: 'The dragonglass axe' },
  { id: 'lyanna-mormont', episode: 68, title: 'A king who knelt' },
  { id: 'theon-greyjoy', episode: 68, title: 'Aboard the Silence' },
  { id: 'tormund', episode: 68, title: 'The spiral at Last Hearth' },
  { id: 'beric-dondarrion', episode: 68, title: 'The burning spiral' },
  { id: 'eddison-tollett', episode: 68, title: 'South from Castle Black' },
  { id: 'ned-umber', episode: 68, title: 'Back to Last Hearth' },
  { id: 'jaime-lannister', episode: 68, title: 'The hooded rider' },
  { id: 'missandei', episode: 68, title: 'Through the winter town' },
  { id: 'grey-worm', episode: 68, title: 'Wary eyes' },
  { id: 'drogon', episode: 68, title: 'Above the winter town' },
  { id: 'rhaegal', episode: 68, title: 'A new rider' },
  { id: 'yohn-royce', episode: 68, title: 'The Karstarks ride in' },
  { id: 'jaime-lannister', episode: 69, title: 'Before the queen' },
  { id: 'daenerys-targaryen', episode: 69, title: 'The statue in the crypts' },
  { id: 'jon-snow', episode: 69, title: 'Lyanna’s son' },
  { id: 'sansa-stark', episode: 69, title: 'What becomes of the North' },
  { id: 'arya-stark', episode: 69, title: 'Three daggers' },
  { id: 'bran-stark', episode: 69, title: 'Bait in the godswood' },
  { id: 'tyrion-lannister', episode: 69, title: 'A song by the fire' },
  { id: 'varys', episode: 69, title: 'A silent witness' },
  { id: 'davos-seaworth', episode: 69, title: 'The signal for the trench' },
  { id: 'samwell-tarly', episode: 69, title: 'The family sword' },
  { id: 'jorah-mormont', episode: 69, title: 'A cousin’s choice' },
  { id: 'gendry', episode: 69, title: 'A staff of dragonglass' },
  { id: 'sandor-clegane', episode: 69, title: 'On the battlements' },
  { id: 'beric-dondarrion', episode: 69, title: 'A sermon on the walls' },
  { id: 'tormund', episode: 69, title: 'Giantsbane' },
  { id: 'eddison-tollett', episode: 69, title: 'Three brothers on the walls' },
  { id: 'brienne-of-tarth', episode: 69, title: 'Ser Brienne' },
  { id: 'podrick-payne', episode: 69, title: 'A song before the battle' },
  { id: 'theon-greyjoy', episode: 69, title: 'Back to fight' },
  { id: 'lyanna-mormont', episode: 69, title: 'Her own choice' },
  { id: 'grey-worm', episode: 69, title: 'The beaches of Naath' },
  { id: 'missandei', episode: 69, title: 'Far from home' },
  { id: 'gilly', episode: 69, title: 'Protectors for the crypts' },
  { id: 'yohn-royce', episode: 69, title: 'The gates' },
  { id: 'wolkan', episode: 69, title: 'Word of Theon' },
  // The Long Night (#2772): every story of the battle, episode 70.
  { episode: 70, id: 'arya-stark', title: 'The dagger in the godswood' },
  { episode: 70, id: 'beric-dondarrion', title: 'His purpose served' },
  { episode: 70, id: 'bran-stark', title: 'Waiting for the Night King' },
  { episode: 70, id: 'brienne-of-tarth', title: 'The left flank' },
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
  // King's Landing (#2773): Cersei's court, Bronn, Yara at 68, and Arya and the
  // Hound at 71 and 72, each in the module that first filed them.
  { id: 'cersei-lannister', episode: 68, title: 'No elephants' },
  { id: 'euron-greyjoy', episode: 68, title: 'The company delivered' },
  { id: 'qyburn', episode: 68, title: 'Joffrey’s crossbow' },
  { id: 'bronn', episode: 68, title: 'A wagon of gold' },
  { id: 'gregor-clegane', episode: 68, title: 'Beside the queen' },
  { id: 'asha-greyjoy', episode: 68, title: 'Back to the Iron Islands' },
  { id: 'cersei-lannister', episode: 71, title: 'Over the city gate' },
  { id: 'euron-greyjoy', episode: 71, title: 'Scorpions off Dragonstone' },
  { id: 'qyburn', episode: 71, title: 'Terms at the gate' },
  { id: 'gregor-clegane', episode: 71, title: 'The sword on the walls' },
  { id: 'bronn', episode: 71, title: 'The price of Highgarden' },
  { id: 'arya-stark', episode: 71, title: 'South with the Hound' },
  { id: 'sandor-clegane', episode: 71, title: 'Unfinished business' },
  { id: 'cersei-lannister', episode: 72, title: 'The last way out' },
  { id: 'euron-greyjoy', episode: 72, title: 'A duel on the shore' },
  { id: 'qyburn', episode: 72, title: 'An order the Mountain ignores' },
  { id: 'gregor-clegane', episode: 72, title: 'The Clegane brothers' },
  { id: 'sandor-clegane', episode: 72, title: 'Down into the flames' },
  { id: 'arya-stark', episode: 72, title: 'A white horse' },
  // The aftermath (#2775): every story of episode 73, Daenerys's end, the
  // Dragonpit, King Bran's small council, the North and the Wall.
  { episode: 73, id: 'arya-stark', title: 'Sailing west' },
  { episode: 73, id: 'asha-greyjoy', title: 'Loyal to Daenerys' },
  { episode: 73, id: 'bran-stark', title: 'Chosen at the Dragonpit' },
  { episode: 73, id: 'brienne-of-tarth', title: 'The White Book' },
  { episode: 73, id: 'bronn', title: 'Lord of Highgarden' },
  { episode: 73, id: 'daenerys-targaryen', title: 'Before the Iron Throne' },
  { episode: 73, id: 'davos-seaworth', title: 'Funds for the fleet' },
  { episode: 73, id: 'drogon', title: 'The melted throne' },
  { episode: 73, id: 'edmure-tully', title: 'A claim cut short' },
  { episode: 73, id: 'gendry', title: 'A lord at the Dragonpit' },
  { episode: 73, id: 'ghost-direwolf', title: 'Reunited at Castle Black' },
  { episode: 73, id: 'grey-worm', title: 'Justice for the queen' },
  { episode: 73, id: 'jon-snow', title: 'Sent back to the Wall' },
  { episode: 73, id: 'podrick-payne', title: 'A knight of the Kingsguard' },
  { episode: 73, id: 'robin-arryn', title: 'Down from the Vale' },
  { episode: 73, id: 'samwell-tarly', title: 'The first aye' },
  { episode: 73, id: 'sansa-stark', title: 'Queen in the North' },
  { episode: 73, id: 'tormund', title: 'North of the Wall' },
  { episode: 73, id: 'tyrion-lannister', title: 'A Hand once more' },
  { episode: 73, id: 'yohn-royce', title: 'No one on the throne' },
  // The aftermath end.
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
