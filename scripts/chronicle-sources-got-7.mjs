// Verification sources for the Game of Thrones chronicles of seasons 7 and 8
// (#2763), the seventh and eighth stages, kept apart from the older files so
// that none outgrows react-doctor's source-length limit (#1931). Every story
// of these seasons is the show's alone, so its key is "episode:chapter" with
// chapter 344, which only orders it, or the episode alone. The shape is the
// older files': character id, then the key, then the page and the note.
// scripts/chronicle-verification.mjs merges the four files and fails on a key
// two of them hold, so a season-7 or season-8 note goes here alone.

/* eslint-disable @typescript-eslint/no-unused-vars -- cited by the season-7 and season-8 chronicles of #2763 */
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
/* eslint-enable @typescript-eslint/no-unused-vars -- back on after the episode pages */

/** The notes of seasons 7 and 8, by character; each cast group's child adds its own. */
export const GAME_OF_THRONES_STAGE_7_SOURCES = {
  // Dragonstone (#2765).
  'daenerys-targaryen': {
    '61:344': {
      source: EPISODE_61,
      note: 'Show: the On Dragonstone synopsis of the episode page (GOT701): the landing with Tyrion, Varys, Missandei and Grey Worm, the three dragons circling overhead, Daenerys kneeling to touch the ground for the first time since her birth, the unguarded gates and deserted courtyard, the banner with Stannis’s fiery stag torn down, the throne hewn from volcanic rock passed by, the Chamber of the Painted Table with the markers from Stannis’s last use, and her turn to Tyrion (“Shall we begin?”, paraphrased). The books never reach it; chapter 344 only orders it (#852).',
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
      note: 'Show: the On Dragonstone and In the Reach synopses (GOT704): the dragonglass mine, the Children of the Forest’s carvings of the First Men and the White Walkers, the two peoples joining to drive them off, her demand that Jon bend the knee first, Tyrion and Varys with news of Casterly Rock taken and Highgarden sacked, her anger at Tyrion’s strategy, Jon’s warning against melting castles and burning cities; the battle: Drogon and the Dothraki against Jaime’s army, the wagon train burned, Bronn’s scorpion bolt in Drogon’s shoulder, Drogon grounded, Daenerys trying to remove the bolt, Jaime’s charge with a spear, Bronn tackling him into the river as Drogon breathes fire. Chapter 344 only orders it.',
    },
    '65:344': {
      source: EPISODE_65,
      note: 'Show: the In the Reach and On Dragonstone synopses (GOT705): Daenerys’s speech to the prisoners (not here to murder, the wheel), bend the knee or die, Drogon’s roar and the men kneeling, Randyll and Dickon refusing, Tyrion proposing the Wall and then the cells, both burned by Drogon; on Dragonstone Drogon letting Jon stroke his snout, Jorah’s return healed and her embrace, Tyrion’s plan to bring a wight to King’s Landing for a truce with Cersei, Jon volunteering to lead the expedition, her refusal of leave and his plea for trust, the farewell on the beach (“grown used to him”). Chapter 344 only orders it.',
    },
    '66:344': {
      source: EPISODE_66,
      note: 'Show: the episode page’s synopsis (GOT706): the talk with Tyrion in the Chamber of the Painted Table (he is no hero, the Tarlys’ execution, the succession she refuses to discuss), Gendry’s message from Eastwatch, Tyrion’s plea not to go, the flight with all three dragons, the wights burned, the Night King’s ice javelin killing Viserion, the escape on Drogon with the survivors, Jon dragged under the ice, the wait at Eastwatch until Jon rides in, and the cabin on the Narrow Sea: her vow to destroy the Night King with Jon, his “my queen” and agreement to bend the knee. Chapter 344 only orders it; Jon’s pledge matches his affiliation step at 66.',
    },
    '67:344': {
      source: EPISODE_67,
      note: 'Show: the In King’s Landing, On Dragonstone and On the Narrow Sea synopses (GOT707): Daenerys’s entrance on Drogon with Rhaegal overhead, the Hound’s wight, Jon destroying it with fire and dragonglass, her count of at least 100,000, Cersei storming out after Jon declares for Daenerys, Tyrion going to Cersei, Jon questioning her infertility (only Mirri Maz Duur’s word), Cersei’s return and promise of the Lannister army; Jorah’s suggestion that she fly, her choice to sail with Jon, and Jon entering her cabin. Jon’s parentage, told at Winterfell in the same episode, stays out. Chapter 344 only orders it; her role step at 67 says she is bound for Winterfell with Jon.',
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
      note: 'Show: the In King’s Landing synopsis (GOT707): Varys in the party (Tyrion, Varys, Missandei, Jon, Davos) that nervously sails past Euron’s fleet, Daenerys’s court at the Dragonpit, the wight shown to Cersei, her exit after Jon declares for Daenerys, Tyrion’s visit, and her return with the promise that the Lannister army will march north. Chapter 344 only orders it.',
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
  },
  'jon-snow': {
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
      note: 'Show: the On Dragonstone and At Eastwatch-by-the-Sea synopses (GOT705): Daenerys’s return on Drogon, the roar and Jon stroking his snout, Jorah’s return healed and Jon having served under Jorah’s father in the Night’s Watch, the news of Bran’s and Arya’s return and Bran’s warning that the army of the dead is getting closer, Tyrion’s plan to convince Cersei, Jon volunteering to lead the expedition, his plea for trust, Gendry arriving with Davos and Tyrion and blurting out his parentage, the departure for Eastwatch, the party that sets out: Jon, Jorah, Tormund, Gendry, Sandor, Beric and Thoros. Chapter 344 only orders it.',
    },
    '67:344': {
      source: EPISODE_67,
      note: 'Show: the In King’s Landing, On Dragonstone and On the Narrow Sea synopses (GOT707): the wight charging Cersei, Jon demonstrating fire and dragonglass, Cersei’s truce on condition that Jon stay out of her conflict with Daenerys, his answer that he cannot serve two queens and has declared for Daenerys, Cersei storming out, Tyrion’s advice to lie a little and Jon’s refusal, Cersei’s return and promise, Jon and Theon (both a Greyjoy and a Stark, forgiving what is his to forgive), and Jon entering Daenerys’s cabin. Jon’s parentage, told at Winterfell in the same episode, stays out. Chapter 344 only orders it.',
    },
  },
  // Dragonstone end.
}
