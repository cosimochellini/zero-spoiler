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
    '56:326': {
      source: EPISODE_56,
      note: 'Show: the King’s Landing synopsis (GOT606): Mace’s army and pompous speech, the march with Jaime and Olenna in her litter, Jaime’s demand, the High Sparrow’s answer that Margaery has atoned by bringing another into the Faith, Tommen’s appearance and speech, Jaime stripped of the Kingsguard in the throne room and ordered to help Walder Frey at Riverrun. Cersei I (326), which the episode page lists for the Tyrell army, orders it; Jaime’s show role step is pinned at 56.',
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
      note: 'Books: A Wiki of Ice and Fire’s cached synopsis of Bran I: the party through the haunted forest, Summer and Hodor ridden, Meera’s doubts about the guide, Sam and Gilly saved, the black hands, the five dead men in black. Bran I (276) is listed by no season-6 episode page, so the step rule’s formula, 51 + ⌊10 × 4 ÷ 73⌋, orders it at 51; every record it links is open there.',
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
      note: 'Show: the Beyond the Wall synopsis (GOT602) and the Game of Thrones Wiki’s Bran and Hodor pages: young Ned and Benjen trained by Rodrik, Ned’s sister, Old Nan, Wylis, the pull out of the vision, the old name tried on Hodor, Meera mourning Jojen. The episode page lists Bran III (306) for the vision, which orders it. Ned’s sister is not named before Lyanna Mormont opens at 57.',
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
      note: 'Show: the Beyond the Wall synopsis (GOT610) and the Bran page: the weirwood near the Wall, the dead unable to cross, Bran ready because he must be, the tower, Lyanna dying, the plea for her son, Jon’s eyes. The page lists only earlier books’ chapters for the scene, so 344 orders it.',
    },
  },
  'hodor': {
    '51:276': {
      source: BTW6_276,
      note: 'Books: the cached synopsis of Bran I: Hodor carrying Bran, Bran slipping into him and his dislike of it, the wildling village found through Summer, the four close to starving, no fire until Coldhands brings the pig near dawn. Bran I (276) is listed by no season-6 episode page, so the step rule’s formula, 51 + ⌊10 × 4 ÷ 73⌋, orders it at 51; every record it links is open there.',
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
      note: 'Show: the Game of Thrones Wiki’s Hodor page, citing Home (GOT602): Wylis the stablehand who could talk, Ned’s sister helped down from her horse, the sparring suggested and stopped by Old Nan, the old name tried, Hodor carrying Bran out to Meera and back. The episode page lists Bran III (306) for the vision, which orders it.',
    },
    '55:344': {
      source: EPISODE_55,
      note: 'Show: the Beyond the Wall synopsis (GOT605) and the Hodor page: the frightened Hodor, Bran entering Hodor and Wylis, the sled and the tunnel, the door, Meera’s cry, the wights tearing at him, Wylis’s fit and the words slurring into his name. No Dance chapter is listed, so 344 orders it, as Hodor’s show death of 55 / 344 does.',
    },
  },
  'summer-direwolf': {
    '51:276': {
      source: BTW6_276,
      note: 'Books: the cached synopsis of Bran I: Bran inside Summer, the village found, the five dead men in black, the pack and its leader with a warg’s eyes, the pack won, the best of the meat. Varamyr, whose wolves these were, is pending and left out. Bran I (276) is listed by no season-6 episode page, so the step rule’s formula, 51 + ⌊10 × 4 ÷ 73⌋, orders it at 51; every record it links is open there.',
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
      note: 'Show: the Benjen page, citing The Winds of Winter (GOT610), and the episode synopsis: the weirwood near the Wall, the spells that keep the dead from crossing, fighting for the living, Bran’s thanks, riding off. The page lists only earlier books’ chapters for the scene, so 344 orders it. Who asks why he stops is left out: the episode synopsis says Bran and the Benjen page says Meera.',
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
      note: 'Show: the Meera page, citing The Winds of Winter (GOT610), and the episode synopsis: the weirwood near the Wall, Benjen’s farewell and the spells of the Wall, Meera’s doubt and Bran’s answer, Meera watching warily as he touches the tree. The page lists only earlier books’ chapters for the scene, so 344 orders it.',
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
      note: 'Books: A Wiki of Ice and Fire’s cached Coldhands page and the Bran I synopsis, both on Chapter 4: the elk and the ravens, the foes he goes back for, the village, the pig and the fire before dawn, his fear of the flames, the dead men he does not deny, the black hands, the face he will not show. Bran I (276) is listed by no season-6 episode page, so the step rule’s formula, 51 + ⌊10 × 4 ÷ 73⌋, orders it at 51; every record it links is open there.',
    },
    '56:285': {
      source: COLDHANDS_AWOIAF,
      note: 'Books: the cached Coldhands page, citing Chapter 13: the elk’s collapse, the blessing in an unknown tongue, the butchering with Meera, the dwindling ravens, the fight below the cave, kept out; the Bran II synopsis for the Others sensed and the wards. Blood of My Blood (56), the first season-6 episode to list Bran II (285), orders it; every record it links is open there. It matches his books role step of 56 / 285.',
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
}
