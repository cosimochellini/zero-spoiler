// Verification sources for the Game of Thrones chronicles of the sixth stage
// (#1937), kept apart from chronicle-sources-got.mjs and
// chronicle-sources-got-5.mjs so that no file outgrows react-doctor's
// source-length limit (#1931). The shape is the same: character id, then
// "episode:chapter" (or "episode:episode" and "episode:chapter" when a show
// and a book story share a pair), then the page and the note.
// scripts/chronicle-verification.mjs merges the three files and fails on a
// key two of them hold.

// The same pages as in chronicle-sources-got.mjs, under the same names.
/* eslint-disable @typescript-eslint/no-unused-vars -- cited by the season-6 chronicles of #1944 */
const SHOW = 'https://gameofthrones.fandom.com/wiki/'
const AWOIAF = 'https://awoiaf.westeros.org/index.php/'
// Season 6 (#1938). Each title is the Game of Thrones Wiki's episode page;
// episode 59 carries "(episode)", as its bare title is the battle.
const EPISODE_51 = `${SHOW}The_Red_Woman`
const EPISODE_52 = `${SHOW}Home`
const EPISODE_53 = `${SHOW}Oathbreaker`
const EPISODE_54 = `${SHOW}Book_of_the_Stranger`
const EPISODE_55 = `${SHOW}The_Door`
const EPISODE_56 = `${SHOW}Blood_of_My_Blood`
const EPISODE_57 = `${SHOW}The_Broken_Man`
const EPISODE_58 = `${SHOW}No_One`
const EPISODE_59 = `${SHOW}Battle_of_the_Bastards_(episode)`
const EPISODE_60 = `${SHOW}The_Winds_of_Winter`
// A Dance with Dragons (#1938). A Wiki of Ice and Fire's page is
// `${ADWD_AWOIAF}N`, N counting from the chapter after the prologue, so the
// site chapter is 272 + N; the prologue is site chapter 272 and the epilogue
// 344. Every one of the book's chapter pages is cached in the main
// checkout's `.gate/firecrawl/`.
const ADWD_PAGE = `${AWOIAF}A_Dance_with_Dragons-`
const ADWD_PROLOGUE = `${ADWD_PAGE}Prologue`
const ADWD_AWOIAF = `${ADWD_PAGE}Chapter_`
const ADWD_EPILOGUE = `${ADWD_PAGE}Epilogue`
/* eslint-enable @typescript-eslint/no-unused-vars -- back on after the sixth stage's pages */

// The King’s Landing cast of the sixth stage (#1972): Cersei I and Cersei II
// of A Dance with Dragons, by site chapter, and the character pages read.
const KL6_326 = `${ADWD_AWOIAF}54`
const KL6_337 = `${ADWD_AWOIAF}65`
const SHOW_UNELLA = `${SHOW}Unella`
const UNELLA_AWOIAF = `${AWOIAF}Unella`

// The Wall's cast of the sixth stage (#1973): the Jon and Melisandre chapters
// of A Dance with Dragons, by site chapter, and the character pages read.
const WALL6_275 = `${ADWD_AWOIAF}3`
const WALL6_279 = `${ADWD_AWOIAF}7`
const WALL6_282 = `${ADWD_AWOIAF}10`
const WALL6_289 = `${ADWD_AWOIAF}17`
const WALL6_293 = `${ADWD_AWOIAF}21`
const WALL6_300 = `${ADWD_AWOIAF}28`
const WALL6_303 = `${ADWD_AWOIAF}31`
const WALL6_307 = `${ADWD_AWOIAF}35`
const WALL6_311 = `${ADWD_AWOIAF}39`
const WALL6_316 = `${ADWD_AWOIAF}44`
const WALL6_321 = `${ADWD_AWOIAF}49`
const WALL6_325 = `${ADWD_AWOIAF}53`
const WALL6_330 = `${ADWD_AWOIAF}58`
const WALL6_341 = `${ADWD_AWOIAF}69`
const WUN_WUN_AWOIAF = `${AWOIAF}Wun_Weg_Wun_Dar_Wun`
const LEATHERS_AWOIAF = `${AWOIAF}Leathers`
const JACK_BULWER_AWOIAF = `${AWOIAF}Jack_Bulwer`
const SIGORN_AWOIAF = `${AWOIAF}Sigorn`
const PATREK_AWOIAF = `${AWOIAF}Patrek_of_King%27s_Mountain`
const GERRICK_AWOIAF = `${AWOIAF}Gerrick_Kingsblood`
const SHOW_EDD = `${SHOW}Eddison_Tollett`
const SHOW_OLLY = `${SHOW}Olly`
const SHOW_GHOST = `${SHOW}Ghost`

// The cast beyond the Wall of the sixth stage (#1975): the Bran chapters of
// A Dance with Dragons, by site chapter, and the character pages read.
const BTW6_276 = `${ADWD_AWOIAF}4`
const BTW6_285 = `${ADWD_AWOIAF}13`
const BTW6_306 = `${ADWD_AWOIAF}34`
const COLDHANDS_AWOIAF = `${AWOIAF}Coldhands`
const CAVE_AWOIAF = `${AWOIAF}Cave_of_the_three-eyed_crow`
const SHOW_BRAN = `${SHOW}Bran_Stark`
const SHOW_HODOR = `${SHOW}Hodor`
const SHOW_MEERA = `${SHOW}Meera_Reed`
const SHOW_BENJEN = `${SHOW}Benjen_Stark`
const SHOW_SUMMER = `${SHOW}Summer`
const SHOW_NIGHT_KING = `${SHOW}Night_King`
// Dorne and the Reach in the sixth stage (#1980): The Watcher, the one
// Dornish chapter of A Dance with Dragons, by site chapter.
const DORNE6_310 = `${ADWD_AWOIAF}38`
// Winterfell and the North in the sixth stage (#1974): the North's chapters
// of A Dance with Dragons, by site chapter, and the character pages read.
const NORTH6_275 = `${ADWD_AWOIAF}3`
const NORTH6_279 = `${ADWD_AWOIAF}7`
const NORTH6_281 = `${ADWD_AWOIAF}9`
const NORTH6_282 = `${ADWD_AWOIAF}10`
const NORTH6_284 = `${ADWD_AWOIAF}12`
const NORTH6_287 = `${ADWD_AWOIAF}15`
const NORTH6_289 = `${ADWD_AWOIAF}17`
const NORTH6_291 = `${ADWD_AWOIAF}19`
const NORTH6_292 = `${ADWD_AWOIAF}20`
const NORTH6_298 = `${ADWD_AWOIAF}26`
const NORTH6_301 = `${ADWD_AWOIAF}29`
const NORTH6_304 = `${ADWD_AWOIAF}32`
const NORTH6_307 = `${ADWD_AWOIAF}35`
const NORTH6_309 = `${ADWD_AWOIAF}37`
const NORTH6_313 = `${ADWD_AWOIAF}41`
const NORTH6_314 = `${ADWD_AWOIAF}42`
const NORTH6_318 = `${ADWD_AWOIAF}46`
const NORTH6_323 = `${ADWD_AWOIAF}51`
const NORTH6_334 = `${ADWD_AWOIAF}62`
const NORTH6_341 = `${ADWD_AWOIAF}69`
const WALDA_IAF =
  'https://iceandfire.fandom.com/wiki/Walda_Frey_(daughter_of_Merrett)'
const WYLLA_AWOIAF = `${AWOIAF}Wylla_Manderly`
const SHOW_HARALD = `${SHOW}Harald_Karstark`
const SHOW_YOHN = `${SHOW}Yohn_Royce`
// The Riverlands and the Iron Islands in the sixth stage (#1979): Jaime I of
// A Dance with Dragons, by site chapter (Cersei I is KL6_326 above).
const RIVER6_320 = `${ADWD_AWOIAF}48`

// Braavos (#1976): Arya's two chapters of A Dance with Dragons, by site
// chapter, and the character pages read.
const BRAAVOS6_317 = `${ADWD_AWOIAF}45`
const BRAAVOS6_336 = `${ADWD_AWOIAF}64`
const WAIF_AWOIAF = `${AWOIAF}Waif`
const BRUSCO_AWOIAF = `${AWOIAF}Brusco`
const SHOW_JAQEN = `${SHOW}Jaqen_H'ghar`
const SHOW_LADY_CRANE = `${SHOW}Lady_Crane`

// Meereen and the Dothraki in the sixth stage (#1977): the Daenerys,
// Quentyn, Barristan and Victarion chapters of A Dance with Dragons, by site
// chapter.
const ME6_274 = `${ADWD_AWOIAF}2`
const ME6_278 = `${ADWD_AWOIAF}6`
const ME6_283 = `${ADWD_AWOIAF}11`
const ME6_288 = `${ADWD_AWOIAF}16`
const ME6_295 = `${ADWD_AWOIAF}23`
const ME6_297 = `${ADWD_AWOIAF}25`
const ME6_302 = `${ADWD_AWOIAF}30`
const ME6_308 = `${ADWD_AWOIAF}36`
const ME6_315 = `${ADWD_AWOIAF}43`
const ME6_322 = `${ADWD_AWOIAF}50`
const ME6_324 = `${ADWD_AWOIAF}52`
const ME6_327 = `${ADWD_AWOIAF}55`
const ME6_328 = `${ADWD_AWOIAF}56`
const ME6_331 = `${ADWD_AWOIAF}59`
const ME6_332 = `${ADWD_AWOIAF}60`
const ME6_335 = `${ADWD_AWOIAF}63`
const ME6_339 = `${ADWD_AWOIAF}67`
const ME6_340 = `${ADWD_AWOIAF}68`
const ME6_342 = `${ADWD_AWOIAF}70`
const ME6_343 = `${ADWD_AWOIAF}71`

// Tyrion’s road and the Golden Company in the sixth stage (#1978): the
// Tyrion, Lost Lord, Griffin Reborn and Victarion chapters of A Dance with
// Dragons, by site chapter.
const ROAD6_273 = `${ADWD_AWOIAF}1`
const ROAD6_277 = `${ADWD_AWOIAF}5`
const ROAD6_280 = `${ADWD_AWOIAF}8`
const ROAD6_286 = `${ADWD_AWOIAF}14`
const ROAD6_290 = `${ADWD_AWOIAF}18`
const ROAD6_294 = `${ADWD_AWOIAF}22`
const ROAD6_296 = `${ADWD_AWOIAF}24`
const ROAD6_299 = `${ADWD_AWOIAF}27`
const ROAD6_305 = `${ADWD_AWOIAF}33`
const ROAD6_312 = `${ADWD_AWOIAF}40`
const ROAD6_319 = `${ADWD_AWOIAF}47`
const ROAD6_328 = `${ADWD_AWOIAF}56`
const ROAD6_329 = `${ADWD_AWOIAF}57`
const ROAD6_333 = `${ADWD_AWOIAF}61`
const ROAD6_335 = `${ADWD_AWOIAF}63`
const ROAD6_338 = `${ADWD_AWOIAF}66`

/** The sixth stage's notes, by character; its chronicle children fill it. */
export const GAME_OF_THRONES_STAGE_6_SOURCES = {
  // King’s Landing (#1972).
  'cersei-lannister': {
    '51:344': {
      source: EPISODE_51,
      note: 'Show: the King’s Landing synopsis (GOT601): the servant’s word of a ship from Dorne, Cersei running to the harbour, Jaime beside the shrouded body, the talk in the Red Keep about the first dead body each saw (their mother’s) and the witch’s prophecy, which Jaime calls nonsense. The episode page lists Cersei IX of A Feast for Crows (265) only for the telling of the prophecy; Myrcella’s death, which the story tells, is the show’s alone and sits at 344 with her death step, so 344 orders it.',
    },
    '52:344': {
      source: EPISODE_52,
      note: 'Show: the King’s Landing synopsis (GOT602): Tommen’s order confining Cersei to the Red Keep for fear of a new arrest in the sept, the funeral she cannot attend, Tommen’s visit and apology, his wish to have torn the sept down with the High Sparrow inside, his request for her help in being strong, Cersei silent and then embracing him. No book chapter adapts the King’s Landing scenes of the episode, so 344 orders it.',
    },
    '53:344': {
      source: EPISODE_53,
      note: 'Show: the King’s Landing synopsis (GOT603): Qyburn with Varys’s former little birds, Cersei, Jaime and Gregor coming in, Cersei’s order to gather word from Dorne, Highgarden, the North and wherever enemies plot; the small council under Kevan as Hand, Olenna’s correction that the queen is the king’s wife, Cersei’s accusation over Myrcella, the council leaving. The episode page lists the Epilogue of A Dance with Dragons (344) for the council under Kevan, which orders it.',
    },
    '54:344': {
      source: EPISODE_54,
      note: 'Show: the King’s Landing synopsis (GOT604): Cersei walking in on Pycelle advising Tommen to accommodate the Faith and sending him out, her appeal to Tommen’s love for Margaery, the secret he reveals (the planned walk of atonement), Cersei at the council with Kevan, Olenna and Jaime, Jaime’s plan for the Tyrell army with Kevan’s men standing down, and Kevan won over by the reminder of Lancel. No book chapter adapts the King’s Landing scenes, so 344 orders it.',
    },
    '56:episode': {
      source: EPISODE_56,
      note: 'Show: the King’s Landing synopsis (GOT606): the Tyrell army stopped at the sept and Tommen’s alliance with the Faith, Jaime stripped of the Kingsguard and sent to help Walder Frey retake Riverrun, his wish to have Bronn hire killers and storm the sept, Cersei sending him to Riverrun, her trial to be a trial by combat with the Mountain, the kiss. The episode page lists Cersei I of A Dance with Dragons (326) for the Tyrell army in the city and Margaery’s release, which orders the episode’s King’s Landing stories.',
    },
    '57:344': {
      source: EPISODE_57,
      note: 'Show: the King’s Landing synopsis (GOT607): Cersei asking Olenna to stay for Margaery and the imprisoned Loras, Olenna blaming Cersei for re-arming the Faith Militant and the arrests, Cersei admitting the mistake and pleading for the alliance, Olenna’s refusal, Cersei without influence or support and surrounded by enemies, Olenna leaving as soon as possible with Cersei’s defeat as her consolation. No book chapter adapts the scene, so 344 orders it.',
    },
    '58:344': {
      source: EPISODE_58,
      note: 'Show: the King’s Landing synopsis (GOT608): the Faith Militant in the Red Keep with Lancel, the summons and Cersei’s refusal over the promise she claims (Lancel denies one was made), the sparrow who strikes Gregor and loses his head, Kevan sending Cersei to the gallery, Tommen’s announcement of the trials before seven septons and his ban on trial by combat, Qyburn’s word that the old rumour is much more than that. No book chapter adapts the King’s Landing scenes, so 344 orders it.',
    },
    '60:episode': {
      source: EPISODE_60,
      note: 'Show: the King’s Landing synopsis (GOT610): Cersei absent from the trial, the wildfire beneath the sept and the dead inside, Cersei smiling at the window, Unella strapped to a table and Cersei’s mocking confession that includes the sept, Gregor left with her, Tommen stepping through the window, the body burned and the ashes buried where the sept stood, Qyburn as Hand crowning her, her eyes on the returning Jaime. The episode page lists the Epilogue (344) for the King’s Landing deaths, which orders it, as the show’s death steps of 60 are.',
    },
    '56:chapter': {
      source: KL6_326,
      note: 'Books: Cersei I (site 326), cached synopsis: Cersei a prisoner kept from sleep by Unella, Moelle and Scolera, her request to confess to the High Septon, the confession of Lancel and the Kettleblacks to secure men to protect her children, the incest charge blamed on Stannis’s lies, the trial still to come, Kevan’s visit with word of Jaime vanished with a woman, Myrcella’s lost ear and Mace as Hand. Blood of My Blood (56) lists Cersei I, which orders it; Hardhome (48) and Mother’s Mercy (50) list it too, but 56 is the first episode at which every linked record, Unella included, is open.',
    },
    '50:337': {
      source: KL6_337,
      note: 'Books: Cersei II (site 337), cached synopsis: the walk as the only way out of the sept because Kevan will not oppose the Faith, the silent sisters stripping and shaving her, the escort of Warrior’s Sons with Lancel, the septas announcing her sins, the walk naked to the Red Keep, the filth and the mockery of her body, the faces she sees, her tears and collapse, Kevan’s order to cover her, the giant Kingsguard knight and Qyburn presenting Ser Robert Strong. Mother’s Mercy (50) adapts the walk and orders it; the show’s own walk at 50 / 337 is now keyed 50:episode.',
    },
    '60:chapter': {
      source: ADWD_EPILOGUE,
      note: 'Books: the Epilogue (site 344), cached synopsis: Kevan’s supper with Cersei and Tommen, Cersei calm and guarded after the walk, her humble requests for Taena and for Taena’s son as Tommen’s companion, her questions about her brothers and Kevan’s lack of news, the remaining Kettleblacks imprisoned, the Wall if they confess and Robert Strong if not. The Winds of Winter (60) lists the Epilogue, which orders it.',
    },
  },
  'jaime-lannister': {
    '51:344': {
      source: EPISODE_51,
      note: 'Show: the King’s Landing synopsis (GOT601): the ship from Dorne, Jaime beside the shrouded body, Cersei understanding, the talk about the first dead body (their mother’s), Cersei telling Maggy’s prophecy and Jaime calling it nonsense. Myrcella’s death is the show’s alone and sits at 344 with her death step, which orders it.',
    },
    '52:344': {
      source: EPISODE_52,
      note: 'Show: the King’s Landing synopsis (GOT602): Jaime and Tommen at Myrcella’s funeral, Tommen blaming Cersei for Trystane’s death without anger, Jaime sending him to apologise, Jaime’s threat to the High Sparrow and his question about the king he killed, the High Sparrow unafraid, the sparrows nameless and powerless alone but able to overthrow an empire together. No book chapter adapts the King’s Landing scenes, so 344 orders it.',
    },
    '53:344': {
      source: EPISODE_53,
      note: 'Show: the King’s Landing synopsis (GOT603): Jaime, Cersei and Gregor at Kevan’s council with Pycelle, Mace and Olenna, Jaime’s claim as Lord Commander and Pycelle’s answer about Gerold Hightower under the Mad King, Jaime’s urging against Ellaria and the Sand Snakes, the council leaving. The Epilogue (344), which the episode page lists for Kevan’s council, orders it.',
    },
    '54:344': {
      source: EPISODE_54,
      note: 'Show: the King’s Landing synopsis (GOT604): Cersei’s news of Margaery’s planned walk, Jaime’s plan (Tommen forbade the Lannister army only, so Kevan’s men may stand down while the Tyrell army surrounds the sept and frightens the sparrows into releasing Margaery and Loras without bloodshed, Tommen pleased by the outcome), Kevan won over by the reminder of Lancel. No book chapter adapts the scene, so 344 orders it.',
    },
    // Split from the books’ story at the same pair (#1979).
    '56:episode': {
      source: EPISODE_56,
      note: 'Show: the King’s Landing synopsis (GOT606): Mace’s army and pompous speech, the march with Jaime and Olenna in her litter, Jaime’s demand, the High Sparrow’s answer that Margaery has atoned by bringing another into the Faith, Tommen’s appearance and speech, Jaime stripped of the Kingsguard in the throne room and ordered to help Walder Frey at Riverrun. Cersei I (326), which the episode page lists for the Tyrell army, orders it; Jaime’s show role step is pinned at 56.',
    },
    // The Riverlands and the Iron Islands (#1979).
    '57:episode': {
      source: EPISODE_57,
      note: 'Show: the Riverlands synopsis (GOT607) and the Game of Thrones Wiki’s Jaime Lannister page: the army led to Riverrun with Bronn, the noose and the bluff called, threats not carried out making the Freys look weak, the Frey who keeps talking back struck (Walder Rivers, named only at 60), the command taken, Edmure washed and fed, the parley, no mercy for the Tullys and the men spared if he yields, two years of food and thousands of Lannister dead. The episode page lists Jaime V of A Feast for Crows (259) for Jaime’s arrival at the noose and Jaime VI (264) for the parley; Jaime V (259) orders it, with the show roles and cards of 57 / 259 (#1990, #2436).',
    },
    '58:episode': {
      source: EPISODE_58,
      note: 'Show: the Riverlands synopsis (GOT608) and the Jaime Lannister page: Brienne with Sansa’s letter, the safe passage if the castle yields by nightfall, Oathkeeper hers to keep, Brienne failing, the comfortable exile offered to Edmure with wife and son, every Tully for Cersei, the catapult, the gates opened, the Blackfish’s death reported on the walls, Brienne and Podrick rowing away, the wave. The episode page lists Jaime VI (264) for the terms put to Edmure, Jaime VII (270) for the surrender and Jaime I of A Dance with Dragons (320) for Brienne and Jaime together. Jaime’s show role of 58 / 270 orders it.',
    },
    '60:344': {
      source: EPISODE_60,
      note: 'Show: the Twins and King’s Landing synopses (GOT610) and the Jaime Lannister page: Walder’s feast for Riverrun, Bronn’s complaint about the serving girls and the two girls called over, the two kingslayers, the Lannisters feared and not the Freys, why the Lannisters need them, Jaime leaving, the Great Sept in ruins on the return, Cersei crowned Queen of the Seven Kingdoms. The page lists the Epilogue (344), which orders it, with Jaime’s show role of 60 / 344.',
    },
    '58:320': {
      source: RIVER6_320,
      note: 'Books: Jaime I (site 320), cached synopsis: Raventree Hall besieged by Jonos Bracken for six months to starve it out, Jonos and the quarter of the Blackwood lands Tywin promised, his head reward enough after siding with the Starks, the black, leafless weirwood, Tytos Blackwood’s terms (confession, fealty, pardon, a sum and lands), his only daughter refused, the bookish son sent instead (Hoster, pending, so unnamed), a daughter of Jonos’s for the queen, Pennytree, Brienne bandaged with Oathkeeper, Sansa found, come alone or the Hound kills the girl. Jonos and Tytos have no record and are named without a link. No One (58) is the first season-6 episode to list Jaime I, and every record the story links is open there, so it orders it, as Jaime’s books role of 58 / 320 does.',
    },
    '56:chapter': {
      source: KL6_326,
      note: 'Books: Cersei I (site 326), cached synopsis: Cersei a prisoner wondering when Jaime will come and refusing to believe he has abandoned her, Kevan’s visit, Jaime missing after Raventree Hall, gone with a woman they take to be Brienne. It tells Jaime’s books status and role of 56 / 326 (missing). Blood of My Blood (56) is the first season-6 episode to list Cersei I, and every record the story links is open there, so it orders it.',
    },
  },
  'tommen-baratheon': {
    '52:344': {
      source: EPISODE_52,
      note: 'Show: the King’s Landing synopsis (GOT602): Tommen’s order confining Cersei, the funeral, his words to Jaime about Trystane’s death, Jaime sending him to Cersei, the apology, the sept he should have torn down, his plea for help, the embrace. No book chapter adapts the scenes, so 344 orders it.',
    },
    '53:344': {
      source: EPISODE_53,
      note: 'Show: the King’s Landing synopsis (GOT603): Tommen and his Kingsguard at the High Sparrow’s, the request for Cersei to visit Myrcella’s resting place, the refusal over the other charges, the charge of self-righteousness, the love of the Mother, the will of the Seven, Tommen leaving less angry and more uncertain. The Epilogue (344), which the episode page lists, orders the episode’s King’s Landing stories.',
    },
    '54:344': {
      source: EPISODE_54,
      note: 'Show: the King’s Landing synopsis (GOT604): Pycelle advising Tommen, Cersei sending him out, Tommen’s wish not to antagonise the sparrows for Margaery’s sake, Cersei’s reminder of her humiliation and her appeal to his love, the secret of the planned walk. No book chapter adapts the scene, so 344 orders it.',
    },
    '56:326': {
      source: EPISODE_56,
      note: 'Show: the King’s Landing synopsis (GOT606): Tommen’s visit to Margaery’s cell and his agreement with her, the Tyrell army at the sept, Tommen coming out with the Kingsguard wearing the seven-pointed star, the two pillars, the cheering crowd, Jaime stripped of the Kingsguard because an attack on the Faith is an attack on the crown. Cersei I (326), which the episode page lists, orders it, as Tommen’s show role step of 56 is.',
    },
    '58:344': {
      source: EPISODE_58,
      note: 'Show: the King’s Landing synopsis (GOT608): the crowd in the throne room, Kevan barring Cersei from her son’s side and sending her to the gallery, Tommen’s speech on the two pillars, the trials of Loras and Cersei in the sept on the first day of the Festival of the Mother, the ban on trial by combat after prayer and reflection, the seven septons. No book chapter adapts the scene, so 344 orders it.',
    },
    '60:episode': {
      source: EPISODE_60,
      note: 'Show: the King’s Landing synopsis (GOT610): Gregor keeping Tommen in his room, the explosion seen from his chambers, the news of the dead including Margaery, the crown set down and the step through the window, Cersei’s order to burn the body and bury the ashes where the sept stood with his brother, sister and grandfather. The Epilogue (344), which the episode page lists, orders it, as Tommen’s show death step is.',
    },
    '60:chapter': {
      source: ADWD_EPILOGUE,
      note: 'Books: the Epilogue (site 344), cached synopsis: Tommen kept from the council because Kevan thinks it kinder to let him be with his mother before her trial, the supper of Kevan, Cersei and Tommen, Cersei’s request for Taena’s son as Tommen’s companion, the novice bringing word that Pycelle asks for Kevan. The Winds of Winter (60) lists the Epilogue, which orders it.',
    },
  },
  'kevan-lannister': {
    '53:344': {
      source: EPISODE_53,
      note: 'Show: the King’s Landing synopsis (GOT603): Kevan as Hand heading a council of himself, Pycelle and Mace, Olenna lobbying for Margaery and Loras, Cersei, Jaime and Gregor entering, Cersei’s accusation over Myrcella, Jaime’s urging against Ellaria and the Sand Snakes, Kevan and the council leaving, displeased. The Epilogue (344), which the episode page lists for Kevan’s council, orders it.',
    },
    '54:344': {
      source: EPISODE_54,
      note: 'Show: the King’s Landing synopsis (GOT604): Kevan meeting Olenna and Jaime, Cersei barging in and the initial hostility, the planned walk, Jaime’s plan with Kevan’s men standing down under Tommen’s order, Kevan’s reluctance should it fail, Cersei’s reminder of Lancel, his last remaining son. No book chapter adapts the scene, so 344 orders it.',
    },
    '58:344': {
      source: EPISODE_58,
      note: 'Show: the King’s Landing synopsis (GOT608): the crowd for the royal announcement, Cersei arriving with Qyburn and Gregor and asking Kevan why she was not told, Kevan barring her from her son’s side and sending her to the gallery with the other ladies, who move away, Tommen’s announcement of the trials before seven septons and the ban on trial by combat. No book chapter adapts the scene, so 344 orders it.',
    },
    '60:episode': {
      source: EPISODE_60,
      note: 'Show: the King’s Landing synopsis (GOT610): Kevan entering the sept with Margaery, Mace and the smallfolk, Loras’s confession, renunciation and the carved star, Cersei and Tommen absent, Margaery’s warning, the Faith Militant blocking the doors, the wildfire through the floor and the sept destroyed. The Epilogue (344), which the episode page lists, orders it, as Kevan’s death step of 60 / 344 is.',
    },
    '56:326': {
      source: KL6_326,
      note: 'Books: Cersei I (site 326), cached synopsis: Kevan allowed to visit, angry over Lancel but answering her, Jaime missing with a woman after leaving Raventree Hall (the hall is left unnamed: its chapter comes later), sellswords in the south, Mace as Hand with an army brought when his daughter was seized, Randyll Tarly as justiciar, Myrcella’s ear and Arys Oakheart’s death, Cersei asking Kevan to approach Qyburn for the open Kingsguard place (the Robert Strong page confirms the white cloak). Blood of My Blood (56) lists Cersei I and orders it; Kevan’s own show story at 48 / 326 keeps that pair.',
    },
    '50:337': {
      source: KL6_337,
      note: 'Books: Cersei II (site 337), cached synopsis: Kevan unwilling to oppose the Faith, so the walk is Cersei’s way out of the sept; the walk to the Red Keep, her collapse, Kevan’s order to cover and remove her, the giant Kingsguard knight lifting her and Qyburn presenting Ser Robert Strong. Mother’s Mercy (50), which adapts the walk, orders it.',
    },
    '60:chapter': {
      source: ADWD_EPILOGUE,
      note: 'Books: the Epilogue (site 344), cached synopsis: Lord Regent Kevan’s council with Mace as Hand, Randyll Tarly, Harys Swyft as master of coin and Pycelle, Jon Connington and the pretender landed with the Golden Company, Robert Strong as Cersei’s champion and Kevan’s insistence that he prevail, the summons in Pycelle’s name, the white raven, the crossbow bolt, Pycelle already dead, Varys explaining that Kevan was undoing Cersei’s damage and uniting the realm behind Tommen against Aegon’s cause, the little birds sent to finish him. The Winds of Winter (60) lists the Epilogue and orders it, as Kevan’s death step of 60 / 344 is.',
    },
  },
  'lancel-lannister': {
    '58:344': {
      source: EPISODE_58,
      note: 'Show: the King’s Landing synopsis (GOT608): Lancel among the Faith Militant in the Red Keep, the summons to the sept, the command and not a request, the promise Cersei claims and Lancel denies, the sparrow killed by Gregor, Lancel and his men standing down. No book chapter adapts the scene, so 344 orders it.',
    },
    '60:344': {
      source: EPISODE_60,
      note: 'Show: the King’s Landing synopsis (GOT610): Lancel reporting Cersei’s absence and sent to fetch her, the little bird Arthur luring him to the catacombs and stabbing him in the spine, the paralysis, the cache of wildfire with three candles, his crawl toward them, the ignition (Lancel’s character page: the explosion kills him). The Epilogue (344), which the episode page lists, orders it, as Lancel’s show death step is.',
    },
    '50:337': {
      source: KL6_337,
      note: 'Books: Cersei II (site 337), cached synopsis: the escort of Warrior’s Sons with Lancel among them, to Cersei’s disgust, the shaving and stripping, the courtyard and the septas announcing her sins, the walk to the Red Keep, the collapse and Qyburn’s champion. Mother’s Mercy (50), which adapts the walk, orders it.',
    },
  },
  'pycelle': {
    '53:344': {
      source: EPISODE_53,
      note: 'Show: the King’s Landing synopsis (GOT603): Pycelle’s complaint about Qyburn’s experiments, the council of Kevan, Pycelle and Mace with Olenna attending, the entrance that startles Pycelle and Mace, Jaime’s claim as Lord Commander, Pycelle granting that Gerold Hightower once sat there and dismissing it as the Mad King’s eccentricity, the council leaving. The Epilogue (344), which the episode page lists for the council, orders it.',
    },
    '54:344': {
      source: EPISODE_54,
      note: 'Show: the King’s Landing synopsis (GOT604): Pycelle advising Tommen to accommodate the High Sparrow and the Faith Militant, Cersei asking him to leave on the pretext of council updates, her talk with Tommen and the secret of the walk. No book chapter adapts the scene, so 344 orders it.',
    },
    '60:episode': {
      source: EPISODE_60,
      note: 'Show: the King’s Landing synopsis (GOT610): the child stopping Pycelle with a whisper, the little bird Frances leading him to Qyburn, the apology for the inconvenience, the children stabbing him to death. The episode page lists the Epilogue (344) for Pycelle’s death, which orders it; his death step is shared at 60 / 344.',
    },
    '60:chapter': {
      source: ADWD_EPILOGUE,
      note: 'Books: the Epilogue (site 344), cached synopsis: Pycelle on Kevan’s council, his proposal to buy off the Golden Company and Harys’s answer about the empty treasury, his request for guards for fear of Mace over his part in Cersei’s claims about Margaery, Kevan dismissing it, the summons in his name, Pycelle found dead at his table and Varys with the crossbow. The Winds of Winter (60) lists the Epilogue and orders it; the shared death step is 60 / 344.',
    },
  },
  'loras-tyrell': {
    '54:344': {
      source: EPISODE_54,
      note: 'Show: the King’s Landing synopsis (GOT604): Margaery allowed to visit Loras, Loras dejected on the floor of his cell, his lost will to resist and plea for help, Margaery’s answer that he is the future of House Tyrell and her warning that the High Sparrow means them to break each other. No book chapter adapts the scene, so 344 orders it.',
    },
    '60:344': {
      source: EPISODE_60,
      note: 'Show: the King’s Landing synopsis (GOT610): Loras brought in first, his confession instead of a trial and wish to serve the Faith, the renunciation of his name and of Highgarden, his tearful agreement, the carved star, Mace trying to stop it and Margaery holding him back, the wildfire. The Epilogue (344), which the episode page lists, orders it, as Loras’s show death step is.',
    },
  },
  'gregor-clegane': {
    '52:344': {
      source: EPISODE_52,
      note: 'Show: the King’s Landing synopsis (GOT602): the drunk boasting in a tavern of taunting Cersei on her walk, the laughing patrons, Gregor confronting him outside and smashing his head against the wall, Gregor back at Cersei’s side. No book chapter adapts the King’s Landing scenes, so 344 orders it.',
    },
    '58:344': {
      source: EPISODE_58,
      note: 'Show: the King’s Landing synopsis (GOT608): the Faith Militant with Lancel in the Red Keep, Cersei’s refusal, Gregor’s threat, Lancel’s warning of violence, the blow to Gregor’s chest that pierces his armour without harming him, the decapitation, the sparrows standing down. No book chapter adapts the scene, so 344 orders it.',
    },
    '60:344': {
      source: EPISODE_60,
      note: 'Show: the King’s Landing synopsis (GOT610): Gregor preventing Tommen from leaving his room, Cersei’s visit to Unella strapped to a table, her promise that the septa will not die soon, Gregor brought in and removing his helmet, Unella’s horror, the door closed; the Game of Thrones Wiki’s Unella page places the cell in the Red Keep’s dungeons. The Epilogue (344), which the episode page lists, orders it.',
    },
  },
  'varys': {
    '60:chapter': {
      source: ADWD_EPILOGUE,
      note: 'Books: the Epilogue (site 344), cached synopsis: Varys back in King’s Landing, the crossbow bolt in Kevan’s chest in Pycelle’s chambers with Pycelle already dead, Varys bearing him no ill will, Kevan too successful at undoing Cersei’s damage and uniting the realm behind Tommen, the Tyrells and Cersei to blame each other, Aegon said to have survived the Sack and raised to see rule as a duty, the little birds called to finish Kevan. The Winds of Winter (60) lists the Epilogue and orders it, as Varys’s book role and affiliation steps of 344 are; keyed 60:chapter, since the show’s Varys of episode 60 is another group’s.',
    },
    '51:344': {
      source: EPISODE_51,
      note: 'Show: the Meereen synopsis (GOT601): the merchants’ clothes, the starving woman, Varys explaining the coin, the leader of the Sons of the Harpy, the spies sent all over the city, the screaming crowd, every ship in the harbour aflame. No chapter of A Dance with Dragons is listed for it, so 344 orders it.',
    },
    '53:344': {
      source: EPISODE_53,
      note: 'Show: the Meereen synopsis (GOT603): the woman brought in by the Unsullied, the Second Sons and Unsullied she seduced and murdered, her defiance against the new regime, no interest in torture, the deal (who funds the Sons of the Harpy for passage to Pentos for her and her son with a bag of silver), execution and the orphaned son, the report to Tyrion naming the Wise Masters of Yunkai, the Good Masters of Astapor and Volantis. Her name is pending, so she is unnamed. No chapter of A Dance with Dragons is listed for it, so 344 orders it.',
    },
    '54:322': {
      source: EPISODE_54,
      note: 'Show: the Meereen synopsis (GOT604) and its image caption of Varys, Tyrion and Missandei preparing for the meeting: the envoys of Astapor, Yunkai and Volantis by sea, the money to leave Slaver’s Bay, the seven-year offer, the time to consider it. The episode page lists Daenerys VIII (322), which orders it.',
    },
    '55:299': {
      source: EPISODE_55,
      note: 'Show: the Meereen synopsis (GOT605): Tyrion’s invitation, the Prince That Was Promised, Varys suspicious of magic, Melisandre and Stannis defeated twice, the Lord of Light’s plan and his followers’ errors, the second-rate sorcerer, the offer to repeat the words he heard in the flames and say who spoke, Varys unsettled. Melisandre and Stannis are both open at 55. The episode page lists Tyrion VII (299), which orders it.',
    },
    '58:342': {
      source: EPISODE_58,
      note: 'Show: the Meereen synopsis (GOT608): the red priestesses preaching, the market place, the fanatics hired to keep order, the secret expedition because Daenerys needs friends in Westeros, the parting before the docks, the most famous dwarf in the city and in the world. The episode page lists The Queen’s Hand (342) for the council and the trebuchets, which orders it, as the Meereen show cards of 58 are; Varys’s show role of 58 sits at 344 and is already open at 342’s episode.',
    },
    '60:episode': {
      source: EPISODE_60,
      note: 'Show: the Water Gardens and Meereen synopses (GOT610): Ellaria and the Sand Snakes with Olenna, Cersei’s war on both, justice and vengeance, Varys revealing himself and rephrasing it as fire and blood, then the flagship with Daenerys, Tyrion and Missandei and the dragons over the fleet. The Dorne scene is the Dorne group’s (#1980) on Olenna’s and Ellaria’s pages; this is Varys’s side. No chapter of A Dance with Dragons is listed for these scenes, so 344 orders it, as his show role of 60 is; keyed 60:episode, since Varys’s book story at 60 / 344 holds 60:chapter.',
    },
  },
  'margaery-tyrell': {
    '51:344': {
      source: EPISODE_51,
      note: 'Show: the King’s Landing synopsis (GOT601) and the Game of Thrones Wiki’s Unella page, citing the episode: Unella reading to Margaery about sin, the demand for news of Loras, confession first, the blow the High Sparrow stops, Unella sent to the other prisoners and her devotion said to go too far, Margaery granting that no one is without sin, on the right path with a long way to go. No book chapter adapts the scene, so 344 orders it.',
    },
    '54:344': {
      source: EPISODE_54,
      note: 'Show: the King’s Landing synopsis (GOT604): Unella leading Margaery to the High Sparrow, the question of what she would do if released, family and Tommen, attachment and sin, the cobbler’s youth of drink and women and his conversion, the Book of the Stranger that Unella read at her, the visit to Loras and her plea that he stay strong. No book chapter adapts the scene, so 344 orders it.',
    },
    '56:episode': {
      source: EPISODE_56,
      note: 'Show: the King’s Landing synopsis (GOT606): Tommen’s visit and Margaery’s contrite talk of her vanity in helping the poor, the Tyrell army with Mace, Olenna and Jaime, no walk because Margaery brought another into the Faith, Tommen joining her and the High Sparrow and proclaiming crown and Faith united. Cersei I (326), which the episode page lists for Margaery’s release, orders it, as her status step of 56 / 326 is.',
    },
    '56:chapter': {
      source: KL6_326,
      note: 'Books: Cersei I (site 326), cached synopsis: the High Septon admitting the case against the Tyrell girls is weak, sellswords appearing all over the south, Mace as Hand unwilling to move until his daughter’s case is settled. The cached Elinor, Alla and Megga Tyrell pages of A Wiki of Ice and Fire, each citing Cersei I: almost all the men named as Margaery’s lovers denying or recanting, Margaery and her cousins handed to Lord Randyll Tarly’s custody, his holy oath to return them for their trial. Blood of My Blood (56) lists Cersei I and orders it, as her shared status step of 56 / 326 is; added after the independent check (#1972).',
    },
    '57:344': {
      source: EPISODE_57,
      note: 'Show: the King’s Landing synopsis (GOT607): Margaery reading The Seven-Pointed Star, pity rather than love for the poor, desire gone, the duty to produce an heir, the High Sparrow’s veiled threat against Olenna as an unrepentant sinner, the meeting with Olenna under Unella’s supervision, Margaery defending the septa and refusing Highgarden, urging Olenna to go, the paper with the Tyrell rose. No book chapter adapts the scene, so 344 orders it.',
    },
    '60:344': {
      source: EPISODE_60,
      note: 'Show: the King’s Landing synopsis (GOT610): Margaery and Mace in the sept, Loras’s confession and the carved star, Margaery holding Mace back, her protest, her warning that Cersei’s absence means a trap, the High Sparrow not listening, her call to leave, the doors blocked, the wildfire. The Epilogue (344), which the episode page lists, orders it, as Margaery’s show death step is.',
    },
  },
  'mace-tyrell': {
    '53:344': {
      source: EPISODE_53,
      note: 'Show: the King’s Landing synopsis (GOT603): the council of Kevan, Pycelle and Mace with Olenna lobbying for Margaery and Loras, the entrance that startles Pycelle and Mace, Olenna’s correction about the queen, Cersei on Myrcella and Jaime on Dorne, the council leaving. The Epilogue (344), which the episode page lists for the council, orders it.',
    },
    '56:326': {
      source: EPISODE_56,
      note: 'Show: the King’s Landing synopsis (GOT606): Mace leading the army to Jaime with a pompous speech, the march on the sept, no walk, Tommen’s appearance and speech, Mace baffled and Olenna’s answer that the High Sparrow has beaten them. Cersei I (326), which the episode page lists for the Tyrell army, orders it.',
    },
    '60:episode': {
      source: EPISODE_60,
      note: 'Show: the King’s Landing synopsis (GOT610): Mace entering the sept with Margaery and Kevan, Loras’s confession and the carved star, Mace fighting through the crowd and held back by Margaery, Cersei absent, the wildfire. The Epilogue (344), which the episode page lists, orders it, as Mace’s show death step is.',
    },
    '60:chapter': {
      source: ADWD_EPILOGUE,
      note: 'Books: the Epilogue (site 344), cached synopsis: Mace as the new Hand, his refusal of Ronnet Connington’s offer to fight, Connington and his boy to be dealt with after Margaery’s trial, his question why Tommen cannot declare her innocent, his anger over Loras and the treasure of Dragonstone, his misgivings about Robert Strong, Kevan’s argument that Cersei’s loss would put Margaery’s claim as queen in question. The Winds of Winter (60) lists the Epilogue and orders it.',
    },
  },
  'olenna-tyrell': {
    '53:344': {
      source: EPISODE_53,
      note: 'Show: the King’s Landing synopsis (GOT603): Olenna at Kevan’s council to lobby for Margaery and Loras, Cersei, Jaime and Gregor entering, Cersei’s claim and Olenna’s correction that the queen is the king’s wife, the council leaving. The Epilogue (344), which the episode page lists for the council, orders it.',
    },
    '54:344': {
      source: EPISODE_54,
      note: 'Show: the King’s Landing synopsis (GOT604): Olenna at the council with Kevan and Jaime, her horror at the planned walk, Jaime’s plan for the Tyrell army with the Lannisters standing down, Olenna agreeing that it is better the sparrows’ blood than theirs. No book chapter adapts the scene, so 344 orders it.',
    },
    '56:326': {
      source: EPISODE_56,
      note: 'Show: the King’s Landing synopsis (GOT606): Olenna in a litter with the army of Mace and Jaime, the announcement that Margaery has atoned by bringing another into the Faith, Tommen’s appearance and speech, Mace’s question and Olenna’s disgusted answer. Cersei I (326), which the episode page lists for the Tyrell army, orders it.',
    },
    '57:344': {
      source: EPISODE_57,
      note: 'Show: the King’s Landing synopsis (GOT607): Olenna’s meeting with Margaery under Unella’s supervision and her insults, Margaery defending the septa, the gods’ mercy, her duty at Tommen’s side, her plea that Olenna return to Highgarden, the paper with the rose, Cersei’s plea for the alliance and Olenna’s refusal, blame, and plan to leave as soon as possible. No book chapter adapts the scenes, so 344 orders it. Olenna’s alliance of episode 60 is the Dorne and the Reach group’s (#1980).',
    },
    // Dorne and the Reach (#1980).
    '60:344': {
      source: EPISODE_60,
      note: 'Show: the Water Gardens synopsis (GOT610): Olenna in mourning, her distrust over the deaths of Doran and Trystane, the Sand Snakes silenced, the call to work together against Cersei, her house’s lost future, survival refused, justice and vengeance, Varys with fire and blood. The episode lists The Princess in the Tower (266), but Olenna’s alliance step sits at 60 / 344, after her step at 57 / 344, so 344 orders it. The order, with Olenna’s distrust raised as soon as they meet, rests on the Game of Thrones Wiki’s Ellaria Sand page (GOT610).',
    },
  },
  'qyburn': {
    '53:344': {
      source: EPISODE_53,
      note: 'Show: the King’s Landing synopsis (GOT603): Qyburn and the little birds who spied for Varys, the candied plums from Dorne, Cersei, Jaime and Gregor coming in, Cersei’s order to gather word from Dorne, Highgarden, the North and elsewhere, Pycelle’s complaint at the council. The episode page lists Cersei V of A Feast for Crows (250) for Qyburn’s whisperers and the Epilogue (344) for the council; 344, the later, orders it, as it does the episode’s other King’s Landing stories.',
    },
    '58:344': {
      source: EPISODE_58,
      note: 'Show: the King’s Landing synopsis (GOT608): Qyburn’s warning about the Faith Militant in the Red Keep, the throne room with Cersei and Gregor, the ban on trial by combat that ruins her plan, Qyburn’s word that the old rumour is much more. No book chapter adapts the scenes, so 344 orders it.',
    },
    '60:344': {
      source: EPISODE_60,
      note: 'Show: the King’s Landing synopsis (GOT610): Qyburn waiting for Pycelle, the apology and the children’s knives, the funeral order (Qyburn’s character page: his spies set the candles in the leaking wildfire) after Tommen’s death, Qyburn as Hand proclaiming and crowning Cersei. The Epilogue (344), which the episode page lists, orders it, as Qyburn’s show role step of 60 is.',
    },
    '50:337': {
      source: KL6_337,
      note: 'Books: Cersei II (site 337), cached synopsis: the walk, the collapse in the courtyard, Kevan’s order, the giant Kingsguard knight lifting her, Qyburn introducing Ser Robert Strong as her champion, Cersei pleased; A Wiki of Ice and Fire’s Robert Strong page adds that he is her son’s champion too. Mother’s Mercy (50), which adapts the walk, orders it; the show’s own 50 / 337 is now keyed 50:episode.',
    },
  },
  'high-sparrow': {
    '51:344': {
      source: EPISODE_51,
      note: 'Show: the King’s Landing synopsis (GOT601) and the Game of Thrones Wiki’s Unella page, citing the episode: the High Sparrow stopping Unella’s blow, sending her to the other guests, her devotion too far, the question about Loras and confession first, the right path with a long way to go. No book chapter adapts the scene, so 344 orders it.',
    },
    '52:344': {
      source: EPISODE_52,
      note: 'Show: the King’s Landing synopsis (GOT602): the High Sparrow at the funeral, Jaime’s threat and his question about the king he killed, the High Sparrow unafraid, the many sparrows nameless and powerless alone who together can overthrow an empire. No book chapter adapts the scene, so 344 orders it.',
    },
    '53:344': {
      source: EPISODE_53,
      note: 'Show: the King’s Landing synopsis (GOT603): Tommen’s demand for Cersei’s visit to Myrcella’s resting place, the refusal over the other charges, the love of the Mother, the will of the Seven, the urging to seek wisdom, the Seven at work through Tommen’s grandfather and mother. The Epilogue (344), which the episode page lists, orders the episode’s King’s Landing stories.',
    },
    '54:344': {
      source: EPISODE_54,
      note: 'Show: the King’s Landing synopsis (GOT604): the question of release, attachment and sin, the cobbler’s youth and the morning after the orgy, the conversion, the Book of the Stranger, Unella reading at people rather than to them, the visit to Loras allowed. No book chapter adapts the scene, so 344 orders it.',
    },
    '56:episode': {
      source: EPISODE_56,
      note: 'Show: the King’s Landing synopsis (GOT606): Tommen allowed to see Margaery, the army at the sept, Jaime’s demand, every sparrow yearning to die for the gods, no walk because Margaery brought another into the Faith, Tommen at the High Sparrow’s side, the cheering crowd. Cersei I (326), which the episode page lists for Margaery’s release, orders it.',
    },
    '57:344': {
      source: EPISODE_57,
      note: 'Show: the King’s Landing synopsis (GOT607): Margaery reading the passage on the Mother’s love and mercy, pity rather than love for the poor, the marriage bed, desire not necessary and the duty to produce an heir, Olenna remarkable but an unrepentant sinner. No book chapter adapts the scene, so 344 orders it.',
    },
    '60:344': {
      source: EPISODE_60,
      note: 'Show: the King’s Landing synopsis (GOT610): Loras’s confession and renunciation, the carved star, the promise to free him only after Cersei’s trial, Lancel sent for Cersei, Margaery’s warning ignored, the wildfire burning the High Sparrow where he stands. The Epilogue (344), which the episode page lists, orders it, as his show death step is.',
    },
    '56:chapter': {
      source: KL6_326,
      note: 'Books: Cersei I (site 326), cached synopsis: Cersei’s request to confess to the High Septon, the confession of Lancel and the Kettleblacks, the other charges denied and incest blamed on Stannis, the Faith eager to condemn his red demon, the trial by the Faith or by combat with a Kingsguard champion, the visit by Kevan. Blood of My Blood (56) lists Cersei I and orders it; the High Sparrow’s show confession keeps 50 / 326.',
    },
  },
  'harys-swyft': {
    '60:344': {
      source: ADWD_EPILOGUE,
      note: 'Books: the Epilogue (site 344), cached synopsis: Harys as the new master of coin, his answer to Pycelle’s proposal to buy off the Golden Company (the treasury nearly empty, the Iron Bank demanding its money, no favourable answer from Myr, no wealth found on Dragonstone), Kevan’s suggestion of Pentoshi moneylenders or Braavos, Harys’s proposal to let the Dornish deal with Connington and his pretender, Kevan agreeing. The Winds of Winter (60) lists the Epilogue and orders it.',
    },
  },
  // Filed with the Iron Throne's ranks (#2506); his season-5 notes are in
  // chronicle-sources-got-5.mjs.
  'paxter-redwyne': {
    '56:326': {
      source: KL6_326,
      note: 'Books only: Cersei I (site 326), cached synopsis: Kevan’s visit to the imprisoned Cersei, and his word that Mace Tyrell is now the Hand, Paxter Redwyne the king’s admiral and Randyll Tarly the justiciar, and that the Tyrells brought up an army when their daughters were seized. Blood of My Blood (56) lists Cersei I and orders it: it is the first episode to list the chapter at which Randyll Tarly, linked, is open. His master of ships seat and role step keep 48 / 326, the pair of Mace’s Hand step.',
    },
    '60:344': {
      source: ADWD_EPILOGUE,
      note: 'Books only: the Epilogue (site 344), cached synopsis: Kevan’s council, his insistence that defying the Faith would send them into the arms of Connington or Stannis at a time when the ironborn are attacking the western lands, and Mace retorting that Paxter Redwyne will drive the ironmen back and that Stannis has to face both Roose Bolton and the cold of the North. The Winds of Winter (60) lists the Epilogue and orders it.',
    },
  },
  'unella': {
    '51:326': {
      source: UNELLA_AWOIAF,
      note: 'Books: A Wiki of Ice and Fire’s Unella page (cached), citing Cersei I (site 326), with the chapter’s cached synopsis: the septas visiting Cersei at every hour to demand a confession, Cersei telling Unella she wishes to confess, Unella among those who bring her before the High Sparrow and asked to record the confession, Unella summoning Kevan. The story sits at Unella’s own gate, 51 / 326: her chronicle opens there.',
    },
    '51:344': {
      source: SHOW_UNELLA,
      note: 'Show: the Game of Thrones Wiki’s Unella page, citing The Red Woman (GOT601): Unella reading to Margaery about sin, the question about Loras, confession first, the blow the High Sparrow stops, Unella sent to the other guests, her devotion said to go too far. No book chapter adapts the scene, so 344 orders it.',
    },
    '51:337': {
      source: KL6_337,
      note: 'Books: Cersei II (site 337), cached synopsis (the gaolers and the silent sisters, the shaving, the septas announcing her sins, the walk), and A Wiki of Ice and Fire’s Unella page (cached): Unella has the queen shorn and is one of the three septas, with Moelle and Scolera, in the escort. Mother’s Mercy (50) adapts the walk, but the story sits at 51, Unella’s episode gate, which her chronicle cannot precede.',
    },
    '54:344': {
      source: EPISODE_54,
      note: 'Show: the King’s Landing synopsis (GOT604) and the Unella page: Unella entering Margaery’s cell and leading her to the High Sparrow, the Book of the Stranger read at Margaery, the High Sparrow chuckling that Unella reads at people instead of to them. No book chapter adapts the scene, so 344 orders it.',
    },
    '56:326': {
      source: EPISODE_56,
      note: 'Show: the King’s Landing synopsis (GOT606), which places Unella with the High Sparrow at the sept, and the Unella page: on the steps with the bell, silent through the Tyrell army’s attempt and Tommen’s announcement. Cersei I (326), which the episode page lists, orders it; 326 is also Unella’s chapter gate.',
    },
    '57:344': {
      source: EPISODE_57,
      note: 'Show: the King’s Landing synopsis (GOT607) and the Unella page, citing the episode: Unella assigned to watch Margaery, Olenna’s insults and threat of guards, Unella following them, Margaery calling her a true friend and teacher, Unella’s hint of a smile, the hidden rose. No book chapter adapts the scene, so 344 orders it.',
    },
    '60:344': {
      source: EPISODE_60,
      note: 'Show: the King’s Landing synopsis (GOT610) and the Unella page, citing the episode: Unella strapped down in the Red Keep’s dungeons, the wine, Cersei’s mocking confession (incest, Robert’s death, the sept) and the pleasure she took, Unella unafraid to die, not today, Gregor let in, the door locked, the chant of shame. The Epilogue (344), which the episode page lists, orders it, as Unella’s show step of 60 / 344 is.',
    },
  },
  'robert-strong': {
    '50:337': {
      source: KL6_337,
      note: 'Books: Cersei II (site 337), cached synopsis (the eight-foot giant in the armour and white cloak of the Kingsguard lifting Cersei, Qyburn introducing Ser Robert Strong, Cersei pleased) and A Wiki of Ice and Fire’s Robert Strong page (cached): her and her son’s champion, and his holy vow of silence. The story sits at Robert Strong’s gate, 50 / 337: Mother’s Mercy (50) adapts the walk.',
    },
    '60:344': {
      source: ADWD_EPILOGUE,
      note: 'Books: the Epilogue (site 344), cached synopsis, and A Wiki of Ice and Fire’s Robert Strong page (cached), citing it: Kevan announcing Cersei’s trial by battle with Robert Strong as champion, Randyll grimacing and Mace asking who he is, Meryn Trant on eating and drinking and Boros Blount on the privy, Kevan’s unspoken suspicions, Tommen’s legitimacy and Margaery’s place at stake. The Winds of Winter (60) lists the Epilogue and orders it.',
    },
  },
  // The Wall (#1973).
  'jon-snow': {
    '52:344': {
      source: EPISODE_52,
      note: 'Show: the Castle Black synopsis (GOT602): Tormund’s pyres, Davos persuading Melisandre, the washing, the burnt hair, the incantations, the room emptying (Tormund, Melisandre, Edd, then Davos), Ghost waking and Jon gasping. No book chapter adapts the resurrection, so 344 orders it, as Jon’s show status of 52 / 344 does.',
    },
    '53:344': {
      source: EPISODE_53,
      note: 'Show: the Wall synopsis (GOT603): Jon’s waking and his wounds, the memory of Olly and Thorne, nothing seen in death, Davos’s counsel, Tormund’s and Edd’s embraces, the hanging of Bowen, Yarwyck, Thorne and Olly and their last words, the cloak to Edd and the watch ended. No book chapter adapts it, so 344 orders it, as Jon’s show role and affiliation steps of 53 / 344 do.',
    },
    '54:341': {
      source: EPISODE_54,
      note: 'Show: the Wall synopsis (GOT604): Edd’s reproach while Jon packs, Sansa’s arrival with Brienne and Podrick, the reunion, Jon done with fighting, Ramsay’s letter and its threats, Tormund’s two thousand, Jon’s decision. The episode page lists Jon XIII (341) for the letter, which orders it.',
    },
    '55:episode': {
      source: EPISODE_55,
      note: 'Show: the Wall synopsis (GOT605): the war council and who attends, the Karstarks and Umbers for Ramsay, the Mormonts, Glovers, Cerwyns and Mazins, Brynden’s Riverrun told as learned from a raven rather than Littlefinger, Brienne sent, the new cloak with the Stark sigil. The episode page lists Jon VII (307) for the northern houses, which orders it.',
    },
    '57:344': {
      source: EPISODE_57,
      note: 'Show: the North synopsis (GOT607): the wildling elders won with Tormund’s and the giant’s help, Bear Island and Lyanna’s sixty-two men after Davos’s plea, Robett Glover’s refusal at Deepwood Motte, the few houses won, Jon set on attacking at once, Sansa’s letter. The episode lists Jon VII (307) and Jon XIII (341), but Lyanna’s record opens at 344, so 344 orders it.',
    },
    '59:344': {
      source: EPISODE_59,
      note: 'Show: the North synopsis (GOT609): the parley and the refused duel, Jon’s request to Melisandre, Rickon shot, Jon’s charge, the encirclement, the Vale’s arrival with Sansa and Littlefinger, Ramsay followed into Winterfell, the shield and the beating, Sansa, the Stark banners. No book chapter adapts the battle, so 344 orders it.',
    },
    '60:344': {
      source: EPISODE_60,
      note: 'Show: the Winterfell synopsis (GOT610): Davos’s accusation, the banishment south on pain of hanging, Jon and Sansa on trust, the quarrel in the hall, Lyanna’s speech, Wyman Manderly, Robett Glover and the Vale lords kneeling, Jon hailed King in the North. The episode lists Davos III and IV for the hall, but Lyanna’s record opens at 344, so 344 orders it, as Jon’s show role of 60 / 344 does.',
    },
    '51:275': {
      source: WALL6_275,
      note: 'Books: Jon I (site 275), cached synopsis: Ghost’s hunt in Jon’s dream and the raven; Stannis in the King’s Tower; the Karstarks the only house declared; gold for Salladhor Saan; the castles refused and Jon’s offer to man them under his officers; Gilly to be sent south, Stannis approving; Melisandre’s warning of foes behind his back and daggers in the dark. No season-6 episode lists Jon I, so the step rule 51 + ⌊10 × (275 − 272) ÷ 73⌋ = 51 orders it.',
    },
    '51:279': {
      source: WALL6_279,
      note: 'Books: Jon II (site 279), cached synopsis: Gilly made to give up her own child and take Mance’s baby as hers, for fear Melisandre would burn a king’s son; Sam told he goes to the Citadel with Gilly and Aemon; Greyguard given to Janos to part him from Alliser, Janos cursing Jon; the second refusal in the common room; the order to hang him, the block instead, Longclaw; Stannis’s nod from the King’s Tower. No season-6 episode lists Jon II, so the step rule 51 + ⌊10 × (279 − 272) ÷ 73⌋ = 51 orders it.',
    },
    '52:282': {
      source: WALL6_282,
      note: 'Books: Jon III (site 282), cached synopsis: the burning in a cage of wood from the haunted forest despite Jon’s pleas; Mance begging and denying his kingship; Jon’s archers; the Horn of Joramun burned; Melisandre proclaiming Stannis; the bright sword, the captives kneeling; Bowen Marsh for sealing the gates and the brothers’ muttering; the sword giving off no heat. No season-6 episode lists Jon III, so the step rule 51 + ⌊10 × (282 − 272) ÷ 73⌋ = 52 orders it.',
    },
    '53:289': {
      source: WALL6_289,
      note: 'Books: Jon IV (site 289), cached synopsis: the stores too low and the rations cut; the Lord of Bones handed to Jon, taunting him with the ruby on his cuff; Stannis’s plan for the Dreadfort, urged by Arnolf Karstark; Jon’s objections and his counsel of the mountain clans and Deepwood Motte; Winterfell offered again and refused (Sansa the heir, his vows); the wildlings kept for the forts; Melisandre staying at the Wall. No season-6 episode lists Jon IV, so the step rule 51 + ⌊10 × (289 − 272) ÷ 73⌋ = 53 orders it.',
    },
    '53:293': {
      source: WALL6_293,
      note: 'Books: Jon V (site 293), cached synopsis: Stannis’s host gone; the wagons to Mole’s Town against Bowen Marsh’s wishes; the carved faces and the old gods; the near riot; Jon’s offer of food, shelter and weapons, the Watch or the Others; many accepting, the Thenns refusing; sixty-three wildlings back to the Wall; Mance’s saying that the free folk follow strength. No season-6 episode lists Jon V, so the step rule 51 + ⌊10 × (293 − 272) ÷ 73⌋ = 53 orders it.',
    },
    '54:300': {
      source: WALL6_300,
      note: 'Books: Jon VI (site 300), cached synopsis: Alliser sent ranging and his warning about men the Others kill; Jon sparring with three men and then with the Lord of Bones, who bests him; the letter of Arya’s marriage to Ramsay; no sisters, only brothers; Melisandre’s vision of his sister on a dying horse and of three rangers dying; take her hand. No season-6 episode lists Jon VI, so the step rule 51 + ⌊10 × (300 − 272) ÷ 73⌋ = 54 orders it.',
    },
    '55:303': {
      source: WALL6_303,
      note: 'Books: Melisandre I (site 303), cached synopsis: the three rangers’ heads; Jon in Melisandre’s chambers; the glamour lifted (A Wiki of Ice and Fire’s Lord of Bones page, cached, citing Chapter 31: Mance and Rattleshirt glamoured as each other, the Lord of Bones the man burned); Mance to bring back his sister; Jon’s distrust. No season-6 episode lists Melisandre I, so the step rule 51 + ⌊10 × (303 − 272) ÷ 73⌋ = 55 orders it.',
    },
    '55:chapter': {
      source: WALL6_307,
      note: 'Books: Jon VII (site 307), cached synopsis: the six recruits, two of them wildlings, at the weirwood grove; the band with a giant found there and calmed by talk in the Old Tongue (A Wiki of Ice and Fire’s Leathers page, cached), brought back; the vows and the realms of men; the plan to garrison three castles with wildlings; Stannis’s letter (Deepwood Motte, five thousand men, Arya’s wedding at Winterfell). Leathers and Wun Wun stay unnamed: both open at 311. The Door (55) lists Jon VII and orders it.',
    },
    '56:311': {
      source: WALL6_311,
      note: 'Books: Jon VIII (site 311), cached synopsis: Val sent to Tormund; the milk name Monster and the warning about Melisandre; Bowen Marsh, Septon Cellador and Othell Yarwyck against Leathers as master-at-arms, Satin as steward and the talks with Tormund; the two corpses in the ice cells; the wildlings making for Hardhome, who would rise as wights. No season-6 episode lists Jon VIII, so the step rule 51 + ⌊10 × (311 − 272) ÷ 73⌋ = 56 orders it.',
    },
    '57:316': {
      source: WALL6_316,
      note: 'Books: Jon IX (site 316), cached synopsis: Selyse, Shireen, Axell Florent and Tycho Nestoris bound for the Nightfort; Eastwatch advised, the queen insisting; Wun Wun’s laugh and the drawn sword, guest right; the Iron Throne’s unpaid debt and the deal for ships and a loan; the girl on the dying horse who is not Arya but Rickard Karstark’s daughter, asking for protection. Alys and Patrek stay unnamed: both open at 321. Home (52) lists Jon IX, but Wun Wun opens at 56, so the step rule 51 + ⌊10 × (316 − 272) ÷ 73⌋ = 57 orders it.',
    },
    '57:321': {
      source: WALL6_321,
      note: 'Books: Jon X (site 321), cached synopsis: the wedding of Alys and Sigorn performed by Melisandre; Cregan in the ice cells and Jon’s hope he will take the black (left unnamed: his record is pending); the raven to Stannis about Arnolf’s treachery; the fleet under Cotter Pyke sailed from Eastwatch; Axell pressing about Val; the two blasts and Tormund’s coming. No season-6 episode lists Jon X, so the step rule 51 + ⌊10 × (321 − 272) ÷ 73⌋ = 57 orders it.',
    },
    '58:325': {
      source: WALL6_325,
      note: 'Books: Jon XI (site 325), cached synopsis: the terms with Tormund (four thousand, giants and mammoths, a hundred boys, the valuables); Selyse told with Val and her anger at no fealty or conversion; Val on Shireen’s greyscale; Torghen Flint and Brandon Norrey on the Wall; Bowen Marsh’s charge of betrayal and Jon’s answer about the realms of men. No season-6 episode lists Jon XI, so the step rule 51 + ⌊10 × (325 − 272) ÷ 73⌋ = 58 orders it.',
    },
    '58:330': {
      source: WALL6_330,
      note: 'Books: Jon XII (site 330), cached synopsis: the passage of more than three thousand; the valuables and the hundred boys, two girls replaced; Tormund’s own son taken into Jon’s service; the horn not the true Horn of Joramun; Cotter Pyke’s letter (stranded, ships lost, the Braavosi taking only women and children, dead things in the woods and the water). No season-6 episode lists Jon XII, so the step rule 51 + ⌊10 × (330 − 272) ÷ 73⌋ = 58 orders it.',
    },
    '57:341': {
      source: WALL6_341,
      note: 'Books: Jon XIII (site 341), cached synopsis: the rescue Selyse and Melisandre would not make; Ramsay’s letter and its claims (Stannis dead, Mance captured, the bride and the queen, Melisandre and Val demanded); Tormund given Hardhome; the call for riders, the wildlings’ roar, Othell Yarwyck and Bowen Marsh leaving; Wun Wun smashing the dead Patrek; the daggers, Bowen among them, and Jon passing out at the fourth. Jon’s books status is presumed-dead at 341 (stage 5). Home (52), Book of the Stranger (54) and The Broken Man (57) list Jon XIII; The Broken Man is the first of them at which every record the story links is open, so it orders it.',
    },
  },
  'melisandre': {
    '51:344': {
      source: EPISODE_51,
      note: 'Show: the Wall synopsis (GOT601): Melisandre’s vision of Jon at Winterfell, doubted; alone, crestfallen, the mirror, the necklace whose gem loses its glow, the old woman, the bed. No book chapter adapts it, so 344 orders it.',
    },
    '52:344': {
      source: EPISODE_52,
      note: 'Show: the Wall synopsis (GOT602): the glamour back, the lost faith over Stannis, having seen it done, Davos’s plea, the washing, the burnt hair, the High Valyrian and the final plea in the Common Tongue, her despairing exit before Jon wakes. No book chapter adapts it, so 344 orders it.',
    },
    '53:344': {
      source: EPISODE_53,
      note: 'Show: the Wall synopsis (GOT603): Melisandre’s shock, the question about death, nothing seen, the Lord of Light’s reason, Stannis not the Prince That Was Promised, Davos sending her out. No book chapter adapts it, so 344 orders it.',
    },
    '54:344': {
      source: EPISODE_54,
      note: 'Show: the Wall synopsis (GOT604): Melisandre staying to serve Jon as the Prince That Was Promised, Stannis defeated, silence about Shireen, Brienne’s warning and her account of executing Stannis. No book chapter adapts it, so 344 orders it.',
    },
    '59:344': {
      source: EPISODE_59,
      note: 'Show: the North synopsis (GOT609): Jon’s order not to revive him, her answer that the gift is the Lord of Light’s, her musing that he may have been brought back to die, Davos glaring with the stag. No book chapter adapts it, so 344 orders it.',
    },
    '60:344': {
      source: EPISODE_60,
      note: 'Show: the Winterfell synopsis (GOT610): the stag, the admission, Shireen’s parents’ decision, the mistake about Stannis, the Lord of Light and the war against the Night King, the order to ride south on pain of hanging. No book chapter adapts it, so 344 orders it, as her show role of 60 / 344 does.',
    },
    '51:275': {
      source: WALL6_275,
      note: 'Books: Jon I (site 275), cached synopsis: Melisandre following Jon out of the meeting with Stannis; her friendship not to be refused, Jon seen in her visions; the warning of foes behind his back and daggers in the dark beneath the Wall; Jon aware of enemies in the Watch; you know nothing. No season-6 episode lists Jon I, so the step rule 51 + ⌊10 × (275 − 272) ÷ 73⌋ = 51 orders it.',
    },
    '52:282': {
      source: WALL6_282,
      note: 'Books: Jon III (site 282), cached synopsis: the burning in the cage of wood from the haunted forest despite Jon’s pleas; the Horn of Joramun burned; Stannis proclaimed the wildlings’ true king, Azor Ahai reborn; the shining sword and the captives kneeling. Told from the witnesses’ side, as Jon’s 282 story is. No season-6 episode lists Jon III, so the step rule 51 + ⌊10 × (282 − 272) ÷ 73⌋ = 52 orders it.',
    },
    '54:300': {
      source: WALL6_300,
      note: 'Books: Jon VI (site 300), cached synopsis: Jon mistaking Melisandre for Ygritte; matters of the heart; the vision of his sister fleeing the marriage on a dying horse; three rangers to die and come back eyeless; take her hand and she will save his sister. No season-6 episode lists Jon VI, so the step rule 51 + ⌊10 × (300 − 272) ÷ 73⌋ = 54 orders it.',
    },
    '55:303': {
      source: WALL6_303,
      note: 'Books: Melisandre I (site 303), cached synopsis: the eyeless faces (with towers by the sea, skulls and winged beasts) in the fire and the lost girl on the horse; Devan kept back to spare Davos a son; the man in the bones sent for and asked to fetch the girl, guessing west of Long Lake; the three rangers’ heads; the glamour lifted before Jon (A Wiki of Ice and Fire’s Lord of Bones page, cached: Mance and Rattleshirt glamoured as each other, the Lord of Bones the man burned). No season-6 episode lists Melisandre I, so the step rule 51 + ⌊10 × (303 − 272) ÷ 73⌋ = 55 orders it.',
    },
    '57:321': {
      source: WALL6_321,
      note: 'Books: Jon X (site 321), cached synopsis: Melisandre conducting the wedding; the vows to share their fire (the naming lines the #1947 gates cite); the leap over the flaming ditch (A Wiki of Ice and Fire’s Sigorn page, cached); the few brothers, Selyse, her queen’s men and the king’s men Stannis left behind; Jon’s plan. No season-6 episode lists Jon X, so the step rule 51 + ⌊10 × (321 − 272) ÷ 73⌋ = 57 orders it.',
    },
  },
  'selyse-baratheon': {
    '57:316': {
      source: WALL6_316,
      note: 'Books: Jon IX (site 316), cached synopsis: Selyse’s arrival from Eastwatch with Shireen, Axell, her men and Tycho; the Nightfort in ruins, Eastwatch suggested, not safe there; Wun Wun kneeling and laughing, a knight drawing his sword (A Wiki of Ice and Fire’s Wun Weg Wun Dar Wun and Patrek of King’s Mountain pages, cached); the queen’s displeasure at the giant. Home (52) lists Jon IX, but Wun Wun opens at 56, so the step rule 51 + ⌊10 × (316 − 272) ÷ 73⌋ = 57 orders it.',
    },
    '58:325': {
      source: WALL6_325,
      note: 'Books: Jon XI (site 325), cached synopsis: Jon and Val bringing Selyse the bargain; her delight and the fealty and conversion she expects; not part of the bargain, the free folk do not kneel; her displeasure; Val on Shireen’s greyscale, unheard by the queen and her men (A Wiki of Ice and Fire’s Val page, cached). No season-6 episode lists Jon XI, so the step rule 51 + ⌊10 × (325 − 272) ÷ 73⌋ = 58 orders it.',
    },
    '57:341': {
      source: WALL6_341,
      note: 'Books: Jon XIII (site 341), cached synopsis: Selyse and Melisandre against the rescue; Gerrick in Stannis’s clothes and hailed King of the Wildlings of Raymun Redbeard’s line; his daughters betrothed to Axell, Ser Brus Buckler and Ser Malegorn of Redpool; Val to marry Patrek, and Jon on stealing a wife (A Wiki of Ice and Fire’s Gerrick Kingsblood and Patrek of King’s Mountain pages, cached). Home (52), Book of the Stranger (54) and The Broken Man (57) list Jon XIII; The Broken Man is the first of them at which every record the story links is open, so it orders it.',
    },
  },
  'shireen-baratheon': {
    '57:316': {
      source: WALL6_316,
      note: 'Books: Jon IX (site 316), cached synopsis: Shireen’s arrival with Selyse and Patchface; Wun Wun kneeling to the queen and the princess, Shireen fascinated; the fool in the snowdrift and the laugh; the drawn sword and guest right (A Wiki of Ice and Fire’s Wun Weg Wun Dar Wun page, cached). The fool is left unnamed: his Italian form is not checked. Home (52) lists Jon IX, but Wun Wun opens at 56, so the step rule 51 + ⌊10 × (316 − 272) ÷ 73⌋ = 57 orders it.',
    },
    '58:325': {
      source: WALL6_325,
      note: 'Books: Jon XI (site 325), cached synopsis: Val brought before Selyse and Shireen; the greyscale called grey death; not always fatal; the baby Monster to be taken out of that tower and close to Val; Shireen dead in Val’s eyes, unseen by the queen and Jon. No season-6 episode lists Jon XI, so the step rule 51 + ⌊10 × (325 − 272) ÷ 73⌋ = 58 orders it.',
    },
  },
  'val': {
    '52:282': {
      source: WALL6_282,
      note: 'Books: Jon III (site 282), cached synopsis: A Wiki of Ice and Fire’s Val page (cached), citing Chapter 10: the escape attempt and the man-at-arms nearly killed with his own dagger; the circlet of dark bronze at the burning and the prayers she does not join; Jon’s archers (Jon III synopsis). No season-6 episode lists Jon III, so the step rule 51 + ⌊10 × (282 − 272) ÷ 73⌋ = 52 orders it.',
    },
    '56:311': {
      source: WALL6_311,
      note: 'Books: Jon VIII (site 311), cached synopsis: Val sent to Tormund with peace terms, on a half-blind garron (A Wiki of Ice and Fire’s Val page, cached); Jarl killed by the Wall; the milk name Monster; the warning about Melisandre; her return at the full moon. The pair is Val’s role and status step of 56 / 311 (#1947). No season-6 episode lists Jon VIII, so the step rule 51 + ⌊10 × (311 − 272) ÷ 73⌋ = 56 orders it.',
    },
    '58:325': {
      source: WALL6_325,
      note: 'Books: Jon XI (site 325), cached synopsis: Val’s return with Tormund where seasoned rangers failed; the move from the King’s Tower to Hardin’s Tower, guarded by Wun Wun; Val kneeling to Selyse and Shireen; the free folk do not kneel (Jon XI synopsis); the greyscale and her words about the child, unheard by the queen’s men (A Wiki of Ice and Fire’s Val page, cached). The pair is Val’s role step of 58 / 325 (#1947). No season-6 episode lists Jon XI, so the step rule 51 + ⌊10 × (325 − 272) ÷ 73⌋ = 58 orders it.',
    },
    '57:341': {
      source: WALL6_341,
      note: 'Books: Jon XIII (site 341), cached synopsis: Ramsay’s letter demanding Val; Selyse’s decision that Val marry Patrek; stealing a bride; Patrek killed by Wun Wun at Hardin’s Tower, where Val stays (A Wiki of Ice and Fire’s Val and Patrek of King’s Mountain pages, cached). Home (52), Book of the Stranger (54) and The Broken Man (57) list Jon XIII; The Broken Man is the first of them at which every record the story links is open, so it orders it.',
    },
  },
  'tormund': {
    '52:episode': {
      source: EPISODE_52,
      note: 'Show: the Wall synopsis (GOT602) and the Game of Thrones Wiki’s Tormund page: Edd’s return with Tormund, the brother cut down, the giant and the archer, the surrender, Olly disarmed, Jon’s wounds and the pyres, the first to leave the rite. The episode page lists Jon XIII (341) for the giant smashing a man, which orders it. The giant stays unnamed: Wun Wun’s show side is pending (#1947).',
    },
    '53:344': {
      source: EPISODE_53,
      note: 'Show: the Wall synopsis (GOT603) and the Game of Thrones Wiki’s Tormund page: the greeting in the yard, the wildlings thinking Jon a god, the crude joke, the painful hug, the hanging watched from the crowd. No book chapter adapts it, so 344 orders it.',
    },
    '54:341': {
      source: EPISODE_54,
      note: 'Show: the Wall synopsis (GOT604) and the Game of Thrones Wiki’s Tormund page: Sansa’s arrival and Tormund’s stare at Brienne, the supper, Ramsay’s letter and its threat to the wildlings, five thousand against two thousand able fighters. The episode page lists Jon XIII (341) for the letter, which orders it.',
    },
    '57:341': {
      source: EPISODE_57,
      note: 'Show: the North synopsis (GOT607) and the Game of Thrones Wiki’s Tormund page: the elders and the original agreement, the Boltons and the Gift, Jon who died for them, cowards, the giant’s pledge, Tormund’s assurance. The episode page lists Jon XIII (341) for Jon asking for volunteers, which orders it.',
    },
    '59:344': {
      source: EPISODE_59,
      note: 'Show: the North synopsis (GOT609) and the Game of Thrones Wiki’s Tormund page: the warning about the cavalry, the talk with Davos about Mance and Stannis, Jon saved from a Bolton soldier, the shield wall, the Smalljon bitten on the neck and stabbed, the chase into Winterfell. No book chapter adapts it, so 344 orders it.',
    },
    '60:344': {
      source: EPISODE_60,
      note: 'Show: the Winterfell synopsis (GOT610): Yohn Royce against wildling invaders, Tormund’s answer that they were invited, Jon on the battle won together, Lyanna’s speech and the hailing. Lyanna’s record opens at 344, which orders it.',
    },
    '58:325': {
      source: WALL6_325,
      note: 'Books: Jon XI (site 325), cached synopsis: the terms: four thousand, giants and mammoths (the mammoths by Eastwatch), a hundred boys, the valuables, the abandoned castles; Tormund’s gold wristbands given first and not kept (A Wiki of Ice and Fire’s Tormund page, cached, citing Chapter 53). The pair is Tormund’s books role step of 58 / 325 (#1984). No season-6 episode lists Jon XI, so the step rule 51 + ⌊10 × (325 − 272) ÷ 73⌋ = 58 orders it.',
    },
    '58:330': {
      source: WALL6_330,
      note: 'Books: Jon XII (site 330), cached synopsis: the passage of more than three thousand, the hostages and the valuables; his son as a hostage, in Jon’s service; the false horn; the warg and his boar, Ghost on edge. No season-6 episode lists Jon XII, so the step rule 51 + ⌊10 × (330 − 272) ÷ 73⌋ = 58 orders it.',
    },
    '52:chapter': {
      source: WALL6_341,
      note: 'Books: Jon XIII (site 341), cached synopsis: the rescue planned with Jon; Ramsay’s letter; Tormund to lead the ranging to Hardhome; Jon to Winterfell; the roar of support (A Wiki of Ice and Fire’s Tormund page, cached). Home (52), Book of the Stranger (54) and The Broken Man (57) list Jon XIII; Home is the first of them, and every record the story links is open there, so it orders it.',
    },
  },
  'cotter-pyke': {
    '57:321': {
      source: WALL6_321,
      note: 'Books: Jon X (site 321), cached synopsis: the fleet sailed from Eastwatch, delayed by weather; eleven ships (A Wiki of Ice and Fire’s Cotter Pyke page, cached); Mother Mole’s promise of ships; Glendon Hewett left in command and Jon’s doubt; the raven at the wedding feast. The pair is Cotter’s role step of 57 / 321 (#1947). No season-6 episode lists Jon X, so the step rule 51 + ⌊10 × (321 − 272) ÷ 73⌋ = 57 orders it.',
    },
    '58:330': {
      source: WALL6_330,
      note: 'Books: Jon XII (site 330), cached synopsis: Cotter’s letter: five ships lost and the wildlings eating their dead (A Wiki of Ice and Fire’s Cotter Pyke page, cached); the Braavosi captains and the women and children; slavers; dead things in the woods and the water; help by land. The pair is Cotter’s role step of 58 / 330 (#1947). No season-6 episode lists Jon XII, so the step rule 51 + ⌊10 × (330 − 272) ÷ 73⌋ = 58 orders it.',
    },
  },
  'bowen-marsh': {
    '51:344': {
      source: EPISODE_51,
      note: 'Show: the Wall synopsis (GOT601): Thorne, Yarwyck and Marsh holding a meeting and explaining their reasons, most brothers siding with the mutineers, the loyalists in the room with Davos. No book chapter adapts it, so 344 orders it.',
    },
    '52:341': {
      source: EPISODE_52,
      note: 'Show: the Wall synopsis (GOT602): the attempt to break in on Davos and the loyalists, Edd’s return with Tormund and the wildlings, the surrender, the mutineers arrested and led to the ice cells. The episode page lists Jon XIII (341) for the giant smashing a man at the gate, which orders it, as Bowen’s show captured step of 52 / 341 does.',
    },
    '53:344': {
      source: EPISODE_53,
      note: 'Show: the Wall synopsis (GOT603): Bowen’s last words and Jon’s cold answer, the rope cut. No book chapter adapts it, so 344 orders it, as Bowen’s show death of 53 / 344 does.',
    },
    '56:311': {
      source: WALL6_311,
      note: 'Books: Jon VIII (site 311), cached synopsis: Bowen, Septon Cellador and Othell against Leathers, Satin and the talks with Tormund; the corpses in the ice cells; Hardhome and the indifference that angers Jon. No season-6 episode lists Jon VIII, so the step rule 51 + ⌊10 × (311 − 272) ÷ 73⌋ = 56 orders it.',
    },
    '58:325': {
      source: WALL6_325,
      note: 'Books: Jon XI (site 325), cached synopsis: Bowen calling the agreement a betrayal of Jon’s vows; the realms of men and whether the people beyond the Wall are men; every resource against the Others. No season-6 episode lists Jon XI, so the step rule 51 + ⌊10 × (325 − 272) ÷ 73⌋ = 58 orders it.',
    },
    '57:341': {
      source: WALL6_341,
      note: 'Books: Jon XIII (site 341), cached synopsis: Bowen and Othell leaving the hall with their men; Wun Wun at Hardin’s Tower; Wick Whittlestick’s slash (left unnamed, an omitted bit part); Bowen and others stabbing Jon for the Watch; Jon passing out. The pair is Bowen’s shared role step of 50 / 341 in the books’ medium (#1984). Home (52), Book of the Stranger (54) and The Broken Man (57) list Jon XIII; The Broken Man is the first of them at which every record the story links is open, so it orders it.',
    },
  },
  'othell-yarwyck': {
    '51:344': {
      source: EPISODE_51,
      note: 'Show: the Wall synopsis (GOT601) and the Game of Thrones Wiki’s Alliser Thorne page: the meeting of Thorne, Yarwyck and Marsh, the reasons (the wildlings), most brothers won over, the loyalists barred in with Davos. No book chapter adapts it, so 344 orders it.',
    },
    '52:episode': {
      source: EPISODE_52,
      note: 'Show: the Wall synopsis (GOT602): the attempt to break in on Davos and the loyalists, Edd’s return with Tormund and the wildlings, the surrender, the mutineers arrested and led to the ice cells. The episode page lists Jon XIII (341) for the giant smashing a man at the gate, which orders it, as Othell’s show captured step of 52 / 341 does.',
    },
    '53:344': {
      source: EPISODE_53,
      note: 'Show: the Wall synopsis (GOT603): Yarwyck’s plea that his mother in White Harbor be told he died honourably fighting the wildlings, the rope cut. No book chapter adapts it, so 344 orders it, as Othell’s show death of 53 / 344 does.',
    },
    '56:311': {
      source: WALL6_311,
      note: 'Books: Jon VIII (site 311), cached synopsis: Othell with Bowen and Cellador: the complaints, the corpses in the cells and Jon’s argument that the Watch knows next to nothing of the wights; the indifference to Hardhome. No season-6 episode lists Jon VIII, so the step rule 51 + ⌊10 × (311 − 272) ÷ 73⌋ = 56 orders it.',
    },
    '52:chapter': {
      source: WALL6_341,
      note: 'Books: Jon XIII (site 341), cached synopsis: the call for riders after Ramsay’s letter; the roar; Yarwyck and Bowen Marsh leaving with their men; Jon content, no brother made to break his vows. Home (52), Book of the Stranger (54) and The Broken Man (57) list Jon XIII; Home is the first of them, and every record the story links is open there, so it orders it.',
    },
  },
  'alliser-thorne': {
    '51:344': {
      source: EPISODE_51,
      note: 'Show: the Wall synopsis (GOT601) and the Game of Thrones Wiki’s Alliser Thorne page: the meeting with Yarwyck and Marsh, the reasons given, most brothers won over, the offer through the door (horse, food, safe passage, Melisandre, amnesty) until sundown. No book chapter adapts it, so 344 orders it.',
    },
    '52:341': {
      source: EPISODE_52,
      note: 'Show: the Wall synopsis (GOT602) and the Game of Thrones Wiki’s Alliser Thorne page: the battering, Edd’s return with the wildlings and the giant, the call to fight, the archer smashed, the surrender, Thorne seized, the ice cells. The episode page lists Jon XIII (341) for the giant smashing a man, which orders it; his captured status of 52 is ordered at 341 too.',
    },
    '53:344': {
      source: EPISODE_53,
      note: 'Show: the Wall synopsis (GOT603) and the Game of Thrones Wiki’s Alliser Thorne page: the last words (the choice, the wildlings, Jon fighting their battles forever, no regret), Jon’s respect, the rope cut. No book chapter adapts it, so 344 orders it, as Alliser’s show death of 53 / 344 does.',
    },
    '54:300': {
      source: WALL6_300,
      note: 'Books: Jon VI (site 300), cached synopsis: Alliser sent out with Dywen and one other man; his belief he is sent to die; no refusal to give Jon the pleasure of his head, as with Janos; the men killed by the Others remember; Jon’s hope he returns alive. The pair is Alliser’s books role step of 54 / 300 (#1984). No season-6 episode lists Jon VI, so the step rule 51 + ⌊10 × (300 − 272) ÷ 73⌋ = 54 orders it.',
    },
  },
  'eddison-tollett': {
    '51:344': {
      source: EPISODE_51,
      note: 'Show: the Wall synopsis (GOT601) and the Game of Thrones Wiki’s Eddison Tollett page: the body found and carried in, Jon’s eyes closed, Thorne cursed, the brothers in the room, Ghost brought in, revenge refused for the odds, the wildlings, the barred door and Edd slipping out. No book chapter adapts it, so 344 orders it.',
    },
    '52:341': {
      source: EPISODE_52,
      note: 'Show: the Wall synopsis (GOT602) and the Game of Thrones Wiki’s Eddison Tollett page: the return with Tormund, the giant and the archer, the surrender, Thorne named a traitor, the mutineers to the ice cells, Tormund at the body, the rite. The episode page lists Jon XIII (341) for the giant smashing a man, which orders it.',
    },
    '53:344': {
      source: EPISODE_53,
      note: 'Show: the Wall synopsis (GOT603) and the Game of Thrones Wiki’s Eddison Tollett page: the embrace and the joke about blue eyes, the hanging, the bodies to burn, the cloak and the command of Castle Black, the watch ended. No book chapter adapts it, so 344 orders it, as Edd’s show role of 53 / 344 does.',
    },
    '54:341': {
      source: EPISODE_54,
      note: 'Show: the Wall synopsis (GOT604) and the Game of Thrones Wiki’s Eddison Tollett page: Edd’s reproach, the vows for life and Hardhome, a life already given, the horn and Sansa’s arrival, the apology for the food, Ramsay’s letter. The episode page lists Jon XIII (341) for the letter, which orders it.',
    },
    '55:episode': {
      source: SHOW_EDD,
      note: 'Show: the Game of Thrones Wiki’s Eddison Tollett page, citing The Door (GOT605): Edd silent at the war council, the farewell hug and Jon’s joke about the Wall, the brother calling him Lord Commander, the gate closed. The episode page lists Jon VII (307) for the war council Edd sits at, which orders it, as Edd’s show role of 55 / 307 does.',
    },
    '51:279': {
      source: WALL6_279,
      note: 'Books: Jon II (site 279), cached synopsis: Janos escorted by Kegs and Dolorous Edd; Greyguard refused with a curse; the second refusal; Iron Emmett and Edd told to hang him; the block and the beheading. No season-6 episode lists Jon II, so the step rule 51 + ⌊10 × (279 − 272) ÷ 73⌋ = 51 orders it.',
    },
    '55:chapter': {
      source: WALL6_307,
      note: 'Books: Jon VII (site 307), cached synopsis: the nineteen women and girls lodged in Hardin’s Tower to avoid trouble, one incident already and three men in the ice cells; Deep Lake, Sable Hall and Long Barrow to be garrisoned with wildlings; Long Barrow almost wholly women, under Iron Emmett and Dolorous Edd. The posting is Jon’s plan in the chapter; no step files it (owner check, #1947). The Door (55) lists Jon VII and orders it.',
    },
  },
  'janos-slynt': {
    '51:279': {
      source: WALL6_279,
      note: 'Books: Jon II (site 279), cached synopsis: Greyguard given to part Janos from Alliser; the curse; breakfast in the common room and the last chance; the mockery before Jon’s and Stannis’s men; the hanging ordered, the block, the plea, Longclaw. The pair is Janos’s shared death of 43 / 279 in the books’ medium. No season-6 episode lists Jon II, so the step rule 51 + ⌊10 × (279 − 272) ÷ 73⌋ = 51 orders it.',
    },
  },
  'gilly': {
    '51:279': {
      source: WALL6_279,
      note: 'Books: Jon II (site 279), cached synopsis: Gilly forced to give up her child and take Mance’s as her own; the blood of kings and Melisandre’s fire; Jon’s warning that her own son would die too; her silent going; the departure for Eastwatch with Sam and Aemon. No season-6 episode lists Jon II, so the step rule 51 + ⌊10 × (279 − 272) ÷ 73⌋ = 51 orders it.',
    },
    // Dorne and the Reach (#1980).
    '53:271': {
      source: EPISODE_53,
      note: 'Show: the Narrow Sea synopsis (GOT603): the seasick Sam, Gilly’s wish to see Oldtown and the captain’s praise, the Citadel’s rule, Horn Hill for their safety, Sam’s father, his kind mother and sister, Gilly’s unease and consent. The episode lists Samwell V (271) for Horn Hill, which orders it, as Gilly’s show step of 53 / 271 does.',
    },
    '56:344': {
      source: EPISODE_56,
      note: 'Show: the Horn Hill synopsis (GOT606): Sam’s request, the welcome and Gilly’s beauty, the dress and the room, the dinner, Gilly’s defence of Sam’s courage and her slip, Randyll’s scorn, Sam’s mother storming out with Gilly, the kitchens and the bastard, Sam’s return that night and the departure. No book chapter adapts Horn Hill, so 344 orders it, as Gilly’s show step of 56 / 344 does.',
    },
    '60:344': {
      source: EPISODE_60,
      note: 'Show: the Oldtown synopsis (GOT610): the arrival with the white ravens, Sam’s request at the desk, the deaths at Castle Black explained, the library opened to Sam, Gilly and her son barred from following. The episode lists Samwell V (271), but Gilly’s Oldtown step sits at 60 / 344, after her step at 56, so 344 orders it.',
    },
  },
  'mance-rayder': {
    '52:282': {
      source: WALL6_282,
      note: 'Books: Jon III (site 282), cached synopsis: the burning in the cage despite Jon’s pleas; desertion (A Wiki of Ice and Fire’s Lord of Bones page, cached); Mance’s courage failing, the pleas, the denial and the shrieks; Jon’s archers; the horn burned. The pair is Mance’s shared death of 41 / 282 in the books’ medium; the books open his survival at 303. No season-6 episode lists Jon III, so the step rule 51 + ⌊10 × (282 − 272) ÷ 73⌋ = 52 orders it.',
    },
    '55:303': {
      source: WALL6_303,
      note: 'Books: Melisandre I (site 303), cached synopsis: the man in the bones revealed as Mance; the ruby and the glamour (A Wiki of Ice and Fire’s Lord of Bones page, cached); the girl on the dying horse and west of Long Lake; the reveal before Jon; Mance to bring back his sister. The pair is Mance’s books role step of 55 / 303 (#1984) and his alive status ordered at 41. No season-6 episode lists Melisandre I, so the step rule 51 + ⌊10 × (303 − 272) ÷ 73⌋ = 55 orders it.',
    },
    '55:307': {
      source: WALL6_307,
      note: 'Books: Jon VII (site 307), cached synopsis: Mance gone south with six spearwives for the girl Jon believes is Arya, at Melisandre’s request, as Jon recalls; the man in the bones gone from the castle; Jon’s doubt about the girl. The pair is Mance’s books role step of 55 / 307 (#1984). The Door (55) lists Jon VII and orders it.',
    },
  },
  'lord-of-bones': {
    '55:303': {
      source: WALL6_303,
      note: 'Books: Melisandre I (site 303), cached synopsis: A Wiki of Ice and Fire’s Lord of Bones page (cached), citing Melisandre I: Mance and Rattleshirt glamoured as each other, the Lord of Bones the man burned; the taunting before Stannis (Jon IV, 289) and the sparring (Jon VI, 300), both by the man in the bones. The pair is the Lord of Bones’s books death, ordered at 41, which no story told before. No season-6 episode lists Melisandre I, so the step rule 51 + ⌊10 × (303 − 272) ÷ 73⌋ = 55 orders it.',
    },
  },
  'axell-florent': {
    '57:321': {
      source: WALL6_321,
      note: 'Books: Jon X (site 321), cached synopsis: Axell’s request to see Val in Jon IX (316) and Jon’s guess she is gone; the second request at the wedding feast of Jon X (321) and his wish to marry her; Jon scoffing. The story sits at 321, by whose end both are told. No season-6 episode lists Jon X, so the step rule 51 + ⌊10 × (321 − 272) ÷ 73⌋ = 57 orders it.',
    },
    '57:341': {
      source: WALL6_341,
      note: 'Books: Jon XIII (site 341), cached synopsis: A Wiki of Ice and Fire’s Gerrick Kingsblood page (cached), citing Jon XIII: Stannis’s clothes, the claim of Raymun Redbeard’s line, the betrothals to Axell, Brus Buckler and Malegorn of Redpool; Axell’s introduction of Gerrick as of House Redbeard, King of the Wildlings (the naming line #1947 cites for Gerrick’s gate). Home (52), Book of the Stranger (54) and The Broken Man (57) list Jon XIII; The Broken Man is the first of them at which every record the story links is open, so it orders it.',
    },
  },
  'wun-weg-wun-dar-wun': {
    '56:311': {
      source: WUN_WUN_AWOIAF,
      note: 'Books: A Wiki of Ice and Fire’s Wun Weg Wun Dar Wun page (cached), citing Jon VII (307) and Jon VIII (311): the giant found in the weirwood grove, Leathers’s diplomacy, the return to Castle Black, Leathers calling him Wun Wun, Jon’s talks with him through Leathers. The story sits at Wun Wun’s gate, 56 / 311: his chronicle opens there. No season-6 episode lists Jon VIII, so the step rule 51 + ⌊10 × (311 − 272) ÷ 73⌋ = 56 orders it.',
    },
    '57:316': {
      source: WALL6_316,
      note: 'Books: Jon IX (site 316), cached synopsis: Wun Wun kneeling to Selyse and Shireen, Shireen fascinated; the mangled kind words, the Common Tongue; Patchface in the snowdrift, the laugh, the drawn sword and guest right; the taste for wine (A Wiki of Ice and Fire’s Wun Weg Wun Dar Wun page, cached, citing Jon IX). Home (52) lists Jon IX, but Wun Wun opens at 56, so the step rule 51 + ⌊10 × (316 − 272) ÷ 73⌋ = 57 orders it.',
    },
    '57:341': {
      source: WALL6_341,
      note: 'Books: Jon XIII (site 341), cached synopsis: Wun Wun sleeping in Hardin’s Tower and guarding Val (A Wiki of Ice and Fire’s Wun Weg Wun Dar Wun page, citing Jon XI); the roar and the scream after Ramsay’s letter; the bleeding giant smashing Patrek, the sword arm torn off (Patrek of King’s Mountain page, cached); the stabbing while Jon calms the crowd. Home (52), Book of the Stranger (54) and The Broken Man (57) list Jon XIII; The Broken Man is the first of them at which every record the story links is open, so it orders it.',
    },
  },
  'leathers': {
    '56:311': {
      source: LEATHERS_AWOIAF,
      note: 'Books: A Wiki of Ice and Fire’s Leathers page (cached), citing Jon VII (307) and Jon VIII (311): the sixty-three from Mole’s Town, the first with Jax, the vows at the grove, the Old Tongue, the master-at-arms over Bowen’s objection; Jon’s talks with the giant with Leathers’s help (Wun Weg Wun Dar Wun page, citing Chapter 39). Mance’s host (Chapter 53) and the translating (Chapter 44) are left out: the page cites them past 311 The story sits at Leathers’s gate, 56 / 311: his chronicle opens there. No season-6 episode lists Jon VIII, so the step rule 51 + ⌊10 × (311 − 272) ÷ 73⌋ = 56 orders it.',
    },
  },
  'jack-bulwer': {
    '54:300': {
      source: JACK_BULWER_AWOIAF,
      note: 'Books: Jon VI (site 300), cached synopsis: Alliser sent ranging with Dywen; two other rangings, one led by Black Jack Bulwer and one by Kedge Whiteye. A Wiki of Ice and Fire’s Jack Bulwer page (cached), citing A Dance with Dragons Chapter 28: three groups of three rangers; citing Chapter 7: he leads Samwell’s escort to Eastwatch. The story sits at Jack’s gate, 54 / 300. No season-6 episode lists Jon VI, so the step rule 51 + ⌊10 × (300 − 272) ÷ 73⌋ = 54 orders it.',
    },
    '55:303': {
      source: WALL6_303,
      note: 'Books: Melisandre I (site 303), cached synopsis: Jon with the heads of Black Jack Bulwer, Hairy Hal and Garth Greyfeather impaled on spears. A Wiki of Ice and Fire’s Jack Bulwer page (cached), citing Chapter 31: the heads cut off, the eyes plucked out, on spears north of Castle Black in the night; Jon has them burned. The pair is his books death. No season-6 episode lists Melisandre I, so the step rule 51 + ⌊10 × (303 − 272) ÷ 73⌋ = 55 orders it.',
    },
  },
  'alys-karstark': {
    '57:321': {
      source: WALL6_321,
      note: 'Books: Jon X (site 321), cached synopsis: Jon X (321), cached synopsis, with Jon IX (316), told as past: the dying horse, Arnolf’s plan to marry her to his son, the Karstarks in league with Roose Bolton; Cregan imprisoned in the ice cells (left unnamed, his record pending); the wedding to Sigorn by Melisandre; the two hundred Thenns and Karhold and the leap (A Wiki of Ice and Fire’s Sigorn page, cached). The story sits at Alys’s gate, 57 / 321. No season-6 episode lists Jon X, so the step rule 51 + ⌊10 × (321 − 272) ÷ 73⌋ = 57 orders it.',
    },
  },
  'sigorn': {
    '57:321': {
      source: SIGORN_AWOIAF,
      note: 'Books: A Wiki of Ice and Fire’s Sigorn page (cached), citing Jon IV (289), Jon X (321) and the Jon X synopsis: his reluctance to join the Watch after Styr’s death, the match with Alys as heir of the captive Harrion, the new House Thenn, the leap, the dance after mulled wine, the tenderness. The story sits at Sigorn’s gate, 57 / 321. No season-6 episode lists Jon X, so the step rule 51 + ⌊10 × (321 − 272) ÷ 73⌋ = 57 orders it.',
    },
  },
  'patrek-of-kings-mountain': {
    '57:321': {
      source: PATREK_AWOIAF,
      note: 'Books: A Wiki of Ice and Fire’s Patrek of King’s Mountain page (cached), citing Jon IX (316) and Jon X (321): his lost lands, the escort to Castle Black, the sword drawn on Wun Wun, his anger at the wedding and his own claim to Alys, his hostility to Satin. His liking for Val, which the page cites to Chapters 49 and 53, is left to the 341 story: Val is away from 311 to 325. The story sits at Patrek’s gate, 57 / 321. No season-6 episode lists Jon X, so the step rule 51 + ⌊10 × (321 − 272) ÷ 73⌋ = 57 orders it.',
    },
    '57:341': {
      source: WALL6_341,
      note: 'Books: Jon XIII (site 341), cached synopsis: Selyse’s plan to marry Patrek to Val; Patrek smitten with her (A Wiki of Ice and Fire’s Patrek of King’s Mountain page, citing Chapters 49 and 53, the later of them before the story); Jon on stealing a wife; Patrek’s death at Hardin’s Tower by Wun Wun, the sword arm and the wall (A Wiki of Ice and Fire’s Patrek of King’s Mountain page, cached). The pair is Patrek’s books death step of 57 / 341 (#1947). Home (52), Book of the Stranger (54) and The Broken Man (57) list Jon XIII; The Broken Man is the first of them at which every record the story links is open, so it orders it.',
    },
  },
  'gerrick-kingsblood': {
    '57:341': {
      source: GERRICK_AWOIAF,
      note: 'Books: A Wiki of Ice and Fire’s Gerrick Kingsblood page (cached), citing Jon XII (330) and Jon XIII (341): the passage with Tormund, the red-haired son a hostage, the daughters and the oath, Stannis’s clothes, Raymun Redbeard’s line, the betrothals, Tormund’s doubt; Axell’s introduction (#1947’s gate). The story sits at Gerrick’s gate, 57 / 341. Home (52), Book of the Stranger (54) and The Broken Man (57) list Jon XIII; The Broken Man is the first of them at which every record the story links is open, so it orders it.',
    },
  },
  'davos-seaworth': {
    '51:344': {
      source: EPISODE_51,
      note: 'Show: the Wall synopsis (GOT601): Ghost’s howling, Davos finding the body with Edd, Ghost brought in, Melisandre’s vision of Winterfell, then the wildlings who owe Jon and Edd sent for help, Thorne’s offer through the door and the mutton. No book chapter adapts it, so 344 orders it.',
    },
    '52:341': {
      source: EPISODE_52,
      note: 'Show: the Wall synopsis (GOT602): the ultimatum refused with Longclaw drawn, the battering, Edd’s return with Tormund, the surrender, Davos with Melisandre and her lost faith, the plea to try, the room left last by Davos. The episode page lists Jon XIII (341) for the giant smashing a man at the gate, which orders it.',
    },
    '53:344': {
      source: EPISODE_53,
      note: 'Show: the Wall synopsis (GOT603): Davos back in the room, Jon helped up, Melisandre sent out, Jon’s doubts, Davos’s counsel to keep fighting and to fail again. No book chapter adapts it, so 344 orders it.',
    },
    '54:344': {
      source: EPISODE_54,
      note: 'Show: the Wall synopsis (GOT604): Davos asking whether Melisandre stays, her answer about Jon as the Prince That Was Promised, Stannis defeated, silence about Shireen, Brienne’s recognition, her grudge for Renly and her execution of Stannis over the blood magic. No book chapter adapts the scene, so 344 orders it.',
    },
    '55:307': {
      source: EPISODE_55,
      note: 'Show: the Wall synopsis (GOT605) and the Game of Thrones Wiki’s Davos Seaworth page: Davos at the war council and who attends, the Karstarks and Umbers for Ramsay, the smaller houses, the departure with Jon and Sansa to raise the North. The episode page lists Jon VII (307) for the northern houses, which orders it, as Davos’s show role of 55 / 307 does.',
    },
    '57:344': {
      source: EPISODE_57,
      note: 'Show: the North synopsis (GOT607): Lyanna’s letter to Stannis shown, the cold welcome on Bear Island, Davos’s background and the White Walkers, the sixty-two men, the brawl in the camp. Lyanna’s record opens at 344, so 344 orders it.',
    },
    '59:344': {
      source: EPISODE_59,
      note: 'Show: the North synopsis (GOT609): Davos and Tormund on Stannis and Mance and the wrong king, the pyre and the wooden stag at dawn, the cavalry sent after Jon, the archers held back, the glare at Melisandre with the stag. No book chapter adapts it, so 344 orders it.',
    },
    '60:344': {
      source: EPISODE_60,
      note: 'Show: the Winterfell synopsis (GOT610): the stag thrown to Melisandre, her admission and her mistake, Davos’s love for Shireen, his demand to execute her, the banishment and his oath, Davos among those hailing Jon. No book chapter adapts it, so 344 orders it.',
    },
    // Winterfell and the North (#1974).
    '52:281': {
      source: NORTH6_281,
      note: 'Books: Davos I (site 281), cached synopsis: Salladhor abandoning Stannis and leaving Davos on Sweetsister, the capture by Godric Borrell’s men, the hidden desertion, the news of Lysa and Tywin, Wyman pledged to Tommen, Eddard’s passage through Sisterton in the Rebellion, Davos let go on the same terms. Wyman’s record opens at episode 60, so he is named without a link. No season-6 episode at which every record the story links is open lists Davos I, so the step rule 51 + ⌊10 × (281 − 272) ÷ 73⌋ = 52 orders it.',
    },
    '53:287': {
      source: NORTH6_287,
      note: 'Books: Davos II (site 287), cached synopsis: the newly fortified city, the Lionstar with Tommen’s standard, the Lazy Eel, Wendel’s bones and the marriage proposals, Wylis captive, the Braavosi oarsman and Daenerys, the New Castle and the King’s Hand’s seals. Wyman’s record opens at episode 60, so he is named without a link. No season-6 episode at which every record the story links is open lists Davos II, so the step rule 51 + ⌊10 × (287 − 272) ÷ 73⌋ = 53 orders it.',
    },
    '57:291': {
      source: NORTH6_291,
      note: 'Books: Davos III (site 291), cached synopsis: the eighteen days in the airy chamber, the Merman’s Court, the plea for Stannis, the Frey envoys with Wendel’s remains, Robb turned wolf, Davos’s skepticism, Ser Jared’s challenge, the granddaughter speaking for Stannis, the head called for, the Wolf’s Den. The Broken Man (57) lists Davos III, and Wyman, whose record opens at episode 60, is named without a link, as Davos’s books imprisonment of 57 / 291 is filed. Wylla’s record opens at chapter 301, so she stays unnamed. The Broken Man (57) is the first season-6 episode to list Davos III, and every record the story links is open there, so it orders it.',
    },
    '60:301': {
      source: NORTH6_301,
      note: 'Books: Davos IV (site 301), cached synopsis: the letters to his sons, Robett leading him through the secret hallways, Wyman and the beheaded double, Wylis held hostage, Wendel’s death called murder, the lands east of the White Knife, a smuggler not a king, Rickon, Wex’s dagger on the map. Davos’s books status back to alive sits at this pin. The Winds of Winter (60) is the first season-6 episode to list Davos IV, and every record the story links is open there, so it orders it.',
    },
  },
  'olly': {
    '52:341': {
      source: SHOW_OLLY,
      note: 'Show: the Game of Thrones Wiki’s Olly page, citing The Red Woman (GOT601) and Home (GOT602): Olly at Thorne’s announcement and at the attempt to break in, the surrender, the charge at Tormund, disarmed, the ice cells. The episode page lists Jon XIII (341) for the giant smashing a man, which orders it.',
    },
    '53:344': {
      source: EPISODE_53,
      note: 'Show: the Wall synopsis (GOT603) and the Game of Thrones Wiki’s Olly page: the gallows, the silence and the glare, the rope cut, Jon looking at the body. No book chapter adapts it, so 344 orders it, as Olly’s show death of 53 / 344 does.',
    },
  },
  'ghost-direwolf': {
    '51:344': {
      source: SHOW_GHOST,
      note: 'Show: the Game of Thrones Wiki’s Ghost page, citing The Red Woman (GOT601), and the episode’s Wall synopsis: the howling that draws Davos and Edd, Ghost freed, the snarl at Thorne and his wish to release Ghost beyond the Wall, the mourning, the growl at the terms. No book chapter adapts it, so 344 orders it.',
    },
    '52:341': {
      source: SHOW_GHOST,
      note: 'Show: the Game of Thrones Wiki’s Ghost page, citing Home (GOT602), and the episode’s Wall synopsis: Ghost with the loyalists, the wildlings’ arrival, Ghost asleep under the table during the rite, roused, the first to see Jon wake. The episode page lists Jon XIII (341) for the giant smashing a man at the gate, which orders the episode’s Castle Black stories.',
    },
  },
  // Beyond the Wall (#1975).
  'bran-stark': {
    '51:276': {
      source: BTW6_276,
      note: 'Books: A Wiki of Ice and Fire’s cached synopsis of Bran I: the party through the haunted forest, Summer ridden, Meera’s doubts about the guide, Sam and Gilly saved, the black hands, the five dead men in black. Bran I (276) is listed by no season-6 episode page, so the step rule’s formula, 51 + ⌊10 × 4 ÷ 73⌋, orders it at 51; every record it links is open there.',
    },
    '56:285': {
      source: BTW6_285,
      note: 'Books: the cached synopsis of Bran II: hunger and cold, the ravens, Hodor’s fall, the basket, Summer and the wight, Bran in Hodor, the fire, the child of the forest, Coldhands kept out, the floor of bones, the throne of roots; the Three-eyed crow page, citing Chapter 13, for the legs he cannot heal and the promise of flight. The child of the forest and the old man stay unnamed: the crow’s book gate is 306 and the child is pending. Blood of My Blood (56), the first season-6 episode to list Bran II (285), orders it; every record it links is open there.',
    },
    '52:chapter': {
      source: BTW6_306,
      note: 'Books: the cached synopsis of Bran III: the ravens and the weirwoods, the lord called Brynden, the past that cannot change, the weirwood paste, Eddard through the heart tree, the sleeping visions; the cave page for Bran’s own throne and the Leaf page for the warning, both citing Chapter 34. The child is left unnamed, pending. Home (52), the first season-6 episode to list Bran III (306), orders it; every record it links is open there.',
    },
    '52:episode': {
      source: EPISODE_52,
      note: 'Show: the Beyond the Wall synopsis (GOT602) and the Game of Thrones Wiki’s Bran and Hodor pages: young Ned and Benjen trained by Rodrik, Ned’s sister, Old Nan, Wylis, the pull out of the vision, the old name tried on Hodor. The episode page lists Bran III (306) for the vision, which orders it. Ned’s sister is not named before Lyanna Mormont opens at 57.',
    },
    '53:344': {
      source: EPISODE_53,
      note: 'Show: the Beyond the Wall synopsis (GOT603) and the Bran page: the tower in Dorne, the two Kingsguard, Meera’s father, the question about the sister, the duel, the blow from behind, the scream, Bran’s call and Ned’s glance back, the past that cannot change. Howland Reed, Arthur Dayne and Gerold Hightower are pending, so none is named. The episode page lists no Dance chapter for the scene, so 344 orders it.',
    },
    '55:344': {
      source: EPISODE_55,
      note: 'Show: the Beyond the Wall synopsis (GOT605) and the Bran page: the first White Walker made, the war with the First Men, the vision taken alone, the Night King’s grip and mark, Ned leaving Winterfell, Meera’s call, Hodor and Wylis entered at once, the sled, Summer’s and the Raven’s deaths. The man made into the first White Walker is not called the Night King. No Dance chapter is listed for it, so 344 orders it.',
    },
    '56:344': {
      source: EPISODE_56,
      note: 'Show: the Beyond the Wall synopsis (GOT606) and the Bran page: the flood of visions, the warning, Meera’s apology, the hooded rider and his flaming chain, the Raven who sent him, Benjen unmasked, stabbed by a White Walker and saved by the Children, Bran to be the new Raven. The episode page lists Bran II (285) for the rescue, but the story links the Three-Eyed Raven, whose record opens at 306 in the books, so 344 orders it, as the show steps of 56 / 344 do.',
    },
    '60:344': {
      source: EPISODE_60,
      note: 'Show: the Beyond the Wall synopsis (GOT610) and the Bran page: the weirwood near the Wall, the dead unable to cross, Bran ready because he must be, the tower, Lyanna dying, the plea for her son, Jon’s eyes. The page lists only chapters of earlier books for the scene, such as Bran IV of A Storm of Swords (200), and those do not order a stage-6 show story, so 344 orders it.',
    },
  },
  'hodor': {
    '51:276': {
      source: BTW6_276,
      note: 'Books: the cached synopsis of Bran I: Hodor carrying Bran, the wildling village found through Summer, the four close to starving, no fire until Coldhands brings the pig near dawn. Bran I (276) is listed by no season-6 episode page, so the step rule’s formula, 51 + ⌊10 × 4 ÷ 73⌋, orders it at 51; every record it links is open there.',
    },
    '56:285': {
      source: BTW6_285,
      note: 'Books: the cached synopsis of Bran II: the climb behind Coldhands, the fire at the cave mouth, the fall, the wight at Hodor’s leg, Bran’s fall from the basket, Bran fighting through Hodor, the burning wights, the way down under the roots. Blood of My Blood (56), the first season-6 episode to list Bran II (285), orders it; every record it links is open there.',
    },
    '52:chapter': {
      source: CAVE_AWOIAF,
      note: 'Books: A Wiki of Ice and Fire’s cached cave page, citing Chapter 34, for Bran exploring through Hodor and the singers enthroned in roots whose eyes follow his torch; the Bran III synopsis for Hodor carrying Bran to bed. Home (52), the first season-6 episode to list Bran III (306), orders it; every record it links is open there.',
    },
    '52:episode': {
      source: SHOW_HODOR,
      note: 'Show: the Game of Thrones Wiki’s Hodor page, citing Home (GOT602): Wylis the stablehand who could talk, Ned’s sister helped down from her horse, the sparring suggested and stopped by Old Nan, the old name tried. The outside scene with Meera is left to her own story at 344. The episode page lists Bran III (306) for the vision, which orders it.',
    },
    '55:344': {
      source: EPISODE_55,
      note: 'Show: the Beyond the Wall synopsis (GOT605) and the Hodor page: the frightened Hodor, Bran entering Hodor and Wylis, the sled and the tunnel, the door, Meera’s cry, the wights tearing at him, Wylis’s fit and the words slurring into his name. No Dance chapter is listed, so 344 orders it, as Hodor’s show death of 55 / 344 does.',
    },
  },
  'summer-direwolf': {
    '51:276': {
      source: BTW6_276,
      note: 'Books: the cached synopsis of Bran I: Bran entering Summer to find the village, the five dead men in black, the pack and its leader with a warg’s eyes, the pack won, the best of the meat. Varamyr, whose wolves these were, is pending and left out. Bran I (276) is listed by no season-6 episode page, so the step rule’s formula, 51 + ⌊10 × 4 ÷ 73⌋, orders it at 51; every record it links is open there.',
    },
    '56:285': {
      source: BTW6_285,
      note: 'Books: the cached synopsis of Bran II: Summer stopping at the unbroken snow, Bran on Hodor’s back sensing it, the climb, the wights, the arm and throat torn from the wight on Bran, the crawl, Coldhands left outside. Blood of My Blood (56), the first season-6 episode to list Bran II (285), orders it; every record it links is open there.',
    },
    '52:306': {
      source: CAVE_AWOIAF,
      note: 'Books: A Wiki of Ice and Fire’s cached cave page, citing Chapter 34: Summer digging through the drifts to hunt with his pack, Bran exploring in Hodor, the buried wights still there; the Bran III synopsis for Bran entering Summer and Hodor. Home (52), the first season-6 episode to list Bran III (306), orders it; every record it links is open there.',
    },
    '55:344': {
      source: SHOW_SUMMER,
      note: 'Show: the Game of Thrones Wiki’s Summer page, citing The Door (GOT605), and the episode synopsis: Summer with Bran in the cave, the attack after the Night King’s touch, Summer beside the Children protecting Meera and Hodor, staying behind and killed. No Dance chapter is listed, so 344 orders it, as Summer’s show death of 55 / 344 does.',
    },
  },
  'benjen-stark': {
    '56:344': {
      source: SHOW_BENJEN,
      note: 'Show: the Game of Thrones Wiki’s Benjen page, citing Blood of My Blood (GOT606), and the episode synopsis: the hooded rider and the flaming chain, the two pulled onto his horse, the rabbit’s blood, the Raven who sent him, the hood and scarf lowered, the ice sword in his gut, the dragonglass the Children pushed into his chest, Bran to be the Raven. The episode page lists Bran II (285) for the rescue, but the story links the Three-Eyed Raven, whose record opens at 306 in the books, so 344 orders it, as the show steps of 56 / 344 do.',
    },
    '60:344': {
      source: SHOW_BENJEN,
      note: 'Show: the Benjen page, citing The Winds of Winter (GOT610), and the episode synopsis: the weirwood near the Wall, the spells that keep the dead from crossing, fighting for the living, Bran’s thanks, riding off. The page lists only chapters of earlier books for the scene, such as Bran IV of A Storm of Swords (200), and those do not order a stage-6 show story, so 344 orders it. Who asks why he stops is left out: the episode synopsis says Bran and the Benjen page says Meera.',
    },
  },
  'meera-reed': {
    '51:276': {
      source: BTW6_276,
      note: 'Books: the cached synopsis of Bran I: no breath seen, no food, drink or sleep, the black hands, the face Coldhands will not show, the question about the crow and his answer; the Ice and Fire Wiki’s Meera page for her distrust. The scarf is from the Coldhands page, citing Chapter 4. Bran I (276) is listed by no season-6 episode page, so the step rule’s formula, 51 + ⌊10 × 4 ÷ 73⌋, orders it at 51; every record it links is open there.',
    },
    '56:285': {
      source: COLDHANDS_AWOIAF,
      note: 'Books: A Wiki of Ice and Fire’s cached Coldhands page, citing Chapter 13, for the elk Meera helps butcher; the Bran II synopsis for the hunger, Jojen held up, the wights on Hodor and Bran, the fire and the way in; the Ice and Fire Wiki’s Meera page for Meera fighting beside Coldhands. Blood of My Blood (56), the first season-6 episode to list Bran II (285), orders it; every record it links is open there.',
    },
    '52:306': {
      source: BTW6_306,
      note: 'Books: the cached synopsis of Bran III and the Leaf page, citing Chapter 34: the names too long to say and the names given, Meera keeping up Bran’s and Jojen’s spirits, Jojen’s fits, the warning about the passages. The child is left unnamed, pending. Home (52), the first season-6 episode to list Bran III (306), orders it; every record it links is open there.',
    },
    '52:344': {
      source: SHOW_MEERA,
      note: 'Show: the Game of Thrones Wiki’s Meera page, citing Home (GOT602), and its Hodor and Bran pages: Meera outside the cave, grief for Jojen, the war she cannot wait out, nowhere safe, Hodor carrying Bran out and back, the child’s words on her role. The episode page lists Bran III (306) for the vision alone; Meera is not in it, so 344 orders this scene.',
    },
    '55:344': {
      source: SHOW_MEERA,
      note: 'Show: the Meera page, citing The Door (GOT605), and the episode synopsis: woken by the scream, the Raven’s warning, the army seen, the dragonglass spear and the White Walker it kills, the call to Bran, the sled, the cry to hold the door, the escape into the snow. No Dance chapter is listed, so 344 orders it.',
    },
    '56:344': {
      source: SHOW_MEERA,
      note: 'Show: the Meera page, citing Blood of My Blood (GOT606), and the episode synopsis: the sled dragged through the snow, the exhaustion and the apology, the hooded rider, the question why he helped, the Raven who sent him, Benjen revealed and his wound. The episode page lists Bran II (285) for the rescue, but the story links the Three-Eyed Raven, whose record opens at 306 in the books, so 344 orders it, as the show steps of 56 / 344 do.',
    },
    '60:344': {
      source: SHOW_MEERA,
      note: 'Show: the Meera page, citing The Winds of Winter (GOT610), and the episode synopsis: the weirwood near the Wall, Benjen’s farewell and the spells of the Wall, Meera’s doubt and Bran’s answer, Meera watching warily as he touches the tree. The page lists only chapters of earlier books for the scene, such as Bran IV of A Storm of Swords (200), and those do not order a stage-6 show story, so 344 orders it.',
    },
  },
  'jojen-reed': {
    '51:276': {
      source: BTW6_276,
      note: 'Books: the cached synopsis of Bran I: Jojen ill and weak, refusing food at the village, the day he does not die, the only one listening when Bran asks about the dead men, the question Meera puts to him and his answer. Bran I (276) is listed by no season-6 episode page, so the step rule’s formula, 51 + ⌊10 × 4 ÷ 73⌋, orders it at 51; every record it links is open there.',
    },
    '56:285': {
      source: BTW6_285,
      note: 'Books: the cached synopsis of Bran II: the elk eaten, Jojen the weakest, Meera bearing his weight, Bran seized while warning the two below; the Ice and Fire Wiki’s Meera page for Meera and Coldhands getting the others inside. Blood of My Blood (56), the first season-6 episode to list Bran II (285), orders it; every record it links is open there.',
    },
    '52:306': {
      source: CAVE_AWOIAF,
      note: 'Books: A Wiki of Ice and Fire’s cached cave page, citing Chapter 34, for Jojen exploring, sullen, watching the haunted forest from the entrance; the Bran III synopsis for his sadness, his fits and Meera’s efforts. Home (52), the first season-6 episode to list Bran III (306), orders it; every record it links is open there.',
    },
  },
  'coldhands': {
    '51:276': {
      source: COLDHANDS_AWOIAF,
      note: 'Books: A Wiki of Ice and Fire’s cached Coldhands page and the Bran I synopsis, both on Chapter 4: the elk and the ravens, the foes he goes back for, the village, the pig and the fire before dawn, his fear of the flames, the dead men he does not deny, the black hands, the face he will not show, the realisation that he is dead. Bran I (276) is listed by no season-6 episode page, so the step rule’s formula, 51 + ⌊10 × 4 ÷ 73⌋, orders it at 51; every record it links is open there.',
    },
    '56:285': {
      source: COLDHANDS_AWOIAF,
      note: 'Books: the cached Coldhands page, citing Chapter 13: the elk’s collapse, the blessing in an unknown tongue, the butchering with Meera, the dwindling ravens, the fight below the cave, kept out, and the child’s answer that he was killed long ago; the Bran II synopsis for the Others sensed and the wards. Blood of My Blood (56), the first season-6 episode to list Bran II (285), orders it; every record it links is open there. It matches his books role step of 56 / 285.',
    },
  },
  'three-eyed-crow': {
    '52:chapter': {
      source: BTW6_306,
      note: 'Books: the cached synopsis of Bran III and the Three-eyed crow page, citing Chapter 34: the teacher on his throne of roots, ravens and weirwoods, the lord called Brynden, his ghosts, the past that cannot change, Bran sent away when he tires. Which lord he was stays out, as his role step says. Home (52), the first season-6 episode to list Bran III (306), orders it; every record it links is open there.',
    },
    '52:episode': {
      source: SHOW_BRAN,
      note: 'Show: the Game of Thrones Wiki’s Bran page, citing Home (GOT602), and the episode synopsis: the training at the tree, young Ned and Benjen in the yard, young Hodor, the pull out of the vision and its reason. The episode page lists Bran III (306) for the vision, which orders it.',
    },
    '53:344': {
      source: EPISODE_53,
      note: 'Show: the Beyond the Wall synopsis (GOT603): the tower, Meera’s father pointed out, the better swordsman, Bran pulled back, the past that cannot change, the thousand years of waiting and everything still to learn. No Dance chapter is listed, so 344 orders it.',
    },
    '55:344': {
      source: EPISODE_55,
      note: 'Show: the Beyond the Wall synopsis (GOT605): the first White Walker shown, the mark explained, the leaving and the becoming, not ready, the last vision, the advice to listen to Meera, the Night King killing him, the figure blown away. No Dance chapter is listed, so 344 orders it, as his show death of 55 / 344 does.',
    },
  },
  'night-king': {
    '55:344': {
      source: SHOW_NIGHT_KING,
      note: 'Show: the Game of Thrones Wiki’s Night King page, citing The Door (GOT605), and the episode synopsis: the army and three other White Walkers in Bran’s vision, the grip and the mark, the cave found and its magic no longer a bar, the march with three White Walkers, the Children overrun, the Raven killed with his blade, Meera and Hodor getting Bran away. The captive made into the first White Walker is not called the Night King: the episode leaves it open. No Dance chapter is listed, so 344 orders it, at his gate.',
    },
  },
  // Braavos (#1976).
  'arya-stark': {
    '51:317': {
      source: EPISODE_51,
      note: 'Show: the Braavos synopsis (GOT601): Arya blind and begging, the girl with two fighting sticks giving her one, Arya saying she cannot fight blind, the beating, the failed defence, the promise to meet again the next day; the Jaqen page for her blindness since the Hall of Faces. The girl of the temple is unnamed: no line names the waif on screen (the "No One" notes), and the waif is the books’ record. The episode page lists The Blind Girl (317) for Braavos, which orders it.',
    },
    '52:317': {
      source: EPISODE_52,
      note: 'Show: the Braavos synopsis (GOT602): still begging, the girl asking her name, the blow at "no one" and the girl’s disbelief, Jaqen in the girl’s place as Arya fights back, the roof, food and eyes promised for her name, no name each time, a beggar no more. The Jaqen page has him catch her rod, so the story says only that he stops the blow. The girl of the temple is unnamed: no line names the waif on screen (the "No One" notes), and the waif is the books’ record. The episode page lists The Blind Girl (317) for Braavos, which orders it.',
    },
    '53:episode': {
      source: EPISODE_53,
      note: 'Show: the Braavos synopsis (GOT603): training with the girl, who beats her at each lie, the questions on her family and the Hound, the Hound left to die, the list and its doubted length, the blocked blow and the leap, sight offered for her name and refused, the bowl from the well, the others who died of it, nothing to fear for no one, sight restored, no one again. The list’s names and the potions are left out. The girl of the temple is unnamed: no line names the waif on screen (the "No One" notes), and the waif is the books’ record. The episode page lists The Blind Girl (317) for Braavos, which orders it.',
    },
    '55:344': {
      source: EPISODE_55,
      note: 'Show: the Braavos synopsis (GOT605): the girl mocking her highborn origins, Jaqen on the Faceless Men as slaves of Valyria who founded Braavos and the House, the vial, Lady Crane named as the next to receive the gift, the play of the war, Ned and his execution caricatured, the dressing room, the clever and decent woman, the rum no one else drinks, the younger actress suspected, a servant does not question. The younger actress and the company’s head stay unnamed, pending. No Dance chapter tells the Braavos scenes of 55 to 58, so 344 orders it, as Arya’s show steps there do.',
    },
    '56:344': {
      source: EPISODE_56,
      note: 'Show: the Braavos synopsis (GOT606): the second half of the play, Joffrey’s death laughed at, Lady Crane’s Cersei, the rum poisoned after a hesitation, the talk backstage, Cersei out for vengeance rather than grieving, pretending to be someone else, Arya leaving, the rum knocked away, the warning, the girl’s report and Jaqen’s leave on condition she not suffer, Needle retrieved, the small room, the candle blown out. The younger actress stays unnamed. No Dance chapter tells the Braavos scenes of 55 to 58, so 344 orders it, as Arya’s show steps there do.',
    },
    '57:344': {
      source: EPISODE_57,
      note: 'Show: the Free Cities synopsis (GOT607): Arya walking openly without Needle, two Westerosi traders at an outdoor table, passage to Westeros at dawn bought with large bags of money, the bridge and the Titan, the old woman revealed as the girl, the repeated stabbing in the gut with the knife twisted, the leap over the rail, the trail of blood. No Dance chapter tells the Braavos scenes of 55 to 58, so 344 orders it, as Arya’s show steps there do.',
    },
    '58:344': {
      source: EPISODE_58,
      note: 'Show: the Braavos synopsis (GOT608): Arya seeking refuge with Lady Crane, the wounds treated, milk of the poppy; the next morning the crash, Lady Crane murdered, the girl come to kill Arya, the window, the chase, the wound reopened, the bloody trail to a dark room lit by a candle, Needle under a blanket, the candle cut, darkness; Jaqen finding the girl’s face in the Hall of Faces, no one at last, Arya Stark of Winterfell going home. The fight in the dark is not told: the girl’s face on the wall shows how it ended. No Dance chapter tells the Braavos scenes of 55 to 58, so 344 orders it, as Arya’s show steps there do.',
    },
    '60:344': {
      source: EPISODE_60,
      note: 'Show: the Twins synopsis (GOT610): the serving girl Walder does not recognise, the pie, his sons Black Walder and Lothar late, the answer that they are already there, the flesh of his sons in the pie, the face removed, Arya come for revenge on the man who murdered her mother and brother, Walder held down, his throat slit. Walder Rivers is the record of the show’s Black Walder. Her role step and Walder’s death are filed at 60 / 344, which orders it; no Dance chapter tells the Twins in this episode.',
    },
    '53:chapter': {
      source: BRAAVOS6_317,
      note: 'Books: the cached synopsis of The Blind Girl (Chapter 45): blind in the House, Blind Beth, lies told by the tone of voice, working and fighting without sight, High Valyrian and the tongues of Lys and Pentos, begging in the city, the wolf dreams and the cat, the blows and the kindly man told she knows it was him, without the cat; the Waif page, citing Chapter 45, for the nightly milk that keeps her blind. The sources differ on how her sight comes back (a candle flame, a dinner, a cup and the next morning), so the story says only that she sees again soon after. The kindly man is “the old priest”: narration alone names him. Episodes 51 to 53 list the chapter; 53 orders it, as her sight step of 53 / 317 and her relationships (#1967) do.',
    },
    '49:chapter': {
      source: BRAAVOS6_336,
      note: 'Books: the cached synopsis of The Ugly Little Girl (Chapter 64): the gathering of the Faceless Men, Arya judged ready, Cat of the Canals again at Brusco’s, selling seafood while watching the old man who insures captains and shipowners, the poison the waif helps prepare, the new face, the hidden chamber hung with faces of the dead, the ugly girl’s face, the poisoned coin slipped into a client’s purse and bitten, the acolyte, a new face and a departure the next day. Izembaro and the apprenticeship are left out, and the harbour is not named. The Dance of Dragons (49) lists the chapter and orders it, as her acolyte step of 49 / 336 does.',
    },
  },
  'jaqen-hghar': {
    '52:317': {
      source: SHOW_JAQEN,
      note: 'Show: the Game of Thrones Wiki’s Jaqen page, citing Home (GOT602), and the episode synopsis: the girl beating the blind Arya daily with a staff, Arya striking back, Jaqen, who has been watching, stopping it, shelter, food and sight promised for her name, no name each time, a beggar no more. The girl of the temple is unnamed: no line names the waif on screen (the "No One" notes), and the waif is the books’ record. The episode page lists The Blind Girl (317) for Braavos, which orders it.',
    },
    '53:317': {
      source: SHOW_JAQEN,
      note: 'Show: the Jaqen page, citing Oathbreaker (GOT603), and the episode synopsis: Jaqen watching the girl fight Arya and pleased at her blind defence, sight offered for her name, no name again, the water from the well in a bowl, the hesitation over water that killed others, no fear for someone with no identity, the sight restored. The page has a cup from the pool, the episode a bowl from the well; the story takes the episode’s. The girl of the temple is unnamed: no line names the waif on screen (the "No One" notes), and the waif is the books’ record. The episode page lists The Blind Girl (317) for Braavos, which orders it.',
    },
    '55:344': {
      source: SHOW_JAQEN,
      note: 'Show: the Jaqen page, citing The Door (GOT605), and the episode synopsis: the Faceless Men as Valyrian slaves who founded Braavos and the House, the vial, Lady Crane as the next to receive the gift, the rum only she drinks, the younger actress suspected, a servant does not question. The younger actress stays unnamed. No Dance chapter tells the Braavos scenes of 55 to 58, so 344 orders it, as Arya’s show steps there do.',
    },
    '56:344': {
      source: SHOW_JAQEN,
      note: 'Show: the Jaqen page, citing Blood of My Blood (GOT606), and the episode synopsis: the rum poisoned at another showing, the assassination prevented, the girl reporting and asking leave to kill Arya, Jaqen’s reluctance, a shame given Arya’s gifts, leave given but no suffering allowed. No Dance chapter tells the Braavos scenes of 55 to 58, so 344 orders it, as Arya’s show steps there do.',
    },
    '58:344': {
      source: SHOW_JAQEN,
      note: 'Show: the Jaqen page, citing No One (GOT608), and the episode synopsis: blood in the atrium, the trail to the Hall of Faces, the girl’s face new on the wall, Needle pointed at him, no resistance, the girl sent to kill Arya, no one at last, Arya Stark of Winterfell going home, the nod and the faint smile. No Dance chapter tells the Braavos scenes of 55 to 58, so 344 orders it, as Arya’s show steps there do.',
    },
  },
  'waif': {
    '53:317': {
      source: WAIF_AWOIAF,
      note: 'Books: A Wiki of Ice and Fire’s cached Waif page, citing Chapter 45: the nightly cup of poisoned milk, Arya drinking it without complaint lest she be sent away, the staff, the lying game by tone of voice and face muscles, coins told apart by touch, the beggar’s make-up for Beth, sight back after her last test of blindness; the chapter synopsis for the make-up. The cup of fire is left out, as the sources differ on how her sight comes back. Episodes 51 to 53 list The Blind Girl (317); 53 orders it, as Arya’s sight step does.',
    },
    '49:336': {
      source: WAIF_AWOIAF,
      note: 'Books: the Waif page, citing Chapter 64, and the chapter synopsis: the gathering of the servants of the Many-Faced God, the old man who sells insurance, the poison she helps with, the new face, the sanctum deep under the temple and its faces of the dead, the ugly girl’s face she helps the kindly man apply, the poisoned coin, Arya back at the temple and made an acolyte. The Dance of Dragons (49) lists The Ugly Little Girl and orders it, as Arya’s acolyte step does.',
    },
  },
  'brusco': {
    '49:chapter': {
      source: BRUSCO_AWOIAF,
      note: 'Books: A Wiki of Ice and Fire’s cached Brusco page, citing Chapter 64, for Arya back at work for Brusco as if she had never been away, and the chapter synopsis: Cat of the Canals again, seafood sold at the harbour while she watches the old man who insures captains and shipowners, the poison and the new face made at the temple. Brea and Talea stay “his daughters”, and are not in the story. The Dance of Dragons (49) lists the chapter and orders it, as his relationships (#1967) do.',
    },
  },
  'lady-crane': {
    '55:344': {
      source: SHOW_LADY_CRANE,
      note: 'Show: the Game of Thrones Wiki’s Lady Crane page, citing The Door (GOT605), and the episode synopsis: the actress playing Cersei, Jaqen’s task for Arya, the play watched, backstage, clever and decent, the only one in the troupe who drinks rum, the poison planned, the younger actress suspected. The younger actress and the dwarf actor stay unnamed, pending. Her gate; no Dance chapter tells it, so 344 orders it.',
    },
    '56:344': {
      source: SHOW_LADY_CRANE,
      note: 'Show: the Lady Crane page, citing Blood of My Blood (GOT606), and the episode synopsis: Arya backstage after the rum is poisoned, recognised from the audience, the theatre life and the poor home she ran from, Cersei out for vengeance, pretending to be someone else, Arya leaving, Lady Crane arguing about improving the script, the rum knocked away, the warning about the younger actress. The company’s head stays unnamed. No Dance chapter tells it, so 344 orders it.',
    },
    '58:344': {
      source: SHOW_LADY_CRANE,
      note: 'Show: the Lady Crane page, citing No One (GOT608), and the episode synopsis: Cersei angry at Joffrey’s death as Arya advised, Arya found badly injured and seeking refuge, wounds dressed, food, the offer to join the company going to Pentos, milk of the poppy to sleep and heal; the next morning a man in her room who is the girl, Lady Crane killed, Arya woken by the crash and finding her dead. The pages differ on the wound (stabbed, a slit throat), so the story says only that the girl kills her. Her death step is 58 / 344; no Dance chapter tells it.',
    },
  },
  // Winterfell and the North (#1974).
  'theon-greyjoy': {
    '51:episode': {
      source: EPISODE_51,
      note: 'Show: the North synopsis (GOT601): the river, the fallen tree, Theon going to lead the dogs away and sending Sansa north to Jon, his claim that she was hurt and left to die, the dogs finding her, the leader’s mockery, Brienne and Podrick’s attack, Theon killing the man who downed Podrick. The episode page lists Theon I (323) for the flight, which orders it, as Theon’s show status of 51 / 323 does.',
    },
    '52:323': {
      source: EPISODE_52,
      note: 'Show: the North synopsis (GOT602): the guilt, the choice to go home rather than join the Watch, Brienne and Pod as better guardians, the tearful offer to go all the way to Castle Black, the horse, the embrace. The episode page lists A Ghost in Winterfell (318) for Theon’s certainty that Jon would kill him, and Theon I, Chapter 51 (323), for Theon telling Ramsay’s bride that she will be taken to Jon; the later one orders it (the page’s other Theon I listing, for the parting itself, is the sample chapter of The Winds of Winter). Theon’s show role “On his way home” moves to the same pair, 52 / 323.',
    },
    '53:284': {
      source: NORTH6_284,
      note: 'Books: Reek I (site 284), cached synopsis: the Frey boys in the cell, Reek’s terror of them, Kyra and the ruse, the lost fingers and toes, Ramsay with Arnolf Karstark and Hother Umber, Arnolf recognising Stark’s ward, the bath and the virgin bride. Oathbreaker (53) is the first season-6 episode to list Reek I, and every record the story links is open there, so it orders it.',
    },
    '53:292': {
      source: NORTH6_292,
      note: 'Books: Reek II (site 292), cached synopsis: the peace banner, the starving garrison, Ralf Kenning dying of a poisoned arrow and Theon’s mercy killing, Dagon Codd killed by Adrack Humble, the surrender and the stakes, the promotion to a dog, Roose’s arrival with the Freys and the bride, Theon recognising Jeyne Poole. No season-6 episode at which every record the story links is open lists Reek II, so the step rule 51 + ⌊10 × (292 − 272) ÷ 73⌋ = 53 orders it.',
    },
    '55:304': {
      source: NORTH6_304,
      note: 'Books: Reek III (site 304), cached synopsis: the severed head Theon cannot catch, Big Walder on the old man who called Ramsay Lord Snow, the feast, Roose’s reproach, the Karstarks’ trap for Stannis, the wedding moved to Winterfell, the ride to Barrow Hall, the first Reek, the rape, Theon presented by his name to Barbrey Dustin, the turncloak who died at Winterfell. No season-6 episode at which every record the story links is open lists Reek III, so the step rule 51 + ⌊10 × (304 − 272) ÷ 73⌋ = 55 orders it.',
    },
    '60:309': {
      source: NORTH6_309,
      note: 'Books: The Prince of Winterfell (site 309), cached synopsis: Jeyne preparing to wed as Arya, Theon’s reminder, Theon giving her away as Eddard’s ward, his name whispered in the godswood, the feast, Wyman pleased with the meal, Barbrey’s frank mistrust of Manderly, the Boltons and the maesters, Ramsay making Theon cut away her clothes and prepare her for bedding. The Winds of Winter (60) is the first season-6 episode to list The Prince of Winterfell, and every record the story links is open there, so it orders it.',
    },
    '56:313': {
      source: NORTH6_313,
      note: 'Books: The Turncloak (site 313), cached synopsis: the snowstorm, Theon as handmaid and the bruises, his advice to obey Ramsay, Rowan questioning him about the taking of Winterfell, his flight, the heart tree and the plea for strength, Barbrey asking the way to the crypts, the tears of Arya hurting the Boltons, the missing swords, then Brandon Stark preferring her. No season-6 episode at which every record the story links is open lists The Turncloak, so the step rule 51 + ⌊10 × (313 − 272) ÷ 73⌋ = 56 orders it.',
    },
    '51:318': {
      source: NORTH6_318,
      note: 'Books: A Ghost in Winterfell (site 318), cached synopsis: the storms, the Ryswell man found dead, Holly asking about the crypts and the women wanting out, the Frey squire dead in the snow, the Freys blaming Wyman Manderly, the fear in Roose’s eyes, Yellow Dick’s murder, Steelshanks bringing Theon to Roose, Theon seen where the deaths happened and judged too weak (by Lady Dustin and Roger Ryswell, who stay unnamed here), the horns, the washerwomen coming for him. Wyman’s record opens at episode 60, so he is named without a link. The Red Woman (51) is the first season-6 episode to list A Ghost in Winterfell, and every record the story links is open there, so it orders it.',
    },
    '51:chapter': {
      source: NORTH6_323,
      note: 'Books: Theon I (site 323), cached synopsis: Theon calling the escape madness and begging not to be taken alive, Hosteen announcing Little Walder’s death, the fight with the Manderly men, Abel playing for Roose, the bride fetched and disguised, Holly and Frenya killing the guards, Jeyne’s scream, Holly shot, the leap. The Red Woman (51) is the first season-6 episode to list Theon I, and every record the story links is open there, so it orders it.',
    },
    // Split from the show’s story at the same pair (#1979).
    '54:chapter': {
      source: NORTH6_334,
      note: 'Books: The Sacrifice (site 334), cached synopsis: the riders at the crofters’ village, Tycho Nestoris of the Iron Bank, two men of the Night’s Watch and seven ransomed ironmen, the road by Winterfell, Theon and Jeyne brought along, her frostbitten nose, Theon looking decades older, Asha failing to recognise him until he names himself. Book of the Stranger (54) is the first season-6 episode to list The Sacrifice, and every record the story links is open there, so it orders it.',
    },
    // The Riverlands and the Iron Islands (#1979).
    '54:episode': {
      source: EPISODE_54,
      note: 'Show: the Pyke synopsis (GOT604) and the Game of Thrones Wiki’s Theon Greyjoy page: home at Pyke, Balon’s death learned on arrival, Yara’s harsh welcome over the Dreadfort, Ramsay breaking him and the piece in the box, the weeping apologies, the accusation that he wants the crown, not knowing Balon was dead until he arrived, Yara deserving to rule and his help. The episode page lists The Sacrifice (334) for Theon back with his sister, which orders it, as Theon’s show role of 54 / 334 does.',
    },
    '55:298': {
      source: EPISODE_55,
      note: 'Show: the Iron Islands synopsis (GOT605) and the Theon Greyjoy page: the objection to a woman and to Theon’s return, Theon visibly nervous, warrior, reaver and ironborn, their queen, the cheers, Euron’s claim and his mockery of Theon’s defeats and maiming, the accusation and the admission, Euron away at sea while Yara led ships and men, Euron’s plan to marry Daenerys, the flight on the best ships while Euron is taken into the sea. The episode page lists The Drowned Man (245) for the kingsmoot, The Reaver (255) for Euron’s plan to marry Daenerys and The Wayward Bride (298) for Asha’s flight; the latest, The Wayward Bride (298), orders every kingsmoot story, as Theon’s and Yara’s show roles of 55 / 298 do.',
    },
    '57:328': {
      source: EPISODE_57,
      note: 'Show: the Free Cities synopsis (GOT607): the Iron Fleet in Volantis to hide and rest, the brothel, Theon despondent, the ale refused again and again, regaining his identity, justice against Euron, burned for his crimes, guilt put aside because she needs him, the ale drunk, the plan to sail the Iron Fleet to Meereen and ally with Daenerys before Euron. No transcript line is used. The episode page lists The Iron Suitor (328) for a Greyjoy stopping at Volantis, which orders it, as Theon’s show role of 57 is.',
    },
    '59:344': {
      source: EPISODE_59,
      note: 'Show: the Meereen synopsis (GOT609): Theon and Yara in the city, the fleet of a hundred manned ships for help against Euron and her claim, Tyrion wary of Theon for Winterfell and his crimes against the Starks, Theon having paid for what he has done, the condition of no more raiding, reaving, pillaging and rape, the pact sealed with Yara. No chapter of A Dance with Dragons is listed for 59, so 344 orders it, as Theon’s show role of 59 is.',
    },
  },
  'ramsay-snow': {
    '51:318': {
      source: EPISODE_51,
      note: 'Show: the North synopsis (GOT601) and the Game of Thrones Wiki’s Wolkan page: Myranda’s body, the memory of their first meeting, the question of burial or pyre, the hounds; Roose on Stannis’s army, the Lannister threat, the need for Sansa, Ramsay’s best men, the unborn brother as heir. The episode page lists A Ghost in Winterfell (318) for a servant of Ramsay’s found dead, which orders it. Wolkan’s record opens at chapter 344, so he stays unnamed.',
    },
    '52:344': {
      source: EPISODE_52,
      note: 'Show: the North synopsis (GOT602): the council on Sansa and Jon, Ramsay’s plan to storm Castle Black, Roose’s warning, Wolkan’s news of the birth, the firstborn, the stabbing, the false word of poison, Walda and the baby fed to the hounds. Harald Karstark is at the council but not yet named (his gate is 53), so the story leaves him out. No book chapter adapts the scene, so 344 orders it, as Ramsay’s show role of 52 / 344 does.',
    },
    '53:episode': {
      source: EPISODE_53,
      note: 'Show: the Winterfell synopsis (GOT603): the Smalljon’s arrival, the talk about their fathers, the denial of Roose’s murder, the refusal to bow over Robb’s betrayal, the gift of Osha and Rickon, Shaggydog’s head, the welcome home. The episode page lists Reek I (284) for Ramsay’s meeting with the Karstark and Umber leaders, which orders it.',
    },
    '54:341': {
      source: EPISODE_54,
      note: 'Show: the Winterfell and Wall synopses (GOT604): Osha’s worth, the seduction, the knife, Theon’s confession, the slashed throat; Ramsay’s letter at Castle Black, Rickon held, the demand for Sansa and the threats. The episode page lists Jon XIII (341) for the letter, which orders it.',
    },
    '59:344': {
      source: EPISODE_59,
      note: 'Show: the North synopsis (GOT609): the pardon offered for Sansa, the refused duel, Rickon’s game and death, the volleys into the melee, the shield wall, the Vale, the retreat, the giant at the gates, the shield and the beating, the kennels and the hounds. The giant is the books’ Wun Wun, whose record the show does not file, so he stays unnamed. No chapter of A Dance with Dragons adapts the battle, so 344 orders it, as Ramsay’s show death and role of 59 / 344 do.',
    },
    '53:chapter': {
      source: NORTH6_284,
      note: 'Books: Reek I (site 284), cached synopsis: the Frey boys bringing Reek, Ramsay with Arnolf Karstark and Hother Umber, the taunting, Arnolf recognising Stark’s ward, Reek’s view of a merciful master, the bath, the war and the virgin bride. Oathbreaker (53) is the first season-6 episode to list Reek I, and every record the story links is open there, so it orders it.',
    },
    '53:292': {
      source: NORTH6_292,
      note: 'Books: Reek II (site 292), cached synopsis: Theon sent under a peace banner, the surrender, the killing and the stakes, the reward, the wine, the promotion to a dog, Roose’s arrival with the Freys and the bride Theon knows as Jeyne Poole. No season-6 episode at which every record the story links is open lists Reek II, so the step rule 51 + ⌊10 × (292 − 272) ÷ 73⌋ = 53 orders it.',
    },
    '55:304': {
      source: NORTH6_304,
      note: 'Books: Reek III (site 304), cached synopsis: the return from the search for the Frey men, the severed head, Roose’s reproach about the cruel amusements and the northmen’s grudging acceptance, the anger at Ramsay’s talk of the sack of Winterfell, Stannis marching from the Wall, the wedding at Winterfell, Ramsay’s order to Theon to observe and report and keep silent. No season-6 episode at which every record the story links is open lists Reek III, so the step rule 51 + ⌊10 × (304 − 272) ÷ 73⌋ = 55 orders it.',
    },
    '60:309': {
      source: NORTH6_309,
      note: 'Books: The Prince of Winterfell (site 309), cached synopsis: the hard frost and Stannis’s coming, the wedding in the godswood, Theon giving the bride away, Abel and his six women arriving uninvited, the feast, the chambers in the Great Keep, the knife and the order to prepare her for bedding. The Winds of Winter (60) is the first season-6 episode to list The Prince of Winterfell, and every record the story links is open there, so it orders it.',
    },
    '51:323': {
      source: NORTH6_323,
      note: 'Books: Theon I (site 323), cached synopsis: Hosteen’s announcement, Big Walder blaming the Manderly men, Wyman’s insult and Hosteen’s attack, the fight, Luton of the Bastard’s Boys among the dead, Ramsay and Roose turning the anger on Stannis, the bride taken from her room, the leap. Wyman’s record opens at episode 60, so he is named without a link. The Red Woman (51) is the first season-6 episode to list Theon I, and every record the story links is open there, so it orders it.',
    },
    '52:341': {
      source: NORTH6_341,
      note: 'Books: Jon XIII (site 341), cached synopsis: Ramsay’s letter to Jon, the claim that Stannis died after a seven-day battle, Mance captured and his spearwives flayed, the bride wanted back, Theon, Melisandre, Val, Mance’s presumed son, Selyse and her daughter demanded, Jon’s decision to go to Winterfell himself and make Ramsay answer. Home (52) is the first season-6 episode to list Jon XIII, and every record the story links is open there, so it orders it.',
    },
  },
  'roose-bolton': {
    '51:344': {
      source: EPISODE_51,
      note: 'Show: the North synopsis (GOT601): Roose’s question about Stannis’s army, the Lannister army marching north, Winterfell and the Dreadfort, Sansa needed to rally the North, Ramsay’s best men, the subtle warning about the unborn brother. No book chapter adapts the scene, so 344 orders it.',
    },
    '52:344': {
      source: EPISODE_52,
      note: 'Show: the North synopsis (GOT602): Ramsay’s plan, Roose’s warning that the North would turn on them and that Ramsay would be discarded, Wolkan’s news, the promise to treat Ramsay as firstborn, the stabbing before Wolkan. No book chapter adapts it, so 344 orders it, as Roose’s show death of 52 / 344 does.',
    },
    '53:292': {
      source: NORTH6_292,
      note: 'Books: Reek II (site 292), cached synopsis: Roose as Lord of the Dreadfort and new Warden of the North, his arrival at Moat Cailin after the surrender, Hosteen and Aenys Frey recognised from Robb’s war, a fifth of the northmen home alive, the bride Theon recognises as Jeyne Poole. No season-6 episode at which every record the story links is open lists Reek II, so the step rule 51 + ⌊10 × (292 − 272) ÷ 73⌋ = 53 orders it.',
    },
    '55:304': {
      source: NORTH6_304,
      note: 'Books: Reek III (site 304), cached synopsis: the reproach, the Karstarks’ trap for Stannis, the wedding at Winterfell to draw the siege, the ride to Barrow Hall, the first Reek, the miller hanged and his wife taken, Domeric, the sons of his new wife whom Ramsay will likely kill, Theon presented to Barbrey Dustin. No season-6 episode at which every record the story links is open lists Reek III, so the step rule 51 + ⌊10 × (304 − 272) ÷ 73⌋ = 55 orders it.',
    },
    '56:313': {
      source: NORTH6_313,
      note: 'Books: The Turncloak (site 313), cached synopsis: the snowstorm, Roose on the northern gods and Stannis at the mercy of the weather, the cheer, the Freys silent, Abel’s song with its words switched to a northman, Theon’s fear, both Boltons laughing and the hall joining in. No season-6 episode at which every record the story links is open lists The Turncloak, so the step rule 51 + ⌊10 × (313 − 272) ÷ 73⌋ = 56 orders it.',
    },
    '51:318': {
      source: NORTH6_318,
      note: 'Books: A Ghost in Winterfell (site 318), cached synopsis: the host shut in by the storms, waiting for Stannis, scarce food, the deaths, Hosteen and Aenys blaming Wyman Manderly, the near duel, Roose doing nothing and the fear in his eyes, the stable collapse and the horses brought inside, Yellow Dick’s murder, Theon questioned and judged too weak by Lady Dustin and Roger Ryswell, who stay unnamed here. Wyman’s record opens at episode 60, so he is named without a link. The Red Woman (51) is the first season-6 episode to list A Ghost in Winterfell, and every record the story links is open there, so it orders it.',
    },
    '51:323': {
      source: NORTH6_323,
      note: 'Books: Theon I (site 323), cached synopsis: Hosteen’s announcement, Wyman’s insult, the sword and the wound, the fight between the Freys and the White Harbor men, Roose and Ramsay turning the anger on Stannis, Hosteen’s threat, Roose asking Abel for a song, the Freys leaving. Wyman’s record opens at episode 60, so he is named without a link. The Red Woman (51) is the first season-6 episode to list Theon I, and every record the story links is open there, so it orders it.',
    },
  },
  'jeyne-poole': {
    '53:292': {
      source: NORTH6_292,
      note: 'Books: Reek II (site 292), cached synopsis: the bride arriving with Roose and the Freys at Moat Cailin after the surrender, presented as Arya, Theon recognising Jeyne Poole, Sansa’s friend. No season-6 episode at which every record the story links is open lists Reek II, so the step rule 51 + ⌊10 × (292 − 272) ÷ 73⌋ = 53 orders it.',
    },
    '60:309': {
      source: NORTH6_309,
      note: 'Books: The Prince of Winterfell (site 309), cached synopsis: Jeyne preparing out of fear, Theon’s reminder to think of herself as Arya, Theon giving her away, the godswood, the feast, Ramsay’s chambers, the knife, the order to prepare the frightened girl. The Winds of Winter (60) is the first season-6 episode to list The Prince of Winterfell, and every record the story links is open there, so it orders it.',
    },
    '56:313': {
      source: NORTH6_313,
      note: 'Books: The Turncloak (site 313), cached synopsis: Jeyne locked in her room with guards, Theon as her handmaid seeing the bruises, his advice that Ramsay hurts only those who anger him, her tears and the name Theon, his correction to Reek, Barbrey asking him to get Ramsay to treat Arya better, the tears that harm the Boltons. No season-6 episode at which every record the story links is open lists The Turncloak, so the step rule 51 + ⌊10 × (313 − 272) ÷ 73⌋ = 56 orders it.',
    },
    '51:323': {
      source: NORTH6_323,
      note: 'Books: Theon I (site 323), cached synopsis: the fight in the hall, then Abel playing for Roose, Theon and the women at her room in the Great Keep, her fear of Ramsay’s trap, trained not to escape, Squirrel’s clothes, following Holly, the guards killed by Holly and Frenya, the scream, Holly shot, the leap. The Red Woman (51) is the first season-6 episode to list Theon I, and every record the story links is open there, so it orders it.',
    },
    '54:334': {
      source: NORTH6_334,
      note: 'Books: The Sacrifice (site 334), cached synopsis: the arrival at the crofters’ village, Tycho Nestoris, two men of the Night’s Watch and seven ironmen, the frostbitten nose, no one naming her, unclear whether they know she is not Arya, Asha failing to recognise Theon. Book of the Stranger (54) is the first season-6 episode to list The Sacrifice, and every record the story links is open there, so it orders it.',
    },
  },
  'walda-frey': {
    '52:344': {
      source: EPISODE_52,
      note: 'Show: the North synopsis (GOT602) and the Game of Thrones Wiki’s Wolkan page: the birth, Wolkan’s news, Roose stabbed for fear of the new heir, Walda and the baby sent for, Wolkan’s plea that she is resting, Ramsay’s glare, the hounds. No book chapter adapts it, so 344 orders it, as Walda’s show death of 52 / 344 does.',
    },
    '55:304': {
      source: WALDA_IAF,
      note: 'Books: the Ice and Fire Wiki’s Walda Frey (daughter of Merrett) page, citing Reek III: the journey north with Roose, meeting Ramsay and Theon after Moat Cailin, Roose’s fondness for his wife, the sons she may give him, Ramsay killing them, boy lords the bane of a house, Walda’s grief to come; and the cached synopsis of Reek III for the ride to Barrow Hall. No season-6 episode at which every record the story links is open lists Reek III, so the step rule 51 + ⌊10 × (304 − 272) ÷ 73⌋ = 55 orders it.',
    },
    '51:323': {
      source: WALDA_IAF,
      note: 'Books: the Ice and Fire Wiki’s Walda Frey (daughter of Merrett) page: the signs of pregnancy at Winterfell that Theon notes, the grief for Little Walder, fostered at Winterfell and found murdered; A Wiki of Ice and Fire’s cached Wylla Manderly page for the betrothal his death ends; and the cached synopsis of Theon I for Hosteen’s announcement and the fight. Wyman’s record opens at episode 60, so he is named without a link. Walda’s books role “expecting a child” sits at this pin. The Red Woman (51) is the first season-6 episode to list Theon I, and every record the story links is open there, so it orders it.',
    },
  },
  'big-walder-frey': {
    '53:284': {
      source: NORTH6_284,
      note: 'Books: Reek I (site 284), cached synopsis: the two Freys in the cell, Reek’s terror of the eight-year-olds, the prisoner brought to Ramsay, Arnolf Karstark and Hother Umber, Arnolf recognising Stark’s ward. Oathbreaker (53) is the first season-6 episode to list Reek I, and every record the story links is open there, so it orders it.',
    },
    '55:304': {
      source: NORTH6_304,
      note: 'Books: Reek III (site 304), cached synopsis: the return from the search for the Freys, the severed head, Theon sent to the horses, Big Walder following, without his cousin’s malice, the old man who called Ramsay Lord Snow. No season-6 episode at which every record the story links is open lists Reek III, so the step rule 51 + ⌊10 × (304 − 272) ÷ 73⌋ = 55 orders it.',
    },
    '51:323': {
      source: NORTH6_323,
      note: 'Books: Theon I (site 323), cached synopsis: Hosteen’s announcement, Big Walder blaming the Manderly men, the silver owed, the fight between the Freys and the White Harbor men, Roose and Ramsay turning the anger on Stannis. The Red Woman (51) is the first season-6 episode to list Theon I, and every record the story links is open there, so it orders it.',
    },
  },
  'little-walder-frey': {
    '53:284': {
      source: NORTH6_284,
      note: 'Books: Reek I (site 284), cached synopsis: the two Freys in the cell, Reek cowering before the eight-year-olds, the prisoner brought to Ramsay, the taunting before Arnolf Karstark and Hother Umber, Arnolf recognising Stark’s ward. Oathbreaker (53) is the first season-6 episode to list Reek I, and every record the story links is open there, so it orders it.',
    },
    '51:323': {
      source: NORTH6_323,
      note: 'Books: Theon I (site 323), cached synopsis: Little Walder’s death, Hosteen’s announcement, Big Walder blaming the Manderly men and the silver owed, Wyman’s insult, Hosteen’s attack, the fight stopped by Roose and Ramsay. Wyman’s record opens at episode 60, so he is named without a link, as Little Walder’s books death of 50 / 323 is filed. The Red Woman (51) is the first season-6 episode to list Theon I, and every record the story links is open there, so it orders it.',
    },
  },
  'wyman-manderly': {
    '60:344': {
      source: EPISODE_60,
      note: 'Show: the Winterfell synopsis (GOT610): Lyanna’s reminder of the son murdered at the Red Wedding and the refused summons, Wyman’s answer that she speaks harshly but truly, the lost cause, the Red Wedding avenged, the White Wolf, the sword bared and the kneeling. The episode page lists Davos IV (301) for Wyman’s loyalty to the Starks, but the story links Lyanna, whose record opens at 344, so 344 orders it.',
    },
    '60:291': {
      source: NORTH6_291,
      note: 'Books: Davos III (site 291), cached synopsis: the Merman’s Court, Davos’s plea for Stannis, the Frey envoys with Wendel’s remains, their tale of Robb turned wolf, Davos’s doubt, Ser Jared’s challenge and Wyman preventing it, the granddaughter speaking out, Davos’s head called for and the Wolf’s Den. Wylla’s record opens at chapter 301, so she stays unnamed. Wyman’s books role “pledged to King Tommen” sits at this pin. The Winds of Winter (60) is the first episode listing Davos III at which every record the story links, and the owner, is open, so it orders it.',
    },
    '60:301': {
      source: NORTH6_301,
      note: 'Books: Davos IV (site 301), cached synopsis: the secret hallways to a room in the New Castle and the Freys above, the apology, the criminal executed in Davos’s place, Wylis held hostage, Wylla’s bravery, Wendel’s death called murder, Robett on Ramsay, Roose’s darker part in the Red Wedding, the fleet, silver and heavy horse, the one price of Rickon, Wex and the map. Wyman’s books role “secretly working against the Freys and the Boltons” sits at this pin. The Winds of Winter (60) is the first season-6 episode to list Davos IV, and every record the story links is open there, so it orders it.',
    },
    '60:318': {
      source: NORTH6_318,
      note: 'Books: A Ghost in Winterfell (site 318), cached synopsis: the host shut in Winterfell, the scarce food and the deaths, Hosteen and Aenys blaming Wyman for Rhaegar, Jared and Symond, the near duel, Barbrey Dustin and Roger Ryswell calming them, Roose doing nothing. Wyman’s record opens at episode 60, so the episode rule gives way to his gate. Neither a listing episode nor the step rule (57) reaches the owner’s episode gate, so the gate, 60, orders it.',
    },
    '60:323': {
      source: NORTH6_323,
      note: 'Books: Theon I (site 323), cached synopsis: Hosteen’s announcement, Big Walder blaming the Manderly men, Wyman’s insult, the cut under his chins and his collapse, his knights, six White Harbor men and two Freys dead, Roose and Ramsay turning the anger on Stannis, Hosteen’s threat. Wyman’s record opens at episode 60, so the episode rule gives way to his gate. Neither a listing episode nor the step rule (57) reaches the owner’s episode gate, so the gate, 60, orders it.',
    },
  },
  'robett-glover': {
    '57:291': {
      source: EPISODE_57,
      note: 'Show: the North synopsis (GOT607): the visit to Deepwood Motte, the frosty reception, Robb’s failure to come when the ironborn took the castle and held Robett’s wife and children, the fealty pledged, the respect for their father, the welcome outstayed. The episode page lists Davos III (291) for someone speaking ill of Robb, which orders it.',
    },
    '60:344': {
      source: EPISODE_60,
      note: 'Show: the Winterfell synopsis (GOT610): Lyanna’s reminder of the oath and the refused aid, Wyman kneeling first, Robett’s regret and plea for forgiveness, nothing to forgive, more fights to come, a thousand years behind House Stark, the sword bared and Jon hailed. The story links Lyanna, whose record opens at 344, so 344 orders it, as Robett’s show role of 60 / 344 does.',
    },
    '60:301': {
      source: NORTH6_301,
      note: 'Books: Davos IV (site 301), cached synopsis: Robett at the cell, the polite request, the secret hallways, the room in the New Castle and Wyman waiting, Theon captured and flayed, the women hunted with dogs, the evil in Ramsay’s blood sired from rape. Robett’s books role “in secret with Lord Wyman Manderly at White Harbor” sits at this pin. The Winds of Winter (60) is the first season-6 episode to list Davos IV, and every record the story links is open there, so it orders it.',
    },
  },
  'wex-pyke': {
    '60:301': {
      source: NORTH6_301,
      note: 'Books: Davos IV (site 301), cached synopsis: Wyman summoning Theon’s mute squire, Wex hidden in the godswood through the sack, Rodrik Cassel murdered by Ramsay, six survivors and two of Eddard’s sons, four north and two another way, the dagger thrown at the map. The Winds of Winter (60) is the first season-6 episode to list Davos IV, and every record the story links is open there, so it orders it.',
    },
  },
  'wylla-manderly': {
    '60:301': {
      source: WYLLA_AWOIAF,
      note: 'Books: A Wiki of Ice and Fire’s cached Wylla Manderly page, citing Davos III and Davos IV: the betrothal to Little Walder, the Merman’s Court, her agreement with Davos’s call for vengeance for Robb, the refusal to marry, the Manderlys’ promises to the Starks, her mother dragging her out, Wyman calling her brave after the faked execution. Her record opens at chapter 301, so her Davos III scene is told here. The Winds of Winter (60) is the first season-6 episode to list Davos IV, and every record the story links is open there, so it orders it.',
    },
  },
  'barbrey-dustin': {
    '55:304': {
      source: NORTH6_304,
      note: 'Books: Reek III (site 304), cached synopsis: Barbrey as Lady of Barrowton, her fondness for Domeric, Ramsay blamed for his death, the support Ramsay would cast aside, the one exception among the northmen, Theon presented at Barrow Hall as the true Lord of the Iron Islands, his fits, the question of madness and Roose’s answer. No season-6 episode at which every record the story links is open lists Reek III, so the step rule 51 + ⌊10 × (304 − 272) ÷ 73⌋ = 55 orders it.',
    },
    '60:309': {
      source: NORTH6_309,
      note: 'Books: The Prince of Winterfell (site 309), cached synopsis: the wedding, Theon giving the bride away, the feast with many northern guests, Barbrey’s frank talk with Theon and her mistrust of Manderly, the Boltons and the maesters of the Citadel. The Winds of Winter (60) is the first season-6 episode to list The Prince of Winterfell, and every record the story links is open there, so it orders it.',
    },
    '56:313': {
      source: NORTH6_313,
      note: 'Books: The Turncloak (site 313), cached synopsis: the way to the crypts, the plea for Arya, the northmen’s love of the Starks and the tears that harm the Boltons, Brandon preferring her to Catelyn, Lord Dustin’s death blamed on Ned, his burial in Dorne while Ned’s sister was brought home, Ned’s bones for her dogs, nothing repeated to the Boltons. No season-6 episode at which every record the story links is open lists The Turncloak, so the step rule 51 + ⌊10 × (313 − 272) ÷ 73⌋ = 56 orders it.',
    },
    '57:318': {
      source: NORTH6_318,
      note: 'Books: A Ghost in Winterfell (site 318), cached synopsis: Hosteen and Aenys blaming Wyman for their three kin, the near duel calmed by Barbrey and Roger Ryswell, Theon questioned by Roose and cleared by his weakness as Barbrey and Roger remark. Wyman’s record opens at episode 60, so he is named without a link. No season-6 episode at which every record the story links is open lists A Ghost in Winterfell, so the step rule 51 + ⌊10 × (318 − 272) ÷ 73⌋ = 57 orders it.',
    },
  },
  'arnolf-karstark': {
    '53:284': {
      source: NORTH6_284,
      note: 'Books: Reek I (site 284), cached synopsis: Arnolf with Ramsay and Hother Umber at the Dreadfort, the prisoner brought by the Frey boys, the taunting, Arnolf recognising Stark’s ward, the war Ramsay rides to. Oathbreaker (53) is the first season-6 episode to list Reek I, and every record the story links is open there, so it orders it.',
    },
    '55:304': {
      source: NORTH6_304,
      note: 'Books: Reek III (site 304), cached synopsis: Stannis marching from the Wall, not towards the Dreadfort trap the Karstarks baited, the double-cross, the wedding moved to Winterfell to draw the clansmen, Arnolf to turn on Stannis at the siege. Arnolf’s books role at this pin. No season-6 episode at which every record the story links is open lists Reek III, so the step rule 51 + ⌊10 × (304 − 272) ÷ 73⌋ = 55 orders it.',
    },
    '54:334': {
      source: NORTH6_334,
      note: 'Books: The Sacrifice (site 334), cached synopsis: Arnolf’s men joining eight days past, the castellan of Karhold returning with Stannis and Richard Horpe, the four days on the tower roof by the fire, the rumour that Arnolf may hold Winterfell, the sacrifice of the four cannibals authorised and watched. Arnolf’s books role at this pin. Book of the Stranger (54) is the first season-6 episode to list The Sacrifice, and every record the story links is open there, so it orders it.',
    },
  },
  'asha-greyjoy': {
    '52:298': {
      source: NORTH6_298,
      note: 'Books: The Wayward Bride (site 298), cached synopsis: the news of Moat Cailin, Ramsay’s letter in ironborn blood with Theon’s skin, Stannis’s earlier request for homage, the marriage Euron arranged, the Flint men on the wall and the three thousand coming, the flight towards the ships, the northmen in shrubs and branches, the loss of Qarl and the axe. Euron’s record opens at episode 55, so he is named without a link. Home (52) is the first season-6 episode to list The Wayward Bride, and every record the story links is open there, so it orders it.',
    },
    '57:314': {
      source: NORTH6_314,
      note: 'Books: The King’s Prize (site 314), cached synopsis: the knee bent at Deepwood Motte, the ironborn spared and imprisoned there, the chains at the back of the baggage train, the march on Winterfell, Robert’s name angering Stannis, the snowstorms, thirty days and Winterfell not reached, the crofters’ village, the starvation, Stannis gaunt. Asha’s books capture and role sit at this pin. The Broken Man (57) is the first season-6 episode to list The King’s Prize, and every record the story links is open there, so it orders it.',
    },
    // Split from the show’s story at the same pair (#1979).
    '54:chapter': {
      source: NORTH6_334,
      note: 'Books: The Sacrifice (site 334), cached synopsis: the camp between the lakes, the nineteen days of snow, the four Peasebury men eating a dead man, the queen’s men’s sacrifice authorised by Stannis, Arnolf’s men in the camp, the riders from Winterfell, the aged man Asha fails to recognise until Theon reveals himself. Book of the Stranger (54) is the first season-6 episode to list The Sacrifice, and every record the story links is open there, so it orders it.',
    },
    // The Riverlands and the Iron Islands (#1979).
    '52:227': {
      source: EPISODE_52,
      note: 'Show: the Iron Islands synopsis (GOT602) and the Game of Thrones Wiki’s Yara Greyjoy page: the letter on Deepwood Motte retaken and its ironborn killed, the two older brothers lost in the earlier rebellion, the men wasted on Theon, the threat of another heir, Balon thrown from the bridge, the funeral, the vow on her father’s throne to feed the killer to the sharks alive, the priest (Aeron, named only at 55) telling her the throne is not hers yet and the kingsmoot chooses, Balon’s wish that she rule, the law that is not his to make. The episode page lists The Prophet (227) for the kingsmoot the priest announces, The Drowned Man (245) for Yara’s case against the war and The Wayward Bride (298) for Deepwood Motte retaken; The Prophet (227) orders it, with Yara’s show role of 52 / 227 and the group’s show cards of 52 (#2436).',
    },
    '54:episode': {
      source: EPISODE_54,
      note: 'Show: the Pyke synopsis (GOT604) and the Yara Greyjoy page: Theon home and learning of Balon’s death, Yara angry that he would not leave the Dreadfort with her and the men lost, Ramsay breaking him and the piece sent in a box, the tearful apologies she will not hear, the suspicion that he wants the crown, his support for her claim. The episode page lists The Sacrifice (334) for Theon back with his sister, which orders it, as Theon’s show role of 54 / 334 does.',
    },
    '55:298': {
      source: EPISODE_55,
      note: 'Show: the Iron Islands synopsis (GOT605) and the Yara Greyjoy page: Yara first to claim, the lesson for the mainland, the man objecting to a woman and to Theon’s return, Theon’s speech, the cheers, Euron’s arrival and claim, the accusation and his admission, Theon on Euron’s absence, Yara’s great fleet, Euron’s fleet to marry Daenerys, his election, the flight with much of the Iron Fleet. The kingsmoot names no place in the show, so the story names none. The episode page lists The Drowned Man (245) for the kingsmoot, The Reaver (255) for Euron’s plan to marry Daenerys and The Wayward Bride (298) for Asha’s flight; the latest, The Wayward Bride (298), orders every kingsmoot story, as Theon’s and Yara’s show roles of 55 / 298 do.',
    },
    '57:328': {
      source: EPISODE_57,
      note: 'Show: the Free Cities synopsis (GOT607): the Iron Fleet in Volantis, the brothel, Theon refusing the ale, justice and the Iron Islands retaken from Euron, burned for his crimes, guilt set aside, the ale drunk, Meereen and the alliance before Euron, the prostitute she leaves with. The episode page lists The Iron Suitor (328), which orders it, as her show role of 57 is.',
    },
    '59:344': {
      source: EPISODE_59,
      note: 'Show: the Meereen synopsis (GOT609): the hundred manned ships, help against Euron and support for her claim, the condition, Yara balking, Aerys, Tywin and Balon leaving the world worse than they found it, an alliance to leave it better, Yara swayed, the pact sealed. No chapter of A Dance with Dragons is listed for 59, so 344 orders it, as her show role of 59 is.',
    },
  },
  'stannis-baratheon': {
    '51:275': {
      source: NORTH6_275,
      note: 'Books: Jon I (site 275), cached synopsis: the King’s Tower, the rejections from the northern lords and the latest from Bear Island, only the Karstarks declared, the gold for Salladhor Saan, White Harbor suggested and its lord dismissed, Mance to burn as a deserter, Gilly sent south, the castles refused and the Watch’s officers offered, the grumbling. The writer of the Bear Island letter is a show-only record, so she stays unnamed. No season-6 episode at which every record the story links is open lists Jon I, so the step rule 51 + ⌊10 × (275 − 272) ÷ 73⌋ = 51 orders it.',
    },
    '51:279': {
      source: NORTH6_279,
      note: 'Books: Jon II (site 279), cached synopsis: Greyguard given to Slynt, the curse and the refusal, the second refusal and the mockery before Jon’s men and Stannis’s, Slynt dragged out and beheaded by Jon with Longclaw, Stannis watching from the King’s Tower steps and nodding. No season-6 episode at which every record the story links is open lists Jon II, so the step rule 51 + ⌊10 × (279 − 272) ÷ 73⌋ = 51 orders it.',
    },
    '52:282': {
      source: NORTH6_282,
      note: 'Books: Jon III (site 282), cached synopsis: Jon’s pleas, Mance burned in the weirwood cage, Melisandre proclaiming Stannis the true king and Azor Ahai reborn, Lightbringer’s blinding light, food, land and justice promised, the gates opened, the wildlings kneeling, the light without heat. No season-6 episode at which every record the story links is open lists Jon III, so the step rule 51 + ⌊10 × (282 − 272) ÷ 73⌋ = 52 orders it.',
    },
    '53:289': {
      source: NORTH6_289,
      note: 'Books: Jon IV (site 289), cached synopsis: the Lord of Bones handed to Jon, the plan to attack the Dreadfort urged by Arnolf, Jon’s three reasons, Winterfell offered again and refused, Arnolf to have it, the Karstarks who abandoned Robb, the mountain clans and Deepwood Motte, Stannis’s agreement. No season-6 episode at which every record the story links is open lists Jon IV, so the step rule 51 + ⌊10 × (289 − 272) ÷ 73⌋ = 53 orders it.',
    },
    '55:307': {
      source: NORTH6_307,
      note: 'Books: Jon VII (site 307), cached synopsis: Stannis’s letter to Jon, Deepwood Motte taken, the clans and houses won on the way including survivors of the battle at Winterfell, five thousand men and growing, Ramsay to marry Arya at Winterfell, the promise to save her, the help of Arnolf Karstark and Mors Umber. Mors Umber has no record, so he is named without a link. The Door (55) is the first season-6 episode to list Jon VII, and every record the story links is open there, so it orders it.',
    },
    '57:314': {
      source: NORTH6_314,
      note: 'Books: The King’s Prize (site 314), cached synopsis: Deepwood Motte, the ironborn spared and imprisoned, Asha in chains as a sign of strength, Robert’s name angering him, the snow slowing the southern men, the queen’s men’s talk of sacrifice, the refusal to listen or to camp, thirty days, the crofters’ village, the starvation, Stannis gaunt. The Broken Man (57) is the first season-6 episode to list The King’s Prize, and every record the story links is open there, so it orders it.',
    },
    '54:334': {
      source: NORTH6_334,
      note: 'Books: The Sacrifice (site 334), cached synopsis: the nineteen days stranded three days from Winterfell, the dying horses, the four cannibals, the four days on the tower roof since Bryen Farring died of cold, the return with Arnolf, the sacrifice authorised and watched, Tycho’s riders bringing Theon and Jeyne. Book of the Stranger (54) is the first season-6 episode to list The Sacrifice, and every record the story links is open there, so it orders it.',
    },
  },
  'sansa-stark': {
    '51:323': {
      source: EPISODE_51,
      note: 'Show: the North synopsis (GOT601): the flight through the woods, the river crossing, Theon keeping her warm and trying to lead the dogs away, the Bolton men finding them, Brienne and Podrick’s arrival, the kills by Brienne, Podrick and Theon, Sansa accepting Brienne’s service. The episode page lists Theon I (323) for the flight from Winterfell with Ramsay’s men in pursuit until help comes, which orders it.',
    },
    '52:323': {
      source: EPISODE_52,
      note: 'Show: the North synopsis (GOT602): Brienne’s account of Arya, Sansa’s reluctance about Ramsay and her admission about Brienne’s help, Theon’s guilt and his choice to go home, Brienne and Pod to look after her, Castle Black, the horse and the embrace. The episode page lists A Ghost in Winterfell (318) for Theon’s certainty that Jon would kill him, and Theon I, Chapter 51 (323), for Theon telling Ramsay’s bride that she will be taken to Jon; the later one orders the parting (the page’s other Theon I listing, for the parting itself, is the sample chapter of The Winds of Winter).',
    },
    '54:341': {
      source: EPISODE_54,
      note: 'Show: the Wall synopsis (GOT604): the arrival with Brienne and Podrick, the reunion, the talk of childhood, the proposal to retake Winterfell and Jon done with fighting, Ramsay’s letter and its threats, Sansa’s insistence on Ned’s son, Jon’s decision. The episode page lists Jon XIII (341) for the letter, which orders it.',
    },
    '55:307': {
      source: EPISODE_55,
      note: 'Show: the Wall synopsis (GOT605): the Baelish message, the meeting in Mole’s Town with Brienne, the confrontation, the Vale at Moat Cailin, the refusal, Brynden at Riverrun as Petyr leaves; the war council, the Karstarks and Umbers, the North remembers, the raven she claims, Brienne and Podrick sent, the new cloak. The episode page lists Jon VII (307) for the northern houses of the council, which orders it.',
    },
    '57:344': {
      source: EPISODE_57,
      note: 'Show: the North synopsis (GOT607): the wildling elders won with Tormund’s help, Bear Island, Lyanna’s scorn for a bastard and a twice-married girl, Davos’s plea and the sixty-two men, Robett Glover’s frosty reception at Deepwood Motte over Robb, the few houses won, Jon set on attacking, Sansa’s letter. Lyanna’s record opens at 344, so 344 orders it.',
    },
    '59:344': {
      source: EPISODE_59,
      note: 'Show: the North synopsis (GOT609): the parley and the refusal, the reproach about attacking early, the warning, no one can keep anyone safe, the arrival with Littlefinger and the Vale, the kennels, Ramsay’s name forgotten, the starving hounds. The episode page lists Theon I for Sansa’s warning only as the sample chapter of The Winds of Winter, and no chapter of A Dance with Dragons for the story, so 344 orders it, as Sansa’s show role of 59 / 344 does.',
    },
    '60:344': {
      source: EPISODE_60,
      note: 'Show: the Winterfell synopsis (GOT610): the master bedroom offered, the Lady of Winterfell, the apology about the Vale, no trust in Littlefinger, trust each other, the white raven; the godswood and the Iron Throne, the trueborn daughter or the bastard, Sansa walking on. The story leaves out the great hall, which the episode page gives to Davos III and Davos IV; no chapter of A Dance with Dragons is listed for its scenes, so 344 orders it.',
    },
  },
  'brienne-of-tarth': {
    '51:323': {
      source: EPISODE_51,
      note: 'Show: the North synopsis (GOT601): Brienne and Podrick’s arrival as the Bolton men take Sansa and Theon, Brienne killing most of them, Podrick’s kill with the techniques she taught him, Theon killing the man who downed Podrick, Sansa accepting Brienne’s service. The episode page lists Theon I (323) for the flight, which orders it.',
    },
    '52:323': {
      source: EPISODE_52,
      note: 'Show: the North synopsis (GOT602): Brienne’s account of Arya, Sansa’s reluctance and admission, Theon’s departure, Brienne and Pod as her guardians, the horse and the embrace. The episode page lists Theon I, Chapter 51 (323), for Theon telling Ramsay’s bride that she will be taken to Jon, which orders the parting (the page’s other Theon I listing, for the parting itself, is the sample chapter of The Winds of Winter).',
    },
    '54:344': {
      source: EPISODE_54,
      note: 'Show: the Wall synopsis (GOT604): the ride into Castle Black, the reunion, the interrupted talk, the recognition of Stannis’s former entourage, the grudge for Renly, the execution of Stannis over the blood magic. No book chapter adapts the scene, so 344 orders it.',
    },
    '55:307': {
      source: EPISODE_55,
      note: 'Show: the Wall synopsis (GOT605): Mole’s Town with Sansa and the threat, the war council and who attends, Brynden at Riverrun, Brienne and Podrick sent for his help. The episode page lists Jon VII (307) for the council, which orders it. Brienne’s show role “sent to Riverrun” moves to the same pair, 55 / 307.',
    },
    // The Riverlands and the Iron Islands (#1979).
    '58:344': {
      source: EPISODE_58,
      note: 'Show: the Riverlands synopsis (GOT608) and the Game of Thrones Wiki’s Brienne of Tarth page: Sansa’s letter for Brynden, Riverrun besieged, the Lannister riders, Jaime in the tent, safe passage if the castle yields by nightfall, Oathkeeper offered back and hers to keep, her oath to fight him if she fails, Brynden’s refusal, word sent to Sansa through Podrick, Edmure yielding, the boat, her plea that Brynden come with them, his staying behind, the waves. The episode page lists Jaime VI (264) for the terms put to Edmure, Jaime VII (270) for the surrender and Jaime I of A Dance with Dragons (320) for Brienne and Jaime together. Brienne’s show role of 58 / 344 (leaving Riverrun without the Tullys) orders it.',
    },
    '58:320': {
      source: RIVER6_320,
      note: 'Books: Jaime I (site 320), cached synopsis: Jaime riding from Raventree Hall with the Blackwood hostage (Hoster, pending, so unnamed) to Pennytree and its ancient oak with pennies nailed to it, Brienne finding them, her face bandaged, with Oathkeeper, Sansa found, Jaime to come alone or the Hound will kill the girl. How Brienne left the outlaws of 268 is not told, and the story says nothing of it. No One (58) is the first season-6 episode to list Jaime I, so it orders it, as Brienne’s books role and status of 58 / 320 do.',
    },
  },
  'podrick-payne': {
    '51:323': {
      source: EPISODE_51,
      note: 'Show: the North synopsis (GOT601): Podrick using the techniques Brienne taught him, his kill, holding his own before being knocked down, Theon killing his attacker, Sansa accepting Brienne’s service. The episode page lists Theon I (323) for the flight, which orders it.',
    },
    '55:307': {
      source: EPISODE_55,
      note: 'Show: the Wall synopsis (GOT605): the war council and who attends, the Karstarks and Umbers for Ramsay, the minor houses, Brynden at Riverrun, Brienne and Podrick tasked. The episode page lists Jon VII (307) for the council, which orders it.',
    },
    // The Riverlands and the Iron Islands (#1979).
    '58:344': {
      source: EPISODE_58,
      note: 'Show: the Riverlands synopsis (GOT608) and the Game of Thrones Wiki’s Podrick Payne page: with Brienne and Sansa’s letter, the headlock from behind, Bronn surprised he is alive and still a squire, the teasing, Podrick saying that Brienne has been teaching him to fight, the test, the slap and the correction, the dirty-fighting lesson, into the castle with Brienne, word to Sansa, the boat. The episode page lists Jaime VI (264) for the terms put to Edmure, Jaime VII (270) for the surrender and Jaime I of A Dance with Dragons (320) for Brienne and Jaime together. Brienne’s show role of 58 / 344 orders it, as for her own story.',
    },
  },
  'wolkan': {
    '51:344': {
      source: EPISODE_51,
      note: 'Show: the North synopsis (GOT601) and the Game of Thrones Wiki’s Wolkan page: Ramsay’s memory of Myranda, who did not fear him as the maester did, the question of burial or pyre, the hounds. The scene is the one the episode page gives to A Ghost in Winterfell (318), but Wolkan’s record opens at 344, so 344 orders it.',
    },
    '52:344': {
      source: EPISODE_52,
      note: 'Show: the North synopsis (GOT602) and the Game of Thrones Wiki’s Wolkan page: the news of the birth, the murder witnessed, the false word of poison sent to the northern houses, Walda said to be resting as a plea, the glare. No book chapter adapts it, so 344 orders it.',
    },
  },
  'smalljon-umber': {
    '53:284': {
      source: EPISODE_53,
      note: 'Show: the Winterfell synopsis (GOT603): the Umbers’ journey to Winterfell, the talk about fathers and the Greatjon’s death, the disbelief about Roose, the refusal to bow, the gift and the direwolf’s head. The episode page lists Reek I (284) for the meeting, which orders it.',
    },
    '59:344': {
      source: EPISODE_59,
      note: 'Show: the North synopsis (GOT609): Shaggydog’s head thrown at the parley, the attack across the mound of corpses, the distraction at the Vale’s arrival, Tormund’s bite and dagger. No chapter of A Dance with Dragons adapts it, so 344 orders it, as the Smalljon’s show role of 59 / 344 does.',
    },
  },
  'rickon-stark': {
    '53:284': {
      source: EPISODE_53,
      note: 'Show: the Winterfell synopsis (GOT603): the two hooded figures, their unease, the proof asked, Shaggydog’s head, Rickon’s dismay, the welcome home. The episode page lists Reek I (284) for the meeting, which orders it; Rickon’s show status (captured, 53 / 344) stays where #1949 filed it (owner check).',
    },
    '59:344': {
      source: EPISODE_59,
      note: 'Show: the North synopsis (GOT609): Rickon brought out, the knife, the bonds cut, the game and its rule, the arrows, Jon’s ride, the arrow in the back, the burial beside Ned. No chapter of A Dance with Dragons adapts it, so 344 orders it, as Rickon’s show death does.',
    },
  },
  'osha': {
    '53:284': {
      source: EPISODE_53,
      note: 'Show: the Winterfell synopsis (GOT603): Osha as the first hooded figure, the gift to Ramsay, the unease, Shaggydog’s head as proof. The episode page lists Reek I (284) for the meeting, which orders it; Osha’s show status and role (53 / 344) stay where #1949 filed them (owner check).',
    },
    '54:344': {
      source: EPISODE_54,
      note: 'Show: the Winterfell synopsis (GOT604): Osha brought before Ramsay, Rickon’s worth and hers, the denunciation of the Starks, the seduction and the apple knife, Theon’s confession of her ruse, the slashed throat, the apple. The episode page lists only Bran VI of A Clash of Kings for the false offer of service, and no chapter of A Dance with Dragons, so 344 orders it, as Osha’s show death does.',
    },
  },
  'shaggydog': {
    '53:284': {
      source: EPISODE_53,
      note: 'Show: the Winterfell synopsis (GOT603): the gift, the proof asked, the severed head, Rickon’s dismay. The episode page lists Reek I (284) for the meeting, which orders it; Shaggydog’s show death (53 / 344) stays where it was filed.',
    },
  },
  'harald-karstark': {
    '53:344': {
      source: SHOW_HARALD,
      note: 'Show: the Game of Thrones Wiki’s Harald Karstark page (GOT603): the meeting with the Smalljon, the Umbers’ loyalty to the Starks, the Karstarks’ shared blood, the doubt about the wildlings, the quip about young boys. Harald’s record opens at 344, so 344 orders it.',
    },
    '59:344': {
      source: SHOW_HARALD,
      note: 'Show: the Game of Thrones Wiki’s Harald Karstark page (GOT609) and the North synopsis: the parley and the return, the charge against Jon, the Stark cavalry head on, Ramsay’s archers firing on their own men, Harald killed. His record opens at 344, so 344 orders it, as his show death and role of 59 / 344 do.',
    },
  },
  'petyr-baelish': {
    '54:344': {
      source: EPISODE_54,
      note: 'Show: the Runestone synopsis (GOT604): the falcon, Royce’s reminder of the Fingers and of Sansa’s marriage, the Bolton ambush claimed, the accusation, Robin’s judgment and the Moon Door, the pardon on Petyr’s advice, the Vale’s muster. The episode page lists only Alayne II of A Feast for Crows for Petyr’s designs on Winterfell, and no chapter of A Dance with Dragons, so 344 orders it.',
    },
    '55:344': {
      source: EPISODE_55,
      note: 'Show: the Wall synopsis (GOT605): the message with the Baelish sigil, Mole’s Town, Sansa’s fury, the deflection to the Vale at Moat Cailin and the claim of ignorance, the wedding night, the silent horror and apology, the threat of Brienne, the dismissal, Brynden at Riverrun, the half-brother. The episode page lists only Sansa I of A Feast for Crows for the news of Riverrun, and no chapter of A Dance with Dragons, so 344 orders it.',
    },
    '59:344': {
      source: EPISODE_59,
      note: 'Show: the North synopsis (GOT609): the horn, the arrival with Sansa and the Vale under the Arryn banners, the Bolton soldiers cut down from behind, the encirclement broken, the Smalljon distracted and killed, Ramsay’s retreat. No chapter of A Dance with Dragons adapts it, so 344 orders it.',
    },
    '60:344': {
      source: EPISODE_60,
      note: 'Show: the Winterfell synopsis (GOT610): the godswood, the Iron Throne with Sansa at his side, the kiss stopped, House Stark declared for, the other houses before, the trueborn daughter or the motherless bastard, Sansa walking on without looking at him. No chapter of A Dance with Dragons is listed for the godswood, so 344 orders it.',
    },
  },
  'robin-arryn': {
    '54:344': {
      source: EPISODE_54,
      note: 'Show: the Runestone synopsis (GOT604): the archery with Royce, as poor as at swords, the falcon, the accusation, Robin’s judgment, the Moon Door, the knights mustering themselves, Royce’s oath and pardon, the Vale’s march north. No chapter of A Dance with Dragons is listed for it, so 344 orders it.',
    },
  },
  'yohn-royce': {
    '54:344': {
      source: SHOW_YOHN,
      note: 'Show: the Runestone synopsis (GOT604) and the Game of Thrones Wiki’s Yohn Royce page: the archery, the outrage over Sansa’s marriage, the claimed ambush and the route only Royce knew, the Moon Door, the realisation, the oath, the command of the Vale’s armies. No chapter of A Dance with Dragons is listed for it, so 344 orders it.',
    },
    '60:344': {
      source: SHOW_YOHN,
      note: 'Show: the Winterfell synopsis (GOT610) and the Game of Thrones Wiki’s Yohn Royce page: Royce against the wildling invaders, Tormund’s answer that they were invited, not by Royce, the pledges of Lyanna, Wyman and Robett, the lords of the Vale hailing Jon. The story links Lyanna, whose record opens at 344, so 344 orders it.',
    },
  },
  'lyanna-mormont': {
    '57:344': {
      source: EPISODE_57,
      note: 'Show: the North synopsis (GOT607) and the Game of Thrones Wiki’s Lyanna Mormont page: the small talk about Maege and Jeor, House Stark dead, her men for Bear Island, the bastard and the twice-married girl, Davos’s background and the war of the living and the dead, the sixty-two men worth ten each. Her record opens at 344, so 344 orders it.',
    },
    '60:344': {
      source: EPISODE_60,
      note: 'Show: the Winterfell synopsis (GOT610) and the Game of Thrones Wiki’s Lyanna Mormont page: the bickering, Lyanna calling out the Manderlys, the Glovers and the Cerwyns, no king but the King in the North whose name is Stark, Ned’s blood, the first to proclaim Jon, her cheer. Her record opens at 344, so 344 orders it.',
    },
  },
  'balon-greyjoy': {
    '52:227': {
      source: EPISODE_52,
      note: 'Show: the Iron Islands synopsis (GOT602) and the Game of Thrones Wiki’s Euron Greyjoy page: the stormy night, the letter on Deepwood Motte as the last stronghold, Yara’s case that the ironborn cannot hold castles so far from the sea against the mainland, Balon blaming her for the men lost to free Theon and threatening another heir, the rope bridge between two towers, the younger brother Balon thought dead (named only at 55, so unnamed here), Balon old and ruling too long, Balon’s knife and the fall. The episode page lists The Prophet (227) for the kingsmoot the priest announces, The Drowned Man (245) for Yara’s case against the war and The Wayward Bride (298) for Deepwood Motte retaken; The Prophet (227) orders it, with Yara’s show role of 52 / 227 and the group’s show cards of 52 (#2436).',
    },
  },
  'euron-greyjoy': {
    '55:298': {
      source: EPISODE_55,
      note: 'Show, his first show story at his show gate: the Iron Islands synopsis (GOT605) and the Game of Thrones Wiki’s Euron Greyjoy page: the rope bridge of 52 (told here, where his name is first said), the arrival as Yara is about to be chosen, the mockery of Theon’s defeats and castration, the murder admitted before the captains, Balon’s unwinnable wars, the regret at not killing him sooner, Slaver’s Bay, Daenerys, her army and dragons, his election, Aeron drowning him and crowning him once revived, the flight discovered, the thousand ships. The crown is the driftwood one of the page. The episode page lists The Drowned Man (245) for the kingsmoot, The Reaver (255) for Euron’s plan to marry Daenerys and The Wayward Bride (298) for Asha’s flight; the latest, The Wayward Bride (298), orders every kingsmoot story, as Theon’s and Yara’s show roles of 55 / 298 do. His show cards of 55 are ordered at 245 (#2436); a show story’s chapter only orders it.',
    },
  },
  'aeron-greyjoy': {
    '55:298': {
      source: EPISODE_55,
      note: 'Show, his first show story at his show gate: the Iron Islands synopsis (GOT605) and the Game of Thrones Wiki’s Aeron Greyjoy page: the funeral of 52 and his answer to Yara (told here, where his name is first said), the kingsmoot he hosts without a claim, Euron chosen, the drowning with a prayer, the revival, the driftwood crown, Aeron the first to point out that Yara and Theon have fled in the islands’ best ships. The episode page lists The Drowned Man (245) for the kingsmoot, The Reaver (255) for Euron’s plan to marry Daenerys and The Wayward Bride (298) for Asha’s flight; the latest, The Wayward Bride (298), orders every kingsmoot story, as Theon’s and Yara’s show roles of 55 / 298 do. His show cards of 55 are ordered at 245 (#2436); a show story’s chapter only orders it.',
    },
  },
  'walder-frey': {
    '56:344': {
      source: EPISODE_56,
      note: 'Show: the Twins synopsis (GOT606) and the Game of Thrones Wiki’s Walder Frey page: Riverrun retaken by Brynden, the Mallisters and the Blackwoods risen, the Brotherhood rallying the smallfolk and raiding supply lines and camps, the sons blamed for the Blackfish’s escape from the Red Wedding, the refusal to be humiliated, Edmure the trump card, brought into the hall, cheer up, going home. Lothar and Walder Rivers open at 60, so they are “two of his sons” here. The episode page lists only Tyrion VIII and Jaime III of earlier books for the Freys marching on Riverrun and Jaime sent there, not for the hall of the Twins, so 344 orders it, as the show cards of 56 / 344 do.',
    },
    '60:344': {
      source: EPISODE_60,
      note: 'Show: the Twins synopsis (GOT610) and the Walder Frey page: the feast for Riverrun, the gloating, the two kingslayers, Jaime insulted, the Lannisters feared and the Freys not, why the Lannisters need the Freys, Walder speechless, the unknown serving girl, the sons late, the pie, the face removed, Arya, the throat cut. The page lists the Epilogue (344) for the Freys killed by a vengeful Stark, which orders it, with Walder’s show status of 60 / 344.',
    },
  },
  'edmure-tully': {
    '56:344': {
      source: EPISODE_56,
      note: 'Show: the Twins synopsis (GOT606) and the Game of Thrones Wiki’s Edmure Tully page: a prisoner since the Red Wedding, the dishevelled Edmure brought up from the dungeons in chains into the hall, to be used against the Blackfish, handed to the sons (unnamed until 60), the jibe that he is going home. The episode page lists only Tyrion VIII and Jaime III of earlier books for the Freys marching on Riverrun and Jaime sent there, not for the hall of the Twins, so 344 orders it, as the show cards of 56 / 344 do.',
    },
    '57:259': {
      source: EPISODE_57,
      note: 'Show: the Riverlands synopsis (GOT607) and the Edmure Tully page: the scaffold and the noose, the Blackfish silent, the knife at his throat, Brynden daring them as Edmure is too valuable, Jaime’s arrival with a Lannister host, the rebuke for threats not carried out, Jaime in command, Edmure to be bathed and fed. The episode page lists Jaime V of A Feast for Crows (259) for Jaime’s arrival at the noose and Jaime VI (264) for the parley; Jaime V (259) orders it, with the show roles and cards of 57 / 259 (#1990, #2436).',
    },
    '58:episode': {
      source: EPISODE_58,
      note: 'Show: the Riverlands synopsis (GOT608) and the Edmure Tully page: Jaime and his captive, the son Roslin has borne, the comfortable captivity at Casterly Rock, the boy trained and given a keep, years in a Frey cell and the son never seen, Edmure’s scorn and how Jaime lives with himself, every Tully for Cersei, the catapult, Edmure at the gates as their lord against Brynden’s orders, the surrender, the gates lowered and the uncle to be seized. The episode page lists Jaime VI (264) for the terms put to Edmure, Jaime VII (270) for the surrender and Jaime I of A Dance with Dragons (320) for Brienne and Jaime together. Edmure’s show role of 58 / 270 (has yielded Riverrun) orders it.',
    },
  },
  'brynden-tully': {
    '57:episode': {
      source: EPISODE_57,
      note: 'Show: the Riverlands synopsis (GOT607) and the Game of Thrones Wiki’s Brynden Tully and Jaime Lannister pages: Edmure with a noose before the walls, the bluff called, Jaime’s arrival and command, the parley, the vow to Catelyn and her two daughters, the home he will die in, two years of food, thousands of Lannister dead, whether Jaime has two years. The episode page lists Jaime V of A Feast for Crows (259) for Jaime’s arrival at the noose and Jaime VI (264) for the parley; Jaime V (259) orders it, with the show roles and cards of 57 / 259 (#1990, #2436).',
    },
    '58:episode': {
      source: EPISODE_58,
      note: 'Show: the Riverlands synopsis (GOT608) and the Brynden Tully page: Brienne and Podrick with Sansa’s letter, his sympathy and refusal, Edmure sent by Jaime at the gates demanding entry as Lord of Riverrun, Brynden’s order to keep him out, the men obeying Edmure, the surrender and the order to put him in chains, the boat at one of the castle’s exits, Brienne to serve Sansa better than he has, his stand, his death reported. The episode page lists Jaime VI (264) for the terms put to Edmure, Jaime VII (270) for the surrender and Jaime I of A Dance with Dragons (320) for Brienne and Jaime together. Brynden’s show role and status of 58 / 264 order it.',
    },
  },
  'bronn': {
    '57:259': {
      source: EPISODE_57,
      note: 'Show: the Riverlands synopsis (GOT607) and the Game of Thrones Wiki’s Bronn page: riding with Jaime and the Lannister army to Riverrun, disgust at the Freys’ failure to carry out their threat on Edmure, Jaime taking command, the suggestion that Bronn teach the Freys, the castle, lands and wife promised for Dorne and not yet given, Jaime starting to promise all three if he helps, the trenches and trebuchets on Jaime’s authority, his doubt about the parley, Brynden’s refusal. The episode page lists Jaime V of A Feast for Crows (259) for Jaime’s arrival at the noose and Jaime VI (264) for the parley; Jaime V (259) orders it, with the show roles and cards of 57 / 259 (#1990, #2436).',
    },
    '58:270': {
      source: EPISODE_58,
      note: 'Show: the Riverlands synopsis (GOT608) and the Bronn page: Brienne with Jaime in the tent, the playful choke-hold on Podrick, glad he is alive, the teasing about the squire and the tent, Brienne teaching him, the stance tested, the slap and the correction, the dirty fighting he will need, the siege ended by Edmure. The episode page lists Jaime VI (264) for the terms put to Edmure, Jaime VII (270) for the surrender and Jaime I of A Dance with Dragons (320) for Brienne and Jaime together. Bronn’s show card of 58 / 270 orders it.',
    },
    '60:344': {
      source: EPISODE_60,
      note: 'Show: the Twins and King’s Landing synopses (GOT610) and the Bronn page: beside Jaime at Walder’s feast, the serving girls’ looks, not his type, not blonde enough and the hint about Cersei, the two girls and the hero of the Blackwater, not in the mood, leaving with them, the ride back to King’s Landing and the Great Sept in smoking ruins. The page lists the Epilogue (344), which orders it.',
    },
  },
  'sandor-clegane': {
    '57:344': {
      source: EPISODE_57,
      note: 'Show: the Riverlands synopsis (GOT607) and the Game of Thrones Wiki’s Sandor Clegane page: alive, found a few days after the fight with Brienne by a septon and former soldier who took him for a corpse and nursed him, the villagers building a sept, justice and punishment, three Brotherhood riders leaving with nothing, the warning, violence not cured by violence, the wood chopped, the villagers massacred, the septon hanged from a beam, the axe. The septon (Ray) is named only in the synopsis, the cast list and quote labels, so he stays pending and unnamed. No chapter the page lists adapts the Hound’s scenes, so 344 orders it, with Sandor’s show steps.',
    },
    '58:344': {
      source: EPISODE_58,
      note: 'Show: the Riverlands synopsis (GOT608) and the Sandor Clegane page: the four men at the campfire (the episode page calls them raiders; the Sandor page says two of them were innocent, so the story says only that raiders are among them), the axe, the question about the yellow cloak, the clearing, Beric and Thoros hanging the man in the yellow cloak and two others, Beric letting him hang two, Thoros forbidding butchery, the blocks kicked, the boots, the meal, the offer to join and the fight against things that would destroy all life. Lem, Gatins and Morgan are not filed. The page lists the Epilogue (344) for the hanging, which orders it, with Sandor’s show role of 58 / 344.',
    },
  },
  'beric-dondarrion': {
    '58:344': {
      source: EPISODE_58,
      note: 'Show: the Riverlands synopsis (GOT608) and the Game of Thrones Wiki’s Beric Dondarrion page: the three men hanged for raiding a community building a sept and staining the Brotherhood’s name, the Hound who lived with that community, his demand, respect for his loss, two to hang and no butchery, Beric kicking away the third block, the meal, the old fight recalled, good men needed, cold winds rising in the North, not too late to help. The page lists the Epilogue (344) for the hanging, which orders it.',
    },
  },
  'thoros-of-myr': {
    '58:344': {
      source: EPISODE_58,
      note: 'Show: the Riverlands synopsis (GOT608) and the Game of Thrones Wiki’s Thoros page: helping Beric hang three rogue Brotherhood men for slaughtering a community building a sept, Sandor hunting their leader, the question, the axe stopped, not butchers, the men hanged, Beric and Sandor surviving for a reason. The page lists the Epilogue (344) for the hanging, which orders it.',
    },
  },
  'lothar-frey': {
    '60:344': {
      source: EPISODE_60,
      note: 'Show, his first show story at his show gate: the Twins synopses of GOT606, GOT607, GOT608 and GOT610 and the Game of Thrones Wiki’s Lothar Frey page: the news of Riverrun brought with Black Walder, sent to retake it with Edmure as hostage, the vain threat to hang Edmure before the walls, the poor siege, Jaime taking command, Lothar criticising Jaime for losing the best hostage, Walder complaining that his sons are late, the pie, the serving girl who is Arya. He is named only at 60, so his earlier scenes are told here. The page lists the Epilogue (344), which orders it, with Lothar’s show status of 60 / 344.',
    },
  },
  'walder-rivers': {
    '60:344': {
      source: EPISODE_60,
      note: 'Show, his first show story at his show gate: the Twins synopses of GOT606, GOT607 and GOT610 and the Game of Thrones Wiki’s Walder Rivers page: the news of Riverrun with Lothar, sent to retake it, the threat to hang Edmure and then to cut his throat, the bluff called, talking back to Jaime and struck, Walder complaining that his sons are late, the pie, the serving girl who is Arya. He is named only at 60, so his earlier scenes are told here. The page lists the Epilogue (344), which orders it, with his show status of 60 / 344.',
    },
  },
  // Dorne and the Reach (#1980).
  'doran-martell': {
    '51:344': {
      source: EPISODE_51,
      note: 'Show: the Water Gardens synopsis (GOT601): Ellaria helping Doran to his wheelchair, the talk of Oberyn and Doran’s envy, the maester’s message of Myrcella’s death, a Sand Snake stabbing Areo in the back and Ellaria stabbing Doran, the passive guards, Ellaria’s reproach and the people of Dorne, Doran’s plea for Trystane, her scorn and his death. The episode lists no Dance chapter for the Water Gardens, so 344 orders it, as Doran’s show status of 51 / 344 does. The maester is left unnamed, and the Sand Snake who stabs Areo is the show’s unnamed one.',
    },
    '51:310': {
      source: DORNE6_310,
      note: 'Books: The Watcher (site 310), cached synopsis and the Doran Martell page, citing Chapter 38: the feast for Balon with Arianne at Doran’s right, the skull, the council seat, Myrcella and Doran’s son invited to King’s Landing, Balon against the sea, the solar, Cersei’s plot told by a friend at court and confirmed by Balon’s objection, guest right, Obara, Nym and Tyene sent on their tasks. The Red Woman (51) is the first season-6 episode to list The Watcher, and every record the story links is open there, so it orders it. Doran’s son is not named, as his record is the show’s alone.',
    },
  },
  'areo-hotah': {
    '51:344': {
      source: EPISODE_51,
      note: 'Show: the Water Gardens synopsis (GOT601): Areo present with Doran and Ellaria, the talk of Oberyn, the message of Myrcella’s death, Areo stabbed in the back and killed by a Sand Snake as Ellaria stabs Doran, the passive guards, the twisted knife and the people of Dorne. No Dance chapter is listed for the Water Gardens, so 344 orders it, as Areo’s show status of 51 / 344 does.',
    },
    '51:310': {
      source: DORNE6_310,
      note: 'Books: The Watcher (site 310), cached synopsis and the Areo Hotah page, citing Chapter 38: Areo at the feast, the skull, Balon judged a harder foe than Arys and the thought of a fight, Oberyn’s daughters and the toast to Tommen, Areo present in the solar, the story Myrcella is to tell Balon. The Red Woman (51) is the first season-6 episode to list The Watcher, and every record the story links is open there, so it orders it.',
    },
  },
  'ellaria-sand': {
    '51:344': {
      source: EPISODE_51,
      note: 'Show: the Water Gardens synopsis (GOT601): the wheelchair, the talk of Oberyn and who would have made a bad adventurer or ruler, the message of Myrcella’s death, Areo stabbed by a Sand Snake as Ellaria stabs Doran, the passive guards, the twisted knife, her reproach and the people of Dorne, Doran’s plea for Trystane, her scorn and his death. No Dance chapter is listed for the Water Gardens, so 344 orders it, as Ellaria’s show step of 51 / 344 does.',
    },
    '60:344': {
      source: EPISODE_60,
      note: 'Show: the Water Gardens synopsis (GOT610): Olenna in mourning, her distrust over the deaths of Doran and Trystane, the Sand Snakes silenced, the call to work together against Cersei, her house’s lost future, survival refused, justice and vengeance, Varys stepping out with fire and blood. The episode lists The Princess in the Tower (266), but Ellaria’s show stories and her alliance step sit at 344, so 344 orders it, as that step of 60 / 344 does. The order, with Olenna’s distrust raised as soon as they meet, rests on the Game of Thrones Wiki’s Ellaria Sand page (GOT610).',
    },
    '51:310': {
      source: DORNE6_310,
      note: 'Books: The Watcher (site 310), cached synopsis and the Ellaria Sand page, citing Chapter 38: the prayer as the skull is shown, the courteous toast, the solar, Obara’s “start”, Ellaria’s distress, the men behind Elia’s death all dead, her fear for her daughters who admire the elder Sand Snakes, Doran’s comfort and promise. The Red Woman (51) is the first season-6 episode to list The Watcher, and every record the story links is open there, so it orders it.',
    },
  },
  'trystane-martell': {
    '51:310': {
      source: EPISODE_51,
      note: 'Show: the King’s Landing synopsis (GOT601): Obara and her sister boarding Trystane’s ship and announcing they will kill him, the choice of opponent, Trystane’s choice and the spear through the back of his head. The episode lists The Watcher (310) for the plot on Trystane’s life, which orders it, as his show status of 51 / 310 does. The other sister is the show’s unnamed Sand Snake.',
    },
  },
  'obara-sand': {
    '51:episode': {
      source: EPISODE_51,
      note: 'Show: the King’s Landing synopsis (GOT601): Obara and her sister boarding Trystane’s ship and announcing they will kill him, the choice of opponent, Trystane’s choice and Obara’s spear through the back of his head. The episode lists The Watcher (310) for the plot on Trystane’s life, which orders it, as Obara’s show step of 51 / 310 does. The other sister is the show’s unnamed Sand Snake.',
    },
    '60:344': {
      source: EPISODE_60,
      note: 'Show: the Water Gardens synopsis (GOT610): Olenna in mourning, Obara shut down as she tries to speak, the other Sand Snakes silenced, Ellaria’s call to work together against Cersei, survival refused, justice and vengeance, Varys with fire and blood. The episode lists The Princess in the Tower (266), but Obara’s show stories from 51 and her alliance step sit at 344, so 344 orders it, as that step of 60 / 344 does. Olenna shutting Obara down and mocking her name rest on the Game of Thrones Wiki’s Obara Sand page (GOT610), and the remark on her looks on the episode page’s Behind the scenes.',
    },
    '51:chapter': {
      source: DORNE6_310,
      note: 'Books: The Watcher (site 310), cached synopsis and the Obara Sand and Ellaria Sand pages, citing Chapter 38: Obara freed, the skull, the refused toast, the rough wheeling to the solar, the mocking kiss, the Mountain’s death as a start and the call for war, Ellaria’s alarm, the oath, Cersei’s plot against Doran’s son, High Hermitage and Gerold Dayne. The Red Woman (51) is the first season-6 episode to list The Watcher, and every record the story links is open there, so it orders it.',
    },
  },
  'samwell-tarly': {
    '53:271': {
      source: EPISODE_53,
      note: 'Show: the Narrow Sea synopsis (GOT603): Sam, Gilly and her son on the ship, Sam’s seasickness, Gilly’s wish to see Oldtown and the captain’s praise of it, the Citadel’s rule, Horn Hill instead, Sam’s father, his kind mother and sister, Gilly’s consent. The episode lists Samwell V (271) for Horn Hill, which orders it, as Gilly’s show step of 53 / 271 does. Sam’s father is not yet named here, as his record opens at 56.',
    },
    '56:344': {
      source: EPISODE_56,
      note: 'Show: the Horn Hill synopsis (GOT606): Sam’s warning to Gilly about the boy and her origins, his father’s hatred of wildlings, the welcome of his mother and sister, the dinner, the mockery of his weight, the feats owed to Gilly and Jon, Gilly’s slip, Randyll’s terms and Sam’s last night, the first plan to leave at dawn, the change of mind and the Valyrian steel sword. No book chapter adapts Horn Hill, so 344 orders it, as Sam’s show step of 56 / 344 does. Sam’s mother, sister and brother are left unnamed.',
    },
    '60:344': {
      source: EPISODE_60,
      note: 'Show: the Oldtown synopsis (GOT610): the arrival with the white ravens, the desk, Jon’s orders as Lord Commander, the records naming Jeor Mormont and Aemon, Sam’s awkward answer, the meeting with an Archmaester arranged, the library opened to Sam and barred to Gilly and her son, Sam’s awe. The episode lists Samwell V (271), but Sam’s Citadel step sits at 60 / 344, after his step at 56, so 344 orders it. The maester at the desk is left unnamed.',
    },
  },
  'randyll-tarly': {
    '56:344': {
      source: EPISODE_56,
      note: 'Show: the Horn Hill synopsis (GOT606): the dinner, Sam’s plan to become a maester, the mockery of his weight and his claims, Gilly’s slip, Randyll’s scorn for wildlings and for Sam, Sam’s mother storming out with Gilly, Randyll’s terms and Sam’s last night, the departure and the Valyrian steel sword. No book chapter adapts Horn Hill, so 344 orders it, at Randyll’s episode gate. His wife, daughter and younger son are left unnamed.',
    },
    '60:344': {
      source: ADWD_EPILOGUE,
      note: 'Books: the Epilogue (site 344), cached synopsis: Randyll on Kevan’s small council with Mace as Hand, the two lords’ armies in King’s Landing, the sellswords marching on Storm’s End, their reluctance until Margaery’s trial and Kevan’s rebuke, Cersei’s trial by combat with Robert Strong as champion and the lords’ misgivings, the adjournment for five days. The Epilogue is listed by Oathbreaker (53) and The Winds of Winter (60); 60 is the first of them at or after Randyll’s episode gate, 56, so it orders it.',
    },
  },
  'arianne-martell': {
    '51:310': {
      source: DORNE6_310,
      note: 'Books: The Watcher (site 310), cached synopsis and the Arianne Martell, Obara Sand and Tyene Sand pages, citing Chapter 38: Arianne freed and aware of the plans, her seat at Doran’s right, the skull, her flirting with Balon, harder to sway than Arys, the solar, the story she has persuaded Myrcella to tell Balon, Obara and High Hermitage, Cersei’s plot against Doran’s son. The Red Woman (51) is the first season-6 episode to list The Watcher, and every record the story links is open there, so it orders it. Arianne’s brother is not named, as his record is the show’s alone.',
    },
  },
  'nymeria-sand': {
    '51:310': {
      source: DORNE6_310,
      note: 'Books: The Watcher (site 310), cached synopsis and the Nymeria Sand, Tyene Sand and Doran Martell pages, citing Chapter 38: Nym released, the skull, the refused toast, the oath in the solar, Cersei’s plot against Doran’s son, the sisters’ rage and guest right, Myrcella and the council seat. The Red Woman (51) is the first season-6 episode to list The Watcher, and every record the story links is open there, so it orders it.',
    },
  },
  'tyene-sand': {
    '51:310': {
      source: DORNE6_310,
      note: 'Books: The Watcher (site 310), cached synopsis and the Tyene Sand page, citing Chapter 38: Tyene freed, the skull, her pleasure at the Mountain’s slow death by poison, the murmured refusal of the toast, the oath in the solar, King’s Landing in a septa’s guise and the new High Septon. The Red Woman (51) is the first season-6 episode to list The Watcher, and every record the story links is open there, so it orders it.',
    },
  },
  'balon-swann': {
    '51:310': {
      source: DORNE6_310,
      note: 'Books: The Watcher (site 310), cached synopsis and the Doran Martell and Areo Hotah pages, citing Chapter 38: Balon’s delayed arrival, the skull, the feast, the council seat, Myrcella and Doran’s son invited to King’s Landing to see Tommen, the sea refused and Doran’s assent, Areo’s judgement. The Red Woman (51) is the first season-6 episode to list The Watcher, and every record the story links is open there, so it orders it. Doran’s son is not named, as his record is the show’s alone.',
    },
  },
  // Meereen and the Dothraki (#1977).
  'daenerys-targaryen': {
    '51:344': {
      source: EPISODE_51,
      note: 'Show: the Dothraki Sea synopsis (GOT601): the bound hands, the two Dothraki and the gift to Khal Moro, his intent to rape her, Drogo’s widow, the unbinding and the promise, the thousand horses for an escort back to Meereen, Moro’s wife on the temple of Vaes Dothrak and the dosh khaleen for the rest of her days. No chapter of A Dance with Dragons is listed for it, so 344 orders it, as her captive status and role of 51 are.',
    },
    '53:344': {
      source: EPISODE_53,
      note: 'Show: the Vaes Dothrak synopsis (GOT603): Moro’s bloodriders, the temple, the high priestess sending them away, the robe, the warning (wife of a great khal, Queen of Meereen, Mother of Dragons), the priestess once wife of a great khal and now content, khaleesi returning at once after their khal dies, the khalasars gathered to decide, joining the dosh khaleen the best outcome. Moro is not in the scene. No chapter of A Dance with Dragons is listed for it, so 344 orders it.',
    },
    '54:344': {
      source: EPISODE_54,
      note: 'Show: the Vaes Dothrak synopsis (GOT604): the Lhazareen girl taken at twelve (her name is not filed), Jorah and Daario, the escape cancelled, her help, the khals, none fit to lead so she will, the laughter, Moro’s decree (khals, bloodriders, horses), the braziers, the barred door, Moro engulfed, Daenerys emerging unburnt, the crowd bowing. No chapter of A Dance with Dragons is listed for it, so 344 orders it, as her show status and role of 54 are.',
    },
    '55:344': {
      source: EPISODE_55,
      note: 'Show: the Vaes Dothrak synopsis (GOT605): banished twice, returned twice, twice saving her life, the spreading greyscale, leaving for good, then the confession of love, the tearful command to find a cure and return when she conquers Westeros, Daario and the horde led back toward Meereen. No chapter of A Dance with Dragons is listed for it, so 344 orders it, as Jorah’s show role of 55 is.',
    },
    '56:episode': {
      source: EPISODE_56,
      note: 'Show: the Dothraki Sea synopsis (GOT606): the new khalasar, a week to Meereen and a thousand ships, the halt, the ride ahead, Drogon circling and landing with Daenerys on his back, crossing the Narrow Sea and ripping down the keeps of its lords as Drogo had promised, the shouted affirmation, three bloodriders for a khal, the whole khalasar her bloodriders. The episode page lists Daenerys X (343) for her decision to follow fire and blood to Westeros, which orders it, as the show cards of 56 are.',
    },
    '58:342': {
      source: EPISODE_58,
      note: 'Show: the Meereen synopsis (GOT608): the slavers’ fleet and the trebuchets, diplomacy failed, Grey Worm in command, the movement on the roofs, the balcony, Daenerys back with Drogon. The episode page lists The Queen’s Hand (342), which orders it, as the show cards of 58 that bring her back are.',
    },
    '59:344': {
      source: EPISODE_59,
      note: 'Show: the Meereen synopsis (GOT609): the bombardment, slaughter against talks, the Mad King’s wildfire plan, the three masters (Razdal, a Volantene and one whose show name is pending), the Unsullied, Missandei and the dragons as the price, the offer to surrender, Drogon over the bay, Rhaegal and Viserion breaking free, ships burned, the ironborn alliance on the condition of no more reaving, raiding and rape, the pact sealed with Yara. No chapter of A Dance with Dragons is listed for 59, so 344 orders it.',
    },
    '60:344': {
      source: EPISODE_60,
      note: 'Show: the Meereen synopsis (GOT610): Daario to stay with the Second Sons to keep the peace, no lover to Westeros with marriage her bargaining chip, his begging and leave-taking, frightened at how easily she dismissed someone who loves her, Tyrion believing in her, the Hand of the Queen pin, the kneeling, the flagship with Tyrion, Missandei and Varys, the dragons over the fleet. No chapter of A Dance with Dragons is listed for it, so 344 orders it, as her show role of 60 is.',
    },
    '51:274': {
      source: ME6_274,
      note: 'Books: Daenerys I (site 274), cached synopsis: Stalwart Shield killed in a brothel by the Sons of the Harpy, the first of her soldiers, Barristan’s warning, the Astapori envoy’s alliance against Yunkai, Hizdahr refused for the sixth time, the shepherds with burned bones paid for their animals, the last man and the bones of a child. The synopsis calls them a child’s; the Ice and Fire pages call her a girl (Hazzea, Daenerys II), so the Italian says “bambina”. No season-6 episode lists Daenerys I, so the step rule 51 + ⌊10 × (274 − 272) ÷ 73⌋ = 51 orders it.',
    },
    '52:283': {
      source: ME6_283,
      note: 'Books: Daenerys II (site 283), cached synopsis: the nine killed, Unsullied among them and three freedmen, Mossador one of Missandei’s brothers, the Unsullied restricted to the walls, the blood tax for a mixed watch of freedmen and shavepates, Quaithe’s voice on the terrace (the glass candles, trust none of them, beware the perfumed seneschal), Hizdahr’s seventh plea with former pit fighters, her promise to consider, Rhaegal and Viserion chained in a pit, Drogon last seen flying north. Skahaz, named here only in narration, opens at 295 and is left out. No season-6 episode lists Daenerys II, so the step rule 51 + ⌊10 × (283 − 272) ÷ 73⌋ = 52 orders it.',
    },
    '52:288': {
      source: ME6_288,
      note: 'Books: Daenerys III (site 288), cached synopsis: Xaro hosted, his scorn for her abolition, the thirteen galleys if she leaves for Westeros, Lord Ghael’s plea for Astapor refused, the spitting and Belwas throwing him out, the council and Groleo’s report, Meereen not abandoned to Yunkai, Xaro’s threat that she will die screaming, the bloody glove, the Qartheen declaration of war. Home (52) lists Daenerys III for the envoys from Astapor and orders it.',
    },
    '58:295': {
      source: ME6_295,
      note: 'Books: Daenerys IV (site 295), cached synopsis: the Green Grace (Galazza Galare, unfiled) urging marriage and proposing Hizdahr, his promise to end the Harpy’s attacks, the ninety days without an attack, the possible acceptance, Barristan’s disapproval, Daario’s return, the barbaric suggestions, the order through Barristan to forbid him to meet her, the regret. No One (58) is the first season-6 episode to list Daenerys IV and orders it.',
    },
    '58:302': {
      source: ME6_302,
      note: 'Books: Daenerys V (site 302), cached synopsis: the ships counted each morning, Skahaz’s report of twenty-six days without a murder, Hizdahr surmised to be one of the Sons of the Harpy, the questioning refused, Grey Worm’s news of the Astapori refugees, the fall of Astapor and the bloody flux, the dragons not unleashed, the separate camp outside the city, the Unsullied needed against the Sons of the Harpy, the decision to marry Hizdahr. No season-6 episode lists Daenerys V, so the step rule would give 51 + ⌊10 × (302 − 272) ÷ 73⌋ = 55; the story links Skahaz, whose record opens at 58, so 58 orders it.',
    },
    '54:308': {
      source: ME6_308,
      note: 'Books: Daenerys VI (site 308), cached synopsis: the Astapori camp and the bloody flux, Aggo sent for Grey Worm and fifty Unsullied to wash, feed and burn, Hizdahr’s word as she waits to dine with him, Yunkai’s peace for a fee and the freedom to resume slaving, Barristan’s news of the Yunkai’i on the march and Daario’s return, the Second Sons gone over to Yunkai, the gates closed with the Astapori outside, Daario bedded. Book of the Stranger (54) lists Daenerys VI for the Yunkai terms and orders it.',
    },
    '56:315': {
      source: ME6_315,
      note: 'Books: Daenerys VII (site 315), cached synopsis: waking beside Daario, his proposal, the Yunkish ships and siege engines to throw rocks, famine and disease, the three Dornishmen who defected to Daario, Quentyn’s identity and the secret marriage pact for Viserys and Arianne, her laughter, Quaithe’s prophecy and the sun’s son, the refusal, the last plea, the wedding to Hizdahr. Viserys and Arianne are named in the pact but left unlinked. No season-6 episode lists Daenerys VII, so the step rule 51 + ⌊10 × (315 − 272) ÷ 73⌋ = 56 orders it, as Hizdahr’s and Quentyn’s book role steps of 315 are.',
    },
    '54:322': {
      source: ME6_322,
      note: 'Books: Daenerys VIII (site 322), cached synopsis: the feast for the peace with the Yunkish lords and sellsword captains, the slave market outside the city, the seven hostages each way (Daario and Jhogo among hers), Brown Ben Plumm’s account of the defection (unnamed: he opens at 329), Meris sent back to the Tattered Prince through Barristan, Quentyn shown Viserion and Rhaegal and warned, his refusal, Hizdahr in her bed, Missandei’s comfort. Book of the Stranger (54) lists Daenerys VIII for the peace and orders it, as Daario’s captured step of 322 is.',
    },
    '58:324': {
      source: ME6_324,
      note: 'Books: Daenerys IX (site 324), cached synopsis: Meris’s message that the Windblown would join for Pentos, refused for Illyrio’s sake, the pits with Hizdahr, Belwas’s fried locusts, the lions forbidden against the dwarfs, Barsena Blackhair and the boar, the wish to leave, Drogon drawn by blood and screams, the spear in his neck, Hizdahr’s order to the spearmen, the run into the pit, the roll under the flames, the whip, the spear pulled out, the flight. No season-6 episode lists Daenerys IX, so the step rule 51 + ⌊10 × (324 − 272) ÷ 73⌋ = 58 orders it.',
    },
    '56:chapter': {
      source: ME6_343,
      note: 'Books: Daenerys X (site 343), cached synopsis (a stub): the walk south following a rivulet, flying Drogon without making him take her back, his lair on the hill she named Dragonstone, the sickness, the visions of Quaithe, Viserys and Jorah, the scout who freezes and flees, Drogon called and mounted, the horse devoured and shared, Khal Jhaqo (unfiled) and fifty warriors. Viserys is left unlinked. Blood of My Blood (56) lists Daenerys X and orders it, as her book step of 343 does; keyed 56:chapter, since her show story of 56 sits at the same pair.',
    },
  },
  'moro': {
    '51:344': {
      source: EPISODE_51,
      note: 'Show: the Dothraki Sea synopsis (GOT601) and the Game of Thrones Wiki’s Moro page: the two Dothraki and the gift, the intended rape, Drogo’s widow, the unbinding and the promise, the thousand horses, his wife on the dosh khaleen of Vaes Dothrak. No chapter of A Dance with Dragons is listed for it, so 344 orders it, as his record is.',
    },
    '54:344': {
      source: EPISODE_54,
      note: 'Show: the Vaes Dothrak synopsis (GOT604) and the Game of Thrones Wiki’s Moro page: the Khalar Vezhven, the argument over the two dead riders, Aggo of his khalasar (the show’s rider, not the books’ Aggo) and the man stupid enough to be killed, Daenerys brought in, Moro for the dosh khaleen, another khal wanting her as khaleesi, another for ten thousand horses, the laughter, the decree, the braziers, the barred door, Moro burning to death with the other khals. No chapter of A Dance with Dragons is listed for it, so 344 orders it, as his deceased status of 54 is.',
    },
  },
  'jorah-mormont': {
    '51:344': {
      source: EPISODE_51,
      note: 'Show: the Dothraki Sea synopsis (GOT601): the search with Daario, the ram charred by Drogon’s fire, the right track, the hoof prints, Jorah realising that Dothraki have been there, the ring Daenerys dropped; the Game of Thrones Wiki’s Jorah Mormont page for what comes first on the way: Daario getting Jorah to admit that he loves Daenerys, and the greyscale on his arm checked while Daario is not looking. No chapter of A Dance with Dragons is listed for it, so 344 orders it.',
    },
    '54:344': {
      source: EPISODE_54,
      note: 'Show: the Vaes Dothrak synopsis (GOT604): the weapons discarded, drawing a blade as sacrilege, the wine merchant, two Dothraki riders (not Moro’s: Iggo served another khal), the knight nearly undone, Daario’s smuggled stiletto, meeting Daenerys and her own plan, the guards of the khals’ temple killed and its door barred (the Game of Thrones Wiki’s Jorah Mormont page), the burning temple, Daenerys untouched, the crowd bowing, Jorah and Daario moving to the front and bowing. No chapter of A Dance with Dragons is listed for it, so 344 orders it, as his show role of 54 is.',
    },
    '55:344': {
      source: EPISODE_55,
      note: 'Show: the Vaes Dothrak synopsis (GOT605): the two banishments and returns, the greyscale, his plan to take his own life well before it envelops him, then the confession of love, the command to find a cure and return when she conquers Westeros, Daenerys and Daario leading the horde back to Meereen. No chapter of A Dance with Dragons is listed for it, so 344 orders it, as his show role of 55 is.',
    },
    // Tyrion’s road and the Golden Company (#1978).
    '55:299': {
      source: ROAD6_299,
      note: 'Books: the cached synopsis of Chapter 27 (Tyrion VII): the arrival in Volantis, Tyrion in chains to pass as a slave, Tyrion naming Jorah and his work for Varys, the claim that they are allies, Jorah unmoved, Tyrion chained to the wall for the night, the swift passage to Meereen and Daenerys, his wish to serve her, his correcting the widow’s rumours of her, the knife-wielding dwarf stopped with ease, the cog for Qarth; the Tyrion VI synopsis (Chapter 22) for the Selhorys brothel. The inn and the gloves are left out. The Door (55) lists the chapter and orders it, as Jorah’s relationships of 55 / 299 (#1969) are.',
    },
    '56:312': {
      source: ROAD6_312,
      note: 'Books: the cached synopsis of Chapter 40 (Tyrion IX): the becalmed cog, the storm and the broken mast, Moqorro and others swept overboard, the captain dead, nineteen days adrift, the sail and the hope it brings, Jorah realising it is a slaver. The step rule gives 56, as Jorah’s relationships of 56 / 312 (#1969) are.',
    },
    '57:319': {
      source: ROAD6_319,
      note: 'Books: the cached synopsis of Chapter 47 (Tyrion X): Jorah brought to the block behind the dwarfs, his fight against the slavers, three of them killed, the beating that left his face almost unrecognisable, the fight going out of him at the news of Daenerys’s wedding to Hizdahr (the page cites Daenerys VII, Chapter 43, site 315, for the wedding), Tyrion talking the overseer into buying him for the show. The step rule gives 57, as Jorah’s relationships of 57 / 319 (#1969) are.',
    },
    '58:329': {
      source: ROAD6_329,
      note: 'Books: the cached synopsis of Chapter 57 (Tyrion XI): Yezzan dying of the bloody flux, Scar (unfiled) giving them Jorah to help fetch water, the well, Tyrion leading them to the Second Sons instead of back, Plumm recognising Jorah, and Tyrion persuading Plumm to let both join instead of killing him for a lordship from Cersei. The step rule gives 58, as Jorah’s runaway role and relationships of 58 / 329 are.',
    },
    '60:338': {
      source: ROAD6_338,
      note: 'Books: the cached synopsis of Chapter 66 (Tyrion XII): Tyrion and Jorah in the Second Sons under Plumm, Jorah found in a random assortment of armour that he claims is of decent quality while Tyrion and Penny look for armour, and the two agreeing that the company will lose the coming battle. The step rule gives 60, as Jorah’s sellsword role and relationships of 60 / 338 are.',
    },
  },
  'daario-naharis': {
    '51:344': {
      source: EPISODE_51,
      note: 'Show: the Dothraki Sea synopsis (GOT601) and the Game of Thrones Wiki’s Jorah Mormont page (for the admission on the way): Daario and Jorah looking for Daenerys, Daario getting Jorah to admit that he loves her, the ram charred by Drogon’s fire, the right track, the hoof prints, Jorah realising that Dothraki have been there and finding the ring. No chapter of A Dance with Dragons is listed for it, so 344 orders it.',
    },
    '54:344': {
      source: EPISODE_54,
      note: 'Show: the Vaes Dothrak synopsis (GOT604): the discarded weapons, the smuggled stiletto, Daario seeing Jorah’s greyscale before they go in (the Game of Thrones Wiki’s Jorah Mormont page), Daario taking care of one of two Dothraki riders and saving Jorah from the other, the rock to disguise the blade, the escape cancelled and Daenerys’s plan, the temple’s guards killed and its door barred (the same page), the bow, the unflappable Daario awestruck. No chapter of A Dance with Dragons is listed for it, so 344 orders it, as his show role of 54 is.',
    },
    '56:343': {
      source: EPISODE_56,
      note: 'Show: the Dothraki Sea synopsis (GOT606): the ride with Daenerys, a week to Meereen and at least 1,000 ships, Daario telling her that she is not a ruler but a conqueror, the halt, Daario about to go after her, the dragon’s shadow, Drogon landing with Daenerys on his back. The episode page lists Daenerys X (343), which orders it.',
    },
    '59:344': {
      source: EPISODE_59,
      note: 'Show: the Meereen synopsis (GOT609): Daario arriving with Daenerys’s Dothraki horde and routing the Sons of the Harpy at the city gates, during the attack on the fleet. No chapter of A Dance with Dragons is listed for 59, so 344 orders it.',
    },
    '60:344': {
      source: EPISODE_60,
      note: 'Show: the Meereen synopsis (GOT610): the fleet nearly ready, Daario to stay with the Second Sons until the city can choose its own ruler, no lover to Westeros with marriage her bargaining chip, the begging, Tyrion behind the decision and a politically good move, the specific instructions for the renamed Bay of Dragons, his leave. No chapter of A Dance with Dragons is listed for it, so 344 orders it, as his show role of 60 is.',
    },
    '58:295': {
      source: ME6_295,
      note: 'Books: Daenerys IV (site 295), cached synopsis: Daario’s return, the summons, the barbaric suggestions, the order through Barristan never to meet her directly; A Wiki of Ice and Fire’s Daario Naharis page (cached), citing Chapters 2 and 23: the embassy to the Lhazareen, the Stormcrows fighting the Long Lances on the Khyzai Pass, the slaughter of the Great Masters at the wedding feast, the patrols of the Yunkish hinterlands and the pass, Daario reporting to Barristan. No One (58) lists Daenerys IV and orders it.',
    },
    '54:308': {
      source: ME6_308,
      note: 'Books: Daenerys VI (site 308), cached synopsis: Daario’s return, the Yunkish sellswords who defected to him, the Second Sons gone over to Yunkai, the gates closed, the night together; A Wiki of Ice and Fire’s Daario page (cached), citing Chapter 36: the crossbow cut at his temple and the serjeant he says he killed. Book of the Stranger (54) lists Daenerys VI and orders it.',
    },
    '56:315': {
      source: ME6_315,
      note: 'Books: Daenerys VII (site 315), cached synopsis: waking beside Daenerys, his proposal, his knowing she cannot, the three Dornishmen who defected to him, Quentyn and the pact; A Wiki of Ice and Fire’s Daario page (cached), citing Chapter 43: Daario’s distrust, the public kiss that angers Barristan, his absence from the wedding. The step rule orders it at 56.',
    },
    '54:322': {
      source: ME6_322,
      note: 'Books: Daenerys VIII (site 322), cached synopsis: Daario unhappy about the wedding, his fury when Quentyn revealed the Windblown band’s orders, Grey Worm intervening and imprisoning the group, the seven hostages (Jhogo and Groleo among them), Daenerys relieved by his absence as he would be furious with Plumm (unnamed until 329). Book of the Stranger (54) lists Daenerys VIII and orders it, as his captured step and role of 322 are.',
    },
  },
  'tyrion-lannister': {
    '51:344': {
      source: EPISODE_51,
      note: 'Show: the Meereen synopsis (GOT601): the merchants’ clothes, the starving woman and her baby, the poor Valyrian and her fear, Varys’s explanation, the leader of the Sons of the Harpy, the crowd and the smoke, every ship in the harbour aflame, no sailing to Westeros soon. No chapter of A Dance with Dragons is listed for it, so 344 orders it.',
    },
    '52:277': {
      source: EPISODE_52,
      note: 'Show: the Meereen synopsis (GOT602): Missandei and Grey Worm on the dragons not eating since Daenerys left, dragons in captivity, going below the pyramid with Varys and on alone, the nameday dragon, his father saying dragons were extinct, crying himself to sleep, the locking pins on both collars, the punch in the face. The episode page lists Tyrion II (277) for the nameday memory, which orders it, as Tyrion’s and the dragons’ show cards of 52 are.',
    },
    '53:344': {
      source: EPISODE_53,
      note: 'Show: the Meereen synopsis (GOT603): the small talk, the games refused, the drinking game cut short, Varys’s news of the Wise Masters, the Good Masters and Volantis, Grey Worm for attacking, Missandei against, the little birds and the message. No chapter of A Dance with Dragons is listed for it, so 344 orders it.',
    },
    '54:322': {
      source: EPISODE_54,
      note: 'Show: the Meereen synopsis (GOT604): the envoys by sea, Tyrion’s former slave master (Yezzan, whose show name is pending), Razdal mo Eraz and a triarch of Volantis, the money to leave Slaver’s Bay, the seven-year grace period with compensation in exchange for ending support for the Sons of the Harpy, Grey Worm and Missandei insisting on abolition, the freedmen in the throne room, the public backing, the private warning. The episode page lists Daenerys VIII (322) for the peace with Yunkai, which orders it, as the Meereen show cards of 54 are.',
    },
    '55:episode': {
      source: EPISODE_55,
      note: 'Show: the Meereen synopsis (GOT605): the tenuous peace, convincing the Meereenese that all is done with Daenerys’s blessing, the masters and Tyrion’s and Varys’s foreign status, the invitation to the High Priestess of the Red Temple of Volantis (her name is pending), Daenerys as the Prince That Was Promised, Varys’s scepticism, the second-rate sorcerer and the voice in the flames, Varys shaken, the preachers and priests best suited to the task. The episode page lists Tyrion VII (299) for the red priest of Volantis who preaches about Daenerys, which orders it, as the Meereen show cards of 55 are.',
    },
    '58:342': {
      source: EPISODE_58,
      note: 'Show: the Meereen synopsis (GOT608): the drinks to celebrate the resurgence of the city and in honour of the queen, the jokes, Missandei’s joke about two translators, Grey Worm’s worst joke and his own joke, the bombardment, the fleet from Astapor, Yunkai and Volantis, the trebuchets by evening, diplomacy failed, Grey Worm in command, the balcony, Daenerys back with Drogon. The episode page lists The Queen’s Hand (342), which orders it.',
    },
    '59:344': {
      source: EPISODE_59,
      note: 'Show: the Meereen synopsis (GOT609): the plan against the slaver fleet, the Mad King’s wildfire, the masters’ demands, Drogon and the dragons burning ships, the soldiers abandoning their masters at Grey Worm’s invitation, the ultimatum that one of three must die, the lowborn master scapegoated, Grey Worm slitting the throats of the other two, the survivor told to share what he has seen, Tyrion wary of Theon for what he did at Winterfell and to the Starks, Theon having paid. No chapter of A Dance with Dragons is listed for 59, so 344 orders it.',
    },
    '60:344': {
      source: EPISODE_60,
      note: 'Show: the Meereen synopsis (GOT610): the failed consolation, how easily she dismissed someone who loves her, not the first man to love her and not the last, his rule of Meereen defended, his belief in her, the Hand of the Queen brooch, the kneeling, the flagship. No chapter of A Dance with Dragons is listed for it, so 344 orders it, as his show role of 60 is.',
    },
    // Tyrion’s road and the Golden Company (#1978).
    '51:273': {
      source: ROAD6_273,
      note: 'Books: the cached synopsis of Chapter 1 (Tyrion I): drunk in the cabin, the guilt over his father’s murder, Tysha, the passage owed to Varys, his wish to go to Dorne and raise Myrcella to the Iron Throne, the barrel, Illyrio’s house in Pentos, the poisonous mushrooms he picks, the dinner of mushrooms, Illyrio eating some, the saviour from across the sea and the dragon with three heads. The courtesan, the servants and Stannis are left out. No season-6 episode lists the chapter, so the step rule gives 51, as Tyrion’s relationships of 51 / 273 (#1969) are.',
    },
    '51:277': {
      source: ROAD6_277,
      note: 'Books: the cached synopsis of Chapter 5 (Tyrion II): the litter out of Pentos, the meeting with Daenerys in Volantis, Tyrion’s question, which Illyrio does not answer, Daenerys young and fearful, the master of coin, the thieves of Pentos, the Golden Company persuaded days later, and his thoughts of Shae and Tysha at the end. The sellsword stays unnamed: Griff’s book record opens at 280. Hugor of the Hill and the High Septon are left out. The step rule gives 51, as Tyrion’s relationships of 51 / 277 (#1969) are; the show’s Tyrion stories at 41, 42 and 52 / 277 are other pairs.',
    },
    '52:280': {
      source: ROAD6_280,
      note: 'Books: the cached synopsis of Chapter 8 (Tyrion III): the hand-off at dawn, the name Yollo, the test of book learning with Haldon, Duck’s tale of his knighting by Griff, the poleboat at Ghoyan Drohe with the boy and his father Griff, the letter of Tyrion’s crimes, Griff’s mistrust, the promise to serve Daenerys, the question whether the dragons are a sailor’s tale, the threat to his tongue, and the doubt that Griff is a common sellsword because he reads and knighted Duck. The boy is only “Griff’s son”: Young Griff opens at 296, and no story says who either is before 290. The false name Hugor Hill and the river pirates are left out. The step rule gives 52, as Tyrion’s relationships of 52 / 280 (#1969) are.',
    },
    '52:286': {
      source: ROAD6_286,
      note: 'Books: the cached synopsis of Chapter 14 (Tyrion IV): Tyrion in motley as the fool, no wine, the task of writing down his dragonlore, the septa bathing and the marks of childbirth, Duck shouldered into the river during the boy’s sword training, Tyrion thrown overboard for laughing, Haldon’s lessons, the cyvasse wager of information that Haldon loses, and the giant turtle. The septa is unnamed, as Lemore opens at 294; the boy is only Griff’s son. Yandry, Ysilla and the ruins of Ny Sar are left out. No season-6 episode lists the chapter, so the step rule 51 + ⌊10 × (286 − 272) ÷ 73⌋ = 52 orders it; Tyrion’s relationships have no snapshot here (#1969).',
    },
    '53:290': {
      source: ROAD6_290,
      note: 'Books: the cached synopsis of Chapter 18 (Tyrion V): the fog, the ruins of Chroyane, the japes turning to unease, Griff ordering the boy below with the septa, Tyrion revealing what he has deduced of the boy and of Griff, his Lannister roots, no time to discuss it, the stone men, Tyrion helping to protect the prince and dragged into the water. The boy is hedged as Tyrion’s guess, as #1969’s cards are (“takes the boy … for Prince Aegon”); Griff’s name opens here (`shortNames` at 290). The septa is unnamed, as Lemore opens at 294. The step rule gives 53, as Tyrion’s relationships of 53 / 290 (#1969) are.',
    },
    '54:294': {
      source: ROAD6_294,
      note: 'Books: the cached synopsis of Chapter 22 (Tyrion VI): Tyrion waking at Selhorys, rescued by Jon Connington, the prince forbidding the crew to throw him overboard, the vinegar against greyscale, the cyvasse game, the tanner’s son Varys substituted in the cradle, the advice to sail for Westeros instead of going east, the game won, Haldon and the news in town, the brothel and the Westerosi man who takes him prisoner; the Lemore page, citing Chapter 22, for the water forced from his lungs and Haldon’s washing. The boy is hedged (“calls himself”), as he opens at 296; his captor stays a stranger until Tyrion names Jorah at 299. The step rule gives 54, as Tyrion’s captive role and relationships of 54 / 294 are.',
    },
    '55:chapter': {
      source: ROAD6_299,
      note: 'Books: the cached synopsis of Chapter 27 (Tyrion VII): the chains to pass as a slave, Tyrion naming Jorah and his work for Varys, his own errand for Varys, Jorah unmoved, the news of the Golden Company heading west, the widow, the request for passage, the knife-wielding dwarf stopped by Jorah, her brother beheaded in Tyrion’s place, the cog for Qarth and the message from the slaves; the widow’s page for her distrust and her relenting when Tyrion speaks honestly, before the attack. The girl is unnamed: Penny stays pending, as in #1957. The inn and the gloves are left out. The Door (55) lists the chapter and orders it, as Tyrion’s relationships of 55 / 299 (#1969) are. Keyed 55:chapter: the Meereen group’s show story of 55 shares the pair.',
    },
    '55:305': {
      source: ROAD6_305,
      note: 'Books: the cached synopsis of Chapter 33 (Tyrion VIII): the Selaesori Qhoran bound for Qarth, Moqorro’s evening prayer, dragons in the flames with Tyrion in the middle, the apology over her brother and the blame put on Cersei, the girl storming off, the storm, her saying she does not truly blame him, the time they spend together, the coast of Valyria, the others seeking Daenerys and the tall twisted thing with ten arms on a sea of blood. The girl is unnamed (Penny pending). The Door (55) lists the chapter and orders it, as Tyrion’s relationships of 55 / 305 (#1969) are.',
    },
    '56:312': {
      source: ROAD6_312,
      note: 'Books: the cached synopsis of Chapter 40 (Tyrion IX): becalmed, Tyrion jousting on the girl’s pig for the crew, the ship moving at last into the storm Moqorro had foreseen, the broken mast, Moqorro and others swept overboard, the captain and the cook dead, Tyrion’s splinter wound, nineteen days adrift, the sail and Jorah realising it is a slaver. The Gulf of Grief is left unnamed. The step rule gives 56, as Tyrion’s relationships of 56 / 312 (#1969) are.',
    },
    '57:319': {
      source: ROAD6_319,
      note: 'Books: the cached synopsis of Chapter 47 (Tyrion X): the sale in the Yunkish camp near Meereen, the Westerosi sellsword who tries to buy them, Yezzan buying Tyrion and the girl, Jorah beaten for fighting the slavers, the overseer talked into buying him for the show, the collars in the pavilion, the joust for the guests, the cyvasse wins with Yezzan betting, and the joust to be repeated in Daznak’s Pit. The sellsword stays unnamed: Ben Plumm opens at 329. The overseer (Nurse) and Sweets are unfiled. The step rule gives 57, as Tyrion’s relationships of 57 / 319 (#1969) are.',
    },
    '58:329': {
      source: ROAD6_329,
      note: 'Books: the cached synopsis of Chapter 57 (Tyrion XI): Yezzan dying of the bloody flux, the healer and the clean water, the errand to the well with Penny and Jorah, the slaves’ rumours of Daenerys flying off or dying at Daznak’s Pit, the escape while Yezzan is dying, the Second Sons’ tents, the dwarf Plumm wished to buy, Plumm’s house and Targaryen blood, Plumm recognising Jorah, and the persuasion to let them join instead of taking Tyrion’s head to Cersei for a lordship. The overseer stays unnamed (Nurse is unfiled), and Scar is left out. The step rule gives 58, as Tyrion’s runaway role and relationships of 58 / 329 are.',
    },
    '60:338': {
      source: ROAD6_338,
      note: 'Books: the cached synopsis of Chapter 66 (Tyrion XII): the agreement to join, the promises of gold to the officers and to Plumm the hundred thousand dragons, land and a lordship, the register signed in blood, the armour, the girl’s signs of the flux, her grief for the hog and the dog and Tyrion hiding their likely slaughter, Jorah in a mismatch of armour, the dream of jousting with her brother and the slap, the losing side and the company to turn again. The number of notes is left out, as the chapter page and the Ben Plumm page differ. The step rule gives 60, as Tyrion’s sellsword role and relationships of 60 / 338 are.',
    },
  },
  'rhaegal': {
    '52:277': {
      source: EPISODE_52,
      note: 'Show: the Meereen synopsis (GOT602): the dragons not eating since Daenerys left, Tyrion going below the pyramid with Varys and advancing alone, one dragon then the other emerging, the torch put down, the gentle talk, the locking pin of the first collar, the other turning his head aside to be freed, the dragons retreating. The episode page lists Tyrion II (277) and The Dragontamer (340); the first orders it, as the dragons’ show cards of 52 are.',
    },
    '59:344': {
      source: EPISODE_59,
      note: 'Show: the Meereen synopsis (GOT609): Daenerys riding Drogon into the bay, Rhaegal and Viserion breaking free from captivity beneath the Great Pyramid to join them, a few ships of the fleet burned. No chapter of A Dance with Dragons is listed for 59, so 344 orders it.',
    },
    '60:344': {
      source: EPISODE_60,
      note: 'Show: the Meereen synopsis (GOT610), as for Drogon. No chapter of A Dance with Dragons is listed for it, so 344 orders it.',
    },
    '52:283': {
      source: ME6_283,
      note: 'Books: Daenerys II (site 283), cached synopsis: the dragons she asks to see, Rhaegal and Viserion chained in a pit since the killing of the little girl Hazzea, Drogon not taken and last seen flying north to the Dothraki Sea; Daenerys I (274) for the bones brought to court. The step rule orders it at 52.',
    },
    '54:322': {
      source: ME6_322,
      note: 'Books: Daenerys VIII (site 322), cached synopsis: Quentyn brought to the dragon pit to see her children, Viserion and Rhaegal introduced, Drogon away hunting, she a dragon as well, the advice to leave since he is not safe. Book of the Stranger (54) lists Daenerys VIII and orders it.',
    },
    '52:340': {
      source: ME6_340,
      note: 'Books: The Dragontamer (site 340), cached synopsis: the fight into the pit, Rhaegal’s broken chains since he was last seen there, Viserion’s cave in the ceiling, Viserion drawn first to Pretty Meris as he looks for Daenerys, then trying to leave, the whip, Rhaegal’s fire. Home (52) lists The Dragontamer and orders it.',
    },
    '60:342': {
      source: ME6_342,
      note: 'Books: The Queen’s Hand (site 342), cached synopsis: the rain and the fires of Viserion’s and Rhaegal’s rampage, the pits filled with livestock where the dragons feed, Yunkai’s demand that both dragons die before the hostages are freed. No One (58) lists The Queen’s Hand for the council, a scene this story does not tell; the step rule 51 + ⌊10 × (342 − 272) ÷ 73⌋ = 60 orders it.',
    },
  },
  'viserion': {
    '52:277': {
      source: EPISODE_52,
      note: 'Show: the Meereen synopsis (GOT602), as for Rhaegal: the same scene, told the same way. The episode page lists Tyrion II (277), which orders it.',
    },
    '59:344': {
      source: EPISODE_59,
      note: 'Show: the Meereen synopsis (GOT609), as for Rhaegal. No chapter of A Dance with Dragons is listed for 59, so 344 orders it.',
    },
    '60:344': {
      source: EPISODE_60,
      note: 'Show: the Meereen synopsis (GOT610), as for Drogon. No chapter of A Dance with Dragons is listed for it, so 344 orders it.',
    },
    '52:283': {
      source: ME6_283,
      note: 'Books: Daenerys II (site 283), cached synopsis, as for Rhaegal. The step rule orders it at 52.',
    },
    '54:322': {
      source: ME6_322,
      note: 'Books: Daenerys VIII (site 322), cached synopsis, as for Rhaegal. Book of the Stranger (54) lists Daenerys VIII and orders it.',
    },
    '52:340': {
      source: ME6_340,
      note: 'Books: The Dragontamer (site 340), cached synopsis, as for Rhaegal. Home (52) lists The Dragontamer and orders it.',
    },
    '60:342': {
      source: ME6_342,
      note: 'Books: The Queen’s Hand (site 342), cached synopsis: the rain and the fires of Viserion’s and Rhaegal’s rampage, the pits filled with livestock where the dragons feed, Yunkai’s demand that both dragons die before the hostages are freed. No One (58) lists The Queen’s Hand for the council, a scene this story does not tell; the step rule 51 + ⌊10 × (342 − 272) ÷ 73⌋ = 60 orders it.',
    },
  },
  'missandei': {
    '52:277': {
      source: EPISODE_52,
      note: 'Show: the Meereen synopsis (GOT602): Missandei and Grey Worm on the dragons not eating since Daenerys left, Tyrion on captivity and unchaining, dragons remembering their friends, Missandei who spent time with them when they were little, Tyrion going below the pyramid. The episode page lists Tyrion II (277), which orders it.',
    },
    '53:344': {
      source: EPISODE_53,
      note: 'Show: the Meereen synopsis (GOT603), as for Tyrion: the small talk and games, Varys’s news, Grey Worm for attacking, Missandei advising against it as it would leave Meereen unprotected, the message. No chapter of A Dance with Dragons is listed for it, so 344 orders it.',
    },
    '54:episode': {
      source: EPISODE_54,
      note: 'Show: the Meereen synopsis (GOT604): the one day as a slave and Missandei’s answer, her defence of Daenerys against Razdal’s centuries of slavery, the seven years, the insistence on abolition, the freedmen, the public backing and the private warning. The episode page lists Daenerys VIII (322), which orders it.',
    },
    '58:episode': {
      source: EPISODE_58,
      note: 'Show: the Meereen synopsis (GOT608): the wine in the queen’s honour, Missandei enjoying it and telling a joke about two translators, Grey Worm’s joke and her laughter, the bombardment, the fleet, the slavers come to reclaim their property, Grey Worm in command, Daenerys back with Drogon. The episode page lists The Queen’s Hand (342), which orders it.',
    },
    '59:344': {
      source: EPISODE_59,
      note: 'Show: the Meereen synopsis (GOT609): Daenerys, Tyrion, Missandei and Grey Worm meeting the masters, the terms (leave the city, the Unsullied and Missandei resold into slavery, the dragons slaughtered), the chance to surrender, Drogon flying in. No chapter of A Dance with Dragons is listed for 59, so 344 orders it.',
    },
    '60:344': {
      source: EPISODE_60,
      note: 'Show: the Meereen synopsis (GOT610): Drogon, Rhaegal and Viserion flying over the assembled Dothraki, Ironborn, Dornishmen, men of the Reach and Unsullied, the flagship with Daenerys, in Targaryen black, Tyrion and Varys; the page’s notes place Varys immediately behind Daenerys, next to Missandei. No chapter of A Dance with Dragons is listed for it, so 344 orders it.',
    },
    '52:283': {
      source: ME6_283,
      note: 'Books: Daenerys II (site 283), cached synopsis: the nine killed, Unsullied among them and three freedmen, Mossador one of Missandei’s brothers, the offer to return to Naath, Missandei feeling safer with Daenerys. No season-6 episode lists Daenerys II, so the step rule orders it at 52.',
    },
    '54:chapter': {
      source: ME6_322,
      note: 'Books: Daenerys VIII (site 322), cached synopsis: Hizdahr drunk in her bed and passed out, Missandei hearing that the queen is unhappy and comforting her with talk of Naath, Daenerys falling asleep dreading the reopening of the pits. Book of the Stranger (54) lists Daenerys VIII and orders it; keyed 54:chapter, since her show story of 54 sits at the same pair.',
    },
    '58:327': {
      source: ME6_327,
      note: 'Books: The Discarded Knight (site 327), cached synopsis: only Missandei left in the royal apartments, Barristan’s reflection, Missandei behind him, Daenerys who would not leave without them, the secret meeting Skahaz wishes. The step rule orders it at 58.',
    },
    '58:chapter': {
      source: ME6_342,
      note: 'Books: The Queen’s Hand (site 342), cached synopsis: Missandei the only help in tending Quentyn, the unwilling cupbearers, the Blue Graces who never answered, three days to die, the queen’s bed, the question about the body, sending him back to Dorne, her urging that he sleep since he sleeps very little. No One (58) lists The Queen’s Hand and orders it; keyed 58:chapter, since her show story of 58 sits at the same pair.',
    },
  },
  'grey-worm': {
    '52:277': {
      source: EPISODE_52,
      note: 'Show: the Meereen synopsis (GOT602), as for Missandei: the report, Tyrion’s answer on captivity and on friends, his going below the pyramid. The episode page lists Tyrion II (277), which orders it.',
    },
    '53:344': {
      source: EPISODE_53,
      note: 'Show: the Meereen synopsis (GOT603), as for Tyrion and Missandei. No chapter of A Dance with Dragons is listed for it, so 344 orders it.',
    },
    '54:322': {
      source: EPISODE_54,
      note: 'Show: the Meereen synopsis (GOT604): Grey Worm advocating military force as the envoys enter the harbour, the seven-year offer, the insistence on abolition, the freedmen looking to Grey Worm and Missandei, the public backing and the private warning. The episode page lists Daenerys VIII (322), which orders it.',
    },
    '58:episode': {
      source: EPISODE_58,
      note: 'Show: the Meereen synopsis (GOT608): the drinks, Grey Worm complaining of the taste, not knowing what a joke is, the worst joke he has ever heard and his own joke, his smile, the bombardment, diplomacy failed, Grey Worm’s command and his plan to defend the pyramid instead of fighting on the beach, Daenerys back with Drogon. The episode page lists The Queen’s Hand (342), which orders it, as his show role of 58 is.',
    },
    '59:344': {
      source: EPISODE_59,
      note: 'Show: the Meereen synopsis (GOT609): the meeting with the masters, their demands, the dragons burning ships, the soldiers abandoning their masters at Grey Worm’s invitation, one of three to die, the lowest of the three scapegoated, kneeling and begging Grey Worm, the throats of Razdal and Belicho slit with one slash of his dagger. No chapter of A Dance with Dragons is listed for 59, so 344 orders it.',
    },
    '55:302': {
      source: ME6_302,
      note: 'Books: Daenerys V (site 302), cached synopsis: Grey Worm’s news of the first Astapori refugees and of Astapor burning, the bloody flux contracted under siege, the survivors who waited every day for Daenerys, the separate camp outside the city until the flux passes. The step rule orders it at 55.',
    },
    '54:308': {
      source: ME6_308,
      note: 'Books: Daenerys VI (site 308), cached synopsis: Aggo sent back for Grey Worm and fifty Unsullied, washing and feeding the living, burning the dead, the request that some Unsullied bathe in the sea to be purified by their goddess. Book of the Stranger (54) lists Daenerys VI and orders it.',
    },
    '58:chapter': {
      source: ME6_342,
      note: 'Books: The Queen’s Hand (site 342), cached synopsis: Grey Worm and the captains of the Stalwart Shields, Mother’s Men and Free Brothers with Strong Belwas on the council, Quentyn’s death, the pits closed so as not to attract the dragons, the dragons’ deaths as Yunkai’s only price, the deployment, the targets, the use of the Unsullied; A Wiki of Ice and Fire’s Grey Worm page (cached): a member of the ruling council. No One (58) lists The Queen’s Hand and orders it, as his book role step of 342 is; keyed 58:chapter, since his show story of 58 sits at the same pair.',
    },
  },
  'grazdan-mo-eraz': {
    '54:322': {
      source: EPISODE_54,
      note: 'Show: the Meereen synopsis (GOT604): Razdal with the envoys of Astapor and Volantis, the money for the queen to sail away, Missandei’s defence and Razdal’s centuries of slavery, the seven years with compensation, the end of support for the Sons of the Harpy, the time to consider. The episode page lists Daenerys VIII (322), which orders it.',
    },
    '59:344': {
      source: EPISODE_59,
      note: 'Show: the Meereen synopsis (GOT609) and the episode’s Deaths: Razdal mo Eraz of Yunkai with two other masters, the terms, the surrender, the ships burned, the soldiers’ desertion, one master to die, the lowest of the three scapegoated for not being highborn, Grey Worm slitting the throats of Razdal and Belicho. No chapter of A Dance with Dragons is listed for 59, so 344 orders it, as his deceased status of 59 is.',
    },
  },
  'drogon': {
    '56:episode': {
      source: EPISODE_56,
      note: 'Show: the Dothraki Sea synopsis (GOT606): the halt, Daario about to look for her, the shadow of a dragon, Drogon circling the khalasar and landing with Daenerys on his back, the call to cross the Narrow Sea, every rider her bloodrider. The episode page lists Daenerys X (343), which orders it.',
    },
    '58:342': {
      source: EPISODE_58,
      note: 'Show: the Meereen synopsis (GOT608): the bombardment, the movement on the roofs, the balcony, Daenerys returned with her dragon Drogon. The episode page lists The Queen’s Hand (342), which orders it.',
    },
    '59:344': {
      source: EPISODE_59,
      note: 'Show: the Meereen synopsis (GOT609): the masters’ terms, Drogon flying in, Daenerys riding him into the bay, Rhaegal and Viserion breaking free from captivity beneath the Great Pyramid to join them, a few ships burned. No chapter of A Dance with Dragons is listed for 59, so 344 orders it.',
    },
    '60:344': {
      source: EPISODE_60,
      note: 'Show: the Meereen synopsis (GOT610): the three dragons over the assembled fleet and its peoples, Daenerys on the flagship with Tyrion, Missandei and Varys. No chapter of A Dance with Dragons is listed for it, so 344 orders it.',
    },
    '58:324': {
      source: ME6_324,
      note: 'Books: Daenerys IX (site 324), cached synopsis: Drogon drawn by the blood and screams, the boar seared and eaten, then Barsena, the spear in his neck and the man killed, Hizdahr’s command, two spearmen roasted, the pitmaster broken in two by his tail, another spearman’s innards torn out, the fire at Daenerys, the roll, the whip, the mount, the spear pulled out, the flight. The step rule orders it at 58.',
    },
    '56:chapter': {
      source: ME6_343,
      note: 'Books: Daenerys X (site 343), cached synopsis (a stub): the lair in a small cave on the hill she named Dragonstone, the flights, no way to make him take her back, the walk south, the scout who freezes as Drogon approaches and flees, the call, the mount, the horse devoured and shared, Khal Jhaqo (unfiled) and fifty warriors. Blood of My Blood (56) lists Daenerys X and orders it; keyed 56:chapter, since his show story of 56 sits at the same pair.',
    },
  },
  'barristan-selmy': {
    '51:274': {
      source: ME6_274,
      note: 'Books: Daenerys I (site 274), cached synopsis: Barristan, Lord Commander of her Queensguard, the dead Unsullied, his warning, the Unsullied ill-suited to find the murderers, the Dothraki and the sellsword companies away, the last petitioner’s sack of bones, Barristan speaking up as Daenerys realises they belong to a child. His book role of 274 opens here. No season-6 episode lists Daenerys I, so the step rule orders it at 51.',
    },
    '52:283': {
      source: ME6_283,
      note: 'Books: Daenerys II (site 283), cached synopsis: Barristan’s escape from King’s Landing and Joffrey’s guards, Daenerys denouncing Eddard Stark as a traitor, Stark having argued against killing her in the small council, the dragons in the pit and Drogon flown north. Eddard and Joffrey are left unlinked. No season-6 episode lists Daenerys II, so the step rule orders it at 52.',
    },
    '58:295': {
      source: ME6_295,
      note: 'Books: Daenerys IV (site 295), cached synopsis: the ninety days, Barristan’s disapproval after Hizdahr leaves, his news of Daario’s return, the order to forbid Daario from meeting her directly ever again. No One (58) lists Daenerys IV and orders it.',
    },
    '58:302': {
      source: ME6_302,
      note: 'Books: Daenerys V (site 302), cached synopsis: Skahaz’s requests refused, Barristan advising that she has done a wise thing, the Astapori and the flux, the appeals to use the dragons, Barristan’s appeal to take the battle to the enemy, the Unsullied needed against the Sons of the Harpy, the marriage. No season-6 episode lists Daenerys V; the step rule would give 55, but the story links Skahaz, whose record opens at 58, so 58 orders it.',
    },
    '54:322': {
      source: ME6_322,
      note: 'Books: Daenerys VIII (site 322), cached synopsis: Brown Ben’s explanation (unnamed until 329), Barristan hiding and listening, Plumm truthful, a sellsword not to be trusted, the offer to arrange a meeting with Gylo Rhegan or the Tattered Prince, the warning against Bloodbeard, Meris sent back at the queen’s command, Quentyn summoned at Barristan’s suggestion. Book of the Stranger (54) lists Daenerys VIII and orders it.',
    },
    '58:327': {
      source: ME6_327,
      note: 'Books: The Discarded Knight (site 327), cached synopsis: Daenerys feared dead, Barristan kept from the Yunkish guests through Reznak, Hizdahr guarded by pit fighters, running too slowly after her, Missandei with Skahaz’s message, the stables at sunset, the poisoned locusts meant for Daenerys, the Volantene fleet, the gates to be opened, the conspiracy on condition of proof, the talk with Grey Worm. No season-6 episode lists The Discarded Knight, so the step rule 51 + ⌊10 × (327 − 272) ÷ 73⌋ = 58 orders it.',
    },
    '59:331': {
      source: ME6_331,
      note: 'Books: Chapter 59 of A Dance with Dragons (site 331), cached synopsis: Hizdahr’s court, the Yunkish envoys with Bloodbeard, Groleo’s severed head as payback for Yurkhaz trampled in the panic, three hostages freed, the dragons’ deaths demanded for the rest, Barristan’s reminder that it was an accident, his suspicion at Hizdahr’s lack of reaction, the counsel to the Dornishmen, the coin for the trip, the attempted poisoning revealed, Quentyn’s shocked reaction. No season-6 episode lists the chapter, so the step rule 51 + ⌊10 × (331 − 272) ÷ 73⌋ = 59 orders it.',
    },
    '60:339': {
      source: ME6_339,
      note: 'Books: The Kingbreaker (site 339), cached synopsis: the plan to seize Hizdahr and rule by council until Daenerys returns, “Groleo” as the word, the demand that the Yunkai’i withdraw before battle, the cupbearers spared, Missandei warned, the confrontation in Hizdahr’s chambers, Khrazz (unfiled) killed, Hizdahr begging, the cell until Daenerys returns, the cupbearer’s news that the dragons are loose. Hizdahr’s captured step stays at 342, where the books first tell him held. No season-6 episode lists the chapter, so the step rule 51 + ⌊10 × (339 − 272) ÷ 73⌋ = 60 orders it.',
    },
    '58:342': {
      source: ME6_342,
      note: 'Books: The Queen’s Hand (site 342), cached synopsis: the rain and the fires of Viserion’s and Rhaegal’s rampage, Quentyn burned by Rhaegal (The Dragontamer, 340) and dead after three days in the queen’s bed, Missandei helping to tend him, Barristan reluctantly the Queen’s Hand at the head of the council, the Sons of the Harpy’s nightly murders, the mob demanding Hizdahr’s release, the dragons’ deaths as the only price, “Fire and Blood”, the battle plan, the two Dornishmen sent to the Tattered Prince with Pentos for the hostages. No One (58) lists The Queen’s Hand and orders it, as his book role step of 342 is.',
    },
  },
  'hizdahr-zo-loraq': {
    '51:274': {
      source: ME6_274,
      note: 'Books: Daenerys I (site 274), cached synopsis: Hizdahr, a wealthy Meereenese noble, refused for the sixth time over the fighting pits, Reznak and the Green Grace urging a Meereenese husband, Hizdahr as an option; A Wiki of Ice and Fire’s Hizdahr zo Loraq page (cached), citing Chapter 2: he bought the pits at a reduced price. No season-6 episode lists Daenerys I, so the step rule orders it at 51, as his book record is.',
    },
    '52:283': {
      source: ME6_283,
      note: 'Books: Daenerys II (site 283), cached synopsis: Hizdahr’s seventh plea with former fighters who ask to return to combat, the promise to consider all they have said, the session ended; A Wiki of Ice and Fire’s Hizdahr page (cached), citing Chapter 11: cut hair, shaved beard, a simple robe rather than a tokar. No season-6 episode lists Daenerys II, so the step rule orders it at 52.',
    },
    '58:295': {
      source: ME6_295,
      note: 'Books: Daenerys IV (site 295), cached synopsis: the Green Grace suggesting Hizdahr, his waiting for the summons, no love nor much physical attraction, the promise to end the attacks, the ninety days, the possible acceptance, Barristan’s disapproval after he leaves. No One (58) lists Daenerys IV and orders it.',
    },
    '54:308': {
      source: ME6_308,
      note: 'Books: Daenerys VI (site 308), cached synopsis: the inspection by the man’s house before the wedding, her refusal then consent, the pits refused as a wedding gift, Hizdahr’s word before dinner of Yunkai’s peace for a fee and the freedom to resume slaving, Barristan’s news, her leaving before the dinner. Book of the Stranger (54) lists Daenerys VI and orders it.',
    },
    '56:315': {
      source: ME6_315,
      note: 'Books: Daenerys VII (site 315), cached synopsis: her hesitation about the wedding, the Yunkish ships and siege engines, the Dornishmen and the pact, Quentyn refused, the marriage to Hizdahr; A Wiki of Ice and Fire’s Hizdahr page (cached), citing Chapters 30 and 43: no desire for him, desperate for peace. The step rule orders it at 56, as his husband role step of 315 is.',
    },
    '54:322': {
      source: ME6_322,
      note: 'Books: Daenerys VIII (site 322), cached synopsis: the feast to sign the peace and celebrate the coming reopening of the pits, the slave market outside the city and his answer, his sister and two cousins among the hostages, Skahaz replaced by Marghaz zo Loraq (unfiled) as commander of the Brazen Beasts (Skahaz is left unnamed: his record opens at episode 58), Hizdahr waiting drunk in her bed. Book of the Stranger (54) lists Daenerys VIII and orders it, as his king and Skahaz’s dismissal steps of 322 are.',
    },
    '58:324': {
      source: ME6_324,
      note: 'Books: Daenerys IX (site 324), cached synopsis: the visit with her husband to the pits, the locusts and Belwas, the fights announced, the lions against the dwarfs forbidden, Drogon, the spear, Hizdahr’s command to his spearmen, the flight; A Wiki of Ice and Fire’s Hizdahr page (cached), citing Chapter 52: the spiced locusts offered and declined, a king without his queen. The step rule orders it at 58.',
    },
    '59:331': {
      source: ME6_331,
      note: 'Books: Chapter 59 (site 331), cached synopsis: Marghaz at the head of the Brazen Beasts, Reznak’s strong voice, the envoys with Bloodbeard, Groleo’s head, Yurkhaz’s death, the dragons’ deaths demanded for the last hostages, Barristan’s suspicion at his lack of reaction; A Wiki of Ice and Fire’s Hizdahr page (cached), citing Chapter 59: he states that he must ponder their request. The step rule orders it at 59.',
    },
    '60:339': {
      source: ME6_339,
      note: 'Books: The Kingbreaker (site 339), cached synopsis: the pretext of a message, the questions about the Sons of the Harpy and the attempt on Daenerys, the denials, the sword, Khrazz called and killed, the begging, the cell until Daenerys returns, the cupbearer and the dragons loosed on the city. His captured step stays at 342. The step rule orders it at 60.',
    },
    '58:342': {
      source: ME6_342,
      note: 'Books: The Queen’s Hand (site 342), cached synopsis: the mob outside the pyramid demanding Hizdahr’s release and the dragons destroyed, the Sons of the Harpy’s murders resumed since his arrest (three, then nine, then twenty-nine a night), the council and its battle plan. No One (58) lists The Queen’s Hand and orders it, as his captured step of 342 is.',
    },
  },
  'skahaz-mo-kandaq': {
    '58:302': {
      source: ME6_302,
      note: 'Books: Daenerys V (site 302), cached synopsis: Hizdahr followed at her order, the eleven pyramids, twenty-six days without an attempted murder, the surmise that he is one of the Sons of the Harpy, the questioning refused, the blockading fleets’ family members in Meereen as hostages, rejected. His first scene after his gate (295, where he is only named). The step rule would give 55; a later step never takes an episode before his record’s, so 58 orders it, as his record is.',
    },
    '58:327': {
      source: ME6_327,
      note: 'Books: The Discarded Knight (site 327), cached synopsis: the message through Missandei, the stables at sunset, the locusts Belwas ate poisoned by the Sons of the Harpy to kill Daenerys, the Volantene fleet, Hizdahr opening the gates, Grey Worm to be spoken to, the conspiracy on condition of proof. The step rule gives 58, his record’s episode, which orders it.',
    },
    '60:339': {
      source: ME6_339,
      note: 'Books: The Kingbreaker (site 339), cached synopsis: the plan to seize Hizdahr and rule by council, the word, Skahaz present in the throne room with the Brazen Beasts ready to kill the delegation at a command, Hizdahr’s horrified reaction a sham and a pretext to kill the dragons before the Volantene fleet, the rescue of Jhogo, Hero and Daario too dangerous, better for Daenerys if Daario died, retaliation in kind on their own hostages, the cupbearers refused, everything ready by nightfall. The step rule orders it at 60.',
    },
    '58:342': {
      source: ME6_342,
      note: 'Books: The Queen’s Hand (site 342), cached synopsis: Skahaz at dawn, the Green Grace not returned, the angry mob demanding Hizdahr’s release, twenty-nine killed in the night, the hostages refused again, the council, the Green Grace’s return with the refusal, the six trebuchets flinging corpses. No One (58) lists The Queen’s Hand and orders it, as his book role step of 342 is.',
    },
  },
  'quentyn-martell': {
    '51:278': {
      source: ME6_278,
      note: 'Books: The Merchant’s Man (site 278), cached synopsis: the Prince of Dorne’s son disguised as a wineseller’s servant, sent by his father to marry Daenerys, the corsairs and the three dead (Kedry, Willam Wells, Cletus Yronwood, unfiled), no ship willing to risk Slaver’s Bay, the Adventure’s captain at three times the fare, the fear of murder or slavery, the duty that keeps him from turning back, the Windblown recruiting on their way to Yunkai, Archibald’s other way. Gerris and Archibald are pending, so they are unnamed. No season-6 episode lists the chapter, so the step rule 51 + ⌊10 × (278 − 272) ÷ 73⌋ = 51 orders it, as his record is.',
    },
    '54:297': {
      source: ME6_297,
      note: 'Books: The Windblown (site 297), cached synopsis: the false names, the goal of reaching Daenerys in Meereen, the company paid by Yunkai against Astapor and camped three miles from its gates, the rumours about Daenerys, the march toward Meereen, the Tattered Prince playing both sides, the Westerosi men chosen (Quentyn and his companions among them) under Pretty Meris to defect. No season-6 episode lists the chapter, so the step rule 51 + ⌊10 × (297 − 272) ÷ 73⌋ = 54 orders it, as his role step of 297 is.',
    },
    '56:315': {
      source: ME6_315,
      note: 'Books: Daenerys VII (site 315), cached synopsis: the three Dornishmen who defected to Daario, their identities revealed, the secret marriage pact made in Braavos between Dorne and the Targaryens for Viserys and Arianne, her laughter, the refusal, the last plea before the wedding, the marriage to Hizdahr. Viserys and Arianne are left unlinked. The step rule orders it at 56, as his role step of 315 is.',
    },
    '54:322': {
      source: ME6_322,
      note: 'Books: Daenerys VIII (site 322), cached synopsis: Quentyn’s revelation of the Windblown orders, Daario’s rage, Grey Worm’s intervention, Quentyn summoned at Barristan’s suggestion, the dragon pit and her children Viserion and Rhaegal, she a dragon as well, the advice to leave since Daario and Hizdahr could see him as a threat, his refusal. Book of the Stranger (54) lists Daenerys VIII and orders it.',
    },
    '59:331': {
      source: ME6_331,
      note: 'Books: Chapter 59 (site 331), cached synopsis: Barristan seeing the Dornishmen at court, his companionship with Prince Lewyn Martell, his Kingsguard colleague (Lewyn is left unlinked, and his kinship to Quentyn unstated), the suspicion about the locusts and a Dornish marriage, then the envoys and Groleo’s head, the counsel to return to Dorne, the king’s notice, the coin for the trip, the poisoning revealed, Quentyn’s shocked reaction. The step rule orders it at 59.',
    },
    '59:332': {
      source: ME6_332,
      note: 'Books: The Spurned Suitor (site 332), cached synopsis: Gerris, who has paid three Windblown to arrange the meeting with the Tattered Prince, urging Quentyn to heed Barristan, Quentyn’s fear of returning empty-handed, his friends free to go and staying, the door with a purple lotus, on the way the dragons as the reason they came and his Targaryen blood, the cellar, double Yunkai’s pay once in Dorne, the Prince unmoved, the plan to steal one of the two dragons, Pentos as the price. The step rule 51 + ⌊10 × (332 − 272) ÷ 73⌋ = 59 orders it.',
    },
    '52:340': {
      source: ME6_340,
      note: 'Books: The Dragontamer (site 340), cached synopsis: the Windblown’s help, the pit of Rhaegal and Viserion, the fight with the four guards, slain, Quentyn almost slain by a spear, Rhaegal free of his chains, Viserion’s cave in the ceiling, the attempt to dominate them as he had seen Daenerys do with Drogon, the whip on Viserion, Rhaegal’s fire. His deceased status waits for 342. Home (52) lists The Dragontamer and orders it, as his relationship snapshot of 340 is.',
    },
    '58:342': {
      source: ME6_342,
      note: 'Books: The Queen’s Hand (site 342), cached synopsis: three days to die after Rhaegal’s fire (The Dragontamer, 340), the queen’s bed, Missandei the only help, the plan to send him back to Dorne, the council’s contempt for the prince’s actions, his imprisoned companions and the call for their execution, the ship and the bones in exchange for the message to the Tattered Prince. No One (58) lists The Queen’s Hand and orders it, as his deceased status of 342 is.',
    },
  },
  'tattered-prince': {
    '54:297': {
      source: ME6_297,
      note: 'Books: The Windblown (site 297), cached synopsis: the company of two thousand led by a Pentoshi noble, paid by Yunkai against Astapor, the orders to hunt the Astapori survivors and drive them away from Yunkai, playing both sides, the Westerosi men chosen, Pretty Meris to command them, defecting to the Second Sons or the Stormcrows with believable justifications; A Wiki of Ice and Fire’s Tattered Prince page (cached), citing Chapter 25: he is unaware of Quentyn’s identity or goals. No season-6 episode lists the chapter, so the step rule orders it at 54, as his record is.',
    },
    '54:322': {
      source: ME6_322,
      note: 'Books: Daenerys VIII (site 322), cached synopsis: the four sellsword captains (the Tattered Prince for the Windblown) among the seven hostages held by Daenerys, her own seven in the Yunkish camp, her hope to sway the Windblown, Meris sent back through Barristan as a gesture of her regard, knowing their captain will get the message. Book of the Stranger (54) lists Daenerys VIII and orders it.',
    },
    '59:332': {
      source: ME6_332,
      note: 'Books: The Spurned Suitor (site 332), cached synopsis: the meeting behind the purple lotus door, the cellar, the mail, one man more than agreed, his resentment over the imprisonment of several of his best men, double the Yunkai pay, unmoved, the plan to steal one of the two dragons, Pentos named; A Wiki of Ice and Fire’s Tattered Prince page (cached), citing Chapter 60: he saw Yurkhaz zo Yunzak die. The step rule orders it at 59.',
    },
  },
  'victarion-greyjoy': {
    '57:328': {
      source: ME6_328,
      note: 'Books: The Iron Suitor (site 328), cached synopsis: anchored near the Isle of Cedars outside Slaver’s Bay, sent by King Euron to bring Daenerys to him, his plan to wed her himself, the festering shield hand from the taking of the Shields (Talbert Serry, unfiled), Maester Kerwin (unfiled), the Volantene fleet, half his fleet regathered, the Grief and Moqorro swept overboard from the Selaesori Qhoran, the prophecy, the healing, the maester killed, Meereen. The ship’s passenger is left out, since Tyrion’s road is #1978’s. The Broken Man (57) lists The Iron Suitor and orders it.',
    },
    '59:335': {
      source: ME6_335,
      note: 'Books: Chapter 63 of A Dance with Dragons (site 335), cached synopsis: the burned arm stronger than ever, the crew’s unease, the red god’s help, the captured ships and the prophecies, the seven Lysene bed slaves burned for the Drowned God and R’hllor, the favourable wind, sixty ships, the glyphs on Euron’s horn, no mortal man can blow it and live. The horn’s name, what it does to dragons and the two-gods quote are left out, as only quotations give them. No season-6 episode lists the chapter, so the step rule 51 + ⌊10 × (335 − 272) ÷ 73⌋ = 59 orders it.',
    },
  },
  // Tyrion’s road and the Golden Company (#1978).
  'illyrio-mopatis': {
    '51:273': {
      source: ROAD6_273,
      note: 'Books: the cached synopsis of Chapter 1 (Tyrion I): Tyrion carried off the ship in a barrel to Illyrio’s house in Pentos, his passage owed to Varys, the dish of mushrooms, the goading, Illyrio eating some himself, the question of Tyrion’s intentions, Stannis at the Wall, Myrcella in Dorne, a saviour from across the sea, the dragon with three heads. Illyrio’s courtesan is left out. No season-6 episode lists the chapter, so the step rule 51 + ⌊10 × (273 − 272) ÷ 73⌋ = 51 orders it, as Illyrio’s relationships of 51 / 273 (#1969) are.',
    },
    '51:277': {
      source: ROAD6_277,
      note: 'Books: the cached synopsis of Chapter 5 (Tyrion II): the litter out of Pentos toward the Rhoyne, Tyrion and a sellsword to meet Daenerys in Volantis while Illyrio smooths the way, Tyrion’s suspicion, Daenerys young and fearful in Illyrio’s house, the post of master of coin Viserys promised, the two thieves of Pentos, and, days later, the Golden Company persuaded to break its contract with Myr. The sellsword stays unnamed: Griff’s book record opens at 280. The guards on her door and Illyrio’s second wife are left out. No season-6 episode lists the chapter, so the step rule gives 51, as Illyrio’s relationships of 51 / 277 (#1969) are.',
    },
    '52:280': {
      source: ROAD6_280,
      note: 'Books: the cached synopsis of Chapter 8 (Tyrion III): the litter stopped at dawn, Haldon and Duck taking on Illyrio’s supplies and the dwarf, Illyrio giving his name as Yollo, the ride to the river, the letter from Illyrio that Griff reads on the boat; Illyrio’s card on Tyrion (#1969) for the hand-off to go on with Griff to Daenerys. Haldon and Duck are not called halfmaester and knight here, as only the book’s later scenes show them so to Illyrio’s side. The step rule gives 52, as Illyrio’s relationships of 52 / 280 (#1969) are.',
    },
  },
  'griff': {
    '52:280': {
      source: ROAD6_280,
      note: 'Books: the cached synopsis of Chapter 8 (Tyrion III): the poleboat at Ghoyan Drohe, the boy and his father Griff aboard, Haldon and Duck bringing Illyrio’s supplies and the dwarf, the letter telling of Tyrion’s murder of his father, Griff’s mistrust, the promise to serve Daenerys, the question whether the dragons are a sailor’s tale, the threat to his tongue, and Tyrion’s doubt that Griff is an ordinary sellsword, as he reads and knighted Duck himself. Nothing says who Griff or his son is before 290. The step rule gives 52, Griff’s gate, as his relationships of 52 / 280 (#1969) are.',
    },
    '52:286': {
      source: ROAD6_286,
      note: 'Books: the cached synopsis of Chapter 14 (Tyrion IV): the ban on wine, the dragonlore Tyrion must write down for Griff, the motley and the fool’s role, Duck training the boy, Griff shoulder-charging Duck into the river and throwing the laughing Tyrion overboard. The boy is only Griff’s son. No season-6 episode lists the chapter, so the step rule 51 + ⌊10 × (286 − 272) ÷ 73⌋ = 52 orders it; Griff’s relationships have no snapshot here (#1969).',
    },
    '53:290': {
      source: ROAD6_290,
      note: 'Books: the cached synopsis of Chapter 18 (Tyrion V): the fog, the ruins of Chroyane, Griff fearing an attack and ordering the boy below with the septa, Tyrion revealing what he has deduced of the boy and of Griff as Jon Connington, the former Hand, his own Lannister roots, no time to discuss it, the stone men and Tyrion dragged into the water. Tyrion’s guess is hedged, as #1969’s cards are; the septa is unnamed, as Lemore opens at 294. The step rule gives 53, as Griff’s identity step and relationships of 53 / 290 are.',
    },
    '54:294': {
      source: ROAD6_294,
      note: 'Books: the cached synopsis of Chapter 22 (Tyrion VI): Tyrion rescued by Jon Connington, the vinegar against greyscale, the boat docked at Selhorys under threat of a khalasar, the prince kept aboard, Haldon sent into the town for information with Tyrion, the Westerosi stranger who takes Tyrion prisoner; the Haldon page, citing Chapter 22, for Griff sending Haldon, and the Lemore page for her part in the treatment. The step rule gives 54, as Griff’s relationships of 54 / 294 (#1969) are.',
    },
    '54:296': {
      source: ROAD6_296,
      note: 'Books: the cached synopsis of Chapter 24 (The Lost Lord): Connington going on to Volon Therys after Tyrion’s disappearance with Haldon and the prince, the camp of the Golden Company, the prince presented as Rhaegar’s son, the officers’ dismay that Daenerys stays in Meereen, the commander’s other offers, Aegon’s proposal, first Tyrion’s, to sail for Westeros, every officer but the commander enthusiastic, Connington satisfied in his quarters, his hope to see his ward on the Iron Throne and the greyscale spreading in his hand; the Lemore page, citing Chapter 24, for her displeasure. The commander stays unnamed: Harry Strickland opens at 333. The step rule gives 54, as Griff’s affiliation step and relationships of 54 / 296 are.',
    },
    '59:333': {
      source: ROAD6_333,
      note: 'Books: the cached synopsis of Chapter 61 (The Griffin Reborn): the landing at Cape Wrath, Griffin’s Roost taken unawares with four men lost, the maester thrown from his tower, Jon leaving the officers for the battlements, Stoney Sept and its cost to Rhaegar, the vow not to fail Aegon as he failed his father, the staff swearing loyalty, Haldon’s marriage proposal refused, the greyscale treated with wine in private, the prince arriving four days later with Duck as first of his Kingsguard against Jon’s advice, Storm’s End in ten days, and the prince to lead the attack. Ronnet’s kin and Stannis are left out. The step rule gives 59, as Griff’s lordship step and relationships of 59 / 333 are.',
    },
  },
  'young-griff': {
    '54:296': {
      source: ROAD6_296,
      note: 'Books: the cached synopsis of Chapter 24 (The Lost Lord): the camp near Volon Therys, the young man presented as Prince Aegon, son of Rhaegar, the officers’ dismay at Daenerys staying in Meereen, his proposal, earlier Tyrion’s, to sail for Westeros with hope of support from Dorne and Daenerys crossing to join him, every officer enthusiastic but the commander, the tour of the camp. He is “presented as”, as his record’s summary says. The commander stays unnamed (Harry Strickland opens at 333). The Lost Lord is his gate; the step rule gives 54, as his relationships of 54 / 296 (#1969) are.',
    },
    '59:333': {
      source: ROAD6_333,
      note: 'Books: the cached synopsis of Chapter 61 (The Griffin Reborn): the prince arriving four days later with Duck, the first of his Kingsguard, Jon’s argument for men of renown or younger sons of great lords, the prince wanting men willing to die for him, the plan to take Storm’s End in ten days, the prince agreeing and leading the attack himself. The Kingslayer comparison is left out. The step rule gives 59, as his landing step and relationships of 59 / 333 are.',
    },
  },
  'haldon': {
    '52:280': {
      source: ROAD6_280,
      note: 'Books: the cached synopsis of Chapter 8 (Tyrion III): Haldon Halfmaester and Duck taking on Illyrio’s supplies and the dwarf called Yollo, the ride, the test of book knowledge, the boat at Ghoyan Drohe; the Haldon page, citing Chapter 8, for Tyrion’s caution around him. The step rule gives 52, Haldon’s gate, as his relationships of 52 / 280 (#1969) are.',
    },
    '52:286': {
      source: ROAD6_286,
      note: 'Books: the cached synopsis of Chapter 14 (Tyrion IV): Haldon educating the boy in geometry, languages and history with Tyrion joining, the cyvasse game, Tyrion never having beaten him, the wager of information for want of coin, Haldon taking the bet and losing; the Haldon page, citing Chapter 14, for his confidence. The boy is only Griff’s son. No season-6 episode lists the chapter, so the step rule 51 + ⌊10 × (286 − 272) ÷ 73⌋ = 52 orders it; Haldon’s relationships have no snapshot here (#1969).',
    },
    '54:294': {
      source: ROAD6_294,
      note: 'Books: the cached synopsis of Chapter 22 (Tyrion VI): Haldon taking Tyrion into Selhorys, the inn and the bribed customs officer, Daenerys still in Meereen, the Yunkish propaganda and bribes to Volantis, the red priests supporting her, the brothel and the stranger; the Haldon page, citing Chapter 22, for the pricked toes and fingers and for Griff sending him, and the Lemore page for her help with the vinegar. Qavo Nogarys and Benerro are unfiled. The step rule gives 54, as Haldon’s relationships of 54 / 294 (#1969) are.',
    },
    '59:333': {
      source: ROAD6_333,
      note: 'Books: the cached synopsis of Chapter 61 (The Griffin Reborn): Haldon interpreting the letters to learn where the scattered company is, his suggestion to offer the hands of the prince and of Jon in marriage, Jon’s refusal; the Haldon page, citing Chapter 61, for the castle maester’s duties after the maester was killed. The step rule gives 59, as Haldon’s acting maester step and relationships of 59 / 333 are.',
    },
  },
  'duck': {
    '52:280': {
      source: ROAD6_280,
      note: 'Books: the cached synopsis of Chapter 8 (Tyrion III): Rolly Duckfield with Haldon at the litter, the dwarf, the tales of river pirates and the Shrouded Lord, the story of his knighting by Griff and of his unusual name, Ghoyan Drohe; Griff’s card on Duck (#1969) for Griff taking him on. His full name is left out, as the record is Duck. The step rule gives 52, Duck’s gate, as his relationships of 52 / 280 (#1969) are.',
    },
    '52:286': {
      source: ROAD6_286,
      note: 'Books: the cached synopsis of Chapter 14 (Tyrion IV): breaking their fast, Duck training the boy with swords, Griff shoulder-charging Duck into the river, Tyrion laughing and thrown overboard. The boy is only Griff’s son. No season-6 episode lists the chapter, so the step rule 51 + ⌊10 × (286 − 272) ÷ 73⌋ = 52 orders it; Duck’s relationships have no snapshot here (#1969).',
    },
    '59:333': {
      source: ROAD6_333,
      note: 'Books: the cached synopsis of Chapter 61 (The Griffin Reborn): the prince arriving four days later with Duck, the first member of his Kingsguard, Jon’s disapproval, men of renown, knights willing to die for the prince; the Rolly Duckfield page, citing Chapter 61, for his part in the landing and Jon thinking him solid and true. The step rule gives 59, as Duck’s Kingsguard step and relationships of 59 / 333 are.',
    },
  },
  'lemore': {
    '54:294': {
      source: ROAD6_294,
      note: 'Books: the cached synopsis of Chapter 22 (Tyrion VI) for the rescue, the vinegar and Selhorys; the Lemore page, citing Chapter 22, for the water forced from his lungs, the help with the vinegar, the white septa’s robes put off for a merchant’s daughter’s dress because the city worships R’hllor, and Tyrion unable to work out who she is. Tyrion IV and V (286, 290) show her unnamed, before her gate. The step rule gives 54, Lemore’s gate, as her relationships of 54 / 294 (#1969) are.',
    },
    '54:296': {
      source: ROAD6_296,
      note: 'Books: the cached synopsis of Chapter 24 (The Lost Lord) for the camp and the presentation; the Lemore page, citing Chapter 24, for the title Lady, her displeasure at the reveal, and Jon fond of her but not needing her approval. Her septa’s robes and the stormlands are left for later chapters. The step rule gives 54, as her relationships of 54 / 296 (#1969) are.',
    },
  },
  'widow-of-the-waterfront': {
    '55:299': {
      source: ROAD6_299,
      note: 'Books: the cached synopsis of Chapter 27 (Tyrion VII): the widow, a former slave and widow of a triarch, sympathetic to Daenerys, Jorah’s request for passage, her distrust, the attack of the dwarf girl, the cog for Qarth and Benerro’s vision, the message from the slaves; her page, citing Chapter 27, for the gloves, the news of the Golden Company, her relenting when Tyrion speaks honestly, the girl given wine and new clothes, and Volantis being unsafe for dwarfs. Benerro is unfiled and stays “the high priest”. The Door (55) lists the chapter and orders it; it is her gate, as her relationships of 55 / 299 (#1969) are.',
    },
  },
  'moqorro': {
    '55:305': {
      source: ROAD6_305,
      note: 'Books: the cached synopsis of Chapter 33 (Tyrion VIII): the evening prayer Moqorro leads, dragons in the flames with Tyrion in the middle, the coast of Valyria, the others seeking Daenerys, the shadows and the tall twisted thing with one black eye and ten arms on a sea of blood; the Moqorro page, citing Chapter 33, for Benerro sending him to Daenerys and the five soldiers of the Fiery Hand, here “soldiers of the temple”. The Door (55) lists the chapter and orders it; it is his gate, as his relationships of 55 / 305 (#1969) are.',
    },
    '56:312': {
      source: ROAD6_312,
      note: 'Books: the cached synopsis of Chapter 40 (Tyrion IX): the becalmed cog, the ship moving, the storm front, Moqorro declaring it the storm of his visions and the reason the ship will not reach Qarth, the broken mast, Moqorro and others swept overboard. The step rule gives 56, as his missing step and relationships of 56 / 312 are.',
    },
    '57:328': {
      source: ROAD6_328,
      note: 'Books: the cached synopsis of Chapter 56 (The Iron Suitor): the Grief happening upon Moqorro, swept overboard from the Selaesori Qhoran, the claim that Victarion will die unless the priest helps him, the healing, the maester killed; the Moqorro page, citing Chapter 56, for the ten days, the wreckage, the ironborn wanting him dead and his calm. The page also has Moqorro ask for the maester’s death; the story keeps the synopsis, where Victarion has him killed, as the Meereen group’s Victarion story and #1969’s card do. The Broken Man (57) lists the chapter and orders it, as his alive step and relationships of 57 / 328 are.',
    },
    '59:335': {
      source: ROAD6_335,
      note: 'Books: the cached synopsis of Chapter 63 (Victarion’s Chapter 63): the crew’s unease at Moqorro, the captured ships and his prophecies, sixty ships, the seven Lysene bed slaves burned for the Drowned God and R’hllor, the favourable wind, the glyphs on the horn Euron gave him, no mortal man can blow it and live, the claim with blood; the Moqorro page, in its account of the same voyage, for binding dragons to his will. The horn’s name and the new robes are left out (the robes’ chapter is an owner check of #1958). The step rule gives 59, as his relationships of 59 / 335 (#1969) are.',
    },
  },
  'yezzan-zo-qaggaz': {
    '57:319': {
      source: ROAD6_319,
      note: 'Books: the cached synopsis of Chapter 47 (Tyrion X): Tyrion and Penny sold to Yezzan, immensely fat, the Westerosi sellsword who tries to buy them, Jorah bought at Tyrion’s urging through Nurse, the pavilion and his other treasures, the collars, the joust for the guests including Yurkhaz zo Yunzak, the cyvasse bets and the joust to be repeated in Daznak’s Pit; the Yezzan page, citing Chapter 47, for the bidding war. The sellsword captain stays unnamed (Ben Plumm opens at 329); Nurse, Sweets and Yurkhaz are unfiled. It is his gate; the step rule gives 57, as his relationships of 57 / 319 (#1969) are.',
    },
    '58:329': {
      source: ROAD6_329,
      note: 'Books: the cached synopsis of Chapter 57 (Tyrion XI): Yezzan dying of the bloody flux, the healer and the clean water, Nurse dead of the flux the night before, Scar sending Tyrion and Penny with Jorah, the well, and the escape to the Second Sons while Yezzan is on the verge of death. Nurse and Scar are unfiled. His death is told at 332 and stays out. The step rule gives 58, as his ill step and relationships of 58 / 329 are.',
    },
  },
  'ben-plumm': {
    '58:329': {
      source: ROAD6_329,
      note: 'Books: the cached synopsis of Chapter 57 (Tyrion XI): the Second Sons’ tents, the dwarf Plumm wished to buy brought to the captain, Tyrion revealing he knows that Plumm knows who he is, House Plumm and its Targaryen blood, Plumm recognising Jorah, the lordship from Cersei refused for a place in the company, the game of cyvasse; the Ben Plumm page for his going over to Yunkai. It is his gate; the step rule gives 58, as his relationships of 58 / 329 (#1969) are.',
    },
    '60:338': {
      source: ROAD6_338,
      note: 'Books: the cached synopsis of Chapter 66 (Tyrion XII): the agreement to join, the promises to the officers, the hundred thousand dragons with land and a lordship for Plumm, the register signed in blood, the armour; the Ben Plumm page, citing Chapter 66, for the same terms. The number of notes is left out, as the two pages differ. The step rule gives 60, as his relationships of 60 / 338 (#1969) are.',
    },
  },
  'harry-strickland': {
    '59:333': {
      source: ROAD6_333,
      note: 'Books: the cached synopsis of Chapter 61 (The Griffin Reborn): the company landed and scattered along the coast by the ships from Essos, Griffin’s Roost, Storm’s End; the Harry Strickland page, citing Chapter 61, for his weariness and reluctance to fight, Jon thinking him a coward, and the war council where Harry advises waiting for the company to regroup while Jon and Aegon decide to advance. It is his gate; the step rule gives 59, as his relationships of 59 / 333 (#1969) are.',
    },
  },
}
