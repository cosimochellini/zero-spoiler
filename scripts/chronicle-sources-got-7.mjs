// Verification sources for the Game of Thrones chronicles of seasons 7 and 8
// (#2763), the seventh and eighth stages, kept apart from the older files so
// that none outgrows react-doctor's source-length limit (#1931). Every story
// of these seasons is the show's alone, so its key is "episode:chapter" with
// chapter 344, which only orders it, or the episode alone. The shape is the
// older files': character id, then the key, then the page and the note.
// scripts/chronicle-verification.mjs merges the four files and fails on a key
// two of them hold, so a season-7 or season-8 note goes here alone.

const SHOW = 'https://gameofthrones.fandom.com/wiki/'
// Seasons 7 and 8. Each title is the Game of Thrones Wiki's episode page, as
// `npm run provenance:pin -- --series game-of-thrones` pinned it; a title a
// place, an event or a book already holds carries its qualifier.
const EPISODE_61 = `${SHOW}Dragonstone_(episode)`
const EPISODE_62 = `${SHOW}Stormborn`
const EPISODE_63 = `${SHOW}The_Queen's_Justice`
const EPISODE_64 = `${SHOW}The_Spoils_of_War`
const EPISODE_65 = `${SHOW}Eastwatch`
const EPISODE_66 = `${SHOW}Beyond_the_Wall_(episode)`
const EPISODE_67 = `${SHOW}The_Dragon_and_the_Wolf`
const EPISODE_68 = `${SHOW}Winterfell_(Game_of_Thrones)`
const EPISODE_69 = `${SHOW}A_Knight_of_the_Seven_Kingdoms_(Game_of_Thrones)`
const EPISODE_70 = `${SHOW}The_Long_Night`
const EPISODE_71 = `${SHOW}The_Last_of_the_Starks`
const EPISODE_72 = `${SHOW}The_Bells`
const EPISODE_73 = `${SHOW}The_Iron_Throne`

/** The notes of seasons 7 and 8, by character; each cast group's child adds its own. */
export const GAME_OF_THRONES_STAGE_7_SOURCES = {
  // Dragonstone (#2765).
  'daenerys-targaryen': {
    '61:344': {
      source: EPISODE_61,
      note: 'Show: the On Dragonstone synopsis of the episode page (GOT701): the landing with Tyrion, Varys, Missandei and Grey Worm, the three dragons circling overhead, Daenerys kneeling to touch the ground for the first time since her birth, the unguarded gates and deserted courtyard, the banner with Stannis’s fiery stag torn down, Missandei holding Grey Worm back while Daenerys looks alone at the throne hewn from volcanic rock, the throne passed by, the Chamber of the Painted Table with the markers from Stannis’s last use, and her turn to Tyrion (“Shall we begin?”, paraphrased). The books never reach it; chapter 344 only orders it (#852).',
    },
    '62:344': {
      source: EPISODE_62,
      note: 'Show: the On Dragonstone synopsis (GOT702): the thunderstorm, Daenerys confronting Varys over the assassins he hired, his loyalty to the common people, her condition that he tell her when she fails the people, her threat to burn him alive if he betrays her; Melisandre and the prince that was promised, Daenerys or Jon Snow; Tyrion vouching for Jon and the invitation to bend the knee; the council with Yara, Ellaria and Olenna, Daenerys not attacking King’s Landing, Tyrion’s plan (Tyrell and Dornish forces to besiege King’s Landing, the Unsullied to Casterly Rock); Olenna alone with her, outlasting clever men by not listening to them, “be a dragon”. Chapter 344 only orders it.',
    },
    '63:344': {
      source: EPISODE_63,
      note: 'Show: the On Dragonstone synopsis (GOT703): Missandei introducing Daenerys by her titles, Daenerys calling Jon a lord, Torrhen Stark bending the knee to Aegon the Conqueror, her demand and his refusal, the Mad King burning Rickard and Brandon Stark, the army of the dead as the true enemy, her claim to be destined to rule the Seven Kingdoms, Varys’s message that Euron’s fleet captured Yara, Ellaria and Tyene, Jon kept on the island, Tyrion persuading her to let Jon have the dragonglass, and the Painted Table council: Missandei and Tyrion arguing against hunting Euron with the dragons, Tyrion’s tunnel into Casterly Rock. Chapter 344 only orders it.',
    },
    '64:344': {
      source: EPISODE_64,
      note: 'Show: the On Dragonstone and In the Reach synopses (GOT704): the dragonglass mine, the Children of the Forest’s carvings of the First Men and the White Walkers, the two peoples joining to drive them off, her demand that Jon bend the knee first, Tyrion and Varys with news of Casterly Rock taken and Highgarden sacked, her anger at Tyrion’s strategy, Jon’s warning against melting castles and burning cities; the battle: Drogon and the Dothraki against Jaime’s army, the wagon train burned, Bronn’s scorpion bolt in Drogon’s shoulder, Drogon burning the scorpion, Drogon grounded, Daenerys trying to remove the bolt, Jaime’s charge with a spear, Bronn tackling him into the river as Drogon breathes fire. Chapter 344 only orders it.',
    },
    '65:344': {
      source: EPISODE_65,
      note: 'Show: the In the Reach and On Dragonstone synopses (GOT705): Daenerys’s speech to the prisoners (not here to murder, the wheel), bend the knee or die, Drogon’s roar and the men kneeling, Randyll and Dickon refusing, Tyrion proposing the Wall and then the cells, both burned by Drogon and the remaining prisoners kneeling at once; on Dragonstone Drogon letting Jon stroke his snout, Jorah’s return healed and her embrace, Tyrion’s plan to bring a wight to King’s Landing for a truce with Cersei, Jon volunteering to lead the expedition, her refusal of leave and his plea for trust, the farewell on the beach (“grown used to him”). Chapter 344 only orders it.',
    },
    '66:344': {
      source: EPISODE_66,
      note: 'Show: the episode page’s synopsis (GOT706): the talk with Tyrion in the Chamber of the Painted Table (he is no hero, the Tarlys’ execution, the succession she refuses to discuss), Gendry’s message from Eastwatch, Tyrion’s plea not to go, the flight with all three dragons, the wights burned, the Night King’s ice javelin killing Viserion, the escape on Drogon with the survivors, Jon dragged under the ice, the wait at Eastwatch until Jon rides in, and the cabin on the Narrow Sea: her vow to destroy the Night King with Jon, his “my queen” and agreement to bend the knee. Chapter 344 only orders it; Jon’s pledge matches his affiliation step at 66.',
    },
    '67:344': {
      source: EPISODE_67,
      note: 'Show: the In King’s Landing, On Dragonstone and On the Narrow Sea synopses (GOT707): Daenerys’s entrance on Drogon with Rhaegal overhead, the Hound’s wight, Jon destroying it with fire and dragonglass, her count of at least 100,000, Cersei storming out after Jon declares for Daenerys, Tyrion going to Cersei, Jon questioning her infertility (only Mirri Maz Duur’s word), Cersei’s return and promise of the Lannister army; Jorah’s suggestion that she fly, her choice to sail with Jon, and Jon entering her cabin. Jon’s parentage, told at Winterfell in the same episode, stays out. Chapter 344 only orders it; her role step at 67 says she is bound for Winterfell with Jon.',
    },
    // Winterfell before the battle (#2771).
    '68:344': {
      source: EPISODE_68,
      note: 'Show: the At Winterfell synopsis (GOT801) and the Daenerys Targaryen page, season 8: the suspicious townsfolk, the two dragons overhead and her smile, the tense greeting with Sansa, Sansa’s question in the great hall about feeding the armies and the dragons, the Dothraki report that the dragons eat little, the ride on Drogon with Jon on Rhaegal, the waterfall and the kiss, the library with Jorah: thanks for the cure of his greyscale, the name Tarly, the executions of Randyll and Dickon, Sam leaving in tears. Chapter 344 only orders it.',
    },
    '69:344': {
      source: EPISODE_69,
      note: 'Show: the episode page (GOT802), all four synopses, and the Daenerys Targaryen page, season 8: her suspicion of Jaime and of Tyrion, Brienne vouching, Jon’s advice, the sword returned; her threat to find another Hand; Jorah’s advice on Tyrion and on Sansa; the talk with Sansa (love for Jon, the laugh, the question of the North, Wolkan’s interruption); Tyrion ordered to the crypts at the council; Lyanna Stark’s statue, Rhaegar and Lyanna wed in love, Jon her son; her realisation that his claim is stronger; the horn. Chapter 344 only orders it.',
    },
    // The Long Night (#2772).
    '70:344': {
      source: EPISODE_70,
      note: 'Show: the episode page’s synopsis (GOT803), with the Daenerys Targaryen, Drogon and Night King pages: Daenerys and Jon waiting apart from the castle, her flight after the Dothraki are slaughtered, the blizzard, the Night King’s pursuit on Viserion, Drogon unseating him and biting Viserion’s neck, the dragonfire that leaves him unharmed, the ice spear she escapes, Jon saved from the new wights, Drogon swarmed and Daenerys thrown, Jorah defending her and dying in her arms after the wights fall, and Drogon curling around them. Jorah’s deceased step is at 70. Chapter 344 only orders it (#852).',
    },
    // The road south (#2774).
    '71:344': {
      source: EPISODE_71,
      note: 'Show: the synopsis of the episode page (GOT804), from the pyres to the gate: Jorah’s pyre, Gendry legitimised and given Storm’s End at the feast, her gloom as the hall praises Jon and her exit, her plea in Jon’s chamber to keep his birth secret even from his sisters and his refusal, the fleet for Dragonstone with Daenerys on Drogon beside Rhaegal, still hurt from the battle, the three bolts that kill Rhaegal, the volley that turns Drogon back, the fleet sunk, Missandei taken; the Painted Table council (Grey Worm for an assault, Varys and Tyrion against) and her consent to offer surrender; the parley and Missandei’s execution, Daenerys turning away. Her role step at 71 puts her back on Dragonstone. Chapter 344 only orders it.',
    },
    '72:344': {
      source: EPISODE_72,
      note: 'Show: the On Dragonstone and In King’s Landing synopses (GOT805): Tyrion naming Varys as the traitor, the execution on the shore with Jon and Tyrion present, the talk with Jon (fear rather than love, his declaration, the broken kiss), the bargain over the bells, the news that Jaime was caught passing her lines, the warning that Tyrion’s next failure will be his last; Drogon out of the sun against the Iron Fleet, Euron escaping into the sea, the gate broken and the Golden Company scattered, the Lannister soldiers throwing down their arms, the bells, the burning of the city and the Red Keep. The Daenerys page, season 8, for the same beats. Chapter 344 only orders it.',
    },
    // The aftermath (#2775).
    '73:344': {
      source: EPISODE_73,
      note: 'Show: the synopsis of the episode page (GOT806), its first section, with the Daenerys Targaryen page and the Assassination of Daenerys Targaryen page: Drogon landing her at the city gate, her speech to the Dothraki and the Unsullied, Grey Worm raised to Master of War over all her forces, her vow to free the wider world, the treason charge against Tyrion for freeing Jaime, the pin thrown away, the arrest; the throne room, her hand reaching for the throne, Jon’s plea for Tyrion and the city, her refusal, her wish that Jon help her break the wheel, his answer that she is his queen, the knife through her heart during the kiss, her death. Her deceased step is at 73, and her card on Jon tells the killing the same way. Chapter 344 only orders it (#852).',
    },
  },
  'tyrion-lannister': {
    '61:344': {
      source: EPISODE_61,
      note: 'Show: the On Dragonstone synopsis (GOT701): Tyrion among the advisers who land with Daenerys, the dragons overhead, the climb to the castle, the unguarded gates and deserted courtyard, Stannis’s banner torn down, the throne passed by, the Chamber of the Painted Table and Stannis’s markers, and Daenerys turning to Tyrion (“Shall we begin?”, paraphrased). Chapter 344 only orders it.',
    },
    '62:344': {
      source: EPISODE_62,
      note: 'Show: the On Dragonstone synopsis (GOT702): Tyrion’s counsel not to burn the Seven Kingdoms and to ally with the houses not aligned with Cersei, his vouching for Jon after Melisandre names him, the invitation Daenerys has him send; the council: Yara and Ellaria for an immediate assault, Tyrion against killing the capital’s innocents, Ellaria’s scorn and his answer about the poisoning of Myrcella, the plan (Tyrell and Dornish forces besieging King’s Landing, the Greyjoy fleet ferrying the Dornish, Grey Worm and the Unsullied to Casterly Rock, because foreign armies would rally Westerosi bannermen behind Cersei), adopted by Daenerys. Chapter 344 only orders it.',
    },
    '63:344': {
      source: EPISODE_63,
      note: 'Show: the On Dragonstone synopsis (GOT703): Tyrion and Missandei greeting Jon and Davos, the talk on the walk about the sham, unconsummated marriage to Sansa, Tyrion vouching for Jon and not seeing the point of his refusal to submit, Jon asking for help, Tyrion persuading Daenerys to let Jon have the dragonglass as a gesture of goodwill, the Painted Table council: against hunting Euron with the dragons, Casterly Rock impregnable to siege, the sewers Tywin had him build and the secret tunnel through a cove for prostitutes. Chapter 344 only orders it.',
    },
    '64:344': {
      source: EPISODE_64,
      note: 'Show: the On Dragonstone and In the Reach synopses (GOT704): Tyrion and Varys with the news of Casterly Rock captured as a feint and Highgarden sacked, Daenerys blaming his cautious strategy for losing Dorne, the Iron Islands and the Reach and asking whether he spares his own people, his answer that the Unsullied and Dothraki are still the largest army in Westeros; the battle watched from a hill beside the Dothraki commander Qhono (no record, so unnamed), the massacre of his own countrymen, Jaime’s charge and Tyrion calling him an idiot under his breath (the profanity left out). Chapter 344 only orders it.',
    },
    '65:344': {
      source: EPISODE_65,
      note: 'Show: the In the Reach, On Dragonstone and In King’s Landing synopses (GOT705): Randyll calling Tyrion a kinslayer, Tyrion proposing the Wall and then the cells, the burning; Tyrion and Varys (she is not her father); the plan to bring a wight to King’s Landing for a truce with Cersei; Davos smuggling him in, Bronn leading Jaime beneath the Red Keep among the skulls of the Targaryen dragons, Tyrion’s outburst that their father knew he was innocent, Daenerys willing to make peace on conditions; Gendry killing the two Gold Cloaks who recognise Tyrion by his scar. Chapter 344 only orders it.',
    },
    '66:344': {
      source: EPISODE_66,
      note: 'Show: the episode page’s synopsis (GOT706): the talk in the Chamber of the Painted Table (no hero, the heroes who fell in love with her, Jon included, the meeting with Cersei and a possible trap, against deceit and ruling through fear alone, the Tarlys’ execution, the succession plan she refuses until crowned), Gendry’s message from Eastwatch, Tyrion’s plea that everything would be for nothing if she died beyond the Wall, and her departure with all three dragons. Chapter 344 only orders it.',
    },
    '67:344': {
      source: EPISODE_67,
      note: 'Show: the In King’s Landing and On the Narrow Sea synopses (GOT707): sailing past Euron’s fleet, Bronn and Podrick greeted, Tyrion and Jon on the million people who would join the army of the dead, Jon’s declaration for Daenerys ending the truce, Tyrion’s advice to lie a little, his visit to Cersei escorted by Gregor, his dare that she have Gregor kill him, his service to Daenerys to curb her excesses, the realisation that Cersei is pregnant, Cersei’s agreement that the Lannister army will march north; Tyrion seeing Jon enter Daenerys’s cabin and walking away. Cersei’s later words to Jaime stay out: Tyrion does not hear them. Chapter 344 only orders it.',
    },
    // Winterfell before the battle (#2771).
    '68:344': {
      source: EPISODE_68,
      note: 'Show: the At Winterfell synopsis (GOT801) and the Tyrion Lannister and Varys pages, season 8: the litter with Varys and the jokes about eunuchs before the silent northerners; his defence of Jon in the great hall and the lords’ renewed objections at the Lannister army; the talk with Sansa in the courtyard, the first since Joffrey’s wedding, and her reproach over trusting Cersei; watching Jon and Daenerys with Varys and Davos and the talk of a marriage-alliance. Chapter 344 only orders it.',
    },
    '69:344': {
      source: EPISODE_69,
      note: 'Show: the episode page (GOT802), all four synopses, and the Tyrion Lannister page, season 8: his attempt to step in at the trial, Daenerys stopping him and threatening to find another Hand, his joke to Jorah and Varys; the walk with Jaime and the pregnancy that was no lie; the trench signal overruled, the crypts for his safety, the chair beside Bran; the fireside with Jaime, Brienne, Podrick, Davos and Tormund, the knighting, the wine gone and his request for a song. Chapter 344 only orders it.',
    },
    // The Long Night (#2772).
    '70:344': {
      source: EPISODE_70,
      note: 'Show: the episode page’s synopsis (GOT803), its opening and siege sections, with the Sansa Stark page: the wine casks taken from the provisions to the crypts, Tyrion’s wish to be on the battlements and his point that he and Varys could spot what others miss, as at the Blackwater, Sansa’s answer, the marriage exchange in indirect speech, Missandei’s defence of Daenerys, the dead rising in the crypts, the hiding place with Sansa behind a tomb, her dagger and his kiss on her hand, and the fall of the dead. Chapter 344 only orders it (#852).',
    },
    // The road south (#2774).
    '71:344': {
      source: EPISODE_71,
      note: 'Show: the synopsis (GOT804): the drinking game with Jaime, Brienne and Podrick; Bronn at the inn with Joffrey’s crossbow, Cersei’s commission, Highgarden promised; Sansa on the walls; the talk with Varys below deck (Jon’s parentage, a marriage floated); the ambush, Tyrion overboard and ashore on Dragonstone; the council and the offer of surrender; Varys in the throne room and Tyrion’s plea; the parley, Tyrion pushing past Qyburn, the appeal for Cersei’s unborn child, Missandei beheaded. Jon’s card at 71 says Sansa told him the secret. Chapter 344 only orders it.',
    },
    '72:344': {
      source: EPISODE_72,
      note: 'Show: the synopses (GOT805): Tyrion naming Varys to Daenerys, his confession on the shore and the execution, the bargain over the bells and her warning, the news of Jaime’s capture; at the camp his request to Davos, the key, Jaime’s release, the plan (surrender, the way down through the Red Keep, the boat to Pentos), the tearful farewell; his horror at the burning. His card at 72 for the key and Pentos. Chapter 344 only orders it.',
    },
    // The aftermath (#2775).
    '73:344': {
      source: EPISODE_73,
      note: 'Show: the synopsis (GOT806), with the Tyrion Lannister page: the search of the ruined keep, the golden hand, the bodies of Cersei and Jaime, his tears; the charge of treason at the gate, the pin cast aside, the arrest; his counsel to Jon from the cell; the Dragonpit, where he asks the lords to pick a ruler and names Bran; Bran making him Hand to mend his mistakes; the visit to Jon’s cell; the small council, where Sam shows him Ebrose’s history and he finds himself left out. His role step at 73 makes him Bran’s Hand; his cards on Jaime, Bran and Ebrose agree. Chapter 344 only orders it.',
    },
  },
  'varys': {
    '62:344': {
      source: EPISODE_62,
      note: 'Show: the On Dragonstone synopsis (GOT702): Daenerys questioning Varys about his service to the Mad King and to Robert and about the assassins, his choice between obeying and losing his head, his loyalty to the common people and belief in her, her condition that he tell her when she fails the people, her threat to burn him alive, his answer to the Mother of Dragons, and his questions to Melisandre about her service to Stannis. Chapter 344 only orders it.',
    },
    '63:344': {
      source: EPISODE_63,
      note: 'Show: the On Dragonstone synopsis (GOT703): Varys and Melisandre on the cliffs over the beach, her reluctance to see the King in the North, the terrible mistakes with Jon and Davos, ice and fire brought together, Volantis, his suggestion that she not return, her answer that she will return one last time to die in Westeros, like Varys; his message that Euron’s Iron Fleet ambushed the fleet and captured Yara, Ellaria and Tyene; Varys among the advisers in the Chamber of the Painted Table as Tyrion tells of Casterly Rock. Tyene opens on screen at 63. Chapter 344 only orders it.',
    },
    '64:344': {
      source: EPISODE_64,
      note: 'Show: the On Dragonstone synopsis (GOT704): Varys and Tyrion joining Daenerys and Jon on the beach as they leave the cave, the news that Casterly Rock was taken as a feint and Highgarden sacked, the loss of Dorne, the Iron Islands and the Reach, a castle with no supplies, her anger at Tyrion and her decision to use the Dothraki and her dragons. Chapter 344 only orders it.',
    },
    '65:344': {
      source: EPISODE_65,
      note: 'Show: the On Dragonstone synopsis (GOT705): Tyrion and Varys on the deaths of Randyll and Dickon, Varys on how he distanced himself from the Mad King’s killing of Rickard and Brandon Stark, not her father, her growing ruthless streak to be curtailed by Tyrion’s counsel, the sealed scroll with Bran’s message that Varys read; at the Chamber of the Painted Table, Varys calling the appeal to Cersei suicide. Chapter 344 only orders it.',
    },
    '67:344': {
      source: EPISODE_67,
      note: 'Show: the In King’s Landing synopsis (GOT707): Varys in the party (Tyrion, Varys, Missandei, Jon, Davos) that nervously sails past Euron’s fleet, Daenerys’s court at the Dragonpit, the wight shown to Cersei, Sandor cutting it in two and Jon burning its severed hand, her exit after Jon declares for Daenerys, Tyrion’s visit, and her return with the promise that the Lannister army will march north. Chapter 344 only orders it.',
    },
    // Winterfell before the battle (#2771).
    '68:344': {
      source: EPISODE_68,
      note: 'Show: the Varys page, season 8 (GOT801): the litter through the winter town, Tyrion’s jokes about his castration and Varys’s answer about Tyrion’s own hatred of jokes about dwarfs; with Tyrion and Davos watching Jon and Daenerys inspect the defences, the marriage-alliance, and his remark that the decision does not lie with the older men; the At Winterfell synopsis of the episode page for the scene of the three. Chapter 344 only orders it.',
    },
    '69:344': {
      source: EPISODE_69,
      note: 'Show: the Varys page, season 8 (GOT802): silent at Jaime’s trial in the great hall, following Daenerys out, stopping at Tyrion’s remark that Jorah or Varys might replace him as Hand, and nodding at the council when Daenerys keeps Tyrion in the crypts; the The dragon and the lion synopsis of the episode page for the exit and the remark. Chapter 344 only orders it.',
    },
    // The Long Night (#2772).
    '70:344': {
      source: EPISODE_70,
      note: 'Show: the episode page’s siege synopsis (GOT803), with the Varys page: Varys among the non-combatants in the crypts, Tyrion’s remark that the two of them could still be of use as at the Blackwater, the dead rising from the tombs, Varys leading children into a shadowed alcove to hide them, and his survival. The girl who hides with him is Martha, whose record opens at 72, so she stays unnamed and out of the story. Chapter 344 only orders it (#852).',
    },
    // The road south (#2774).
    '71:344': {
      source: EPISODE_71,
      note: 'Show: the synopsis (GOT804): Varys alone in noticing the queen’s isolation at the feast; the talk below deck with Tyrion (the North and the Vale lost to Jon, no marriage, worry for her state of mind); ashore after the ambush; at the Painted Table, tyranny in storming a city of refugees; in the throne room, Jon the better ruler and the implied act against her, Tyrion’s plea; at the parley (Varys page, season 8). Chapter 344 only orders it.',
    },
    '72:344': {
      source: EPISODE_72,
      note: 'Show: the On Dragonstone synopsis (GOT805) and the Varys page: the letters on Jon’s parentage, Martha’s report (the queen not eating, the guards alert), Martha sent back to the kitchen; Varys urging Jon to rule and Jon’s refusal; Grey Worm with shackles, the letter burned, no resistance; Tyrion’s confession on the shore, the farewell, Drogon’s fire at her command, as his status step at 72 says. Martha opens at 72. Chapter 344 only orders it.',
    },
  },
  'missandei': {
    '61:344': {
      source: EPISODE_61,
      note: 'Show: the On Dragonstone synopsis (GOT701): Missandei among the advisers who land, the dragons overhead, Daenerys kneeling, the climb with Grey Worm and the Unsullied guards, the empty castle, Missandei holding Grey Worm back in the throne room to wait for the queen, Daenerys striding past the throne to the Chamber of the Painted Table. Chapter 344 only orders it.',
    },
    '62:344': {
      source: EPISODE_62,
      note: 'Show: the On Dragonstone synopsis (GOT702): Missandei on the High Valyrian word for the prince that was promised being gender neutral; her farewell visit before Grey Worm leaves for Casterly Rock, his account of the masters of Astapor exposing the Unsullied to their worst fears, fearless until he met her, her his weakness, her answer that she also has to deal with fear, the kiss, her undressing him despite his reluctance, their night together. Chapter 344 only orders it.',
    },
    '63:344': {
      source: EPISODE_63,
      note: 'Show: the On Dragonstone synopsis (GOT703): Missandei and Tyrion greeting Jon and Davos, her request that they surrender their weapons, Naath on the walk, Drogon and Viserion flying low while Missandei and Tyrion keep their composure, amused, her introduction of Daenerys by her titles, Daenerys ordering her to give Jon’s party food and lodging, and the Painted Table council: Missandei and Tyrion against hunting Euron, one stray arrow. Chapter 344 only orders it.',
    },
    '64:344': {
      source: EPISODE_64,
      note: 'Show: the On Dragonstone synopsis (GOT704): Missandei worried about Grey Worm with no news from Casterly Rock, Daenerys’s question and her smiling “many things”, her question to Jon about the name Snow and his answer, no marriage and so no bastards on Naath, taken by slavers and freed by Daenerys years later, serving by choice, a ship if she wished to return. Chapter 344 only orders it.',
    },
    '67:344': {
      source: EPISODE_67,
      note: 'Show: the In King’s Landing synopsis (GOT707): Missandei in the party that sails past Euron’s fleet, Grey Worm and the Unsullied in formation outside the walls, Daenerys’s court at the Dragonpit, the Hound’s wight, Cersei’s exit after Jon declares for Daenerys, Tyrion’s visit and her return with the promise of the Lannister army. Chapter 344 only orders it.',
    },
    // Winterfell before the battle (#2771).
    '68:344': {
      source: EPISODE_68,
      note: 'Show: the Missandei page, season 8 (GOT801): riding beside Grey Worm through the winter town, the wary northerners, the looks of distrust at the two of them, and the comforting look they share before reaching Winterfell; the At Winterfell synopsis for the army of Unsullied and Dothraki and the wary townsfolk. Chapter 344 only orders it.',
    },
    '69:344': {
      source: EPISODE_69,
      note: 'Show: the Missandei page, season 8 (GOT802): the two northern girls running away, Grey Worm’s question about growing old there once Daenerys has the throne, her wish to see Naath again, his promise; the The princess and the queen and Night gathers synopses of the episode page for the prejudice and the goodbye kiss. Chapter 344 only orders it.',
    },
    // The Long Night (#2772).
    '70:344': {
      source: EPISODE_70,
      note: 'Show: the episode page’s siege synopsis (GOT803), with the Missandei page: Missandei in the crypts with the non-combatants, her irritated reply to Sansa that they would be dead without Daenerys, the dead rising in the crypts, and her survival. Her deceased step is at 71. Chapter 344 only orders it (#852).',
    },
    // The road south (#2774).
    '71:344': {
      source: EPISODE_71,
      note: 'Show: the synopsis and the Missandei page, season 8 (GOT804): at the war council; hand in hand with Grey Worm on deck; the ambush, the skiff, the separation, captured by Euron; in chains before Cersei in the Red Keep, the jibe at the breaker of chains; on the gatehouse with Cersei, Euron and Gregor during the parley, the invitation to last words, her look to Grey Worm and Daenerys, “Dracarys”, the beheading at Cersei’s nod, as her status step at 71 says. Chapter 344 only orders it.',
    },
  },
  'grey-worm': {
    '61:344': {
      source: EPISODE_61,
      note: 'Show: the On Dragonstone synopsis (GOT701): Grey Worm among the advisers who land, accompanying Daenerys with other Unsullied guards through the unguarded gates and deserted courtyard, moving to stand beside her in the throne room, Missandei holding him back, the wait, Daenerys striding past the throne to the Chamber of the Painted Table. Chapter 344 only orders it.',
    },
    '62:344': {
      source: EPISODE_62,
      note: 'Show: the On Dragonstone synopsis (GOT702): Missandei’s farewell before Grey Worm leaves for Casterly Rock, the masters of Astapor exposing the Unsullied to their worst fears, never the biggest, fastest or strongest but the most fearless until he met her, her as his weakness, her answer and kiss, his reluctance to remove his trousers and their night together. Chapter 344 only orders it.',
    },
    '63:344': {
      source: EPISODE_63,
      note: 'Show: the At Casterly Rock synopsis (GOT703): Grey Worm and the Unsullied besieging Casterly Rock, fierce resistance at the gates and walls, the Unsullied sneaking in through Tyrion’s cove tunnel, the castle captured, a skeletal garrison, a wounded Lannister soldier questioned about the main Lannister forces, the trap, Euron’s Iron Fleet setting many of the Targaryen ships ablaze from behind. Chapter 344 only orders it.',
    },
    '67:344': {
      source: EPISODE_67,
      note: 'Show: the In King’s Landing and On Dragonstone synopses (GOT707): a grim-faced Grey Worm leading the Unsullied in tight formation outside the walls, the Dothraki riding past while the Unsullied do not blink, Jaime and Bronn on the walls, Cersei’s promise at the Dragonpit, and the plan on Dragonstone for Jon and the Unsullied to cross by ship and meet the Dothraki at White Harbor. Chapter 344 only orders it.',
    },
    // Winterfell before the battle (#2771).
    '68:344': {
      source: EPISODE_68,
      note: 'Show: the Grey Worm page, season 8 (GOT801): riding beside Missandei at the head of the Unsullied through the winter town, the suspicious and judgemental looks of the northerners at the two of them, and the comforting look before Winterfell; the At Winterfell synopsis for the wary townsfolk. Chapter 344 only orders it.',
    },
    '69:344': {
      source: EPISODE_69,
      note: 'Show: the The dragon and the lion, The princess and the queen and Night gathers synopses (GOT802) and the Grey Worm page, season 8: the sword returned to Jaime, the prejudice Missandei meets, no place for them in Westeros, her wish to see Naath again, his promise with the Unsullied to protect the Naathi, the kiss before he leads the Unsullied outside the gates. Chapter 344 only orders it.',
    },
    // The Long Night (#2772).
    '70:344': {
      source: EPISODE_70,
      note: 'Show: the episode page’s battle synopsis (GOT803), with the Grey Worm, Unsullied and Battle of Winterfell pages: the Unsullied phalanxes in the centre, the longest to hold, the rearguard covering the retreat, Grey Worm’s order to fire the trench with his men still outside, the collapsed bridge and the soldiers left beyond it, Melisandre lighting the trench, the withdrawal through the gates, the wights crossing the smothered fire, and his fight inside the walls until the Night King falls. Chapter 344 only orders it (#852).',
    },
    // The road south (#2774).
    '71:344': {
      source: EPISODE_71,
      note: 'Show: the synopsis (GOT804): half the Unsullied lost, reported at the war council; hand in hand with Missandei on deck; his order to the skiff, the separation, his discovery on the shore; his call at the Painted Table to storm the city; at the parley, turning his face from the beheading. Chapter 344 only orders it.',
    },
    '72:344': {
      source: EPISODE_72,
      note: 'Show: the synopses (GOT805): Grey Worm and his men with shackles for Varys, the execution; Daenerys ordering the Unsullied to attack; the charge through the broken gate, the Golden Company routed, its captain speared in the back while fleeing (the show’s Harry Strickland, left unnamed: his record is the books’); the surrender and the bells, the spear thrown at the surrendered Lannister captain, the slaughter; the Grey Worm page for his disregard of Jon. Chapter 344 only orders it.',
    },
    // The aftermath (#2775).
    '73:344': {
      source: EPISODE_73,
      note: 'Show: the synopsis (GOT806), with the Grey Worm page and the Great Council in the Dragonpit page: the executions begun and Jon seizing his arm, the spears lowered at Jon, Davos taking Jon away, the throats cut; his promotion at the gate; Jon held by the Unsullied; Tyrion brought to the Dragonpit, the exchange of threats with Sansa, Davos’s offer of land in the Reach refused, the call for justice, the choice of ruler left to the lords, his objection to Tyrion as Hand; the look at Jon from the harbour and the voyage to Naath for Missandei’s people. His role step at 73 says he sailed for Naath; his card on Missandei gives the reason. Chapter 344 only orders it.',
    },
  },
  'melisandre': {
    '62:344': {
      source: EPISODE_62,
      note: 'Show: the On Dragonstone synopsis (GOT702): the red priestess’s visit, Varys’s questions about her service to Stannis, the prince that was promised, Missandei on the gender-neutral High Valyrian word, Daenerys or one other, Jon Snow, King in the North, who has united the North and the wildlings against a common enemy, Tyrion vouching for Jon and the invitation. Chapter 344 only orders it.',
    },
    '63:344': {
      source: EPISODE_63,
      note: 'Show: the On Dragonstone synopsis (GOT703): Melisandre and Varys on the cliffs, her reluctance to see the King in the North, parting on bad terms with Jon and Davos because of terrible mistakes, “brought ice and fire together”, no more “whispering in the ears of kings”, Volantis, Varys’s suggestion that she not return, her answer that she will return one last time, destined to die in Westeros, like Varys. Chapter 344 only orders it; her role step at 70 brings her back.',
    },
    // The Long Night (#2772).
    '70:344': {
      source: EPISODE_70,
      note: 'Show: the episode page’s synopsis (GOT803), with the Melisandre, Lord of Light and Battle of Winterfell pages: her lone ride to the Dothraki, Jorah asked to have the arakhs raised, the High Valyrian prayer and the burning blades, Davos about to kill her and her answer that she expects to die before dawn, the look at Arya, Davos’s signal lost in the storm, the failed fire arrows and the trench lit by her hands and prayer, the great hall after Beric’s death (his purpose fulfilled, the blue eyes, the question about the god of death), and at dawn the necklace dropped, her true age and her body turning to dust as Davos looks on. Her deceased step and her role step are at 70. Chapter 344 only orders it (#852).',
    },
  },
  'davos-seaworth': {
    '62:344': {
      source: EPISODE_62,
      note: 'Show: the At Winterfell synopsis (GOT702): Jon, Sansa and Davos on Tyrion’s letter, Sansa’s doubt that it is too big a risk, Davos’s case that Daenerys will be a good ally against the White Walkers since wights die by fire and dragons breathe it, Sam’s message of dragonglass beneath Dragonstone, Jon’s announcement to the northern lords that he will travel with Davos to White Harbor and sail to Dragonstone, Sansa left to rule in his absence, and Jon, Davos and the horsemen riding south. Chapter 344 only orders it.',
    },
    '63:344': {
      source: EPISODE_63,
      note: 'Show: the On Dragonstone synopsis (GOT703): Davos arriving with Jon, Missandei telling him she comes from Naath, what he has heard of a paradise full of palm trees, Drogon and Viserion flying low and Jon and Davos diving to the ground, Davos introducing Jon simply as King in the North, his speaking up (the wildlings, the White Walkers), Jon cutting him off before the Mutiny at Castle Black, and his point that it does not matter who bends the knee if they all die. Chapter 344 only orders it.',
    },
    '64:344': {
      source: EPISODE_64,
      note: 'Show: the On Dragonstone synopsis (GOT704): Davos and Jon going back up to the castle, his remark that Jon seems attracted to Daenerys, Jon’s “no time for that” and the North’s 10,000 soldiers or fewer, Missandei on the name Snow and Naath, Davos’s questions about her service and a return home, the ship she would be given, Theon rowing ashore from a lone ironborn ship, and Jon sparing him only for rescuing Sansa. Chapter 344 only orders it.',
    },
    '65:344': {
      source: EPISODE_65,
      note: 'Show: the On Dragonstone, In King’s Landing and At Eastwatch-by-the-Sea synopses (GOT705): Davos agreeing to smuggle Tyrion in, finding Gendry in a smithy in Flea Bottom, Gendry prepared for such a moment, the war hammer, the two Gold Cloaks on the shore, Davos posing as a smuggler with a bribe and fermented crab, the guards recognising Tyrion, Gendry smashing their skulls, the return to Dragonstone, the boats to Eastwatch, and Davos staying behind as a liability given his age and lack of fighting skill. Chapter 344 only orders it.',
    },
    '66:344': {
      source: EPISODE_66,
      note: 'Show: the episode page’s synopsis (GOT706): Gendry reaching Eastwatch’s outer gates and collapsing, Davos and the guards attending him, the raven, the maester sent for; aboard their ship, Davos and Gendry removing Jon’s frozen garments and tending his hypothermia and injuries, Daenerys noting the scars on his chest. Chapter 344 only orders it.',
    },
    '67:344': {
      source: EPISODE_67,
      note: 'Show: the In King’s Landing synopsis (GOT707): Davos in the party that sails past Euron’s fleet, Jon, Davos and Brienne representing the North at the Dragonpit, the Hound slicing the wight in half and cutting off its hand, Jon burning the hand with a torch provided by Davos, Cersei’s exit after Jon declares for Daenerys, Tyrion’s visit and her return with the promise of the Lannister army. Chapter 344 only orders it.',
    },
    // Winterfell before the battle (#2771).
    '68:344': {
      source: EPISODE_68,
      note: 'Show: the Davos Seaworth page, season 8 (GOT801): his return with Jon and Daenerys, the Karstarks’ arrival watched with Tyrion and Varys, his warning that she must earn the loyalty of northerners and wildlings, his suggestion of a marriage between Jon and Daenerys for peace; the At Winterfell synopsis of the episode page for the three watching the pair and the marriage-alliance, and its notes for Varys dismissing the match, so only Tyrion agrees. Chapter 344 only orders it.',
    },
    '69:344': {
      source: EPISODE_69,
      note: 'Show: the Davos Seaworth page, season 8 (GOT802): the preparations, the food served to the gathered people, the girl who wants to fight, Davos and Gilly persuading her to defend the crypt (Teela page: her name is only in the subtitles, so she stays unnamed), the trench signal at the council, the hearth with Tyrion, Jaime, Brienne, Tormund and Podrick, the knighting, his refusal to sing; the Night gathers synopsis for the council and the fireside. Chapter 344 only orders it.',
    },
    // The Long Night (#2772).
    '70:344': {
      source: EPISODE_70,
      note: 'Show: the episode page’s synopsis (GOT803), with the Davos Seaworth, Arya Stark and Battle of Winterfell pages: Davos in command of a section of the wall, his move to kill Melisandre for Shireen and her answer about dying before dawn, the signal to light the trench unseen by Daenerys in the storm, the arrows put out by wind and cold, the trench lit by Melisandre, his surprise at Arya on the ramparts, his survival, and at dawn his pursuit of her out of the gates and the sight of her aging and crumbling in the snow. Melisandre’s deceased step is at 70. Chapter 344 only orders it (#852).',
    },
    // The road south (#2774).
    '71:344': {
      source: EPISODE_71,
      note: 'Show: the synopsis (GOT804): Davos, from the stormlands, first to toast Gendry Baratheon; the talk with Tyrion on Melisandre’s death and the power that helped them and left; the war council giving Jon and Davos the march south on the Kingsroad while the queen goes by ship to Dragonstone; the Davos page, season 8, for his ride with Jon. Chapter 344 only orders it.',
    },
    '72:344': {
      source: EPISODE_72,
      note: 'Show: the In King’s Landing synopsis (GOT805): Davos preparing his men when Jon and Tyrion arrive, Tyrion’s request that he smuggle something, the boat for Jaime and Cersei that Tyrion arranged with Davos; the Davos page, season 8: into the city behind Jon, trying to bring people to safety, the wildfire, the retreat Jon orders. Chapter 344 only orders it.',
    },
    // The aftermath (#2775).
    '73:344': {
      source: EPISODE_73,
      note: 'Show: the synopsis (GOT806), with the Davos Seaworth and Great Council in the Dragonpit pages: the walk through the ash with Jon and Tyrion, the stand-off over the prisoners and his suggestion that they see the queen; at the Dragonpit the quarrel between Arya and Yara ended, his thanks to the Unsullied and the offer of land in the Reach, refused; his question to Tyrion about the next king; at the small council his request for money for the fleet, and Bronn’s objection from the Bronn page. His role step at 73 puts him on the council; his cards on Jon and Tyrion agree. Chapter 344 only orders it.',
    },
  },
  'jon-snow': {
    '61:344': {
      source: EPISODE_61,
      note: 'Show: the At Winterfell synopsis (GOT701): Jon’s council, the maesters set to search for dragonglass, Tormund and the wildlings asked to man Eastwatch, every man and boy from 10 to 60 trained and every woman and girl as well; Sansa urging him to strip the Umbers and Karstarks of Last Hearth and Karhold for siding with the Boltons, Jon refusing to punish children for their fathers’ crimes, and Ned Umber and Alys Karstark kneeling to reaffirm their loyalty (Alys is left unnamed: her name is said in narration only, and her record is the books’); Jon chiding Sansa in private for questioning him before the lords; Wolkan’s message from Cersei demanding their submission. No book tells the season, so 344 orders it.',
    },
    '62:344': {
      source: EPISODE_62,
      note: 'Show: the At Winterfell synopsis (GOT702): Tyrion’s letter, Jon confirming it from the line Tyrion told him when they first met, Sansa’s view that it is too big a risk; Wolkan bringing Sam’s message from the Citadel of dragonglass beneath Dragonstone, Jon announcing to the lords that he will travel with Davos to White Harbor and sail to Dragonstone, Royce and Glover on Targaryens not being trusted, Lyanna urging the king to stay, Sansa appointed to rule in his absence; in the crypts Petyr’s declaration that he loves Sansa as he loved Catelyn, Jon seizing him by the throat and threatening to kill him if he touches her, and Jon riding south. Jon’s parentage stays out of every season-7 story. No book tells the season, so 344 orders it.',
    },
    '63:344': {
      source: EPISODE_63,
      note: 'Show: the On Dragonstone synopsis (GOT703): Jon and Davos greeted by Tyrion and Missandei, the weapons handed over, Drogon and Viserion flying low over the causeway and Jon and Davos diving to the ground, Daenerys’s demand to bend the knee and Torrhen Stark’s oath to Aegon, Jon’s refusal and the Mad King burning his grandfather Rickard and uncle Brandon, the army of the dead as the true enemy, Jon cutting Davos off before the Mutiny at Castle Black, Jon kept on the island (“not yet” a prisoner), and Daenerys allowing him to mine the dragonglass with men and equipment. Chapter 344 only orders it.',
    },
    '64:344': {
      source: EPISODE_64,
      note: 'Show: the On Dragonstone synopsis (GOT704): the dragonglass mine, the Children of the Forest’s carvings of the First Men and the White Walkers, one recognised as the Night King, the two peoples joining to drive them off, her condition that he bend the knee, the North not accepting a southern ruler, her question after the news of Highgarden and his warning against melting castles and burning cities, Theon’s arrival, Jon grabbing and sparing him for saving Sansa, and telling him that Daenerys has just left. Chapter 344 only orders it.',
    },
    '65:344': {
      source: EPISODE_65,
      note: 'Show: the On Dragonstone and At Eastwatch-by-the-Sea synopses (GOT705): Daenerys’s return on Drogon, the roar and Jon stroking his snout, Jorah’s return healed and Jon having served under Jorah’s father in the Night’s Watch, the news of Bran’s and Arya’s return and Bran’s warning that the army of the dead is getting closer, Tyrion’s plan to convince Cersei, Jon volunteering to lead the expedition, his plea for trust, Gendry arriving with Davos and Tyrion and blurting out his parentage, the departure for Eastwatch, the party that sets out: Jon, Jorah, Tormund, Gendry, Sandor, Beric and Thoros, the last three freed from the ice cells where the wildlings held them, while Davos stays at Eastwatch; the Thoros of Myr page, season 7: Jon is the one who frees them. Chapter 344 only orders it.',
    },
    '66:344': {
      source: EPISODE_66,
      note: 'Show: the Wight hunt synopsis of the episode page (GOT706), with the Season 7 section of the Jon Snow page: Jon offering Longclaw back to Jorah and Jorah refusing it, the ambush on the White Walker’s patrol (Jon kills the Walker with Longclaw, most of its wights fall, one is captured), Gendry sent back to Eastwatch, the party stranded on the island in the frozen lake, Daenerys arriving with the dragons, the Night King’s spear killing Viserion, Jon dragged under the ice and left behind, Benjen saving him, putting him on Benjen’s horse with the order to ride for the Wall, and staying behind to fall to the wights, and on the ship Jon apologising and offering to call her “My Queen” (bending the knee). Jon’s parentage stays out. No book tells it; chapter 344 only orders it (#852).',
    },
    '67:344': {
      source: EPISODE_67,
      note: 'Show: the In King’s Landing, On Dragonstone and On the Narrow Sea synopses (GOT707): the wight charging Cersei, Jon demonstrating fire and dragonglass, Cersei’s truce on condition that Jon stay out of her conflict with Daenerys, his answer that he cannot serve two queens and has declared for Daenerys, Cersei storming out, Tyrion’s advice to lie a little and Jon’s refusal, Cersei’s return and promise, Jon and Theon (both a Greyjoy and a Stark, forgiving what is his to forgive), and Jon entering Daenerys’s cabin. Jon’s parentage, told at Winterfell in the same episode, stays out. Chapter 344 only orders it.',
    },
    // Winterfell before the battle (#2771).
    '68:344': {
      source: EPISODE_68,
      note: 'Show: the At Winterfell synopsis of the episode page (GOT801) and the Jon Snow page, season 8: the march through the winter town, Bran kissed on the forehead, Sansa embraced, Daenerys introduced to her; Lyanna Mormont’s anger in the great hall at his bending the knee and his reply that the North needs allies; Arya in the godswood, Needle and Longclaw; the flight on Rhaegal and the waterfall; Sansa’s news of Glover staying at Deepwood Motte and her question about love; Sam in the crypts: Lyanna Stark and Rhaegar his parents, the throne his, Jon’s disbelief that Eddard lied. Chapter 344 only orders it; his role step at 68 drops the crown.',
    },
    '69:344': {
      source: EPISODE_69,
      note: 'Show: the episode page (GOT802) and the Jon Snow page, season 8: Daenerys asking his advice at Jaime’s trial, his answer, his avoiding her; the horn, Tormund’s tackle, Edd and Beric, Last Hearth fallen, the dead before daybreak; the council: the Night King as target, Bran as bait in the godswood, the dragons held back to spring the trap; the crypts, Lyanna’s statue, Daenerys on Rhaegar’s rape of Lyanna, his answer that they loved each other and wed, and that he is their son. Chapter 344 only orders it.',
    },
    // The Long Night (#2772).
    '70:344': {
      source: EPISODE_70,
      note: 'Show: the episode page’s synopsis (GOT803), with the Jon Snow, Rhaegal and Longclaw pages: Jon and Daenerys holding back to wait for the Night King, Daenerys breaking away after the Dothraki are killed and Jon following, the snowstorm summoned by the White Walkers, the pursuit above the clouds, Jon’s attack on the Night King, Rhaegal’s forced landing and Jon thrown, the Night King raising the dead as Jon charges, Daenerys and Drogon burning the wights around him, Viserion cornering him in the courtyard, his defiant stand and Viserion’s collapse when Arya kills the Night King. Chapter 344 only orders it (#852).',
    },
    // The road south (#2774).
    '71:344': {
      source: EPISODE_71,
      note: 'Show: the synopsis (GOT804): Jon’s eulogy at the pyres, Tormund’s praise of Jon at the feast and his vain courting of Brienne, Daenerys in his chamber asking that his parentage stay secret, Jon on one knee calling her his queen but holding that his sisters must be told; the war council where Jon overrides Sansa’s call for rest; the godswood oath and Bran given leave to tell; farewells to Tormund, who takes the free folk home, Sam and the pregnant Gilly, the scarred Ghost sent north with Tormund; the Kingsroad march with Davos (Davos page, season 8). Chapter 344 only orders it.',
    },
    '72:344': {
      source: EPISODE_72,
      note: 'Show: the synopses (GOT805): Jon on Dragonstone, Varys pressing him to take the throne and his refusal, the burning of Varys on the shore, the night talk with Daenerys and the kiss he breaks; Tyrion asking him to call off his men at the bells; the breach, the surrender, the burning, the slaughter of those who surrendered, Jon killing a soldier of his who attacked him over a woman, the wildfire, the retreat he orders, people led out with Davos. The Jon Snow page, season 8, for the same. Chapter 344 only orders it.',
    },
    // The aftermath (#2775).
    '73:344': {
      source: EPISODE_73,
      note: 'Show: the synopsis (GOT806), all three sections, with the Jon Snow page: the clash with Grey Worm over the prisoners and Davos stepping in, Tyrion’s case in the cell that Daenerys will not stop and that Jon must choose, the plea for mercy and the stabbing in the throne room, Drogon sparing him, the Unsullied taking him prisoner, Tyrion bringing word of the Night’s Watch, the farewell at the harbour, the scarred Ghost at Castle Black and the march north with Tormund, the free folk and Ghost. His role and affiliation steps at 73 put him back in the Watch and beyond the Wall; his cards on Daenerys, Tyrion, Arya, Sansa and Tormund tell the same scenes. Chapter 344 only orders it.',
    },
  },
  // Dragonstone end.
  // King’s Landing (#2766).
  'cersei-lannister': {
    '61:344': {
      source: EPISODE_61,
      note: 'Show: the King’s Landing synopsis (GOT701): the map of Westeros Cersei is having painted on a floor, Tyrion’s return with Daenerys at the head of an armada, Jaime’s warning that they are losing the war with no Lannister line left to inherit the throne, Cersei’s answer that Tommen betrayed them, the ironborn fleet sailing into King’s Landing and her plan to ally with Euron, his offer in the throne room and his proposal of marriage, her refusal over his oath-breaking and his murder of his brother Balon, and his promise to return with a gift. No book tells the season, so 344 orders it.',
    },
    '62:344': {
      source: EPISODE_62,
      note: 'Show: the King’s Landing synopsis (GOT702): Cersei’s speech urging the Reach lords, Randyll Tarly among them, to stay loyal and not follow House Tyrell to Daenerys, her warning that the Dothraki and Unsullied would pillage their lands, Randyll’s point about the three dragons and Qyburn’s answer that he is at work on a solution; Qyburn leading her to the dragon skulls beneath the Red Keep, his spies’ report of the dragon wounded by a spear at Meereen, the scorpion, and its bolt piercing the skull of Balerion, Aegon the Conqueror’s dragon, which pleases her. The Qyburn page (season 7) has him invite Cersei to test the scorpion on the skull. No book tells the season, so 344 orders it.',
    },
    '63:344': {
      source: EPISODE_63,
      note: 'Show: the King’s Landing synopsis (GOT703): Euron parading Yara, Ellaria and Tyene through the city to the Red Keep, Cersei accepting the gift and the alliance, the reward once the war is over, Euron named commander of her naval forces and Jaime of her armies; the cell with Gregor and Qyburn, Cersei reminding Ellaria of Oberyn’s death at the Mountain’s hands, Cersei kissing Tyene with the poison as justice for Myrcella, Qyburn confirming that the girl will die though not when, Ellaria kept alive to watch; the next morning the visitor from Braavos, the Iron Bank’s representative, and Cersei’s vow to pay the Crown’s debts in full within a fortnight. The banker is left unnamed: his record is pending (season-7 King’s Landing inventory). No book tells the season, so 344 orders it.',
    },
    '64:344': {
      source: EPISODE_64,
      note: 'Show: the King’s Landing synopsis (GOT704): the gold of Highgarden on its way to the capital while the army seizes grain in the Reach, the Iron Bank’s envoy received again by the floor map, the gold paying the Crown’s debt, his flattery that she is as cunning as Tywin if not more so, her wish for new loans to hire sellswords, Qyburn’s overtures to the Golden Company, the largest company of the Free Cities, and the envoy’s approval once the bank receives her gold. No book tells the season, so 344 orders it.',
    },
    '65:344': {
      source: EPISODE_65,
      note: 'Show: the King’s Landing synopsis (GOT705): Jaime’s report of the defeat, that no soldiers or sellswords can match the Dothraki and Qyburn’s scorpion only angered Drogon, Olenna’s confession to Joffrey’s murder and Tyrion’s innocence, Cersei’s fury that Olenna ought to have died screaming and her resolve to fight rather than surrender; later Jaime finding Qyburn with Cersei in her chambers (the Qyburn page, season 7: she dismisses Qyburn when Jaime walks in), Jaime’s account of the meeting with Tyrion and Daenerys’s armistice against the army of the dead, Cersei knowing that Bronn arranged it, her pregnancy with Jaime’s child and her warning never to betray her again. No book tells the season, so 344 orders it.',
    },
    '67:344': {
      source: EPISODE_67,
      note: 'Show: the King’s Landing synopsis (GOT707): Qyburn’s word of the arrival, Cersei’s order to Gregor to kill Daenerys, Tyrion and Jon if anything goes wrong; at the Dragonpit the wight charging Cersei before Sandor pulls it back on its chain, her offered terms for the war against the dead on condition that Jon stay out of her war with Daenerys, Jon’s declaration for Daenerys and Cersei storming out; Tyrion alone with her, Gregor at hand and no order given; her agreement to march the army north; then in the map room her telling Jaime that Euron has gone to Essos for the Golden Company, Gregor blocking Jaime, and no order given to kill him as he leaves. No book tells the season, so 344 orders it.',
    },
    // King's Landing (#2773).
    '68:344': {
      source: EPISODE_68,
      note: 'Show: the In King’s Landing synopsis of the episode page (GOT801) and the Cersei Lannister and Qyburn pages, season 8: on the ramparts as the Iron Fleet carries the sellswords in, Qyburn’s report that the Wall has fallen and her pleased reply, the audience with the company’s captain (the numbers of men and horses, the missing elephants and her disappointment), Euron pressing for his reward, her refusal and then her consent, the night together, his boast about a prince, and the wine and her brooding look after he goes. The captain’s record (harry-strickland) is the books’ alone, so he stays unnamed. Chapter 344 only orders it.',
    },
    '71:344': {
      source: EPISODE_71,
      note: 'Show: the After the ambush and At the gates of King’s Landing synopses (GOT804) and the Cersei Lannister page, season 8: the victory shared with Euron after the ambush near Dragonstone, where Rhaegal died (Rhaegal’s deceased step is at 71), Missandei brought to her in chains and mocked, the refugees let into the Red Keep as a shield against an assault, the lie to Euron about the child and Qyburn’s nod (the child is Jaime’s, her 65 story), the parley with Cersei on the gatehouse beside Euron, Gregor and Missandei, Qyburn and Tyrion each demanding the other queen’s surrender, Tyrion stepping past Qyburn, the archers aiming at him and waved down, Tyrion’s plea for the unborn child, the offer of last words, Missandei’s “Dracarys” and the beheading at her nod. Missandei’s deceased step is at 71; her own story is #2774’s. Chapter 344 only orders it.',
    },
    '72:344': {
      source: EPISODE_72,
      note: 'Show: the In King’s Landing synopsis (GOT805) and the Cersei Lannister page, season 8: her watch from the Red Keep over the smallfolk crowded in the path of the attack, the Iron Fleet and the defences destroyed, the surrender and the bells, the burning that follows, Qyburn talking her into leaving for Maegor’s Holdfast, the Queensguard cut down by Sandor, Gregor defying her and killing Qyburn, her flight past the brothers, Jaime found wounded after his fight with Euron, the passage to the boat blocked by rubble, her terror for herself and the unborn child, Jaime holding her, and the roof falling on them both. Her deceased step and Jaime’s are at 72; Jaime’s telling is #2774’s. The Queensguard stay unnamed: the wiki names five on its Deaths list, but their records carry no step at 72. Chapter 344 only orders it.',
    },
  },
  'jaime-lannister': {
    '61:344': {
      source: EPISODE_61,
      note: 'Show: the King’s Landing synopsis (GOT701): the painted map, Jaime’s guess that Daenerys will land at Dragonstone, his warning that they are losing the war, with all their children dead and no Lannister line to inherit, that they need allies and that House Frey has been exterminated; Cersei’s alliance with Euron, whose fleet sails in, Jaime calling the Greyjoys oath breakers, questioning Euron’s trustworthiness in the throne room, and Euron praising his swordsmanship while implying that his lost hand makes him inadequate for the wars ahead. No book tells the season, so 344 orders it.',
    },
    '62:344': {
      source: EPISODE_62,
      note: 'Show: the King’s Landing synopsis (GOT702): after Cersei’s audience, Jaime meeting Randyll Tarly in private and wanting him as his general, Randyll’s unwillingness to break fealty to Olenna and wariness of Lannisters who cut throats at weddings, Jaime’s reminder of Randyll’s oath to the Iron Throne, his argument that Cersei is preferable to Daenerys and her foreign armies, and his promise that Cersei will make Randyll Warden of the South. No book tells the season, so 344 orders it.',
    },
    '63:344': {
      source: EPISODE_63,
      note: 'Show: the King’s Landing synopsis (GOT703) for the commands given to Euron and Jaime and Euron asking for tips about her tastes to Jaime’s silent fury; the Highgarden synopsis for Jaime, Randyll and Bronn leading the army, the Tyrell soldiers quickly cut down, Olenna alone in her study, Casterly Rock a set-up with a token garrison and its stores emptied, Euron’s fleet sent to destroy the Unsullied ships, Jaime having talked Cersei out of having her flayed or beheaded, the poison poured into her wine with the promise of a painless death, Olenna drinking, then her confession to Joffrey’s murder and her wish that Cersei know. Her death is her status step at 63; the story does not tell it. No book tells the season, so 344 orders it.',
    },
    '64:344': {
      source: EPISODE_64,
      note: 'Show: the Reach synopsis (GOT704): the Tyrell gold sent ahead to King’s Landing, the bag of gold for Bronn short of the promised castle; the Dothraki charge on the army, Drogon burning through its lines, Jaime rallying his men, Dickon Tarly stabbing the Dothraki who has Jaime, Jaime sending Bronn to Qyburn’s scorpion, the bolt in Drogon’s shoulder and his fall, Daenerys dismounted beside him, Jaime’s charge with a spear, Bronn tackling him off his horse as Drogon breathes fire, and Jaime sinking in the river under his armour. His rescue is episode 65’s. No book tells the season, so 344 orders it.',
    },
    '65:344': {
      source: EPISODE_65,
      note: 'Show: the Reach synopsis (GOT705) for Bronn pulling Jaime from the Blackwater Rush; the King’s Landing synopsis for Jaime’s report to Cersei, that they cannot beat Daenerys, Olenna’s confession, Cersei’s resolve, Bronn’s pretended sparring beneath the Red Keep among the dragon skulls, Tyrion waiting, Jaime’s anger that Tyrion killed Tywin, Tyrion’s answer that Tywin knew him innocent and still condemned him, Daenerys’s terms; then Jaime telling Cersei of the meeting, which she already knows of, her pregnancy and her warning never to betray her again. No book tells the season, so 344 orders it.',
    },
    '67:344': {
      source: EPISODE_67,
      note: 'Show: the King’s Landing synopsis (GOT707): Jaime and Bronn on the walls watching the Unsullied and the Dothraki; at the Dragonpit Jaime ordering Euron to sit down, his horror at the wight, Cersei storming out and Brienne begging him to reconsider; Jaime meeting Tyrion on his way to Cersei, unable to convince her, wishing him luck; Cersei’s agreement to march north, then in the map room her revelation that Euron has gone for the Golden Company, Jaime’s resolve to honour the pledge, Gregor blocking his way, no order given, and Jaime riding out of the city as snow begins to fall. No book tells the season, so 344 orders it.',
    },
    // Winterfell before the battle (#2771).
    '68:344': {
      source: EPISODE_68,
      note: 'Show: the At Winterfell synopsis (GOT801) and the Jaime Lannister page, season 8: the journey north from King’s Landing, his promise to fight the White Walkers though Cersei abandons the North, hitching his horse, lowering his hood, the young man in the wheelchair watching him, his recognition of Bran, whom he threw from the tower, and his shock. Chapter 344 only orders it; his role step at 68 tells the same.',
    },
    '69:344': {
      source: EPISODE_69,
      note: 'Show: The dragon and the lion, Reunions and Night gathers synopses of the episode page (GOT802), and the Jaime Lannister page, season 8: Cersei’s lie, the Golden Company and Euron’s fleet, no apology, the promise kept, Brienne’s testimony, Sansa’s consent, Jon’s advice, Grey Worm returning his sword; the apology to Bran in the godswood and Bran’s lack of anger; his request to serve under Brienne while she watches Podrick spar, and her acceptance; the knighting by the fire, and Podrick singing Jenny of Oldstones when the wine runs out. Chapter 344 only orders it; his role step at 69 tells the same.',
    },
    // The Long Night (#2772).
    '70:344': {
      source: EPISODE_70,
      note: 'Show: the episode page’s synopsis (GOT803), with the Jaime Lannister, Brienne of Tarth and Widow’s Wail pages: Jaime in Brienne’s left flank, the Dothraki charge wiped out in the dark, his rescue of her in the first onslaught, the many wights cut down with his Valyrian steel sword, the retreat inside the walls, Brienne saving him when a dozen wights close on him, and his survival to the Night King’s death. His deceased step is at 72. Chapter 344 only orders it (#852).',
    },
    // The road south (#2774).
    '71:344': {
      source: EPISODE_71,
      note: 'Show: the synopsis (GOT804): the drinking game, Jaime following Brienne to her chamber, Bronn at the inn and Jaime’s objection to Highgarden, Jaime to stay with Brienne, the raven from Varys, the night departure, Brienne’s plea that he is good, his list of deeds for Cersei and his answer that he is as hateful as she. His role step at 71 (gone back to Cersei). Chapter 344 only orders it.',
    },
    '72:344': {
      source: EPISODE_72,
      note: 'Show: the synopses and the Jaime Lannister page, season 8 (GOT805): Jaime caught at the lines and chained, Tyrion’s release and the plan for the boat to Pentos; the fight with Euron below the Red Keep after Jaime asks his help, Jaime badly wounded and Euron run through, left dying on the shore; Jaime finding Cersei in the keep, the way down to the boat blocked by rubble, Cersei’s fear, the embrace and the collapse that kills them both, as his status step at 72 says. The wounds and the order of the finding follow the settled #2773 scene. Chapter 344 only orders it.',
    },
  },
  'bronn': {
    '64:344': {
      source: EPISODE_64,
      note: 'Show: the Reach synopsis (GOT704): the bag of gold from Jaime short of the promised noble wife and castle, Bronn asking for Highgarden and Jaime’s refusal, Bronn sent to help Randyll and Dickon Tarly seize grain and taunting Dickon after his first battle; Bronn urging Jaime to ride for King’s Landing when the Dothraki come, Jaime staying, Bronn sent to the scorpion, losing his gold, killing a Dothraki with a bolt and hitting Drogon in the right shoulder, jumping clear as Drogon burns the scorpion, and tackling Jaime off his horse into the river as Drogon breathes fire. No book tells the season, so 344 orders it.',
    },
    '65:344': {
      source: EPISODE_65,
      note: 'Show: the Reach synopsis (GOT705): Bronn pulling Jaime from the Blackwater Rush, his reason (nobody kills Jaime before Bronn is paid), Jaime’s fear of three dragons, Bronn’s plan not to be around and his quip that the river is safer than Cersei; the King’s Landing synopsis for Bronn leading Jaime to a sparring session among the dragon skulls beneath the Red Keep, in truth a secret meeting with Tyrion, and Jaime’s anger that Bronn arranged it. No book tells the season, so 344 orders it.',
    },
    '67:344': {
      source: EPISODE_67,
      note: 'Show: the King’s Landing synopsis (GOT707): Jaime and Bronn on the walls as the Unsullied line up and the Dothraki ride in, Bronn’s unease at soldiers who fight with no promise of sex; at the arrival Tyrion reconnecting with Bronn, who concedes it is good to see him, the two greeting Podrick, who came with Brienne, and Podrick going off with Bronn; the Podrick Payne page, season 7: he leaves with Brienne’s approval. No book tells the season, so 344 orders it.',
    },
    // King's Landing (#2773).
    '68:344': {
      source: EPISODE_68,
      note: 'Show: the Bronn page, season 8 (GOT801), and the In King’s Landing synopsis: the three women and their talk of the men burned on the Goldroad, his boast of having hit the dragon with a scorpion bolt, Qyburn’s interruption, the old promise of castle, lordship and noble wife, the gold paid up front, his guess that the target is Daenerys, the real targets, Cersei’s brothers, should they survive the dead, and Joffrey’s crossbow, which leaves him speechless. The synopsis and the Qyburn page disagree on the room (the Red Keep or a brothel), so the story says only King’s Landing. Chapter 344 only orders it.',
    },
    '71:344': {
      source: EPISODE_71,
      note: 'Show: the Departing Winterfell synopsis (GOT804) and the Bronn page, season 8: his arrival in the North after the battle, the tavern in the winter town, the crossbow levelled at the brothers, the blow to Tyrion’s face, Cersei’s offer of Riverrun for both their lives, his belief that the dragons will win and that a dead Cersei cannot pay, Tyrion’s old pledge to double any bribe and the offer of Highgarden, Jaime’s objection, the bolt aimed at Jaime’s head and Bronn’s reply that every great house was founded by such men, his acceptance, and his parting warning to stay alive. His role step “promised Highgarden by Tyrion” is at 71. Chapter 344 only orders it.',
    },
    // The aftermath (#2775).
    '73:344': {
      source: EPISODE_73,
      note: 'Show: the synopsis (GOT806), with the Bronn page: his seat on the small council as Lord of Highgarden and master of coin, the castle Tyrion promised him at 71; his interruption of Sam’s report on Drogon; food from Highgarden agreed after the king leaves; his doubts on the fleet money; brothels against sewers, Brienne’s disapproval, the squabble with Tyrion. His role and affiliation steps at 73 agree, as does his card on Tyrion. His line about the dragon is not quoted. Chapter 344 only orders it.',
    },
  },
  'gregor-clegane': {
    '67:344': {
      source: EPISODE_67,
      note: 'Show: the King’s Landing synopsis (GOT707): Cersei’s order to Gregor to kill Daenerys, Tyrion and Jon, in that order, if anything goes wrong; at the Dragonpit Sandor face to face with his brother for the first time in years, wondering what has happened to him and promising to end him yet; Gregor escorting Tyrion into Cersei’s office and closing the door, Cersei refraining from the order; Gregor blocking Jaime in the map room, Cersei not giving the order, and Jaime leaving. No book tells the season, so 344 orders it.',
    },
    // King's Landing (#2773).
    '68:344': {
      source: EPISODE_68,
      note: 'Show: the Gregor Clegane page, season 8 (GOT801), and the episode’s Appearances subpage, which lists him: present at the audience where Euron and the captain announce the sellswords, his glare that stops Euron’s advance, and his standing aside when Cersei later accepts Euron. The elephants are from the In King’s Landing synopsis. The captain stays unnamed (a books-only record). Chapter 344 only orders it.',
    },
    '71:344': {
      source: EPISODE_71,
      note: 'Show: the At the gates of King’s Landing synopsis (GOT804) and the Gregor Clegane page, season 8: on the gatehouse with Cersei, Euron and Missandei in chains, the parley between Qyburn and Tyrion below and Tyrion’s plea, the last words offered, Missandei’s defiant cry, the single sword stroke at Cersei’s nod, the body falling before the walls, Grey Worm turning away and Daenerys leaving. Missandei’s deceased step is at 71. Chapter 344 only orders it.',
    },
    '72:344': {
      source: EPISODE_72,
      note: 'Show: the Gregor Clegane page, season 8 (GOT805), and the In King’s Landing synopsis: guarding Cersei through the burning, shielding her and Qyburn from debris, Sandor killing the Queensguard and taunting him, the order to stay with Cersei, Qyburn killed against the wall, Cersei let go, the duel (helmet knocked away, the sword through his body with no effect, the blade pulled out, Sandor choked against the wall and his eyes gouged, the dagger in Gregor’s left eye that he starts to draw out), and the tackle through the ruined wall, both falling into the flames. His deceased step and Sandor’s are at 72. Chapter 344 only orders it.',
    },
  },
  'qyburn': {
    '62:344': {
      source: EPISODE_62,
      note: 'Show: the King’s Landing synopsis (GOT702): Randyll’s point about Daenerys’s dragons and Qyburn’s answer that he is at work on a solution; Qyburn leading Cersei to the dragon skulls beneath the Red Keep, his spies’ report of the dragon wounded by a spear at Meereen, proof the dragons are not invincible, the scorpion, a long-range weapon, and its bolt piercing Balerion’s skull, which pleases Cersei. The Qyburn page (season 7) has him invite her to test it on the skull. No book tells the season, so 344 orders it.',
    },
    '63:344': {
      source: EPISODE_63,
      note: 'Show: the King’s Landing synopsis (GOT703): the cell with Cersei and Gregor, Ellaria and Tyene chained, Cersei’s kiss with the long farewell for Myrcella’s murder, Qyburn confirming that when the girl dies is uncertain but that she will, Ellaria kept alive to watch. The Long farewell page (season 7) gives the poison’s name, Cersei misnaming it and Qyburn correcting her, and its prose (season 5) that Ellaria poisoned Myrcella with it; the same page says the time it takes depends on the victim’s constitution. The Italian name, il lungo addio (Lungo Addio), is Italian Wikipedia’s “Casa Martell” (https://it.wikipedia.org/wiki/Casa_Martell, pinned), which names Ellaria’s poison so. Tyene’s death is her status step at 63; the story says only that it is certain. No book tells the season, so 344 orders it.',
    },
    '65:344': {
      source: `${SHOW}Qyburn`,
      note: 'Show: the Qyburn page, season 7 (GOT705): upon Jaime’s return to King’s Landing and his secret meeting with Tyrion, Qyburn reveals to Cersei that she is pregnant, and she dismisses Qyburn after Jaime walks in, to tell her brother in private. The Eastwatch synopsis has Qyburn visiting Cersei when Jaime enters. No book tells the season, so 344 orders it.',
    },
    '67:344': {
      source: EPISODE_67,
      note: 'Show: the King’s Landing synopsis (GOT707): Qyburn telling Cersei of the arrival of Daenerys’s party with no sign of Daenerys; Cersei, Jaime, Qyburn and Euron representing the Iron Throne at the Dragonpit; Sandor freeing the wight from its crate and slicing it in half, the Lannisters recoiling, a fascinated Qyburn briefly examining it before Jon shows fire and a dragonglass dagger destroying it. The episode says Sandor slices off one of the wight’s hands; the Qyburn page (season 7, its caption and text) says Qyburn examines the severed hand and gives it to Jon. No book tells the season, so 344 orders it.',
    },
    // King's Landing (#2773).
    '68:344': {
      source: EPISODE_68,
      note: 'Show: the Qyburn page, season 8 (GOT801), and the In King’s Landing synopsis: his report to Cersei on the ramparts about the Wall, his presence at the audience with Euron and the captain, the errand to Bronn (the three women, the castle, lordship and highborn wife, the wagon of gold paid in advance, Bronn’s guess about Daenerys, the true targets Tyrion and Jaime if they live through the fight in the North), and the gift of Joffrey’s crossbow, the weapon that killed Tywin. The captain stays unnamed (a books-only record). Chapter 344 only orders it.',
    },
    '71:344': {
      source: EPISODE_71,
      note: 'Show: the Qyburn page, season 8 (GOT804), and the After the ambush and At the gates of King’s Landing synopses: his report on the smallfolk sheltering in the Red Keep, whom Cersei keeps as human shields, his nod when Euron looks to him about the child, the parley outside the gates as Hand (role step at 60), Tyrion’s demand and Qyburn’s counter-demand, the exhausted northern and Targaryen armies set against the sellswords and the new scorpions on the towers, Tyrion pushing past him, and the beheading of Missandei that follows. Chapter 344 only orders it.',
    },
    '72:344': {
      source: EPISODE_72,
      note: 'Show: the Qyburn page, season 8 (GOT805), and the In King’s Landing synopsis: the dragon tearing at the Red Keep, Qyburn urging Cersei to leave, Gregor guarding them from the debris, the encounter with Sandor, who kills the Queensguard and goads Gregor, Cersei’s order and Qyburn’s repetition of it, Gregor lifting him, smashing his head into the wall and flinging him onto the broken stone, and Cersei walking past his corpse. Qyburn’s deceased step is at 72. Chapter 344 only orders it.',
    },
  },
  'euron-greyjoy': {
    '61:344': {
      source: EPISODE_61,
      note: 'Show: the King’s Landing synopsis (GOT701): the Greyjoy fleet sailing into King’s Landing and Cersei’s planned alliance; Euron in the throne room seeking revenge on Yara and Theon for leaving with part of the fleet and proposing to murder their enemies, Tyrion included; his praise of Jaime’s swordsmanship with the hint about Jaime’s lost hand; his boast of the Iron Fleet as the greatest Westeros has seen; his proposal of marriage, refused for his oath-breaking and his murder of Balon; his promise of a gift on his return. No book tells the season, so 344 orders it.',
    },
    '62:344': {
      source: EPISODE_62,
      note: 'Show: the Blackwater Bay synopsis (GOT702): Euron’s fleet ambushing Yara’s, which carries her Dornish allies, the Silence ramming Yara’s ship with Euron leading the boarding party, Euron killing Obara with her own spear and strangling Nymeria Sand, Obara’s half-sister, with her whip (left unnamed: the archive’s Nymeria Sand is the books’ record), Ellaria and her daughter Tyene taken captive (Tyene left unnamed: her show record opens at 63), the axe fight and Yara’s capture, Euron goading Theon to save her, Theon jumping overboard as Euron laughs, and the fleet sailing for King’s Landing while Yara’s burns. No book tells the season, so 344 orders it.',
    },
    '63:344': {
      source: EPISODE_63,
      note: 'Show: the King’s Landing synopsis (GOT703): Euron parading Yara, Ellaria and Tyene through the streets to the Red Keep as the crowd pelts them with rotting fruit, Cersei accepting the gift and the alliance, his reward deferred until the war is over, his command of her naval forces, and his asking Jaime about her tastes; the Casterly Rock synopsis for the Iron Fleet coming up behind the Unsullied fleet and setting many ships ablaze, and the Euron Greyjoy page (season 7) for Euron, ordered to sail again, leading the Iron Fleet west to Casterly Rock. No book tells the season, so 344 orders it.',
    },
    '67:344': {
      source: EPISODE_67,
      note: 'Show: the King’s Landing synopsis (GOT707): Euron at the Dragonpit among those representing the Iron Throne, threatening to kill Yara unless Theon yields to him and deriding Tyrion’s dwarfism, Jaime ordering him to sit and Cersei repeating it before he obeys; after the wight, his question whether the dead can swim, Jon’s no, his announced withdrawal of his fleet to the Iron Islands, nothing having terrified him until now, and his parting words to Daenerys to find him when they are the only two left alive; Cersei later telling Jaime that Euron has gone to Essos to ferry the Golden Company back. No book tells the season, so 344 orders it.',
    },
    // King's Landing (#2773).
    '68:344': {
      source: EPISODE_68,
      note: 'Show: the In King’s Landing synopsis (GOT801) and the Euron Greyjoy and Yara Greyjoy pages, season 8: the fleet back from Essos with the sellswords, the visit to Yara in his quarters (her question, the wine she turns down, her warning that he chose the losers, his answer that he would walk away from the queen), the throne-room audience with the captain and the hint about the dice, his claim to a reward for fleet and army, the night with Cersei and his questions about Robert and Jaime, the promised prince, and Theon’s rescue of Yara while he is ashore. The captain’s record is the books’ alone, so he stays unnamed. Chapter 344 only orders it.',
    },
    '71:344': {
      source: EPISODE_71,
      note: 'Show: the Approaching Dragonstone, After the ambush and At the gates of King’s Landing synopses (GOT804) and the Euron Greyjoy page, season 8: the ambush with the improved scorpions, the three bolts in Rhaegal (chest, wing, throat) and his fall into the sea, where he drowns, Daenerys’s failed run at the Silence under the volleys, the fleet shattered and Missandei taken, the celebration with Cersei, the child she claims is his and Qyburn’s nod, and Euron on the gatehouse during the parley as Gregor executes Missandei. Rhaegal’s and Missandei’s deceased steps are at 71; their own stories are #2774’s. Chapter 344 only orders it.',
    },
    '72:344': {
      source: EPISODE_72,
      note: 'Show: the In King’s Landing synopsis (GOT805) and the Euron Greyjoy page, season 8: the fleet waiting in the bay, Daenerys striking from the sun, the scorpions missing, Drogon burning the ships and the Silence, Euron’s leap into the water, the meeting with Jaime on the shore below the keep, Jaime’s appeal for help to save Cersei, Euron’s refusal and challenge, Jaime stabbed several times, Euron run through the belly, and his death with a smile, boasting of killing Jaime, who in fact dies later under the keep. Euron’s deceased step is at 72; Jaime’s telling of the fight is #2774’s. Chapter 344 only orders it.',
    },
  },
  // Winterfell and the North (#2767).
  'sansa-stark': {
    '61:344': {
      source: EPISODE_61,
      note: 'Show: the At Winterfell synopsis (GOT701): Sansa urging Jon to strip the Umbers and Karstarks of their castles (the Ned Umber page, season 7: she suggests giving Last Hearth to an ally of Jon), Jon’s refusal, the young Umber and Karstark heirs kneeling to swear loyalty again, his rebuke in private that questioning him before the lords undermines him, her wish that he be smarter than their father and Robb, her warning not to underestimate Cersei; Brienne and Podrick sparring, Petyr asking whether she is happy, her answer that she is safe at Winterfell with Brienne as her sworn shield and wants only peace and quiet, Petyr leaving as Brienne comes over, and her reply that the Knights of the Vale turned the battle and that she knows what Petyr wants. No book tells the season, so 344 orders it.',
    },
    '62:344': {
      source: EPISODE_62,
      note: 'Show: the At Winterfell synopsis (GOT702): Tyrion’s letter, Sansa remembering that Tyrion was kind to her, wondering whether it is truly from him and calling it too big a risk; her renewed objection at the lords’ meeting, Jon appointing her to rule the North in his absence and her acceptance; their farewell, Sansa watching from the battlements as Jon and Davos ride south, and Petyr gazing at her as he comes out of the catacombs. No book tells the season, so 344 orders it.',
    },
    '63:344': {
      source: EPISODE_63,
      note: 'Show: the At Winterfell synopsis (GOT703): Wolkan’s count of about 4,000 bushels of wheat, Sansa seeing that there is not enough for the winter and calling for granaries, her order to Yohn Royce to have the armour outfitted with leather for warmth, Petyr urging her to fight every battle and look for threats in every corner, the guard announcing a visitor, Bran with Meera Reed, the reunion, the godswood, Sansa calling Bran the rightful Lord of Winterfell, his refusal as the Three-Eyed Raven, his recall of her wedding night with Ramsay and Sansa walking away in tears. No book tells the season, so 344 orders it.',
    },
    '64:344': {
      source: EPISODE_64,
      note: 'Show: the At Winterfell synopsis (GOT704): the guards reporting to Sansa that the girl asked for Luwin and Rodrik Cassel, Sansa knowing where Arya has gone, the crypts and their father’s statue, the embrace, Joffrey (Sansa did not kill him but wished she had), Arya’s list, Rickon’s death understood from Sansa’s silence; Bran handing Arya the dagger Petyr gave him, Sansa saying Petyr never gives anything without expecting something in return; Sansa and Petyr watching from the walkway as Arya and Brienne spar to a stalemate, Sansa baffled and concerned at her sister’s skill. No book tells the season, so 344 orders it.',
    },
    '65:344': {
      source: EPISODE_65,
      note: 'Show: the At Winterfell synopsis (GOT705): the council where Robett Glover and Yohn Royce imply that the lords chose wrong and that Sansa should take over, Sansa insisting that Jon is their true ruler and she his regent; Arya’s reproach that she should not let the lords insult Jon, her hint at killing them, her point that Sansa uses their parents’ chambers and may want the North for herself, and Sansa, hurt, ending with “work to do”. No book tells the season, so 344 orders it.',
    },
    '66:344': {
      source: EPISODE_66,
      note: 'Show: the At Winterfell synopsis (GOT706): Arya with the letter to Robb urging him to bend the knee to Joffrey, Sansa’s answer that Cersei forced her and that Arya did nothing to stop the execution either, her fear that the northern lords will turn on her; Sansa asking Petyr where Arya found it (unaware that he orchestrated it), his reminder that Brienne swore to protect both of Catelyn’s daughters; Wolkan’s news of Cersei’s letter, Brienne sent as Sansa’s representative (the Brienne of Tarth page, season 7: to the parley with Cersei), Brienne’s offer to leave Podrick refused; the case of faces in Arya’s room, the Faceless Men, Arya musing about Sansa’s face, and (the Arya Stark page, season 7) Arya handing her the dagger and heading out. No book tells the season, so 344 orders it.',
    },
    '67:344': {
      source: EPISODE_67,
      note: 'Show: the At Winterfell synopsis (GOT707): Petyr telling Sansa to ask herself Arya’s worst possible motive, Arya brought to the great hall before Stark and Arryn men, Sansa’s charges against Petyr (Lysa’s murder, his use of Lysa to murder Jon Arryn, the betrayal of Eddard), Bran recalling Petyr’s words with the knife at Ned’s throat, Royce refusing to take Petyr to safety, Petyr pleading on his knees, Sansa sentencing him, Arya slitting his throat with the Valyrian steel dagger; on the battlements their father’s saying about lone wolves and the pack. Petyr’s death is his status step at 67. Jon’s parentage, told at Winterfell in the same episode, stays out. No book tells the season, so 344 orders it.',
    },
    // Winterfell before the battle (#2771).
    '68:344': {
      source: EPISODE_68,
      note: 'Show: the At Winterfell synopsis (GOT801) and the Sansa Stark page, season 8: the ramparts and the dragons, the greeting in the courtyard, the civil but tense welcome of Daenerys, her question in the great hall about the stores and two full-grown dragons, the talk with Tyrion in the courtyard (Joffrey’s wedding, the folly of trusting Cersei, once the cleverest man she knew), the evening with Jon: Glover at Deepwood Motte, her shared anger, the question of love or the North. Chapter 344 only orders it; her role step at 68 makes her Lady of Winterfell.',
    },
    '69:344': {
      source: EPISODE_69,
      note: 'Show: the episode page (GOT802) and the Sansa Stark page, season 8: her stand with Daenerys against Jaime, Brienne’s testimony, her consent given without the queen’s approval; Royce and the gates in the library; the private talk with Daenerys: trust in Brienne, Tyrion’s decency, her fear that love leaves Jon open to manipulation, Daenerys’s love for Jon, the laugh, the question of the North; Wolkan and Theon, the embrace, the meal with Theon in the courtyard. Chapter 344 only orders it.',
    },
    // The Long Night (#2772).
    '70:344': {
      source: EPISODE_70,
      note: 'Show: the episode page’s siege and reinforcements synopsis (GOT803), with the Sansa Stark page: Sansa and Arya on the wall, the dragonglass dagger and the order to go below, the crypts with women, children and non-combatants, Tyrion’s frustration and Sansa’s answer about facing the truth, the marriage exchange told in indirect speech (the best of them, his loyalty to Daenerys), Missandei defending her queen, the dead Starks rising from their tombs and attacking, the hiding place behind a tomb, the dagger drawn and the kiss on her hand, and the survivors leaving the crypts when the dead fall. Chapter 344 only orders it (#852).',
    },
    // The road south (#2774).
    '71:344': {
      source: EPISODE_71,
      note: 'Show: the synopsis and the Sansa Stark page, season 8 (GOT804): the direwolf pin on Theon at the pyres; the talk with the Hound at the feast; the war council and her call for rest; the oath in the godswood and Bran’s telling; on the walls with Tyrion, her fear for Jon in the south and her telling him Jon’s secret; the raven from Varys at Winterfell. Chapter 344 only orders it.',
    },
    // The aftermath (#2775).
    '73:344': {
      source: EPISODE_73,
      note: 'Show: the synopsis (GOT806) and the Great Council in the Dragonpit page: Sansa asking for Jon and warning Grey Worm of the northern army, Edmure told to sit, her hesitation over Bran, her praise of him as king and her claim of independence for the North, Bran’s consent; the apology and embrace at the harbour; the coronation at Winterfell. Her role step at 73 names her Queen in the North, and her cards on Bran, Jon and Arya tell the same council. Chapter 344 only orders it.',
    },
  },
  'arya-stark': {
    // The war in the south (#2770): Arya’s road.
    '61:344': {
      source: EPISODE_61,
      note: 'Show: the In the Riverlands synopsis (GOT701): Walder Frey’s second feast in a fortnight for every Frey of the Red Wedding, the Arbor wine for the men and none for his wife, the thanks for slaughtering the Starks, the Freys choking on poisoned wine and dying, Arya removing the face, sparing the wife (Kitty Frey: no record, so “Walder’s young wife”) and the servants, “The North remembers” (three words); the soldiers singing, rabbit, the blackberry wine, homesickness, her plan to kill the queen and the shared laughter. The Arya Stark page (season 7) for the women given no wine. The soldiers stay unnamed: Eddie opens at 68, the others are pending. No book tells the season, so 344 orders it.',
    },
    '62:344': {
      source: EPISODE_62,
      note: 'Show: the In the Riverlands synopsis (GOT702): pie and ale from Hot Pie at the Crossroads inn, Brienne having found her, King’s Landing for the queen, Winterfell held by the Boltons, the Boltons dead and Jon Snow King in the North, Arya heading north, the meal free for a friend; the snowy forest camp, the wolves startling her horse, their leader Nymeria, the invitation to come home and Nymeria leaving with the pack. The Nymeria (direwolf) page for her being fully grown. Her Winterfell stories from 64 are #2767’s. No book tells the season, so 344 orders it.',
    },
    '64:344': {
      source: EPISODE_64,
      note: 'Show: the At Winterfell synopsis (GOT704): the guards refusing to believe her, her asking for Luwin and Rodrik Cassel, then Jon, and hearing that Lady Stark is in charge, slipping away from the courtyard, Sansa finding her at their father’s statue in the crypts, the list; in the godswood Bran having seen her at the Crossroads and knowing Cersei is on her list, then giving her the dagger; the sparring with Brienne, Needle knocked away, the stalemate with each blade at the other’s throat, her answer “no one”, and her distrustful look up at Littlefinger. Arya’s road at 61 and 62 is the war in the south’s (#2770). No book tells the season, so 344 orders it.',
    },
    '65:344': {
      source: EPISODE_65,
      note: 'Show: the At Winterfell synopsis (GOT705): Arya watching the council, her reproach to Sansa and hint at killing the lords, her suggestion that Sansa may want the North; Arya stalking Littlefinger, the servant, Wolkan at Petyr’s door and the “only copy”, her search of his chamber, the scroll under the mattress (Sansa’s letter to Robb urging him to yield to Joffrey), and Littlefinger watching, grinning, as she leaves. No book tells the season, so 344 orders it.',
    },
    '66:344': {
      source: EPISODE_66,
      note: 'Show: the At Winterfell synopsis (GOT706): Bran’s bow, practising until she hit the bullseye, Eddard watching and applauding; the letter, Sansa’s answer that Cersei forced her, Arya’s that she was not tortured and that she saw Sansa at the execution, Arya preferring anger to fear; Sansa in Arya’s quarters with the case of faces, Walder Frey’s among them, the Faceless Men, Arya toying with taking Sansa’s face and approaching with her dagger; the Arya Stark page (season 7) for Arya handing Sansa the dagger and heading out. No book tells the season, so 344 orders it.',
    },
    '67:344': {
      source: EPISODE_67,
      note: 'Show: the At Winterfell synopsis (GOT707): Arya brought to the great hall, Sansa turning to Petyr with the charges, Bran using the Sight, Petyr pleading, Sansa’s sentence and Arya slitting his throat with the Valyrian steel dagger; the Petyr Baelish and Arya Stark pages (season 7) for Arya reminding him that he told their mother the dagger was Tyrion’s; on the battlements Arya telling Sansa she could not have survived what Sansa did, Sansa calling her the strongest person she knows, and their father’s saying about lone wolves and the pack. Petyr’s death is his status step at 67. No book tells the season, so 344 orders it.',
    },
    // Winterfell before the battle (#2771).
    '68:344': {
      source: EPISODE_68,
      note: 'Show: the At Winterfell synopsis (GOT801) and the Arya Stark page, season 8: the winter town, her smile at Jon, her worry at the Hound, her awe at the dragons; the godswood: sneaking up on Jon, the embrace, Needle and Longclaw (too heavy), her defence of Sansa and her reminder that he is family; the forge: Gendry’s dragonglass axe for the Hound, the gruff exchange, the Hound leaving on good terms; her request for a weapon of her own design (the Gendry Baratheon page: the drawing), which Gendry agrees to make. Chapter 344 only orders it.',
    },
    '69:344': {
      source: EPISODE_69,
      note: 'Show: the Reunions and Night gathers synopses (GOT802) and the Arya Stark page, season 8: her demand for the weapon, the question about the dead, Gendry’s warning, the three dragonglass daggers in a tight group; her question at the council about dragonfire and the Night King; the Hound and Beric on the walls and her leaving; archery practice, the quarterstaff with dragonglass blades, Melisandre and the leeches, Robert’s bastard, her wish to know love before dying, the kiss and the night. Chapter 344 only orders it.',
    },
    // The Long Night (#2772).
    '70:344': {
      source: EPISODE_70,
      note: 'Show: the episode page’s synopsis (GOT803), with the Arya Stark, Night King and Valyrian steel dagger pages: Arya on the wall with Sansa, the dragonglass dagger given to Sansa with the order to go to the crypts, the fire arrows that fail to light the trench, her fight on the ramparts with the weapon Gendry made, the head wound, the library and the wights she hides from, the rescue by Beric and the Hound, Beric’s death in the great hall, Melisandre’s reminder of the blue eyes and Arya’s two-word answer (the relationship cards quote it too), and the godswood: the leap, the Night King’s grip, the dagger switched to her free hand and driven into his chest, his shattering. Her role step at 70 says she killed the Night King. Chapter 344 only orders it (#852).',
    },
    // King's Landing (#2773).
    '71:344': {
      source: EPISODE_71,
      note: 'Show: the Arya Stark page, season 8 (GOT804), and the episode page’s synopses of the pyres, the feast, the night after it, the war council and the departures: the torch to Beric’s pyre, Daenerys’s toast to the hero of Winterfell while Arya stays out of the celebration, Gendry finding her at archery, his new lordship, his kneeling proposal, her kiss and refusal, her silent agreement with Sansa at the council, the godswood talk (no trust in Daenerys, an outsider; the last of the Starks), the oath Jon asks of both sisters and Bran’s telling, and the road south with Sandor, each with a score to settle, neither meaning to come back. Her role step “Gone south with Sandor Clegane to kill Cersei” is at 71. Chapter 344 only orders it.',
    },
    '72:344': {
      source: EPISODE_72,
      note: 'Show: the Arya Stark page, season 8 (GOT805), and the In King’s Landing synopsis: the northern camp and the guard told she means to kill Cersei, the way into the Red Keep with the refugees, Sandor turning her back from her revenge as the keep collapses, her thanks and his name said for the first time, her flight through the streets among the stampeding crowds, the blast that knocks her out, the mother and daughter she tries to lead to safety and later finds burned, the ruined streets, and the white horse she calms and rides out of the city. Neither the mother nor the daughter has a record. Her role step “Survivor of the burning of King’s Landing” is at 72. Chapter 344 only orders it.',
    },
    // The aftermath (#2775).
    '73:344': {
      source: EPISODE_73,
      note: 'Show: the synopsis (GOT806), with the Arya Stark page: Arya coming out of the ruins in ash and blood, watching the speech from behind the Dothraki, her warning to Jon about what Daenerys knows; at the Dragonpit her threat to Yara; at the harbour her plan to sail west of Westeros, Needle and the embrace; her ship under the Stark banner. Her role step at 73 says she is sailing west of Westeros, and her cards on Jon and Sansa agree. Chapter 344 only orders it.',
    },
  },
  'bran-stark': {
    '61:344': {
      source: EPISODE_61,
      note: 'Show: the At the Wall synopsis (GOT701): Bran and Meera Reed at the gate beneath Castle Black, Acting Lord Commander Eddison Tollett and armed black brothers asking whether they are wildlings, Meera introducing them, Edd asking for proof, Bran recognising Edd from the Fist of the First Men and Hardhome and observing that he has seen the army of the dead, and Edd bringing them inside. His role step at 61 has him at Castle Black with Meera. No book tells the season, so 344 orders it.',
    },
    '63:344': {
      source: EPISODE_63,
      note: 'Show: the At Winterfell synopsis (GOT703): Bran’s arrival with Meera, the tearful reunion, the godswood, Sansa wishing Jon were there and Bran needing to speak to him, Sansa calling him the rightful Lord of Winterfell as Ned’s last trueborn son, his refusal as the Three-Eyed Raven, his recall of her wedding night with Ramsay (the Bran Stark page, season 7: her white wedding dress), and Sansa walking away in tears. No book tells the season, so 344 orders it.',
    },
    '64:344': {
      source: EPISODE_64,
      note: 'Show: the At Winterfell synopsis (GOT704): Littlefinger’s gift of the Valyrian steel dagger the cutthroat used, Bran asking who it belonged to, the question that started the war, “Chaos is a ladder” (Littlefinger’s words to Varys), Petyr leaving as Meera enters; Meera going back to her family, Bran only thanking her, her anger that Hodor, Summer and Jojen died for him, Bran no longer Bran Stark, her tears and departure; in the godswood Bran having seen Arya at the Crossroads and giving her the dagger. No book tells the season, so 344 orders it.',
    },
    '65:344': {
      source: EPISODE_65,
      note: 'Show: the At Winterfell synopsis (GOT705): Bran warging into a flock of ravens over the Wall, the army of the dead led by the White Walkers and the Night King travelling toward Eastwatch, the Night King seeing the ravens, Bran severing the connection and telling Wolkan to send ravens at once. No book tells the season, so 344 orders it.',
    },
    '67:344': {
      source: EPISODE_67,
      note: 'Show: the At Winterfell synopsis (GOT707): Sansa and Bran seated at the great table, Arya brought in, the charges turned on Petyr, Bran recalling Petyr’s words as he held the knife to Ned’s throat, Sansa’s sentence and Arya slitting Petyr’s throat. Bran’s talk with Sam and the vision of the wedding, in the same episode, stay out: Jon’s parentage is told in no season-7 story. No book tells the season, so 344 orders it.',
    },
    // Winterfell before the battle (#2771).
    '68:344': {
      source: EPISODE_68,
      note: 'Show: the At Winterfell synopsis (GOT801) and the Bran Stark and Samwell Tarly pages, season 8: Jon rushing to him and kissing his forehead, his interruption of Sansa and Daenerys (no time; the Night King has Viserion; the Wall breached), his word to Sam in the courtyard that Sam must tell Jon of his parents because Jon trusts him most, his wait for an old friend, and the hooded rider who is Jaime, shocked to see him, having left Cersei to fight the dead (the Jaime Lannister page, season 8). Chapter 344 only orders it.',
    },
    '69:344': {
      source: EPISODE_69,
      note: 'Show: the episode page (GOT802) and the Bran Stark page, season 8: his one line at the trial (quoted from the synopsis), Jaime’s apology in the godswood, Bran not angry and no longer Brandon Stark; at the council, the Night King’s aim to erase the memory of men, held by the Three-Eyed Raven, the mark that lets the Night King track him, Bran as bait in the godswood, Theon’s pledge to guard him; Tyrion pulling up a chair beside him afterwards. Chapter 344 only orders it.',
    },
    // The Long Night (#2772).
    '70:344': {
      source: EPISODE_70,
      note: 'Show: the episode page’s synopsis (GOT803), with the Bran Stark, Theon Greyjoy, Night King and Valyrian steel dagger pages: Bran taken to the godswood as bait, guarded by Theon and the ironborn, Theon’s apology cut short and Bran’s answer that it brought him home, Bran in the ravens spotting the Night King on Viserion, the guards killed, the Night King and the White Walkers, Bran’s thanks to Theon as a good man, Theon’s death, the Night King reaching for his sword, and Arya killing him with the dagger Bran had given her. Theon’s and the Night King’s deceased steps are at 70. Chapter 344 only orders it (#852).',
    },
    // The road south (#2774).
    '71:344': {
      source: EPISODE_71,
      note: 'Show: the synopsis (GOT804): Tyrion at the feast on Bran as Ned’s heir, Bran’s answer that he will not be a lord, Tyrion’s envy and Bran’s life in memories; the godswood: Jon looks to Bran, Bran leaves the choice to him, the oath before the heart tree, Bran given leave to tell; the Sansa Stark page for what he told (Lyanna and Rhaegar). Chapter 344 only orders it.',
    },
    // The aftermath (#2775).
    '73:344': {
      source: EPISODE_73,
      note: 'Show: the synopsis (GOT806), with the Bran Stark and Great Council in the Dragonpit pages: Bran among the Starks at the Dragonpit, Tyrion proposing the Three-Eyed Raven as king, his acceptance, the North’s independence granted at Sansa’s demand, then the acclamation, Tyrion named Hand and Jon sent to the Watch; Jon’s apology at the harbour and Bran’s reply; the small council, his question about Drogon and his exit with Podrick, now a knight of the Kingsguard under Brienne, to search for the dragon. His role step at 73 gives his royal style; his cards on Tyrion, Sansa and Jon agree. Chapter 344 only orders it.',
    },
  },
  'petyr-baelish': {
    '61:344': {
      source: EPISODE_61,
      note: 'Show: the At Winterfell synopsis (GOT701): Petyr watching as Jon has Ned Umber and Alys Karstark (left unnamed) reaffirm their loyalty; Brienne and Podrick sparring, Petyr and Sansa watching, his probing whether she is happy, her answer that she is safe with Brienne as her sworn shield and wants only peace and quiet, and Petyr leaving as Brienne comes over. No book tells the season, so 344 orders it.',
    },
    '62:344': {
      source: EPISODE_62,
      note: 'Show: the At Winterfell synopsis (GOT702): Petyr finding Jon at his father’s tomb in the crypts, vouching for Tyrion, reminding Jon that he was saved from Ramsay, declaring that he loves Sansa as he loved Catelyn, Jon seizing him by the throat and slamming him into a wall with his threat, and Petyr gazing at Sansa as he comes out of the catacombs while Jon leaves. The Petyr Baelish page (season 7) has him in the Great Hall as Jon leaves Sansa in charge. No book tells the season, so 344 orders it.',
    },
    '63:344': {
      source: EPISODE_63,
      note: 'Show: the At Winterfell synopsis (GOT703): Wolkan’s count of the wheat with Sansa and Petyr, the two walking and talking of Cersei’s threat, Petyr urging her to fight every battle and look for threats in every corner, and the guard interrupting with word of a visitor, who is Bran. No book tells the season, so 344 orders it.',
    },
    '64:344': {
      source: EPISODE_64,
      note: 'Show: the At Winterfell synopsis (GOT704): the dagger given to Bran, the question that started the war, Petyr remarking on the chaos Bran lived through, “Chaos is a ladder”, Petyr unnerved, startled by Meera and taking his leave with “Lord Stark”; Petyr watching Arya spar with Brienne, and Arya’s distrustful look. The Petyr Baelish page (season 7) has him bow from the walls and walk away. No book tells the season, so 344 orders it.',
    },
    '65:344': {
      source: EPISODE_65,
      note: 'Show: the At Winterfell synopsis (GOT705): Arya stalking Littlefinger, his talk with a servant, Wolkan at his door, the “only copy”, Petyr entering and leaving his room, Arya finding under the mattress the scroll Sansa wrote to Robb urging him to yield to Joffrey, and Petyr watching, grinning, from behind a wall. No book tells the season, so 344 orders it.',
    },
    '66:344': {
      source: EPISODE_66,
      note: 'Show: the At Winterfell synopsis (GOT706): Sansa asking Petyr where Arya got the letter, unaware that he orchestrated it, her 20,000 men who answer to Jon and not to her, his reply that they will trust her because she can rule, her fear that the letter will turn them, her trouble with Arya, and his suggestion that she talk to Brienne, sworn to protect both of Catelyn’s daughters. No book tells the season, so 344 orders it.',
    },
    '67:344': {
      source: EPISODE_67,
      note: 'Show: the At Winterfell synopsis (GOT707): Petyr telling Sansa to ask what Arya’s worst possible motive is, the great hall, his smile, Sansa asking how he answers the charges, Lysa, Jon Arryn, Eddard, his denial, Bran’s recall, Petyr demanding that Royce take him to safety (the Petyr Baelish page, season 7: back to the Eyrie) and the refusal, his plea on his knees of his love for Catelyn and Sansa, the sentence and Arya slitting his throat with the Valyrian steel dagger. His death is his status step at 67. No book tells the season, so 344 orders it.',
    },
  },
  'brienne-of-tarth': {
    '61:344': {
      source: EPISODE_61,
      note: 'Show: the At Winterfell synopsis (GOT701) for the sparring, Petyr leaving as Brienne comes over, Brienne asking why he is still at Winterfell and Sansa’s answer; the Brienne of Tarth page (season 7) for her smile at Lyanna Mormont’s eagerness, and for Tormund distracting her, Podrick striking her and Brienne punching him to the ground. Her role step at 61 makes her Sansa’s sworn sword at Winterfell. No book tells the season, so 344 orders it.',
    },
    '64:344': {
      source: EPISODE_64,
      note: 'Show: the At Winterfell synopsis (GOT704): Brienne and Podrick seeing Catelyn’s three surviving children together, Pod’s compliment, her answer that she did next to nothing and her thanks; the practice in which she knocks Podrick down, Arya asking to spar with the woman who beat the Hound, Brienne going easy then in earnest, Needle knocked from Arya’s hand, the Valyrian steel dagger, the stalemate with a blade at each throat, and Arya’s answer “no one”. No book tells the season, so 344 orders it.',
    },
    '66:344': {
      source: EPISODE_66,
      note: 'Show: the At Winterfell synopsis (GOT706): Wolkan’s news of Cersei’s letter, Brienne advising Sansa not to leave Winterfell, Sansa sending Brienne as her representative since she could reason with Jaime, Brienne’s warning about leaving Sansa alone with Petyr, who might be bribing her men, her offer to leave Podrick, whose swordsmanship has improved, and Sansa’s refusal. The Brienne of Tarth page (season 7) gives the parley with Cersei; her role step at 66 sends her to King’s Landing in Sansa’s place. No book tells the season, so 344 orders it.',
    },
    '67:344': {
      source: EPISODE_67,
      note: 'Show: the In King’s Landing synopsis (GOT707): Podrick arrived earlier with Brienne, Brienne and Sandor agreeing that they fought only to protect Arya and her answer that Arya needs no looking out for, only whoever stands in her way; Brienne among those representing the North; Cersei storming out, Brienne begging Jaime to reconsider since this goes beyond houses, honour and thrones, and Jaime walking away, not knowing what he could say to his sister. The Brienne of Tarth page (season 7) has her stand with Jon’s party. No book tells the season, so 344 orders it.',
    },
    // Winterfell before the battle (#2771).
    '69:344': {
      source: EPISODE_69,
      note: 'Show: the The dragon and the lion, Reunions and Night gathers synopses (GOT802) and the Brienne of Tarth page, season 8: her testimony (the hand lost defending her from Locke and the Bolton men, the armour and the mission for her mother’s sake), Sansa won over; Podrick’s training, Jaime’s request to serve under her command and her acceptance; the fireside, tradition, Jaime on any knight making a knight, the kneeling, the knighting and her tearful smile. Locke has no record, so he stays unnamed. Chapter 344 only orders it; her role step at 69 makes her a knight.',
    },
    // The Long Night (#2772).
    '70:344': {
      source: EPISODE_70,
      note: 'Show: the episode page’s synopsis (GOT803), with the Brienne of Tarth, Podrick Payne and Oathkeeper pages: Brienne in command of the left flank with Jaime, Podrick and the Vale knights, the Dothraki lost, Jaime saving her in the first clash, the retreat behind the walls and the fight against the climbing wights, Brienne reaching Jaime with her Valyrian steel sword when a dozen wights close on him, and the end of the battle with the Night King’s death. Her knighting is told at 69. Chapter 344 only orders it (#852).',
    },
    // The road south (#2774).
    '71:344': {
      source: EPISODE_71,
      note: 'Show: the synopsis and the Brienne page, season 8 (GOT804): the drinking game, Tormund turned away, Tyrion’s guess, Jaime at her chamber and her first time; her choice to stay at Winterfell for Sansa and Arya, with Jaime; the raven from Varys; the night, Jaime saddling a horse, her plea that he is a good man, his departure and her tears. Chapter 344 only orders it.',
    },
    // The aftermath (#2775).
    '73:344': {
      source: EPISODE_73,
      note: 'Show: the synopsis (GOT806), with the Brienne of Tarth and Book of Brothers pages: her assent at the Dragonpit, her office as Lady Commander, Jaime’s entry finished in the White Book with the words that he died protecting his queen, her arrival at the small council with Bran and Podrick, her objection to the brothels in favour of the fleet. Her role and affiliation steps at 73 put her at the head of the Kingsguard; her cards on Jaime, Bran and Podrick agree. Chapter 344 only orders it.',
    },
  },
  'podrick-payne': {
    '61:344': {
      source: EPISODE_61,
      note: 'Show: the Podrick Payne page, season 7 (GOT701): Podrick witnessing Jon’s pardon of Houses Umber and Karstark in return for their fealty, training with Brienne in the courtyard and unable to best her, Tormund distracting her, Podrick striking her and being punched to the ground, and Tormund’s quip that he is a lucky man. the At Winterfell synopsis (GOT701) has Brienne and Podrick sparring and Tormund watching. No book tells the season, so 344 orders it.',
    },
    '64:344': {
      source: EPISODE_64,
      note: 'Show: the At Winterfell synopsis (GOT704): Podrick and Brienne seeing Catelyn’s surviving children together, Pod’s word that Catelyn would be proud of her, his disagreement, “my lady”, Brienne starting to correct him and thanking him; Brienne knocking him down when he overextends himself, and Arya asking to spar with Brienne. No book tells the season, so 344 orders it.',
    },
    '67:344': {
      source: EPISODE_67,
      note: 'Show: the In King’s Landing synopsis (GOT707): Podrick arrived earlier with Brienne, Tyrion and Bronn greeting him, and Pod going off with Bronn; the Podrick Payne page (season 7) for his being glad to see his former lord again, not attending the discussions, and leaving with Bronn with Brienne’s approval. No book tells the season, so 344 orders it.',
    },
    // Winterfell before the battle (#2771).
    '69:344': {
      source: EPISODE_69,
      note: 'Show: the Podrick Payne page, season 8 (GOT802): sparring outside the walls with Brienne observing (improved, much still to learn), the room with Tormund, Davos, Brienne and the Lannister brothers, the knighting witnessed, his song when the wine is gone; the Brienne of Tarth page for the half cup and Tyrion’s full one; the Night gathers synopsis for his smile and nod to Brienne and his soft singing at Tyrion’s request. The song’s subject has no record, so it stays unnamed. Chapter 344 only orders it.',
    },
    // The Long Night (#2772).
    '70:344': {
      source: EPISODE_70,
      note: 'Show: the Podrick Payne page (GOT803), with the episode page’s synopsis: Podrick with Brienne, Jaime and the Vale knights on the left flank, the wights coming on after the Dothraki are lost, the head-on fight, the retreat behind the walls, his fighting on the walls and in the courtyard, the dead crumbling when Arya kills the Night King in the godswood, and his place among the few survivors. Chapter 344 only orders it (#852).',
    },
    // The road south (#2774).
    '71:344': {
      source: EPISODE_71,
      note: 'Show: the Podrick Payne page, season 8, and the synopsis (GOT804): at the pyres; at the feast with Tyrion, Jaime and Brienne for the drinking game; Jaime’s remark about Brienne and Renly, Brienne’s look at Pod, his smile and shrug, her drink; Pod leaving the hall arm in arm with two women. Chapter 344 only orders it.',
    },
    // The aftermath (#2775).
    '73:344': {
      source: EPISODE_73,
      note: 'Show: the synopsis (GOT806), with the Podrick Payne and Brienne of Tarth pages: Podrick made a knight of the Kingsguard under Brienne; at the first small council Bran’s question about Drogon, Sam’s answer, Bran’s decision to look for the dragon, and Podrick taking him out. He is not at the Dragonpit (his page), so the story leaves it out. His role and affiliation steps at 73 and his cards on Brienne and Bran agree. Chapter 344 only orders it.',
    },
  },
  'meera-reed': {
    '61:344': {
      source: EPISODE_61,
      note: 'Show: the At the Wall synopsis (GOT701): Meera and Bran at the gate beneath Castle Black, Edd and the armed brothers asking if they are wildlings, Meera introducing herself and Bran, Edd asking for proof, Bran recognising Edd from the Fist of the First Men and Hardhome, and Edd bringing them inside. The Meera Reed page (season 7) has her introduce herself as Howland Reed’s daughter. No book tells the season, so 344 orders it.',
    },
    '64:344': {
      source: EPISODE_64,
      note: 'Show: the At Winterfell synopsis (GOT704): Meera noticing Bran’s new wheelchair, telling him she is leaving to be with her family in the Neck when the White Walkers come, Bran only thanking her, her anger that Hodor, Summer and her brother Jojen died for him, Bran saying he is not really Bran Stark any more but the Three-Eyed Raven, and Meera crying that he died in the cave and leaving. No book tells the season, so 344 orders it.',
    },
  },
  'eddison-tollett': {
    '61:344': {
      source: EPISODE_61,
      note: 'Show: the At the Wall synopsis (GOT701): Acting Lord Commander Eddison Tollett and several armed black brothers greeting Bran and Meera at the gate beneath Castle Black, Edd asking if they are wildlings and for proof, Bran recognising him from the Fist of the First Men and Hardhome and observing that he has seen the army of the dead, and Edd bringing them inside, glancing nervously at the lands beyond the Wall. Bran’s 61 relationship card names Edd the acting Lord Commander. No book tells the season, so 344 orders it.',
    },
    // Winterfell before the battle (#2771).
    '68:344': {
      source: EPISODE_68,
      note: 'Show: the At Last Hearth synopsis (GOT801) and the Eddison Tollett page, season 8: Edd following Jon’s message and leading Castle Black’s garrison to Winterfell, the near fight with Tormund, Beric and the Eastwatch survivors, the blue eyes (Tormund page), Ned Umber’s body in the hall, the horses to outpace the slow wights, Ned rising and Beric burning him. Chapter 344 only orders it.',
    },
    '69:344': {
      source: EPISODE_69,
      note: 'Show: the Eddison Tollett page, season 8 (GOT802): the arrival, the warm welcome from Sam and Jon, his news of Tormund and Beric at Last Hearth and of the dead within hours; on the walls with Jon and Sam, his joke about Sam’s White Walker and woman as a sign of the end, the fallen brothers, and the last survivor burning the others; the Reunions synopsis of the episode page for the arrival. Chapter 344 only orders it.',
    },
    // The Long Night (#2772).
    '70:344': {
      source: EPISODE_70,
      note: 'Show: the episode page’s synopsis (GOT803), with the Eddison Tollett and Wight pages: Edd in the left flank with Sam among the infantry, the Dothraki lost, the fighting and the retreat toward the castle, Sam saved from a wight, Edd stabbed in the back and killed in front of Sam, and his body raised with the other fallen. His deceased step is at 70. Chapter 344 only orders it (#852).',
    },
  },
  'lyanna-mormont': {
    '61:344': {
      source: EPISODE_61,
      note: 'Show: the At Winterfell synopsis (GOT701): Jon ordering men and boys from 10 to 60, and women and girls as well, trained; Robett Glover balking at arming his young granddaughter; Lyanna volunteering, with every girl on Bear Island trained alongside the boys, and the older lords agreeing. The Lyanna Mormont page (season 7) has her refuse to sit by her fire knitting while men fight, and Glover withdraw his complaint. No book tells the season, so 344 orders it.',
    },
    '62:344': {
      source: EPISODE_62,
      note: 'Show: the At Winterfell synopsis (GOT702): Jon announcing to the lords that he will sail to Dragonstone to meet Daenerys, Lyanna urging the King in the North to stay at home, Jon’s answer that the fight against the White Walkers needs Daenerys’s aid if the North is to be saved, and Sansa left to rule. The Lyanna Mormont page (season 7) has her say that with winter here the North needs its king. No book tells the season, so 344 orders it.',
    },
    // Winterfell before the battle (#2771).
    '68:344': {
      source: EPISODE_68,
      note: 'Show: the At Winterfell synopsis (GOT801) and the Lyanna Mormont page, season 8: her distrustful look at Daenerys in the courtyard; in the great hall her anger, for many lords, at Jon bending the knee after they named him King in the North, her questioning of what he is now, Jon’s answer that he promised to protect the North and needs allies, and her sitting down. Chapter 344 only orders it.',
    },
    '69:344': {
      source: EPISODE_69,
      note: 'Show: the Night gathers synopsis (GOT802) and the Lyanna Mormont page, season 8: the argument with Jorah in the courtyard, his plea that she stay in the crypts with the women and children as the future of House Mormont, her refusal and wish to fight, his yielding, her good-luck wish and her leading her men away. Chapter 344 only orders it.',
    },
    // The Long Night (#2772).
    '70:344': {
      source: EPISODE_70,
      note: 'Show: the episode page’s siege synopsis (GOT803), with the Lyanna Mormont, Wight and Battle of Winterfell pages: Lyanna in command of the main courtyard, the wight giant breaking the gate and knocking her aside, her charge with a dragonglass blade, the giant crushing her in its hand, her stab to its eye and its fall, her death from her wounds, and her rising as a wight when the Night King raises the fallen. Her deceased step is at 70. Chapter 344 only orders it (#852).',
    },
  },
  'yohn-royce': {
    '61:344': {
      source: EPISODE_61,
      note: 'Show: the At Winterfell synopsis (GOT701): Yohn Royce opining that Last Hearth and Karhold should be demolished for their lords’ treachery, Sansa answering that the castles committed no crimes and urging Jon to strip the Umbers and Karstarks of them, Jon refusing to punish the children, and Ned Umber and Alys Karstark (left unnamed) kneeling to reaffirm their loyalty. The Ned Umber page (season 7) has Sansa suggest giving Last Hearth to an ally of Jon. No book tells the season, so 344 orders it.',
    },
    '62:344': {
      source: EPISODE_62,
      note: 'Show: the At Winterfell synopsis (GOT702): Jon’s announcement in the main hall that he will go to Dragonstone to meet Daenerys, Royce and Glover voicing that a Targaryen cannot be trusted, citing the atrocities of Daenerys’s father, and Jon leaving Sansa to rule. No book tells the season, so 344 orders it.',
    },
    '65:344': {
      source: EPISODE_65,
      note: 'Show: the At Winterfell synopsis (GOT705): Sansa presiding over the northern lords, Glover and Royce saying that the King in the North should stay in the north, implying that they chose the wrong ruler and that she take over in Jon’s absence, and Sansa insisting that Jon is their true ruler and she his regent. No book tells the season, so 344 orders it.',
    },
    '67:344': {
      source: EPISODE_67,
      note: 'Show: the At Winterfell synopsis (GOT707): Royce among the lords in the great hall lined with Stark and Arryn men, Sansa’s charges against Petyr, the murder of Lysa first among them, Petyr demanding that Lord Royce take him, the Lord Protector of the Vale, to safety, Royce’s “I think not”, Petyr on his knees, Sansa’s sentence, Arya slitting his throat, and the Vale and northern men watching. The Yohn Royce page (season 7) has him watch the execution. No book tells the season, so 344 orders it.',
    },
    // Winterfell before the battle (#2771).
    '68:344': {
      source: EPISODE_68,
      note: 'Show: the Yohn Royce page, season 8 (GOT801): present in the courtyard at Jon’s return, in the great hall giving Daenerys an icy, judgemental look with Lyanna Mormont, and greeting the young Karstark lady when her house arrives, with an offer to show her to her rooms. The lady is left unnamed: her record is the books’ alone. Chapter 344 only orders it.',
    },
    '69:344': {
      source: EPISODE_69,
      note: 'Show: the Yohn Royce page, season 8 (GOT802): at Jaime’s trial among the northern lords, his advice to Sansa to seal the gates once the infantry are out on the field, her wish to keep them open for refugees, his bow and hostile look at Daenerys as he leaves, the war council; The princess and the queen synopsis of the episode page for the library scene. Chapter 344 only orders it.',
    },
    // The aftermath (#2775).
    '73:344': {
      source: EPISODE_73,
      note: 'Show: the synopsis (GOT806), with the Yohn Royce and Great Council in the Dragonpit pages: Lord Royce arriving with Robin, his remark that there is no king or queen to judge Jon, the mockery of Sam’s idea with Edmure (horses and dogs), his assent to Bran. He has no step at 73. Chapter 344 only orders it.',
    },
  },
  'robett-glover': {
    '61:344': {
      source: EPISODE_61,
      note: 'Show: the At Winterfell synopsis (GOT701): Jon’s order that women and girls train too, Robett Glover balking at arming his young granddaughter, Lyanna Mormont’s answer that every girl on Bear Island will be trained. The Robett Glover page (season 7) has him come round after Lyanna speaks and support Jon’s pardon of Alys Karstark (left unnamed) and Ned Umber. No book tells the season, so 344 orders it.',
    },
    '62:344': {
      source: EPISODE_62,
      note: 'Show: the At Winterfell synopsis (GOT702): Jon telling the lords that Sam’s letter reveals dragonglass beneath Dragonstone and that he will travel there to meet Daenerys, Royce and Glover saying that a Targaryen cannot be trusted, and Sansa left to rule the North in Jon’s absence. No book tells the season, so 344 orders it.',
    },
    '65:344': {
      source: EPISODE_65,
      note: 'Show: the At Winterfell synopsis (GOT705): Arya watching Sansa preside over the council, Glover and Royce saying that the King in the North should stay in the north and implying that she take over, Sansa insisting that Jon is their true ruler and she his regent; Arya’s view that she should not let the lords insult Jon. No book tells the season, so 344 orders it.',
    },
  },
  'wolkan': {
    '61:344': {
      source: EPISODE_61,
      note: 'Show: the At Winterfell synopsis (GOT701): Maester Wolkan delivering Cersei’s message demanding that they submit to her authority, Jon preoccupied with the Night King and Sansa warning him not to underestimate her. The Wolkan page (season 7) has him now serving House Stark; his role step at 61 makes him Winterfell’s maester under Jon. No book tells the season, so 344 orders it.',
    },
    '62:344': {
      source: EPISODE_62,
      note: 'Show: the At Winterfell synopsis (GOT702): Maester Wolkan bringing Jon a message from Sam at the Citadel, Jon gathering the lords in the main hall, the vein of dragonglass beneath Dragonstone, Jon’s decision to sail to Dragonstone to meet Daenerys, and Sansa appointed to rule the North in his absence. No book tells the season, so 344 orders it.',
    },
    '63:344': {
      source: EPISODE_63,
      note: 'Show: the At Winterfell synopsis (GOT703): Sansa and Petyr learning from Wolkan of about 4,000 bushels of wheat, not enough for the winter, and the granaries. The Wolkan page (season 7) has him agree that there is not enough food and promise to consult Maester Luwin’s notes on the longest winter of the past century. No book tells the season, so 344 orders it.',
    },
    '64:344': {
      source: EPISODE_64,
      note: 'Show: the Wolkan page, season 7 (GOT704): Wolkan builds a wheelchair for the returned Bran so that he can move around Winterfell more easily, and Meera asks about it and calls it a good idea. The At Winterfell synopsis (GOT704) has Meera notice the new wheelchair and Bran explain that Maester Wolkan built it for him. No book tells the season, so 344 orders it.',
    },
    '65:344': {
      source: EPISODE_65,
      note: 'Show: the At Winterfell synopsis (GOT705): Bran, back from warging into the ravens and seeing the army of the dead, telling Wolkan that they need to send ravens at once; Petyr at his quarters asking Wolkan whether this is the only copy and Wolkan assuring him, Arya eavesdropping, and the scroll she finds in Petyr’s chamber, Sansa’s old letter to Robb. No book tells the season, so 344 orders it.',
    },
    '66:344': {
      source: EPISODE_66,
      note: 'Show: the At Winterfell synopsis (GOT706): the following morning Wolkan informing Sansa of a letter from Cersei, Sansa sending Brienne as her representative, Brienne’s warning about Petyr and Sansa’s insistence that she can take care of herself. Brienne’s role step at 66 sends her to King’s Landing. No book tells the season, so 344 orders it.',
    },
    // Winterfell before the battle (#2771).
    '69:344': {
      source: EPISODE_69,
      note: 'Show: the The princess and the queen synopsis (GOT802) and the Wolkan page, season 8: his interruption of Daenerys and Sansa after her question about the North, the news that Theon has arrived, Theon in the great hall and Sansa’s embrace. Chapter 344 only orders it.',
    },
    // The aftermath (#2775).
    '73:344': {
      source: EPISODE_73,
      note: 'Show: the synopsis (GOT806), its last section, with the Wolkan page: after Daenerys is killed and Bran chosen to rule, Maester Wolkan places the crown of the Queen in the North on Sansa at Winterfell. The Dragonpit beats (Bran chosen, the North made independent at her demand) are told as in Sansa’s and Bran’s 73 stories. His role step at 73 is Maester of Winterfell serving Queen Sansa. Chapter 344 only orders it.',
    },
  },
  'ned-umber': {
    '61:344': {
      source: EPISODE_61,
      note: 'Show: the At Winterfell synopsis (GOT701): the council, the Umbers and Karstarks who fought alongside the Boltons, Sansa’s proposal, Jon refusing to punish children for their fathers’ crimes, Ned Umber and Alys Karstark (left unnamed: her record is the books’, and her name is said in narration only) summoned, terrified, asked to reaffirm their loyalty and kneeling. The Ned Umber page (season 7) for Sansa suggesting Last Hearth go to an ally of Jon, his fear, the two swearing fealty, and his keeping Last Hearth. His record opens at 61. No book tells the season, so 344 orders it.',
    },
    // Winterfell before the battle (#2771).
    '68:344': {
      source: EPISODE_68,
      note: 'Show: the Ned Umber page, season 8 (GOT801): among the lords at the arrival, in the great hall sent by Sansa back to Last Hearth (nearest the breach) to gather his people, his awkward request for horses and wagons, granted; found pinned in a spiral of limbs with a knife in his hand, rising as a wight at Tormund, destroyed by Beric’s flaming sword; the At Last Hearth synopsis of the episode page for the discovery. Chapter 344 only orders it; his status step at 68 makes him deceased.',
    },
  },
  // Oldtown and the Citadel (#2768).
  'samwell-tarly': {
    '61:344': {
      source: EPISODE_61,
      note: 'Show: the Oldtown synopsis of the episode page (GOT701): Sam’s menial work (serving the maesters’ meals, emptying chamber pots, shelving books), helping an archmaester dissect a corpse, asking for the restricted section after what he saw in the North, the archmaester accepting the claim of the dead but holding that the Wall will stand, Sam sent back to work, the stolen key, the book showing far more dragonglass on Dragonstone than Stannis had said, the letter to Jon, and the greyscale-covered arm from a cell asking whether the Dragon Queen has arrived, Sam not knowing. The Weyland page names the body (the archmaester names him over it). The archmaester, Ebrose, is filed only at 73, so he stays unnamed; the patient, Jorah, is unnamed until he names himself at 62, as the synopsis calls him only a shadowy figure. No book tells the season, so 344 orders it.',
    },
    '62:344': {
      source: EPISODE_62,
      note: 'Show: the Oldtown synopsis (GOT702) and the Samwell Tarly page, season 7: the archmaester and Sam examining the patient, greyscale spread to the torso, beyond saving, one more day; Sam’s offer to write to the family and the patient naming himself Jorah Mormont, his family long since forgetting him (the Samwell Tarly page); Pylos’s treatment, refused because Pylos caught the disease and died and the procedure was forbidden; Sam going to Jorah after dark, his service in the Night’s Watch under Jeor Mormont, the rum, the leather strip to bite, cutting away the infected skin. The archmaester stays unnamed (filed at 73). The story names no Pylos: Archmaester Pylos has no record, and the archive’s Pylos is Dragonstone’s maester, alive in Davos’s stories, so the story says another archmaester (chronicle verifier, #2768). Left out: the Stone Men custom, the six months, the lecture on writing history. No book tells the season, so 344 orders it.',
    },
    '63:344': {
      source: EPISODE_63,
      note: 'Show: the Oldtown synopsis (GOT703) and the Samwell Tarly page, season 7: the archmaester finding Jorah’s infection no longer active, Jorah crediting rest and the climate, the archmaester realizing at once that Sam treated him and summoning Sam for the evening; Jorah returning to Daenerys, thanking Sam, Sam’s answer about Jeor Mormont, the handshake; the evening rebuke for the risk of infecting the Citadel, the praise of a very difficult operation, Sam’s answer that he read the books and followed the instructions, and the reward of copying old manuscripts and scrolls, and not being expelled. The archmaester stays unnamed (filed at 73). No book tells the season, so 344 orders it.',
    },
    '65:344': {
      source: EPISODE_65,
      note: 'Show: the Oldtown synopsis (GOT705) and the Samwell Tarly and Gilly pages, season 7: Sam at the Conclave as the maesters read Bran’s message about the army of the dead, Sam vouching for Bran (the Samwell Tarly page: he let Bran beyond the Wall), urging them to warn the people, a maester mocking him, the archmaester suggesting the message could be Daenerys’s disinformation, the agreement to write to Winterfell; that night Gilly reading the High Septon’s diary and Sam paying no attention, his leaving with Gilly and her son, dozens of forbidden books taken (the Gilly page), giving up his studies. Left out on purpose (#2763, Jon’s parentage is not told in season 7): what the diary entry says; Gilly’s own story gives it only as a prince’s annulment and a new marriage in Dorne. Left out too: the archmaesters’ talk of Randyll and Dickon after Sam leaves, which Sam does not hear. No book tells the season, so 344 orders it.',
    },
    '67:344': {
      source: EPISODE_67,
      note: 'Show: the Winterfell synopsis (GOT707) and the Samwell Tarly page, season 7: Sam and Gilly arriving at Winterfell, Sam calling on Bran on hearing he is back, their meeting at the Nightfort years earlier (the Samwell Tarly page: years before, Sam got Bran and the Reeds through the Wall), Bran glad but surprised to see him, Sam wanting to be of use to Jon in the fight with the Night King. Left out on purpose (#2763): everything Bran and Sam then say about Jon’s parents, the annulment and the vision of the wedding. No book tells the season, so 344 orders it.',
    },
    // Winterfell before the battle (#2771).
    '68:344': {
      source: EPISODE_68,
      note: 'Show: the At Winterfell synopsis (GOT801) and the Samwell Tarly page, season 8: Daenerys and Jorah in the library, thanks for the greyscale cure, his request for a pardon for the Citadel’s books and the family sword, the executions of Randyll and then Dickon, his tearful exit; Bran in the courtyard saying that Sam must tell Jon; the crypts: Rhaegar and Lyanna as Jon’s parents, Jon the rightful heir, Jon’s refusal to believe Eddard lied. Chapter 344 only orders it.',
    },
    '69:344': {
      source: EPISODE_69,
      note: 'Show: the Samwell Tarly page, season 8 (GOT802): welcoming Edd, Beric and Tormund with Jon, the dead before the next sunrise; his question at the council, volunteering against Jon’s advice; overhearing Jorah and Lyanna Mormont, Heartsbane given to Jorah in honour of Jeor, more a father to him than his own; the Night gathers synopsis for the council, the sword and the bed with Gilly and little Sam. Chapter 344 only orders it.',
    },
    // The Long Night (#2772).
    '70:344': {
      source: EPISODE_70,
      note: 'Show: the episode page’s synopsis (GOT803), with the Samwell Tarly, Eddison Tollett and Heartsbane pages: the two dragonglass daggers, Sam in the left flank, Edd’s rescue in the retreat and his death in front of Sam, Jorah saving Sam with Heartsbane, which Sam lent him, Sam’s tears inside the walls as the dead gain ground, and his survival when the Night King dies. Edd’s and Jorah’s deceased steps are at 70. Chapter 344 only orders it (#852).',
    },
    // The road south (#2774).
    '71:344': {
      source: EPISODE_71,
      note: 'Show: the synopsis and the Samwell Tarly page, season 8 (GOT804): Sam lighting Edd’s pyre, the feast, the farewell in the courtyard with Tormund and Gilly, Gilly’s pregnancy and the name Jon for a boy, the long embrace and their words on friendship, Jon riding out. Edd’s death saving Sam is the Long Night’s (70). Chapter 344 only orders it.',
    },
    // The aftermath (#2775).
    '73:344': {
      source: EPISODE_73,
      note: 'Show: the synopsis (GOT806), with the Samwell Tarly, Great Council in the Dragonpit and A Song of Ice and Fire (Ebrose) pages: his proposal that the whole realm vote, the laughter and the jibe by Edmure and Yohn about horses and dogs, his aye as the first; as Grand Maester, the history by Ebrose of the wars since Robert’s death, the title he helped with, Tyrion’s absence from it; his report on Drogon flying east toward Volantis. His role step at 73 is Grand Maester; his cards on Ebrose and Bran agree. The book’s title stays out, as on Ebrose’s log. Chapter 344 only orders it.',
    },
  },
  'gilly': {
    '61:344': {
      source: EPISODE_61,
      note: 'Show: the Oldtown synopsis (GOT701) and the Gilly page, season 7: Gilly entertaining her son, now a toddler, while Sam studies books from the restricted section, her question about the book, the Long Night, Stannis’s word that dragonglass could be found on Dragonstone, the book showing a mountain of it, and Sam preparing a letter to Jon. The son has no record and stays unnamed. No book tells the season, so 344 orders it.',
    },
    '65:344': {
      source: EPISODE_65,
      note: 'Show: the Oldtown synopsis (GOT705) and the Gilly page, season 7: Gilly reading the High Septon’s diary aloud, proudly giving the facts it records (the steps of the Citadel, the windows of the Great Sept of Baelor), the annulment for a prince so that he could marry again in Dorne, Sam too frustrated with the maesters to pay attention; Gilly and her son waiting in a wagon in the Citadel’s courtyard, her question whether he is sure he wants to give up his studies, and the ride into the night. Left out on purpose (#2763, Jon’s parentage is not told in season 7): the prince’s name (“Prince Ragger”, the card giSam65 quotes it) and any word on the bride; the High Septon’s name, Maynard, which is also a One Piece record’s name. No book tells the season, so 344 orders it.',
    },
    // Winterfell before the battle (#2771).
    '69:344': {
      source: EPISODE_69,
      note: 'Show: the Gilly page, season 8 (GOT802): the food stalls for the northerners seeking sanctuary, the girl who wants to fight rather than go to the crypts, Gilly’s praise and her point that the crypts need protectors, the girl agreeing; lying with Sam and her little boy while they wait for the dead; the Davos Seaworth page for the girl speaking to Davos. The girl is named only in subtitles (Teela page), so she stays unnamed. Chapter 344 only orders it.',
    },
    // The Long Night (#2772).
    '70:344': {
      source: EPISODE_70,
      note: 'Show: the episode page’s synopsis (GOT803), with the Gilly and Sam (her son) pages: Gilly and little Sam among those in the crypts, the Night King’s raising of the dead reaching the Stark tombs, the flight from the risen dead, and their survival and return above ground when Arya kills the Night King. Her son has no record, so he stays unnamed. Chapter 344 only orders it (#852).',
    },
    // The road south (#2774).
    '71:344': {
      source: EPISODE_71,
      note: 'Show: the synopsis and the Gilly page, season 8 (GOT804): the farewell in the courtyard, the hug that shows Jon she is pregnant by Sam, the name Jon if it is a boy, Jon’s hope for a girl, Gilly watching him ride out with Sam, Tormund and Ghost. Chapter 344 only orders it.',
    },
  },
  'jorah-mormont': {
    '61:344': {
      source: EPISODE_61,
      note: 'Show: the Oldtown synopsis of the episode page (GOT701) and the Jorah Mormont page, season 7: Jorah in one of the Citadel’s sick cells, come to Oldtown for a cure, his whole left arm covered in greyscale (the Jorah Mormont page), reaching out as Sam collects empty bowls and asking whether the Dragon Queen has arrived, Sam not knowing, the arm withdrawn. The synopsis calls him only a shadowy figure, and nobody names him until he names himself at 62, so the text says “a man” (coordinator ruling on #2768). No book tells the season, so 344 orders it.',
    },
    '62:344': {
      source: EPISODE_62,
      note: 'Show: the Oldtown synopsis (GOT702) and the Jorah Mormont page, season 7: the archmaester and Sam examining Jorah, greyscale spread to the torso, beyond saving, one more day before being sent to live with the Stone Men (the Jorah Mormont page); Jorah naming himself, no point writing to Lyanna Mormont, House Mormont long since forgetting him (the Jorah Mormont page); that night the farewell note to Daenerys, Sam’s visit, Sam’s service in the Night’s Watch under Jeor Mormont, the forbidden procedure (the Samwell Tarly page: Pylos’s, forbidden), Jorah’s consent, the rum, the leather to bite, the pain, Sam cutting away the infected skin. The archmaester, Ebrose, is filed only at 73 and stays unnamed. Left out: the six months, and the suicide the archmaester implies. No book tells the season, so 344 orders it.',
    },
    '63:344': {
      source: EPISODE_63,
      note: 'Show: the Oldtown synopsis (GOT703) and the Jorah Mormont page, season 7: the archmaester finding the infection no longer active and letting Jorah go, Jorah crediting rest, the archmaester realizing someone (Sam) treated him; Jorah telling Sam he is returning to Daenerys and thanking him for saving him, Sam’s answer about Jeor Mormont, Jorah moved to take the offered handshake, having expected never to touch another person again, and leaving. His arrival on Dragonstone (65) is Beyond the Wall’s (#2769). The archmaester stays unnamed (filed at 73). No book tells the season, so 344 orders it.',
    },
    // Beyond the Wall (#2769), from his return to Daenerys.
    '65:344': {
      source: EPISODE_65,
      note: 'Show: the On Dragonstone and At Eastwatch-by-the-Sea synopses (GOT705), with the Season 7 section of the Jorah Mormont page: the return of a recently-healed Jorah, Daenerys accepting his service and hugging him, Jon having served under Jeor in the Night’s Watch, the plan to bring a wight to Cersei, Jorah volunteering to go north, Daenerys’s quip that farewells ought to be familiar to them by now, leaving with Jon, Davos and Gendry, Thoros recognising Jorah from the Siege of Pyke, and Tormund’s grievance over Jeor hunting the wildlings, with Jorah’s answer. His cure at the Citadel (61–63) is Oldtown’s (#2768). No book tells it; chapter 344 only orders it (#852).',
    },
    '66:344': {
      source: EPISODE_66,
      note: 'Show: the Wight hunt synopsis (GOT706), with the Season 7 section of the Jorah Mormont page: Jon and Jorah on their fathers, Jon offering Longclaw and Jorah refusing it for the shame he brought on his house, Jeor having given it to Jon; Jorah killing the wight bear with a dragonglass dagger as it mauls Thoros; Jorah asking Thoros about his charge at Pyke; Jorah fighting with a pair of dragonglass daggers on the lake; at Eastwatch, Jorah telling Daenerys it is time to leave, Daenerys waiting, and Jon riding in. No book tells it; chapter 344 only orders it (#852).',
    },
    '67:344': {
      source: EPISODE_67,
      note: 'Show: the On Dragonstone synopsis (GOT707), with the Season 7 section of the Jorah Mormont page: Jorah seated beside Daenerys at the Dragonpit and not speaking; at the Painted Table Jorah’s point that the North is not safer for her, anyone remembering Robert’s Rebellion could end her with a single crossbow bolt, his advice to fly to Winterfell, Jon’s case for sailing so the North sees her as an ally, her choice to sail with Jon, and the look Jorah gives her, which she notices and avoids. No book tells it; chapter 344 only orders it (#852).',
    },
    // Winterfell before the battle (#2771).
    '68:344': {
      source: EPISODE_68,
      note: 'Show: the Jorah Mormont page, season 8 (GOT801): his arrival with Daenerys’s army, the library visit to thank Sam for the greyscale cure, the Tarly executions, Jorah looking away from Sam’s sorrow, Sam excusing himself, and the irony that Sam saved Jorah while Daenerys killed his family; the At Winterfell synopsis of the episode page for the library scene. Chapter 344 only orders it.',
    },
    '69:344': {
      source: EPISODE_69,
      note: 'Show: the episode page (GOT802) and the Jorah Mormont page, season 8: Tyrion’s remark after the trial; Jorah vouching for Tyrion (mistakes, learning, her interests at heart, the right choice) and advising her on Sansa; the courtyard argument with Lyanna, the future of House Mormont, his yielding; Heartsbane from Sam and his promise to use it in his father’s memory; riding with the Dothraki scanning the horizon. Chapter 344 only orders it.',
    },
    // The Long Night (#2772).
    '70:344': {
      source: EPISODE_70,
      note: 'Show: the episode page’s synopsis (GOT803), with the Jorah Mormont, Heartsbane and Battle of Winterfell pages: Jorah commanding the Dothraki, Melisandre asking for the arakhs to be raised and lighting them, the charge and his return among the few survivors, Sam saved with the Tarly sword Sam had lent him, Daenerys knocked from Drogon among the wights, Jorah fighting beside her and stabbed many times, and his death in her arms after the wights fall. His deceased step is at 70. Chapter 344 only orders it (#852).',
    },
  },
  // Oldtown and the Citadel end.
  // The war in the south (#2770).
  'hot-pie': {
    '62:344': {
      source: EPISODE_62,
      note: 'Show: the In the Riverlands synopsis (GOT702): Hot Pie serving Arya pie and ale at the Inn at the Crossroads, his question about Brienne, her answer, King’s Landing for the queen, Cersei blowing up the Great Sept of Baelor, why not Winterfell, the Boltons killed by Jon Snow, now King in the North, Arya turning north, no payment from a friend, and his remark that she is pretty for someone he took for a boy. The Hot Pie page (season 7) for the refused coin. No book tells the season, so 344 orders it.',
    },
  },
  'nymeria': {
    '62:344': {
      source: EPISODE_62,
      note: 'Show: the In the Riverlands synopsis (GOT702): Arya setting up camp in a snowy forest, wolves startling her horse, the pack leader silencing them, Nymeria wary at first and then knowing her, Arya going home and asking her to come, Nymeria turning away with the pack. The Arya Stark page (season 7) for Needle drawn; the Nymeria (direwolf) page for her size and for her being the pack’s leader. Her last show story was at 2. No book tells the season, so 344 orders it.',
    },
  },
  'asha-greyjoy': {
    '62:344': {
      source: EPISODE_62,
      note: 'Show: the On Dragonstone and In Blackwater Bay synopses (GOT702): Yara and Ellaria pressing for an immediate assault on King’s Landing, Tyrion’s plan (the Greyjoy fleet to take Ellaria to Sunspear and ferry the Dornish up to the capital), accepted by Daenerys; the drinking and flirting with Ellaria, Theon as her adviser and protector once their uncle is dead, Euron’s Silence ramming her ship and boarding, the fight, Euron capturing her, goading Theon, Theon jumping overboard, her fleet burning. The Yara Greyjoy page (season 7) for the axe duel and the axe at her throat. Her captured status is at 62. No book tells the season, so 344 orders it.',
    },
    '63:344': {
      source: EPISODE_63,
      note: 'Show: the In King’s Landing and On Dragonstone synopses (GOT703): Euron parading Yara, Ellaria and Tyene to the Red Keep, the crowd and the rotting fruit, Cersei accepting the gift and making Euron commander of her fleet; Varys telling Daenerys that Yara, Ellaria and Tyene were captured. The Yara Greyjoy page (season 7) for the chains, Euron’s jibe about a hero’s welcome, and the guards leading her away while Ellaria and Tyene stay with Cersei. No book tells the season, so 344 orders it.',
    },
    // King's Landing (#2773).
    '68:344': {
      source: EPISODE_68,
      note: 'Show: the Yara Greyjoy page, season 8 (GOT801), and the In King’s Landing synopsis: captive on Euron’s flagship, her question why she still lives, his reply about the last of the family and his sneer at Theon’s mutilation, the drink refused and her warning about the losing side; Theon’s night raid while Euron is ashore, the guards shot, the ropes cut, the headbutt for his desertion, the escape; on their ship her plan to win back the home islands as a last refuge for Daenerys, since the dead cannot cross the sea, and her leave for Theon to fight at Winterfell. Theon’s own telling is his 68 story; this is her side (#2773, cast note from #2771). Her role step “freed by her brother Theon” is at 68. Chapter 344 only orders it.',
    },
    // The aftermath (#2775).
    '73:344': {
      source: EPISODE_73,
      note: 'Show: the synopsis (GOT806), with the Yara Greyjoy and Great Council in the Dragonpit pages: Yara among the lords at the Dragonpit, her support for Grey Worm because of her oath to Daenerys, her argument that Daenerys ended a tyrant and that Jon killed her, her demand that the Unsullied put Jon to death, Arya’s threat, Davos calming them, her assent to Bran. Her card on Daenerys at 73 tells the same scene. Her title of Lady of the Iron Islands rests on a script citation, so it stays out. Chapter 344 only orders it.',
    },
  },
  'theon-greyjoy': {
    '62:344': {
      source: EPISODE_62,
      note: 'Show: the In Blackwater Bay synopsis (GOT702) and its Behind the scenes (the corpses on the prow of Yara’s ship): Theon aboard with Yara, Ellaria and the Sand Snakes, Ellaria’s invitation and Yara telling her to leave him be, Euron’s ambush, Euron capturing Yara and goading him, Euron’s men mutilating the wounded and the memory of Ramsay, the jump overboard, the driftwood, the bodies of Obara and Nymeria Sand (her record is the books’ alone, so “Obara’s half-sister”) on the prow, the ship carrying Yara disappearing into the night. The Theon Greyjoy page (season 7) for his fighting first. His role step at 62 makes him a survivor of the attack. No book tells the season, so 344 orders it.',
    },
    '63:344': {
      source: EPISODE_63,
      note: 'Show: the On Dragonstone synopsis (GOT703): Theon fished out of the Narrow Sea near Dragonstone by a ship of Yara’s that survived, the captain (Harrag: pending, so unnamed) asking about Yara, Theon’s lie that he tried to save her, and the captain’s answer that he would not be among them if he had. No book tells the season, so 344 orders it.',
    },
    '64:344': {
      source: EPISODE_64,
      note: 'Show: the On Dragonstone synopsis (GOT704): the lone ironborn ship from Yara’s fleet seen from the causeway, Theon and some of his men landing in a rowboat, his first sight of Jon since Jon left for the Night’s Watch, his question about Sansa, Jon grabbing his coat, saving Sansa as the only reason Jon spares him, Euron holding Yara, Theon come for Daenerys’s help, and Jon telling him she has just left. It agrees with Jon’s and Davos’s stories at 64. No book tells the season, so 344 orders it.',
    },
    '67:344': {
      source: EPISODE_67,
      note: 'Show: the In King’s Landing and On Dragonstone synopses (GOT707): Euron threatening to kill Yara unless Theon yields; Theon and Jon after the meeting, torn between Greyjoy and Stark, Ned more a father than Balon, both a Greyjoy and a Stark, forgiveness for what Jon can forgive, Yara once trying to save him; the ironborn, the captain (Harrag, pending, so unnamed) calling him a coward and beating him, Theon rising again, the kick to the groin that does nothing, the captain beaten into submission, the crew accepting him, the wounds washed in the sea. The Theon Greyjoy page (season 7) for his refusal to Euron. His role step at 67 puts him at the head of her men. Jon’s parentage stays out. No book tells the season, so 344 orders it.',
    },
    // Winterfell before the battle (#2771).
    '68:344': {
      source: EPISODE_68,
      note: 'Show: the In King’s Landing synopsis (GOT801) and the Theon Greyjoy page, season 8: the raid on the Silence while Euron is with Cersei, the guards killed with arrows, Yara untied, her headbutt and embrace, the escape; on their ship her plan to retake the Iron Islands with Euron’s loyalists away, as a fallback for Daenerys, and her leave for Theon to fight at Winterfell. Chapter 344 only orders it; his role steps at 68 and 69 tell the same.',
    },
    '69:344': {
      source: EPISODE_69,
      note: 'Show: the The princess and the queen and Night gathers synopses (GOT802) and the Theon Greyjoy page, season 8: his arrival with ironborn, Yara’s plan to retake the Iron Islands in Daenerys’s name, his plea to fight if Lady Stark will have him, Sansa’s embrace; his pledge at the council to defend Bran in the godswood as atonement for capturing Winterfell; the meal with Sansa in the courtyard. Chapter 344 only orders it.',
    },
    // The Long Night (#2772).
    '70:344': {
      source: EPISODE_70,
      note: 'Show: the episode page’s synopsis (GOT803), its opening, siege and final-confrontation sections, with the Theon Greyjoy, Bran Stark and Night King pages: Theon and the ironborn guarding Bran in the godswood, the lit trench, his attempted apology and Bran’s answer that it all led him home, Bran warging into ravens, the dragonglass arrows and his men killed until he is alone without arrows, the Night King and the White Walkers, Bran calling him a good man and thanking him, the spear charge, the spear broken and Theon impaled with it, and his death. His deceased step is at 70. Chapter 344 only orders it (#852).',
    },
  },
  'ellaria-sand': {
    '62:344': {
      source: EPISODE_62,
      note: 'Show: the On Dragonstone and In Blackwater Bay synopses (GOT702): Ellaria and Yara for an immediate assault, Tyrion on her poisoning of his niece Myrcella, Ellaria not denying it and regretting that Oberyn died for Tyrion’s freedom, Daenerys telling her to respect her Hand, Ellaria and Olenna balking at using their own soldiers, the plan accepted; the ironborn liquor against Dornish wine, the kiss with Yara, Euron’s ambush, Tyene below decks protecting her mother (unnamed: Tyene’s show side opens at 63), both overwhelmed, Ellaria asking to be killed quickly, taken captive. Her captured status is at 62. No book tells the season, so 344 orders it.',
    },
    '63:344': {
      source: EPISODE_63,
      note: 'Show: the In King’s Landing synopsis (GOT703): the parade with Yara and Tyene, the rotting fruit, Ellaria spitting at Cersei’s feet, the cell with both gagged and chained to opposite walls, Cersei recalling Oberyn’s death at Gregor’s hands and Myrcella’s murder, the kiss with the long farewell, Qyburn on when and how surely it kills, Ellaria kept alive to watch, force-fed if need be, the torches. The Ellaria Sand page (season 7) for the Red Keep’s dungeons and the chains too short to reach each other. It agrees with Cersei’s and Qyburn’s stories at 63. No book tells the season, so 344 orders it.',
    },
  },
  'obara-sand': {
    '62:344': {
      source: EPISODE_62,
      note: 'Show: the In Blackwater Bay synopsis (GOT702) and its Behind the scenes (the corpses on the prow of Yara’s ship): the Sand Snakes in their quarters arguing about killing Lannisters, Euron’s ambush, Obara fighting Euron and killed with her own spear, Nymeria Sand strangled with her whip (her record is the books’, so “Obara’s half-sister”), the corpses on the prow seen by Theon from the water. The Obara Sand page (season 7) for the teasing of Tyene (unnamed: her show side opens at 63), a wound to Euron and the disarming. Her deceased status is at 62. No book tells the season, so 344 orders it.',
    },
  },
  'tyene-sand': {
    '63:344': {
      source: EPISODE_63,
      note: 'Show: the In King’s Landing synopsis (GOT703): Tyene paraded with Yara and Ellaria, the rotting fruit, the cell with mother and daughter gagged and chained to opposite walls, Cersei praising her beauty and kissing her with the long farewell, Qyburn confirming a certain death at an uncertain time. The Tyene Sand page (season 7) for taken at sea (GOT702), her defiant stare, the gag removed for the kiss and replaced by Qyburn after she calls for her mother, and the chains too short. Her show side opens at 63 with her deceased status (#2599). No book tells the season, so 344 orders it.',
    },
  },
  'olenna-tyrell': {
    '62:344': {
      source: EPISODE_62,
      note: 'Show: the On Dragonstone synopsis (GOT702): the Painted Table, Daenerys not wishing to be Queen of the Ashes, Olenna’s sarcasm about asking politely, Margaery, loved by the people, dead in the Great Sept that Cersei destroyed, Olenna balking at using her soldiers for the siege, the plan agreed; alone, Daenerys knowing Olenna acts from revenge, her promise of peace, no lasting peace under any Targaryen, outlasting clever men by not listening to them, the lords as sheep, Daenerys a dragon. It agrees with Daenerys’s story at 62. No book tells the season, so 344 orders it.',
    },
    '63:344': {
      source: EPISODE_63,
      note: 'Show: the At Highgarden synopsis (GOT703): Olenna on the balcony as the army of Jaime, Randyll and Bronn approaches, the swift battle, Jaime in her study, Casterly Rock as a set-up with a token garrison and empty stores, Euron’s fleet to destroy the attacking ships, Cersei as a monster who will be Jaime’s end, the whipping, beheading or flaying Jaime talked Cersei out of, the vial in the wine, the promise of no pain, Olenna drinking, her account of Joffrey’s death and her part in it, her wish that Cersei know. Her deceased status is at 63; it agrees with Jaime’s story. No book tells the season, so 344 orders it.',
    },
  },
  'randyll-tarly': {
    '62:344': {
      source: EPISODE_62,
      note: 'Show: the In King’s Landing synopsis (GOT702): Cersei urging the lords of the Reach, Randyll among them, to stay with the Iron Throne, his point about the three dragons, Qyburn’s answer; Jaime’s private offer of the generalship, Randyll unwilling to break fealty to Olenna and wary of the Red Wedding’s house, his oath to the throne, Cersei against Daenerys’s foreign armies, Warden of the South. The Dickon Tarly page (season 7) and the episode’s Behind the scenes for Dickon at court and Jaime calling him Rickard. It agrees with Jaime’s and Cersei’s stories at 62. No book tells the season, so 344 orders it.',
    },
    '63:344': {
      source: EPISODE_63,
      note: 'Show: the At Highgarden synopsis (GOT703): Jaime, Randyll and Bronn leading the army on Highgarden, Olenna on the balcony, the swift battle and the Tyrell soldiers slaughtered. The Randyll Tarly page (season 7) for his siding with the Lannisters, and the Dickon Tarly page for Dickon at his side. His role and affiliation steps at 63 put him in the Lannister army. No book tells the season, so 344 orders it.',
    },
    '64:344': {
      source: EPISODE_64,
      note: 'Show: the In the Reach synopsis (GOT704): Bronn helping Randyll and Dickon seize grain, the army at the river, Randyll urging the wagons across before the army is caught on both banks, the flogging of stragglers and Jaime’s warning first, the Dothraki and Drogon with Daenerys, Jaime and Randyll rallying the lines, the long hold and the break. The Randyll Tarly page (season 7) for the granaries and harvest and for the gold reaching King’s Landing. No book tells the season, so 344 orders it.',
    },
    '65:344': {
      source: EPISODE_65,
      note: 'Show: the In the Reach synopsis (GOT705): the prisoners before Daenerys and Drogon, the choice, most kneeling after Drogon’s roar, Randyll already having a queen, Tyrion on his late pledge to Cersei, “kinslayer” and the foreign invader, the Wall and his answer, Dickon insisting on dying too, Randyll horrified and nodding to Tyrion’s plea, Dickon refusing, the cells refused, the held hands, Drogon’s fire. His deceased status is at 65; it agrees with Daenerys’s and Tyrion’s stories. No book tells the season, so 344 orders it.',
    },
  },
  'dickon-tarly': {
    '62:344': {
      source: EPISODE_62,
      note: 'Show: the In King’s Landing synopsis (GOT702) for Cersei’s audience with the lords of the Reach and Jaime taking Randyll aside; the episode’s Behind the scenes (In King’s Landing) for Jaime calling him Rickard and his answer with his real name; the Dickon Tarly page (season 7) for his place at court beside his father. His record opens at 62 and its summary makes him Randyll’s younger son and Samwell’s brother. No book tells the season, so 344 orders it.',
    },
    '63:344': {
      source: EPISODE_63,
      note: 'Show: the At Highgarden synopsis (GOT703) for the army of Jaime, Randyll and Bronn, Olenna on the balcony and the swift battle; the Dickon Tarly page (season 7, citing the episode) for his following his father to the Lannisters and marching at his side, the Sack of Highgarden page for the Tarlys among its leaders, and the episode’s cast list (Tom Hopper as Dickon Tarly). His affiliation step at 63 puts him with Cersei. No book tells the season, so 344 orders it.',
    },
    '64:344': {
      source: EPISODE_64,
      note: 'Show: the In the Reach synopsis (GOT704): Bronn helping Randyll and Dickon seize grain, Jaime asking about his first battle, glorious and then conflicted, the men he knew and hunted with, the blame on Olenna, the smell and Bronn’s jibe, the Dothraki and Drogon, the Dothraki whom Dickon stabs from behind to save Jaime. The Dickon Tarly page (season 7) for “Rickon” and for his horror at the burning men. It agrees with Jaime’s and Bronn’s stories at 64. No book tells the season, so 344 orders it.',
    },
    '65:344': {
      source: EPISODE_65,
      note: 'Show: the In the Reach synopsis (GOT705): the prisoners before Daenerys with Drogon behind her, bend the knee or die, most kneeling at the roar, Randyll refusing, Dickon insisting he must be killed too, Randyll trying to silence him, Tyrion calling Dickon the future of House Tarly, Randyll’s nod, Dickon refusing, the cells refused, the held hands, Drogon burning both. His deceased status is at 65. No book tells the season, so 344 orders it.',
    },
  },
  // Beyond the Wall (#2769).
  'sandor-clegane': {
    '61:344': {
      source: EPISODE_61,
      note: 'Show: the In the Riverlands synopsis (GOT701), with the Season 7 section of the Sandor Clegane page: riding north with the Brotherhood, Sandor recognising the farmhouse of the farmer and Sally and calling it unsafe, Beric ordering camp, the bodies (the father apparently killed his daughter and himself rather than starve), Sandor asking why Beric keeps being resurrected and Beric not knowing, Thoros making him look into the fire, the vision (the Wall, a castle on the coast at the Wall’s end, an arrowhead-shaped peak, the dead marching), the burial with Thoros, the forgotten prayer, and the dead deserving better. Sally is a record (#2601). No book tells it; chapter 344 only orders it (#852).',
    },
    '65:344': {
      source: EPISODE_65,
      note: 'Show: the At Eastwatch-by-the-Sea synopsis (GOT705), with the Season 7 section of the Sandor Clegane page: Sandor and the Brotherhood apprehended by the wildlings and held in the ice cells, Jon recognising Sandor from his visit to Winterfell, Beric’s speech about R’hllor uniting them cut short by a bored Sandor asking Jon whether the prisoners may come along, Jon answering that breathing puts them all on one side, and the party leaving Eastwatch. No book tells it; chapter 344 only orders it (#852).',
    },
    '66:344': {
      source: EPISODE_66,
      note: 'Show: the Wight hunt synopsis (GOT706), with the Season 7 section of the Sandor Clegane page: Sandor telling Gendry to stop complaining, shooting down Tormund’s hopes about Brienne, freezing at the burning bear while Thoros is mauled protecting him, recognising the mountain of his vision, helping bind the wight, throwing rocks until one skids across the refrozen ice, saving Tormund from being dragged under, loading the wight into the boat at Eastwatch, and answering Beric’s “we will meet again” that he hopes not. No book tells it; chapter 344 only orders it (#852).',
    },
    '67:344': {
      source: EPISODE_67,
      note: 'Show: the In King’s Landing synopsis (GOT707), with the Season 7 section of the Sandor Clegane page: Sandor checking the wight below decks, Brienne telling him Arya no longer needs looking out for (which amuses him), Sandor facing Gregor and promising he still intends to end him, bringing the crate, kicking it over, the wight charging Cersei, Sandor pulling it back on its chain, slicing it in half and cutting off a hand, and Jon using that hand and a torch to show fire stops them. No book tells it; chapter 344 only orders it (#852).',
    },
    // Winterfell before the battle (#2771).
    '68:344': {
      source: EPISODE_68,
      note: 'Show: the Sandor Clegane page, season 8 (GOT801): his arrival with the Unsullied army, the dragonglass axe at the forge, his snide remark to Gendry cut off by Arya, her having left him for dead, his recognition of how ruthless she has become and that it is why she lives; the At Winterfell synopsis for the surprise, the exchanged insults and his departure on good terms. Chapter 344 only orders it.',
    },
    '69:344': {
      source: EPISODE_69,
      note: 'Show: the Sandor Clegane page, season 8 (GOT802): drinking alone on the walls, Arya’s question about fighting for a cause, his having fought for her once, Beric’s sermon on the Lord of Light, the threat to throw him off, Arya leaving, the Hound and Beric drinking on; the Night gathers synopsis for the same scene. Chapter 344 only orders it.',
    },
    // The Long Night (#2772).
    '70:344': {
      source: EPISODE_70,
      note: 'Show: the episode page’s synopsis (GOT803), with the Sandor Clegane, Beric Dondarrion and Arya Stark pages: Sandor in the infantry, the retreat, his fear of fire when the trench burns and his words to Beric about death, Beric pointing out Arya, the rescue of Arya in the corridors, Arya carried off as Beric falls, Beric’s death in the great hall, Sandor left there with Melisandre, and his sight of her leaving after the battle. Beric’s deceased step is at 70. Chapter 344 only orders it (#852).',
    },
    // King's Landing (#2773).
    '71:344': {
      source: EPISODE_71,
      note: 'Show: the At the Winterfell feast and Departing Winterfell synopses (GOT804) and the Sandor Clegane page, season 8: drinking alone at the feast, Tormund’s complaint about Brienne and his exit with the serving girls, the girl Sandor waves off, Sansa at his table for the first time since the Blackwater and his offer to smuggle her out, his view that she would have escaped what came after, her answer that it hardened her, her account of Ramsay’s end by hounds and his laughter, the ride down the Kingsroad, Arya joining him, the business each has in the south (his brother, her queen), and neither planning a return. His role step “Gone south to settle things with his brother Gregor” is at 71. Chapter 344 only orders it.',
    },
    '72:344': {
      source: EPISODE_72,
      note: 'Show: the Sandor Clegane and Arya Stark pages, season 8 (GOT805), and the In King’s Landing synopsis: the northern camp and the guard who lets them pass, their way into the Red Keep with the refugees, Sandor’s plea amid the falling stone (Cersei is doomed, his life spent on vengeance, Arya should go home), her thanks and the first use of his name, the Queensguard killed, Gregor killing Qyburn and letting Cersei go, the duel with Gregor (helmet off, a wound that does nothing, the choking and the gouging, the dagger through the left eye), and the leap through the broken wall into the fire. His deceased step and Gregor’s are at 72. Chapter 344 only orders it.',
    },
  },
  'beric-dondarrion': {
    '61:344': {
      source: EPISODE_61,
      note: 'Show: the In the Riverlands synopsis (GOT701), with the Season 7 section of the Beric Dondarrion page: Beric dismissing Sandor’s unease and ordering camp at the farmhouse, the dead farmer and daughter, Sandor recalling Beric at a tournament and asking why he keeps being resurrected with nothing special about him, Beric not knowing what the Lord of Light wants, Sandor on divine justice (Beric should be dead in their places), Thoros’s fire and Sandor’s vision, and Beric asking Sandor whether he now believes they are here for a reason. No book tells it; chapter 344 only orders it (#852).',
    },
    '65:344': {
      source: EPISODE_65,
      note: 'Show: the At Eastwatch-by-the-Sea synopsis (GOT705), with the Season 7 section of the Beric Dondarrion page: Beric, Thoros and Sandor captured by Tormund’s wildlings and held in the ice cells, Jon arriving with Jorah, Tormund and Gendry, Gendry’s anger at being sold to Melisandre, Beric’s claim that R’hllor had united them (Sandor page), Jon deciding they are on the same side and freeing them, and the three joining the party north to capture a wight. No book tells it; chapter 344 only orders it (#852).',
    },
    '66:344': {
      source: EPISODE_66,
      note: 'Show: the Wight hunt synopsis (GOT706), with the Season 7 section of the Beric Dondarrion page: Eddard sending Beric after the Mountain, both men resurrected, the Lord of Light wanting them alive to fight death, the enemy that always wins; Beric setting the bear alight, the burning beast still attacking, Thoros mauled as he shields Sandor until Jorah kills it, and Beric cauterising Thoros’s wounds with his flaming sword; at morning the prayer over Thoros, dead in the night, and his burning; Beric proposing to kill the Night King, Jon refusing it as too dangerous, and Sandor reminding Beric that without his priest this is his last life. No book tells it; chapter 344 only orders it (#852).',
    },
    '67:344': {
      source: EPISODE_67,
      note: 'Show: the At the Wall synopsis (GOT707), with the Season 7 section of the Beric Dondarrion page: Beric remaining at Eastwatch with Tormund, the two atop the Wall seeing the dead leave the Haunted Forest and halt, the Night King arriving on the undead Viserion, blue fire on the scouting platforms and then the Wall, Beric and Tormund running, and the eastern end collapsing into the sea, then the dead streaming through the breach. Their fate after the fall is not told here. No book tells it; chapter 344 only orders it (#852).',
    },
    // Winterfell before the battle (#2771).
    '68:344': {
      source: EPISODE_68,
      note: 'Show: the At Last Hearth synopsis (GOT801) and the Beric Dondarrion page, season 8: the ride to Last Hearth with Tormund and the Eastwatch survivors, the massacre without corpses, the near attack on Edd’s Night’s Watch men, Ned Umber pinned in a spiral of limbs, his reading of it as the Night King’s message, the plan to reach Winterfell, the wight’s scream and lunge at Tormund, his flaming sword setting the body and the spiral alight. Chapter 344 only orders it.',
    },
    '69:344': {
      source: EPISODE_69,
      note: 'Show: the Reunions and Night gathers synopses (GOT802): the horn, Edd, Beric and the Night’s Watch dismounting, Last Hearth fallen and the dead before daybreak; on the walkway with Arya and the Hound, the sermon on the Lord of Light and the final battle of light and darkness, the Hound’s threat, Arya leaving; the Sandor Clegane page for Beric staying to drink. Chapter 344 only orders it.',
    },
    // The Long Night (#2772).
    '70:344': {
      source: EPISODE_70,
      note: 'Show: the episode page’s synopsis (GOT803), with the Beric Dondarrion, Arya Stark and Sandor Clegane pages: Beric beside the Hound on the walls, Sandor frozen by the fire and saying death cannot be beaten, Beric pointing to Arya, the search through the castle, the flaming sword thrown into the wight on top of Arya, the leg wound, the many stab wounds as he holds the wights off, his death in the great hall, and Melisandre telling Arya his purpose is fulfilled. His book story at 70/268 is the books’ alone; for a show reader his deceased step is at 70. Chapter 344 only orders it (#852).',
    },
  },
  'thoros-of-myr': {
    '61:344': {
      source: EPISODE_61,
      note: 'Show: the In the Riverlands synopsis (GOT701), with the Season 7 section of the Thoros page: the farmhouse Sandor had stopped at, the dead farmer and daughter, Thoros telling Sandor (who fears flames) to look into the fire since only the flames reveal what R’hllor means him to see, the vision of the Wall, the castle by the sea and the dead, Thoros finding Sandor burying the bodies, deducing that he knew them, Sandor denying it, the two burying them together, and the forgotten verse of the Seven. No book tells it; chapter 344 only orders it (#852).',
    },
    '65:344': {
      source: EPISODE_65,
      note: 'Show: the At Eastwatch-by-the-Sea synopsis (GOT705), with the Season 7 section of the Thoros page: Thoros held in the ice cells with Beric and Sandor, Jon arriving with Jorah, Tormund and Gendry, Gendry’s distrust of Thoros, whose Brotherhood sold Gendry to Melisandre, Thoros surprised to see Jorah, an old comrade from the Siege of Pyke, differences set aside, the prisoners freed, and the party leaving to capture a wight. No book tells it; chapter 344 only orders it (#852).',
    },
    '66:344': {
      source: EPISODE_66,
      note: 'Show: the Wight hunt synopsis (GOT706), with the Season 7 section of the Thoros page: Thoros asking Gendry whether he is still upset about being sold, offering him a drink; the wight bear in the snowstorm, Thoros stepping between the bear and Sandor, who is frozen by the flames, mauled until Jorah kills it; Beric cauterising his wounds; Thoros admitting to Jorah that he was too drunk at Pyke to remember his charge; and Thoros dying of his wounds in the night on the lake, his body burned by Beric. No book tells it; chapter 344 only orders it (#852).',
    },
  },
  'gendry': {
    '65:344': {
      source: EPISODE_65,
      note: 'Show: the In King’s Landing and On Dragonstone synopses (GOT705), with the Season 7 section of the Gendry Baratheon page: Davos finding Gendry at a forge on the Street of Steel, Gendry unhappy in the service of his father’s killers and ready for the moment, taking his war hammer instead of a sword, the two gold cloaks recognising Tyrion and Gendry killing them with the hammer, Gendry at once telling Jon he is Robert Baratheon’s bastard and volunteering to go north, and at Eastwatch warning Jon not to trust the Brotherhood, who sold him to Melisandre. No book tells it; chapter 344 only orders it (#852).',
    },
    '66:344': {
      source: EPISODE_66,
      note: 'Show: the Wight hunt synopsis (GOT706), with the Season 7 section of the Gendry Baratheon page: Gendry, who has never seen snow, asking Tormund about life as a wildling, telling Thoros he is still angry about being sold to Melisandre and accepting a drink, taking down wights with his hammer in the ambush, Jon sending him back to Eastwatch as the fastest, the hammer left with Tormund, and Gendry collapsing at Eastwatch’s gates and telling Davos to prepare a raven for Daenerys. No book tells it; chapter 344 only orders it (#852).',
    },
    // Winterfell before the battle (#2771).
    '68:344': {
      source: EPISODE_68,
      note: 'Show: the Gendry Baratheon page, season 8 (GOT801): his journey north, the forge, the double-bladed dragonglass axe for the Hound and the Hound’s lack of interest in how hard it was to make, Arya defending him, their banter, the drawing of her weapon and his sceptical agreement; the Arya Stark page for the Valyrian steel dagger and his joke about highborn girls; the At Winterfell synopsis for his being flustered at how she has grown. Chapter 344 only orders it.',
    },
    '69:344': {
      source: EPISODE_69,
      note: 'Show: the Reunions and Night gathers synopses (GOT802) and the Gendry Baratheon page, season 8: the tireless forge work, Arya’s demand and her question about the dead, his warning, the three dragonglass daggers thrown into one spot; the quarterstaff with dragonglass blades delivered at archery practice, Melisandre and the leech ritual, Robert’s bastard, Arya’s wish to know physical love before dying, the night together, Gendry asleep and Arya awake. Chapter 344 only orders it.',
    },
    // The Long Night (#2772).
    '70:344': {
      source: EPISODE_70,
      note: 'Show: the episode page’s synopsis (GOT803), with the Gendry Baratheon page: Gendry named among those joining Brienne’s left flank, the infantry watching the Dothraki flames go out, his fight in the front line with a mace against many wights, the retreat behind the walls, and his survival when the Night King dies. His legitimisation is told at 71 and stays out. Chapter 344 only orders it (#852).',
    },
    // The road south (#2774).
    '71:344': {
      source: EPISODE_71,
      note: 'Show: the synopsis and the Gendry page, season 8 (GOT804): at the pyres; stopped by Daenerys at the feast, Robert’s son, Storm’s End without a lord, the bastard objection, legitimised as Gendry Baratheon; Davos’s toast; Arya at archery, the proposal on one knee, her kiss and refusal, his heartbreak. His role and affiliation steps at 71. Chapter 344 only orders it.',
    },
    // The aftermath (#2775).
    '73:344': {
      source: EPISODE_73,
      note: 'Show: the synopsis (GOT806), with the Gendry Baratheon and Great Council in the Dragonpit pages: Gendry at the Dragonpit as Lord of Storm’s End, his role step at 71; Tyrion brought in as a prisoner while the Unsullied hold Jon; Tyrion’s call to choose a ruler and his naming of Bran; Gendry’s assent and the acclamation. Chapter 344 only orders it.',
    },
  },
  'benjen-stark': {
    '66:344': {
      source: EPISODE_66,
      note: 'Show: the Wight hunt synopsis (GOT706), with the Season 7 section of the Benjen Stark page: Jon climbing out of the ice, pursued by a horde, Benjen riding in with his flaming flail and slaying wights, uncovering his face to the stunned Jon, heaving Jon onto his horse and sending him to the Wall, refusing to come (no time), staying to buy time, and Jon watching him overwhelmed by the undead. His status step is deceased at 66. No book tells it; chapter 344 only orders it (#852).',
    },
  },
  'tormund': {
    '61:344': {
      source: EPISODE_61,
      note: 'Show: the At Winterfell synopsis (GOT701), with the Season 7 section of the Tormund page: Jon asking Tormund and his people to man Eastwatch-by-the-Sea, as they were at Hardhome and saw the Night King, Tormund agreeing; Tormund telling Podrick during his sparring with Brienne that he has long to go, flirting with Brienne, and calling Podrick a lucky man as Brienne knocks him down. No book tells it; chapter 344 only orders it (#852).',
    },
    '65:344': {
      source: EPISODE_65,
      note: 'Show: the At Eastwatch-by-the-Sea synopsis (GOT705), with the Season 7 section of the Tormund page: Tormund meeting Jon and his band, judging the plan suicidal and asking which queen (both), quipping that they are not the only ones, taking them to the ice cells holding Beric, Thoros and Sandor, learning Jorah’s name and recalling Jeor hunting the wildlings, Jorah’s retort that the wildlings did the same, and the party setting out together. No book tells it; chapter 344 only orders it (#852).',
    },
    '66:344': {
      source: EPISODE_66,
      note: 'Show: the Wight hunt synopsis (GOT706), with the Season 7 section of the Tormund page: Tormund on pride costing lives, citing Mance Rayder, confiding his infatuation with Brienne to a bewildered Sandor, telling Gendry to leave his hammer, almost dragged under by two wights and saved by Sandor, Daenerys and her dragons rescuing the party, and Tormund helping load the wight into the boat at Eastwatch. No book tells it; chapter 344 only orders it (#852).',
    },
    '67:344': {
      source: EPISODE_67,
      note: 'Show: the At the Wall synopsis (GOT707), with the Season 7 section of the Tormund page: Tormund and Beric reviewing the defences atop the Wall, Tormund not yet used to the height, the dead emerging and halting, his relief, the Night King on the undead Viserion, the blue flame on the Wall, Tormund shouting for all to run, and the eastern end collapsing into the sea. His fate after the fall is not told. No book tells it; chapter 344 only orders it (#852).',
    },
    // Winterfell before the battle (#2771).
    '68:344': {
      source: EPISODE_68,
      note: 'Show: the At Last Hearth synopsis (GOT801) and the Tormund page, season 8: the march from Eastwatch with Beric, the empty castle with blood and no bodies, the near fight with Edd’s Night’s Watch men, Edd mistaking his blue eyes for a wight’s, Ned Umber pinned in the hall within a spiral of limbs, the Night King’s message, the horses combined to outpace the dead, Ned rising and striking at Tormund, Beric’s flaming sword. Chapter 344 only orders it.',
    },
    '69:344': {
      source: EPISODE_69,
      note: 'Show: the Tormund page, season 8 (GOT802): the arrival with Beric and Edd, the joyful greeting of Jon, the dead before tomorrow’s sunrise, dying together at the council; the fireside: his flirting with Brienne, the Giantsbane tale (a giant killed at ten, three months at the giant wife’s breast), his puzzlement that Brienne is no knight and his “ten times over” (quoted), the celebration of her knighting; the Reunions and Night gathers synopses of the episode page. Chapter 344 only orders it.',
    },
    // The Long Night (#2772).
    '70:344': {
      source: EPISODE_70,
      note: 'Show: the Tormund page (GOT803), with the episode page’s synopsis: Tormund fighting in the defence of Winterfell, the army overrun outside, the trench crossed and the walls breached, the wights falling when Arya kills the Night King, and his survival among the living while Jorah, Lyanna Mormont, Beric and Theon die. Their deceased steps are all at 70. Chapter 344 only orders it (#852).',
    },
    // The road south (#2774).
    '71:344': {
      source: EPISODE_71,
      note: 'Show: the synopsis and the Tormund page, season 8 (GOT804): the toast to the Dragon Queen, the praise of Jon (friend of enemies, killed, returned, a dragon rider), Brienne’s rebuff and Jaime going after her, Tormund with the Hound and then the northern women; the next day the free folk bound for Castle Black and then beyond the Wall, Ghost given to him, the embrace, Jon riding out. His role step at 71. Chapter 344 only orders it.',
    },
    // The aftermath (#2775).
    '73:344': {
      source: EPISODE_73,
      note: 'Show: the synopsis (GOT806), with the Tormund and Ghost pages: Tormund on the walls of Castle Black as Jon arrives in the black, the look between them, Jon and Ghost together again, the free folk led out through the gate and north, the gate closing, the thawing snow. His role step at 73 says he went beyond the Wall with Jon, and his card on Jon agrees. Ghost in his care follows from the 71 story. Chapter 344 only orders it.',
    },
  },
  'night-king': {
    '61:344': {
      source: EPISODE_61,
      note: 'Show: the At the Wall and At Winterfell synopses (GOT701), with the Season 7 section of the Night King page: the Night King leading his army out of the Land of Always Winter towards the Wall through a snowstorm, White Walkers on undead horses leading a horde with at least three undead giants; Jon organising the North’s defence against the Night King (training, the search for dragonglass) and Sansa warning him not to underestimate Cersei. No book tells it; chapter 344 only orders it (#852).',
    },
    '65:344': {
      source: EPISODE_65,
      note: 'Show: the At Winterfell synopsis (GOT705), with the Season 7 section of the Night King page: Bran warging into a flock of ravens beyond the Wall, seeing the dead, with the Walkers and the Night King at their head, bound for Eastwatch, the Night King looking up, Bran breaking the connection, and Bran in the godswood telling Wolkan to send ravens at once. No book tells it; chapter 344 only orders it (#852).',
    },
    '66:344': {
      source: EPISODE_66,
      note: 'Show: the Wight hunt synopsis (GOT706), with the Season 7 section of the Night King page: the Night King arriving on horseback and watching the trapped party, Beric’s proposal to kill him and Jon rejecting it as too dangerous, the ice javelin from a lieutenant killing Viserion, a second spear at Drogon, which dodges it, the wights hauling Viserion out with chains, and the Night King’s hand on the snout, the eyes opening icy blue. No book tells it; chapter 344 only orders it (#852).',
    },
    '67:344': {
      source: EPISODE_67,
      note: 'Show: the At the Wall synopsis (GOT707), with the Season 7 section of the Night King page: the army out of the Haunted Forest gathering at Eastwatch-by-the-Sea, Tormund and Beric atop the Wall, the Night King on the reanimated Viserion, the blue fire bringing down the eastern end of the Wall into the sea, and the White Walkers leading the dead through while the Night King flies overhead. No book tells it; chapter 344 only orders it (#852).',
    },
    // The Long Night (#2772).
    '70:344': {
      source: EPISODE_70,
      note: 'Show: the episode page’s synopsis (GOT803), its sections on the battle, the siege, the dragons and the final confrontation, with the Night King and Battle of Winterfell pages: he leads from Viserion’s back, the other White Walkers hold a mounted line at a distance, he has wights fill the burning trench until it goes out, Jon on Rhaegal engages him above the walls, Drogon rams Viserion and unseats him, Drogon’s fire leaves him untouched and he throws an ice spear as Daenerys escapes, he raises the fallen, walks into the godswood with the White Walkers, kills Theon with the broken spear and draws on Bran; Arya’s leap, his grip on her throat and arm, the dagger passed to her other hand, his shattering and the fall of the White Walkers and wights. His deceased step is at 70. Chapter 344 only orders it (#852).',
    },
  },
  'drogon': {
    '63:344': {
      source: EPISODE_63,
      note: 'Show: the On Dragonstone synopsis (GOT703): Drogon and Viserion passing low above the causeway, Jon and Davos diving to the ground while Missandei and Tyrion keep their composure, Tyrion helping Jon up and saying no one is used to the dragons except their mother, who waits within; later Daenerys watching over her dragons and Jon joining her. The Drogon page says all three flew overhead; the story keeps the two the synopsis names. No book tells it; chapter 344 only orders it (#852).',
    },
    '64:344': {
      source: EPISODE_64,
      note: 'Show: the In the Reach synopsis (GOT704), with the Season 7 section of the Drogon page: Daenerys riding Drogon ahead of the Dothraki, the fire through the Lannister ranks at “Dracarys”, the arrow volley bouncing off his belly, Bronn’s first scorpion bolt missing and the second impaling Drogon’s shoulder, the fall and recovery, Drogon burning the scorpion, Daenerys dismounting to remove the bolt, Jaime’s charge with a spear, Drogon shielding her and breathing fire, and Bronn tackling Jaime off his horse into the river. No book tells it; chapter 344 only orders it (#852).',
    },
    '65:344': {
      source: EPISODE_65,
      note: 'Show: the In the Reach and On Dragonstone synopses (GOT705), with the Season 7 section of the Drogon page: Drogon perched behind Daenerys as she offers the prisoners to bend the knee or die, his roar making most yield, Randyll and Dickon Tarly refusing and burned alive, the rest kneeling; on Dragonstone Drogon landing with Daenerys, roaring at Jon, and letting Jon stroke his snout, to her surprise. The page’s guess about why is left out. No book tells it; chapter 344 only orders it (#852).',
    },
    '66:344': {
      source: EPISODE_66,
      note: 'Show: the Wight hunt synopsis (GOT706), with the Season 7 section of the Drogon page: Daenerys flying north with all three dragons, the dragons burning the wights, Daenerys landing Drogon on the island and the men climbing on with the wight, the Night King’s javelin bringing Viserion down, Drogon and Rhaegal crying out, Drogon leaving Jon behind and dodging the second spear, and at Eastwatch Daenerys sending Drogon and Rhaegal to scour the mountains for Jon. No book tells it; chapter 344 only orders it (#852).',
    },
    '67:344': {
      source: EPISODE_67,
      note: 'Show: the In King’s Landing synopsis (GOT707), with the Season 7 section of the Drogon page: the parties waiting at the Dragonpit, Cersei demanding to know where her rival is, Daenerys making her entrance on Drogon’s back, a show of force, with Rhaegal flying overhead, and her joining the meeting with Cersei and Jon. No book tells it; chapter 344 only orders it (#852).',
    },
    // Winterfell before the battle (#2771).
    '68:344': {
      source: EPISODE_68,
      note: 'Show: the Drogon page, season 8 (GOT801): flying over the winter town and the castle with Rhaegal, the northerners shocked and amazed, the cold and his poor appetite, Daenerys’s ride on him with Jon on Rhaegal, the waterfall and his glare at Jon; the Daenerys Targaryen page for the pit outside the walls and the snowy landscape. Chapter 344 only orders it.',
    },
    // The Long Night (#2772).
    '70:344': {
      source: EPISODE_70,
      note: 'Show: the episode page’s synopsis (GOT803), with the Drogon, Viserion and Dragonrider pages: the strafing runs after the Dothraki are lost, the snowstorm and the Night King’s pursuit, Drogon dropping onto Viserion and unseating the Night King, the bite to Viserion’s neck, Daenerys’s order to burn the Night King and his survival, the ice spear dodged, the wights burned around Jon, Drogon swarmed on the ground and Daenerys thrown, and his return after the battle to wrap himself around her as she mourns Jorah. Jorah’s deceased step is at 70. Chapter 344 only orders it (#852).',
    },
    // The road south (#2774).
    '71:344': {
      source: EPISODE_71,
      note: 'Show: the Drogon and Rhaegal pages, season 8, and the synopsis (GOT804): the two dragons over Winterfell, Rhaegal still hurt; the flight south above the fleet, Rhaegal killed, the attack run on Euron’s ships broken off under the bolts, the fleet sunk; Drogon on the ground behind Daenerys at the parley, pacing, held back by the scorpions on the towers. Chapter 344 only orders it.',
    },
    '72:344': {
      source: EPISODE_72,
      note: 'Show: the synopses and the Drogon page (GOT805): Varys burned at her command; the dive out of the sun on the Iron Fleet, the ships burned, Euron jumping into the sea; the scorpions on the walls, the gate blasted, the Golden Company scattered; Drogon on the wall, the surrender and the bells; the burning of the city, the wildfire caches, the Red Keep. Chapter 344 only orders it.',
    },
    // The aftermath (#2775).
    '73:344': {
      source: EPISODE_73,
      note: 'Show: the synopsis (GOT806), with the Drogon and Iron Throne pages: Drogon landing Daenerys at the gate for her speech, rising from the ash in the Red Keep before Jon and lying down again, his attempt to wake her body, the roar and the fire that spare Jon and melt the Iron Throne, the flight with her body; at the small council Sam’s report that he was last seen heading east, toward Volantis. His role step at 73 says he flew away with her body, as his cards on Daenerys and Jon do. Chapter 344 only orders it.',
    },
  },
  'viserion': {
    '63:344': {
      source: EPISODE_63,
      note: 'Show: the On Dragonstone synopsis (GOT703), with the Season 7 section of the Viserion page: Drogon and Viserion passing low above the causeway and Jon and Davos diving to the ground; Daenerys watching over her dragons, telling Jon that Rhaegal and Viserion carry the names of her dead brothers, remarking that Jon has lost two brothers himself, and allowing him to mine the dragonglass. No book tells it; chapter 344 only orders it (#852).',
    },
    '66:344': {
      source: EPISODE_66,
      note: 'Show: the Wight hunt synopsis (GOT706), with the Season 7 section of the Viserion page: Viserion flying north with his brothers, burning wights while the men mount Drogon, the Night King taking a javelin from a lieutenant and hurling it, the spear through the neck, blood and fire, the fall through the frozen lake, the wights hauling the corpse out with chains, and the Night King’s hand on the snout, the eyes opening icy blue. His status step is deceased at 66. No book tells it; chapter 344 only orders it (#852).',
    },
    '67:344': {
      source: EPISODE_67,
      note: 'Show: the At the Wall synopsis (GOT707), with the Season 7 section of the Viserion page: the army of the dead halting before the Wall at Eastwatch, the undead Viserion swooping down with the Night King on his back, blue flame destroying the scouting platforms and then the Wall, Tormund shouting to run, the eastern end crashing into the sea, and the dead marching through with Viserion and the Night King overhead. No book tells it; chapter 344 only orders it (#852).',
    },
    // The Long Night (#2772).
    '70:344': {
      source: EPISODE_70,
      note: 'Show: the episode page’s synopsis (GOT803), its dragon-battle and final sections, with the Viserion, Rhaegal and Night King pages: the Night King riding him, the pursuit of Daenerys in the snowstorm, his blue flame breaking a wall of Winterfell, the fight with Rhaegal (claws to Rhaegal’s belly, Rhaegal tearing off part of his jaw), Drogon dropping on him and the Night King falling, the riderless dragon loose in the courtyard with fire leaking from his wounds, Jon forced into hiding, and his collapse when Arya kills the Night King. His deceased step is at 66; the story tells the wight he became. Chapter 344 only orders it (#852).',
    },
  },
  'rhaegal': {
    '66:344': {
      source: EPISODE_66,
      note: 'Show: the Wight hunt synopsis (GOT706), with the Season 7 section of the Rhaegal page: Rhaegal flying north with Drogon and Viserion, Viserion and Rhaegal giving covering fire while Drogon lands, the Night King’s spear bringing Viserion down, Rhaegal swooping after him too late and crying out as he sinks, and at Eastwatch Daenerys sending Drogon and Rhaegal to scour the mountains for Jon. No book tells it; chapter 344 only orders it (#852).',
    },
    '67:344': {
      source: EPISODE_67,
      note: 'Show: the In King’s Landing synopsis (GOT707), with the Season 7 section of the Rhaegal page: Daenerys arriving at the Dragonpit on Drogon with Rhaegal circling overhead, and Cersei spotting that Viserion is missing and guessing he has come to harm, dismissing Jaime’s idea that he is with the fleet. No book tells it; chapter 344 only orders it (#852).',
    },
    // Winterfell before the battle (#2771).
    '68:344': {
      source: EPISODE_68,
      note: 'Show: the Rhaegal page, season 8 (GOT801): over the winter town and the castle with Drogon, the cold and the poor appetite, Daenerys inviting Jon to ride him, Jon nearly falling as he follows Drogon through icy ravines and sheer drops, obeying when Jon turns towards a waterfall, both dragons staring at the kiss. Chapter 344 only orders it.',
    },
    // The Long Night (#2772).
    '70:344': {
      source: EPISODE_70,
      note: 'Show: the episode page’s synopsis (GOT803), with the Rhaegal, Viserion and Dragonrider pages: Jon and Daenerys holding the two dragons back from the castle, Daenerys flying after the Dothraki are lost and Jon following, the strafing runs, the snowstorm that nearly makes the dragons collide, the clash with the undead Viserion above Winterfell (Rhaegal’s belly torn, part of Viserion’s jaw bitten off), Drogon’s strike from above, and Rhaegal’s forced landing in the snow, Jon thrown off. Rhaegal’s deceased step is at 71, so the story ends with him down and wounded. Chapter 344 only orders it (#852).',
    },
    // The road south (#2774).
    '71:344': {
      source: EPISODE_71,
      note: 'Show: the Rhaegal page, season 8, and the Approaching Dragonstone synopsis (GOT804): Rhaegal flying again at Winterfell despite his torn wing; beside Daenerys and Drogon above the fleet; three bolts (chest, wing, throat) from Euron’s ships; the fall into the sea and the drowning, as his status step at 71 says. Chapter 344 only orders it.',
    },
  },
  // The Long Night (#2772).
  'ghost-direwolf': {
    '70:344': {
      source: EPISODE_70,
      note: 'Show: the episode page’s cavalry-charge synopsis (GOT803), with the Ghost and Battle of Winterfell pages: the direwolf with the Dothraki under Jorah, Melisandre lighting the arakhs, the charge beside Jorah, the flames going out in the dark, and the few riders, Jorah and Ghost fleeing back; the Ghost page says he survives the battle, which ends with the Night King’s death. His ear wound is told at 71 and stays out. Chapter 344 only orders it (#852).',
    },
    // The road south (#2774).
    '71:344': {
      source: EPISODE_71,
      note: 'Show: the Ghost page, season 8, and the synopsis (GOT804): Ghost scarred and missing most of an ear at the pyres; in the courtyard as Jon leaves, sent north with Tormund because the south is no place for a direwolf; with Tormund, Sam and Gilly as Jon rides out. Chapter 344 only orders it.',
    },
    // The aftermath (#2775).
    '73:344': {
      source: EPISODE_73,
      note: 'Show: the synopsis (GOT806), with the Ghost and Jon Snow pages: Ghost at Castle Black when Jon returns to the Night’s Watch, the scars and the lost ear from the battle, told at 71, the reunion, and the direwolf going north beyond the Wall with Jon, Tormund and the free folk. His card on Jon at 73 agrees. Chapter 344 only orders it.',
    },
  },
  // The aftermath (#2775).
  'edmure-tully': {
    '73:344': {
      source: EPISODE_73,
      note: 'Show: the synopsis (GOT806), with the Edmure Tully and Great Council in the Dragonpit pages: Edmure at the Dragonpit, his speech for himself on the strength of two wars, Sansa telling him to sit, his embarrassment, the mockery of Sam’s idea with Yohn (horses and dogs), his consent to Bran. His status and role steps at 73 place him in the Dragonpit; his card on Sansa agrees. How he left captivity is not told, so it stays out. Chapter 344 only orders it.',
    },
  },
  // The aftermath (#2775).
  'robin-arryn': {
    '73:344': {
      source: EPISODE_73,
      note: 'Show: the synopsis (GOT806), with the Robin Arryn page: the journey to King’s Landing with Lord Royce, the council at the Dragonpit on the fates of Jon and Tyrion, his attentive but relaxed bearing, his discomfort when his uncle Edmure is told to sit, Sam’s proposal that all the people choose, mocked by Edmure and Royce, his agreement that his cousin Bran be king. He has no step at 73. Chapter 344 only orders it.',
    },
  },
}
