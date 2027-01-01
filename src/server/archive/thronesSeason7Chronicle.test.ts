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
  // Winterfell and the North (#2767): Ned Umber is the group’s one new character.
  { id: 'jon-snow', episode: 61, title: 'The first council' },
  { id: 'jon-snow', episode: 62, title: 'A letter from Tyrion' },
  { id: 'sansa-stark', episode: 61, title: 'Last Hearth and Karhold' },
  { id: 'sansa-stark', episode: 62, title: 'Ruling in Jon’s place' },
  { id: 'sansa-stark', episode: 63, title: 'Bran comes home' },
  { id: 'sansa-stark', episode: 64, title: 'Arya in the crypts' },
  { id: 'sansa-stark', episode: 65, title: 'Regent, not queen' },
  { id: 'sansa-stark', episode: 66, title: 'The letter and the faces' },
  { id: 'sansa-stark', episode: 67, title: 'The trial in the great hall' },
  { id: 'arya-stark', episode: 64, title: 'Home' },
  { id: 'arya-stark', episode: 65, title: 'Under the mattress' },
  { id: 'arya-stark', episode: 66, title: 'Anger over fear' },
  { id: 'arya-stark', episode: 67, title: 'A trial turned around' },
  { id: 'bran-stark', episode: 61, title: 'At the Wall' },
  { id: 'bran-stark', episode: 63, title: 'Home to Winterfell' },
  { id: 'bran-stark', episode: 64, title: 'A gift from Littlefinger' },
  { id: 'bran-stark', episode: 65, title: 'Ravens beyond the Wall' },
  { id: 'bran-stark', episode: 67, title: 'Words in the great hall' },
  { id: 'petyr-baelish', episode: 61, title: 'Beside Sansa' },
  { id: 'petyr-baelish', episode: 62, title: 'In the crypts' },
  { id: 'petyr-baelish', episode: 63, title: 'Fight every battle' },
  { id: 'petyr-baelish', episode: 64, title: 'The cutthroat’s dagger' },
  { id: 'petyr-baelish', episode: 65, title: 'The only copy' },
  { id: 'petyr-baelish', episode: 66, title: 'Brienne’s oath' },
  { id: 'petyr-baelish', episode: 67, title: 'The charges' },
  { id: 'brienne-of-tarth', episode: 61, title: 'Sparring in the yard' },
  { id: 'brienne-of-tarth', episode: 64, title: 'A draw with Arya' },
  { id: 'brienne-of-tarth', episode: 66, title: 'Sent to King’s Landing' },
  { id: 'brienne-of-tarth', episode: 67, title: 'Bigger than thrones' },
  { id: 'podrick-payne', episode: 61, title: 'A lucky blow' },
  { id: 'podrick-payne', episode: 64, title: 'Catelyn’s children' },
  { id: 'podrick-payne', episode: 67, title: 'Old friends' },
  { id: 'meera-reed', episode: 61, title: 'The gate beneath Castle Black' },
  { id: 'meera-reed', episode: 64, title: 'Goodbye to Bran' },
  { id: 'eddison-tollett', episode: 61, title: 'Strangers at the gate' },
  { id: 'lyanna-mormont', episode: 61, title: 'Every girl on Bear Island' },
  { id: 'lyanna-mormont', episode: 62, title: 'Stay in the North' },
  { id: 'yohn-royce', episode: 61, title: 'Tear the castles down' },
  { id: 'yohn-royce', episode: 62, title: 'No Targaryen' },
  { id: 'yohn-royce', episode: 65, title: 'A king who leaves' },
  { id: 'yohn-royce', episode: 67, title: 'The Lord Protector’s order' },
  { id: 'robett-glover', episode: 61, title: 'Arming the girls' },
  { id: 'robett-glover', episode: 62, title: 'Against the journey' },
  { id: 'robett-glover', episode: 65, title: 'The king’s place' },
  { id: 'wolkan', episode: 61, title: 'A letter from the queen' },
  { id: 'wolkan', episode: 62, title: 'Word from the Citadel' },
  { id: 'wolkan', episode: 63, title: 'Four thousand bushels' },
  { id: 'wolkan', episode: 64, title: 'A chair for Bran' },
  { id: 'wolkan', episode: 65, title: 'Ravens and a copy' },
  { id: 'wolkan', episode: 66, title: 'A letter for Sansa' },
  { id: 'ned-umber', episode: 61, title: 'Fealty renewed' },
]

/** Each new character's first story, at its own gate. */
const FIRST: FirstStory[] = [
  // Winterfell and the North (#2767).
  { id: 'ned-umber', episode: 61 },
]

describeShowStage({
  chronicles: season7Chronicles,
  episodes: { first: 61, last: 67 },
  first: FIRST,
  name: 'seventh',
  stories: STORIES,
})
