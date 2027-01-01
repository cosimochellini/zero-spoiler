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
  // Dragonstone (#2765).
  { episode: 61, id: 'daenerys-targaryen', title: 'Landing on Dragonstone' },
  { episode: 62, id: 'daenerys-targaryen', title: 'The council of war' },
  { episode: 63, id: 'daenerys-targaryen', title: 'Bend the knee' },
  { episode: 64, id: 'daenerys-targaryen', title: 'Drogon’s wound' },
  { episode: 65, id: 'daenerys-targaryen', title: 'Fire for the Tarlys' },
  { episode: 66, id: 'daenerys-targaryen', title: 'The flight north' },
  { episode: 67, id: 'daenerys-targaryen', title: 'Sailing north with Jon' },
  { episode: 61, id: 'tyrion-lannister', title: 'At the painted table' },
  { episode: 62, id: 'tyrion-lannister', title: 'The plan for Casterly Rock' },
  { episode: 63, id: 'tyrion-lannister', title: 'The secret tunnel' },
  { episode: 64, id: 'tyrion-lannister', title: 'From the hill' },
  { episode: 65, id: 'tyrion-lannister', title: 'A meeting among the skulls' },
  { episode: 66, id: 'tyrion-lannister', title: 'No hero' },
  { episode: 67, id: 'tyrion-lannister', title: 'Alone with Cersei' },
  { episode: 62, id: 'varys', title: 'Loyal to the people' },
  { episode: 63, id: 'varys', title: 'On the cliffs' },
  { episode: 64, id: 'varys', title: 'News from the Reach' },
  { episode: 65, id: 'varys', title: 'Not her father' },
  { episode: 67, id: 'varys', title: 'Past Euron’s fleet' },
  { episode: 61, id: 'missandei', title: 'Holding back' },
  { episode: 62, id: 'missandei', title: 'Before Casterly Rock' },
  { episode: 63, id: 'missandei', title: 'The queen’s titles' },
  { episode: 64, id: 'missandei', title: 'By choice' },
  { episode: 67, id: 'missandei', title: 'With the queen’s court' },
  { episode: 61, id: 'grey-worm', title: 'The empty castle' },
  { episode: 62, id: 'grey-worm', title: 'His weakness' },
  { episode: 63, id: 'grey-worm', title: 'The taking of Casterly Rock' },
  { episode: 67, id: 'grey-worm', title: 'Outside the walls' },
  { episode: 62, id: 'melisandre', title: 'The prince who was promised' },
  { episode: 63, id: 'melisandre', title: 'Bound for Volantis' },
  {
    episode: 62,
    id: 'davos-seaworth',
    title: 'An invitation from Dragonstone',
  },
  { episode: 63, id: 'davos-seaworth', title: 'Before the dragon queen' },
  { episode: 64, id: 'davos-seaworth', title: 'The walk up from the beach' },
  { episode: 65, id: 'davos-seaworth', title: 'Fermented crab' },
  { episode: 66, id: 'davos-seaworth', title: 'A raven from Eastwatch' },
  { episode: 67, id: 'davos-seaworth', title: 'A torch for Jon' },
  { episode: 63, id: 'jon-snow', title: 'Not yet a prisoner' },
  { episode: 64, id: 'jon-snow', title: 'The cave carvings' },
  { episode: 65, id: 'jon-snow', title: 'A wight for Cersei' },
  { episode: 67, id: 'jon-snow', title: 'Two queens' },
  // Dragonstone end.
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
  // Oldtown and the Citadel (#2768): returning characters only; the group
  // files no new one.
  { id: 'samwell-tarly', episode: 61, title: 'The locked section' },
  { id: 'samwell-tarly', episode: 62, title: 'The forbidden cure' },
  { id: 'samwell-tarly', episode: 63, title: 'A reward of scrolls' },
  { id: 'samwell-tarly', episode: 65, title: 'Away from Oldtown' },
  { id: 'samwell-tarly', episode: 67, title: 'Back in the North' },
  { id: 'gilly', episode: 61, title: 'A book on the Long Night' },
  { id: 'gilly', episode: 65, title: 'The High Septon’s diary' },
  // Oldtown and the Citadel end.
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
