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
}
