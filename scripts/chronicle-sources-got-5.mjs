// Verification sources for the Game of Thrones chronicles of the fifth
// stage on (#1841), kept apart from chronicle-sources-got.mjs so that neither
// file outgrows react-doctor's source-length limit. The shape is the same:
// character id, then "episode:chapter" (or "episode:episode" and
// "episode:chapter" when a show and a book story share a pair), then the
// page and the note. scripts/chronicle-verification.mjs merges the two files
// and fails on a key both hold.

// The same pages as in chronicle-sources-got.mjs, under the same names.
const SHOW = 'https://gameofthrones.fandom.com/wiki/'
const AWOIAF = 'https://awoiaf.westeros.org/index.php/'
// Season 5 (#1835). Episodes 43, 44, 48 and 49 carry "(episode)": their bare
// titles are a character, a group, a village and a war. Episode 41's page
// capitalises "To"; its lower-case title redirects to the soundtrack.
const EPISODE_41 = `${SHOW}The_Wars_To_Come`
const EPISODE_42 = `${SHOW}The_House_of_Black_and_White`
const EPISODE_43 = `${SHOW}High_Sparrow_(episode)`
const EPISODE_44 = `${SHOW}Sons_of_the_Harpy_(episode)`
const EPISODE_45 = `${SHOW}Kill_the_Boy`
const EPISODE_46 = `${SHOW}Unbowed,_Unbent,_Unbroken`
const EPISODE_47 = `${SHOW}The_Gift`
const EPISODE_48 = `${SHOW}Hardhome_(episode)`
const EPISODE_49 = `${SHOW}The_Dance_of_Dragons_(episode)`
const EPISODE_50 = `${SHOW}Mother's_Mercy`
const ASOS_AWOIAF = `${AWOIAF}A_Storm_of_Swords-Chapter_`
// A Feast for Crows (#1835). A Wiki of Ice and Fire's page is
// `${AFFC_AWOIAF}N`, N counting from the chapter after the prologue, so the
// site chapter is 226 + N; the prologue is site chapter 226. The fifth stage
// is the whole book, to chapter 45 (site 271).
const AFFC_AWOIAF = `${AWOIAF}A_Feast_for_Crows-Chapter_`
const WALL_223 = `${ASOS_AWOIAF}79`
// The King’s Landing cast of the fifth stage (#1866): Cersei I to X and
// Jaime I to IV of A Feast for Crows, by site chapter.
const KL5_229 = `${AFFC_AWOIAF}3`
const KL5_233 = `${AFFC_AWOIAF}7`
const KL5_234 = `${AFFC_AWOIAF}8`
const KL5_238 = `${AFFC_AWOIAF}12`
const KL5_242 = `${AFFC_AWOIAF}16`
const KL5_243 = `${AFFC_AWOIAF}17`
const KL5_250 = `${AFFC_AWOIAF}24`
const KL5_253 = `${AFFC_AWOIAF}27`
const KL5_254 = `${AFFC_AWOIAF}28`
const KL5_256 = `${AFFC_AWOIAF}30`
const KL5_258 = `${AFFC_AWOIAF}32`
const KL5_262 = `${AFFC_AWOIAF}36`
const KL5_265 = `${AFFC_AWOIAF}39`
const KL5_269 = `${AFFC_AWOIAF}43`
// The Winterfell cast of the fifth stage (#1870): Sansa I, Alayne I and
// Alayne II of A Feast for Crows, by site chapter, and Lothor Brune’s page.
const WF5_236 = `${AFFC_AWOIAF}10`
const WF5_249 = `${AFFC_AWOIAF}23`
const WF5_267 = `${AFFC_AWOIAF}41`
const LOTHOR_AWOIAF = `${AWOIAF}Lothor_Brune`
// The Wall cast of the fifth stage (#1869): the prologue, Samwell I to V and
// Cat of the Canals of A Feast for Crows, by site chapter, and the character
// pages read.
const WALL5_226 = `${AWOIAF}A_Feast_for_Crows-Prologue`
const WALL5_231 = `${AFFC_AWOIAF}5`
const WALL5_241 = `${AFFC_AWOIAF}15`
const WALL5_252 = `${AFFC_AWOIAF}26`
const WALL5_260 = `${AFFC_AWOIAF}34`
const WALL5_261 = `${AFFC_AWOIAF}35`
const WALL5_271 = `${AFFC_AWOIAF}45`
const XHONDO5_AWOIAF = `${AWOIAF}Xhondo`
const SHOW_SAM = `${SHOW}Samwell_Tarly`
const SHOW_GILLY = `${SHOW}Gilly`
const SHOW_JANOS = `${SHOW}Janos_Slynt`
const SHOW_EDD = `${SHOW}Eddison_Tollett`
const SHOW_OTHELL = `${SHOW}Othell_Yarwyck`
const SHOW_BOWEN = `${SHOW}Bowen_Marsh`
const SHOW_OLLY = `${SHOW}Olly`
// The Dorne cast of the fifth stage (#1867): The Captain of Guards, The
// Soiled Knight, The Queenmaker and The Princess in the Tower of A Feast for
// Crows, by site chapter.
const DORNE5_228 = `${AFFC_AWOIAF}2`
const DORNE5_239 = `${AFFC_AWOIAF}13`
const DORNE5_247 = `${AFFC_AWOIAF}21`
const DORNE5_266 = `${AFFC_AWOIAF}40`
// The Braavos cast of the fifth stage (#1868): Arya I, Arya II and Cat of
// the Canals of A Feast for Crows, by site chapter.
const BRAAVOS5_232 = `${AFFC_AWOIAF}6`
const BRAAVOS5_248 = `${AFFC_AWOIAF}22`
const BRAAVOS5_260 = `${AFFC_AWOIAF}34`
const RIVER5_230 = `${AFFC_AWOIAF}4`
const RIVER5_235 = `${AFFC_AWOIAF}9`
const RIVER5_240 = `${AFFC_AWOIAF}14`
const RIVER5_246 = `${AFFC_AWOIAF}20`
const RIVER5_251 = `${AFFC_AWOIAF}25`
const RIVER5_257 = `${AFFC_AWOIAF}31`
const RIVER5_259 = `${AFFC_AWOIAF}33`
const RIVER5_263 = `${AFFC_AWOIAF}37`
const RIVER5_264 = `${AFFC_AWOIAF}38`
const RIVER5_268 = `${AFFC_AWOIAF}42`
const RIVER5_270 = `${AFFC_AWOIAF}44`
const IRON5_227 = `${AFFC_AWOIAF}1`
const IRON5_237 = `${AFFC_AWOIAF}11`
const IRON5_244 = `${AFFC_AWOIAF}18`
const IRON5_245 = `${AFFC_AWOIAF}19`
const IRON5_255 = `${AFFC_AWOIAF}29`
const VARGO_AWOIAF = `${AWOIAF}Vargo_Hoat`
const ADDAM_AWOIAF = `${AWOIAF}Addam_Marbrand`

export const GAME_OF_THRONES_STAGE_5_SOURCES = {
  'jon-snow': {
    '42:chapter': {
      source: WALL_223,
      note: 'Books only: Jon XII (site 223), cached synopsis: Stannis’s offer to make him Jon Stark, Lord of Winterfell (Jon XI, site 220), Alliser and Bowen with Tywin’s letter backing Janos, Jon going beyond the Wall, Ghost’s return and his weirwood eyes, the old gods, his name put forward, Othell withdrawing for Jon, Mormont’s raven on his shoulder, the 998th Lord Commander. His Lord Commander role is 42 / 223; the show tells the choosing only in episode 42, which orders it (#852).',
    },
    // The Wall, the fifth stage (#1869).
    '41:282': {
      source: EPISODE_41,
      note: 'Show: the Wall synopsis (GOT501): Jon training a recruit interrupted by Melisandre, the ride up the Wall, Stannis’s plan to retake the North from Roose Bolton with the free folk, the offer of freedom and land if Mance bends the knee, the refusal and the sentence, the pyre lit by Melisandre, Jon storming off and the arrow he shoots into Mance’s chest. Jon III of A Dance with Dragons (site 282), the burning the episode adapts, orders it, as Mance’s death step does.',
    },
    '42:episode': {
      source: EPISODE_42,
      note: 'Show: the Wall synopsis (GOT502): the letter from the ten-year-old Lady of Bear Island refusing any king but a Stark, Jon on the northerners following only their own, the offer to legitimize him as Jon Stark, Lord of Winterfell, if he leaves the Watch, his plan to refuse told to Sam, the choosing with Janos naming Alliser, another brother Denys Mallister and Sam naming Jon, the tie and Aemon’s vote, Jon hailed as the 998th Lord Commander. Jon XII of A Storm of Swords (site 223), the choosing, orders it, as his Lord Commander step does.',
    },
    '43:279': {
      source: EPISODE_43,
      note: 'Show: the Wall synopsis (GOT503): Jon declining Stannis’s offer again and restating the Watch’s neutrality, the stores too small, Stannis to leave soon for Winterfell, the prisoners left to Jon, Alliser suggested for Eastwatch and Jon keeping his enemies close; in the hall Alliser named First Ranger, Janos given Greyguard and refusing three times with an insult, taken outside, Olly sent for the sword, Janos begging and beheaded while Stannis nods. Jon II of A Dance with Dragons (site 279), the execution, orders it, as Janos’s death step does.',
    },
    '44:279': {
      source: EPISODE_44,
      note: 'Show: the Wall synopsis (GOT504): Jon training recruits watched by Stannis, Selyse and Shireen, the letters with Sam, Jon balking at the request to Roose Bolton who killed Robb, Sam on the Warden of the North and the Watch’s neutrality, Jon signing; Melisandre asking him to help take Winterfell, undoing her dress, Jon refusing for his vows and his love for Ygritte, and Melisandre leaving with the words Ygritte always told him. Jon II of A Dance with Dragons (site 279), the letter the episode adapts, orders it.',
    },
    '45:325': {
      source: EPISODE_45,
      note: 'Show: the Wall synopsis (GOT505): Jon asking Aemon’s advice on an order half the Watch will hate, Aemon telling him to trust his command and let the man be born, the alliance offered to Tormund, the chains unlocked, the wildlings’ gathering place, the ships to be borrowed from Stannis and Jon to go with Tormund, the brothers and Edd rejecting the plan and Jon going ahead. Jon XI of A Dance with Dragons (site 325), the alliance, orders it, as Tormund’s steps do.',
    },
    '48:341': {
      source: EPISODE_48,
      note: 'Show: the Hardhome synopsis (GOT508): the arrival with Tormund, the Lord of Bones beaten to death (unnamed here: his show side stays closed), the elders in the hall, Jon admitting he shot Mance and Tormund vouching for him, some convinced and others leaving, about five thousand boarding, the attack, the White Walker shattered by Longclaw, the flight to the last boat with Edd and Tormund and the dead rising. Jon XIII of A Dance with Dragons (site 341), the rescue mission the episode lists, orders it, as Hardhome’s own gate does.',
    },
    '49:330': {
      source: EPISODE_49,
      note: 'Show: the Wall synopsis (GOT509): Jon, Tormund and the few thousand survivors at the gate, Alliser hesitating and then opening it, thousands coming through, women, children and the giant, the brothers glaring, Alliser on the good heart that may get them killed, Jon calling the mission a disaster and Sam pointing out that each wildling passing would otherwise have died. Jon XII of A Dance with Dragons (site 330), where the free folk come through the Wall, orders it.',
    },
    '50:341': {
      source: EPISODE_50,
      note: 'Show: the Wall synopsis (GOT510): Jon telling Sam what he saw at Hardhome and letting him go to Oldtown with Gilly and the child, Davos urging him to win the wildlings for Stannis and Jon refusing, Melisandre returning silent when Davos asks after Shireen, Olly’s word of the missing uncle, the placard reading traitor, Thorne stabbing first, the others, Olly last, and Jon left to die alone in the snow. Jon XIII of A Dance with Dragons (site 341), the stabbing, orders it, as his show death step does.',
    },
    '42:231': {
      source: WALL5_231,
      note: 'Books: Samwell I (site 231), cached synopsis: in Jon’s solar the letter to Tommen saying Stannis aids the Watch but the Watch is not sworn to him, Melisandre’s plan to burn Mance for his king’s blood and Jon on his own blood, Gilly and the boy sent far from the Wall, Sam sent to the Citadel to replace Aemon by sea from Eastwatch with Gilly, the baby and Aemon, the order never to call himself craven, and Gilly begging for a wet nurse for the other baby. Episode 42, the first whose list names the chapter, orders it, as Aemon’s step does.',
    },
  },
  'aemon': {
    // The Wall, the fifth stage (#1869).
    '42:223': {
      source: EPISODE_42,
      note: 'Show: the Wall synopsis (GOT502): the choosing overseen by Aemon, Janos naming Alliser, another brother Denys Mallister, Sam naming Jon, the tie and Aemon’s wry vote for Jon, Jon hailed as the 998th Lord Commander; the Aemon page (GOT502) adds Sam revealing that Janos hid during the battle and Aemon smiling at his steward’s boldness. Jon XII of A Storm of Swords (site 223) orders it.',
    },
    '45:261': {
      source: EPISODE_45,
      note: 'Show: the Wall synopsis (GOT505): the letter from Slaver’s Bay, Aemon worrying for his great-niece alone and under siege while her last relation is useless and dying far away, Jon asking for advice in private on a controversial order, half the men already hating him, trust in his command, no joy in the command but perhaps the strength to do what is needed, and the boy and the man. Samwell IV (site 261), which the episode lists for Aemon and Daenerys, orders it.',
    },
    '47:episode': {
      source: EPISODE_47,
      note: 'Show: the Wall synopsis (GOT507): the bedridden Aemon, Gilly’s son laughing like Egg, King Aegon V, the warning to Gilly to leave before winter, the night of fading in and out, the dream of being an old man, Aemon’s death, and Sam’s eulogy calling him the blood of the dragon before lighting the pyre. Samwell IV (site 261), his death, orders it, as his death step does.',
    },
    '42:231': {
      source: WALL5_231,
      note: 'Books: Samwell I (site 231), cached synopsis: Jon and Sam on Melisandre’s plan to burn Mance for his king’s blood, Sam sent to the Citadel to replace Aemon, the voyage by sea from Eastwatch with Gilly, the baby and Aemon, Dareon to join them, the party setting off the next morning. His step is 42/231, which orders it.',
    },
    '43:241': {
      source: WALL5_241,
      note: 'Books: Samwell II (site 241), cached synopsis: the Blackbird bound for Braavos with Sam, Gilly, the babe and Dareon, Aemon’s tale of his voyage to the Wall with Lord Commander Duncan the Tall as his honour guard, his failing health, the baby Dalla and Mance’s, and Aemon guessing at Jon’s threats and promises. Episode 43 lists the chapter and orders it.',
    },
    '42:252': {
      source: WALL5_252,
      note: 'Books: Samwell III (site 252), cached synopsis: Aemon feverish and dying at the inn, the coin spent on rooms, a healer and the passage they could not take, his plea to learn of the dragons Dareon heard of, his mumbled words on dragons, his house, his brothers, the prophecies and fire and cold, Sam leaving that night, and Xhondo pulling him from the canal. Episode 42 lists the chapter and orders it.',
    },
    '47:chapter': {
      source: WALL5_261,
      note: 'Books: Samwell IV (site 261), cached synopsis: Xhondo’s news giving Aemon a second wind, not enough, his words on the voyage from Braavos (the error in the translation, dragons neither male nor female, Daenerys the one, Melisandre misreading the signs, Stannis’s dragon blood, a maester to be sent to Daenerys), the plea to convince the archmaesters, the prayers off Dorne, and Gilly on Jon saving him from Melisandre’s fires. Episode 47 lists the chapter and orders it, as his death step does.',
    },
  },
  'samwell-tarly': {
    // The Wall, the fifth stage (#1869).
    '41:282': {
      source: SHOW_SAM,
      note: 'Show: the Game of Thrones Wiki’s Samwell Tarly and Gilly pages, season 5 (GOT501): Gilly worried that Alliser Thorne will send her away if he is chosen, Sam renewing his promise to go wherever she and the baby go, Gilly answering that he would be executed for breaking his vows, and Sam at Mance’s burning with Gilly crying on his shoulder; the episode synopsis has Gilly turning away from the pyre. Jon III of A Dance with Dragons (site 282), the burning, orders it.',
    },
    '42:223': {
      source: EPISODE_42,
      note: 'Show: the Wall synopsis (GOT502): Shireen teaching Gilly to read with Sam present, Selyse dismissing Sam and Gilly, Jon admitting to Sam that he will turn Stannis down, Sam putting Jon forward, the tie and Aemon’s vote; the Samwell Tarly page (GOT502) adds Janos mocking Sam over Gilly, Sam answering that Janos hid with Gilly and the baby during the attack, and Sam’s speech on what Jon did for the Watch. Jon XII of A Storm of Swords (site 223), the choosing, orders it.',
    },
    '44:231': {
      source: EPISODE_44,
      note: 'Show: the Wall synopsis (GOT504): Jon and Sam going through letters from minor houses offering a handful of recruits, Jon balking at the request to Roose Bolton, Sam on the Warden of the North with the most recruits and on the Watch’s oath of neutrality, Jon signing with disgust, Sam leaving as Melisandre enters. Samwell I (site 231), which the episode page lists for the letter, orders it.',
    },
    '45:261': {
      source: EPISODE_45,
      note: 'Show: the Wall synopsis (GOT505): the letter from Slaver’s Bay read to Aemon, Sam praising Daenerys and Aemon worrying for his great-niece alone and besieged, Jon asking to speak to Aemon in private; in the library Sam telling Gilly of his wish to be a maester, Stannis walking in, Randyll Tarly’s victory over Robert at Ashford, the White Walker killed with a dragonglass dagger, the dragonglass on Dragonstone and the order to keep researching. Samwell IV (site 261), which the episode lists for Aemon and Daenerys, orders it.',
    },
    '47:episode': {
      source: EPISODE_47,
      note: 'Show: the Wall synopsis (GOT507): Jon leaving with Tormund after Sam gives him dragonglass, the visit to the bedridden Aemon, Egg’s laugh, the warning to Gilly to leave before winter, Sam staying through the night, Aemon calling for Egg and dying, the eulogy and the pyre, Alliser’s warning that Sam is losing his friends, the two brothers attacking Gilly, Sam beaten and Ghost coming to her rescue, and Gilly tending him before they have sex. Samwell IV (site 261), Aemon’s death, orders it, as his death step does.',
    },
    '48:341': {
      source: EPISODE_48,
      note: 'Show: the Wall synopsis (GOT508): Gilly tending Sam, Olly bringing food, his worry over the alliance and over Tormund, who led the raid that killed his parents, Sam’s answer that without Jon’s success neither the Watch nor Westeros stands a chance, the hard and unpopular choice, Jon always coming back, Olly unconvinced. Jon XIII of A Dance with Dragons (site 341), which the episode adapts, orders it.',
    },
    '49:330': {
      source: EPISODE_49,
      note: 'Show: the Wall synopsis (GOT509): Jon, Tormund and the survivors at the gate, Alliser hesitating and then opening it, the brothers glaring, Sam reuniting with the despondent Jon, the mission called a disaster with only a fraction saved, and Sam pointing out the wildlings who would otherwise have died. Jon XII of A Dance with Dragons (site 330) orders it.',
    },
    '50:episode': {
      source: EPISODE_50,
      note: 'Show: the Wall synopsis (GOT510): Jon telling Sam of Hardhome and of too little dragonglass and Valyrian steel, Sam asking to go to Oldtown to replace Aemon since he cannot fight, his fear for Gilly and the child, Jon on the Citadel and women and his amusement that it is too late, the promise to return, the toast, and Jon seeing him off. Samwell I (site 231), which the episode lists for Sam’s journey, orders it, as Sam’s step does.',
    },
    '50:chapter': {
      source: WALL5_231,
      note: 'Books: Samwell I (site 231), cached synopsis: Sam in the library beneath Castle Black looking for the Others, Edd, Pyp and Grenn on how Jon has changed, the letter to Tommen, Gilly and the boy sent from the Wall, dragonsteel in one book, Sam sent to the Citadel to replace Aemon by sea from Eastwatch with Gilly, the baby and Aemon, his fear and his father’s wrath, and the order never to call himself craven. His step is 50/231, which orders it.',
    },
    '43:241': {
      source: WALL5_241,
      note: 'Books: Samwell II (site 241), cached synopsis: the stormy voyage to Braavos on the Blackbird, Sam keeping Gilly and himself calm, Aemon’s tale of his own voyage to the Wall, Gilly beyond consoling, Aemon failing, Dareon’s scorn, Aemon telling Sam to look at the baby, the child Dalla and Mance’s, Jon saving it from Melisandre’s fires and the cost to Gilly. Episode 43 lists the chapter and orders it, as Dareon’s step does.',
    },
    '42:252': {
      source: WALL5_252,
      note: 'Books: Samwell III (site 252), cached synopsis: Sam at wits’ end at the inn, Dareon in the brothels, Gilly inconsolable, Aemon worsening, the coin spent and the ship missed, Aemon’s plea to learn of the dragons, the two bravos, Cat of the Canals telling him of another black brother, Dareon at the Happy Port done with the black, the punch, the canal, and Xhondo, mate of the Cinnamon Wind, who knows of the dragons. Episode 42 lists the chapter and orders it, as Dareon’s and Xhondo’s steps do.',
    },
    '47:chapter': {
      source: WALL5_261,
      note: 'Books: Samwell IV (site 261), cached synopsis: the Cinnamon Wind off Dorne, Sam leading the prayers for Aemon, Xhondo’s news of the dragons giving him a second wind, Aemon’s words on the voyage (Daenerys the one, Melisandre misreading the signs, a maester to be sent to her, the archmaesters to be convinced), the rum, Gilly on Jon saving Aemon from Melisandre’s fires, the night below decks, Sam’s guilt and Kojja Mo telling him there was nothing wrong. Episode 47 lists the chapter and orders it, as Aemon’s death step does.',
    },
    '50:271': {
      source: WALL5_271,
      note: 'Books: Samwell V (site 271), cached synopsis: the passage through the Redwyne Straits past the ironborn, Gilly safe aboard, the wait at the Seneschal’s Court, Alleras the Sphinx, Sam’s story, the one archmaester who will believe it, Marwyn, Aemon’s belief about Daenerys, the archmaesters who might have killed Aemon, Marwyn leaving for Slaver’s Bay and advising Sam to forge his chain quickly and keep silent on dragons, and the novice who shows Sam to his quarters. His Citadel step is 50/271, which orders it.',
    },
  },
  'alliser-thorne': {
    // The Wall, the fifth stage (#1869).
    '42:223': {
      source: EPISODE_42,
      note: 'Show: the Wall synopsis (GOT502): Janos naming Alliser, another brother Denys Mallister, Sam naming Jon, the tie and Aemon’s vote, Jon hailed as the 998th Lord Commander; the Alliser Thorne page (GOT502) adds that he was the favourite, that he acknowledged Jon’s deeds but reminded the brothers of his sympathy for the wildlings, and that he lost by a single vote. Jon XII of A Storm of Swords (site 223) orders it, as his step does.',
    },
    '43:279': {
      source: EPISODE_43,
      note: 'Show: the Wall synopsis (GOT503): Stannis suggesting Alliser for Eastwatch and Jon keeping his enemies close, Alliser named First Ranger for his experience, Janos’s refusal and insult, Alliser hesitating and then moving aside to let Edd and others seize Janos, the beheading; the Alliser Thorne page (GOT503) adds that he expected to be humiliated and watched with the rest of the Watch. Jon II of A Dance with Dragons (site 279) orders it, as his First Ranger step does.',
    },
    '49:330': {
      source: EPISODE_49,
      note: 'Show: the Wall synopsis (GOT509): Jon, Tormund and the few thousand survivors before the gates, Alliser hesitating to let their old enemies through and then giving the order, thousands coming through with women, children and the giant, the brothers glaring, and Alliser telling Jon that his good heart may get them all killed. Jon XII of A Dance with Dragons (site 330) orders it.',
    },
    '50:341': {
      source: EPISODE_50,
      note: 'Show: the Wall synopsis (GOT510): Olly’s word of the missing uncle, Jon rushing out with Thorne, the placard reading traitor, Thorne stabbing first, the others in turn, Olly last, Jon left to die in the snow; the Alliser Thorne page (GOT510) names Othell Yarwyck and Bowen Marsh among them. Jon XIII of A Dance with Dragons (site 341) orders it, as his mutiny step does.',
    },
  },
  'dareon': {
    // The Wall, the fifth stage (#1869).
    '43:241': {
      source: WALL5_241,
      note: 'Books: Samwell II (site 241), cached synopsis: the Blackbird bound for Braavos, Dareon to serve as a recruiter, Gilly beyond consoling, Aemon failing, Dareon’s scorn for the wildling girl, and the baby Dalla and Mance’s. Episode 43 lists the chapter and orders it, as his step does.',
    },
    '42:252': {
      source: WALL5_252,
      note: 'Books: Samwell III (site 252), cached synopsis: Dareon gone to the brothels, the rumour of dragons he heard at a winesink, Aemon sending Sam, Dareon at the Happy Port wanting nothing more to do with the black, Gilly or Aemon, Sam’s punch, the proprietors tossing Sam into the canal, and Xhondo saving him. Episode 42 lists the chapter and orders it, as his desertion steps do.',
    },
    '41:260': {
      source: WALL5_260,
      note: 'Books: Cat of the Canals (site 260), cached synopsis: Arya selling clams as Cat of the Canals, meeting Dareon one night at the start of the black moon as he leaves the Happy Port, angered at his abandoned vows, then at the House of Black and White telling the kindly man the three things, the last that Dareon is dead with his throat slit and his body in the canal, and naming Arya of House Stark as the killer. His death step is 41/260, which orders it.',
    },
  },
  'othell-yarwyck': {
    // The Wall, the fifth stage (#1869).
    '45:325': {
      source: SHOW_OTHELL,
      note: 'Show: the Game of Thrones Wiki’s Othell Yarwyck page, season 5 (GOT505): Othell in the common hall as Jon announces the plan to rescue the wildlings, vehemently against it even when told thousands of women and children will die, saying it would mean fewer enemies (in the page, a grammatical slip), and Stannis quietly correcting his grammar. The episode synopsis tells the brothers taking the news badly. Jon XI of A Dance with Dragons (site 325) orders it.',
    },
    '50:341': {
      source: SHOW_OTHELL,
      note: 'Show: the Game of Thrones Wiki’s Othell Yarwyck page, season 5 (GOT510): Othell helping to organise the mutiny against a Lord Commander thought to have forsaken the Watch, Jon trapped, Othell the second to stab him after Alliser, among Bowen Marsh, Olly and others, and the mutineers leaving Jon to bleed out; the episode synopsis has Olly bring the word of the uncle and the placard. Jon XIII of A Dance with Dragons (site 341) orders it.',
    },
  },
  'bowen-marsh': {
    // The Wall, the fifth stage (#1869).
    '45:325': {
      source: SHOW_BOWEN,
      note: 'Show: the Game of Thrones Wiki’s Bowen Marsh page, season 5 (GOT505): Bowen sitting with Jon, Thorne and Othell Yarwyck, openly opposing the plan to let the wildlings settle south of the Wall, Sam citing the deserted Gift, and Bowen answering that the wildlings raided it, citing Olly’s village. Jon XI of A Dance with Dragons (site 325) orders it.',
    },
    '50:341': {
      source: SHOW_BOWEN,
      note: 'Show: the Game of Thrones Wiki’s Bowen Marsh page, season 5 (GOT510): Bowen helping to organise the mutiny against a Lord Commander thought to have forsaken the Watch, Jon tricked into a corner, Bowen the third to stab him after Alliser and Othell, looking somewhat remorseful, and the mutineers leaving Jon for dead; the episode synopsis has Olly lure Jon with word of the uncle and stab last. Jon XIII of A Dance with Dragons (site 341) orders it.',
    },
  },
  'jaime-lannister': {
    '44:239': {
      source: EPISODE_44,
      note: 'Show: the Dorne synopsis (GOT504): the Pentoshi merchant ship, Tarth mistaken for Estermont and the captain’s correction recalling Brienne, the bribe for a boat ashore near Sunspear and the Water Gardens, Bronn’s guess about Tyrion and Jaime blaming Varys and vowing to split Tyrion in two, the patrol that does not believe them, Jaime struggling left-handed and catching the sword with his metal hand before killing the sentry. The page’s In the books list gives The Soiled Knight (site 239), which orders it.',
    },
    '46:247': {
      source: EPISODE_46,
      note: 'Show: the Water Gardens synopsis (GOT506): Martell disguises from the soldiers they killed, Myrcella kissing Trystane, Trystane suspicious of the bloodstains and knocked down by Bronn to Myrcella’s horror, the Sand Snakes’ attack, Obara driving Jaime away with her spear, Areo and Doran’s guards forcing them to drop their weapons, all taken into custody. His captured step is 46/247.',
    },
    '47:266': {
      source: EPISODE_47,
      note: 'Show: the Water Gardens synopsis (GOT507): Doran has Areo bring Myrcella to the quarters where Jaime is confined, as Jaime is concerned for her safety; Myrcella suspicious of the diplomatic mission, Jaime’s complicated matters, her flat refusal and her intent to marry Trystane. The page’s In the books list gives The Princess in the Tower (site 266), which orders it.',
    },
    '49:310': {
      source: EPISODE_49,
      note: 'Show: the Water Gardens synopsis (GOT509): escorted by Areo to Doran with Ellaria, Trystane and Myrcella; the pendant in the viper and Doran’s glare at Ellaria; no beheading, no war, the toast to Tommen; Myrcella to return with Trystane, who takes Oberyn’s council seat; Bronn freed after Areo’s elbow; Ellaria finding Jaime writing left-handed and saying his daughter had no part in what befell Oberyn. The episode page gives the return to The Watcher of A Dance with Dragons (site 310), which orders it (#852), as Myrcella’s step does.',
    },
    '50:344': {
      source: EPISODE_50,
      note: 'Show: the Dorne synopsis (GOT510): the farewells at the dock, Ellaria’s kiss on Myrcella’s lips, Jaime awkwardly telling Myrcella that we cannot choose who we love, Myrcella saying she knows he is her father and is glad, the embrace, the nosebleed, and her collapse and death in his arms (the episode page’s notes: “the manner in which Myrcella dies”). Myrcella’s show death step is 50/344, which orders it.',
    },
    '41:episode': {
      source: EPISODE_41,
      note: 'Show: the King’s Landing synopsis (GOT501): Cersei arriving at the Great Sept to pay respect to Tywin and, inside, chastising Jaime for freeing Tyrion and so indirectly causing their father’s death; the episode page’s notes give the painted stones over Tywin’s eyes. The line that Tyrion killed him on purpose is paraphrased from the page, not quoted. The page’s In the books list gives Jaime I (site 234), which orders it.',
    },
    '42:episode': {
      source: EPISODE_42,
      note: 'Show: the Crownlands synopsis (GOT502): Cersei shows Jaime the carved viper with Myrcella’s pendant in its fangs in their late father’s office, takes it as a threat Jaime cannot refute, lashes out at him for never being a father, and he answers that their children would be stoned in the streets and says he will fix it; at Castle Stokeworth he tells Bronn that Cersei has offered Lollys to Wyllis Bracken and promises a better girl with a better castle. Bronn’s Dorne step is 42/242, which orders it.',
    },
    // The Riverlands and the Iron Islands, the fifth stage (#1873).
    '41:chapter': {
      source: KL5_234,
      note: 'Jaime I (Chapter 8): the seven-day vigil and his share of the blame with Tyrion and Varys, Rhaegar leaving him to guard Aerys, the rebuke to Boros and Osmund for the gaolers, Cersei’s night visit with Kevan’s refusal and his own, Tommen sick at the bier and taken outside, Mace asked to dine with Cersei, and Storm’s End after the wedding. “The Wars To Come” (41) lists the chapter. The show story at 41 / 234 takes the `41:episode` note.',
    },
    '42:chapter': {
      source: KL5_242,
      note: 'Jaime II (Chapter 16): the ride beside Kevan and his cool rejection, Pycelle’s news that Bronn has named Lollys’s bastard Tyrion, the warning about Taena, Paxter Redwyne urged over Aurane Waters, “dwarfs in every shadow” and Cersei throwing him out, and the talk with Loras in the White Sword Tower on the famous and the infamous. “The House of Black and White” (42) lists the chapter. The show story at 42 / 242 takes the `42:episode` note.',
    },
    '42:253': {
      source: KL5_253,
      note: 'Jaime III (Chapter 27): Cersei sending him to Riverrun and to Harrenhal for the prisoners Gregor’s men have not released, Ilyn Payne and Addam Marbrand demanded as his concessions, the nightly training with Ilyn from Hayford on, the prisoners released and Bonifer Hasty left to hold Harrenhal for Petyr Baelish, the order to kill Sandor or Thoros if caught, and Ronnet Connington struck with the golden hand for mocking Brienne. “The House of Black and White” (42) lists the chapter, the pair of his role step (42 / 253).',
    },
    '44:256': {
      source: KL5_256,
      note: 'Jaime IV (Chapter 30): Darry and Lancel’s marriage, Lady Amerei’s plea against Beric, the Hound and the outlaws, the cloaked and hooded woman they now follow and Beric unseen, Lancel’s confession in the sept (the wine, Cersei) and his plan to join the Warrior’s Sons, the Faith rearmed, Tyrion not lying about Cersei’s infidelity, and Jaime’s admission to Ilyn in the yard. No episode lists the chapter; 44, the episode of Cersei VII (258), orders it, as Lancel’s story at 44 / 256.',
    },
    // Split from the show’s story at the same pair, whose note is in
    // chronicle-sources-got-6.mjs (#1979).
    '57:chapter': {
      source: RIVER5_259,
      note: 'Jaime V (Chapter 33): Daven on the Freys (Emmon fearing for his seat, Ryman’s daily noose for Edmure, exposed by the Blackfish as empty), the tent in sight of Riverrun, Genna and Emmon’s visit, the lie about Cleos, Emmon a vassal of Petyr, Genna on Cersei’s rearming of the Faith and her councillors, beheading Edmure rather than parleying, and “Tyrion is Tywin’s son, not you”. No season-5 episode lists the chapter; “The Broken Man” (57) does, and orders it, as the records’ gates at 57 / 259.',
    },
    '58:264': {
      source: RIVER5_264,
      note: 'Jaime VI (Chapter 38): the parley at the drawbridge, Edmure offered for Sybell Spicer and her children, freedom or the black for the garrison, the refusal and the duel of champions refused, the resolve to break his vow to Catelyn and the war council, Edmure cut loose by Ilyn, Ryman punched and sent back to the Twins, the terms, the trebuchet threat and The Rains of Castamere. “The Broken Man” (57) and “No One” (58) list the chapter; 58 orders it, as Edmure’s role step at 58 / 264.',
    },
    // Split from the show’s story at the same pair, whose note is in
    // chronicle-sources-got-6.mjs (#1979).
    '58:chapter': {
      source: RIVER5_270,
      note: 'Jaime VII (Chapter 44): Emmon demanding Edmure’s head after Edmure helped the Blackfish escape, Edmure sent to Casterly Rock with Sybell and Jeyne, Edwyn’s news of Ryman hanged by Lady Stoneheart near Fairmarket, Desmond Grell and Robin Ryger allowed to take the black, Tom of Sevenstreams revealed, and Cersei’s message written by Qyburn put in the fire. “No One” (58) lists the chapter, the pair of his role step (58 / 270).',
    },
  },
  'kevan-lannister': {
    '42:243': {
      source: EPISODE_42,
      note: 'Show: the Crownlands synopsis (GOT502): the small council with Cersei in the Hand’s seat, Qyburn, Mace and the made-up post of master of war offered to Kevan, Kevan disgusted at the power play, refusing, denouncing her as nothing more than the queen mother filling the council with sycophants, and leaving to await Tommen’s own word at Casterly Rock. Cersei IV (site 243), the council the episode adapts, orders it.',
    },
    '48:326': {
      source: EPISODE_48,
      note: 'Show: the King’s Landing synopsis (GOT508): Qyburn tells the imprisoned Cersei that Pycelle has summoned Kevan to serve as Hand, that Kevan has already arrived and refuses to visit her, and that Tommen is reclusive and not eating. The episode page gives Kevan’s return to Cersei I of A Dance with Dragons (site 326), which orders it (#852), as his Hand step does.',
    },
    '41:233': {
      source: KL5_233,
      note: 'Books: Cersei II (site 233), cached synopsis: Kevan at dinner admonishing her for making Mace a fool, preferring to help Lancel take Castle Darry, offering to be Hand only if she goes back to Casterly Rock, the argument and her threat, his counsel of Randyll Tarly or Mathis Rowan, her charge that he abandons Tommen, and his parting word that he knows who Tommen’s father is. Episode 41 adapts the chapter.',
    },
    '42:242': {
      source: KL5_242,
      note: 'Books: Jaime II (site 242), cached synopsis: the procession taking Tywin’s casket west, Jaime falling in with Kevan, the raid on Saltpans, Jaime’s warning not to take on Sandor Clegane or Beric Dondarrion and his word that Kevan would have made a good Hand, Kevan’s cool rejection and his telling Jaime he knows about the twins. Episode 42 adapts the chapter, as it does his step.',
    },
  },
  'cersei-lannister': {
    '41:262': {
      source: EPISODE_41,
      note: 'Show: the prologue and the King’s Landing synopsis (GOT501): young Cersei and Melara at the hut of the woods witch Maggy, the drop of blood, the three questions (the king, not the prince; three children to his twenty; a younger, more beautiful queen); then Tywin’s body in the Great Sept, Cersei blaming Jaime for freeing Tyrion, and Lancel at the wake asking forgiveness for the affair and for getting Robert drunk, mocked and denied. Cersei VIII (site 262), which the episode page lists for the prophecy, orders it.',
    },
    '42:episode': {
      source: EPISODE_42,
      note: 'Show: the Crownlands synopsis (GOT502): another dwarf’s head, the hunters left unpunished, Qyburn asking to keep it; the carved viper from Dorne with Myrcella’s pendant in its fangs, shown to Jaime, who says he will fix it; the small council from the Hand’s seat: Qyburn master of whisperers, the Hand left vacant, Mace master of coin, Kevan offered master of war, refusing, calling her only the queen mother and leaving for Casterly Rock. Cersei IV (site 243), the council the episode adapts, orders it.',
    },
    '43:262': {
      source: EPISODE_43,
      note: 'Show: the King’s Landing synopsis (GOT503): the crowd cheering Margaery, the wedding, Tommen suggesting Casterly Rock the next morning, Cersei declining, Margaery gloating over her night, the High Septon dragged naked from the brothel by the Sparrows and asking the council to execute their leader, Cersei meeting the High Sparrow serving food to the poor, telling him he will not be punished and that the High Septon is imprisoned instead. Cersei VI (254) is the meeting in the books; ordered at Cersei VIII (site 262), the High Sparrow’s chapter gate, so the story can link him.',
    },
    '44:episode': {
      source: EPISODE_44,
      note: 'Show: the King’s Landing synopsis (GOT504): the Iron Bank calling in a tenth of the crown’s debt, Mace offering Tyrell money, Mace sent to Braavos with Meryn Trant, Pycelle on the shrinking council; the High Sparrow elected High Septon by her influence, the devastated septs, the Faith Militant to be re-armed, the great sinner shielded by gold; Loras taken; Tommen demanding his release and Cersei sending him to the High Sparrow. Cersei VI and VII (254, 258) tell the Faith Militant and the Loras plot in the books; ordered at Cersei VIII (site 262), the High Sparrow’s chapter gate, so the story can link him.',
    },
    '46:269': {
      source: EPISODE_46,
      note: 'Show: the King’s Landing synopsis (GOT506): Baelish summoned, Cersei denying a part in Loras’s arrest, the question of the Vale, Sansa at Winterfell to marry Ramsay, Cersei infuriated, the plan to let the Boltons and Stannis fight, Warden of the North asked and agreed to be raised with the king; Olenna back, the food warning, the preliminary hearing; Margaery arrested and Cersei’s barely contained smug expression. Cersei X (site 269), the Tyrell arrest the episode adapts, orders it.',
    },
    '47:episode': {
      source: EPISODE_47,
      note: 'Show: the King’s Landing synopsis (GOT507): Tommen wanting war for Margaery, Cersei offering to speak to the High Sparrow; Cersei bringing Margaery food in the Sept’s cells, Margaery accusing her and throwing the stew; the chapel older than the Great Sept, Lancel appearing, Cersei taken by septas, the threat of death to Unella. Cersei X (site 269), which the episode adapts, orders it.',
    },
    '48:326': {
      source: EPISODE_48,
      note: 'Show: the King’s Landing synopsis (GOT508): Unella demanding a confession, the water drunk from the floor, Qyburn’s visit, the charges (fornication, treason, incest, Robert’s murder) dismissed as lies, Pycelle summoning Kevan as Hand, Kevan arrived and refusing to visit, Tommen reclusive and not eating, the work going on. The episode page gives Kevan’s return to Cersei I of A Dance with Dragons (site 326), which orders it (#852), as Kevan’s Hand step does.',
    },
    '50:episode': {
      source: EPISODE_50,
      note: 'Show: the King’s Landing synopsis (GOT510): the confession before the High Sparrow (Lancel admitted, Jaime denied), the trial still to come for incest and regicide, the hair cut short, the naked walk from the Great Sept to the Red Keep with Unella’s bell and six of the Faith Militant, filth and insults, bloody feet; Kevan, Pycelle and Qyburn at the gates, the cloak, the huge new Kingsguard sworn to silence who carries her in. The episode page gives the confession to Cersei I (326) and the walk to Cersei II of A Dance with Dragons (site 337), which orders it (#852), as her status step does.',
    },
    '41:229': {
      source: KL5_229,
      note: 'Books: Cersei I (site 229), cached synopsis: woken with news of Tywin’s murder, the secret passage behind the hearth, the body in the privy, the quarrel removed, Qyburn, the dead girl Shae and the Kettleblacks told to dispose of her, Jaime refusing to be Hand, Cersei to rule as Queen Regent until Tommen comes of age, the slap, Boros’s news that Tyrion is gone and the gaolers to be killed. Her regent step is 41/229, which orders it.',
    },
    '41:233': {
      source: KL5_233,
      note: 'Books: Cersei II (site 233), cached synopsis: the wake in the Great Sept and the smell, Falyse and Lancel turned away, Taena’s promise, Mace’s uncle Garth refused for Gyles Rosby, Olenna staying until the wedding, Gyles asked on the ride back; Qyburn’s Gardener coin and his request to work on the dying Gregor, granted, the head promised to Dorne; Kevan’s dinner, his price of Casterly Rock, the argument, Tarly or Rowan, and Kevan knowing who Tommen’s father is. Episode 41 adapts the chapter.',
    },
    '43:238': {
      source: KL5_238,
      note: 'Books: Cersei III (site 238), cached synopsis: the bedding concession to the Queen of Thorns, Tommen’s modest wedding, Kevan’s refusal to hunt the Hound, the woods witch’s words recalled (another, younger and more beautiful) and Margaery as the one, Taena’s report of a maid spying for Margaery’s cousins, the Tower of the Hand set on fire with wildfire, arm in arm with Osmund. Episode 43 adapts the chapter.',
    },
    '42:chapter': {
      source: KL5_243,
      note: 'Books: Cersei IV (site 243), cached synopsis: another wrong dwarf’s head, the new council with Free Cities titles (Orton judiciar, Aurane grand admiral, Harys her Hand as a shield against Kevan), Qyburn in Varys’s place, the debts to the Faith and the Iron Bank deferred against Pycelle’s warning, the hundred men for the Wall; then Osney offered the Kingsguard and her bed to seduce Margaery, then sent to the Wall to kill Jon Snow, for a lordship. Episode 42 adapts the chapter.',
    },
    '43:250': {
      source: KL5_250,
      note: 'Books: Cersei V (site 250), cached synopsis: Noho Dimittis sent away with no payment until the rebellion ends, Osmund on his brother’s failed efforts with Margaery (never alone), Qyburn’s puppet show and the four puppeteers, the women granted for his experiments, the dinner where Cersei leads Falyse and Balman to fear Bronn, and Balman taking the hint. Episode 43 adapts the chapter. Added on the verifiers’ finding.',
    },
    '44:254': {
      source: KL5_254,
      note: 'Books: Cersei VI (site 254), cached synopsis: the new High Septon once a sparrow, the bones of septons around Baelor’s statue, armed men barring the Kingsguard, Raynard scrubbing floors, the crown sold to feed the poor, Ned’s beheading on the steps, the blessing withheld, the Faith Militant restored in exchange for Tommen’s blessing and the forgiven debt, the triumph told to Taena, Margaery on sharing the burden. Episode 44 adapts the chapter. The High Sparrow’s book gate is 262, so he stays the new High Septon, unlinked.',
    },
    '44:258': {
      source: KL5_258,
      note: 'Books: Cersei VII (site 258), cached synopsis: the Shields taken by the ironborn, Loras asking for Redwyne’s fleet, Cersei refusing until Dragonstone falls, Loras asking leave to lead the assault, Cersei granting it, Pycelle objecting and Cersei hoping Loras dies under the walls; Falyse battered at night, Bronn killing Balman after making him confess, and Cersei, fearing rumours of her part, summoning Qyburn to take Falyse to the black cells. Episode 44 adapts the chapter. Added on the verifiers’ finding.',
    },
    '44:chapter': {
      source: KL5_262,
      note: 'Books: Cersei VIII (site 262), cached synopsis: Aurane’s news of Dragonstone and of Loras burned by boiling oil, told to Margaery, who orders her out; the whipping boy lashed by Tommen; the dream of Maggy the Frog at ten, the three questions, sixteen children, the younger queen, the gold crowns and shrouds and the valonqar; Pycelle’s evasion, Qyburn on the maegi and forestalling the prophecy, the plan of treason, Osney against Boros. Episode 44 orders it, as it does Cersei VI and VII.',
    },
    '46:265': {
      source: KL5_265,
      note: 'Books: Cersei IX (site 265), cached synopsis: Pycelle accused over Gyles’s death and forced to confess the moon tea, Gyles’s lands given to the Crown; Harys made Lord Treasurer and Orton Hand at dinner, the Blue Bard struck with his own lute, tortured by Qyburn and naming others, promised the black; Alla named innocent at Taena’s urging; Osney sent to confess to the High Septon that he bedded Margaery, Elinor and Megga. Episode 46 adapts the chapter.',
    },
    '47:chapter': {
      source: KL5_269,
      note: 'Books: Cersei X (site 269), cached synopsis: Margaery and her cousins imprisoned for adultery and treason, Pycelle on the moon tea, the visit to Margaery’s cell and the vile, scheming, evil bitch; the High Septon under Visenya’s Hill, Osney whipped and recanting, pointing at her and confessing she ordered the old High Septon killed; Cersei running, stripped and confined by septas; Qyburn’s visit, the charges, the changes at court, the letter to Jaime. Her imprisoned step is 47/269; episode 47 adapts the chapter.',
    },
  },
  'myrcella-baratheon': {
    '46:episode': {
      source: EPISODE_46,
      note: 'Show: the Water Gardens synopsis (GOT506): the stroll with Trystane, the kiss, Jaime and Bronn in bloodstained Dornish robes, Jaime trying to convince her, Bronn knocking Trystane down to her horror, the Sand Snakes’ attack and the attempt to take her prisoner, Areo and Doran’s guards taking them into custody. The Queenmaker (site 247), which the episode adapts, orders it.',
    },
    '47:266': {
      source: EPISODE_47,
      note: 'Show: the Water Gardens synopsis (GOT507): brought by Areo on Doran’s orders to the quarters where Jaime is confined, her suspicion of his diplomatic mission, his complicated matters, her flat refusal and her intent to marry Trystane. The Princess in the Tower (site 266), on the page’s In the books list, orders it.',
    },
    '49:310': {
      source: EPISODE_49,
      note: 'Show: the Water Gardens synopsis (GOT509): the Dornish dress and the warm climate, cuddling with Trystane, the pendant she says was simply stolen from her room, Doran’s ruling that she return to King’s Landing, her upset and then her joy that Trystane goes too, for the small council. Her sent-home step is 49/310 (#852), which orders it.',
    },
    '50:344': {
      source: EPISODE_50,
      note: 'Show: the Dorne synopsis (GOT510): leaving for King’s Landing with Jaime, Bronn and Trystane, Ellaria’s kiss on the lips at the dock, Jaime’s awkward talk of Cersei and of not choosing whom we love, Myrcella knowing he is her real father and glad of it, the embrace, the nosebleed, and the collapse and death in his arms (the episode page’s notes: “the manner in which Myrcella dies”). Her show death step is 50/344, which orders it.',
    },
    '46:chapter': {
      source: DORNE5_247,
      note: 'Books: The Queenmaker (site 247), cached synopsis: brought by her sworn sword to the hidden well at Shandystone, introduced to Arianne’s companions, recalling Arthur Dayne on meeting Darkstar, then, on the night ride to the Greenblood, told nothing by Arys and called your Grace, told of the plan to crown her because Tommen is controlled by evil councillors, her question to Garin about the orphans of the Greenblood, Areo’s crossbowmen, Arys falling, Myrcella on her hands and knees with blood streaming down her arms. Her wounded step is 46/247. Who struck her is told only at 266, so the story does not say.',
    },
  },
  'tommen-baratheon': {
    '43:episode': {
      source: EPISODE_43,
      note: 'Show: the King’s Landing synopsis (GOT503): the wedding and the wedding night, the talk of their future, Tommen thinking his mother unhappy, Margaery persuading him that Cersei will keep treating him as a child while she stays, and the next morning’s walk where Tommen suggests Casterly Rock and Cersei declines. Cersei III (site 238), the wedding the episode adapts, orders it.',
    },
    '44:episode': {
      source: EPISODE_44,
      note: 'Show: the King’s Landing synopsis (GOT504): Margaery furious and weeping over Loras’s arrest, Tommen demanding his release, Cersei sending him to the High Sparrow, five Kingsguard and Lannister guards, the Faith Militant barring the way, the Kingsguard asking to kill them, no blood on holy ground, the mob calling him a bastard born of incest, the retreat, Margaery leaving to bring back Olenna. Cersei VI (254) is the blocked sept in the books; ordered at Cersei VIII (site 262), the High Sparrow’s chapter gate, so the story can link him.',
    },
    '47:269': {
      source: EPISODE_47,
      note: 'Show: the King’s Landing synopsis (GOT507): Tommen railing at his helplessness over Margaery, wanting to start a war for her, declaring his love to a dumbstruck Cersei, her offer to speak with the High Sparrow for Margaery and Loras, and his suspicious agreement. Cersei X (site 269), which the episode adapts, orders it.',
    },
    '41:234': {
      source: KL5_234,
      note: 'Books: Jaime I (site 234), cached synopsis: the mourners back the next morning, the smell of the bier making Tommen sick, Jaime taking him outside and advising him to go away inside, which Tommen knows from Joffrey’s torments, then Cersei and Mace joining them. Episode 41 adapts the chapter.',
    },
    '43:chapter': {
      source: KL5_238,
      note: 'Books: Cersei III (site 238), cached synopsis: the wedding a modest affair beside his brother’s, Cersei’s concession to the Queen of Thorns that Tommen and Margaery share a bed on the wedding night only, and Tommen choking on his wine by accident, which sends Cersei out for air. Episode 43 adapts the chapter. Added on the verifiers’ finding.',
    },
    '43:250': {
      source: KL5_250,
      note: 'Books: Cersei V (site 250), cached synopsis: Tommen’s demand to sit the Iron Throne and at council, put up to it by Margaery; riding at the quintain at Margaery’s idea, cheered; Loras teaching him; his demand for his horse the next day so Loras can go on training him, his mother making him wait for a new master-at-arms; the three kittens Margaery gave him. Episode 43 orders it, as it does Cersei III.',
    },
    '44:chapter': {
      source: KL5_262,
      note: 'Books: Cersei VIII (site 262), cached synopsis: at dinner Tommen says Margaery has been urging him to attend court, Cersei says she would like to see the young queen’s tongue torn out, Tommen yells at her, and as punishment Boros oversees the lashing of the whipping boy by Tommen himself. The whipping boy, Pate, stays unnamed: the record of that name is the novice of the prologue. Episode 44 orders it, as it does Cersei VI and VII.',
    },
  },
  'lancel-lannister': {
    '41:episode': {
      source: EPISODE_41,
      note: 'Show: the King’s Landing synopsis (GOT501): at Tywin’s wake Lancel, now a devout member of the Sparrows, asks Cersei’s forgiveness for their adultery and for getting Robert drunk on the day he died; Cersei mocks him, denies any knowledge of the murder and shrugs him off. Cersei II (site 233), the wake the episode adapts, orders it, as it does his penitent step.',
    },
    '44:262': {
      source: EPISODE_44,
      note: 'Show: the King’s Landing synopsis (GOT504): the new Faith Militant with the Seven-Pointed Star carved into their foreheads, Lancel among them, leading a squad to the practice yard to take Loras, proclaiming his perversions sins against the laws of gods and men, Loras dragged off. His Faith Militant step is 44/262, which orders it.',
    },
    '47:269': {
      source: EPISODE_47,
      note: 'Show: the King’s Landing synopsis (GOT507): Cersei, gleeful after Margaery’s cell, meeting the High Sparrow in a chapel older than the Great Sept, the talk of Margaery’s and Loras’s trial, the High Sparrow turning the tables, Brother Lancel appearing, Cersei’s smile cracking, the septas taking her. Cersei X (site 269), which the episode adapts, orders it.',
    },
    '41:chapter': {
      source: KL5_233,
      note: 'Books: Cersei II (site 233), cached synopsis: at Tywin’s wake Lancel, still looking half dead, begins to speak of his love and then of his new-found faith, and Cersei heads him off: atonement is best achieved through silent prayer; at dinner Kevan says he would rather help his son take control of Castle Darry. Episode 41 adapts the chapter, as it does his penitent step.',
    },
    '44:256': {
      source: KL5_256,
      note: 'Books: Jaime IV (site 256), cached synopsis: at Darry Lancel praying in the sept and sleeping there, fasting since the old High Septon died, three armed sparrows barring Jaime, Lancel letting him in, his father gone after a quarrel, no consummation, the confession of the wine that killed Robert and of sleeping with Cersei, and his plan to give up Darry and swear vows as a Warrior’s Son in King’s Landing. Episode 44 orders it, as it does his Faith Militant step.',
    },
  },
  'petyr-baelish': {
    '41:episode': {
      source: EPISODE_41,
      note: 'Show: the Vale synopsis (GOT501): Robin sparring at Runestone, Yohn Royce taking him as his ward to train him, the message read and hidden in a sleeve, the Fingers given out and the road west taken, Sansa’s question about Lord Yohn and Petyr’s distrust of the retainers and soldiers who saw them, and a place the Lannisters will never find her. Alayne II (site 267), the Vale chapter the episode page lists, orders it.',
    },
    '42:267': {
      source: EPISODE_42,
      note: 'Show: the Vale synopsis (GOT502): Brienne confronting Sansa and Petyr at the inn with her vow to Catelyn, Petyr recalling the charge of Renly’s murder and that both Renly and Catelyn are dead, Sansa refusing, Petyr urging her to stay since the road is unsafe, the escape on the horses and the chase through a forest where Brienne fights the men. No book tells the inn; Alayne II (site 267), the Vale chapter of episodes 41 and 43, orders it.',
    },
    '43:292': {
      source: EPISODE_43,
      note: 'Show: the North synopsis (GOT503): Moat Cailin, Ramsay named as the groom, nobody looking for her there and the chance of revenge; at Winterfell the subtle warning to Ramsay, Roose suspicious of the betrayal of the Lannisters, Tywin dead, Jaime one-handed and politically useless, Cersei about to be pushed aside by Margaery, who is fond of Sansa, and Roose demanding to read his messages to the capital. Reek II (site 292), which the episode page lists, orders it, as it does Sansa’s step.',
    },
    '44:292': {
      source: EPISODE_44,
      note: 'Show: the Winterfell synopsis (GOT504): Petyr finding Sansa at Lyanna’s tomb, his memory of the tourney at Harrenhal and the crown of winter roses in Lyanna’s lap, the abduction and the thousands dead, the riding clothes and Cersei’s summons, the plan (Stannis likely to attack and win and make her ruler of the North, or the marriage to destroy the Boltons from within), the kiss and his departure. No Winterfell chapter of the books is listed; Reek II (site 292), as for episode 43, orders it.',
    },
    '46:269': {
      source: EPISODE_46,
      note: 'Show: the King’s Landing synopsis (GOT506): Lancel and the Sparrows warning him off his business, dismissed; Cersei’s question about the Vale, Sansa at Winterfell to marry Ramsay by Roose’s arrangement (his own part omitted), letting the Boltons and Stannis fight and striking the victor, the soldiers of the Vale offered, the Wardenship of the North asked, and Cersei agreeing to talk to the king. Cersei X (site 269), which the episode page lists, orders it, as it does Cersei’s story of the episode.',
    },
    '47:269': {
      source: EPISODE_47,
      note: 'Show: the King’s Landing synopsis (GOT507): the letter with his seal, the meeting in his ransacked brothel, Olenna recalling their part in Joffrey’s murder and her men’s orders if she meets an accident, the summons he dared not refuse and the information he had to give, and the promise of what he gave Cersei, a handsome young man. Cersei X (site 269), which the episode page lists, orders it.',
    },
    '41:236': {
      source: WF5_236,
      note: 'Books: Sansa I (site 236), cached synopsis: Marillion’s confession bought with his life and voice, Sansa told to corroborate it, Nestor and his son convinced, Nestor’s warning that his cousin Yohn is gathering lords to remove Petyr as Lord Protector, Petyr unfazed, the hereditary grant of the Gates of the Moon said to be Lysa’s intent, and the Royces now on his side since the grant would be challenged if he were removed. No episode lists the chapter; episode 41 orders it, as it does his step.',
    },
    '43:249': {
      source: WF5_249,
      note: 'Books: Alayne I (site 249), cached synopsis: the Lords Declarant camped below the Gates of the Moon, eight coming up to parley, Lyn Corbray the only one Petyr worries about, men see what they expect to see, the offer to sign the declaration, Yohn’s demand to remove him and foster Robert at Runestone, the refusal, Lyn drawing Lady Forlorn and the other lords enraged, the year demanded, all agreeing but Yohn, and Lyn to be bought. Episode 43 orders it.',
    },
    '41:chapter': {
      source: WF5_267,
      note: 'Books: Alayne II (site 267), cached synopsis: Petyr back from Lyonel Corbray’s wedding, the three hedge knights dismissed, Cersei’s spiralling downfall and the quiet years he had hoped for, the marriage contract with Harry the Heir and the approval to be won before a betrothal, Harry as Robert’s heir, the knights of the Vale rallying at the wedding when she comes out as a Stark, and the gifts: Harry, the Eyrie and Winterfell. Ser Shadrich is the Riverlands group’s, so the knights stay unnamed. Episode 41 orders it.',
    },
  },
  'pycelle': {
    '42:episode': {
      source: EPISODE_42,
      note: 'Show: the Crownlands synopsis (GOT502): the small council with Cersei in the Hand’s seat, Qyburn named master of whisperers, Mace master of coin, Kevan master of war; Pycelle outraged at Qyburn’s promotion, since he was thrown out of the order of maesters for human experimentation, and Kevan walking out. Cersei IV (site 243), the council the episode adapts, orders it.',
    },
    '42:chapter': {
      source: KL5_243,
      note: 'Books: Cersei IV (site 243), cached synopsis: Pycelle near apoplectic that Qyburn has been raised to lord and has replaced Varys, Cersei making plain how unfit she thinks the old Grand Maester, and his warning that deferring the debt to the Iron Bank of Braavos would make a foolish enemy, overruled. Episode 42 adapts the chapter.',
    },
    '44:262': {
      source: KL5_262,
      note: 'Books: Cersei VIII (site 262), cached synopsis: Pycelle warning that Lord Gyles may not live much longer, Cersei demanding he keep the old man alive, and after her nightmare Pycelle sent for to make a potion for dreamless sleep, evading her question whether the future can be seen (some doors best left closed), after which she sends for Qyburn. Episode 44 adapts the chapter. Added on the verifiers’ finding.',
    },
    '46:265': {
      source: KL5_265,
      note: 'Books: Cersei IX (site 265), cached synopsis: Pycelle prostrate, accused of letting Gyles die on Margaery’s orders, saying he visits the young queen for sleeping potions, forced to confess the moon tea, and commanded to announce that Gyles’s dying wish was to leave his lands and incomes to the Crown. Episode 46 adapts the chapter.',
    },
    '47:269': {
      source: KL5_269,
      note: 'Books: Cersei X (site 269), cached synopsis: Septa Moelle at court with the news of Margaery’s imprisonment, Pycelle reluctantly disclosing that Margaery has had him mix moon tea many times; after Cersei’s fall, Qyburn’s report that Harys Swyft and Pycelle govern the realm, have removed Osfryd and Qyburn, and have sent for Kevan. Episode 47 adapts the chapter.',
    },
  },
  'janos-slynt': {
    // The Wall, the fifth stage (#1869).
    '42:223': {
      source: SHOW_JANOS,
      note: 'Show: the Game of Thrones Wiki’s Janos Slynt page, season 5 (GOT502): Janos supporting Alliser with a speech, mocking Sam over Gilly, Sam revealing that he cowered with Gilly and her baby during the attack, the room laughing, Janos calling it lies, and Jon winning; the episode synopsis gives the tie and Aemon’s vote. Jon XII of A Storm of Swords (site 223) orders it.',
    },
    '43:279': {
      source: EPISODE_43,
      note: 'Show: the Wall synopsis (GOT503): Janos given Greyguard to restore and man, refusing three times, insulting Jon after the warning, taken outside, Olly sent for the sword, Edd and others seizing him, his talk of important friends at court, his tears and pleas that he has always been afraid, and the single swing of Longclaw. Jon II of A Dance with Dragons (site 279) orders it, as his death step does.',
    },
  },
  'meryn-trant': {
    // Braavos, the fifth stage (#1868), the show's alone.
    '44:344': {
      source: EPISODE_44,
      note: 'Show: the King’s Landing synopsis (GOT504): at the small council Mace, master of coin, reports the Iron Bank calling in a tenth of the crown’s debts, of which the crown can afford half; Cersei refuses the Tyrells fronting the money and sends Mace himself to Braavos to negotiate for more time, with Ser Meryn of the Kingsguard to guard him. His role step sits at the same pair (#852).',
    },
    '49:344': {
      source: EPISODE_49,
      note: 'Show: the Braavos synopsis (GOT509): Mace sent by Cersei to treat with the Iron Bank, Meryn commander of his guards stepping off the boat; at night Meryn and a few Lannister guards leaving Mace for a brothel, the madam’s girls turned down as too old, the best and most expensive among them, a very young girl accepted and another wanted the next day, the brief look at Arya shrugged off. Sons of the Harpy (GOT504) has Cersei send him with Mace. The episode page gives the escort to the Epilogue of A Dance with Dragons (site 344), which orders it (#852), as his Braavos step does.',
    },
    '50:344': {
      source: EPISODE_50,
      note: 'Show: the Braavos synopsis (GOT510): three young girls looked over and whipped, two crying and sent away, the last punched, Arya beneath the sick girl’s face, stabbed in the eyes and chest again and again, gagged, her name revealed, Syrio recalled, called no one, the throat slit. His deceased step is 50/344; the Epilogue of A Dance with Dragons (site 344) orders it (#852).',
    },
  },
  'arys-oakheart': {
    '42:239': {
      source: DORNE5_239,
      note: 'Books: The Soiled Knight (site 239), cached synopsis: slipping through Sunspear at night to meet Arianne, Doran’s advice that Myrcella would be safer at the Water Gardens and his request not to write to King’s Landing, meaning to end it but overwhelmed, Arianne’s answers to his guilt, Myrcella a better ruler than Tommen, the eldest child ruling in Dorne, the move to keep her from those who would crown her, Quentyn and the Golden Company, and his oath to defend Myrcella’s right and protect Arianne’s birthright. His sworn-shield step is 42/239.',
    },
    '46:247': {
      source: DORNE5_247,
      note: 'Books: The Queenmaker (site 247), cached synopsis: Arianne worrying that Arys is wary of Darkstar, Myrcella told nothing by him, Arys drawing Arianne aside to tell her Tywin is dead, the night ride to the Greenblood and the barge, Areo stepping from the cabin with a dozen crossbowmen, Arys charging to protect his two princesses, hit by several bolts, reaching the deck and falling to Areo’s longaxe. His deceased step is 247; episode 46, which adapts the chapter, orders it.',
    },
  },
  'loras-tyrell': {
    '41:233': {
      source: EPISODE_41,
      note: 'Show: the King’s Landing synopsis (GOT501): Loras in bed with Olyvar, the birthmark shaped like Dorne, Margaery walking in and sending Olyvar away, the open secret, Tywin dead so no one will force Cersei to marry him, Cersei left free in King’s Landing to harass Margaery. Cersei II (site 233), the episode’s King’s Landing chapter, orders it.',
    },
    '44:episode': {
      source: EPISODE_44,
      note: 'Show: the King’s Landing synopsis (GOT504): the Faith Militant with the star carved on their foreheads, Lancel leading a squad to the practice yard, Loras sparring, Lancel proclaiming his perversions sins against the laws of gods and men, Loras dragged off. Cersei VII (site 258), where Cersei plots against Loras, orders it, as it does his show imprisoned step.',
    },
    '46:269': {
      source: EPISODE_46,
      note: 'Show: the King’s Landing synopsis (GOT506): the High Sparrow’s hearing, Loras denying the accusations, Margaery denying any knowledge, Olyvar called as Loras’s squire and confirming them, the birthmark shaped like Dorne, Loras’s shock and fury, a holy inquest, Loras and Margaery arrested. Cersei X (site 269), Margaery’s arrest, which the episode page’s In the books list names, orders it, as it does the other hearing stories of episode 46.',
    },
    '42:242': {
      source: KL5_242,
      note: 'Books: Jaime II (site 242), cached synopsis: in the White Sword Tower Jaime asks Loras about famous knights of the Kingsguard, Loras well versed but not knowing the lesser ones, Jaime saying they served as well or better, Loras on heroes remembered, Jaime on the infamous remembered too, and Criston Cole the Kingmaker as one not easily classed. Episode 42 adapts the chapter.',
    },
    '43:250': {
      source: KL5_250,
      note: 'Books: Cersei V (site 250), cached synopsis: Tommen riding at the quintain, Cersei berating Loras for teaching him to ride, Loras answering that there has been no master-at-arms since Aron Santagar was killed, Tommen asking for his horse so Loras can go on training him, Jaime mocking Cersei’s claim that Osmund is thrice the knight Loras is. Episode 43 orders it, as it does Cersei III.',
    },
    '44:chapter': {
      source: KL5_258,
      note: 'Books: Cersei VII (site 258), cached synopsis: the ironborn on the Shields, Loras saying Willas and Garlan have men but no ships, asking for the Redwyne fleet from the siege of Dragonstone, refused, then asking leave to lead the assault and promising Dragonstone within a fortnight; Cersei granting it, hoping he dies on the walls, over Pycelle’s objection. Episode 44 orders it, as it does Cersei VI.',
    },
    '44:262': {
      source: KL5_262,
      note: 'Books: Cersei VIII (site 262), cached synopsis: Aurane back from Dragonstone with word of its fall, Loras grievously wounded by boiling oil from the walls and lying dying, Aurane blaming him for a massacre in which thousands of the crown’s soldiers died storming the keep, Cersei carrying the news to Margaery herself and Margaery ordering her out. Loras is alive at 271. Episode 44 adapts the chapter. Added on the verifiers’ finding.',
    },
  },
  'bronn': {
    '42:242': {
      source: EPISODE_42,
      note: 'Show: the Crownlands synopsis (GOT502): at Castle Stokeworth with his betrothed, her elder sister to get the castle when their mother dies, mean people getting what is coming to them; Jaime’s news that Cersei has offered her hand to Ser Wyllis Bracken, Bronn’s fury, and the offer of a better girl with rights to a better castle for helping rescue Myrcella from Dorne. Lollys stays unnamed: her record is the books’ alone. His Dorne step is 42/242.',
    },
    '44:239': {
      source: EPISODE_44,
      note: 'Show: the Dorne synopsis (GOT504): the Pentoshi ship, Bronn’s guess about Tyrion, rowing ashore since Jaime cannot row one-handed, the snake roasted for breakfast, the worry that the captain will talk, the patrol, the sword planted in the sand and the dagger thrown into the lead sentry’s throat, the horse killed so Jaime can fight on foot, the bodies dragged off to bury. The page’s In the books list gives The Soiled Knight (site 239), which orders it.',
    },
    '46:247': {
      source: EPISODE_46,
      note: 'Show: the Water Gardens synopsis (GOT506): the Martell disguises, Jaime liking to improvise, Myrcella kissing Trystane, Trystane suspicious of the bloodstains and knocked down, Bronn fighting two of the Sand Snakes, Areo and the guards forcing them to drop their weapons, all taken into custody. His show captured step is 46/247.',
    },
    '47:266': {
      source: EPISODE_47,
      note: 'Show: the Water Gardens synopsis (GOT507): Bronn singing The Dornishman’s Wife, the Sand Snakes in the next cell (Obara annoyed), the barbs, the cut on his arm called a new scar, the undressing, the nosebleed and blurred vision, the slow-acting poison on her daggers hastened by his heart, and the antidote tossed once he agrees she is the most beautiful woman in the world. The youngest of the three is left unnamed: her record is the books’ alone. The page gives The Princess in the Tower (site 266), which orders it.',
    },
    '49:310': {
      source: EPISODE_49,
      note: 'Show: the Water Gardens synopsis (GOT509): the guards releasing Bronn while two sisters spar and Obara tries to sleep, the youngest mocking him, Areo leading him to the solar, the apology to Trystane, the one condition delivered by Areo’s elbow to his face as payback. The episode page gives the return to The Watcher (site 310), which orders it, as Myrcella’s and Trystane’s steps do.',
    },
  },
  'podrick-payne': {
    '41:267': {
      source: EPISODE_41,
      note: 'Show: the Vale synopsis (GOT501): Podrick planning the next move, Brienne wanting no one following her, the oath to Jaime to find the Stark girls, Arya refusing her protection, Pod unsafe in King’s Landing but safe now, the separate ways, and Littlefinger and Sansa’s carriage passing them. Alayne II (site 267), as for Brienne, orders it.',
    },
    '42:267': {
      source: EPISODE_42,
      note: 'Show: the Vale synopsis (GOT502): Podrick spotting Sansa and Petyr, Brienne sending him to ready the horses, her confrontation and Sansa’s refusal, the escape, the chase through a forest, Brienne fighting the men and Pod thrown from his horse, their reunion, his remark that both Stark girls refused her, her doubt about Littlefinger and the pursuit. Alayne II (site 267), as for episode 41, orders it.',
    },
    '45:309': {
      source: EPISODE_45,
      note: 'Show: the North synopsis (GOT505): Brienne and Podrick at an inn near Winterfell, Pod’s suggestion that Sansa may be better off there away from the Lannisters, Brienne’s answer about the Boltons who murdered her mother and brother, and the old servant, still loyal to the Starks, persuaded to get a message to Sansa. The Prince of Winterfell (site 309) orders it, as it does Brienne’s step.',
    },
    // The Riverlands and the Iron Islands, the fifth stage (#1873).
    '43:235': {
      source: RIVER5_235,
      note: 'Brienne II (Chapter 9): the skinny boy on a piebald rounsey seen at Rosby who runs off at Duskendale, the rider by the ruins of the Hollard castle, and Podrick asking to stay with her in the hope that finding Sansa may lead him back to Tyrion. His role step “Travelling with Brienne of Tarth” is at 34 / 235; no episode lists the chapter, so 43, the episode of Cersei III (238), orders the story, as Brienne’s.',
    },
    '43:chapter': {
      source: RIVER5_246,
      note: 'Brienne IV (Chapter 20): Pod catching Dick in the saddlebags after Brienne’s warning, the rider a couple of miles behind them, Pod left with the horses, his stone striking Shagwell in the head, and the rider turning out to be Hyle. “High Sparrow” (43) lists the chapter.',
    },
    '58:268': {
      source: RIVER5_268,
      note: 'Brienne VIII (Chapter 42): Pod and Hyle judged with Brienne before Lady Stoneheart, Oathkeeper and Tommen’s writ as proof that she is about Lannister business, the hood lowered on Catelyn, kill Jaime or hang, Hyle’s pleas and Podrick’s stoicism, and the nooses. The chapter ends with the three hoisted, so his `captured` step at 58 / 268 holds. “No One” (58) lists the chapter.',
    },
    '43:episode': {
      source: EPISODE_43,
      note: 'Show: the North synopsis (GOT503): Podrick and Brienne watching Petyr and Sansa approach Moat Cailin, his worry about losing sight of them, the story of how he became Tyrion’s squire, his praise and pride, her apology and the offer to teach him the sword and riding, and his question about Renly and her tale of the ball. Brienne IV (site 246), which the episode page lists, orders it, as it does Brienne’s step.',
    },
  },
  'jaqen-hghar': {
    // Braavos, the fifth stage (#1868), the show's alone.
    '42:232': {
      source: EPISODE_42,
      note: 'Show: the Braavos synopsis (GOT502): the elder man at the door refusing Arya despite Jaqen’s coin and her plea, the days outside, the coin thrown away, the young thugs scattering as the man appears, the coin returned, the face peeled off to show Jaqen’s, not Jaqen H’ghar but no one, what she must become, and her entry. Arya I (site 232), which the episode adapts, orders it, as his temple step does.',
    },
    '43:248': {
      source: EPISODE_43,
      note: 'Show: the Braavos synopsis (GOT503): Jaqen assisting a supplicant at the well, brushing off Arya’s wish to learn, stopping the girl who overstepped her bounds, Arya Stark’s clothes, stolen silver and sword, the clothes and silver thrown into the lagoon, Needle hidden, and the inner chamber where she helps wash the corpses. Arya II (site 248), which the episode adapts, orders it, as his Faceless Men step does.',
    },
    '46:260': {
      source: EPISODE_46,
      note: 'Show: the Braavos synopsis (GOT506): Jaqen testing Arya as she sleeps, her story with lies slipped in, the switch at each lie and again and again on the Hound, lying to herself as well; the sick girl persuaded to drink the well water and dying in peace, the Hall of Faces, the faces of the corpses washed in the temple, not ready to be no one but ready to be someone else. Cat of the Canals (site 260), which the episode adapts for Arya, orders it, as his relationships (#1860) do.',
    },
    '48:260': {
      source: EPISODE_48,
      note: 'Show: the Braavos synopsis (GOT508): Lanna the clam-seller and her believable backstory, the harbour, the thin man refusing a man’s boat, Jaqen on the insurer who often does not pay the families when a captain dies at sea, the order to kill him and the vial of poison as a gift. Cat of the Canals (site 260), which the episode adapts for Arya, orders it, as his relationships (#1860) do.',
    },
    '49:336': {
      source: EPISODE_49,
      note: 'Show: the Braavos synopsis (GOT509): Arya abandoning the thin man to follow Ser Meryn, back at the temple empty-handed, the lie that the thin man was not hungry and ordered no oysters, the promise for tomorrow, Jaqen seeming to suspect the lie but showing nothing. The episode page lists The Ugly Little Girl of A Dance with Dragons (site 336) for Arya, which orders it (#852).',
    },
    '50:260': {
      source: EPISODE_50,
      note: 'Show: the Braavos synopsis (GOT510): Arya returning the face after killing Meryn, Jaqen and the girl saying Meryn’s life was not hers to take and a debt must be paid, the girl seizing Arya, the vial drunk by Jaqen himself, his collapse, her cry that he was her friend, his voice behind her and his face on the girl, the man on the floor no one, the faces pulled off down to her own, and her sight lost. Cat of the Canals (site 260), which the episode adapts for Arya, orders it, as his relationships (#1860) do.',
    },
  },
  'robin-arryn': {
    '41:episode': {
      source: EPISODE_41,
      note: 'Show: the Vale synopsis (GOT501): Robin’s struggles sparring with another boy, watched by Littlefinger and Sansa, Yohn Royce agreeing to take him as his ward and train him but not optimistic about his abilities, and the Fingers given out while the pair head west. Alayne II (site 267), the Vale chapter the episode page lists, orders it, as it does his step.',
    },
    '41:236': {
      source: WF5_236,
      note: 'Books: Sansa I (site 236), cached synopsis: Marillion singing from his open cell after confessing to Lysa’s murder, Nestor Royce coming to investigate and hearing Sansa and Marillion, and Robert creeping into Sansa’s bed, as he has since his mother died, asking if she is his mother now, and Sansa saying yes to soothe him. Episode 41 orders it.',
    },
    '43:249': {
      source: WF5_249,
      note: 'Books: Alayne I (site 249), cached synopsis: the blockade of supplies, Robert irritable without eggs or bacon, still hearing Marillion every night and assured he is dead, another fit and Petyr’s suggestion of sweetsleep to a reticent Colemon, and the Lords Declarant’s demand to foster him at Runestone. Episode 43 orders it.',
    },
    '41:chapter': {
      source: WF5_267,
      note: 'Books: Alayne II (site 267), cached synopsis: Robert petulant about dressing for the descent, the household retreating before winter, Colemon’s worry about sweetsleep, poisonous over time, the basket down to Sky and the mules led by Mya Stone, Alayne carrying the shaking boy across the gorge, and Petyr naming Harry the Heir as Robert’s heir. Episode 41 orders it.',
    },
  },
  'yohn-royce': {
    '41:267': {
      source: EPISODE_41,
      note: 'Show: the Vale synopsis (GOT501): Yohn Royce agreeing to take Robin as his ward and train him to fight, not optimistic about his abilities as Robin spars, the Fingers given out as the destination and the road west taken, and Petyr’s distrust of the retainers and soldiers. Alayne II (site 267), the Vale chapter the episode page lists, orders it, as it does Robin’s step.',
    },
    '43:249': {
      source: WF5_249,
      note: 'Books: Alayne I (site 249), cached synopsis: Yohn among the Lords Declarant at the parley, Alayne’s fear that he will recognise her from Winterfell, the offer to sign the declaration and Yohn’s answer that they came to remove Petyr and foster Robert at Runestone, Bronze Yohn telling Lyn to up his steel since they are guests, and all agreeing to the year except Yohn. Episode 43 orders it, as it does his step.',
    },
  },
  'nestor-royce': {
    '41:236': {
      source: WF5_236,
      note: 'Books: Sansa I (site 236), cached synopsis: Nestor and his son arriving to investigate Lysa’s murder, Sansa naming Marillion, his confession that he could not bear to see her married to Petyr, the Royces’ dislike of him and the sky cells, Nestor’s warning about his cousin Yohn gathering lords, and the hereditary grant of the Gates of the Moon, which he held as castellan. Episode 41 orders it, as it does his step.',
    },
  },
  'mya-stone': {
    '41:267': {
      source: WF5_267,
      note: 'Books: Alayne II (site 267), cached synopsis: the household retreating before winter, the mules led by Mya Stone from Sky, Myranda Royce (pending, left unnamed as Nestor’s daughter) gossiping that Mya’s beloved Ser Mychel Redfort married one of Lord Yohn’s daughters, and Alayne’s belief that Lothor Brune likes Mya, the bastard daughter of Robert Baratheon, who is unaware. Episode 41 orders it.',
    },
  },
  'lyn-corbray': {
    '43:249': {
      source: WF5_249,
      note: 'Books: Alayne I (site 249), cached synopsis: Lyn fighting Jon Arryn at Gulltown at the onset of Robert’s Rebellion and beside him at the Trident, his elder brother Lyonel supporting Petyr, Lyn the only one of the eight Petyr worries about, Lady Forlorn drawn when Petyr refuses to leave or hand over Robert, the other lords enraged and Yohn telling him to put up his steel, Lyn stalking off, and Petyr’s word that he can be bought with gold, boys and promises. Episode 43 orders it, as it does his step.',
    },
  },
  'anya-waynwood': {
    '43:249': {
      source: WF5_249,
      note: 'Books: Alayne I (site 249), cached synopsis: the Lords Declarant’s parley, their aim to remove Petyr and foster Robert at Runestone, Petyr’s plan to foster other lords’ sons and his request that Lady Anya send Harrold Hardyng as his ward, scoffed at, Lyn drawing his sword, and the year agreed by all but Yohn. Episode 43 orders it, as it does her step.',
    },
  },
  'marillion': {
    '41:236': {
      source: WF5_236,
      note: 'Books: Sansa I (site 236), cached synopsis: Marillion singing day and night from his open sky cell, the confession to Lysa’s murder in return for his life and voice, Sansa naming him to Nestor Royce, his confession that he could not bear to see Lysa married to Petyr, and the Royces, who never liked him, confining him to the sky cells, where he will fall or jump. Episode 41 orders it, as it does his role and status steps.',
    },
    '43:249': {
      source: WF5_249,
      note: 'Books: Alayne I (site 249), cached synopsis: Robert still hearing Marillion singing every night, Alayne assuring him the bard is dead though she has not seen the body and no longer hearing the singing herself, the blockade, and the Lords Declarant camped below the Gates of the Moon and coming up to parley. Episode 43 orders it, as it does his death step.',
    },
  },
  'sansa-stark': {
    '41:episode': {
      source: EPISODE_41,
      note: 'Show: the Vale synopsis (GOT501): Robin sparring at Runestone, Yohn Royce taking him as his ward with little hope, the message hidden in a sleeve, the Fingers given out as the destination and the road west taken, the distrust of the retainers who saw them, a place the Lannisters will never find, and the carriage passing Brienne and Podrick. Alayne II (site 267), the Vale chapter the episode page lists, orders it, as it does her books-only step there.',
    },
    '42:267': {
      source: EPISODE_42,
      note: 'Show: the Vale synopsis (GOT502): Podrick spotting Sansa and Petyr at an inn, Brienne confronting them with her vow to Catelyn, Petyr recalling the charge of Renly’s murder and that Renly and Catelyn are dead, Sansa refusing, Petyr urging her to stay since the road is unsafe, the escape and the chase through a forest. No book tells the inn; Alayne II (site 267), the Vale chapter of episodes 41 and 43, orders it.',
    },
    '43:292': {
      source: EPISODE_43,
      note: 'Show: the North synopsis (GOT503): Moat Cailin, the realisation that the proposal is for her, rather dying than marrying Roose, Ramsay named as the groom, nobody looking for her there and the chance of revenge, her agreement; the Boltons’ welcome accepted with the politeness that protected her in King’s Landing, her old room and the servant’s welcome, and Reek hiding his face. Reek II (site 292), which the episode page lists, orders it, as it does her step.',
    },
    '44:292': {
      source: EPISODE_44,
      note: 'Show: the Winterfell synopsis (GOT504): the crypts and Lyanna’s tomb, Lyanna dead before Sansa was born, Petyr’s tale of the tourney at Harrenhal and the crown of winter roses laid in Lyanna’s lap past Elia, the abduction and the rebellion, Sansa’s answer, Petyr in riding clothes summoned by Cersei, the plan (Stannis likely to win and make her ruler of the North, or the marriage to work from within), the kiss and his departure. No Winterfell chapter of the books is listed; Reek II (site 292), as for episode 43, orders it.',
    },
    '45:309': {
      source: EPISODE_45,
      note: 'Show: the North synopsis (GOT505): the maid carrying Brienne’s message, allies in the North, the candle in the highest window of the Broken Tower, Myranda’s false friendliness and the kennels, Reek in a cage shaking his head at the name Theon and warning her, the dinner apology for Bran and Rickon, Reek to give her away, Walda announcing a boy, Ramsay distressed and Sansa delighted. The Prince of Winterfell (site 309), which the episode page lists, orders it, as it does Brienne’s step.',
    },
    '46:309': {
      source: EPISODE_46,
      note: 'Show: the Winterfell synopsis (GOT506): Myranda at the bath and the three other girls Ramsay victimised once they bored him (unnamed: Tansy stays pending), Sansa asking how long she has loved Ramsay and dismissing her as a Stark of Winterfell, shaken; the refused arm, Reek giving her away in front of the godswood with Roose officiating before many northern lords, the questions in the bedchamber, the torn dress and the rape with Reek made to stay. The Prince of Winterfell (site 309) orders it, as it does her wife step.',
    },
    '47:318': {
      source: EPISODE_47,
      note: 'Show: the North synopsis (GOT507): locked in her chamber since the wedding and visited by Ramsay every night, Reek bringing food and telling her to obey, the betrayal recalled, the name Theon and the promise to light the candle, the candle taken to Ramsay’s room; the corkscrew on the ramparts, Ramsay’s boast about Stannis and the Wardenship, the unborn trueborn child, and the crucified, partly flayed old woman. The episode page lists A Ghost in Winterfell (site 318) for Winterfell, which orders it.',
    },
    '48:323': {
      source: EPISODE_48,
      note: 'Show: the Winterfell synopsis (GOT508): Sansa confronting Reek over the betrayal, no escaping Ramsay, Theon caught and tortured until no Theon was left, her wish to do the same, Reek deserving it for killing those boys, the admission that they were two farm boys, not Bran and Rickon, and Reek breaking down and running out when called Theon. Theon I (site 323), which the episode page lists, orders it.',
    },
    '50:323': {
      source: EPISODE_50,
      note: 'Show: the North synopsis (GOT510): the corkscrew, the candle lit, the Boltons clashing with Stannis’s army, the attempt to slip out, Myranda and Reek on the ramparts, the bow and the heir, Theon breaking the Boltons’ hold, the misfire and Myranda’s fall to her death, Ramsay returning, and the jump hand in hand. Theon I (site 323), which the episode page lists, orders it, as it does her step.',
    },
    '41:236': {
      source: WF5_236,
      note: 'Books: Sansa I (site 236), cached synopsis: Marillion singing day and night from his open sky cell, the confession to Lysa’s murder bought with his life and his voice, Sansa told to corroborate it and afraid her lies will be seen through, her testimony to Nestor and Albar Royce made convincing by her fright and tears, and Robert in her bed asking if she is his mother now. No episode lists the chapter; episode 41 orders it, as it does the chapter’s steps.',
    },
    '43:249': {
      source: WF5_249,
      note: 'Books: Alayne I (site 249), cached synopsis: Alayne’s influence at the Eyrie, the Lords Declarant’s armies below the Gates of the Moon, her assurance to Robert that Marillion is dead though she has not seen the body, her fear that Yohn Royce will recognise her from Winterfell and Petyr’s answer, the parley with Lyn Corbray drawing his sword, the year granted, and Petyr’s lesson that night: older lords may die, Lyn can be bought. No episode lists the chapter; episode 43 orders it, as it does the chapter’s steps.',
    },
    '41:chapter': {
      source: WF5_267,
      note: 'Books: Alayne II (site 267), cached synopsis: coaxing Robert down for the descent, the basket and the mules led by Mya Stone, Nestor’s daughter’s gossip and Alayne’s stumble at the news that Eddard’s bastard commands the Night’s Watch, Robert carried across the gorge, and Petyr’s gift at the Gates of the Moon: the contract with Harry the Heir, whose approval she must win before a betrothal, Robert’s heir, and the knights of the Vale rallying to win back Winterfell when she comes out as a Stark. Episode 41 orders it, as it does her step.',
    },
  },
  'arya-stark': {
    // Braavos, the fifth stage (#1868).
    '42:episode': {
      source: EPISODE_42,
      note: 'Show: the Braavos synopsis (GOT502): the arrival with the captain, the boat to the House of Black and White, the old man refusing her despite Jaqen’s coin, the days outside reciting the names, the coin tossed into the water, the young thugs after her food and Needle scattering when the man appears, the coin returned, the face peeled off to show Jaqen’s, no one, and Arya let in. The captain stays unnamed: Ternesio Terys is the books’ record. Arya I (site 232), the chapter the episode page lists first for Arya, orders it, as her temple step does.',
    },
    '43:episode': {
      source: EPISODE_43,
      note: 'Show: the Braavos synopsis (GOT503): Arya cleaning the sanctuary, Jaqen helping a supplicant drink from the well and brushing her off, the girl striking her each time she says no one, Jaqen stepping in and naming Arya Stark’s clothes, stolen silver and sword, the clothes tied to a rock and thrown into the lagoon with the silver, Needle hidden in a seawall, and the inner chamber where she helps wash the corpses. The girl is unnamed: the waif is the books’ record. Arya II (site 248), which the episode adapts, orders it.',
    },
    '46:260': {
      source: EPISODE_46,
      note: 'Show: the Braavos synopsis (GOT506): the corpse washed, the door latched by the girl, the game of faces asked for, the girl’s story of a stepmother’s poison and her question whether Arya believed it, Jaqen’s switch at each lie, hardest on the Hound, lying to herself; the grieving father, the sick girl told a false story of a healing well, her peaceful death, and the Hall of Faces: not ready to be no one, ready to be someone else. Cat of the Canals (site 260), which the episode adapts, orders it, as her relationships (#1860) do.',
    },
    '48:260': {
      source: EPISODE_48,
      note: 'Show: the Braavos synopsis (GOT508): Arya as Lanna the clam-seller with an elaborate backstory, sent to the harbour, the thin man refusing to insure a man’s boat, Jaqen on the insurer who often does not pay the families of captains lost at sea, the order to kill him, the vial of poison as a gift, the girl of the temple sceptical. Cat of the Canals (site 260), which the episode adapts, orders it, as her relationships (#1860) do; her step for the new name is 48/248.',
    },
    // Split from the books' story of The Ugly Little Girl at the same
    // pair, whose note is in chronicle-sources-got-6.mjs (#1976).
    '49:episode': {
      source: EPISODE_49,
      note: 'Show: the Braavos synopsis (GOT509): Lanna’s cart and the poisoned oysters for the thin man, Mace and Ser Meryn stepping off the boat, Meryn one of the names on her list, the mission abandoned, Meryn followed to a brothel at night, the doorman Brusco and a regular customer letting her in, the shutters, the girls turned down as too old, a very young girl accepted; then the lie to Jaqen that the thin man did not want oysters, and the promise for tomorrow. The episode page lists The Ugly Little Girl of A Dance with Dragons (site 336) for Arya, which orders it (#852).',
    },
    '50:episode': {
      source: EPISODE_50,
      note: 'Show: the Braavos synopsis (GOT510): Meryn whipping three girls in the brothel, two sent away, the last punched, Arya wearing Ghita’s face, the stabbing, Syrio recalled, the throat cut; the face returned at the temple, Jaqen and the girl saying Meryn’s life was not hers to take and a debt must be paid, Jaqen drinking the poison and falling, Jaqen’s face on the girl, the faces pulled from the body down to her own, and her sight lost. The sick girl stays unnamed, as she is in the episode 46 story. Cat of the Canals (site 260), which the episode adapts, orders it, as her blind step does.',
    },
    '42:chapter': {
      source: BRAAVOS5_232,
      note: 'Books only: Arya I (site 232), cached synopsis: the wish that Captain Ternesio Terys sail for the Wall, Syrio and perhaps Jaqen from Braavos, the sailors and the captain trying to make her learn their names, the Titan, the captain’s elder son rowing her ashore before customs, the House of Black and White dark with statues and the dead or dying, the robed man with a kind voice asking her name until she admits it, no fear of death, the decaying face seen through, and his question whether she is hungry. Episode 42 adapts the chapter.',
    },
    '43:chapter': {
      source: BRAAVOS5_248,
      note: 'Books only: Arya II (site 248), cached synopsis: the daily question and no one, the lie, the chores and the people who come to light candles, die or speak with the priest, the names she whispers, the god who decides who dies, her things given up but Needle hidden under a stone, Arya made a novice with the waif teaching her languages and lies, Jaqen’s name unknown to the priest and years of prayer, sacrifice and study, then sent to a fishmonger to learn Braavosi, the name Cat. The fishmonger stays unnamed until his gate (49 / 260). Episode 43 adapts the chapter.',
    },
    '50:chapter': {
      source: BRAAVOS5_260,
      note: 'Books only: Cat of the Canals (site 260), cached synopsis: clams sold by day, a bed with Brusco’s daughters by night, three new things each time, three days at each black moon at the temple, Dareon met after the Happy Port and her anger at his broken vows, the coin and a pair of new boots for Brusco, the waif’s poisons, Dareon dead with his throat slit, Arya of House Stark, the warm milk from the waif and her blindness in the morning. Episode 50, which adapts the chapter and comes after Brusco’s gate (49), orders it, as her blind step does.',
    },
  },
  'theon-greyjoy': {
    '43:309': {
      source: EPISODE_43,
      note: 'Show: the North synopsis (GOT503): Reek serving lunch while Roose scolds Ramsay for flaying Lord Cerwyn and his family, a marriage as the way to hold the North, Sansa brought by Petyr to marry Ramsay, and Reek hiding his face from her while struggling not to call out. The Prince of Winterfell (site 309), which the episode page lists, orders it, as it does his servant step.',
    },
    '45:309': {
      source: EPISODE_45,
      note: 'Show: the North synopsis (GOT505): Myranda leading Sansa to the kennels, Reek asleep in a cage, shaking his head at the name Theon and warning her, his confession to Ramsay and the feigned punishment and forgiveness, the forced apology at dinner for Bran and Rickon, and Ramsay’s suggestion that Reek give her away as the closest thing she has to kin. The Prince of Winterfell (site 309) orders it.',
    },
    '46:309': {
      source: EPISODE_46,
      note: 'Show: the Winterfell synopsis (GOT506): Reek fetching Sansa and pleading that Ramsay will punish him, her cold refusal, Reek giving her away in front of the godswood with Roose officiating before many northern lords and Ramsay letting him call himself Theon Greyjoy, the order to stay in the bedchamber, and Reek crying silently during the rape. The Prince of Winterfell (site 309) orders it.',
    },
    '47:318': {
      source: EPISODE_47,
      note: 'Show: the North synopsis (GOT507): Reek bringing food, Sansa begging for help, his advice to obey, the betrayal recalled and his apologies, the candle at the top of the Broken Tower and the promise under the name Theon Greyjoy, Reek trudging through the snow into Ramsay’s room, and Ramsay later revealing that Reek told him everything. A Ghost in Winterfell (site 318), which the episode page lists, orders it.',
    },
    '48:323': {
      source: EPISODE_48,
      note: 'Show: the Winterfell synopsis (GOT508): Sansa confronting Reek, no escaping Ramsay, Theon caught and tortured until no Theon was left, Reek deserving it for killing those boys, Sansa’s demand and the admission that they were two farm boys, and Reek breaking down and running out, crying that he is Reek, not Theon. Theon I (site 323), which the episode page lists, orders it.',
    },
    '50:323': {
      source: EPISODE_50,
      note: 'Show: the North synopsis (GOT510): Myranda and Reek stopping the fleeing Sansa on the ramparts during the clash with Stannis’s army, the bow and the heir, Theon breaking the Boltons’ hold, the misfire and Myranda hurled to her death, Ramsay returning, and the jump hand in hand hoping for deep snow. Theon I (site 323), which the episode page lists, orders it, as it does his step.',
    },
  },
  'roose-bolton': {
    '43:304': {
      source: EPISODE_43,
      note: 'Show: the North synopsis (GOT503): Roose scolding Ramsay over Lord Cerwyn, terror unable to sustain their hold, the Boltons outnumbered, the pact with the Lannisters dead with Tywin, marriage as the way to cement Bolton control, the welcome to Sansa, his suspicion of Littlefinger’s motives and the demand to read his messages. Reek III (site 304), which the episode page lists for Roose’s rebuke, orders it.',
    },
    '45:309': {
      source: EPISODE_45,
      note: 'Show: the North synopsis (GOT505): the dinner apology and Roose’s distracted consent to Reek giving her away, Walda’s announcement of a boy to check a complacent Ramsay, the reprimand after dinner, the story of Ramsay’s conception (the miller’s wife, the hanged husband, the baby kept), Stannis’s army at Castle Black and his designs on the North, and Ramsay’s help asked and given. The Prince of Winterfell (site 309) orders it.',
    },
    '48:323': {
      source: EPISODE_48,
      note: 'Show: the Winterfell synopsis (GOT508): Roose maintaining that the army must wait inside Winterfell, supplied for six months of siege, starving out Stannis’s forces until mutiny breaks them, and Ramsay’s plan to defeat Stannis decisively with just twenty good men. Theon I (site 323), which the episode page lists, orders it.',
    },
  },
  'stannis-baratheon': {
    '47:314': {
      source: EPISODE_47,
      note: 'Show: the North synopsis (GOT507): the camp in a violent snowstorm, forty horses dead, the Stormcrows fled, Davos urging a return to Castle Black, Stannis refusing to retreat or be stuck there for years while the Boltons regain strength, his question to Melisandre about victory at Winterfell, her call for a sacrifice of king’s blood implying Shireen, and his fury. The King’s Prize (site 314), which the episode page lists and where the books march him on Winterfell, orders it, as it does his step.',
    },
    '49:344': {
      source: EPISODE_49,
      note: 'Show: the North synopsis (GOT509): the raid on the camp, the watchmen ordered executed and the dead horses slaughtered, Davos sent to Castle Black so he will not be there to stop what follows, Stannis and Shireen on the Dance of the Dragons and choosing, her offer to help, the pyre before the soldiers, Melisandre setting it on fire, Selyse breaking and restrained, and Shireen burning to death as Stannis looks away. Chapter 344, the last, orders it, as it does Shireen’s show death.',
    },
    '50:344': {
      source: EPISODE_50,
      note: 'Show: the North synopsis (GOT510): the melting snow, the march prepared, nearly half the men deserted with the sellswords and their horses, Selyse hanged in grief for Shireen, Melisandre fled, the Bolton cavalry meeting his tired, unhorsed army before the siege, the rout, Stannis wounded fighting off two soldiers against a tree, and Brienne’s declaration and sword. Chapter 344, the last, orders it, as it does his defeat step and his show death.',
    },
    // The Wall, the fifth stage (#1869).
    '41:282': {
      source: EPISODE_41,
      note: 'Show: the Wall synopsis (GOT501): Stannis on top of the Wall, his plan to retake the North from Roose Bolton with the free folk, Jon sent to persuade Mance to bend the knee for freedom and land, the refusal and the sentence, Mance before Stannis on the night of the execution wishing him luck in the wars to come, the pyre lit by Melisandre and Jon’s merciful arrow. Jon III of A Dance with Dragons (site 282), the burning, orders it.',
    },
    '42:223': {
      source: EPISODE_42,
      note: 'Show: the Wall synopsis (GOT502): Stannis showing Jon the reply of Lady Lyanna Mormont, ten years old, that the Mormonts know only the King in the North whose name is Stark, Jon on the northerners following only their own, and the offer to legitimize him as Jon Stark, Lord of Winterfell, if he leaves the Watch, to rally the North against the Boltons, Freys and Lannisters. Jon XII of A Storm of Swords (site 223), the episode’s choosing, orders it.',
    },
    '43:279': {
      source: EPISODE_43,
      note: 'Show: the Wall synopsis (GOT503): Stannis failing to talk Jon into the offer, Jon on the Watch’s neutrality and asking when Stannis will leave as the stores are short, Stannis leaving soon to face the Boltons before the snows trap him, the prisoners left to Jon, Alliser suggested for Eastwatch-by-the-Sea, and Stannis nodding in approval across the courtyard at Janos’s beheading. Jon II of A Dance with Dragons (site 279) orders it.',
    },
    '44:279': {
      source: EPISODE_44,
      note: 'Show: the Wall synopsis (GOT504): Stannis, Selyse and Shireen watching Jon train recruits, Selyse fearing Stannis wishes Jon were his son since she gave him only stillbirths, Stannis saying it was not her fault, Melisandre asking not to be left behind as at the Blackwater, Shireen asking if he is ashamed of her, the Dornish trader’s doll, the Stone Men of Valyria refused, every healer summoned, and the hug. Jon II of A Dance with Dragons (site 279) orders it.',
    },
    '45:314': {
      source: EPISODE_45,
      note: 'Show: the Wall synopsis (GOT505): Stannis in the library with Sam and Gilly, Randyll Tarly’s victory over Robert at Ashford, the White Walker killed with dragonglass, the dragonglass on Dragonstone and the order to keep researching, the march on Winterfell set for the next morning, Davos suggesting they wait for Jon, Stannis refusing to give the Boltons time and taking Selyse and Shireen, unsafe among criminals, and the army leaving with Stannis and Melisandre at its head. His march step is 45/314, which orders it.',
    },
  },
  'melisandre': {
    // The Wall, the fifth stage (#1869).
    '41:282': {
      source: EPISODE_41,
      note: 'Show: the Wall synopsis (GOT501): Melisandre sent to fetch Jon, the ride up the Wall that discomfits him, Stannis wanting the free folk, Mance refusing and sentenced to burn, Melisandre lighting the pyre, Mance starting to scream and the arrow shot by Jon; the Melisandre page (GOT501) adds that she denounces him as a King of Lies and proclaims Stannis the one true king. Jon III of A Dance with Dragons (site 282) orders it.',
    },
    '44:279': {
      source: EPISODE_44,
      note: 'Show: the Wall synopsis (GOT504): Melisandre siding with Stannis on Shireen’s greyscale and her father’s blood, asking after Selyse leaves whether she will be left behind as at the Blackwater, Stannis assuring her she will come, her visit to Jon for Winterfell and his knowledge of the castle, life or death, the undone dress, Jon refusing for his vows and Ygritte, and her parting words, Ygritte’s. Jon I of A Dance with Dragons (site 275) is her approach in the books; Jon II (site 279) orders it, as the episode’s other Wall stories.',
    },
    '47:314': {
      source: EPISODE_47,
      note: 'Show: the In the North synopsis (GOT507): the camp in the storm, Stannis asking Melisandre if she is sure of victory, the vision in the flames he is no longer sure of, her assurance and the sacrifice of king’s blood that implies Shireen, and Stannis furious ordering her out. The King’s Prize of A Dance with Dragons (site 314), the snowstorm the episode lists, orders it, as Stannis’s march step and his Winterfell-group story of the episode do.',
    },
    '49:344': {
      source: EPISODE_49,
      note: 'Show: the In the North synopsis (GOT509): Melisandre gazing into her brazier as the tents burst into flames, the soldiers gathered at the pyre with Melisandre before it, Shireen tied to the stake and soothed, Stannis and Selyse in the crowd, the life offered to the Lord of Light to lift the blizzard, the pyre lit, Selyse rushing forward and restrained, and Shireen burning to death. Ordered at 344, as Shireen’s show death step and Stannis’s Winterfell-group story of the episode are (#852).',
    },
    '50:344': {
      source: EPISODE_50,
      note: 'Show: the In the North synopsis (GOT510): Melisandre elated as the snow melts, half the men deserted, Selyse hanged, the general reporting Melisandre fled; the Wall synopsis (GOT510): her silent, despondent return to Castle Black, Davos asking after Shireen and letting her go. Ordered at 344, as Selyse’s show death step and Stannis’s Winterfell-group story of the episode are (#852).',
    },
  },
  'davos-seaworth': {
    // The Wall, the fifth stage (#1869).
    '43:279': {
      source: EPISODE_43,
      note: 'Show: the Wall synopsis (GOT503): Davos, preparing to leave with Stannis, inviting Jon to ponder the second-to-last stanza of the oath, the shield that guards the realms of men, and assuring him that Stannis advises him because the king likes him; the Davos Seaworth and Olly pages (GOT503) add that he has Olly recite the oath and stops him at that line, which may mean more than guarding the realm from beyond the Wall. Jon II of A Dance with Dragons (site 279) orders it.',
    },
    '45:314': {
      source: EPISODE_45,
      note: 'Show: the Wall synopsis (GOT505): Stannis telling Davos they march on Winterfell the next morning, Davos suggesting they wait for Jon and the wildlings, Stannis refusing since delay helps the Boltons, Selyse and Shireen to come as they are not safe among criminals, and the army setting out with Stannis and Melisandre at its head. Stannis’s march step is 45/314, which orders it.',
    },
    '47:314': {
      source: EPISODE_47,
      note: 'Show: the In the North synopsis (GOT507): the camp in a violent snowstorm, Davos reporting forty horses dead and more to die by sunset, the Stormcrows fled in the night, his counsel to go back to Castle Black for want of food, Stannis refusing to be known as the king who ran and fearing years at Castle Black while the Boltons regain strength, and Davos leaving. The King’s Prize of A Dance with Dragons (site 314), the snowstorm the episode lists, orders it, as Stannis’s march step and his Winterfell-group story of the episode do.',
    },
    '49:344': {
      source: EPISODE_49,
      note: 'Show: the In the North synopsis (GOT509): Ramsay and twenty men burning the food and siege weapons, hundreds of horses dead, Davos on too little food to go back or forward, Stannis sending Davos to Castle Black to ask Jon for supplies rather than a messenger, and Davos’s goodbye to Shireen with the carved stag and his son Matthos’s wish that he learn to read. Ordered at 344, as Shireen’s show death step and Stannis’s Winterfell-group story of the episode are (#852).',
    },
    '50:341': {
      source: EPISODE_50,
      note: 'Show: the Wall synopsis (GOT510): Davos back at Castle Black on Stannis’s orders urging Jon to win the wildlings, Jon refusing as it is not their fight, Melisandre returning speechless and despondent, Davos pressing her about Shireen, her silence and empty look, and Davos letting her leave. Jon XIII of A Dance with Dragons (site 341), the episode’s Wall chapter, orders it.',
    },
  },
  'selyse-baratheon': {
    // The Wall, the fifth stage (#1869).
    '42:223': {
      source: EPISODE_42,
      note: 'Show: the Wall synopsis (GOT502): Selyse interrupting Shireen’s lesson with Gilly, dismissing Sam and Gilly, and lecturing Shireen that wildlings could use Gilly to harm Stannis through her; Shireen doubting it. The Selyse Baratheon page (GOT502) adds that Stannis conquered Gilly’s people and that Selyse calls Shireen naive despite her reading. Jon XII of A Storm of Swords (site 223) orders it.',
    },
    '44:279': {
      source: EPISODE_44,
      note: 'Show: the Wall synopsis (GOT504): Selyse, Stannis and Shireen watching Jon train recruits, Selyse fearing Stannis wishes Jon were his son as she gave him only stillbirths and weakness, Stannis saying it was not her fault, Melisandre taking Stannis’s side on Shireen’s greyscale and her father’s blood, and Selyse departing. Jon II of A Dance with Dragons (site 279) orders it.',
    },
    '49:344': {
      source: EPISODE_49,
      note: 'Show: the In the North synopsis (GOT509): the soldiers at the pyre with Melisandre, Stannis and Selyse in the crowd, Shireen tied to the stake begging them, Selyse insisting aloud that the Lord of Light wants it, the pyre lit, Selyse breaking, rushing forward and begging, restrained, and sinking to the ground sobbing as Shireen burns. Ordered at 344, as Shireen’s show death step and Stannis’s Winterfell-group story of the episode are (#852).',
    },
    '50:344': {
      source: EPISODE_50,
      note: 'Show: the In the North synopsis (GOT510): the snow melting and Melisandre elated, Stannis still grieving and preparing to march, nearly half the men deserted, the sellswords with all the horses, the soldier reporting that Selyse hanged herself out of grief for her daughter, Stannis viewing her body, and the general reporting that Melisandre has fled. Her show death step is 50/344, which orders it.',
    },
  },
  'shireen-baratheon': {
    // The Wall, the fifth stage (#1869).
    '42:223': {
      source: EPISODE_42,
      note: 'Show: the Wall synopsis (GOT502): Shireen teaching Gilly to read with Sam present, Gilly asking about the greyscale scars and telling of her two sisters driven mad before Craster put them out of their misery, Selyse dismissing Sam and Gilly and warning Shireen that wildlings could use Gilly to harm Stannis through her, and Shireen doubting it. Jon XII of A Storm of Swords (site 223) orders it.',
    },
    '44:279': {
      source: EPISODE_44,
      note: 'Show: the Wall synopsis (GOT504): Shireen with her parents as Jon trains recruits, her visit to Stannis’s chambers, his apology for Castle Black, her gladness at not being left at Dragonstone as Selyse wanted, the question whether he is ashamed of her, the Dornish trader’s doll, the advice to send her to the Stone Men, every healer, apothecary and maester summoned, and the hug returned after a pause. Jon II of A Dance with Dragons (site 279) orders it.',
    },
    '49:344': {
      source: EPISODE_49,
      note: 'Show: the In the North synopsis (GOT509): Shireen reading of the Dance of the Dragons, Davos’s goodbye and the carved stag, Stannis visibly shaken asking about her reading, her answer that she would have chosen neither side, her wish to help as his daughter, the embrace and the plea for forgiveness, the soldiers tying her to the stake, her pleas to her mother and father, Melisandre lighting the pyre and her death. Her show death step is 49/344, which orders it.',
    },
  },
  'brienne-of-tarth': {
    '41:267': {
      source: EPISODE_41,
      note: 'Show: the Vale synopsis (GOT501): Podrick planning their next move, Brienne wanting no one following her, the oath to Jaime to find the Stark girls, Arya not wanting her protection, Pod unsafe in King’s Landing but safe now and free to go his own way, and Littlefinger and Sansa’s carriage passing them unawares. Alayne II (site 267), the chapter the episode page lists for that road, orders it.',
    },
    '42:267': {
      source: EPISODE_42,
      note: 'Show: the Vale synopsis (GOT502): Pod spotting Sansa and Petyr at the inn, Brienne’s vow to Catelyn, the charge of Renly’s murder, Sansa’s refusal and Petyr’s urging to stay, the escape and the fight in the forest, Pod’s remark that both Stark girls refused her, her doubt that Sansa is safe with Littlefinger, and the pursuit. No book tells the inn; Alayne II (site 267), as for episode 41, orders it.',
    },
    '45:309': {
      source: EPISODE_45,
      note: 'Show: the North synopsis (GOT505): Brienne and Podrick at an inn near Winterfell, Pod’s suggestion that Sansa is better off there and Brienne’s answer about the Boltons who murdered her mother and brother, the servant still loyal to the Starks persuaded by her allegiance to Catelyn, and the maid carrying the message: a candle in the highest window of the Broken Tower. The Prince of Winterfell (site 309) orders it, as it does her step.',
    },
    '50:344': {
      source: EPISODE_50,
      note: 'Show: the North synopsis (GOT510): Podrick’s warning of Stannis’s arrival, Brienne leaving her watch for Sansa’s signal, the wounded Stannis found after the battle, her declaration that her king was killed by his brother’s shadow that bore his face, Stannis telling her to do her duty, and the swing of her sword after a moment’s hesitation. Chapter 344, the last, orders it, as it does his show death.',
    },
    // The Riverlands and the Iron Islands, the fifth stage (#1873).
    '43:230': {
      source: RIVER5_230,
      note: 'Brienne I (Chapter 4): the search without saying Sansa’s name, Illifer and Creighton past Rosby, the Lothston bat on the shield Jaime took from Harrenhal, Illifer naming her as Renly’s murderess and her denial, Shadrich seeking Sansa for Varys’s gold, and Brienne slipping off from the Old Stone Bridge inn, swearing not to fail Jaime as she failed Renly and Catelyn. “High Sparrow” (43) lists the chapter.',
    },
    '43:235': {
      source: RIVER5_235,
      note: 'Brienne II (Chapter 9): the bald maester of the Dun Fort on those who asked after Dontos and Sansa, the Defiance of Duskendale (Darklyn taking Aerys hostage, the Darklyns and Hollards killed or attainted, Dontos spared at Barristan’s asking), the castellan’s word, the dwarf brother at the Seven Swords on a man in Maidenpool who “fooled a fool”, and Podrick caught by the ruined Hollard castle. Nimble Dick goes unnamed: his gate is 240. No episode lists the chapter; 43, the episode of Cersei III (238), orders it, as the records’ steps for this cast do.',
    },
    '43:240': {
      source: RIVER5_240,
      note: 'Brienne III (Chapter 14): the Serrett serjeant at the gates and the farmer’s eggs and wife, Hyle sparing her the fight, Randyll at the fishmarket on Renly and Tarth, the king’s writ, Sansa in neither Maidenpool nor the Vale since Lysa is dead, the Highgarden wager remembered at the Stinking Goose, and Nimble Dick’s fool and the smugglers’ cove. “High Sparrow” (43) lists the chapter.',
    },
    '43:chapter': {
      source: RIVER5_246,
      note: 'Brienne IV (Chapter 20): Pod catching Dick in the saddlebags, the trap at the Whispers, Shagwell killing Dick with his morningstar, his word on Rorge heading for Saltpans and on Lord Stark’s daughter last seen with Sandor Clegane, Pyg and Timeon cut down, Pod’s stone, the grave dug before Shagwell attacks and dies, the two dragons, and Hyle laughing from the wall, sent by Randyll. “High Sparrow” (43) lists the chapter.',
    },
    '57:251': {
      source: RIVER5_251,
      note: 'Brienne V (Chapter 25): Hyle’s report to Randyll of three Mummers killed, Randyll’s warning, Hyle’s plan for the Hound, who has not joined Beric, whose band had no part in the Saltpans raid (Tarly’s rumour), the septon who knows the riverlands, Hyle no longer in Tarly’s service, and Meribald on broken men. No season-5 episode lists the chapter; “The Broken Man” (57) does, and orders it, as it does Hyle’s step at 57 / 251.',
    },
    '44:257': {
      source: RIVER5_257,
      note: 'Brienne VI (Chapter 31): the Elder Brother knowing she means Sansa, the wrong Stark (the Hound captured Arya), Sandor dead and buried by him, the helm taken by another outlaw who raided Saltpans, the Elder Brother’s past at the Trident, and Brienne’s tears and vow. No episode lists the chapter; 44, the episode of Cersei VII (258), orders it.',
    },
    '37:263': {
      source: RIVER5_263,
      note: 'Brienne VII (Chapter 37): the hanged men with rock salt in their mouths, probably Saltpans raiders hanged by Lord Beric’s band, Gendry’s likeness to Renly and to Robert, Biter among the riders, the leader in the Hound’s helm threatening Willow, Rorge run through by Oathkeeper and dying, and Biter breaking her face and forearm and biting her while swords clash. No episode lists the chapter; 37, the pair of Rorge’s death step (37 / 263), orders it.',
    },
    '58:268': {
      source: RIVER5_268,
      note: 'Brienne VIII (Chapter 42): Biter dead by Gendry’s spear, Thoros on Lord Beric’s fire gone out and a grimmer shadow, Oathkeeper and the writ signed by Tommen laid before Lady Stoneheart, the hood lowered on Catelyn, the kiss of life that ended Beric, the choice between killing Jaime and hanging, and the three hoisted as Brienne screams a word. The chapter ends with the nooses tightening, so her `captured` step at 58 / 268 holds. “No One” (58) lists the chapter.',
    },
    '43:episode': {
      source: EPISODE_43,
      note: 'Show: the North synopsis (GOT503): Brienne and Podrick watching Petyr and Sansa approach Moat Cailin, bypassing the castle since she knows where they are going, Pod’s story of becoming Tyrion’s squire, her apology and the offer of sword and riding lessons, the ball her father held and Renly’s dance, her love for Renly though he cared only for men, and her plan to kill Stannis for the shadow resembling him. Brienne IV (site 246), which the episode page lists, orders it, as it does her step.',
    },
  },
  'margaery-tyrell': {
    '43:episode': {
      source: EPISODE_43,
      note: 'Show: the King’s Landing synopsis (GOT503): the crowd cheering her, the wedding, the consummation, the talk of the future, Margaery persuading Tommen that Cersei will keep treating him as a child while she stays in the city, and Cersei’s visit the next morning, Margaery gloating over her exhausting night and rubbing her queenship in. Cersei III (site 238), the wedding the episode adapts, orders it, as it does her queen step.',
    },
    '44:episode': {
      source: EPISODE_44,
      note: 'Show: the King’s Landing synopsis (GOT504): Margaery furious at Tommen over Loras’s arrest, weeping to sway him, his failure at the Great Sept, and her departure to bring Olenna back to the capital. Cersei VII (site 258), where Cersei plots against Loras, orders it, as it does Loras’s show arrest.',
    },
    '46:269': {
      source: EPISODE_46,
      note: 'Show: the King’s Landing synopsis (GOT506): the High Sparrow’s hearing, Loras’s denial, Margaery’s denial, Olyvar as Loras’s squire testifying that Margaery once walked in on them, the birthmark, Loras held for a holy inquest and Margaery arrested for bearing false witness, calling for a paralysed Tommen. Cersei X (site 269), the Tyrell arrest the episode adapts, orders it, as it does her imprisoned step.',
    },
    '47:episode': {
      source: EPISODE_47,
      note: 'Show: the King’s Landing synopsis (GOT507): Cersei bringing food to her cell, Margaery refusing it and saying she knows who had her and Loras imprisoned, mocking Cersei’s lies, innocence and decency as what Tommen loves in her, Cersei’s word that the trial will soon begin, the stew thrown and Cersei told to get out. Cersei X (site 269), which the episode adapts, orders it.',
    },
    '43:chapter': {
      source: KL5_238,
      note: 'Books: Cersei III (site 238), cached synopsis: Cersei’s concession to the Queen of Thorns that the newlyweds share a bed on the wedding night only, Tommen’s modest wedding to Margaery (the synopsis names no sept), Cersei wondering whether Margaery is really a maiden and whether she is the younger queen of the witch’s words, Taena’s report of a maid spying for Margaery’s cousins. Episode 43 adapts the chapter, as it does her queen step.',
    },
    '43:250': {
      source: KL5_250,
      note: 'Books: Cersei V (site 250), cached synopsis: Tommen’s demand to sit the Iron Throne and at council, which Cersei sees as Margaery’s doing; the quintain, Margaery’s idea, and her question about which tourneys King Robert won after Cersei says Tommen will rule the lists as his father did; the three kittens she gave him. Episode 43 orders it, as it does Cersei III.',
    },
    '44:254': {
      source: KL5_254,
      note: 'Books: Cersei VI (site 254), cached synopsis: on the way back from the Great Sept Cersei’s litter meets Margaery’s party returning from a ride and a picnic; Margaery says Cersei should share some of the burden of ruling, and Cersei laughs, all the more when Margaery says her brother Loras always protects her on her rides. Episode 44 adapts the chapter. Added on review round 1.',
    },
    '44:chapter': {
      source: KL5_258,
      note: 'Books: Cersei VII (site 258), cached synopsis: Margaery fuming at Cersei and her council that the Iron Throne must answer the ironborn taking of the Shields, Cersei saying it falls to Highgarden, Loras asking for the Redwyne fleet, refused, then asking leave to lead the assault on Dragonstone, granted. Episode 44 orders it, as it does Cersei VI.',
    },
    '44:262': {
      source: KL5_262,
      note: 'Books: Cersei VIII (site 262), cached synopsis: Aurane back from Dragonstone, Loras grievously wounded by boiling oil and lying dying, Cersei delivering the news to Margaery in person, Margaery appalled and commanding her out; at dinner, Tommen says Margaery has been urging him to attend court. Episode 44 orders it, as it does Cersei VI and VII.',
    },
    '47:chapter': {
      source: KL5_269,
      note: 'Books: Cersei X (site 269), cached synopsis: Septa Moelle’s word that Margaery and her cousins are held for adultery and high treason and that her maidenhead is not intact, Pycelle on the moon tea; Margaery stripped and asked hourly to confess, Cersei’s visit, Margaery demanding Garlan as her champion in place of the injured Loras, and her calling Cersei vile and scheming as she sends her away. Her imprisoned step is 46/269; episode 47 orders it, as it does Cersei X.',
    },
  },
  'mace-tyrell': {
    '42:243': {
      source: EPISODE_42,
      note: 'Show: the Crownlands synopsis (GOT502): Cersei announcing that Tommen has made Mace master of coin in addition to master of ships, Mace preening at his new responsibilities, Pycelle outraged at Qyburn, Kevan refusing master of war and leaving. Cersei IV (site 243), the council the episode adapts, orders it, as it does his master of coin step.',
    },
    '44:344': {
      source: EPISODE_44,
      note: 'Show: the King’s Landing synopsis (GOT504): the Iron Bank calling in a tenth of the debt, the crown able to pay half, Mace offering Tyrell money, Cersei sending him instead to Braavos to negotiate, Mace taking it as an honour and oblivious that it removes him, Meryn Trant along as guard, Pycelle on the shrinking council. The episode page’s In the books list gives the Braavos trip to the Epilogue of A Dance with Dragons (site 344), where Harys Swyft goes in Mace’s place; ordered there, with his show-only step.',
    },
    '41:233': {
      source: KL5_233,
      note: 'Books: Cersei II (site 233), cached synopsis: at Tywin’s wake Mace mentions that his uncle Garth is on the way to take up the duties of master of coin, Cersei says Gyles Rosby has already accepted, and Mace and his mother are upset, since Tywin had wanted Garth; Kevan later rebukes her for making Mace look a fool before half the court. Episode 41 adapts the chapter.',
    },
  },
  'osmund-kettleblack': {
    '41:229': {
      source: KL5_229,
      note: 'Books: Cersei I (site 229), cached synopsis: Osmund among the knights who wake Cersei with the news, telling her the guards were at their post but a secret passage was found behind a hearth in the Hand’s Tower and Jaime went in, Lum finding the body in the privy, escorting her to the tower, and with his two brothers ordered to dispose of the dead girl. Osney’s book gate is 243, so the brothers stay unnamed. Episode 41 orders it, as it does Cersei’s regent step.',
    },
    '41:234': {
      source: KL5_234,
      note: 'Books: Jaime I (site 234), cached synopsis: Jaime learning that the two gaolers put to sleep were killed by Boros Blount and Osmund Kettleblack, and reprimanding them, warning them never to act on his sister’s orders to kill anyone without consulting him first. Episode 41 adapts the chapter. Added on the verifiers’ finding.',
    },
    '42:253': {
      source: KL5_253,
      note: 'Books: Jaime III (site 253), cached synopsis: Jaime arguing that his place is beside the king, not at Riverrun, Cersei needing him to defeat Brynden Tully, and her statement that Osmund Kettleblack will command the Kingsguard in his absence, which Jaime dislikes; Ilyn Payne and Addam Marbrand go with Jaime. Episode 42 orders it, as it does his command step.',
    },
  },
  'ramsay-snow': {
    '43:304': {
      source: EPISODE_43,
      note: 'Show: the North synopsis (GOT503): lunch served by Reek, Roose scolding Ramsay over the flaying of Lord Cerwyn and his family, Ramsay pointing out he got the taxes, terror unable to hold the North, the Boltons outnumbered, the Lannister pact dead with Tywin, marriage as the answer, and Petyr’s subtle warning against harming Sansa. Reek III (site 304), which the episode page lists for Roose’s rebuke, orders it.',
    },
    '45:309': {
      source: EPISODE_45,
      note: 'Show: the North synopsis (GOT505): Myranda’s jealousy and the promise made when he was a bastard, her threat to marry and his warning that she bores him, the forced apology at dinner, Walda’s announcement of a boy and Ramsay’s distress over his claim, the story of his conception, Stannis’s army at Castle Black with the road south through Winterfell, and Ramsay agreeing to help. The Prince of Winterfell (site 309) orders it.',
    },
    '46:309': {
      source: EPISODE_46,
      note: 'Show: the Winterfell synopsis (GOT506): the wedding in front of the godswood with Roose officiating before many northern lords, Reek giving her away under the name Theon Greyjoy, the questions about her virginity, the order to undress, Reek made to stay and taunted, the torn dress and the rape. The Prince of Winterfell (site 309) orders it, as it does his husband step.',
    },
    '47:318': {
      source: EPISODE_47,
      note: 'Show: the North synopsis (GOT507): the ramparts under construction, soldiers trained to fight in the snow against Stannis, the boast of Winterfell and the Wardenship, the unborn child who would be trueborn, the legitimisation by a king who is another bastard, Jon’s appointment as Lord Commander, the crucified, partly flayed old woman and Reek’s report. A Ghost in Winterfell (site 318), which the episode page lists, orders it.',
    },
    '48:323': {
      source: EPISODE_48,
      note: 'Show: the Winterfell synopsis (GOT508): Reek’s account to Sansa that there is no escaping Ramsay and that Theon was caught and tortured until no Theon was left, Roose’s plan to wait inside Winterfell with six months of supplies and starve Stannis’s army into mutiny, and Ramsay asking for twenty good men to defeat Stannis decisively. Theon I (site 323), which the episode page lists, orders it.',
    },
    '49:334': {
      source: EPISODE_49,
      note: 'Show: the North synopsis (GOT509): Ramsay and twenty men raiding the camp at night, the tents in flames, the food and heavy siege weapons burned, hundreds of horses dead, and Davos’s report that they can neither march back to Castle Black nor advance on Winterfell, cannot storm the castle without siege weapons, and that the Boltons know the terrain better. The Sacrifice (site 334), which the episode page lists, orders it.',
    },
    '50:344': {
      source: EPISODE_50,
      note: 'Show: the North synopsis (GOT510): Stannis’s depleted army preparing a siege, the mounted Bolton army easily defeating Stannis’s tired and unhorsed men, Ramsay finishing off the few remaining Baratheon soldiers and heading back to Winterfell, and Sansa and Theon with nowhere to go as Ramsay returns from the battle. Ordered at 344 with Stannis’s rout there, matching his death step.',
    },
  },
  'eddison-tollett': {
    // The Wall, the fifth stage (#1869).
    '43:279': {
      source: SHOW_EDD,
      note: 'Show: the Game of Thrones Wiki’s Eddison Tollett page, season 5 (GOT503): Edd sitting with Sam at the assignments and their puzzled look at Alliser named First Ranger, Janos refusing Greyguard, Thorne first blocking Edd and then stepping aside, Edd and two brothers bringing Janos out, Edd forcing him onto the block and watching the execution; the episode synopsis has Edd and others seizing Slynt. Jon II of A Dance with Dragons (site 279) orders it.',
    },
    '45:325': {
      source: EPISODE_45,
      note: 'Show: the Wall synopsis (GOT505): the brothers taking the alliance badly over the lives the wildlings took, Edd rejecting it because the wildlings killed Grenn and Pyp, and Jon going ahead since the White Walkers would kill the wildlings and raise them as wights; the Eddison Tollett page (GOT505) adds that he will follow Jon no matter what. Jon XI of A Dance with Dragons (site 325) orders it.',
    },
    '48:341': {
      source: EPISODE_48,
      note: 'Show: the Hardhome synopsis (GOT508): Edd sent to gather the dragonglass, the giant who keeps the arrowhead and answers him in the Old Tongue, Edd walking away, the attack, Edd, the giant and others trapped in the burning townhall, the dragonglass lost, the flight to the last boat and the dead rising; the Eddison Tollett page (GOT508) adds that Edd fights off wights and finds Jon. Jon XIII of A Dance with Dragons (site 341) orders it.',
    },
  },
  'gilly': {
    // The Wall, the fifth stage (#1869).
    '41:282': {
      source: SHOW_GILLY,
      note: 'Show: the Game of Thrones Wiki’s Gilly page, season 5 (GOT501): Gilly mending clothes in the courtyard, her fear of Alliser Thorne’s hatred and of being sent away, Sam renewing his promise, Gilly answering that he would be executed for breaking his vows, and Gilly turning away from Mance’s burning before the flames consume him, as the episode synopsis also tells. Jon III of A Dance with Dragons (site 282), the burning, orders it.',
    },
    '42:223': {
      source: EPISODE_42,
      note: 'Show: the Wall synopsis (GOT502): Shireen teaching Gilly to read in the library to Sam’s chagrin, Gilly asking about the greyscale scars, the wildlings having no word for it and two of her sisters driven mad by it before Craster put them out of their misery, Selyse dismissing Sam and Gilly and lecturing Shireen that wildlings could use Gilly to harm Stannis through her, and Shireen doubting it. Jon XII of A Storm of Swords (site 223), the episode’s choosing, orders it.',
    },
    '47:episode': {
      source: EPISODE_47,
      note: 'Show: the Wall synopsis (GOT507): the visit to the bedridden Aemon, Gilly’s son and Egg’s laugh, the warning to leave the Wall before winter, Gilly urging Sam to sleep and Sam staying, Aemon calling for Egg and dying, the pyre, the two brothers attacking Gilly, Sam beaten and Ghost coming to her rescue, and Gilly climbing on top of him as she tends his injuries. Samwell IV (site 261), Aemon’s death, orders it.',
    },
    '50:episode': {
      source: SHOW_GILLY,
      note: 'Show: the Wall synopsis of “Mother’s Mercy” (GOT510): Sam asking to go to Oldtown to replace Aemon since he cannot fight, his fear for Gilly and her child and his wish to take them, Jon on the Citadel and women and his amusement that it is too late; the Gilly page (GOT510) adds that Jon allows it and that Sam, Gilly and the baby depart. Samwell I (site 231), which the episode lists for the journey, orders it, as her step does.',
    },
    '50:chapter': {
      source: WALL5_231,
      note: 'Books: Samwell I (site 231), cached synopsis: Jon sending Gilly and the boy far from the Wall, Sam to the Citadel to replace Aemon, the voyage by sea from Eastwatch with Gilly, the baby and Aemon, Dareon to join them at Eastwatch, and Gilly begging Jon for a good wet nurse for the other baby the next morning. Her step is 50/231, which orders it.',
    },
    '43:241': {
      source: WALL5_241,
      note: 'Books: Samwell II (site 241), cached synopsis: the voyage to Braavos, Sam keeping Gilly calm and hoping for her happiness at Horn Hill, nothing consoling her, Dareon’s scorn, Aemon failing, the baby Dalla and Mance’s, Jon saving it from Melisandre’s fires, and Sam shocked at the cost to Gilly. Episode 43 lists the chapter and orders it.',
    },
    '42:252': {
      source: WALL5_252,
      note: 'Books: Samwell III (site 252), cached synopsis: the inn in Braavos, Gilly inconsolable, Dareon in the brothels, Aemon worsening, the coin spent on rooms, a healer and passage on the Lady Ushanora they could not board, Sam leaving that night for Dareon and the dragons, the fight at the Happy Port, the canal, and Xhondo, who knows of the dragons. Episode 42 lists the chapter and orders it.',
    },
    '47:chapter': {
      source: WALL5_261,
      note: 'Books: Samwell IV (site 261), cached synopsis: the prayers for Aemon off Dorne, the rum, Gilly on Melisandre and Aemon’s king’s blood and on Jon sending Aemon and Dalla’s boy away to save them, the name Aemon given at two (the story leaves out the rest of the name, whose Mondadori form is unchecked), the night below decks, Sam avoiding Gilly and Kojja Mo telling him Gilly knows they can never be man and wife. Episode 47 lists the chapter and orders it.',
    },
    '50:271': {
      source: WALL5_271,
      note: 'Books: Samwell V (site 271), cached synopsis: the Cinnamon Wind through the Redwyne Straits, twice evading and once driving off the ironmen’s longships, the ironborn holding towns around the Arbor and along the Mander, Oldtown at risk, Sam doubting Horn Hill’s safety with only a small regiment of guards, and Gilly safe aboard while he learns more in Oldtown. Her Oldtown step is 50/271, which orders it.',
    },
  },
  'olenna-tyrell': {
    '46:269': {
      source: EPISODE_46,
      note: 'Show: the King’s Landing synopsis (GOT506): Olenna back after learning of her grandson’s arrest, trying to talk Cersei into releasing Loras, Cersei blaming the Faith Militant, Olenna’s warning that the Lannister-Tyrell alliance feeds the capital, the preliminary hearing, Margaery arrested too and Olenna’s contempt at Cersei’s barely hidden smugness. Cersei X (site 269), where a Tyrell lord marches to free Margaery, orders it.',
    },
    '47:269': {
      source: EPISODE_47,
      note: 'Show: the King’s Landing synopsis (GOT507): Olenna with the High Sparrow, the infirmities of age, the refusal, the bribe, the threat to stop the food shipments, his answer about the many and the few; Baelish’s letter, the ransacked brothel, the part they both played in Joffrey’s murder, her men’s orders, and his promise to give her what he gave Cersei, a handsome young man. Cersei X (site 269), which the episode adapts, orders it.',
    },
    '41:233': {
      source: KL5_233,
      note: 'Books: Cersei II (site 233), cached synopsis: at Tywin’s wake, after Cersei refuses Garth the post of master of coin for Gyles Rosby and upsets Mace and his mother, the Queen of Thorns brings up the terrible smell in the sept, Cersei wishes the clever old woman gone, and Olenna says she will not depart until Margaery is wed to Tommen. Episode 41 adapts the chapter.',
    },
  },
  'ellaria-sand': {
    '42:228': {
      source: EPISODE_42,
      note: 'Show: the Water Gardens synopsis (GOT502): Ellaria rudely demanding an audience with the ruling Prince of Dorne, his bodyguard blocking her and the prince letting her pass, her wish to send Myrcella to Cersei piece by piece for Oberyn, his refusal (a trial by combat is no murder; no mutilating children while he rules, even if the Sand Snakes side with her), and her question how long he expects to rule. The prince, his bodyguard and Myrcella’s betrothed are left unnamed: their show gates are 44 and 46. Her role step is 42/228, which orders it.',
    },
    '44:239': {
      source: EPISODE_44,
      note: 'Show: the Dorne synopsis (GOT504): Ellaria meeting three of the Sand Snakes outside Sunspear, Doran refusing to raise Dorne’s armies, Myrcella’s death to start a war, Obara’s news of the Pentoshi captain who tried to sell word of Jaime’s arrival, buried neck-deep under a bucket of scorpions, the race to Myrcella, and all three with her. Nym and Tyene stay unnamed in the show stories: their records are the books’ alone. The page gives The Soiled Knight (site 239), which orders it.',
    },
    '46:247': {
      source: EPISODE_46,
      note: 'Show: the Water Gardens synopsis (GOT506): Ellaria sending the Sand Snakes to abduct Myrcella for Oberyn, the fight with Jaime and Bronn, Obara driving Jaime off and ordering Nym to take Myrcella, Areo and Doran’s guards cutting them off, and Ellaria, the Sand Snakes, Jaime and Bronn all taken into custody. Her show captured step is 46/247.',
    },
    '49:310': {
      source: EPISODE_49,
      note: 'Show: the Water Gardens synopsis (GOT509): Doran receiving Jaime with Ellaria present, his glare at her over the viper, the toast and her wine poured on the floor, no spine, his quiet warning, the courtyard ultimatum of allegiance or death, her kneeling and kissing his hand, forgiven with no third chance, and her words to Jaime that Myrcella had no part in what befell Oberyn. Her alive step and the return home in the same scene are both ordered at The Watcher (site 310, #852).',
    },
    '50:344': {
      source: EPISODE_50,
      note: 'Show: the Dorne synopsis (GOT510): the farewells at the dock, her kiss on Myrcella’s lips, Myrcella’s nosebleed and collapse aboard ship, and Ellaria on shore wiping blood from her nose and taking the antidote to the poison coated on her lips. Myrcella’s show death step is 50/344, which orders it.',
    },
  },
  'qyburn': {
    '42:episode': {
      source: EPISODE_42,
      note: 'Show: the Crownlands synopsis (GOT502): Qyburn politely asking to keep a dwarf’s head for his experiments, named master of whisperers by the king, Pycelle outraged because he was thrown out of the order for experimenting on people. Cersei IV (site 243), the council the episode adapts, orders it, as it does his master of whisperers step.',
    },
    '43:233': {
      source: EPISODE_43,
      note: 'Show: the King’s Landing synopsis (GOT503): back in the Red Keep, Cersei has Qyburn send a message to Petyr Baelish; as he writes, the body of Gregor Clegane begins shaking under the sheet behind him, and he shushes it calmly. Cersei II (site 233), which the episode page lists for Qyburn’s work on the Mountain, orders it.',
    },
    '48:326': {
      source: EPISODE_48,
      note: 'Show: the King’s Landing synopsis (GOT508): Qyburn visiting Cersei in her cell, the trial for fornication, treason, incest and Robert’s murder, dismissed as lies, Pycelle summoning Kevan as Hand, Tommen reclusive and not eating, the work continuing on their secret project. The trial for incest and Robert’s murder is told in the books only in Cersei I of A Dance with Dragons (site 326), so the story is ordered there, beside Cersei’s and Kevan’s 48 (#852); Cersei X (269) has only Qyburn’s visit and Pycelle’s raven.',
    },
    '50:episode': {
      source: EPISODE_50,
      note: 'Show: the King’s Landing synopsis (GOT510): at the end of the walk Kevan, Pycelle and Qyburn waiting at the gates, Qyburn covering Cersei with a cloak, introducing the huge new member of the Kingsguard in golden armour, sworn to silence until all their foes are defeated, and offering to tend her feet as the knight carries her away. The episode page gives the walk to Cersei II of A Dance with Dragons (site 337), which orders it (#852).',
    },
    '41:233': {
      source: KL5_233,
      note: 'Books: Cersei II (site 233), cached synopsis: Qyburn’s visit to Cersei’s rooms, the gold coin of the Gardener Kings of the Reach found in the undergaoler’s cell, his request to experiment on the dying Gregor Clegane in the black cells, knowing more of death than the archmaesters, granted on condition that he bring her Gregor’s head, promised to Dorne. Episode 41 adapts the chapter.',
    },
    '42:chapter': {
      source: KL5_243,
      note: 'Books: Cersei IV (site 243), cached synopsis: Qyburn walking with Cersei to the council, the skull prepared in an ebony box for Prince Doran with no word whose it is (Doran opens on screen only at episode 44, so he stays unnamed), Pycelle near apoplectic that Qyburn has been raised to lord in Varys’s place, and Qyburn’s suggestion to send a hundred men to the Wall, which Cersei takes up as cover for killing Jon Snow. Episode 42 adapts the chapter, as it does his master of whisperers step.',
    },
    '43:250': {
      source: KL5_250,
      note: 'Books: Cersei V (site 250), cached synopsis: Qyburn’s news from Dorne, the treasonous puppet show, Cersei ordering the four puppeteers killed, Qyburn asking for the women for his experiments, Senelle already given to him and not lasting, Cersei remembering her screams in the black cells and granting the women. Episode 43 adapts the chapter. Added on the verifiers’ finding.',
    },
    '44:258': {
      source: KL5_258,
      note: 'Books: Cersei VII (site 258), cached synopsis: Qyburn’s champion to replace Loras should he fall, Cersei’s doubt because the smiths she hired say no man could bear the armour he asked for, and Cersei summoning Qyburn at night to take the battered Falyse to the black cells. Episode 44 adapts the chapter. Added on the verifiers’ finding.',
    },
    '44:262': {
      source: KL5_262,
      note: 'Books: Cersei VIII (site 262), cached synopsis: after the dream of Maggy, Cersei asking Qyburn whether Falyse can still be used against Bronn (too late), then whether the future can be seen; Maggy from the far east, wed to a merchant, her name a corruption of maegi, blood magic powerful, and his suggestion that Cersei already knew how to forestall the prophecy, which she seizes on to plan Margaery’s death. Episode 44 orders it, as it does Cersei VI and VII.',
    },
    '46:265': {
      source: KL5_265,
      note: 'Books: Cersei IX (site 265), cached synopsis: the Blue Bard denying any affair with Margaery at dinner and in the black cells under Qyburn’s questioning, Qyburn torturing him into submission until he says what they want and names others, Cersei promising he may take the black after confessing before the court. Episode 46 adapts the chapter.',
    },
    '47:269': {
      source: KL5_269,
      note: 'Books: Cersei X (site 269), cached synopsis: after two days Qyburn in Cersei’s cell, unable to take her home, the trial for murder, treason and fornication by the same court as Margaery, the Blue Bard handed to the High Septon and still singing their song, the realm governed by Harys and Pycelle, Osfryd and Qyburn removed though he keeps Varys’s whisperers, Orton and Taena fled, Kevan sent for, Aurane gone with the fleet, Mace and Tarly marching, the champion ready, and the letter to Jaime. His off-the-council step is 47/269; episode 47 adapts the chapter.',
    },
  },
  'myranda': {
    '45:309': {
      source: EPISODE_45,
      note: 'Show: the North synopsis (GOT505): Myranda’s jealousy and Ramsay’s promise when he was a bastard, her threat to marry too, his anger, that she bores him and what he does to those who bore him, her oath never to bore him again, and her false friendliness toward Sansa, the talk of her mother’s demise and the kennels where Sansa finds Reek. The Prince of Winterfell (site 309) orders it.',
    },
    '46:309': {
      source: EPISODE_46,
      note: 'Show: the Winterfell synopsis (GOT506): Myranda offering to help with the bath so Sansa will be presentable for the wedding, the three other girls Ramsay victimised once they bored him (unnamed: Tansy stays pending), Sansa’s question about how long she has loved Ramsay, her reply as a Stark of Winterfell, and Myranda dismissed. The Prince of Winterfell (site 309) orders it.',
    },
    '50:323': {
      source: EPISODE_50,
      note: 'Show: the North synopsis (GOT510): Myranda and Reek stopping the escaping Sansa on the ramparts during the clash with Stannis’s army, the bow, the heir and Sansa not needed in one piece, Theon breaking the Boltons’ hold and causing the misfire, and Myranda hurled over the ramparts, killed instantly on the courtyard floor. Theon I (site 323), which the episode page lists, orders it, as it does her death step.',
    },
  },
  'mance-rayder': {
    // The Wall, the fifth stage (#1869).
    '41:282': {
      source: EPISODE_41,
      note: 'Show: the Wall synopsis (GOT501): Stannis’s offer relayed by Jon, Mance refusing because kneeling would be unforgivable weakness before his people, the sentence of burning, Mance before Stannis wishing him luck in the wars to come, Melisandre lighting the pyre, and Jon’s arrow as Mance begins to scream, a death before the agony of the flames. Jon III of A Dance with Dragons (site 282) orders it, as his death step does.',
    },
  },
  'tormund': {
    // The Wall, the fifth stage (#1869).
    '45:325': {
      source: EPISODE_45,
      note: 'Show: the Wall synopsis (GOT505): Jon offering Tormund the alliance (gates opened, land south of the Wall, the wildlings to fight the White Walkers beside the Watch), Tormund reluctant, his chains unlocked, the wildlings’ gathering place revealed, horses and men offered, ships needed, Jon to go as a guarantee against traps, and the ships to be borrowed from Stannis. Jon XI of A Dance with Dragons (site 325) orders it, as his release steps do.',
    },
    '48:341': {
      source: EPISODE_48,
      note: 'Show: the Hardhome synopsis (GOT508): the arrival with Jon, the Lord of Bones (unnamed here, his show side closed) insulting Tormund and beaten to death with his staff, the elders moving on Jon over Mance and Tormund vouching for him, some convinced and others leaving, the attack, Jon and Tormund fighting, the flight with Edd to the last boat and the dead rising. Jon XIII of A Dance with Dragons (site 341) orders it.',
    },
    '49:330': {
      source: EPISODE_49,
      note: 'Show: the Wall synopsis (GOT509): Jon, Tormund and the few thousand survivors before the gates, Alliser hesitating and giving the order, thousands coming through with women, children and the giant, and the brothers glaring. Jon XII of A Dance with Dragons (site 330) orders it.',
    },
  },
  'taena-merryweather': {
    '43:238': {
      source: KL5_238,
      note: 'Books: Cersei III (site 238), cached synopsis: Taena meeting Cersei outside the wedding feast, telling her one of her maids spies for Margaery’s cousins, Cersei guessing Senelle and promising a reward if it is true, and Taena saying she wants what is best for her husband and son, which Cersei can give. Episode 43 adapts the chapter.',
    },
    '42:243': {
      source: KL5_243,
      note: 'Books: Cersei IV (site 243), cached synopsis: back in her apartments Cersei learns from Taena that Dorcas fancies Osney Kettleblack, Taena hints at her own taste for dangerous scarred men and is evasive about an old flame; that night Cersei asks her to tell Margaery she has a secret admirer, naming Osney only if the girl probes. Episode 42 adapts the chapter.',
    },
    '44:258': {
      source: KL5_258,
      note: 'Books: Cersei VII (site 258), cached synopsis: Taena in Cersei’s bed asking questions, Cersei worried she will report the answers to Margaery, Taena assuring her the secrets are safe, the guard announcing Falyse, and the drunken Cersei returning to fondle Taena as Robert did to her when drunk. Episode 44 adapts the chapter. Added on the verifiers’ finding.',
    },
    '46:265': {
      source: KL5_265,
      note: 'Books: Cersei IX (site 265), cached synopsis: Taena wondering how Margaery could be so foolish, Cersei asking Taena and her husband to bring the Blue Bard to dinner, and Taena later persuading Cersei to name Alla innocent so she can bear witness against Margaery and her other cousins. Episode 46 adapts the chapter.',
    },
    '47:269': {
      source: KL5_269,
      note: 'Books: Cersei X (site 269), cached synopsis: Taena in the litter with Cersei to the Great Sept, asking what if Margaery demands a trial by battle, Cersei’s answer about the Kingsguard (Osmund the brother of an accuser, Meryn not feeling well, Boros), Taena going to speak with Margaery’s cousins, Cersei later fearing what Taena might tell the Faith, and Qyburn’s report that Orton and Taena have fled. Her fled step is 47/269; episode 47 adapts the chapter.',
    },
  },
  'high-sparrow': {
    '43:262': {
      source: EPISODE_43,
      note: 'Show, his gate: the King’s Landing synopsis (GOT503): the Sparrows attacking the High Septon in the brothel and walking him naked through the streets, the High Septon asking the council to execute their leader, Cersei meeting the High Sparrow, a humble barefoot man serving food to the poor who makes no effort to hide what the Sparrows did, told he will not be punished and that the High Septon is imprisoned instead, to his surprise. Ordered at Cersei VIII (site 262), his chapter gate.',
    },
    '44:262': {
      source: EPISODE_44,
      note: 'Show: the King’s Landing synopsis (GOT504): elected High Septon by Cersei’s influence, the burned septs and slain holy men, wars making men obey the sword more than the gods, the Faith Militant disbanded by the Targaryens to be re-armed, the great sinner shielded by gold and power, the wish for the Father to judge him justly; the Faith Militant in the streets, Loras taken, the Kingsguard turned back at the Great Sept while the High Sparrow prays. His High Septon step is 44/262, which orders it.',
    },
    '46:269': {
      source: EPISODE_46,
      note: 'Show: the King’s Landing synopsis (GOT506): the preliminary hearing, Loras questioned first and denying, Margaery questioned and denying, Olyvar called in as Loras’s squire and confirming the charges, Margaery walking in on them, the birthmark shaped like Dorne, a holy inquest, Loras arrested and Margaery arrested for bearing false witness before the gods. Cersei X (site 269), Margaery’s arrest, which the episode page’s In the books list names, orders it, as it does the other hearing stories of episode 46.',
    },
    '47:episode': {
      source: EPISODE_47,
      note: 'Show: the King’s Landing synopsis (GOT507): Olenna in the Great Sept, the infirmities of age, his refusal to free Loras and Margaery, the gods’ laws for everyone, the bribe refused, the threat of the food answered with the many and the few; then Cersei in the old chapel, the trial of Margaery and Loras discussed, the tables turned, Brother Lancel appearing, Cersei taken by septas. Cersei X (site 269), which the episode adapts, orders it.',
    },
    '50:326': {
      source: EPISODE_50,
      note: 'Show: the King’s Landing synopsis (GOT510): Cersei brought before the High Sparrow to confess, admitting adultery with Lancel and denying the incest with Jaime, begging to go to the Red Keep to see Tommen, the request granted, a trial still to come for the incest and the regicide she denies. The episode page gives the confession to Cersei I of A Dance with Dragons (site 326), which orders it (#852); the walk itself is left to Cersei’s story.',
    },
    '47:chapter': {
      source: KL5_269,
      note: 'Books: Cersei X (site 269), cached synopsis: the High Septon granting Cersei leave to visit Margaery, then beneath Visenya’s Hill telling her that seven will judge Margaery and her cousins as the Faith did before Jaehaerys stripped it of that power, refusing to release Osney, whipped and chained, whose offenses changed under the scourge, Osney pointing at Cersei and confessing she ordered the old High Septon killed, and the septas who take her. Episode 47 orders it, as it does Cersei X.',
    },
  },
  'osney-kettleblack': {
    '42:243': {
      source: KL5_243,
      note: 'Books only, his gate: Cersei IV (site 243), cached synopsis: Taena’s word that Dorcas fancies Osney, Cersei offering him the Kingsguard and her bed again for two tasks, seducing and bedding Queen Margaery so she can be lawfully executed, then going to the Wall as punishment while leading men to kill Jon Snow, with the promise that they need not stay in the Watch and a lordship. Episode 42 adapts the chapter.',
    },
    '46:265': {
      source: KL5_265,
      note: 'Books only: Cersei IX (site 265), cached synopsis: Cersei commanding Osney to go before the High Septon and confess to bedding Margaery, Elinor and Megga, his agreement and his remark that the best lies have some truth in them, and Cersei then letting him have his way with her. Episode 46 adapts the chapter.',
    },
    '47:269': {
      source: KL5_269,
      note: 'Books only: Cersei X (site 269), cached synopsis: the High Septon refusing to release Osney into Cersei’s custody, Osney chained to the ceiling and brutally whipped, his offenses changing under the scourge until he says he never touched Margaery, then pointing at Cersei as the one he knew and confessing that she ordered him to kill the old High Septon. His imprisoned step is 47/269; episode 47 adapts the chapter.',
    },
  },
  'aurane-waters': {
    '42:243': {
      source: KL5_243,
      note: 'Books only: Cersei IV (site 243), cached synopsis: Aurane Waters named grand admiral (master of ships) on Cersei’s new council of Free Cities titles, the refusal of any pact with the ironborn, and Aurane to get his fleet of dromonds, paid for by deferring the crown’s debts to the Faith and the Iron Bank. Jaime II (site 242), his gate, has the rumour of the post. His grand admiral step is 42/243; episode 42 adapts the chapter.',
    },
    '44:262': {
      source: KL5_262,
      note: 'Books only: Cersei VIII (site 262), cached synopsis: Aurane back from Dragonstone with news of its fall, the ironmen raiding the Arbor, Loras grievously wounded and dying after boiling oil was poured on him from the walls, and Aurane holding Loras responsible for a massacre in which thousands of the crown’s men died storming the keep. Episode 44 orders it, as it does Cersei VI and VII.',
    },
    '47:269': {
      source: KL5_269,
      note: 'Books only: Cersei X (site 269), cached synopsis: after Margaery’s imprisonment Aurane asks leave to launch his new dromonds in case Mace Tyrell marches on King’s Landing, and Cersei agrees; after Cersei’s fall Qyburn reports that Aurane has unshipped his oars and sailed the fleet, possibly to join Lord Stannis. His fled step is 47/269; episode 47 adapts the chapter.',
    },
  },
  'orton-merryweather': {
    '42:243': {
      source: KL5_243,
      note: 'Books only, his gate: Cersei IV (site 243), cached synopsis: Cersei’s finished council of men she thinks meek and loyal under Free Cities titles, so that no masters sit with her: Orton Merryweather as judiciar (master of laws), Aurane grand admiral, Harys her Hand. His master of laws step is 42/243; episode 42 adapts the chapter.',
    },
    '46:265': {
      source: KL5_265,
      note: 'Books only: Cersei IX (site 265), cached synopsis: Cersei asking Taena and her husband to bring the Blue Bard to dinner, Harys demoted to Lord Treasurer at the meal and the vacant Hand offered to Lord Orton, who accepts though notably uncomfortable through the dinner, above all at the presence of Margaery’s favourite singer. His Hand step is 46/265; episode 46 adapts the chapter.',
    },
    '47:269': {
      source: KL5_269,
      note: 'Books only: Cersei X (site 269), cached synopsis: in the throne room after Septa Moelle’s news Lord Orton remarks that the High Septon may want to try Margaery himself, as the Faith used to, and Cersei hopes he is right; after her fall Qyburn reports that Lord Orton and Taena have fled to Longtable. Longtable is left unnamed. His fled step is 47/269; episode 47 adapts the chapter.',
    },
  },
  'harys-swyft': {
    '42:243': {
      source: KL5_243,
      note: 'Books only, his gate: Cersei IV (site 243), cached synopsis: her uncle Kevan’s father-in-law Ser Harys Swyft named her Hand, an appointment she thinks a shield against any threat from Kevan, on a council of meek and loyal men under Free Cities titles; the debts to the Faith and the Iron Bank deferred over Pycelle’s warning. His Hand step is 42/243; episode 42 adapts the chapter.',
    },
    '46:265': {
      source: KL5_265,
      note: 'Books only: Cersei IX (site 265), cached synopsis: at the dinner with the Merryweathers and the Blue Bard, Cersei demotes Ser Harys Swyft to Lord Treasurer and offers the vacant Hand to Lord Orton, who accepts. The same chapter has Gyles Rosby dead and his lands given to the Crown. His treasurer step is 46/265; episode 46 adapts the chapter.',
    },
    '47:269': {
      source: KL5_269,
      note: 'Books only: Cersei X (site 269), cached synopsis: Qyburn’s report to the imprisoned Cersei that the realm is now governed by Ser Harys Swyft and Pycelle, who have removed Osfryd as commander of the gold cloaks and Qyburn from the small council and have sent for Ser Kevan to take over the regency. His step is 47/269; episode 47 adapts the chapter.',
    },
  },
  'gyles-rosby': {
    '41:233': {
      source: KL5_233,
      note: 'Books only, his gate: Cersei II (site 233), cached synopsis: at Tywin’s wake Mace mentions his uncle Garth coming to be master of coin, Cersei, wanting no more Tyrells on the council, says Gyles Rosby has already accepted, and on the ride back to the Red Keep she belatedly asks Gyles to be her master of coin, and he accepts. Episode 41 adapts the chapter.',
    },
    '46:265': {
      source: KL5_265,
      note: 'Books only: Cersei IX (site 265), cached synopsis: Pycelle prostrate, accused of letting Gyles Rosby die on Margaery’s orders, and commanded to announce that Lord Rosby’s dying wish was to leave all his lands and incomes to the Crown; Harys made Lord Treasurer at dinner. Cersei VIII (262) has Pycelle’s warning that Gyles may not live long. His deceased step is 46/265; episode 46 adapts the chapter.',
    },
  },
  // Filed with the Iron Throne's ranks (#2506); his season-6 notes are in
  // chronicle-sources-got-6.mjs.
  'paxter-redwyne': {
    '42:242': {
      source: KL5_242,
      note: 'Books only, his gate: Jaime II (site 242), cached synopsis: the Lannister army camped outside the city to board the Redwyne fleet and lay siege to Dragonstone, Jaime asking about the rumour that Cersei will name Aurane Waters master of ships and recommending Paxter Redwyne instead, Cersei refusing to put any Tyrell vassal on her small council. Episode 42 adapts the chapter.',
    },
    '44:258': {
      source: KL5_258,
      note: 'Books only: Cersei VII (site 258), cached synopsis: the ironborn have taken the Shields, Loras asking Cersei to pull Lord Redwyne’s fleet from the siege of Dragonstone so his brothers can win them back, Cersei refusing until Dragonstone falls, Loras, knowing Lord Paxter means to starve the castle out, asking to lead the assault, and Cersei granting it. Episode 44 orders it, as it does Cersei VII’s other stories.',
    },
  },
  'falyse-stokeworth': {
    '43:250': {
      source: KL5_250,
      note: 'Books only, her gate: Cersei V (site 250), cached synopsis: Falyse Stokeworth and her husband Balman Byrch at dinner with Cersei, Lady Tanda thrown from her horse with a broken hip, Falyse refused hospitality by Gyles Rosby’s ward and meeting ruffians on the road, Cersei’s fear that Bronn hides Tyrion or gathers swords for him and may mean to kill Tommen, their assurance that the name of Lollys’s son was Bronn’s doing, and Balman taking the hint. Episode 43 orders it, as it does Cersei III.',
    },
    '44:258': {
      source: KL5_258,
      note: 'Books only: Cersei VII (site 258), cached synopsis: Falyse begging to see Cersei at night, battered, telling how Bronn defeated Balman in single combat and made him confess who put him up to it before killing him, ordered Falyse to leave, and how her mother’s guards laughed and told her to heed Lord Stokeworth; Cersei, fearing rumours, summons Qyburn to take her to the black cells. Her imprisoned step is 44/258; episode 44 orders it, as it does Cersei VI.',
    },
  },
  'balman-byrch': {
    '43:250': {
      source: KL5_250,
      note: 'Books only, his gate: Cersei V (site 250), cached synopsis: Falyse Stokeworth and her husband Balman Byrch dining with Cersei, Cersei’s fear that Bronn hides Tyrion or gathers swords for him and may mean to kill Tommen, the name of Lollys’s son blamed on Bronn alone, and Balman getting the hint that Cersei would like Bronn disposed of and telling her not to worry. Episode 43 orders it, as it does Cersei III.',
    },
    '44:258': {
      source: KL5_258,
      note: 'Books only: Cersei VII (site 258), cached synopsis: Falyse, battered, tells Cersei that Bronn defeated Ser Balman Byrch in single combat and, before killing him, forced him to confess who put him up to it. His deceased step is 44/258; episode 44 orders it, as it does Cersei VI.',
    },
  },
  'blue-bard': {
    '46:265': {
      source: KL5_265,
      note: 'Books only, his gate: Cersei IX (site 265), cached synopsis: brought to dinner by Taena and her husband, Margaery’s favourite singer is accused of sleeping with her, denies it though Cersei smashes him in the face with his own lute, denies it again in the black cells until Qyburn tortures him into saying what they want, accuses several others, and is promised he may take the black once he confesses before the court. His imprisoned step is 46/265; episode 46 adapts the chapter.',
    },
    '47:269': {
      source: KL5_269,
      note: 'Books only: Cersei X (site 269), cached synopsis: Margaery and her cousins imprisoned at the Great Sept; Qyburn tells the imprisoned Cersei that he delivered the Blue Bard to the High Septon and that, despite the Faith’s torture, the singer is still singing the song they taught him, and that Margaery will be tried by the same court as Cersei. Episode 47 adapts the chapter.',
    },
  },
  'walda-frey': {
    '45:309': {
      source: EPISODE_45,
      note: 'Show: the North synopsis (GOT505): the dinner at Winterfell, Ramsay’s toast to the wedding and the forced apology for Bran and Rickon, Roose having his new wife announce that she is pregnant with a boy to check a complacent Ramsay, Ramsay’s distress and Sansa’s delight, and his fear after dinner for his claim on the North. The Prince of Winterfell (site 309), which the episode page lists, orders it; the books keep her gate at Reek III (site 304) and tell the pregnancy in Theon I (323).',
    },
  },
  'lothor-brune': {
    '41:236': {
      source: LOTHOR_AWOIAF,
      note: 'Books: Sansa I (site 236), A Wiki of Ice and Fire’s Lothor Brune page (cached), its A Feast for Crows section and quotes, citing Chapter 10: Petyr’s word that Ser Lothor knows as well as Oswell, that Brune is close-mouthed and each watches the other for him; Sansa asking Lothor to lock Robert in his room; Lothor catching Robert when the boy slips from the weirwood throne in a fit, and the kick to the face. The chapter synopsis does not name him. Episode 41 orders it, as it does his gate.',
    },
    '43:249': {
      source: LOTHOR_AWOIAF,
      note: 'Books: Alayne I (site 249): A Wiki of Ice and Fire’s Lothor Brune page (cached), citing Chapter 23, for Lothor at the door of Petyr’s solar during the parley, going for his sword when Lyn draws Lady Forlorn, and Lyn persuaded by the other lords to put it down; the cached chapter synopsis for the parley, the refusal to leave or hand over Robert and the year Petyr wins. Episode 43 orders it.',
    },
    '41:267': {
      source: LOTHOR_AWOIAF,
      note: 'Books: Alayne II (site 267): A Wiki of Ice and Fire’s Lothor Brune page (cached), citing Chapter 41, for Robert’s chamber pot thrown at Colemon and Lothor seeking Alayne’s help, the supplies loaded in the winch room, Alayne’s belief that he fancies Mya because he smiles when he speaks of her, and Myranda Royce’s scepticism (she is pending, so she stays Nestor’s daughter); the cached chapter synopsis for the descent led by Mya. Episode 41 orders it.',
    },
  },
  'olly': {
    '43:279': {
      source: SHOW_OLLY,
      note: 'Show: the Game of Thrones Wiki’s Olly page, season 5 (GOT503): Olly named Jon’s steward, present at the meeting with Stannis and Davos, reciting the oath for Davos, at the meeting where Janos refuses Greyguard, sent to bring Longclaw, and witnessing the execution; the episode synopsis has Jon call for Olly to fetch his sword. Jon II of A Dance with Dragons (site 279) orders it, as his gate and steward step do.',
    },
    '45:325': {
      source: SHOW_OLLY,
      note: 'Show: the Game of Thrones Wiki’s Olly page, season 5 (GOT505): Jon’s suggestion to let the wildlings through, Bowen Marsh on what the wildlings did to Olly’s family and friends in the Gift, Olly asking in Jon’s office whether he means to lure them into a trap, and Jon denying it, since the Watch needs every help against the White Walkers. Jon XI of A Dance with Dragons (site 325) orders it.',
    },
    '48:341': {
      source: EPISODE_48,
      note: 'Show: the Wall synopsis (GOT508): Olly bringing food after hearing what happened, Gilly leaving, his concern over the alliance and over Tormund, who led the raid that killed his parents, Sam’s reassurance that without Jon’s success neither the Watch nor Westeros stands a chance, Jon always coming back, and Olly unconvinced. Jon XIII of A Dance with Dragons (site 341) orders it.',
    },
    '49:330': {
      source: SHOW_OLLY,
      note: 'Show: the Game of Thrones Wiki’s Olly page, season 5 (GOT509): Olly among the black brothers looking with disgust at the wildlings and their Lord Commander when Jon lets them in, and walking away angrily when Jon smiles at him; the episode synopsis has Alliser open the gate. Jon XII of A Dance with Dragons (site 330) orders it.',
    },
    '50:341': {
      source: EPISODE_50,
      note: 'Show: the Wall synopsis (GOT510): Olly telling Jon that a wildling knows where his missing uncle is, Jon rushing out with Thorne, the placard reading traitor, Thorne stabbing first, the others one after another, a tearful Olly last, Jon gasping his name and the final blow, and Jon left to die alone in the snow; the Olly page (GOT510) names the uncle Benjen. Jon XIII of A Dance with Dragons (site 341) orders it, as his mutiny step does.',
    },
  },
  'denys-mallister': {
    '42:222': {
      source: EPISODE_42,
      note: 'Show: the Wall synopsis (GOT502): Janos naming Alliser, another brother naming Denys Mallister, Commander of the Shadow Tower, Sam naming Jon, the tie and Aemon’s vote; the Denys Mallister page (GOT502) adds that he loses to Jon and salutes him. Samwell V of A Storm of Swords (site 222), the choosing the episode adapts, orders it, as his gate does.',
    },
  },
  'xhondo': {
    '42:252': {
      source: XHONDO5_AWOIAF,
      note: 'Books: A Wiki of Ice and Fire’s Xhondo page (cached), citing Samwell III (site 252): playing tiles at the Happy Port while Sam fights Dareon, who is giving up the Watch, Sam thrown into the canal and nearly drowned, Xhondo diving in, pulling him out and pounding the water from his lungs, and telling him he knows of the dragons Sam sought for Aemon. Episode 42 lists the chapter and orders it, as his gate does.',
    },
    '47:261': {
      source: XHONDO5_AWOIAF,
      note: 'Books: A Wiki of Ice and Fire’s Xhondo page (cached), citing Samwell IV (site 261): his news of Daenerys’s dragons, seen in Qarth, reviving Aemon, Xhondo translating for Quhuru Mo as Sam pays almost all he has for passage, the sword and scabbard given for the ruined feather cloak, the cask of spiced rum after the funeral, and Xhondo dragging Sam to Kojja Mo. Episode 47 lists the chapter and orders it.',
    },
    '50:271': {
      source: XHONDO5_AWOIAF,
      note: 'Books: A Wiki of Ice and Fire’s Xhondo page (cached), citing Samwell V (site 271): Xhondo and Sam viewing the wreckage of a sea battle in the Whispering Sound, Sam wondering who would raid so close to Oldtown, and Xhondo pointing out a half-sunken longship with a banner they do not recognize; the chapter’s cached synopsis gives the passage through the Redwyne Straits. Episode 50 orders it, as Samwell V’s records are.',
    },
  },
  'pate': {
    '41:226': {
      source: WALL5_226,
      note: 'Books: the prologue of A Feast for Crows (site 226), cached synopsis: Pate with his fellow students at the Quill and Tankard, the talk of dragons and the news that Daenerys lives, the alchemist’s promise of gold for an iron item, the key and the silver stolen from Walgrave’s strongbox, the night ending with no alchemist, the meeting in the street, the alley, the coin, the key, and Pate light-headed and dead on the cobblestones. Alleras and Marwyn go unnamed: their book gates are 271. Episode 41 orders it, as his gate does.',
    },
  },
  'marwyn': {
    '50:271': {
      source: WALL5_271,
      note: 'Books: Samwell V (site 271), cached synopsis: Marwyn the Mage ushering Sam and Alleras into his chambers, the Valyrians’ magical use of dragonglass and Sam’s interest in the obsidian candle, Aemon’s belief about Daenerys, prophecy as fickle and treacherous, the archmaesters who might have killed Aemon, Alleras told to look after Sam, Marwyn leaving for Slaver’s Bay ahead of the other archmaesters, and his advice on the chain and on silence. Episode 50 orders it, as his gate does.',
    },
  },
  'alleras': {
    '50:271': {
      source: WALL5_271,
      note: 'Books: Samwell V (site 271), cached synopsis: Sam waiting at the Seneschal’s Court, Alleras asking a penny to get past the acolyte and introducing himself as the Sphinx, Sam’s story without his sworn secrets, Aemon’s plea about Daenerys, the Seneschal to be forgotten and Marwyn the one who will believe, Alleras told to look after Sam, and the meeting no chance, as the Mage knew Sam was coming. Episode 50 orders it, as his gate does.',
    },
  },
  'doran-martell': {
    '44:228': {
      source: DORNE5_228,
      note: 'Books, his gate: The Captain of Guards (site 228), cached synopsis: nearly two years at the Water Gardens with his gout, Obara’s demand of half the army for Oldtown and half for Lady Nym, single combat and no murder, Gregor’s head promised by Tywin, the return to Sunspear, Nym needing only Tyene to kill Cersei, Jaime, Tywin and Tommen, Tyene urging Myrcella’s crowning, the three locked at the top of the Spear Tower and Ellaria’s young daughters confined to the Water Gardens. Areo is left unlinked: his show gate is 46. Episode 44, his show gate, orders it.',
    },
    '46:247': {
      source: EPISODE_46,
      note: 'Show: the Water Gardens synopsis (GOT506): Doran and Areo watching Myrcella and Trystane from above, the two lovely together, the dangerous betrothal, Areo asked whether he remembers how to use his longaxe, then Jaime, Bronn, Ellaria and the Sand Snakes taken into custody by Areo and Doran’s guards. The Queenmaker (site 247), which the episode adapts, orders it.',
    },
    '49:310': {
      source: EPISODE_49,
      note: 'Show: the Water Gardens synopsis (GOT509): Jaime received in a solar with Ellaria, Trystane and Myrcella, the viper and the glare at Ellaria, no beheading, the bodies and orphans of war, the toast to Tommen, Myrcella’s return with Trystane to take Oberyn’s council seat and keep the betrothal, the warning after no spine, and the courtyard ultimatum: Ellaria kneels and is forgiven, with no third chances. Trystane’s and Myrcella’s steps are 49/310 (#852), which orders it.',
    },
    '49:266': {
      source: DORNE5_266,
      note: 'Books: The Princess in the Tower (site 266), cached synopsis: Areo bringing Arianne before him, Dayne not caught, the damage to Myrcella dishonouring the house, Dorne the least populous kingdom and unable to survive open war, Balon Swann on his way to Sunspear, the companions sent away, the betrayer not named, his work at Tywin’s downfall since he was told of Elia and her children, Dorne to be Arianne’s, the betrothal to Viserys, and Quentyn overseas. Arianne’s heir step is 49/266.',
    },
  },
  'areo-hotah': {
    '46:228': {
      source: DORNE5_228,
      note: 'Books, his gate: The Captain of Guards (site 228), his own chapter, cached synopsis: barring Obara until the prince calls her in, the return to Sunspear, Myrcella there and Arys writing to Cersei, Areo’s thought that he will one day kill the knight, the longaxe butt brought down when Tyene reaches for her uncle and the order off the dais, and the Sand Snakes locked in the Spear Tower on Doran’s command. Episode 46, his show gate, orders it.',
    },
    '46:episode': {
      source: EPISODE_46,
      note: 'Show, his gate: the Water Gardens synopsis (GOT506): watching Myrcella and Trystane from above with Doran, the dangerous betrothal, asked whether he remembers how to use his longaxe and assuring Doran that he does, then surrounding Jaime, Bronn and the Sand Snakes with Doran’s guards and forcing them to drop their weapons. The Queenmaker (site 247), which the episode adapts, orders it.',
    },
    '46:chapter': {
      source: DORNE5_247,
      note: 'Books: The Queenmaker (site 247), cached synopsis: the barge on the Greenblood, Areo stepping from the cabin with a dozen crossbowmen, Arys charging, hit by several bolts, reaching the deck and falling to Areo’s longaxe, horsemen sent after Darkstar, Myrcella with blood streaming down her arms, Arianne brought before him and told that someone told. Episode 46, which adapts the chapter, orders it.',
    },
    '49:310': {
      source: EPISODE_49,
      note: 'Show: the Water Gardens synopsis (GOT509): escorting Jaime to Doran, leading Bronn from the cells, Bronn’s apology to Trystane, the one condition delivered wordlessly by an elbow to Bronn’s face, and Ellaria and the Sand Snakes brought before Doran in the courtyard for the ultimatum. Trystane’s and Myrcella’s steps are 49/310, which orders it.',
    },
  },
  'trystane-martell': {
    '46:247': {
      source: EPISODE_46,
      note: 'Show, his gate: the Water Gardens synopsis (GOT506): the stroll with Myrcella while Doran and Areo watch from above, the kiss, Jaime and Bronn in Dornish robes, his suspicion of the bloodstains, reaching for his sword and knocked down by Bronn, the Sand Snakes’ attack, Areo and the guards taking them into custody. His gate pair is 46/247.',
    },
    '49:310': {
      source: EPISODE_49,
      note: 'Show: the Water Gardens synopsis (GOT509): with Myrcella when Doran receives Jaime, Myrcella to return as Tommen commands with Trystane taking Oberyn’s seat on the small council and the betrothal standing, Myrcella ecstatic, mercy learned from his father and one condition for Bronn, delivered by Areo’s elbow. His small-council step is 49/310, which orders it.',
    },
  },
  'obara-sand': {
    '44:228': {
      source: DORNE5_228,
      note: 'Books, her gate: The Captain of Guards (site 228), cached synopsis: eldest of the Red Viper’s bastard daughters, barred by Areo until the prince calls her in, half the army for Oldtown and half for Lady Nym up the kingsroad, single combat and no murder, Gregor’s head, her mockery of his meekness, told to await his word in Sunspear, and the cell at the top of the Spear Tower. Areo is left unlinked: his show gate is 46. Episode 44, her show gate, orders it.',
    },
    '44:239': {
      source: EPISODE_44,
      note: 'Show, her gate: the Dorne synopsis (GOT504): eldest, a peasant’s daughter, meeting Ellaria outside Sunspear with two sisters, the Pentoshi captain who tried to sell her word of Jaime in Planky Town, buried under a bucket of scorpions, Oberyn’s spear thrown at her feet and her mother’s tears, choosing the spear long ago, and the spear through the captain’s head. The words of Oberyn are not quoted. The page gives The Soiled Knight (site 239), which orders it.',
    },
    '46:247': {
      source: EPISODE_46,
      note: 'Show: the Water Gardens synopsis (GOT506): sent by Ellaria to abduct Myrcella, attacking Jaime with her spear and driving him away, her sisters fighting Bronn, ordering Nym to take Myrcella, cut off by Areo and Doran’s guards and taken into custody. Her captured step is 46.',
    },
    '49:310': {
      source: EPISODE_49,
      note: 'Show: the Water Gardens synopsis (GOT509): trying to sleep while Nymeria and Tyene spar, Bronn released, then brought by Areo with Ellaria and her sisters before Doran in the courtyard, the choice of allegiance or death, Ellaria kneeling and forgiven with no third chances. Her alive step is 49/310, which orders it.',
    },
  },
  'nymeria-sand': {
    '42:228': {
      source: DORNE5_228,
      note: 'Books only, her gate: The Captain of Guards (site 228), cached synopsis: Lady Nym met on the road to Sunspear, more tactful than Obara and no less resolved, needing only Tyene to kill Cersei, Jaime, Tywin and Tommen, Oberyn sent only to take the measure of Joffrey’s court and not to avenge Elia, her parting answer about seventeen years (paraphrased), and the Spear Tower. Doran, Obara and Areo stay unlinked: their show gates are 44 and 46. Episode 42, which adapts the chapter, orders it.',
    },
  },
  'tyene-sand': {
    '42:228': {
      source: DORNE5_228,
      note: 'Books only, her gate: The Captain of Guards (site 228), cached synopsis: waiting in the throne room embroidering, the cloth of her father on a sand steed, the counsel to wed Trystane to Myrcella and crown her so that the Queen Regent and Highgarden bleed in the passes and deserts, the longaxe butt and the order off the dais, Maester Caleotte checking for her needles, and the Spear Tower. Doran and Areo stay unlinked. Episode 42, which adapts the chapter, orders it.',
    },
  },
  'arianne-martell': {
    '42:228': {
      source: DORNE5_228,
      note: 'Books only, her gate: The Captain of Guards (site 228), cached synopsis: townspeople calling for vengeance for the Red Viper, Arianne greeting her father in the Old Palace and telling him Tyene awaits him in the throne room, Tyene’s counsel to crown Myrcella, and the Sand Snakes locked in the Spear Tower with Ellaria’s daughters confined to the Water Gardens. Doran stays unlinked. Episode 42 orders it.',
    },
    '42:239': {
      source: DORNE5_239,
      note: 'Books only: The Soiled Knight (site 239), cached synopsis: the secret meeting with Arys, his doubts answered with the Kingsguard who broke their vows and the monsters he served, the eldest child ruling in Dorne, Myrcella moved to keep her from those who would crown her, the Sand Snakes imprisoned for wanting it, Doran’s letter to Quentyn, Quentyn across the narrow sea and the Golden Company, and Arys’s oath. Episode 42, Arys’s step, orders it.',
    },
    '46:247': {
      source: DORNE5_247,
      note: 'Books only: The Queenmaker (site 247), cached synopsis: the hidden well at Shandystone, her trust in Garin, Drey and Sylva but not Darkstar, his warning that war is begun with steel, Arianne introducing Myrcella to the companions at the well and telling her of the plan to crown her, because Tommen is controlled by evil councillors, on the night ride to the Greenblood, the barge on the Greenblood, Areo’s crossbowmen, Arys falling to the longaxe, Darkstar fleeing, Arianne falling from her horse and seeing Myrcella bleeding, and someone told. Her captured step is 46/247.',
    },
    '49:266': {
      source: DORNE5_266,
      note: 'Books only: The Princess in the Tower (site 266), cached synopsis: imprisoned atop the Spear Tower, Dayne’s attack and the scar on Myrcella’s face, weeks without a word, Cedra agreeing to carry her letter to Lord Fowler and never returning, Areo bringing her to her father, the dishonour, no war with the Iron Throne, Balon Swann on his way, her retort that he has disappointed her for years (paraphrased), Dorne to be hers, the betrothal to Viserys, Quentyn overseas. Her heir step is 49/266.',
    },
  },
  'gerold-dayne': {
    '46:247': {
      source: DORNE5_247,
      note: 'Books only, his gate: The Queenmaker (site 247), cached synopsis: Darkstar at the hidden well, Arianne unsure of him but needing his sword and castle, the scheme that will not work, the sword drawn and war incited with steel, Myrcella recalling Arthur Dayne and upsetting the Knight of High Hermitage, and his flight with Areo’s horsemen sent after him. His blow to Myrcella is told only at 266 and is left out. Episode 46 orders it.',
    },
    '49:266': {
      source: DORNE5_266,
      note: 'Books only: The Princess in the Tower (site 266), cached synopsis, where he is only mentioned: Gerold Dayne’s unprovoked attack on Myrcella, which Arianne never expected, the terrible scar on her face from a stroke that barely missed beheading her, his escape from Hotah’s men, Doran telling Arianne that Dayne has not been caught and that the damage to Myrcella, a ward of their house, has brought the Martells only dishonour. The first chapter to tell the blow. Episode 49 orders it.',
    },
  },
  'waif': {
    '43:248': {
      source: BRAAVOS5_248,
      note: 'Books only, her gate: Arya II (site 248), cached synopsis: Arya a novice, she and the waif teaching each other their languages, the waif teaching her to read a lie on a face, the girl well over thirty, having taken poisons as part of her sacrifice to become Faceless. The old priest is the record’s log (A Wiki of Ice and Fire, Waif). Episode 43 adapts the chapter and orders it.',
    },
    '50:260': {
      source: BRAAVOS5_260,
      note: 'Books only: Cat of the Canals (site 260), cached synopsis: the waif teaching Arya certain poisons, her story of the eldest child of an ancient house, the stepmother with a true daughter who tried to poison her, the father’s two-thirds of his wealth given to the House of Black and White, the stepmother dead, part of the tale a lie, the kindly man’s visit and the warm milk the waif brings, Arya blind in the morning. Episode 50 orders it, as Arya’s story does.',
    },
  },
  'ternesio-terys': {
    '42:232': {
      source: BRAAVOS5_232,
      note: 'Books only, his gate: Arya I (site 232), cached synopsis: Arya wished Captain Ternesio Terys to sail for the Wall, the sailors and even the captain trying to make her learn their names, many afraid of her, the younger son on Braavos and the Titan that guards its port, the elder son rowing her ashore before customs and leaving her at the quay before the House of Black and White. Episode 42 adapts the chapter and orders it.',
    },
  },
  'brusco': {
    '49:260': {
      source: BRAAVOS5_260,
      note: 'Books only, his gate: Cat of the Canals (site 260), cached synopsis: Arya as Cat selling clams by day, sleeping in a bed with Brusco’s daughters by night, three days at each black moon at the House of Black and White, and the coin from his mollusks and a pair of new boots handed to Brusco as the black moon begins. Episode 49, his gate in the show, orders it; the record is unanchored.',
    },
    // Split from the books' story of The Ugly Little Girl at the same
    // pair, whose note is in chronicle-sources-got-6.mjs (#1976).
    '49:episode': {
      source: EPISODE_49,
      note: 'Show, his gate: the Braavos synopsis (GOT509): Meryn and a few Lannister guards at a brothel at night, Arya selling oysters and clams from a basket, the bouncer Brusco not wanting her in, the prostitute Lhara, a regular customer, telling him to let her stay as oysters are held an aphrodisiac, a few sold, the back chambers and the shutters, the madam shooing her out. Lhara stays unnamed: no spoken naming is confirmed. The episode page lists The Ugly Little Girl of A Dance with Dragons (site 336) for Arya, which orders it (#852).',
    },
  },
  'daenerys-targaryen': {
    // Meereen (#1871), the show's alone.
    '41:274': {
      source: EPISODE_41,
      note: 'Show: the Meereen synopsis (GOT501): the golden harpy toppled from the Great Pyramid by the Unsullied, White Rat killed in a brothel by the Sons of the Harpy, Grey Worm ordered to find those responsible and the soldier buried in the Temple of the Graces, Hizdahr and Daario back from Yunkai with the Wise Masters’ council of former slaves and masters and their wish for the pits reopened, her refusal, Daario persuading her to reconsider from his youth in the pits, and Rhaegal and Viserion attacking her in the catacombs. White Rat stays unnamed (pending) and Hizdahr, whose show gate is 44, is a Meereenese nobleman. The episode page lists Daenerys I of A Dance with Dragons (site 274) for the scene, which orders it (#852).',
    },
    '42:215': {
      source: EPISODE_42,
      note: 'Show: the Meereen synopsis (GOT502): Daario and Grey Worm finding the Son of the Harpy, the council’s debate ending in a shouting match between Mossador and Hizdahr, Barristan on the Mad King and the crimes against House Stark that led to the rebellion, the promised trial, Mossador killing the prisoner, his public execution, the hissing, stones and riot, and Drogon, the size of a small house, above the balcony, sniffing her hand and flying off. Mossador (pending) is a freedman and Hizdahr (gate 44) a nobleman of the council. The episode page lists only Daenerys VI of A Storm of Swords (site 215) for Meereen, which orders it.',
    },
    '44:283': {
      source: EPISODE_44,
      note: 'Show: the Meereen synopsis (GOT504): Barristan on Rhaegar singing for coins in the streets with Barristan guarding him, Viserys’s account of a great killer, Daario announcing the supplicants with Hizdahr chief among them, Barristan’s day off, Hizdahr asking again on the traditional opening day of the fighting season, her refusal, the attacks in the streets, Grey Worm wounded and Barristan saving him; Barristan is in the episode’s Deaths list and his page says he succumbs. The episode page lists Daenerys II of A Dance with Dragons (site 283) for the scene, which orders it (#852).',
    },
    '45:302': {
      source: EPISODE_45,
      note: 'Show: the Meereen synopsis (GOT505): the vigil over Barristan with Daario, Hizdahr’s condolences, Daario’s idea of pulling back around the pyramid, the heads of the great families rounded up, Rhaegal setting one aflame and both dragons eating him, the rest led away, the question to Missandei on the pits, Hizdahr begging in his cell, the pits reopened for free men only, and the marriage to the head of an old family already on his knees. Her betrothal step is 45/302. Ordered at 302, Daenerys V of A Dance with Dragons, the pair of the betrothal step it tells (#1847, #852); the episode page lists Daenerys II, IV and VI (283, 295, 308).',
    },
    '47:315': {
      source: EPISODE_47,
      note: 'Show: the Meereen synopsis (GOT507): Daario’s offer to marry her rejected, his advice to kill all the masters on the day the pits reopen, her fear of a butcher’s reputation, Hizdahr convincing her to visit the lower pits, her wish to leave, Jorah entering early and beating the others without killing, his face shown, the order to take him away, the gift and Tyrion revealing himself. Yezzan is not filed and stays unnamed. The dialogue line is not quoted. The episode page lists Daenerys VII of A Dance with Dragons (site 315) for the scene, which orders it (#852).',
    },
    '48:338': {
      source: EPISODE_48,
      note: 'Show: the Meereen synopsis (GOT508): why she should not kill a Lannister, Tyrion’s claim to have killed both his parents, her lack of political experience and knowledge of Westeros, Tyrion spared, his plea for Jorah, devoted but a spy who never told her, Jorah exiled, the wine and the talk of their fathers and Varys, Tyrion made adviser and the wine taken away, staying until the city is stable, and her plan to break the wheel of the great houses. The episode page lists only Tyrion XII of A Dance with Dragons (site 338), which orders it, as the role and status steps of the same episode are ordered (#852).',
    },
    '49:324': {
      source: EPISODE_49,
      note: 'Show: the Meereen synopsis (GOT509): the royal box with Tyrion, Missandei and Daario, Hizdahr late and the clap, Jorah’s dedication and the melee, the spear into the Son of the Harpy behind Daario, the masters and freedmen slaughtered, Hizdahr included, the stand in the centre of the pit, Missandei’s hand, Drogon burning the Sons, the spears, one pulled out (Drogon page), and the flight on his back. Her role step is 49/324. The episode page lists Daenerys IX of A Dance with Dragons (site 324) for the great pit, which orders it (#852).',
    },
    '50:343': {
      source: EPISODE_50,
      note: 'Show: the Dothraki Sea synopsis (GOT510): a hill in a sea of green grass far from Meereen, Drogon recovering from the arena wounds and unwilling to fly back or find food, the walk for food, three Dothraki bloodriders, the khalasar surrounding her and the ring dropped in the grass as a trail; the Drogon page has him shaking her off when she tries to climb onto his back. The episode page lists Daenerys X of A Dance with Dragons (site 343) for the Dothraki Sea, which orders it (#852).',
    },
  },
  'jorah-mormont': {
    // Meereen (#1871), the show's alone.
    '48:338': {
      source: EPISODE_48,
      note: 'Show: the Meereen synopsis (GOT508): brought before Daenerys with Tyrion, Tyrion spared, his plea that Jorah is devoted and possibly in love with her but never told her of his mission to spy for King Robert and cannot stand by her, the queen keeping her oath but not killing those devoted to her, Jorah exiled, his greyscale, and his offer to fight for Yezzan, who is not filed, to win the Great Pit for the queen and then sell him. His role and status steps are 48/338. Meereen scene (#1871); his road stories are #1872’s. The episode page lists only Tyrion XII of A Dance with Dragons (site 338), which orders it, as the role and status steps of the same episode are ordered (#852).',
    },
    '49:329': {
      source: EPISODE_49,
      note: 'Show: the Meereen synopsis (GOT509): the dedication, the Norvosi long-axe fighter and the dagger in his chest, the Braavosi water dancer, the many cuts, the pit fighter killing the water dancer from behind, Jorah killing the pit fighter, the last one standing, his stare and the spear into the Son behind Daario, the evacuation, the stand, Drogon and the flight. His role step is 49/329. Meereen scene (#1871). The episode page lists Tyrion XI of A Dance with Dragons (site 329) for the games, which orders it, as Jorah’s step of the same episode is ordered (#852).',
    },
    '50:327': {
      source: EPISODE_50,
      note: 'Show: the Meereen synopsis (GOT510): Daenerys gone, the argument over Jorah’s betrayal, no judgment without her, Drogon seen taking her north, the search, Tyrion and Grey Worm refused, Missandei’s help, and Tyrion watching Daario and Jorah depart. His role step is 50/327. Meereen scene (#1871). The episode page lists The Queensguard of A Dance with Dragons (site 327) for the council, which orders it, as the role steps of the same scene are ordered (#852).',
    },
    // Tyrion and Varys's road (#1872), the show's alone.
    '43:299': {
      source: EPISODE_43,
      note: 'Show: the Jorah Mormont page (GOT503): drinking in a Volantis brothel, shamefully eyeing a whore dressed as Daenerys, recognizing Tyrion and Varys from afar, approaching Tyrion urinating alone, rope and gag, taking him to “the Queen”; the Volantis synopsis (GOT503): the Long Bridge’s markets, the dark-haired prostitute, urinating off the bridge out of Varys’s sight. Tyrion VII (site 299), the first chapter naming Jorah as the captor, orders it, as his role step at 43/299 does (#852).',
    },
    '44:299': {
      source: EPISODE_44,
      note: 'Show: the Summer Sea synopsis and the Jorah Mormont page (GOT504): the fisherman knocked out, the stolen boat sailing east towards Meereen, Tyrion’s muffled whining and the gag removed, nothing volunteered, the bear sigil, the queen he serves, the exile for spying for Varys deduced, Tyrion already heading to her, the mocking hope of a pardon (she might pardon Tyrion and behead Jorah), and the blow across the face. Tyrion VII (site 299), listed by the episode page, orders it (#852).',
    },
    '45:305': {
      source: EPISODE_45,
      note: 'Show: the Old Valyria synopsis (GOT505): the shorter route pirates avoid, the poem on the Doom with Jorah joining in, Drogon, the Stone Men with greyscale leaping from the aqueduct, Jorah fighting them off, Tyrion rolling into the water and pulled down, dragged ashore by Jorah, neither touched, the fishing village and a boat or the walk around Slaver’s Bay, the firewood, the cracked skin on his wrist out of Tyrion’s view, and the glance at Tyrion and towards Meereen. Tyrion VIII (site 305), which the episode page lists for the two sailing past Valyria, orders it (#852).',
    },
    '46:312': {
      source: EPISODE_46,
      note: 'Show: the Slaver’s Bay synopsis and the Jorah Mormont page (GOT506): on foot with berries and roots, Tywin killed, the good father, Jeor met at the Wall and murdered by his own men in a mutiny, Jorah processing it in silent grief and saying they must keep moving, his belief in Daenerys since she emerged from the flames unharmed with baby dragons and the throne hers by right, the slavers, Malko (unnamed here) planning to sell them in Volantis, and Jorah taken to the pits of Meereen instead. Tyrion IX (site 312) orders it, as his slavers step does (#852).',
    },
    '47:319': {
      source: EPISODE_47,
      note: 'Show: the Jorah Mormont page and the Meereen synopsis (GOT507): the auction on the outskirts of Meereen with exaggerated accomplishments, Yezzan (not filed, unnamed) buying Jorah and then Tyrion, a lower pit, Daenerys present, the sword taken, the early entry disguised by a helmet, the other fighters beaten without killing, the helmet removed before her, the order to take him away, the gift, and Tyrion revealing himself. Tyrion X (site 319) orders it, as his slave step does (#852).',
    },
  },
  'tyrion-lannister': {
    // Meereen (#1871), the show's alone.
    '48:338': {
      source: EPISODE_48,
      note: 'Show: the Meereen synopsis (GOT508): brought before Daenerys with Jorah, why she should not kill a Lannister, both his parents killed, rumours and Varys, Tyrion spared, his plea for Jorah, Jorah exiled, the wine and their fathers, Varys, adviser and the wine taken away, the Iron Throne, the Lannisters and Stannis never backing her and the Tyrells alone not enough, and her plan to break the wheel. His role and status steps are 48/338. Meereen scene (#1871); his road stories are #1872’s. The episode page lists only Tyrion XII of A Dance with Dragons (site 338), which orders it, as the role and status steps of the same episode are ordered (#852).',
    },
    '49:329': {
      source: EPISODE_49,
      note: 'Show: the Meereen synopsis (GOT509): the royal box with Daenerys, Missandei and Daario, Jorah’s melee and the spear, the Sons attacking, Tyrion rescuing Missandei, the stand in the centre, Drogon and the flight; the Missandei page has Tyrion killing a Son of the Harpy, and the Hizdahr zo Loraq page Hizdahr’s praise of the pits belittled by Daenerys and Tyrion. Meereen scene (#1871). The episode page lists Tyrion XI of A Dance with Dragons (site 329) for the games, which orders it, as Jorah’s step of the same episode is ordered (#852).',
    },
    '50:327': {
      source: EPISODE_50,
      note: 'Show: the Meereen synopsis (GOT510): the council unsure, Tyrion on Jorah’s and Daario’s feelings for her, the argument over Jorah’s betrayal, no judgment without her, Tyrion’s offer refused, his political experience, Grey Worm and Missandei, Daario and Jorah departing, and Varys walking up, teasing him about Volantis and implying that he and his little birds are there to help. His role step is 50/327. Meereen scene (#1871). The episode page lists The Queensguard of A Dance with Dragons (site 327) for the council, which orders it, as the role steps of the same scene are ordered (#852).',
    },
    // Tyrion and Varys's road (#1872), the show's alone.
    '41:277': {
      source: EPISODE_41,
      note: 'Show: the Pentos synopsis (GOT501): let out of the crate by Varys, Varys and Illyrio working in secret to restore House Targaryen, their errors leaving them in Pentos unable to return to King’s Landing, the drinking, Varys snapping him out of his self-pity, his talents, a ruler stronger than Tommen and gentler than Stannis and beloved by the people, no such man and the ruler never said to be a man, the choice of Pentos or Meereen, and his agreement. The episode page lists Tyrion I and Tyrion II of A Dance with Dragons; Tyrion II (site 277) orders it, as his role step does (#852).',
    },
    '42:277': {
      source: EPISODE_42,
      note: 'Show: the Flatlands synopsis (GOT502): the large wheelhouse pulled by many horses, the drinking into a stupor, Meereen by way of Volantis, the effective acting Hand, the eunuch and the dwarf as outsiders walling themselves off as in the carriage and never satisfied apart, tired of being confined in a box, the lordship for his head, and every dwarf in the world. Tyrion II (site 277), which the episode page lists for the journey, orders it (#852).',
    },
    '43:299': {
      source: EPISODE_43,
      note: 'Show: the Volantis synopsis (GOT503): Tyrion insisting on leaving the carriage, the Long Bridge’s markets and the slaves’ tattoos, Varys nearly losing him at the red priestess’s sermon, Thoros of Myr the only red priest in King’s Landing, the priestess once a slave preaching of a Dragon Queen, the stare, the brothel and the prostitute dressed as Daenerys, Varys on sermons and whores, the dark-haired prostitute he cannot patronize, urinating off the bridge, and Jorah taking him to “the queen”. Tyrion VII (site 299), listed by the episode page, orders it, as his and Jorah’s role steps do; his captured step sits at 43/294 (#852). The priestess and the prostitute are unnamed in the synopsis.',
    },
    '44:299': {
      source: EPISODE_44,
      note: 'Show: the Summer Sea synopsis (GOT504): the fisherman knocked out and the boat stolen at night in Volantis, the gag, the bear sigil on the armor, Daenerys not Cersei, Jorah spying on her for Varys and his exile deduced, Tyrion laughing that he was already heading to her, Daenerys as likely to stay angry with Jorah and welcome Tyrion, and the slap. Tyrion VII (site 299), which the episode page lists for Tyrion naming Jorah, orders it (#852).',
    },
    '45:305': {
      source: EPISODE_45,
      note: 'Show: the Old Valyria synopsis (GOT505): Tyrion asking where they are, the ruins as a shorter route that pirates avoid, the domes, towers and aqueducts, the poem on the Doom with Jorah joining in, Drogon in the fog, the statues on the aqueduct rising as Stone Men with greyscale, Jorah fighting them off, Tyrion tied up and rolling into the water, pulled down, waking on the shore dragged out by Jorah, neither touched, and Jorah going for firewood. Tyrion VIII (site 305), which the episode page lists for Tyrion and Jorah sailing past Valyria, orders it (#852).',
    },
    '46:312': {
      source: EPISODE_46,
      note: 'Show: the Slaver’s Bay synopsis (GOT506): the boat lost, berries and roots, why he was in Volantis, Tywin killed for trying to have him executed and for the woman he loved, the good father Jorah had, Jeor met at the Wall and murdered by his own men in a mutiny, Jorah not knowing, the Mad King’s daughter doubted, the slavers, Malko (unnamed here) meaning to return them to Volantis, and Jorah worth more in the reopened pits of Meereen. Tyrion IX (site 312), which the episode page lists for the slavers sighting them, orders it, as his slavers step does (#852).',
    },
    '47:319': {
      source: EPISODE_47,
      note: 'Show: the Meereen synopsis (GOT507) and the Jorah Mormont page (GOT507): Jorah sold by Malko to Yezzan (neither filed, so neither named) on the outskirts of Meereen, Tyrion convincing Yezzan that he and Jorah are a team and bought too, the fighters taken to a lower pit to be tested before Daenerys, Jorah entering early and defeating the others without killing them, revealing himself, ordered taken away, the gift, and Tyrion revealing himself to the astonished queen. Tyrion X (site 319), listed by the episode page, orders it, as his slave step does (#852).',
    },
  },
  'barristan-selmy': {
    // Meereen (#1871), the show's alone.
    '41:274': {
      source: EPISODE_41,
      note: 'Show: the Meereen synopsis (GOT501) has the mask presented to Daenerys, Grey Worm ordered to find the killers and the burial in the Temple of the Graces; the Barristan Selmy page has him presenting the mask, warning that the Sons will see the funeral as another reason to oppose her, and her hope that it will make them easier to find and eliminate. White Rat stays unnamed (pending). The episode page lists Daenerys I of A Dance with Dragons (site 274) for the scene, which orders it (#852).',
    },
    '42:215': {
      source: EPISODE_42,
      note: 'Show: the Meereen synopsis (GOT502) has the council’s debate, Barristan on the Mad King and the rebellion, the promised trial, Mossador killing the prisoner and his public execution; the Barristan Selmy page has the fair trial counselled, the private word, Aerys believing he dispensed justice, Barristan in his Kingsguard from the first, and Barristan present when Mossador is beheaded. Mossador (pending) is a freedman of the council. The quoted dialogue on the page is not reproduced. The episode page lists only Daenerys VI of A Storm of Swords (site 215) for Meereen, which orders it.',
    },
    '44:344': {
      source: EPISODE_44,
      note: 'Show: the Meereen synopsis (GOT504): Rhaegar singing for coins with Barristan guarding him, the money given away and once spent on getting drunk, Daario’s announcement, the day off, the Unsullied trapped, Grey Worm the last left, Barristan drawing the attackers and killing seven of eight, stabbed by the eighth, whom Grey Worm kills before he can cut Barristan’s throat; the bells and the fleeing civilians and the death of his wounds are on the Barristan Selmy page, and he is in the episode’s Deaths list. Ordered at 344, the books’ last chapter, the pair of his show-only deceased step (#1287): the books’ Barristan lives.',
    },
  },
  'drogon': {
    // Meereen (#1871), the show's alone.
    '42:215': {
      source: EPISODE_42,
      note: 'Show: the Meereen synopsis (GOT502): the council dismissed, the balcony, Drogon the size of a small house alighting just above it, sniffing her hand, not attacking and flying away, leaving his mother alone; the riot comes earlier in the synopsis, and “not seen in weeks” is episode 41’s. The episode page lists only Daenerys VI of A Storm of Swords (site 215) for Meereen, which orders it.',
    },
    '49:324': {
      source: EPISODE_49,
      note: 'Show: the Meereen synopsis (GOT509): Drogon flying out of a flame burst, biting, crushing and burning the Sons, many scattering, the spears in his hide, the roar and his calm, Daenerys climbing on his back and bidding him fly; the Drogon page has her pulling a spear from his neck. His role step is 49/324. The episode page lists Daenerys IX of A Dance with Dragons (site 324) for the great pit, which orders it (#852).',
    },
    '50:343': {
      source: EPISODE_50,
      note: 'Show: the Dothraki Sea synopsis (GOT510): the hill in a sea of grass, Drogon recovering and uninterested in flying back or in finding food, Daenerys going off to find something and the khalasar surrounding her; the Drogon page has him shaking her off when she tries to climb onto his back. The episode page lists Daenerys X of A Dance with Dragons (site 343) for the Dothraki Sea, which orders it (#852).',
    },
  },
  'rhaegal': {
    // Meereen (#1871), the show's alone.
    '41:283': {
      source: EPISODE_41,
      note: 'Show: the Meereen synopsis (GOT501): Viserion and Rhaegal locked in the catacombs to stop them killing innocents or fleeing, as Drogon did, and attacking Daenerys when she approaches, so that she escapes the room; the Rhaegal and Viserion pages have them grown larger in captivity and breathing fire at her. The episode page lists Daenerys II of A Dance with Dragons (site 283) for the scene, which orders it (#852).',
    },
    '45:295': {
      source: EPISODE_45,
      note: 'Show: the Meereen synopsis (GOT505): after Barristan’s death the leaders of the great families, Hizdahr among them, brought to the catacombs, the dragons growling from the darkness, the Unsullied pushing the leaders forward, one pushed further, Rhaegal setting him aflame and both dragons tearing him apart and eating him, and the rest spared so as not to overfeed the dragons; the Rhaegal and Viserion pages have Rhaegal roasting the noble and sharing the meal with Viserion. The episode page lists Daenerys IV of A Dance with Dragons (site 295) for the betrothal, which orders it, as the relationship cards of the same episode are ordered (#852).',
    },
  },
  'viserion': {
    // Meereen (#1871), the show's alone.
    '41:283': {
      source: EPISODE_41,
      note: 'Show: the Meereen synopsis (GOT501): Viserion and Rhaegal locked in the catacombs to stop them killing innocents or fleeing, as Drogon did, and attacking Daenerys when she approaches, so that she escapes the room; the Rhaegal and Viserion pages have them grown larger in captivity and breathing fire at her. The episode page lists Daenerys II of A Dance with Dragons (site 283) for the scene, which orders it (#852).',
    },
    '45:295': {
      source: EPISODE_45,
      note: 'Show: the Meereen synopsis (GOT505): after Barristan’s death the leaders of the great families, Hizdahr among them, brought to the catacombs, the dragons growling from the darkness, the Unsullied pushing the leaders forward, one pushed further, Rhaegal setting him aflame and both dragons tearing him apart and eating him, and the rest spared so as not to overfeed the dragons; the Rhaegal and Viserion pages have Rhaegal roasting the noble and sharing the meal with Viserion. The episode page lists Daenerys IV of A Dance with Dragons (site 295) for the betrothal, which orders it, as the relationship cards of the same episode are ordered (#852).',
    },
  },
  'missandei': {
    // Meereen (#1871), the show's alone.
    '45:295': {
      source: EPISODE_45,
      note: 'Show: the Meereen synopsis (GOT505): Missandei watching over Grey Worm, Barristan not surviving, his shame, everyone fearing death, his fear of never seeing her again, the kiss, and Daenerys asking her about the pits, with her answer that the queen listens to her counselors where her own experience is lacking and ignores them when she thinks them wrong. The episode page lists Daenerys IV of A Dance with Dragons (site 295) for the betrothal, which orders it, as the relationship cards of the same episode are ordered (#852).',
    },
    '49:324': {
      source: EPISODE_49,
      note: 'Show: the Meereen synopsis (GOT509): the royal box with Daenerys, Tyrion and Daario, Hizdahr arriving, Jorah’s melee, Jorah and Daario evacuating Daenerys while Tyrion rescues Missandei, the stand with the Unsullied, Daenerys taking her hand ready to face her death, Drogon and the flight; the Missandei page has her watching the melee and the others in amazement as Daenerys rides off. The episode page lists Daenerys IX of A Dance with Dragons (site 324) for the great pit, which orders it (#852).',
    },
    '50:327': {
      source: EPISODE_50,
      note: 'Show: the Meereen synopsis (GOT510) has Daario relying on Missandei’s help to keep the city under control; the Missandei page has her bringing Grey Worm to Tyrion, Jorah and Daario as they argue, her tactful avoidance of the High Valyrian word for dwarf and Tyrion correcting her, and Daario telling her, as Daenerys’s closest confidante, to help Grey Worm and Tyrion run Meereen in the queen’s absence. Her role step is 50/327. The episode page lists The Queensguard of A Dance with Dragons (site 327) for the council, which orders it, as the role steps of the same scene are ordered (#852).',
    },
  },
  'grey-worm': {
    // Meereen (#1871), the show's alone.
    '41:274': {
      source: EPISODE_41,
      note: 'Show: the Meereen synopsis (GOT501) has White Rat’s murder in a brothel by the Sons of the Harpy, Grey Worm ordered to find those responsible and the burial in the Temple of the Graces; the Grey Worm and Missandei pages have him reporting it and Missandei asking him why an Unsullied would go to a brothel, his not knowing and leaving (the episode page’s In the books has the same question). White Rat stays unnamed (pending). The episode page lists Daenerys I of A Dance with Dragons (site 274) for the scene, which orders it (#852).',
    },
    '42:215': {
      source: EPISODE_42,
      note: 'Show: the Meereen synopsis (GOT502): Daario and Grey Worm at the house of the Son of the Harpy, the Second Sons as spies, less conspicuous and sharing their informants’ vices, the dagger through the false wall; the Grey Worm page has him at the council, present at Mossador’s execution, and leading the Unsullied who escort Daenerys away from the riot. Mossador (pending) is the freedman. The episode page lists only Daenerys VI of A Storm of Swords (site 215) for Meereen, which orders it.',
    },
    '44:283': {
      source: EPISODE_44,
      note: 'Show: the Meereen synopsis (GOT504): the prostitute directing the Unsullied into the narrow alley, the larger number of Sons of the Harpy, the helmet lost, the slash to the leg and the stab in the side, the dagger pulled out and used, the last one left, Barristan drawing the attackers and killing seven of eight, the spear into the eighth before he can cut Barristan’s throat, and Grey Worm staggering over to Barristan and collapsing. Vala (pending) is the prostitute. The episode page lists Daenerys II of A Dance with Dragons (site 283) for the scene, which orders it (#852).',
    },
    '45:295': {
      source: EPISODE_45,
      note: 'Show: the Meereen synopsis (GOT505): Missandei watching over him unconscious, Barristan not surviving, his sense of failing Barristan, his men and Daenerys, his shame at being afraid when stabbed, everyone fearing death, his fear of never seeing Missandei again, and her kiss. The episode page lists Daenerys IV of A Dance with Dragons (site 295) for the betrothal, which orders it, as the relationship cards of the same episode are ordered (#852).',
    },
    '50:327': {
      source: EPISODE_50,
      note: 'Show: the Meereen synopsis (GOT510): Daenerys gone, Drogon seen taking her north, Grey Worm still recovering and offering to go, Daario refusing, Grey Worm needed to command the Unsullied and keep the city under control, Missandei’s help until they return; the Grey Worm and Missandei pages have Missandei bringing him to the meeting. His role step is 50/327. The episode page lists The Queensguard of A Dance with Dragons (site 327) for the council, which orders it, as the role steps of the same scene are ordered (#852).',
    },
  },
  'daario-naharis': {
    // Meereen (#1871), the show's alone.
    '41:274': {
      source: EPISODE_41,
      note: 'Show: the Meereen synopsis (GOT501): back from Yunkai with Hizdahr, the Wise Masters’ council and their wish for the pits, her refusal, his youth in the pits and the skills that took him to the Second Sons, where he met her, persuading her to reconsider, and his remark on a dragon queen with no dragons after hearing that Drogon has not been seen for weeks. Hizdahr (gate 44) is a Meereenese nobleman. The episode page lists Daenerys I of A Dance with Dragons (site 274) for the scene, which orders it (#852).',
    },
    '42:215': {
      source: EPISODE_42,
      note: 'Show: the Meereen synopsis (GOT502): the house of the Son of the Harpy, the Second Sons as spies and the dagger through the false wall; the Daario Naharis page has his report that the prisoner knows little and Daario beheading Mossador on Daenerys’s order, and the synopsis the riot. Mossador (pending) is the freedman. The episode page lists only Daenerys VI of A Storm of Swords (site 215) for Meereen, which orders it.',
    },
    '44:283': {
      source: EPISODE_44,
      note: 'Show: the Meereen synopsis (GOT504): the supplicants waiting with Hizdahr chief among them, Barristan sent off once Daenerys is assured that Daario has her back, Hizdahr’s plea and her refusal, the attacks, and Barristan’s death (Deaths list); the Daario Naharis page has him present at the plea. The episode page lists Daenerys II of A Dance with Dragons (site 283) for the scene, which orders it (#852).',
    },
    '45:295': {
      source: EPISODE_45,
      note: 'Show: the Meereen synopsis (GOT505): the vigil, Hizdahr’s condolences, pulling back around the pyramid, the leaders rounded up, Daario nodded forward to push one of them, Rhaegal setting him aflame and both dragons eating him; the Daario Naharis page has the round-up as Daario’s other suggestion, and Daenerys telling Missandei that Daario thinks she should execute all the Great Masters. The episode page lists Daenerys IV of A Dance with Dragons (site 295) for the betrothal, which orders it, as the relationship cards of the same episode are ordered (#852).',
    },
    '47:315': {
      source: EPISODE_47,
      note: 'Show: the Meereen synopsis (GOT507) has Daario’s offer rejected and his advice to kill all the Great, Wise and Good Masters on the day the pits reopen, and her reluctance; the Daario Naharis page has the scene in bed, his question whether Hizdahr will take his place, the jealousy she finds amusing, and her horror that she is a queen and not a butcher. The quoted dialogue line is not reproduced. The episode page lists Daenerys VII of A Dance with Dragons (site 315) for the scene, which orders it (#852).',
    },
    '49:324': {
      source: EPISODE_49,
      note: 'Show: the Daario Naharis page: the bet on the smaller man, speed against size, the dagger twirled around Hizdahr’s head, the larger man winning as Hizdahr predicted, Jorah’s spear into the Son behind Daario, Daario killing many Sons and seeing Hizdahr stabbed repeatedly; the synopsis (GOT509) has Jorah and Daario evacuating Daenerys, the stand in the centre, Drogon and the flight. The episode page lists Daenerys IX of A Dance with Dragons (site 324) for the great pit, which orders it (#852).',
    },
    '50:327': {
      source: EPISODE_50,
      note: 'Show: the Meereen synopsis (GOT510): Daenerys gone, the argument with Tyrion and Jorah over Jorah’s betrayal, no judgment without her, Drogon seen taking her north, Grey Worm still recovering and Tyrion both refused, Grey Worm to command the Unsullied, Tyrion the only one with political experience, Missandei’s help, and Daario and Jorah departing. His role step is 50/327. The episode page lists The Queensguard of A Dance with Dragons (site 327) for the council, which orders it, as the role steps of the same scene are ordered (#852).',
    },
  },
  'hizdahr-zo-loraq': {
    '44:283': {
      source: EPISODE_44,
      note: 'Show, his gate: the Meereen synopsis (GOT504) has Daario announcing the supplicants with Hizdahr chief among them, his plea on the traditional opening of the fighting season, her refusal, his argument that the pits are a spectacle enjoyed by masters and slaves alike and one of the few things that can bring the city together, his concession that it is only a start, and the Sons of the Harpy attacking as he speaks. The episode page lists Daenerys II of A Dance with Dragons (site 283) for the scene, which orders it (#852).',
    },
    '45:302': {
      source: EPISODE_45,
      note: 'Show: the Meereen synopsis (GOT505): his condolences, the heads of the great families rounded up, Rhaegal setting one aflame and both dragons eating him, her hand on Hizdahr’s back as if to push him, the rest led away, his begging in the cell, the pits reopened for free men only, and the marriage to the head of an old family already on his knees. His betrothal step is 45/302. Ordered at 302, Daenerys V of A Dance with Dragons, the pair of the betrothal step it tells (#1847, #852); the episode page lists Daenerys II, IV and VI (283, 295, 308).',
    },
    '47:315': {
      source: EPISODE_47,
      note: 'Show: the Meereen synopsis (GOT507) has Hizdahr convincing Daenerys that the ruler visits the lower pits, the fighters tested for the Great Pit of Daznak, her wish to leave, Jorah beating the others without killing, his face, the order, the gift and Tyrion; the Hizdahr zo Loraq page has him persuading her to stay out of respect for tradition and witnessing the reveal. The episode page lists Daenerys VII of A Dance with Dragons (site 315) for the scene, which orders it (#852).',
    },
    '49:324': {
      source: EPISODE_49,
      note: 'Show: the Meereen synopsis (GOT509): Hizdahr late, the clap, Daario sparring with him through the first match, and the Sons slaughtering masters and freedmen, Hizdahr included; the Hizdahr zo Loraq page has the first fight ending as he predicted, his praise of the pits belittled by Daenerys and Tyrion, and his attempt to lead Daenerys to safety before four Sons stab him repeatedly in the chest. He is in the episode’s Deaths list; his deceased step is 49/324. The episode page lists Daenerys IX of A Dance with Dragons (site 324) for the great pit, which orders it (#852).',
    },
  },
  'varys': {
    // Tyrion and Varys's road (#1872).
    '41:229': {
      source: KL5_229,
      note: 'Books only: Cersei I (site 229), A Wiki of Ice and Fire’s cached synopsis: Tywin’s murder, the secret passage behind a hearth in the Hand’s Tower, the body found in the privy, Tyrion’s execution set for that day; Varys, usually present when something important happens in the Red Keep, absent, Cersei’s conclusion that he was in the plot to forestall his own downfall since Tywin never loved him, perhaps knowing of the passage and acting for Stannis; Ser Meryn ordered to find the master of whisperers; Ser Boros reporting Tyrion gone. The chapter’s text was not read. Episode 41 orders it, as his role step at 41/229 does.',
    },
    '42:243': {
      source: KL5_243,
      note: 'Books only: A Wiki of Ice and Fire’s cached synopses of Brienne I (site 230: Ser Shadrich, unnamed here, seeking Sansa for a purse of gold offered by Varys), Jaime I (site 234: at the vigil Jaime as much to blame as Tyrion or Varys, wondering what happened to the eunuch) and Cersei IV (site 243: Qyburn raised to lord and replacing Varys on the council as master of whisperers, Pycelle near apoplectic). The chapters’ text was not read. Episode 42 orders it, as his role step at 42/243 does.',
    },
    '41:233': {
      source: EPISODE_41,
      note: 'Show: the Pentos synopsis (GOT501) and the Varys page (GOT501): Illyrio’s manse, the crate, Varys and Illyrio working to restore House Targaryen; Tyrion asking why Varys freed him, Jaime’s request and the danger of refusing the Kingslayer, done for the Seven Kingdoms, the powerful preying on the powerless; Varys snapping him out of his self-pity, a ruler stronger than Tommen and gentler than Stannis, never said to be a man, Pentos or Meereen, and Tyrion agreeing. Cersei II (site 233), which the episode adapts, orders it, as his affiliation step at 41/233 does (#852).',
    },
    '42:277': {
      source: EPISODE_42,
      note: 'Show: the Flatlands synopsis (GOT502) and the Varys page (GOT502): the large carriage, Tyrion drinking, Meereen by way of Volantis, the effective acting Hand, the eunuch and the dwarf as outsiders who enjoyed accumulating power but walled themselves off and were never satisfied, tired of the box, the lordship for his head, and every dwarf in the world; the House of Black and White synopsis (GOT502): Cersei announcing that the king has declared Qyburn the new Master of Whisperers. Tyrion II (site 277), which the episode page lists for the journey, orders it (#852).',
    },
    '43:294': {
      source: EPISODE_43,
      note: 'Show: the Volantis synopsis (GOT503) and the Varys page (GOT503): Tyrion forcing Varys to let him walk, the Long Bridge’s markets and the slaves’ tattoos, Tyrion nearly lost at the red priestess’s sermon of a Dragon Queen, the brothel, the prostitute dressed as Daenerys and Varys on sermons and whores, Varys keeping an eye on him for much of the excursion and losing sight of him as he urinates off the bridge, and Jorah abducting him. Tyrion VI (site 294), which the episode page lists for the sermon, the brothel and the capture, orders it (#852).',
    },
    '50:327': {
      source: EPISODE_50,
      note: 'Show: the Meereen synopsis (GOT510): Daenerys gone on Drogon (GOT509), Daario keeping Grey Worm and Tyrion in the city with Missandei’s help, Tyrion watching Daario and Jorah depart, Varys walking up calmly, teasing Tyrion about abandoning him in Volantis, pleased to see him in a role that suits him, Tyrion’s experience running a city full of people trying to kill each other, and his little birds there to help. The Queensguard (site 327) orders it, as his role step at 50/327 does (#852).',
    },
  },
  'gendry': {
    // The Riverlands and the Iron Islands, the fifth stage (#1873).
    '58:268': {
      source: RIVER5_268,
      note: 'Brienne VII (Chapter 37) and VIII (Chapter 42): Gendry at the crossroads inn with the orphans, his likeness to Renly and Robert, the prayer he skips because he worships the Lord of Light, the riders he calls friends with Biter among them, and, told in Brienne VIII, Biter killed by Gendry’s spear through the head. The story sits at 268, where the last of it is told; “No One” (58) lists the chapter.',
    },
  },
  'beric-dondarrion': {
    // The Riverlands and the Iron Islands, the fifth stage (#1873).
    '70:268': {
      source: RIVER5_268,
      note: 'Brienne VIII (Chapter 42): Thoros, a ghost of his former self, on Lord Beric’s fire gone out and a grimmer shadow leading in his place, the hood lowered on Catelyn, and Thoros revealing that Beric gave her the kiss of life, extinguishing his own. The story tells the death of his `deceased` step at 70 / 268 (both media), at its pair.',
    },
  },
  'thoros-of-myr': {
    // The Riverlands and the Iron Islands, the fifth stage (#1873).
    '58:268': {
      source: RIVER5_268,
      note: 'Brienne VIII (Chapter 42): Brienne waking in the cave, Thoros a ghost of his former self, his words on Lord Beric’s fire, the grimmer shadow and war making monsters, the hood lowered on Catelyn, and the kiss of life that ended Beric. “No One” (58) lists the chapter.',
    },
  },
  'edmure-tully': {
    // The Riverlands and the Iron Islands, the fifth stage (#1873).
    '58:264': {
      source: RIVER5_264,
      note: 'Jaime VI (Chapter 38): Edmure cut loose by Ilyn, Ryman sent back to the Twins, the bath in Jaime’s pavilion, the return to Riverrun and the terms (the black for the Blackfish, Edmure and the pregnant Roslin prisoners at Casterly Rock), the trebuchet threat, The Rains of Castamere and Edmure’s plea. “No One” (58) lists the chapter, the pair of his role step (58 / 264).',
    },
    // Split from the show’s story at the same pair, whose note is in
    // chronicle-sources-got-6.mjs (#1979).
    '58:chapter': {
      source: RIVER5_270,
      note: 'Jaime VII (Chapter 44): Edmure’s help to the Blackfish when he turned the castle over, Emmon demanding his head, Jaime tempted but refusing, Edmure’s parting words before he is escorted west to Casterly Rock as a noble prisoner, and Forley Prester ordered to guard him and kill him if he slips away. “No One” (58) lists the chapter, the pair of his role step (58 / 270).',
    },
  },
  'brynden-tully': {
    // The Riverlands and the Iron Islands, the fifth stage (#1873).
    // Split from the show’s story at the same pair, whose note is in
    // chronicle-sources-got-6.mjs (#1979).
    '57:chapter': {
      source: RIVER5_259,
      note: 'Jaime V (Chapter 33): the Blackfish holding Riverrun, Gawen Westerling’s wife and children his captives, Ryman’s daily noose for Edmure long exposed as empty, Jaime considering a parley, and his memory of Riverrun as Sumner Crakehall’s squire, seated by Lysa but more taken with her uncle. His role step “holding Riverrun against a siege” is at 57 / 259; “The Broken Man” (57) lists the chapter.',
    },
    // Split from the show’s story at the same pair, whose note is in
    // chronicle-sources-got-6.mjs (#1979).
    '58:chapter': {
      source: RIVER5_264,
      note: 'Jaime VI (Chapter 38): the parley across the drawbridge, the oath to Catelyn and her daughters, Edmure offered for Sybell Spicer and her children and refused for the oath to his king, the black refused for death with swords in hand, the provisions, Tywin’s hand in the Red Wedding, and the champions’ duel and the goading. “No One” (58) lists the chapter and orders it, as Jaime’s and Edmure’s stories.',
    },
    '58:270': {
      source: RIVER5_270,
      note: 'Jaime VII (Chapter 44): Edmure helping his uncle escape as he turned Riverrun over, the massive search, Jaime sure the Blackfish will not be found nor abandon the fight, and his warning to Forley Prester that the Blackfish or Beric might try to free Edmure. “No One” (58) lists the chapter, the pair of his role step (58 / 270).',
    },
  },
  'addam-marbrand': {
    // The Riverlands and the Iron Islands, the fifth stage (#1873).
    '42:253': {
      source: ADDAM_AWOIAF,
      note: 'Jaime III (Chapter 27), on A Wiki of Ice and Fire’s Addam Marbrand page, which cites the chapter: Jaime demanding Addam and Ilyn, Addam glad to leave the gold cloaks for the outriders, his report at Hayford on Tyrek, Ilyn replacing him as sparring partner while he keeps his friend’s secret, and the wolves that run off and kill one of his men’s horses. “The House of Black and White” (42) lists the chapter, the pair of his role step (42 / 253).',
    },
  },
  'rorge': {
    // The Riverlands and the Iron Islands, the fifth stage (#1873).
    '37:263': {
      source: RIVER5_263,
      note: 'Brienne VII (Chapter 37): the seven riders with Biter among them, the leader in Sandor Clegane’s helm, the plea for fresh horses with outlaws behind them, the threat to Willow and her crossbow, Brienne drawing Oathkeeper, Rorge charging, remembering her, and dying on her sword, and Biter blindsiding her. The story tells the death of his `deceased` step at 37 / 263, at its pair.',
    },
  },
  'biter': {
    // The Riverlands and the Iron Islands, the fifth stage (#1873).
    '37:268': {
      source: RIVER5_268,
      note: 'Brienne VII (Chapter 37) and VIII (Chapter 42): Biter among the seven riders, his attack on Brienne after Rorge dies (the broken face and forearm, the bite), and, in Brienne VIII, Jeyne Heddle tending Brienne as she learns that Gendry killed him with a spear through the head. The story tells the death of his `deceased` step at 37 / 268, at its pair.',
    },
  },
  'catelyn-stark': {
    // The Riverlands and the Iron Islands, the fifth stage (#1873).
    '58:268': {
      source: RIVER5_268,
      note: 'Brienne VIII (Chapter 42): Lady Stoneheart leading the outlaws, Brienne, Pod and Hyle judged before her, Oathkeeper and Tommen’s writ, her hand at her throat to speak, the hood lowered on Catelyn Stark, Thoros on the kiss of life that ended Beric, the ultimatum and the order to hang them. Her role step “Called Lady Stoneheart” is at 58 / 268; “No One” (58) lists the chapter.',
    },
  },
  'vargo-hoat': {
    // The Riverlands and the Iron Islands, the fifth stage (#1873).
    '38:253': {
      source: VARGO_AWOIAF,
      note: 'Jaime III (Chapter 27), on A Wiki of Ice and Fire’s Vargo Hoat page, which cites the chapter: Jaime has the head shown to him and knows it by the goatee; Shitmouth and Raff tell him that Gregor found Vargo alone in the Hall of a Hundred Hearths, half mad with pain and fever from his festering wound, cut off his limbs piece by piece with the wounds bandaged to keep him alive, and fed them to the northern prisoners and to Vargo. The chapter synopsis lists him as dead. The story tells the death of his `deceased` step at 38 / 253, at its pair.',
    },
  },
  'asha-greyjoy': {
    // The Riverlands and the Iron Islands, the fifth stage (#1873).
    '43:237': {
      source: IRON5_237,
      note: 'The Kraken’s Daughter (Chapter 11): the feast at Ten Towers with many Harlaws and few others, Rodrik summoning the captains in her name, his news of the kingsmoot, her hopeless cause as a woman, his counsel to stay away from Old Wyk and the offer of Ten Towers, and Tristifer Botley refused: she is his queen, not his wife. Aeron, who called the kingsmoot, opens at episode 55, so this story leaves him unnamed, and Euron (244) too. No episode lists the chapter; 43, the episode of Cersei III (238), orders it, as her role step at 43 / 237.',
    },
    '55:244': {
      source: IRON5_244,
      note: 'The Iron Captain (Chapter 18): Victarion’s advice that a woman has no place ruling, Asha standing by her claim, her accusation of Euron over her father’s death and his denial, the reason for Euron’s banishment, her offer to set aside her claim to be Victarion’s Hand and end the war (the agreement with Sybelle Glover: Sea Dragon Point and the Stony Shore kept for Deepwood Motte, Torrhen’s Square and Moat Cailin), and her claim when he is not receptive. No episode lists the chapter; 55, Euron’s gate (55 / 244), orders it.',
    },
    '55:245': {
      source: IRON5_245,
      note: 'The Drowned Man (Chapter 19): Asha dismissing Erik Ironmaker by asking him to stand, her interruption of the shouts for Victarion, her claim as Balon’s daughter, the war bleeding the ironborn, peace and the western shores of the North, the chests of scant spoils and the staggering support, and Euron’s horn, dragons and acclamation after her question. Her role step “passed over at the kingsmoot” is at 55 / 245; “The Door” (55) lists the chapter.',
    },
    '55:255': {
      source: IRON5_255,
      note: 'The Reaver (Chapter 29): after the taking of the Shields Victarion remembers Baelor Blacktyde, whom he helped capture and who paid with his life for refusing Euron after the kingsmoot, and that Asha had escaped the Iron Islands with those loyal to her. Her role step “fled from the Iron Islands” is at 55 / 255; “The Door” (55) lists the chapter.',
    },
  },
  'aeron-greyjoy': {
    // The Riverlands and the Iron Islands, the fifth stage (#1873).
    '55:227': {
      source: IRON5_227,
      note: 'The Prophet (Chapter 1): Aeron drowning men on the beach of Great Wyk, Gormond Goodbrother’s news of the king’s death, the maester at Hammerhorn on the brother who now holds the Seastone Chair, ungodly and hated by Aeron, Asha a woman and Theon weak and likely dead, Victarion his choice, and the kingsmoot called at Pebbleton, every captain to Nagga’s Hill on Old Wyk. The brother is Euron, named at 244, his gate, so the story leaves him unnamed. “Home” (52) lists the chapter, outside the stage; 55, Aeron’s gate and the episode of his book stories, orders it.',
    },
    '55:244': {
      source: IRON5_244,
      note: 'The Iron Captain (Chapter 18): Aeron first to greet Victarion ashore and at his side for the feast, his intent to make Victarion Balon’s successor, and his confrontation with Euron (“no godless man may sit the Seastone Chair”), Euron cowing him into leaving the hall. No episode lists the chapter; 55, Euron’s gate (55 / 244), orders it.',
    },
    '55:245': {
      source: IRON5_245,
      note: 'The Drowned Man (Chapter 19): Aeron berating himself for running from Euron, the drums and horns at dawn, Gylbert Farwynd, Erik Ironmaker and Dunstan Drumm failing, Victarion asking his blessing, Asha’s peace and land and the support she wins, the horn with Valyrian glyphs blown by Euron’s mute, Euron’s promise of Westeros with dragons bound by the horn, the three dragons, and “Euron King”. “The Door” (55) lists the chapter.',
    },
  },
  'victarion-greyjoy': {
    // The Riverlands and the Iron Islands, the fifth stage (#1873).
    '55:244': {
      source: IRON5_244,
      note: 'The Iron Captain (Chapter 18): Moat Cailin left to Ralf Kenning, the Iron Fleet blockading the Silence at Nagga’s Cradle, Aeron first to greet him, the captains’ pledges, his advice to Asha, Euron’s arrival and the near fight, Euron sent out, the reason for Euron’s banishment and the wife Victarion killed, and Asha’s offer to be his Hand. No episode lists the chapter; 55, Euron’s gate (55 / 244), orders it.',
    },
    '55:245': {
      source: IRON5_245,
      note: 'The Drowned Man (Chapter 19): Victarion asking Aeron’s blessing, his short speech to continue Balon’s rule, his generous offerings and the captains’ voices, Asha interrupting the shouts of “Victarion!” with her offer of peace, and Euron’s horn, dragons and acclamation. “The Door” (55) lists the chapter.',
    },
    '55:255': {
      source: IRON5_255,
      note: 'The Reaver (Chapter 29): the taking of the Shields at the mouth of the Mander, the cheers for Euron, Victarion’s wounded hand tended by the dusky woman Euron gave him, Aeron’s words, Baelor Blacktyde’s capture and death, and Euron’s offer of the Seastone Chair for bringing back Daenerys from Slaver’s Bay with the Iron Fleet, which Victarion accepts thinking to take Euron’s bride. “The Door” (55) lists the chapter, the pair of his role step (55 / 255).',
    },
  },
  'jeyne-westerling': {
    // The Riverlands and the Iron Islands, the fifth stage (#1873).
    '58:270': {
      source: RIVER5_270,
      note: 'Jaime VII (Chapter 44): Sybell and Jeyne before Jaime, Jeyne mourning Robb and defiant, the slap stopped and Jeyne kindly sent out, the Westerling pardon, the marriages and the two years’ wait against rumours of Robb’s children, the departure with Edmure and Forley Prester, and Jaime’s order to treat Jeyne as Edmure, twice as dangerous should she escape. The story matches her role and `captured` steps at 58 / 270.',
    },
  },
  'ryman-frey': {
    // The Riverlands and the Iron Islands, the fifth stage (#1873).
    '58:264': {
      source: RIVER5_264,
      note: 'Jaime VI (Chapter 38): Ryman too drunk for the war council, his protest as heir to the Crossing when Edmure is cut loose, the golden hand, his dismissal to the Twins for his whoring and drinking, the bladed crown his whore wears, Edwyn put in charge with a glimpse of his contempt, and the singer taken. “No One” (58) lists the chapter.',
    },
    '58:270': {
      source: RIVER5_270,
      note: 'Jaime VII (Chapter 44): Edwyn’s news that Ryman and his whole retinue were hanged by Lady Stoneheart near Fairmarket, Edwyn blaming Jaime though he cares nothing for his father’s death, Edwyn now heir to the Twins, and Jaime’s concern that the outlaws grow bolder to kill Lord Walder’s heir a day’s ride from the Twins. The story tells the death of his `deceased` step at 58 / 270, at its pair.',
    },
  },
  // Randyll Tarly's stage-5 book chapters (#2498); his stage-2 notes are in
  // chronicle-sources-got.mjs and his sixth-stage ones in
  // chronicle-sources-got-6.mjs.
  'randyll-tarly': {
    '56:240': {
      source: RIVER5_240,
      note: 'Brienne III (Chapter 14), cached synopsis: Maidenpool largely rebuilt under Randyll’s stern rule, Hyle taking Brienne to him at the fishmarket as he passes sentence, his question about Renly’s death and his wish to send her home to Tarth, Jaime’s writ in the king’s name and the search for Sansa, his reply that Sansa is in neither Maidenpool nor the Vale with Lysa Arryn dead, and Brienne’s memory of Highgarden: Randyll hearing of the wager from his son, stopping it, and telling her she was to blame, as a young woman does not belong among soldiers. The command matches his role step at 56 / 240. Randyll’s show gate, 56, is later than every episode that lists the chapter, so it orders it. The son is left unnamed, as he has no record.',
    },
    '57:251': {
      source: RIVER5_251,
      note: 'Brienne V (Chapter 25), cached synopsis: Hyle reporting to Randyll that Brienne has slain three of the Brave Companions, Randyll again telling her to give up acting the knight, her refusal to stop looking for Sansa, Hyle’s word the next morning that Beric’s men did not raid the Saltpans, and that Randyll put that tale about to set the common people against Beric, and Hyle’s leaving Tarly’s service. “The Broken Man” (57) lists the chapter and orders it, as it does Hyle’s and Brienne’s stories at 57 / 251.',
    },
  },
  'hyle-hunt': {
    '42:240': {
      source: RIVER5_240,
      note: 'Brienne III (Chapter 14): Hyle, highly placed in Tarly’s army, sparing Brienne the fight with the gate guards, mocking her, taking her to Randyll at the harbour, his attempted apology sent off, and the Highgarden wager. His gate pair (42 / 240) opens the story.',
    },
    '43:246': {
      source: RIVER5_246,
      note: 'Brienne IV (Chapter 20): the rider Pod spies a couple of miles behind them, the fight at the Whispers, the grave and the two dragons, and the laugh from the ruined wall: Hyle, sent by Randyll Tarly to stay at her side in case she finds Sansa. “High Sparrow” (43) lists the chapter, as Hyle’s step at 43 / 246 is ordered.',
    },
    '57:251': {
      source: RIVER5_251,
      note: 'Brienne V (Chapter 25): Hyle’s report to Randyll, his plan for the Hound, the Hound not with Beric and Beric’s band no part of the Saltpans raid (Tarly’s rumour), the septon with great knowledge of the riverlands, and Hyle no longer in Tarly’s service. “The Broken Man” (57) lists the chapter and orders it, as it does Hyle’s steps at 57 / 251.',
    },
    '58:268': {
      source: RIVER5_268,
      note: 'Brienne VIII (Chapter 42): the three judged before Lady Stoneheart, Oathkeeper and Tommen’s writ, the hood lowered on Catelyn, the ultimatum and its refusal, Hyle’s pleas for mercy, and the nooses as they are hoisted. The chapter ends there, so his `captured` step at 58 / 268 holds. “No One” (58) lists the chapter.',
    },
  },
  'nimble-dick': {
    '42:240': {
      source: RIVER5_240,
      note: 'Brienne III (Chapter 14): Dick Crabb at the Stinking Goose, Brienne’s drinks, the frightened fool with two girls who could not chance the Maidenpool ports, the coin taken and the fool sent to the smugglers’ cove past Crackclaw Point, the price, and the Whispers built by his ancestor Ser Clarence Crabb. His gate pair (42 / 240) opens the story.',
    },
    '43:246': {
      source: RIVER5_246,
      note: 'Brienne IV (Chapter 20): the road to the cove and Dick’s history of the region, Pod catching him in the saddlebags, Brienne’s suspicion that he deserted, the cookfire at the Whispers, Shagwell killing him with the morningstar, the grave dug by Shagwell before Brienne kills him, and the two dragons. The story tells the death of his `deceased` step at 43 / 246; “High Sparrow” (43) lists the chapter.',
    },
  },
  'genna-lannister': {
    '57:259': {
      source: RIVER5_259,
      note: 'Jaime V (Chapter 33): Genna and Emmon at Jaime’s tent, Emmon sent away, Genna on the rearmed Faith, Cersei’s councillors, Kevan passed over as Hand and Lancel leaving his lordship, beheading Edmure rather than parleying, Tywin at ten objecting to her betrothal at seven, and “Tyrion is Tywin’s son, not you”. Her gate pair (57 / 259) opens the story.',
    },
  },
  'emmon-frey': {
    '57:259': {
      source: RIVER5_259,
      note: 'Jaime V (Chapter 33): Daven on Emmon trying his patience over his new seat, the visit with Genna, the lie about Cleos, Emmon’s complaint about the siege, his outrage at being Petyr Baelish’s vassal as Lord Paramount of the Trident, and Genna sending him off. His gate pair (57 / 259) opens the story.',
    },
    '58:270': {
      source: RIVER5_270,
      note: 'Jaime VII (Chapter 44): Emmon, Lord of Riverrun in fact as well as name, demanding Edmure’s head after Edmure helped the Blackfish escape, Jaime refusing and sending Edmure west, Emmon’s speech to the people of Riverrun, and Tom of Sevenstreams, Ryman’s singer, hoping to play for Genna and Emmon over the winter. “No One” (58) lists the chapter, the pair of his role step (58 / 270).',
    },
  },
  'daven-lannister': {
    '57:259': {
      source: RIVER5_259,
      note: 'Jaime V (Chapter 33): Daven spitting at Vargo Hoat’s part in Jaime’s hand, his complaints of the Freys (Emmon and his seat, Ryman’s daily noose, the Blackfish exposing the threat as empty), Kevan passing west through the camps, and Roslin pregnant. His gate pair (57 / 259) opens the story.',
    },
  },
  'euron-greyjoy': {
    '55:244': {
      source: IRON5_244,
      note: 'The Iron Captain (Chapter 18): Euron’s arrival, unaged in the almost three years since Balon banished him, Aeron’s challenge and Euron cowing him out of the hall, Asha’s accusation and his denial, the near fight with one of his men, Victarion sending him out, and Victarion telling Asha why Balon banished him. His gate pair (55 / 244) opens the story.',
    },
    '55:245': {
      source: IRON5_245,
      note: 'The Drowned Man (Chapter 19): the war horn with Valyrian glyphs blown by one of Euron’s mongrels until his lips blister, Euron’s claim to have sailed further and braved more, the offer of all Westeros, Asha’s question, the dragons as Aegon used them, the horn from the ashes of Old Valyria and the three dragons, and the cheers of “Euron King”. The story tells his `King of the Iron Islands` step at 55 / 245; “The Door” (55) lists the chapter.',
    },
    '55:255': {
      source: IRON5_255,
      note: 'The Reaver (Chapter 29): the Shields taken under Victarion’s command but cheered as Euron’s, the four new Lords of the Four Shields taken from his adversaries, the plan to sail through the Free Cities to the dragons, the captains’ objections and his exit, and his offer to Victarion of the Seastone Chair for bringing back Daenerys, whom he means to marry and so take the Iron Throne. “The Door” (55) lists the chapter.',
    },
  },
  'balon-swann': {
    '42:243': {
      source: KL5_243,
      note: 'Books only: Cersei IV (site 243), synopsis: the council told that Balon goes to Dorne with Gregor Clegane’s head as promised, and Cersei keeping his other task to herself. A Wiki of Ice and Fire’s Balon Swann page, citing Jaime II (242), has Jaime making him Tommen’s guard every morning. Prince Doran opens on screen at 44, so he stays unlinked. Episode 42 orders it.',
    },
  },
  'gregor-clegane': {
    '42:243': {
      source: KL5_243,
      note: 'Books only: Cersei IV (site 243), synopsis: Balon Swann sent to Dorne with Gregor’s head as promised. A Wiki of Ice and Fire’s Gregor Clegane page: the black blood, the hole the venom eats in his side, the screams and Qyburn taking him to the dungeons, citing Cersei II (233), and Cersei reporting his death to the council, citing 243. Prince Doran opens on screen at 44, so he stays unlinked. Episode 42 orders it: the show’s Gregor does not die here.',
    },
  },
  'lollys-stokeworth': {
    '42:242': {
      source: KL5_242,
      note: 'Books only: Jaime II (site 242), synopsis: Pycelle with the news that Bronn has named Lollys’s son Tyrion, and Jaime fearing that Cersei may have Bronn killed. A Wiki of Ice and Fire’s Lollys Stokeworth page: the match Cersei arranged (210), the labour at Stokeworth (233), and the strong, healthy boy, Jaime amused and Cersei displeased (242). Episode 42 orders it.',
    },
    '44:262': {
      source: KL5_262,
      note: 'Books only: A Wiki of Ice and Fire’s Lollys Stokeworth page, citing Cersei VIII (site 262): Lady Tanda dead of a chill after her broken hip, Lollys Lady of Stokeworth, Bronn calling himself Lord Stokeworth, Cersei uneasy with him so near, and Qyburn on Falyse; its Tanda Stokeworth page (https://awoiaf.westeros.org/index.php/Tanda_Stokeworth), citing Cersei V (250) and the same chapter, has the fall that breaks her hip and the chill that kills her. The chapter’s synopsis has Qyburn saying it is too late to use Falyse, and lists Lollys and Tanda among the mentioned. Episode 44 orders it.',
    },
  },
  'raynald-westerling': {
    '58:270': {
      source: RIVER5_270,
      note: 'Books only: Jaime VII (site 270), synopsis: Lady Sybell asking after her son, and the Freys telling Jaime that he loosed Grey Wind, was shot full of quarrels and dived into the river. A Wiki of Ice and Fire’s Raynald Westerling page, citing the same chapter: the sword given up, the axe, the chains, the shoulder and the gut, the body never identified and the trail of blood to the river’s steps. Episode 58 orders it.',
    },
  },
}
