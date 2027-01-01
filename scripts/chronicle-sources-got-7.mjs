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
      note: 'Show: the King’s Landing synopsis (GOT703): Euron parading Yara, Ellaria and Tyene through the city to the Red Keep, Cersei accepting the gift and the alliance, the reward once the war is over, Euron named commander of her naval forces and Jaime of her armies; the cell with Gregor and Qyburn, Cersei kissing Tyene with the poison as justice for Myrcella, Qyburn confirming that the girl will die though not when, Ellaria kept alive to watch; the next morning the visitor from Braavos, the Iron Bank’s representative, and Cersei’s vow to pay the Crown’s debts in full within a fortnight. The banker is left unnamed: his record is pending (season-7 King’s Landing inventory). No book tells the season, so 344 orders it.',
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
      note: 'Show: the King’s Landing synopsis (GOT703) for the commands given to Euron and Jaime and Euron asking for tips about her tastes to Jaime’s silent fury; the Highgarden synopsis for Jaime, Randyll and Bronn leading the army, Olenna alone in her study, Casterly Rock a set-up with a token garrison and its stores emptied, Jaime having talked Cersei out of having her flayed or beheaded, the poison poured into her wine with the promise of a painless death, Olenna drinking, then her confession to Joffrey’s murder and her wish that Cersei know. Her death is her status step at 63; the story does not tell it. No book tells the season, so 344 orders it.',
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
      note: 'Show: the King’s Landing synopsis (GOT707): Jaime and Bronn on the walls as the Unsullied line up and the Dothraki ride in, Bronn’s unease at soldiers who fight with no promise of sex; at the arrival Tyrion reconnecting with Bronn, who concedes it is good to see him, the two greeting Podrick, who came with Brienne, and Podrick going off with Bronn. No book tells the season, so 344 orders it.',
    },
  },
  'gregor-clegane': {
    '67:344': {
      source: EPISODE_67,
      note: 'Show: the King’s Landing synopsis (GOT707): Cersei’s order to Gregor to kill Daenerys, Tyrion and Jon, in that order, if anything goes wrong; at the Dragonpit Sandor face to face with his brother for the first time in years, wondering what has happened to him and promising to end him yet; Gregor escorting Tyrion into Cersei’s office and closing the door, Cersei refraining from the order; Gregor blocking Jaime in the map room, Cersei not giving the order, and Jaime leaving. No book tells the season, so 344 orders it.',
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
  },
  // Oldtown and the Citadel (#2768).
  'samwell-tarly': {
    '61:344': {
      source: EPISODE_61,
      note: 'Show: the Oldtown synopsis of the episode page (GOT701): Sam’s menial work (serving the maesters’ meals, emptying chamber pots, shelving books), helping an archmaester dissect a corpse, asking for the restricted section after what he saw in the North, the archmaester accepting the claim of the dead but holding that the Wall will stand, Sam sent back to work, the stolen key, the book showing far more dragonglass on Dragonstone than Stannis had said, the letter to Jon, and the greyscale-covered arm from a cell asking whether the Dragon Queen has arrived, Sam not knowing. The Weyland page names the body (the archmaester names him over it). The archmaester, Ebrose, is filed only at 73, so he stays unnamed; the patient, Jorah, is unnamed until he names himself at 62, as the synopsis calls him only a shadowy figure. No book tells the season, so 344 orders it.',
    },
    '62:344': {
      source: EPISODE_62,
      note: 'Show: the Oldtown synopsis (GOT702) and the Samwell Tarly page, season 7: the archmaester and Sam examining the patient, greyscale spread to the torso, beyond saving, one more day; Sam’s offer to write to the family and the patient naming himself Jorah Mormont, his family long since forgetting him (the Samwell Tarly page); Pylos’s treatment, refused because Pylos caught the disease and died and the procedure was forbidden; Sam going to Jorah after dark, his service in the Night’s Watch under Jeor Mormont, the rum, the leather strip to bite, cutting away the infected skin. The archmaester stays unnamed (filed at 73). Left out: the Stone Men custom, the six months, the lecture on writing history. No book tells the season, so 344 orders it.',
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
      note: 'Show: the Winterfell synopsis (GOT707) and the Samwell Tarly page, season 7: Sam and Gilly arriving at Winterfell, Sam calling on Bran on hearing he is back, their meeting at the Nightfort years earlier (the Samwell Tarly page: Sam helped him and the Reeds pass through the Wall), Bran glad but surprised to see him, Sam’s intent to help Jon win the war against the Night King. Left out on purpose (#2763): everything Bran and Sam then say about Jon’s parents, the annulment and the vision of the wedding. No book tells the season, so 344 orders it.',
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
  },
  // Oldtown and the Citadel end.
}
