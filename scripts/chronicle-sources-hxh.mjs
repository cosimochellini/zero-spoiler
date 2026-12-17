/**
 * Which wiki page settles each Hunter x Hunter chronicle story's episode, and
 * what the verification passes found there (#762). Keyed by character id and
 * then by episode, like `CHRONICLE_SOURCES`; the title and the episode come
 * from the chronicle data. Mutually exclusive stories in the same episode
 * use `episode:source` keys so each medium cites its own evidence, and the
 * manga-only Kakin stories, all at the anime's last episode, use
 * `episode:chapter` keys.
 */
export const HUNTER_X_HUNTER_SOURCES = {
  'gon-freecss': {
    '1': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_1_(2011)',
      note: "Checked on the episode page: the swamp fish, Mito's night-before talk, the storm warning by smell and birds, and the dive for Katzo with the two holding his legs all fall in this episode.",
    },
    '4': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_4_(2011)',
      note: 'The episode page has Gon waiting for Leorio, the shared reasons, and the race to the exit where Satotz rules a tie.',
    },
    '16': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_16_(2011)',
      note: "The page covers the badge hooked from Hisoka, the dart paralysis, Hisoka killing the thief and handing back both badges, and the punch with the condition. Gon's two days of rod practice come from episode 15, so the story is not early.",
    },
    '19': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_19_(2011)',
      note: 'The match runs from the arm break through the leg and death threats to Hanzo conceding, then knocking Gon out; Gon is the first to pass.',
    },
    '21': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_21_(2011)',
      note: "Gon breaks Illumi's arm in front of the examinees, then outside gets the answer that Killua is at Kukuroo Mountain; he leaves with Kurapika and Leorio the same day.",
    },
    '29': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_29_(2011)',
      note: 'Arrival, the one-push first match and the rooms at the 100th floor are in episode 27 and chapters 44 and 46; the barrier is in episode 28 and chapter 47; the opened nodes, Ten, the walk through the barrier and Hisoka’s one-win condition close episode 29 and chapter 48.',
    },
    '30': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_30_(2011)',
      note: 'Corrected after review: the ban is not until he heals: it outlasts his healing in Chapter 52 and Episode 31. The next-day booking and Wing’s advice to wait are in episode 29 and chapter 49; the tops hitting anything in their path, Tornado Top, Zetsu without knowing it, the broken arm, and the ban on Nen with the thread on his finger are in episode 30 and chapters 50 and 51. Chapter 51 sets the ban at two months, so the story gives it no length.',
    },
    '36': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_36_(2011)',
      note: 'Corrected after review: the rock tied to Hisoka’s aura and the blow to the head are Chapter 63 only, reworded. Water Divination and the July 10 booking are in episode 35 and chapter 60; the unmoving dodges and the punch behind the shattered tile in chapter 61; the returned badge, Gyo and Bungee Gum in chapter 62; the rock, the loss and the promise of a fight to the death in chapter 63, all through episode 36.',
    },
    '37': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_37_(2011)',
      note: 'Corrected after review: in Italian, “alla sua età” became “alla stessa età di Gon”. Episode 37 and chapters 64-65: the talk by the fire, Mito showing the box and telling what she knows, the grandmother on whose parents died, Gon calling his father Ging, the Nen and license boxes, the ring, memory card and cassette, and the tape’s question. Also read: Chapter 64, Chapter 65.',
    },
    '38': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_38_(2011)',
      note: 'Episode 38 adapts chapter 66 and chapter 69, pages 1-16: the tape, the stop at his mother, the Nen that records over it, the console, the game’s price in billions, and Killua trading a copy of the card to Milluki for leads, among them copies at a Yorknew auction. Leaving the island is not in chapter 69 and is left out. Also read: Chapter 66, Chapter 69.',
    },
    '42': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_42_(2011)',
      note: 'Corrected after review: “use all his strength” became “try for real to win”, as chapter 72 says only that Gon is forced to actually try. The Hunter website (seven copies, 8.9 billion) and the failed reselling are episode 41 and chapter 70; the phone, Leorio, the diamond worth 3 million and Shizuku forcing him to try for real are episode 42 and chapters 71-72. Also read: Episode 41 (2011), Chapter 70, Chapter 71, Chapter 72.',
    },
    '48': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_48_(2011)',
      note: 'Corrected after review: “pawns his Hunter license” became “uses his Hunter license to raise money”: episode 48 does not adapt the pawn shop of chapter 84. The Southernpiece place log now says the same. The pawned license is chapter 84; the knife, the bids, the vault and the lunch are chapters 85-88, all by the end of episode 48. The second man who challenges Zepile at the dealer’s is anime-only. Checked on the episode page and the chapter pages.',
    },
    '50': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_50_(2011)',
      note: 'Corrected after review: Gon refuses to tell them anything, as both media have him, without ordering the refusal and the question. “kick through” is one medium’s; they break out through the walls, as in Nobunaga’s story. Chapters 91-94 and episode 50. Checked on the episode page and the chapter pages.',
    },
    '55': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_55_(2011)',
      note: 'Chapters 107-108 and episode 55. Why Gon asks for the chain differs between the media and is left out. Checked on the episode page and the chapter pages.',
    },
    '59': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_59_(2011)',
      note: 'Episode 59 and Chapters 121–124 (opening pages): rejection, Wing’s advice and fist training. Corrected during authoring: chapter 124 completes the concentration; anime-only knockback omitted.',
    },
    '60': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_60_(2011)',
      note: 'Episode 60 and Chapter 127: Entry and recorded message are chapter 127; the unnamed receptionist remains unnamed.',
    },
    '61': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_61_(2011)',
      note: 'Episode 61 and Chapter 131: Chapters 128–131 cover first spells, restaurant and refusal; unnamed alliance members not named.',
    },
    '63': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_63_(2011)',
      note: 'Episode 63 and Chapter 140: Chapter 140 completes digging/Shu; Binolt training chapters 138–139.',
    },
    '65': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_65_(2011)',
      note: 'Episode 65 and Chapters 145–146: Rock, failed Paper and proposed Scissors. Independent verifier corrected chapter 145 to 146 because Scissors is explained in chapter 146.',
    },
    '71': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_71_(2011)',
      note: 'Episode 71 and Chapter 169: Chapters 160–169: dodgeball concludes in chapter 169; no earlier gate covers victory.',
    },
    '74': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_74_(2011)',
      note: 'Episode 74 and Chapter 182: Chapters 179–182 complete trap and healing; earlier chapter 181 alone lacks healing. Personal name of the Bomber is omitted because his record is manga-only.',
    },
    '75': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_75_(2011)',
      note: 'Episode 75 and Chapter 185: Chapters 183–185 complete quiz, castle and exit. Destination identity not disclosed.',
    },
    '77': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_77_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 77 (2011), Chapter 186. Independent verifier correction: narrowed to introductions and biological research supported by both Chapter 186 and Episode 77; omitted the manga-only night survey and observations of animal skills.',
    },
    '81': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_81_(2011)',
      note: 'Read Episode 81 (2011) and Chapter 191. Author correction: leave Rammot unnamed because his manga naming gate is Chapter192. Independent verifier correction: the title leaves the rabbit-like ant unnamed before the Chapter 192 naming gate.',
    },
    '82': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_82_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 82 (2011), Chapter 193. Independent verifier correction: prepares another attack; Chapter 193 has Kite shoot before the planned bite.',
    },
    '83': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_83_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 83 (2011), Chapter 195.',
    },
    '85': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_85_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 85 (2011), Chapter 198, Chapter 199.',
    },
    '86': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_86_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 86 (2011), Chapter 201.',
    },
    '87': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_87_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 87 (2011), Chapter 203.',
    },
    '89': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_89_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 89 (2011), Chapter 207, Chapter 208, Chapter 209.',
    },
    '91': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_90_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 90 (2011), Episode 91 (2011), Chapter 210, Chapter 211, Chapter 214.',
    },
    '94': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_93_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 93 (2011), Episode 94 (2011), Chapter 217, Chapter 218.',
    },
    '95': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_95_(2011)',
      note: 'Checked Chapter 222, Chapter 223, Episode 95 (2011).',
    },
    '98': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_98_(2011)',
      note: 'Checked Chapter 230, Episode 98 (2011).',
    },
    '99': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_99_(2011)',
      note: 'Checked Chapter 231, Chapter 232, Chapter 233, Episode 99 (2011). Independent verifier correction: Corrected finishing tactic: fallen tree and gust disable flying opponent, rather than one enemy used against the other.',
    },
    '102': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_102_(2011)',
      note: 'Checked Chapter 241, Chapter 242, Episode 102 (2011).',
    },
    '116': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_116_(2011)',
      note: 'Checked Chapter 273, Chapter 274, Chapter 275, Episode 116 (2011).',
    },
    '127': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_127_(2011)',
      note: 'Chapter 300 and Episode 127: healing ends, Gon refuses Hakoware, takes Pitou to Peijin and leaves Komugi as hostage.',
    },
    '131': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_131_(2011)',
      note: 'Chapters 304–307 and Episode 131: full transformation, skull destruction, postmortem attack and final Jajanken. Episode 130 covers admission but not outcome.',
    },
    '136': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_136_(2011)',
      note: 'Chapter 316 and Episode 136: doctor reports life support, Knov arranges specialists, Killua leaves to save Gon; no recovery included.',
    },
    '145': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_145_(2011)',
      note: 'Chapter 334; Episode 145 (2011). Chapters 333–334 and episode 145; apology to Ging is next episode.',
    },
    '146': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_146_(2011)',
      note: 'Chapter 335; Episode 146 (2011). Chapter 335 and episode 146.',
    },
    '147': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_147_(2011)',
      note: 'Chapter 338; Episode 147 (2011). Chapters 337–338 and episode 147; climb is left to episode 148.',
    },
    '148': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_148_(2011)',
      note: 'Chapter 339; Episode 148 (2011). Chapters 338–339 and episode 148; combines climb and completed conversation at chapter 339.',
    },
    '148:345': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_345',
      note: 'Chapters 344–345: no Nen (344), Ging’s call, the return to Whale Island, helping Mito and the dinner talk (345).',
    },
  },
  'mito-freecss': {
    '1': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_1_(2011)',
      note: "Corrected after review: 'speechless' was invented, the page says she is dismayed; also linked Gon. Fish condition, night talk and the morning farewell with her grandmother are all in this episode.",
    },
    '26': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_26_(2011)',
      note: 'Corrected after review: linked Gon. The recap letter (passed, unhappy about the final match, Kukuroo Mountain trip, one more piece of business, the framed photo) is all in this episode; kept at chapter 43 as an anime-only recap.',
    },
    '37': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_37_(2011)',
      note: 'Episode 37 and chapters 64-65: the bath, the meal with her grandmother, Mito behind the boys with food while Gon calls her his mother, the month at home, the box, Ging leaving at Gon’s age and the accident that killed her parents. Her crying is anime-only; the condition on the box is not on the episode page. Also read: Chapter 64, Chapter 65.',
    },
    '148:345': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_345',
      note: 'Chapter 345: housework, the dinner questions, Gon without Nen in Ging’s way, the joke she rejects, being stuck with her and the piles of papers.',
    },
  },
  'leorio-paradinight': {
    '1': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_1_(2011)',
      note: "The captain's question, Leorio's money answer, the clan insult, the duel on deck and the rescue of Katzo are all in this episode; they make up the next day.",
    },
    '4': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_4_(2011)',
      note: "Corrected after review: 'faster than anyone' became running past Gon and Killua, as the page says. The jacket, friend's death from a treatable illness and the wish to treat poor children for free are all here.",
    },
    '5': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_5_(2011)',
      note: 'Leorio and Kurapika watch Hisoka wipe out the applicants, split up, Leorio returns, is knocked out by an uppercut and carried off by Hisoka.',
    },
    '10': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_10_(2011)',
      note: "The page has Leroute's bets, the heartbeat check, dragging Majtani to the edge, his eye movements read from medical study, the 40 hours lost and the 2-1 lead.",
    },
    '20': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_20_(2011)',
      note: "Satotz's account on the page covers Illumi's lecture, Leorio's shout at Killua, Leorio, Kurapika and Hanzo blocking the door, Killua's surrender and the killing of Bodoro.",
    },
    '42': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_42_(2011)',
      note: 'Corrected after review: “use all his strength” became “try for real to win”, as chapter 72 says only that Gon is forced to actually try. Episode 42 and chapters 71-72: meeting Gon and Killua at the phone stall, talk of Nen and the game, his idea, the arm-wrestling contest for a 3-million diamond and the one challenger who makes Gon try for real. The haggling and the entry fee are chapter-only. Also read: Chapter 71, Chapter 72.',
    },
    '49': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_49_(2011)',
      note: 'Corrected after review: the “so” is dropped: not being able to use Zetsu is not given as the reason for the split. The tip is chapter 88 and episode 48; the watch from a distance is chapter 89 and the split chapter 90, both in episode 49. Who pays the informants differs between the media and is left out. Checked on the episode page and the chapter pages.',
    },
    '53': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_53_(2011)',
      note: 'Chapter 101 and episode 53. Who drinks at what age differs between the media and is left out. Checked on the episode page and the chapter pages.',
    },
    '57': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_57_(2011)',
      note: 'Corrected after review: the order follows both media: he drives Kurapika after the Troupe until traffic stops him, and the boys are caught. The traffic is chapter 111 and episode 56; the lobby is chapter 112 and episode 57. The time on the radio is chapter-only. Checked on the episode page and the chapter pages.',
    },
    '60': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_60_(2011)',
      note: 'Episode 60 and Chapters 124–126: departure, money to reclaim the license and farewell meal. Corrected during authoring: the money handover differs between media, so no handover person is claimed.',
    },
    '140': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_140_(2011)',
      note: 'Chapter 325; Episode 140 (2011). Chapter 325 and episode 140; election placement is left to the next episode.',
    },
    '144': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_144_(2011)',
      note: 'Chapter 332; Episode 144 (2011). Chapters 331–332 and episode 144.',
    },
    '145': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_145_(2011)',
      note: 'Chapter 334; Episode 145 (2011). Chapters 333–334 and episode 145; no premature final election result.',
    },
    '146': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_146_(2011)',
      note: 'Chapter 335; Episode 146 (2011). Chapter 335 and episode 146; formal presidency changes after 339 excluded.',
    },
    '148:episode': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_148_(2011)',
      note: 'Chapter 339; Episode 148 (2011). Episode 148 shows medical study; chapter 339 is ordering only.',
    },
    '148:343': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_343',
      note: 'Chapter 343 synopsis and notes: Cheadle’s call, the medical study with her as head professor, Leorio accepting and asking for a seat for someone else; Mizaistom then invites Kurapika at his request.',
    },
  },
  'kurapika': {
    '1': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_1_(2011)',
      note: "On the page Kurapika states his Phantom Troupe motive and the license's access, then the duel and Katzo rescue.",
    },
    '4': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_4_(2011)',
      note: 'The Scarlet Eyes, the seven most beautiful colors, the black-market plan and the pride exchange with Leorio are all in this episode.',
    },
    '9': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_9_(2011)',
      note: 'The deathmatch with Majtani, the heart tattoos, the spider on his back, the scarlet eyes, the single punch and the three points are all here; he then sits alone.',
    },
    '21': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_21_(2011)',
      note: "Corrected after review: he no longer 'asks the committee to review', the page only has him defending Killua as manipulated by Illumi. Pokkle's doubt about the Hisoka win, his refusal to answer and the departure for Kukuroo Mountain are here; the Hisoka forfeit and door block are recounted in episode 20.",
    },
    '39': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_39_(2011)',
      note: 'Only the beats chapter 67 shares with episode 39: back at the agency after learning Nen, three employers tied to the auction, the collector of human body parts, the butler, the man on the screen, the month and the item, the locked door and the armed figures in black. The teacher and Water Divination are chapter 83 and wait for episode 47; Melody at the agency is anime-only. Also read: Chapter 67.',
    },
    '40': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_40_(2011)',
      note: 'Corrected after review: “reveals the plan” is episode 40 only; chapter 68 has him reveal how he used his Nen, so he only talks, as Squala’s record log says. Episode 40 and chapter 68: the chandelier, the dagger and the count to three, Tocino’s test and the four who can leave, the Dowsing Chain reacting at Squala, Melody, Basho’s haiku and Baise’s kiss. Italian: Catena della Pressione (Italian Wikipedia, Kurapika). Also read: Chapter 68.',
    },
    '44': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_44_(2011)',
      note: 'Corrected after review: he moves only after the fight, as both media show. Chapter 77 (pages 1-11) and episode 44. Italian: Catena della Prigionia (Italian Wikipedia, Kurapika Kurata). Checked on the episode page and the chapter pages.',
    },
    '46': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_46_(2011)',
      note: 'Corrected after review: “the Nostrade family’s rooms” became where they are staying. Hisoka is chapters 78-79, the call to Light and the Hunter website chapter 79, Uvogin at the door chapter 80, all by the end of episode 46. Checked on the episode page and the chapter pages.',
    },
    '47': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_47_(2011)',
      note: 'Corrected after review: “before the auction” dropped from the teacher’s lesson. “truthfully” dropped; episode 47 says only that the rule is to answer his questions. The teacher and Water Divination are chapter 83 and episodes 39 and 47; the fight is chapters 81-84 and episode 47. Italian: Materializzazione, Specializzazione, Test dell’Acqua (Italian Wikipedia). Checked on the episode page and the chapter pages.',
    },
    '53': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_53_(2011)',
      note: 'Corrected after review: the leader’s death and the bodies are what Kurapika hears and the Mafia reports, not facts: both media have shown the leader alive by then (chapter 100, episode 53). “he no longer needs their help” is chapter-only; he calls Gon to tell him the members are dead. Chapters 100-101 and episode 53. Whether Kurapika sees the leader’s body himself differs between the pages and is left out. Checked on the episode page and the chapter pages.',
    },
    '55': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_55_(2011)',
      note: 'The reunion, the message from Hisoka and Melody’s call are chapters 102-105 and episode 54; the plan and the chains are chapters 107-108 and episode 55. Meteor City is left unnamed. Checked on the episode page and the chapter pages.',
    },
    '58': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_58_(2011)',
      note: 'Corrected after review: “unharmed” dropped (episode 58 only), as in Pakunoda’s story; Melody confirms that Killua is not being controlled. Chapters 117-119 and episode 58. His words on the airship after the exchange are chapter-only. Checked on the episode page and the chapter pages.',
    },
    '59': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_59_(2011)',
      note: 'Episode 59 and Chapter 123: Chapter 123 contains the advice; no later departure details.',
    },
    '66': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_66_(2011)',
      note: 'Episode 66 and Chapter 149: Chapter 149 and episode 66 include phone call and Nostrade household.',
    },
    '148': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_148_(2011)',
      note: 'Chapter 339; Episode 148 (2011). Chapter 339 and episode 148; no number or later collection progress inferred.',
    },
    '148:343': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_343',
      note: 'Chapter 343 synopsis and notes: Mizaistom’s invitation at Leorio’s request, the refusal, the Scarlet Eyes offer, Tserriednich’s picture; the notes say Kurapika joins the Zodiacs.',
    },
    '148:348': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_348',
      note: 'Chapter 348: the final test of the 289th Hunter Exam, the check of the applicants, Kurapika explaining his abilities, volunteering to find the spy and identifying Saiyu on the monitor.',
    },
    '148:350': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_350',
      note: 'Chapter 350: the five Hunters recruited, the Halkenburg profile (the prince who accepts only Tserriednich), the queen as employer, the succession war and the conditions.',
    },
    '148:360': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_360',
      note: 'Chapters 359–360: Woody and four more guards drained (359), the interrogation at gunpoint with the Dowsing Chain drawn, the informants of the other queens, the beasts, the emergency call and Biscuit’s answer (360). Corrected after independent verification: the English now says the chain is drawn, not used to hold them.',
    },
    '148:361': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_361',
      note: 'Chapter 361: Sayird’s attack is chapter 360; the restraint, the flashback to Izunavi, Steal Chain, Emperor Time, Stealth Dolphin naming Little Eye, and two guards and two servants left two hours after departure are 361.',
    },
    '148:367': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_367',
      note: 'Chapter 367: the explanation to the guards of Zhang Lei, Tubeppa and Benjamin, the queen secretly using Little Eye on the cockroach while the others credit a Hunter, the spying, and the two-week Nen class offer on condition that every prince is told.',
    },
    '148:369': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_369',
      note: 'Chapters 368–369: Kurapika faints (368); nine hours out, the queen sharing the blackout, the cockroach lost to Tserriednich’s beast in the vent, her Nen already awakened, Woble reaching out (369). Corrected after independent verification: the queen sends the insect at Kurapika’s request.',
    },
    '148:370': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_370',
      note: 'Chapters 369–370: the gathering at 9 a.m. of the second day (369), the tape line, Myuhan, the two-week promise, sixteen introductions, Barrigen’s death and Kurapika looking for the hidden assassin (370).',
    },
    '148:371': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_371',
      note: 'Chapter 371: the request to rethink the course, Dowsing Chain on Bill and Shimanu, the visible and invisible beasts, the withdrawal hypothesis, no withdrawals, and Furykov and Belerainte as helpers.',
    },
    '148:376': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_376',
      note: 'Chapter 376: Myuhan killed during the teaching, Maor and Satobi’s accusation and the rumour about the Association, Kurapika unable to answer, Belerainte’s defence and encouragement.',
    },
    '148:386': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_386',
      note: 'Chapter 386: the rumbling and the Emitter guess, the week left and the restless students, water divination and Kurapika as a Specialist, Ladiolus singled out, the closed-door tests and the payment.',
    },
    '148:388': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_388',
      note: 'Chapter 388: the closed-door awakenings, Bill’s growth ability shown to Maor, the loan through Kurapika’s ability, Furykov’s checks, the request to Yuri and the thanks to Bill.',
    },
    '148:400': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_400',
      note: 'Chapter 400: Melody’s request to Kaiser, Longhi’s statement and the contract, and Kurapika agreeing to work with Tubeppa. The contract’s terms are chapter 401 and are left out.',
    },
    '148:404': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_404',
      note: 'Chapter 404: the hidden first-day coin (Coventoba, filed at 417), the Mafia family of over 200 members, the balance of the three benefactors, special martial law and house arrest, and Room 1014 against Room 1003.',
    },
    '148:412': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_412',
      note: 'Chapters 411–412: the four stages of the ritual, the vow and the fall from power if no victor is found during the voyage, and the declaration about Woble (411); the flashback to 48 hours earlier with Bill’s whisper, the chain, the nephew and the daughter with Oito’s sister, the fear, Slakka not returning, and the thought of speaking with Beyond (412).',
    },
    '148:414': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_414',
      note: 'Chapter 414: the meeting in the master bedroom, the activation of Beyond’s curse and the surge of Nen near the baby, asking Beyond, the military assuming Woble aboard, addressing the source of the curse in line with Longhi’s contract, the contact question, the trusted friends pictured as Gon and Killua, and the relative at a Yamato post office.',
    },
  },
  'katzo': {
    1: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_1_(2011)',
      note: "Corrected after review: 'a wave' was invented and became the storm. Bullied by the crew, helped by Gon, hurried by the captain, saved by Gon with the two holding his legs, thanks them next day.",
    },
  },
  'kiriko': {
    2: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_2_(2011)',
      note: "Corrected after review: Gon's line was reversed; the page has him telling the Kiriko cornering him it is not the one he was chasing, then the Kiriko calls its partner and the couple reveal themselves as the offspring. The tattoo, the fake Leorio and the flight to the site are all here.",
    },
    66: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_66_(2011)',
      note: 'Episode 66 and Chapter 148: Kiriko encounter begins episode 65/chapter 147 and ends at directions in episode 66/chapter 148.',
    },
    148: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_148_(2011)',
      note: 'Chapter 339; Episode 148 (2011). Chapter 339 and episode 148; identity and concealment follow #912’s filed role.',
    },
  },
  'tonpa': {
    3: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_3_(2011)',
      note: "Tonpa's offer of help, the warning about Hisoka, the laxative juice, Kurapika pouring it out and his recalling Hanzo and Nicholas are all on the page.",
    },
    8: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_8_(2011)',
      note: 'Corrected after the PR review: the join, the vote against opening the door, the surrender and his admission to Leorio are all in the episode 8 summary; episode 9 only repeats them at its start.',
    },
    15: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_15_(2011)',
      note: 'Tonpa teams with Sommy, Leorio and Kurapika tie him to a rock with the sign, Kurapika takes his badge for six points and Leorio gets his own back.',
    },
    66: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_66_(2011)',
      note: 'Episode 66 and Chapter 148: Chapter 148 and episode 66: return and total defeat, no invented individual attack.',
    },
  },
  'hisoka': {
    '3': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_3_(2011)',
      note: 'Lengthened (#1830). Chapter 5 and episode 3: the tunnel, Tonpa pointing out the applicants, the arms that vanish after the man bumps into Hisoka without apologizing, the warning, then the juice. The earlier wording “nearly killed an examiner” is episode 3’s; chapter 5 says he attacked an examiner and was disqualified, so the story now says he attacked one.',
    },
    '5': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_5_(2011)',
      note: "Hisoka plays examiner and sweeps the applicants, then Gon's rod hit, the neck hold, 'worthy of continuing' and carrying Leorio off.",
    },
    '10': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_10_(2011)',
      note: 'Togari waiting with a grudge, the curved knives, Hisoka catching two blades and decapitating him, and being first through in six hours seventeen minutes.',
    },
    '16': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_16_(2011)',
      note: "Gon's hook on the badge, Hisoka's smile, killing the thief, returning both badges, the punch and the condition are all in this episode.",
    },
    '21': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_21_(2011)',
      note: 'Corrected after review: linked Killua. Hisoka appears behind Illumi, says the Zoldyck home is common knowledge and warns him off Gon, all in this episode.',
    },
    '29': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_29_(2011)',
      note: 'The aura that stops them and the warning that they are not ready are in episode 28 and chapter 47; the walk through his aura with Ten, the welcome, the guess about Gon’s training, the shapes of aura between his fingers and the one-win condition are in episode 29 and chapter 48.',
    },
    '32': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_32_(2011)',
      note: 'Corrected after review: he peels the tattoo off while drying himself after the shower; the meeting reminder was cut for length. Kastro’s hits, the severed right arm and the double are in episode 31 and chapters 52 and 53; the card trick, the reattached right arm, the flying arm and Kastro’s death in episode 32 and chapter 54; the woman’s stitches, Bungee Gum, Texture Surprise, the August 30 meeting and the fake spider tattoo in episode 32 and chapter 55.',
    },
    '36': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_36_(2011)',
      note: 'Corrected after review: the rock tied to his aura and the blow to the head are Chapter 63 only, reworded. The punch from behind the tile is in episode 35 and chapter 61; the badge, the Enhancer guess and the personality talk in episode 36 and chapter 62; the Bungee Gum quiz, his thrill, the rock and the farewell about a fight to the death in episode 36 and chapter 63.',
    },
    '41': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_41_(2011)',
      note: 'Corrected after review: “the newest member” and the title “The new member” are episode 41 only; chapter 71 says only that members No. 4 and 8 have changed, so the four talk about him and the members who have changed, as in Machi’s story. The fake tattoo and Machi’s call for noon on August 30 are episode 32 and chapter 55; the four members talking about him on the road and the leader’s order are episode 41 and chapter 71. Also read: Episode 32 (2011), Chapter 55, Chapter 71.',
    },
    '46': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_46_(2011)',
      note: 'The leave to go is chapter 76 and episode 45; the meeting is chapter 78 and episode 45, the call and the Scarlet Eyes chapter 79 and episode 46. The leader is not named before episode 54. Checked on the episode page and the chapter pages.',
    },
    '50': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_50_(2011)',
      note: 'Corrected after review: Feitan grabs only Gon; Killua steps forward on his own. Chapters 91-92 and episode 50. Gon’s surprise at seeing him is chapter-only. Checked on the episode page and the chapter pages.',
    },
    '55': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_55_(2011)',
      note: 'Corrected after review: staying in Yorknew only might give him his chance. His fortune is chapter 105 and episode 54; the fake and what he has told Kurapika are chapter 106 and episode 55. His real fortune is told only at chapter 119 and episode 58. Italian: Tela Fantasma (Italian Wikipedia, as in #973). Checked on the episode page and the chapter pages.',
    },
    '58': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_58_(2011)',
      note: 'Corrected after review: the text to Illumi says he no longer needs his help, since the stand-in it ends is left out. he does not reach Kurapika’s airship: he turns up at the airport as Pakunoda and the boys board. In Italian, “mentre il capo è in ostaggio”. The call to Illumi is chapter 115 and episode 57; the airship, the challenge and the text are chapters 118-119 and episode 58. The stand-in at the hideout and the removed tattoo are on the chapter pages only. Checked on the episode page and the chapter pages.',
    },
    '66': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_66_(2011)',
      note: 'Episode 66 and Chapter 149: Chapter 149 reveals alias and motive; participants left unspecified to avoid adaptation differences.',
    },
    '68': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_68_(2011)',
      note: 'Episode 68 and Chapter 159: Chapters 157–159 cover encounter, deceptive account and altered binder.',
    },
    '71': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_71_(2011)',
      note: 'Episode 71 and Chapter 169: Chapters 164–169; final rebound and victory in chapter 169.',
    },
    '72': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_72_(2011)',
      note: 'Episode 72 and Chapter 170: Chapter 170 and episode 72: surveillance, replacement and negotiation. Exorcist unnamed because excluded record.',
    },
    '137': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_137_(2011)',
      note: 'Chapter 320; Episode 137 (2011). Chapter 320 and episode 137; no premature name for Alluka.',
    },
    '142': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_142_(2011)',
      note: 'Chapter 327; Episode 142 (2011). Chapter 327 and episode 142.',
    },
    '148:351': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_351',
      note: 'Chapter 351: the match to the death between Floor Masters, Black Voice on the referee, Bungee Gum, the slashed throat and the blast that sends Hisoka to the ceiling; The Sun and Moon explained in the same chapter. Corrected after independent verification: the Italian names the referee’s body as the source of the blast. Corrected in review: the referee is only wounded here; chapter 352 calls him dead.',
    },
    '148:356': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_356',
      note: 'Chapters 353–356: the severed heads as weapons (353–354), the head exploding with four fingers lost (355), the lost part of a leg and the final explosion (356). The notes and the synopsis disagree on which leg, so the story names none.',
    },
    '148:357': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_357',
      note: 'Chapter 357: reported among the casualties, Machi with the body, the Nen order to restart heart and lungs, Bungee Gum and Texture Surprise, Machi bound, the threat to the Troupe, Kortopi and Shalnark killed, ten left.',
    },
    '148:405': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_405',
      note: 'Chapter 405 and its notes (“the first appearance of Hisoka in the story since Chapter 357”): the Square-3 hand with five 3s and two aces, the triple sevens left unclaimed, the rumbling turning him off as a group ability backed by a ceremony’s beast, the one-on-one line, and Bonolenov spotting the real one.',
    },
    '148:420': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_420',
      note: 'Chapter 420, with Hisoka’s character page (chap420): the soldiers killed in the casino and on the staircase before firing a shot, the swamp ball pachinko, the ambush on the Zetsu user, the unmasked illusion, the “spider” disappointment, the glance at the real Tserriednich, and walking off.',
    },
  },
  'hanzo': {
    '3': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_3_(2011)',
      note: 'Lengthened (#1830) with the frame only. Chapter 6 (pages 1-8) and episode 3: the tunnel, Tonpa known as the Rookie Crusher, Gon noticing the juice, Kurapika pouring his away, the laxative, Hanzo and Nicholas remembered, then Satotz telling everyone to follow him. Corrected after an earlier review: the ninja and scroll details, which the episode page does not show, stay out.',
    },
    '19': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_19_(2011)',
      note: "Hanzo's requests to give up, the broken arm, the leg and death threats, Gon's answer about his father, his concession and the knockout punch.",
    },
    '148:350': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_350',
      note: 'Chapter 350: recruitment, his remark that Tserriednich is a veteran with a likely private army, and Momoze hiring him.',
    },
    '148:368': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_368',
      note: 'Chapter 368: Hanzo’s self-reproach, Biscuit’s comfort, the clone deduction, the arrests that would only clear the guards, the off-duty guard and his vow.',
    },
    '148:372': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_372',
      note: 'Chapter 372: the growing beast, Hanzo Skill 4, the false offer and the confession, the staged suicide, and the empty Room 1013 with the smaller beast.',
    },
  },
  'nicholas': {
    3: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_3_(2011)',
      note: 'Same scene as Hanzo: the episode page names Nicholas among those who did not take the bait, after the laxative juice. Corrected after the PR review: the laptop detail, which only his character page gives, was cut.',
    },
  },
  'satotz': {
    3: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_3_(2011)',
      note: 'Lengthened (#1830) with the frame only. Chapters 5-6 and episode 3: the tunnel under Zaban City, the numbers, Tonpa’s juice seen through, the boy (Killua, not named before 4 / 6) asking for another can and saying no poison works on him (chapter 6 pages 1-8, episode 3), then Satotz introducing himself as the First Phase examiner and telling them to follow him. Corrected after an earlier review: closing registration, the life warning and the quickened pace stay out.',
    },
    4: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_4_(2011)',
      note: "At the swamp he is warned by the false examiner and a man dragging an ape, Hisoka's cards, Satotz catching them and the warning not to attack again.",
    },
    20: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_20_(2011)',
      note: "Satotz beside Gon's bed offers the handshake and license, Gon declines then accepts, and Killua is the only failure, with the matches recounted up to the Bodoro killing.",
    },
  },
  'killua': {
    4: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_4_(2011)',
      note: 'Corrected after review: it was not stated who proposed the race, so it now says they agree on it. Skateboard, same age, waiting for Leorio, reasons, the tie called by Satotz and the juice from episode 3 are here.',
    },
    7: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_7_(2011)',
      note: 'The page has the assassin family, the attack on his mother and brother, the ball game with Netero, hitting the leg and hurting himself, and killing the two examinees.',
    },
    11: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_11_(2011)',
      note: 'Johness removes his face cover, Leorio is alarmed, Killua tears out his heart, the score goes to 3-2 and a path opens.',
    },
    20: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_20_(2011)',
      note: 'Corrected after review: it was ambiguous who Illumi threatens; the page says he decides to kill Gon and Killua surrenders. Pokkle forfeit, Illumi revealed as his brother and the Bodoro kill are all here.',
    },
    25: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_25_(2011)',
      note: "Episode 23 shows Killua chained and whipped by Milluki; episode 24 has Zeno freeing him and Silva's promise deal; episode 25 has him rejoining Gon, Kurapika and Leorio, so the story completes in 25 (chapter 43).",
    },
    27: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_27_(2011)',
      note: 'Episode 27 and chapters 44 and 45 have the empty wallet, his father leaving him there at six, the two years, the 180th-floor offer, the two neck strikes, the stance that makes him leap back, the win without a knockout, the brother comparison, the name Ren and the new goal of the top floor.',
    },
    29: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_29_(2011)',
      note: 'Wing’s Ren and Killua’s claim that he lied are in episode 28 and chapter 46; the barrier and the clerk’s midnight rule for his second chance in episode 28 and chapter 47; the opened nodes, the comparison with Illumi’s Nen, Ten and the walk through the barrier in episode 29 and chapter 48.',
    },
    34: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_34_(2011)',
      note: 'Corrected after review: Zushi knocked out, Killua behind Sadaso in the locker room and Riehlvelt fainting are chapter-only, reworded. The aura hand on Zushi, the free wins, the shoe at Gon’s door, the warning to Sadaso and the default win are in episode 33 and chapter 57; the warning to Gido and Riehlvelt and the main event (whips caught, the shock he is trained for, Riehlvelt thrown from the chair and caught) are in episode 34 and chapters 58 and 59.',
    },
    37: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_37_(2011)',
      note: 'Corrected after review: the episode and the chapter place the information-gathering differently, so Gon only goes to Yorknew City to start looking for his father. Episode 37 and chapter 64: the fire in the forest, Gon’s plan for Yorknew, Killua with no goal, the offer to travel together, and Gon’s answer about his mother. The family business and the mother like Mito are chapter-only. Also read: Chapter 64.',
    },
    49: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_49_(2011)',
      note: 'Corrected after review: in Italian, “per un lavoro” added, as in the English. His father’s words are chapter 80 (pages 17-18) and episode 49; the tail and the capture are chapters 89-91 and episode 49. Silva is linked only from chapter 95. Checked on the episode page and the chapter pages.',
    },
    50: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_50_(2011)',
      note: 'Corrected after review: Illumi’s voice now says he cannot win, as both media have it (“do not fight anyone stronger” is episode-only), and the two escape “both” rather than together. Chapters 92-94 and episode 50. Checked on the episode page and the chapter pages.',
    },
    55: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_55_(2011)',
      note: 'Chapters 107-108 and episode 55. Checked on the episode page and the chapter pages.',
    },
    57: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_57_(2011)',
      note: 'Chapters 112-114 and episode 57. Checked on the episode page and the chapter pages.',
    },
    60: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_60_(2011)',
      note: 'Episode 60 and Chapters 125–126: electrical demonstration and both boys passing. Independent verifier corrected chapter 125 to 126 to include Gon’s successful test.',
    },
    63: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_63_(2011)',
      note: 'Episode 63 and Chapter 140: Chapters 138–140 cover Binolt and Shu.',
    },
    66: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_66_(2011)',
      note: 'Episode 66 and Chapter 148: Chapter 148 and episode 66 complete the exam, with all named participants already filed.',
    },
    67: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_67_(2011)',
      note: 'Episode 67 and Chapter 153: necklace dispels curse on villagers’ cards and yields reward. Corrected during authoring: removed later alliance meeting, which belongs to chapter 154.',
    },
    71: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_71_(2011)',
      note: 'Episode 71 and Chapter 169: Chapters 165–169 include hands, refusal of substitute, formation and victory.',
    },
    73: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_73_(2011)',
      note: 'Episode 73 and Chapter 178: Chapter 178 completes Killua’s fight; opponent excluded from filed cast, not named. Personal name of the Bomber is omitted because his record is manga-only.',
    },
    75: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_75_(2011)',
      note: 'Episode 75 and Chapter 185: Chapters 183–185: travel preparation, selected cards and departure; arrival identity omitted.',
    },
    77: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_77_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 77 (2011), Chapter 186. Independent verifier correction: narrowed to introductions and biological research supported by both Chapter 186 and Episode 77; omitted the manga-only night survey and observations of animal skills.',
    },
    81: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_81_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 81 (2011), Chapter 191.',
    },
    82: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_82_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 82 (2011), Chapter 193. Independent verifier correction: one arm is cut off, as Chapter 193 states; no claim of multiple severed limbs.',
    },
    83: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_83_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 83 (2011), Chapter 196.',
    },
    85: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_85_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 85 (2011), Chapter 198, Chapter 199.',
    },
    86: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_86_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 86 (2011), Chapter 201.',
    },
    89: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_89_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 89 (2011), Chapter 209, Chapter 210.',
    },
    91: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_90_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 90 (2011), Episode 91 (2011), Chapter 212, Chapter 214.',
    },
    94: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_94_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 94 (2011), Chapter 219.',
    },
    98: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_98_(2011)',
      note: 'Checked Chapter 230, Episode 98 (2011).',
    },
    101: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_101_(2011)',
      note: 'Checked Chapter 238, Chapter 239, Chapter 240, Chapter 241, Episode 101 (2011).',
    },
    107: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_107_(2011)',
      note: 'Checked Chapter 255, Episode 107 (2011).',
    },
    113: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_113_(2011)',
      note: 'Authoring correction: checked Chapter 269, Episode 113 (2011). Anime/chapter order differs here.',
    },
    116: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_116_(2011)',
      note: 'Checked Chapter 274, Chapter 275, Episode 116 (2011).',
    },
    119: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_119_(2011)',
      note: 'Checked Chapter 280, Chapter 281, Episode 119 (2011).',
    },
    124: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_124_(2011)',
      note: 'Checked Chapter 293, Chapter 294, Episode 124 (2011).',
    },
    129: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_129_(2011)',
      note: 'Chapters 302–303 and Episode 129: Godspeed escape, Komugi struggles, electrical damage to Pouf clone.',
    },
    131: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_131_(2011)',
      note: 'Chapters 305–307 and Episode 131: clone destroyed, rush to Gon, postmortem attack and Killua’s warning.',
    },
    136: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_136_(2011)',
      note: 'Chapter 316 and Episode 136: Killua’s reflections, refusal of Knov’s invitation and departure. No later rescue method named.',
    },
    138: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_138_(2011)',
      note: 'Chapter 322; Episode 138 (2011). Chapters 321–322 and episode 138.',
    },
    139: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_139_(2011)',
      note: 'Chapter 324; Episode 139 (2011). Chapter 324 and episode 139; avoids Nanika’s name before chapter 332.',
    },
    142: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_142_(2011)',
      note: 'Chapter 328; Episode 142 (2011). Chapter 328 and episode 142.',
    },
    143: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_143_(2011)',
      note: 'Chapter 330; Episode 143 (2011). Chapter 330 and episode 143; Nanika unnamed before chapter 332.',
    },
    145: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_145_(2011)',
      note: 'Chapter 333; Episode 145 (2011). Chapters 332–333 and episode 145.',
    },
    146: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_146_(2011)',
      note: 'Chapter 336; Episode 146 (2011). Chapter 336 and episode 146.',
    },
    147: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_147_(2011)',
      note: 'Chapter 338; Episode 147 (2011). Chapter 338 and episode 147.',
    },
  },
  'menchi': {
    6: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_6_(2011)',
      note: 'Corrected after review: the page has Menchi asking Netero to take the applicants to Split Mountain, so the text no longer has her leading them. The roast pork test, failing everyone, admitting her temper and the egg demonstration are here.',
    },
  },
  'buhara': {
    6: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_6_(2011)',
      note: 'The roast pork order, the Great Stamp hunt, knocking out the applicant who attacks Menchi and saying she would have killed him are in this episode and on his page.',
    },
  },
  'netero': {
    '6': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_6_(2011)',
      note: "Corrected after review: 'alone' was invented and removed, and Netero now tells Menchi to design a new task rather than simply agreeing. Airship, crater landing and her admission are here.",
    },
    '7': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_7_(2011)',
      note: 'Corrected after review: he appears from the opposite direction in the corridor, not behind them. The introduction, the ball challenge, and Gon forcing the other arm are here.',
    },
    '21': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_21_(2011)',
      note: 'Both defences of Killua, Netero calling them guesses, his agreeing Killua would pass again and declaring the seven Hunters are all in this episode.',
    },
    '66': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_66_(2011)',
      note: 'Episode 66 and Chapter 148: Chapter 148 and episode 66: examiner’s phone call and decision.',
    },
    '85': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_85_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 85 (2011), Chapter 199.',
    },
    '86': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_86_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 86 (2011), Chapter 201, Chapter 202.',
    },
    '88': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_88_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 88 (2011), Chapter 205.',
    },
    '92': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_92_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 92 (2011), Chapter 215.',
    },
    '111': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_111_(2011)',
      note: 'Checked Chapter 265, Episode 111 (2011).',
    },
    '122': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_122_(2011)',
      note: 'Checked Chapter 287, Chapter 290, Episode 122 (2011).',
    },
    '126': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_126_(2011)',
      note: 'Checked Chapter 291, Chapter 292, Chapter 296, Chapter 297, Chapter 298, Episode 126 (2011).',
    },
    '136': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_136_(2011)',
      note: 'Chapter318 and Episode136 complete election rules; message begins in Chapter315/Episode135. No named unfiled Zodiacs.',
    },
    '148:341': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_341',
      note: 'Chapter 341 synopsis and notes: the second DVD, Beyond’s earlier trip and its threats, the ban until his death, and the request rather than order to go before his son.',
    },
  },
  'lippo': {
    8: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_8_(2011)',
      note: 'Lengthened (#1830). Chapters 15-17 and episode 8: the monitors (chapter 17), the room with five watches and their two buttons, majority rule and the fifth member, the prisoners sent to their positions, the three-win, no-draw and year-per-hour rules. Blacklist Hunter is already in his summary at this gate. Corrected in review (#1830): in the chapters the route rules come from a voice over the intercom and the match rules from a prisoner, in episode 8 from the warden, so the rules are stated without a speaker; only the order to the prisoners is his in both.',
    },
  },
  'bendot': {
    8: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_8_(2011)',
      note: 'Checked: Bendot is the first prisoner (199 years, robbery and murder); Tonpa volunteers, gives up at once and says he only wants to screw people over; Leorio is upset.',
    },
  },
  'sedokan': {
    8: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_8_(2011)',
      note: 'Checked: Sedokan is introduced as the second prisoner (149 years, serial bombings), Gon volunteers, and 39 of 40 applicants remain. Corrected after review: Bendot is now linked, since he is filed at the same episode.',
    },
    9: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_9_(2011)',
      note: "Checked: candle match, Gon takes the longer oil-soaked candle, it burns fast, he sets it down, sprints and blows out Sedokan's.",
    },
  },
  'majtani': {
    9: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_9_(2011)',
      note: "Checked: no-weapons deathmatch, multiple heart tattoos counting his kills, spider on his back, Kurapika's scarlet eyes, one-punch knockout and the three things he tells him. Corrected after review: removed the invented 'on his chest' and 'one for each victim' (the wiki only says hearts that number his kills).",
    },
    10: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_10_(2011)',
      note: "Checked: the opponent says the match is not over, Majtani is faking on a note's orders, Leorio drags him to the platform edge, he bolts, admits the loss and says he is safer in prison. Chapter 20 is where the wager and the fall happen.",
    },
  },
  'leroute': {
    10: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_10_(2011)',
      note: 'Lengthened (#1830). Chapter 20 (pages 1-14) and episode 10: the deathmatch not over, the wager in hours, then Lippo’s 112 years, ten hours won on Majtani alive, the bet on his being unconscious raised from twenty to forty hours that he is awake when Leorio threatens to push him off, the eye movements Leorio reads as a medical student, eighty hours to twenty, and Majtani’s surrender as the team’s second win for a 2-1 lead. Corrected after an earlier review: Majtani is linked. Corrected after the #1830 verifier: the bet comes before the sentence, and the 2-1 lead is from Majtani’s surrender.',
    },
    11: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_11_(2011)',
      note: 'Checked: she bets on her own gender and lets Leorio check, stakes 80 hours on rock-paper-scissors, Leorio throws rock twice and loses; the wiki gives his group a 50-hour penalty.',
    },
  },
  'johness': {
    11: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_11_(2011)',
      note: 'Checked: Lippo removes his handcuffs, the other prisoners step back, Leorio recognizes him, Killua takes his heart, he dies, score 3-2.',
    },
  },
  'togari': {
    10: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_10_(2011)',
      note: 'Checked: ex-examiner waiting for Hisoka over the scars from last year, curved knives, Hisoka catches two and decapitates him, first through the Third Phase. Chapter 19 contains the whole fight.',
    },
  },
  'khara': {
    14: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_14_(2011)',
      note: "Checked: steamboat to Zevil Island, 24 applicants, two-hour trip, invitation to next year's exam, silence, landing order two minutes apart starting with Hisoka, one week, six points.",
    },
  },
  'amori': {
    3: {
      source: 'https://hunterxhunter.fandom.com/wiki/Amori',
      note: 'Checked: Tonpa points out the brothers as regulars (chapter 5 names them collectively as the Amori Brothers; the gate table has episode 3 name each). Dated 3 / 29: the names are told at chapter 29 in the manga. Warning about Hisoka from the Episode 3 (2011) page.',
    },
    17: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_17_(2011)',
      note: 'Checked: Amori and Umori come to see if the youngest has taken the badge, scold him, form up, Killua appears behind Amori and holds him hostage (chapter 29).',
    },
    66: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_66_(2011)',
      note: 'Episode 66 and Chapter 148: Chapter 148 and episode 66 explicitly show boast and brothers abandoning future attempts.',
    },
  },
  'umori': {
    3: {
      source: 'https://hunterxhunter.fandom.com/wiki/Amori',
      note: 'Checked: Tonpa, on his 35th attempt (Chapter 5 page), points out the three brothers (their teamwork is left out, being chapter 5’s alone); the trio has just received badges from Beans (Episode 3 (2011) page). Dated 3 / 29 for the manga naming.',
    },
    17: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_17_(2011)',
      note: "Checked: Umori hands over the badge when Amori is held hostage and Killua throws the other badges far away. Corrected after review: dropped the unsupported 'che ha in mano / he is holding'.",
    },
    66: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_66_(2011)',
      note: 'Episode 66 and Chapter 148: Chapter 148 and episode 66 explicitly show boast and brothers abandoning future attempts.',
    },
  },
  'imori': {
    3: {
      source: 'https://hunterxhunter.fandom.com/wiki/Amori',
      note: 'Checked: Tonpa introduces the regulars he knows, the three brothers among them, who take the exam together (teamwork left out, being chapter 5’s alone); the Hisoka warning is on the Episode 3 (2011) page. Dated 3 / 29 for the manga naming.',
    },
    17: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_17_(2011)',
      note: "Checked: Imori has stalked Killua planning to strike while he sleeps, is forced forward by his brothers, kicks him, and Killua pulls Imori's own badge from his pocket (not his target).",
    },
    66: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_66_(2011)',
      note: 'Episode 66 and Chapter 148: Chapter 148 and episode 66 explicitly show boast and brothers abandoning future attempts.',
    },
  },
  'ponzu': {
    17: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_17_(2011)',
      note: "Checked: Leorio seeks #246 Ponzu, Gon tracks her chemicals to a cave, Leorio is bitten, Ponzu explains Bourbon's snake trap and says he is dead (chapter 30).",
    },
    18: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_18_(2011)',
      note: "Checked: she explains the bee fight, waits for the tracker rescue, trades sleeping gas for Bourbon's badge, Gon holds his breath, returns it and keeps hers. Corrected after review: chapter 32 to 31, since the cave scene is complete in chapter 31 and chapter 32 is the airship.",
    },
    80: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_80_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 80 (2011), Chapter 190.',
    },
  },
  'bourbon': {
    3: {
      source: 'https://hunterxhunter.fandom.com/wiki/Bourbon',
      note: 'Checked: Tonpa introduces Bourbon as a snake charmer and veteran who has taken the exam many times (chapter 5; “never gives up” left out, being chapter 5’s alone; the gate table has episode 3 name him as a snake charmer). The Hisoka warning is in both.',
    },
    17: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_17_(2011)',
      note: 'Checked: the snake trap in the cave, Leorio bitten, Gon and Kurapika run in, Ponzu says Bourbon is already dead yet the trap holds (chapter 30).',
    },
  },
  'gittarackur': {
    19: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_19_(2011)',
      note: 'Checked: needles kill Goz as he charges Hisoka, features change when he pulls the pins, hands Hisoka a badge, sleeps in a hole, reaches the nine finalists. Events are from episode 15 and are known by the end of 19.',
    },
    20: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_20_(2011)',
      note: "Checked: Satotz recounts the match; Gittarackur is Illumi, Killua's older brother; says Killua should be an assassin; threatens Gon; blocked at the door by Hanzo, Kurapika and Leorio; Killua yields and he says he lied.",
    },
  },
  'pokkle': {
    '18': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_14_(2011)',
      note: 'Checked: Pokkle stalks an applicant in tall grass with Gon watching, the arrow only cuts him, the tranquilizer drops him, the water remark and the badge taken (episode 14, chapter 24); Gon resolves to stalk Hisoka the same way. Dated 18 / 24: his name is first said in the episode 18 roll call.',
    },
    '19': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_19_(2011)',
      note: 'Checked: the nine finalists, three days of rest, the hotel as the Final Phase venue, the one-on-one bracket where one win passes, winners leave and only one fails (chapter 33). Corrected after review (#833): the arrow scene moved to the 18 / 24 story.',
    },
    '20': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_20_(2011)',
      note: "Checked: Satotz's account has Hanzo beat him with the same tactic and Killua forfeit the fifth match. Corrected after review: removed 'becomes a Hunter', since the dossier files that at episode 21.",
    },
    '80': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_80_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 80 (2011), Chapter 190.',
    },
    '84:chapter': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_197',
      note: 'Read the MediaWiki API synopses: Chapter 197, Chapter 198.',
    },
    '84:episode': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_84_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 84 (2011). The episode synopsis does not establish his death, so the anime story stops at the interrogation.',
    },
  },
  'bodoro': {
    3: {
      source: 'https://hunterxhunter.fandom.com/wiki/Bodoro',
      note: 'Checked: anime only (source episode). The Bodoro page has Tonpa introduce him as the kung fu master in Episode 3 (2011); chapter 5 does not name him, so the story is not told to manga readers.',
    },
    19: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_19_(2011)',
      note: "Checked: Bodoro refuses to fight children in Netero's interview (episode 18), and the bracket rules are explained in episode 19.",
    },
    20: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_20_(2011)',
      note: 'Checked: Hisoka whispers and Bodoro yields, the Leorio match is postponed for his injuries, Killua kills him from behind. Corrected after review: it is Killua, not Bodoro, who is disqualified.',
    },
  },
  'coco-loo': {
    22: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_22_(2011)',
      note: 'Bus ride, her warning at the gate, two intruders killed, tourists fleeing while the three friends stay and meet Zebro.',
    },
  },
  'zebro': {
    22: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_22_(2011)',
      note: 'Zebro refuses the key, is revealed as the cleaner, opens the first door, phones a butler, and escorts them in calling the dog.',
    },
    23: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_23_(2011)',
      note: 'Zebro leads them to the quarters, sets the 50 kg vests, apologizes for his colleague, and the three open the gate; he admits never having gone up the mountain.',
    },
  },
  'mike': {
    22: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_22_(2011)',
      note: 'Zebro calls the dog after the gate opens; the earlier warning explains its orders; the trio freeze, Gon insists on going on.',
    },
  },
  'seaquant': {
    23: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_23_(2011)',
      note: 'Introduced by Zebro, scoffs and warns, later gives tips and doubts they will win.',
    },
  },
  'canary': {
    24: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_24_(2011)',
      note: 'Lengthened (#1830). Episodes 23-24 and chapters 41-42: the line, the blows, the punched block, her tears, the friendship offer and her refusal as background (the memory comes after the shot in both media, so it is told in the past perfect after the #1830 verifier; the apple is episode 24 only and was dropped in review), the shot from Killua’s mother, and on waking the butlers’ quarters with the phone to the mansion (chapter 42, episode 24). Corrected after an earlier review: dropped the claim that she refused friendship because she served him.',
    },
    140: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_140_(2011)',
      note: 'Chapter 324; Episode 140 (2011). Chapter 324 and episode 140.',
    },
    148: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_148_(2011)',
      note: 'Chapter 339; Episode 148 (2011). Chapter 339 and episode 148.',
    },
  },
  'milluki': {
    23: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_23_(2011)',
      note: 'Whips the chained Killua, reports him unrepentant to the mother, is stopped by her.',
    },
    24: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_24_(2011)',
      note: "Whipping, apology for the stabbing, mother's phone call, Zeno freeing Killua, Milluki's talent remarks and the mosquito bomb. Corrected after review: made clear he accuses Zeno of spoiling Killua.",
    },
    40: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_40_(2011)',
      note: 'The call and the deal are episode 38 and chapter 69, pages 1-16; the address sent by bird (an eagle in the episode, a hawk in chapter 70) closes episode 40. Also read: Episode 38 (2011), Chapter 69, Chapter 70.',
    },
    60: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_60_(2011)',
      note: 'Episode 60 and Chapter 124: Chapter 124 concludes auction and Milluki’s meal; episode 60 completes the sequence.',
    },
    139: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_139_(2011)',
      note: 'Chapter 324; Episode 139 (2011). Chapters 322–324 and episode 139.',
    },
  },
  'zeno': {
    24: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_24_(2011)',
      note: 'Lengthened (#1830). Chapter 42 and episode 24: Milluki whipping the chained Killua, Zeno telling Killua he is free to go and that his father wants to see him (no causal link, and Zeno no longer tells Milluki to stop, after the #1830 verifier: episode 24 ends the whipping with the mother’s call), the chains, Milluki’s protest, Killua’s talent (erratic in chapter 42, mentally weak in episode 24, so “unsteady”), the mosquito bomb and the remark that Killua is bright but foolish. Silva opens only at chapter 95, so he stays “his father”.',
    },
    52: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_52_(2011)',
      note: 'Corrected after review: Silva warns Zeno, by name, so that “him” cannot be read as the leader. as in Silva’s story, Silva warns that the leader can steal abilities, and Zeno works out the book and its conditions. The warning is chapter 98, the fight chapters 98-99, both in episode 52. His dragon is chapter-only on the pages, so the story says only that he fights with his aura. Checked on the episode page and the chapter pages.',
    },
    53: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_53_(2011)',
      note: 'Corrected after review: “if they had kept fighting” is episode wording; the leader only asks who would have won. Chapter 100 and episode 53. Checked on the episode page and the chapter pages.',
    },
    111: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_111_(2011)',
      note: 'Checked Chapter 263, Chapter 264, Episode 111 (2011).',
    },
    114: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_114_(2011)',
      note: 'Authoring correction: checked Chapter 268, Chapter 271, Episode 114 (2011). Anime/chapter order differs here.',
    },
    117: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_117_(2011)',
      note: 'Checked Chapter 278, Episode 117 (2011).',
    },
  },
  'silva': {
    24: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_24_(2011)',
      note: 'Unanchored, chapter 95 pinned. Ep 24 and ch. 42 both have the question about his friends, the difference he saw when Killua ran away, the promise never to betray them, letting him go, and the mother told he will come back. Corrected after the verifier pass: the seat beside him, the Hunter Exam question, the bitten thumb and the father-and-son words are ch. 42 only and were cut.',
    },
    52: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_52_(2011)',
      note: 'Corrected after review: Silva is the one who warns that the leader can steal abilities; Zeno works out the book and its conditions. The hire is chapter 95 and episode 51; the fight is chapters 98-99 and episode 52. The leader is not named before episode 54. Checked on the episode page and the chapter pages.',
    },
    53: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_53_(2011)',
      note: 'Chapter 100 and episode 53. Checked on the episode page and the chapter pages.',
    },
    117: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_117_(2011)',
      note: 'Checked Chapter 278, Episode 117 (2011).',
    },
    138: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_138_(2011)',
      note: 'Chapter 322; Episode 138 (2011). Chapters 321–322 and episode 138.',
    },
  },
  'kalluto': {
    24: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_24_(2011)',
      note: 'Rewritten (#1830). Episode 23 has him entering the cell room and in the bushes, chapter 41 only shows him with his mother in the distance, and asking Gon who he is is episode 24’s alone, so those are out. Both media: he is with his mother when she knocks Canary out (chapter 41, episodes 23-24), she introduces herself and him, says Killua is in solitary confinement by his own choice (coming back of his own will is chapter 42 only, dropped after the #1830 verifier), Gon’s message, and Kalluto staring before following her (chapter 42, episode 24).',
    },
    72: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_72_(2011)',
      note: 'Episode 72 and Chapter 170: Chapter 170 and episode 72 establish membership and finding exorcist, not later motives.',
    },
    97: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_97_(2011)',
      note: 'Authoring correction: checked Chapter 225, Chapter 226, Chapter 227, Chapter 228, Episode 97 (2011). Anime/chapter order differs here.',
    },
  },
  'gotoh': {
    25: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_25_(2011)',
      note: "The coin guessing game, the rules and threat, Gon's final round and the butlers' apology.",
    },
    141: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_141_(2011)',
      note: 'Chapter 327; Episode 141 (2011). Chapter 327 opening and episode 141; outcome belongs to episode 142.',
    },
    142: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_142_(2011)',
      note: 'Chapter 327; Episode 142 (2011). Chapter 327 and episode 142; episode 141 stops before the outcome.',
    },
  },
  'masta': {
    19: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_19_(2011)',
      note: "Ep 19 page: the nine remaining applicants, one win being enough, the losers moving up the bracket, Netero explaining and the first match being Gon against Hanzo; Masta's refereeing is from his page (ch. 33), which ep 19 adapts. Corrected after the PR review: his lines to Hanzo, which the episode page does not show, were cut.",
    },
  },
  'illumi': {
    '20': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_20_(2011)',
      note: "Satotz recounts the match, Illumi's reveal, threat, blockade at the door, Killua's forfeit.",
    },
    '21': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_21_(2011)',
      note: "Gon breaks his arm, demands Killua's whereabouts, Illumi gives in, Hisoka's warning.",
    },
    '53': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_53_(2011)',
      note: 'Chapter 100 and episode 53. Maha is manga-only; the leader is not named before episode 54. Checked on the episode page and the chapter pages.',
    },
    '94': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_94_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 94 (2011), Chapter 219.',
    },
    '139': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_139_(2011)',
      note: 'Chapter 323; Episode 139 (2011). Chapter 323 and episode 139; frames danger as Illumi’s belief, not an absolute power rule.',
    },
    '143': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_143_(2011)',
      note: 'Chapter 330; Episode 143 (2011). Chapter 330 and episode 143.',
    },
    '146': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_146_(2011)',
      note: 'Chapter 336; Episode 146 (2011). Chapter 336 and episode 146.',
    },
    '148:377': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_377',
      note: 'Chapter 377: Illumi as the newest member replacing Uvogin, his introduction, his brothers, Hisoka’s request and the contract on Hisoka himself.',
    },
    '148:380': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_380',
      note: 'Chapter 380: the curfew, Corporal Mizuri and the VVIP ticket, Mizaistom and Botobai vouching for him, the confirmation about the Troupe, Kalluto’s anger, and Ginta and Botobai in charge.',
    },
  },
  'kite': {
    76: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_76_(2011)',
      note: "Ep 76 flashback and the Kite page (ch. 1): Whale Island, foxbear mother killed, scolding, Gon stopping the cub's killing, Kite asking if Ging is his father. Corrected after review: removed the claim that he tells Gon his father is a living Hunter, which the wiki dates later.",
    },
    77: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_77_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 77 (2011), Chapter 186. Independent verifier correction: narrowed to introductions and biological research supported by both Chapter 186 and Episode 77; omitted the manga-only night survey and observations of animal skills.',
    },
    80: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_80_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 80 (2011), Chapter 190.',
    },
    82: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_82_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 82 (2011), Chapter 192, Chapter 193, Chapter 194.',
    },
    83: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_83_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 83 (2011), Chapter 196.',
    },
    85: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_85_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 85 (2011), Chapter 198, Chapter 199.',
    },
    95: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_95_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 95 (2011), Chapter 222.',
    },
    136: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_136_(2011)',
      note: 'Chapter316 and Episode136: child’s explicit Kite name reveal; no Election-arc explanation imported.',
    },
    147: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_147_(2011)',
      note: 'Chapter 337; Episode 147 (2011). Chapter 337 and episode 147; no claim that the girl’s original soul is established.',
    },
  },
  'kon': {
    76: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_76_(2011)',
      note: 'Debut in the ep 76 flashback; Kon page (ch. 1): mother killed, Kite wants to put the cub down, Gon vows to raise it. Corrected after review: removed the invented arm scratch and the pick-up.',
    },
  },
  'ging-freecss': {
    '37': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_37_(2011)',
      note: "Checked against the episode page and chapters 64-65: the only children on the island, the village searching for Mito and Ging finding her, leaving at Gon's age, the return ten years later carrying Gon, the grandmother and the separation, the Nen and license boxes, the ring, memory card and cassette, and the tape's question. Corrected after review: 'cousin', 'baby', 'only' and the box's hand-over condition are not on the episode page; 'breaks' became neutral 'comes off'. Manga-only lines left out: Mito taking the boy, the steel sticks, the ring warning. Also read: Chapter 64, Chapter 65, Chapter 66.",
    },
    '60': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_60_(2011)',
      note: 'Episode 60 and Chapter 127: Chapter 127 contains the recorded message; no later game-master identities named.',
    },
    '75': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_75_(2011)',
      note: 'Episode 75 and Chapter 184: castle friends explain creators’ initials and Ging changing a companion’s name to make the title fit. Added after independent verification to cover Ging’s later creation flashback separately from his recorded message.',
    },
    '137': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_137_(2011)',
      note: 'Chapter 320; Episode 137 (2011). Chapter 320 and episode 137 complete the rules and advance arrangement.',
    },
    '140': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_140_(2011)',
      note: 'Chapter 325; Episode 140 (2011). Chapter 325 and episode 140; does not disclose later interpretations of Ging’s intent.',
    },
    '146': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_146_(2011)',
      note: 'Chapter 335; Episode 146 (2011). Chapter 335 and episode 146; survival mechanism remains Ging’s explanation, not certainty.',
    },
    '148': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_148_(2011)',
      note: 'Chapter 339; Episode 148 (2011). Chapters 338–339 and episode 148; later Dark Continent events excluded.',
    },
    '148:343': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_343',
      note: 'Chapters 340, 342 and 343: resignation (340), the visit to Beyond’s team and Pariston (342), the analysis of Pariston’s motives, Pariston’s admission, Usamen lifted, and Ging declaring himself number two (343).',
    },
    '148:344': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_344',
      note: 'Chapter 344: the doubled pay, the Five Threats stronger than the Chimera Ants, the trip of Netero, Linne and Zigg, and the book written three hundred years ago and still being written. The author’s name is left out because his record is not filed. Corrected after independent verification: “secret” dropped; the synopsis does not say it.',
    },
    '148:347': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_347',
      note: 'Chapter 347: the remote punch copied after being hit by it, the staged attack exposed, the mercenary’s anger about the money, the donation to the Norwell Fund and the mercenary’s battlefield orders.',
    },
  },
  'todo': {
    3: {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_5',
      note: "Checked: Tonpa points out the regulars to the trio, Todo among them as a strong wrestler (chapter 5; Episode 3 (2011) per the gate table). Tonpa's remark on his wits is left out, being manga-only.",
    },
    6: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_6_(2011)',
      note: "Checked: Menchi fails everyone, Todo berates her (the table he smashes is left out, since only the episode page gives it), she dismisses him, he charges, Buhara knocks him away and says Menchi would have killed him, Netero sets the egg retest, Todo tastes Gon's egg and vows to return next year. Also read: Chapter 12.",
    },
  },
  'geretta': {
    3: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_3_(2011)',
      note: 'Lengthened (#1830). Chapter 5 and episode 3: the badges from a small official (Gon 405), Tonpa, number 16 on his 35th attempt, names the regulars, among them Bourbon the snake charmer and Todo the wrestler (their own gates, #833) and Geretta, then the arms that vanish after the bump into Hisoka, the warning and the juice. The blowdart and club description is left out of the story and the dossier, being chapter 5’s alone.',
    },
    16: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_16_(2011)',
      note: "Checked: Geretta paralyzes Gon with a dart after Gon hooks Hisoka's badge, says how often he could have struck, praises his training, takes both badges; Hisoka comes back having killed him, his target. The severed head (manga) and the body (anime) are not described. Also read: Chapter 28.",
    },
  },
  'cherry': {
    3: {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_5',
      note: 'Checked: manga only. Tonpa lists Cherry (#76) as a martial artist and the best at unarmed combat among the regulars.',
    },
    5: {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_10',
      note: 'Checked: Hisoka attacks the group, Cherry, Kurapika and Leorio flee in three directions; chapter 10 opens on his body hanging upside down from a tree with cards in neck and forehead as birds approach. Manga only. Also read: the Cherry page (chapter 9).',
    },
  },
  'goz': {
    14: {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_23',
      note: "Checked: Lippo's lottery in finishing order, cards with target badge numbers, badges hidden and silence on the boat, one week and six points. Goz's spear is on the Goz page (chapter 23). Manga only.",
    },
    15: {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_26',
      note: 'Checked: the wounded Goz challenges Hisoka, cuts trees, Hisoka dodges and says the dead do not interest him, needles kill Goz, the needle man says he let him escape and takes badge #371 while Gon hides. Manga only.',
    },
  },
  'agon': {
    14: {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_23',
      note: 'Checked: lottery outside the tower, landing in finishing order two minutes apart starting with Hisoka, Agon seventh ashore, one week and six points, the target worth three. Manga only.',
    },
    16: {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_28',
      note: "Checked: bloodlust Hisoka picks Agon, card in hand; Agon draws his sword; Gon hooks the badge as they pass; the wound opens on Agon's shoulder (death per the Agon page). Manga only. Also read: Chapter 27.",
    },
  },
  'siper': {
    14: {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_23',
      note: "Checked: Khara's congratulations and the invitation to next year, barely any reaction, badges hidden and eyes avoided. The square sunglasses follow her design on the Siper page; the rifle is held back to chapter 26. Manga only.",
    },
    15: {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_26',
      note: 'Checked: after killing Goz, the needle man offers Hisoka badge #80 from one of the snipers he killed over the use of a gun; Hisoka keeps it and still needs two points. The death is reported, not shown. Manga only.',
    },
  },
  'ryu': {
    14: {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_23',
      note: 'Checked: the lottery and the scoring (target 3, own badge 3, others 1, six to pass). The broadsword is on the Ryu page (chapter 23). Manga only.',
    },
    18: {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_32',
      note: "Checked: the end announcement, one hour to return, no trading at the landing, nine finalists by the water. Ryu's lost fight with Bodoro (not named before chapter 33) is on the Ryu page, cited to chapter 32. Manga only.",
    },
  },
  'kyu': {
    14: {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_24',
      note: "Checked: Kyu senses a follower, Pokkle's arrow grazes his arm, he drops his sword and collapses, weak for days, water nearby, badge #105 taken, Gon watching from a tree. Dated 14 / 24 because chapter 23 shares episode 14. Manga only. Also read: the Kyu and Pokkle pages.",
    },
    15: {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_25',
      note: 'Checked: Gon follows two butterflies on a line toward the wounded Hisoka, finds Kyu still drugged, helps him sit up against a tree and wishes him luck next year. Manga only.',
    },
  },
  'shishito': {
    14: {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_23',
      note: 'Checked: on the boat he wonders who has his number; cards with target numbers, badges hidden, silence. Manga only. Also read: the Shishito page.',
    },
    18: {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_32',
      note: "Checked: Amori and Umori took his badge (chapter 29), Hanzo takes the brothers' two remaining badges (chapter 32), nine finalists at the landing. Manga only. Also read: the Shishito and Amori pages.",
    },
  },
  'kenmi': {
    14: {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_23',
      note: "Checked: Khara's congratulations, two-hour trip, the invitation to next year, no reaction. The shaved head is on the Kenmi page. Manga only.",
    },
    17: {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_29',
      note: 'Checked: while Imori stalks Killua, Amori and Umori hunt Shishito and Kenmi and take their badges (chapter 29 per the Kenmi page), then they find Imori still hiding. Manga only. Also read: the Kenmi and Amori pages.',
    },
  },
  'sommy': {
    14: {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_23',
      note: 'Checked: lottery in finishing order starting with Hisoka, cards may be thrown away once recorded, badges hidden on the boat. Manga only.',
    },
    15: {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_25',
      note: "Checked: Tonpa shows card #191 and trades the information for medicine, Sommy strikes with a branch, his monkey grabs Leorio's badge, the cards were swapped, Sommy escapes up a tree; Kurapika and Leorio tie him up and recover the badge plus Sommy's. Manga only. Also read: Chapter 26.",
    },
  },
  'zushi': {
    27: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_27_(2011)',
      note: 'The episode page and Chapter 45 both have the elevator talk about Shingen-ryu, the 57th-floor match with the crowd favoring Zushi, the two neck strikes, the stance that sends Killua back, Wing’s shout, Killua winning without a knockout and the flashback apology over Ren. The bow to the floor is the manga’s prostration and the anime’s hands and knees.',
    },
    28: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_28_(2011)',
      note: 'Zushi lists the four principles at the end of Episode 27; the unsteady Ten, his question about the lie, the real Nen only for pupils and the page that cuts the can are in Episode 28 and Chapter 46. Zushi’s complaint about his book and juice is manga-only and left out.',
    },
    33: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_33_(2011)',
      note: 'Episode 33 and Chapters 56–57 have the start of the joint training two months after the Gido match, Zushi’s tiring Gyo, Sadaso’s aura arm, Killua’s promise of free wins and his overnight Gyo the next day. Who left the shoe differs between the pages, so the shoe is left out.',
    },
  },
  'wing': {
    27: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_27_(2011)',
      note: 'Corrected after review: the reason for the praise differs between the pages, so it is left out. Episode 27 and Chapter 45 both have Wing praising Zushi, introducing himself surprised to see other boys, the advice to be careful and the shout from the stands; the four principles, Killua linking Ren to his brother and the invitation close Episode 27 and open Chapter 46.',
    },
    29: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_29_(2011)',
      note: 'The false lesson, Hisoka’s barrier, the offer and the damaged wall are Episode 28 and Chapters 46–47; the reason about the 200th-floor initiation, the forced opening, the instant Ten, the hostile-aura test and the walk through the barrier are Episode 29 and Chapter 48.',
    },
    35: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_35_(2011)',
      note: 'Episode 35 and Chapter 60 both have the six types with Hisoka, Gido and Kastro as examples, Water Divination with the three results, the secret Hunter Exam, Netero heading Shingen-ryu and the advice to Killua. Wing’s own type and Gon’s cracked glass are only on the chapter page and are left out.',
    },
    59: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_59_(2011)',
      note: 'Episode 59 and Chapter 123: Chapter 123 phone call; no unsupported later ability interpretation.',
    },
  },
  'gido': {
    29: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_29_(2011)',
      note: 'The three fighters asking the newcomers for a match are Chapter 48 and Episode 29; the next-day booking, the four-and-one record, the tops on the cane, Battle Waltz, the clean hit in the back and the tops spinning for hours beyond his own control are Chapter 49 and the end of Episode 29.',
    },
    30: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_30_(2011)',
      note: 'Corrected after review: Tornado Top throwing Gon out of the ring is Chapter 50 only, reworded; Gon falls into Zetsu without knowing it. Battle Waltz opens the match in Episode 29 and Chapter 49; the hits, the top outside the ring, Tornado Top, Gon’s Zetsu, Killua’s warning and the broken arm are Episode 30 and Chapters 50–51. The hour of dodging and the fifty tops are only in Chapter 51 and are left out.',
    },
  },
  'kastro': {
    31: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_31_(2011)',
      note: "Episode 31 and chapter 52 both have the loss two years earlier, the nine wins one short of the Floor Masters, Killua's Zetsu visit with Kastro appearing behind him and keeping his trick secret, the thanks before the match and the first hit Hisoka seems to dodge. The three-of-four points and the agreed date are chapter-only, so the story says only that he scored the most.",
    },
    32: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_32_(2011)',
      note: 'The knockdown, the Tiger Bite Fist on the right arm and the Double reveal are in episode 31 and chapter 53; the card trick, the left arm, the reattached right arm, the spotless double, the flying arm and the cards that kill him are in episode 32 and chapter 54. Machi and the explanation of the trick (chapter 55) are left out.',
    },
  },
  'sadaso': {
    33: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_33_(2011)',
      note: "Episode 33 covers chapters 56–57: the trio pressing Gon and Killua two months after the Gido match, the aura-hand ambush on Zushi, Killua's offer of default wins and warning, and Gido's threatening call to Gon. The trio's habit of picking on newcomers is in episode 29 and chapters 48–49 and in chapter 56.",
    },
    34: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_34_(2011)',
      note: "The ticket seller and Killua's threat are in episode 33 and chapter 57; the call warning his companions closes episode 33 and opens chapter 58; his withdrawal and Gon's default win are in episode 34 and chapter 58. The knife and the mirror are chapter-only and left out.",
    },
  },
  'riehlvelt': {
    34: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_34_(2011)',
      note: "Corrected after review: linked Killua. Episode 34 covers chapters 58–59: Sadaso's call, Killua's warning in the room, the match with Killua (Aura Burst, whips caught, electricity endured, the catch) and the match with Gon (flagstone, Aura Burst, whips around the neck, fainting from fear). Both matches end in chapter 59.",
    },
  },
  'melody': {
    '40': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_40_(2011)',
      note: 'Episode 40 and chapter 68: the chain at Squala, his heart speeding up, the rhythm of a liar, his distrust of Kurapika and Melody, Basho’s haiku and the confession. Also read: Chapter 68.',
    },
    '42': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_42_(2011)',
      note: 'Episode 42 adapts chapter 73, pages 1-9: the front entrance, the rage in Kurapika’s heart, his people’s eyes, the devil’s sonata, the arm, the friend who played it on the flute and died, her hearing, and her wish to destroy it. Also read: Chapter 73.',
    },
    '44': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_44_(2011)',
      note: 'Chapter 77 (pages 1-11) and episode 44. Her finding Machi’s needle is chapter-only. Checked on the episode page and the chapter pages.',
    },
    '56': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_56_(2011)',
      note: 'Chapters 109-111 and episode 56. What she says to calm Kurapika differs between the pages. Checked on the episode page and the chapter pages.',
    },
    '148:360': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_360',
      note: 'Chapters 359 and 360: Kacho’s demands and Melody’s doubt (359), and her clear section during the emergency call (360). The hire moved to its own chapter-350 story after independent verification.',
    },
    '148:350': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_350',
      note: 'Chapter 350: recruited with four other Hunters, Basho on the naive princes using money as a reward, Melody arguing it will make things easier, and Kacho hiring her. Split out after independent verification.',
    },
    '148:377': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_377',
      note: 'Chapters 374, 376 and 377: the heartbeat and the decision to tell Kacho about Nen (374); the Mosquitone and the second device in the kitchen (376); the concert plan through the speakers, Kacho’s pretence and Melody’s vow (377).',
    },
    '148:383': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_383',
      note: 'Chapter 383: the programme, the flute after Keeney’s solo, the three-minute effect over the loudspeakers, the vista, the escort to the lifeboat and the flashback with his heartbeat.',
    },
    '148:400': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_400',
      note: 'Chapter 400: Kacho’s beast and the resolve to make Fugetsu king, Kaiser’s plan and Melody’s suspicion, Fugetsu’s aura and the evil spirits, Zhang Lei’s coin, Vantine’s visit, and the request to tell Kurapika.',
    },
    '148:402': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_402',
      note: 'Chapter 402: the photo of the mark, Melody’s Nen-mark guess and the trap door that should appear with Fugetsu’s, the signs of addiction and “will not last until next weekend”, the plan against Luzurus through the door, and the unchanged heartbeat with her decision to keep the relationship.',
    },
  },
  'basho': {
    '40': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_40_(2011)',
      note: 'Corrected after review: the Italian second haiku reworded. Episode 40 and chapter 68: the punch that tells him the figures are aura, the haiku that sets a chair alight at his touch, the second haiku against liars and Squala’s confession. Also read: Chapter 68.',
    },
    '51': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_51_(2011)',
      note: 'Neon’s escape is chapter 94 and episode 51; the call and the chain are chapter 95 and episode 51. Checked on the episode page and the chapter pages.',
    },
    '148:350': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_350',
      note: 'Chapter 350: recruitment, Hanzo’s private-army remark, Basho on the naive princes using money as a reward, Luzurus hiring him.',
    },
    '148:389': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_389',
      note: 'Chapters 386 and 389: the rumbling and the suicide at the door (386); Kanjidol’s request, Basho’s feigned suspicion of Duazul’s men and his real belief about Benjamin’s men and Nen after death (389).',
    },
    '148:402': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_402',
      note: 'Chapter 402: Basho catching up as Melody’s colleague, the tired look, the haiku charm, the spirits kept away for a while, counting on Melody, and Kaiser’s bow.',
    },
  },
  'baise': {
    40: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_40_(2011)',
      note: 'Lengthened (#1830). Chapter 68 and episode 40: the attack by figures in black (the Melody 40 / 68 story), Kurapika’s chain still before Baise and swaying before Squala, Basho’s haiku and everyone passing until Squala admits, his refusal even under torture, and the kiss. Corrected after an earlier review: “reveals the plan” is episode 40 only, so Squala only talks. Also read: Chapter 68.',
    },
    43: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_43_(2011)',
      note: 'The attack on the auction is chapter 73 (pages 10-19) and episode 43. Feitan and Franklin are named only from chapters 74 and 76, so the two on the stage stay unnamed. Checked on the episode page and the chapter pages.',
    },
  },
  'squala': {
    40: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_40_(2011)',
      note: 'Corrected after review: “reveals the plan” is episode 40 only; chapter 68 has him reveal how he used his Nen, so he only talks, as Squala’s record log says. Episode 40 and chapter 68: the chain, Melody hearing his heart, his denial and distrust, Basho’s haiku, his confession and introduction, the refusal under torture and Baise’s kiss. Also read: Chapter 68.',
    },
    46: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_46_(2011)',
      note: 'Chapter 79 and episode 46. The hotel is not named before episode 57. Checked on the episode page and the chapter pages.',
    },
    56: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_56_(2011)',
      note: 'Corrected after review: the traffic is chapter 111 only (episode 56 has Nobunaga in front of his car), so the Troupe members just stop his car; he leaves with the eyes Neon bought, which the Troupe’s copies lead to. Chapters 109-112 (pages 1-8) and episode 56. The hotel is not named before episode 57. Checked on the episode page and the chapter pages.',
    },
  },
  'shachmono-tocino': {
    40: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_40_(2011)',
      note: 'The locked door and the armed figures are episode 39 and chapter 67; Kurapika exposing him, the dagger and the count, his test and the four who can leave are episode 40 and chapter 68. Also read: Episode 39 (2011), Chapter 67, Chapter 68.',
    },
    43: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_43_(2011)',
      note: 'Chapter 73 (pages 10-19) and episode 43. Checked on the episode page and the chapter pages.',
    },
  },
  'dalzollene': {
    41: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_41_(2011)',
      note: 'Corrected after review: in Italian “la loro protetta” became “il loro capo”, the boss of both media. The screen and the item from a list are episode 39 and chapter 67; the hiring, the escort to a hotel in Yorknew, the question about enemies, the figure in the frame and the girl on the bed are episode 41 and chapter 70. Also read: Episode 39 (2011), Chapter 67, Chapter 70.',
    },
    43: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_43_(2011)',
      note: 'Kurapika’s report is chapter 74, the canyon and Worm chapter 75 (pages 1-16), both in episode 43. Checked on the episode page and the chapter pages.',
    },
    45: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_45_(2011)',
      note: 'Corrected after review: episode 45 names no single killer, so Phinks and the other members kill him together. Chapter 78 and episode 45. Checked on the episode page and the chapter pages.',
    },
  },
  'neon-nostrade': {
    '41': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_41_(2011)',
      note: 'Corrected after review: “the auction is too dangerous for her” is episode 41 only; both media show her father having her kept away from it. The escort and the fortunes for her father’s friends are episode 41 and chapter 71; Dalzollene’s call to her father and the order to keep her away are chapter 72, pages 4-6, in episode 41. Also read: Chapter 71, Chapter 72.',
    },
    '51': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_51_(2011)',
      note: 'Corrected after review: “checkpoints” became “security”. the famous fortune-teller she saw as a child, later a fraud, is what both media give; she became a fortune-teller anyway. Chapters 94-96 and episode 51. The leader is not named before episode 54; the fortune’s lines differ between the media and are left out. Checked on the episode page and the chapter pages.',
    },
    '53': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_53_(2011)',
      note: 'Corrected after review: “at the auction” dropped from the knockout. Chapters 100-101 and episode 53. Checked on the episode page and the chapter pages.',
    },
    '66': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_66_(2011)',
      note: 'Episode 66 and Chapter 149: Chapter 149 and episode 66 confirm continuing loss; does not claim Neon understands the theft.',
    },
    '148:377': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_377',
      note: 'Chapter 377 (and Neon’s character page, status “Unknown, presumed deceased”): Shizuku’s request, the vanished Lovely Ghostwriter, her guess and Chrollo’s general confirmation, implying Neon’s death.',
    },
  },
  'machi': {
    '41': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_41_(2011)',
      note: 'Corrected after review: “a new member” became the members who have changed, as chapter 71 says. The Nen threads on Hisoka’s arms and the call for noon on August 30 are episode 32 and chapter 55; the four on the road, the first gathering in over three years, the talk of Hisoka and the order are episode 41 and chapter 71. Also read: Episode 32 (2011), Chapter 55, Chapter 71.',
    },
    '45': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_45_(2011)',
      note: 'Corrected after review: episode 45 names no single killer, so the members kill Dalzollene together with Phinks; Owl is no longer said to survive, and no killers named: chapter 78 only reports the Shadow Beasts all dead, from a caller, and the Troupe is first named as the killer in chapter 79, page 1. The story says only that other Shadow Beasts arrive. The needle and the cloth are chapter 77 (pages 12-19), the rescue chapter 78, both in episode 45. Owl’s torture is left out.',
    },
    '49': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_49_(2011)',
      note: 'Chapters 89-91 and episode 49. Checked on the episode page and the chapter pages.',
    },
    '57': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_57_(2011)',
      note: 'Chapters 113-114 and episode 57. Her broken ribs are chapter-only. Checked on the episode page and the chapter pages.',
    },
    '72': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_72_(2011)',
      note: 'Episode 72 and Chapter 170: Chapter 170 and episode 72 show surveillance and warning; original wording, no quoted dialogue.',
    },
    '148:357': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_357',
      note: 'Chapter 357: paid in advance, thanks for the exorcism, the stitching interrupted by his revival, his refusal, Bungee Gum, the message to the Troupe and her threat.',
    },
    '148:371': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_371',
      note: 'Chapter 371: Machi’s demand, Chrollo’s refusal, the coin toss only between two Spiders, the whole Troupe’s conflict, and his certainty that Hisoka is aboard.',
    },
    '148:397': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_397',
      note: 'Chapter 397: the search, Machi stopping Uvogin and holding the bag, her words about Sarasa, the question to Renko, the aura and the slip for Kirimori Valley.',
    },
  },
  'ivlenkov': {
    42: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_42_(2011)',
      note: 'Corrected after review: “the auction is too dangerous for her” is episode 41 only; both media show her father having her kept away from it. The escort is episode 41 and chapter 71; the posts (three inside, two at the back, Kurapika and Melody at the front) are episode 42 and chapter 72. Who goes where is named only in chapter 72; the episode 42 appearance list orders the bodyguards the same way, as the #900 records do. Also read: Episode 41 (2011), Chapter 71, Chapter 72.',
    },
    43: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_43_(2011)',
      note: 'Chapter 73 (pages 10-19) and episode 43. Checked on the episode page and the chapter pages.',
    },
  },
  'linssen': {
    42: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_42_(2011)',
      note: 'Corrected after review: “the auction is too dangerous for her” is episode 41 only; both media show her father having her kept away from it. The escort is episode 41 and chapter 71; the posts are episode 42 and chapter 72. Who goes where is named only in chapter 72; the episode 42 appearance list orders the bodyguards the same way, as the #900 records do. The other bodyguard at the back (Basho) is named only in the chapter and is left out. Also read: Episode 41 (2011), Chapter 71, Chapter 72.',
    },
  },
  'shizuku': {
    '42': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_42_(2011)',
      note: 'Corrected after review: the members gather outside Yorknew City, the match is before the auction (not “that night”), and Gon has to try for real rather than use all his strength. The gathering and the order are episode 41 and chapter 71; the match with Gon and her return to the other members are episode 42 and chapter 72. The left arm is chapter-only. Also read: Episode 41 (2011), Chapter 71, Chapter 72.',
    },
    '43': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_43_(2011)',
      note: 'Chapter 73 (pages 10-19) and episode 43. Checked on the episode page and the chapter pages.',
    },
    '50': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_50_(2011)',
      note: 'Corrected after review: the time clause is dropped: Franklin also says that Gon reminds him of Uvogin. Killua pointing her out and the rule are chapters 91-92, Franklin’s words about Gon chapter 93, all in episode 50. That she does not remember the match is chapter-only. Checked on the episode page and the chapter pages.',
    },
    '54': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_54_(2011)',
      note: 'Corrected after review: the fortune is framed as what the verses say. Chapter 104 and episode 54. Checked on the episode page and the chapter pages.',
    },
    '62': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_62_(2011)',
      note: 'Episode 62 and Chapter 134: Chapter 134: vacuum restrictions and Shalnark’s hypothesis.',
    },
    '65': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_65_(2011)',
      note: 'Episode 65 and Chapter 145: Chapter 145 and episode 65: six Troupe members expelled by game master. His name is deliberately omitted because his anime record opens only at episode 67.',
    },
    '66': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_66_(2011)',
      note: 'Episode 66 and Chapter 149: Chapter 149 and episode 66 share these four Troupe participants. Feitan and Kortopi omitted from this scene because their presence is anime-only.',
    },
    '97': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_97_(2011)',
      note: 'Checked Chapter 227, Chapter 228, Episode 97 (2011).',
    },
    '148:377': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_377',
      note: 'Chapter 377: teaming up with Chrollo, powerless against Bungee Gum, the disguise, the fortune request, the vanished ability and the “Death Note” remark.',
    },
  },
  'feitan': {
    '43': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_43_(2011)',
      note: 'Moved from chapter 75 to his record’s own pair, 43 / 74 (#1830): the stage, Baise and Ivlenkov killed by Shizuku and the cleared hall are chapter 73 (pages 10-19) and episode 43; the empty vault, the balloon and Uvogin’s call to the leader chapter 74 and episode 43. Franklin is named only from chapter 76 and the leader only from episode 54. His torture of the auctioneer is chapter-only, and of Owl left out; the ledge of chapter 75 is a bare appearance and is dropped. Checked on the episode page and the chapter pages.',
    },
    '50': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_50_(2011)',
      note: 'Chapters 91-92 and episode 50. His threat to Gon’s fingernails is chapter-only. Checked on the episode page and the chapter pages.',
    },
    '59': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_59_(2011)',
      note: 'Episode 59 and Chapter 123: Chapters 122–123 show theft and entry; scene complete by episode 59. Independent verifier removed premature claims about using techniques on the island, retaining only theft and entry order.',
    },
    '62': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_62_(2011)',
      note: 'Episode 62 and Chapter 134: Chapter 134: murder, card theft and one-week rendezvous; victim remains anonymous.',
    },
    '65': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_65_(2011)',
      note: 'Episode 65 and Chapter 145: Chapter 145 and episode 65: six Troupe members expelled by game master. His name is deliberately omitted because his anime record opens only at episode 67.',
    },
    '97': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_97_(2011)',
      note: 'Checked Chapter 228, Chapter 229, Episode 97 (2011).',
    },
    '148:400': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_400',
      note: 'Chapter 400: the receiver, the unstable direction, Nobunaga’s return, the signal fading toward Tier 4, Tier 2, the Cha-R door, Franklin, and Feitan’s remark.',
    },
  },
  'uvogin': {
    '43': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_43_(2011)',
      note: 'Corrected after review: the phone is chapter 74 only, while episode 43 says he informs the leader, so he tells him from the balloon; the leader convinces him because a traitor would gain nothing; the Shadow Beast who emptied the vault is what Uvogin reports, not the leader’s reason (chapter 74, episode 43). “The Mafia’s best fighters” became “the Mafia’s elite”, true in both. The call is chapter 74, the fight with the Mafia chapter 75 (pages 1-16), both in episode 43. The leader is not named before episode 54. Checked on the episode page and the chapter pages.',
    },
    '44': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_44_(2011)',
      note: 'Corrected after review: in Italian, the skull fragment is named as Leech’s. The fight is chapters 75-76, the chain and the car chapter 77 (pages 1-11), all in episode 44. Porcupine’s fate stays open. Italian: Colpo del Big Bang (Italian Wikipedia, Brigata Fantasma). Checked on the episode page and the chapter pages.',
    },
    '45': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_45_(2011)',
      note: 'The questioning and the rescue are chapter 78; his words for the leader open chapter 79 (page 1), all in episode 45. Checked on the episode page and the chapter pages.',
    },
    '46': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_46_(2011)',
      note: 'The beer and the website are chapter 79, the door chapter 80, both in episode 46. The chain user’s job, learned from a man he tortures, is chapter-only. Checked on the episode page and the chapter pages.',
    },
    '47': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_47_(2011)',
      note: 'Corrected after review: “truthfully” dropped; episode 47 says only that the rule is to answer his questions. Zetsu leaves him no aura, so only his bare strength is left, and it is not enough: the sentence now says so. Chapters 81-84 and episode 47. Italian: Catena del Giudizio (Italian Wikipedia, Kurapika Kurata). Checked on the episode page and the chapter pages.',
    },
    '148:397': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_397',
      note: 'Chapters 395–397: the “kingdom” and the fight with Franklin (395); the handshake and the greatest-villain goal (396); revenge, the three years, and following Chrollo as the head (397).',
    },
  },
  'worm': {
    43: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_43_(2011)',
      note: 'Corrected after review: “they will deal with the Troupe themselves” is episode 43 wording; both media have them tell the bodyguards to stay out of the fight. Chapter 75 (pages 1-16) and episode 43. Leech and Porcupine are named only from chapter 76. Checked on the episode page and the chapter pages.',
    },
    45: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_45_(2011)',
      note: 'Corrected after review: his call asks for everyone against the Troupe; the Italian arm is “glielo”; Owl is no longer said to survive, and no killers named: chapter 78 only reports the Shadow Beasts all dead, from a caller, and the Troupe is first named as the killer in chapter 79, page 1. Worm is among the Shadow Beasts reported dead. Episode 45 shows them killed, so his status is deceased there; for chapter readers it is presumed dead at chapter 78 and deceased at chapter 89, where Light counts nine bodies. The punches and the blast are chapters 75-76 and episode 44; his call closes chapter 76 (page 19) and opens episode 45 (the episode 44 page’s image shows it too).',
    },
  },
  'rabid-dog': {
    43: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_43_(2011)',
      note: 'Corrected after review: the four first speak to the Nostrade bodyguards, telling them to stay out of the fight (not that they will deal with the Troupe, which is episode 43 wording), then go to face Uvogin. The Shadow Beasts are explained in chapter 74 and episode 43; the four arrive in chapter 75 (pages 1-16), the end of episode 43. Checked on the episode page and the chapter pages. His question to Uvogin is chapter 75, pages 17-19, in episode 44, and is left out.',
    },
    44: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_44_(2011)',
      note: 'Chapter 76 and episode 44. Checked on the episode page and the chapter pages.',
    },
  },
  'porcupine': {
    44: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_44_(2011)',
      note: 'Chapter 76 and episode 44. Episode 44 leaves his fate open and chapter 76 does not, so the story says only that Uvogin is free of him. Checked on the episode page and the chapter pages.',
    },
  },
  'leech': {
    44: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_44_(2011)',
      note: 'Lengthened (#1830). Chapter 76 and episode 44: the Shadow Beasts as the Ten Dons’ fighters (chapter 74, episode 43), Porcupine’s hairs, Rabid Dog’s poison, the leeches, the bite, the skull fragment, and Shizuku able to take the poison but not the living leeches. Checked on the episode page and the chapter page.',
    },
  },
  'franklin': {
    '44': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_44_(2011)',
      note: 'The auction is chapter 73 and episode 43; the cards, the fight and Shizuku’s answer are chapters 75-76 and episode 44. Checked on the episode page and the chapter pages.',
    },
    '50': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_50_(2011)',
      note: 'Corrected after review: the time clause is dropped: he says that Gon reminds him of Uvogin, without tying it to the pictures or the pairing. The standoff and Pakunoda’s answer are chapter 92, his words about Uvogin chapter 93, both in episode 50. Checked on the episode page and the chapter pages.',
    },
    '58': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_58_(2011)',
      note: 'Chapter 118 and episode 58. Checked on the episode page and the chapter pages.',
    },
    '65': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_65_(2011)',
      note: 'Episode 65 and Chapter 145: Chapter 145 and episode 65: six Troupe members expelled by game master. His name is deliberately omitted because his anime record opens only at episode 67.',
    },
    '66': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_66_(2011)',
      note: 'Episode 66 and Chapter 149: Chapter 149 and episode 66 share these four Troupe participants. Feitan and Kortopi omitted from this scene because their presence is anime-only.',
    },
    '148:379': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_379',
      note: 'Chapter 379: Ittoku’s approach, waiting rather than hunting, the warehouse keepers, the thieves and the priority, and no unnecessary fights.',
    },
  },
  'nobunaga': {
    '45': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_45_(2011)',
      note: 'Corrected after review: Owl is no longer said to survive, and no killers named: chapter 78 only reports the Shadow Beasts all dead, from a caller, and the Troupe is first named as the killer in chapter 79, page 1. The story stops when other Shadow Beasts arrive, all chapter 77 (pages 12-19) in episode 45, so it is now pinned at chapter 77.',
    },
    '49': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_49_(2011)',
      note: 'Corrected after review: “Nobunaga is behind him” and “who taught him Nen” are episode wording; he appears, and asks who taught him. Chapters 89-91 and episode 49. Checked on the episode page and the chapter pages.',
    },
    '50': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_50_(2011)',
      note: 'Corrected after review: “on the table” (Italian) and “kick through” are each one medium’s; he slams Gon’s hand down, and the boys break out through the walls. Chapters 91-94 and episode 50. Checked on the episode page and the chapter pages.',
    },
    '54': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_54_(2011)',
      note: 'Corrected after review: the English names Nobunaga where “his” was unclear. the fortune is what it says, not a fact, as in Chrollo’s and Shizuku’s stories. Chapters 102-104 and episode 54. Checked on the episode page and the chapter pages.',
    },
    '56': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_56_(2011)',
      note: 'Corrected after review: the traffic is chapter 111 only (episode 56 has him in front of the car), so he catches Squala in his car; in Italian, it is clear that Pakunoda fires the image into Nobunaga’s head. Chapters 109-112 (pages 1-8) and episode 56. Checked on the episode page and the chapter pages.',
    },
    '72': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_72_(2011)',
      note: 'Episode 72 and Chapter 170: Chapter 170 and episode 72: newcomer and negotiation; no mechanism invented.',
    },
    '97': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_97_(2011)',
      note: 'Final returning-cast coverage audit: Chapter 229 and Episode 97 show Nobunaga calling Shalnark for help with an undisclosed job after the Meteor City fighting. Phinks first hopes Chrollo is calling. No job details or outcome are inferred. Chapter endpoint: https://hunterxhunter.fandom.com/wiki/Chapter_229. Independent correction: Phinks complains about waiting, without anger attributed to the caller’s identity.',
    },
    '148:378': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_378',
      note: 'Chapter 378: the plan for Tier 4, the smuggled weapons, the guide vanishing from Nobunaga’s En, the body, Feitan’s priorities, Phinks’s remark and the hands in the ceiling.',
    },
    '148:393': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_393',
      note: 'Chapters 392–393: the hitman at the office door (392); his proposal, Nobunaga’s strikes and words, the head shown to Tsudonke’s team and the decision to destroy the Heil-Ly (393).',
    },
    '148:395': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_395',
      note: 'Chapter 395: Room 3102, the cut wall, the abandoned hidden room, the amateur as scapegoat, the comparison with the Troupe, Phinks’s objection and Nobunaga’s reminder.',
    },
    '148:399': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_399',
      note: 'Chapters 398–399: Nobunaga joining Hinrigh and the walls he cannot cut (398); the nine members, Terebellum’s ability, Yokotani’s guards, the confiscated katana and the expulsion, the passage and Hinrigh’s return (399).',
    },
    '148:405': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_405',
      note: 'Chapter 405: Nobunaga’s question, Ken’i on Morena, the leader-sets-strategy style shared with the Troupe, the killing of civilians, the theory of destroying Kakin, Phinks’s sacrifices and Feitan’s limitation, and Tajao’s request with both families’ support.',
    },
  },
  'owl': {
    45: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_45_(2011)',
      note: 'Corrected after review: the story stops when Nobunaga is trapped and the other Shadow Beasts arrive (chapter 77, pages 12-19, in episode 45), so it is now pinned at chapter 77. The Shadow Beasts’ deaths no longer name Owl as the one who lives: chapter 78 reports them all dead and shows Owl held only in chapter 84, so the line said too early, for chapter readers, that he survives. For chapter readers his status is now presumed dead from chapter 78, like Worm’s on the same report, and captured from chapter 84. His torture is left out.',
    },
  },
  'phinks': {
    '45': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_45_(2011)',
      note: 'Corrected after review: episode 45 names no single killer, so the members kill Dalzollene together. Chapter 78 and episode 45. Checked on the episode page and the chapter pages.',
    },
    '49': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_49_(2011)',
      note: 'Corrected after review: “Nobunaga is behind him” is episode wording; he appears and stops Killua. Chapters 90-91 and episode 49. How Killua breaks free differs between the media; the story says only that he twists free. Checked on the episode page and the chapter pages.',
    },
    '58': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_58_(2011)',
      note: 'Corrected after review: Gon says that Pakunoda and Machi want their leader back. “controls them” became “controls Pakunoda and Machi”. Chapter 118 and episode 58. His meeting with the boys at the auction is chapter 120 and is left out. Checked on the episode page and the chapter pages.',
    },
    '59': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_59_(2011)',
      note: 'Episode 59 and Chapter 123: Chapters 122–123 show theft and entry; scene complete by episode 59. Independent verifier removed premature claims about using techniques on the island, retaining only theft and entry order.',
    },
    '62': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_62_(2011)',
      note: 'Episode 62 and Chapter 134: Chapter 134: murder, card theft and one-week rendezvous; victim remains anonymous.',
    },
    '65': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_65_(2011)',
      note: 'Episode 65 and Chapter 145: Chapter 145 and episode 65: six Troupe members expelled by game master. His name is deliberately omitted because his anime record opens only at episode 67.',
    },
    '66': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_66_(2011)',
      note: 'Episode 66 and Chapter 149: Chapter 149 and episode 66 share these four Troupe participants. Feitan and Kortopi omitted from this scene because their presence is anime-only.',
    },
    '96': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_96_(2011)',
      note: 'Checked Chapter 224, Chapter 226, Episode 96 (2011).',
    },
    '97': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_97_(2011)',
      note: 'Checked Chapter 229, Episode 97 (2011).',
    },
    '148:371': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_371',
      note: 'Chapter 371: the kickback men on Tier 5, the four Spiders, the three families and their princes, the Xi-Yu as the strongest, and the man over 190 cm.',
    },
    '148:380': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_380',
      note: 'Chapters 379–380: Ken’i’s apology after the radio update (379); the Cha-R base, the footage, the adjacent door in exchange for hunting the killer, and Tsudonke’s squad (380). Added after independent verification.',
    },
    '148:398': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_398',
      note: 'Chapter 398: the hostage, the bathroom and the front door, the land-mine type and the continuous activation, Feitan volunteering, Ken’i and Hinrigh, the oyster transmitter and the receiver handed to Phinks. Corrected after independent verification: the land-mine reading is Nobunaga’s; Phinks proposes the test of continuous activation.',
    },
    '148:406': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_406',
      note: 'Chapter 406: the winding corridor and the staircase among the pipes, the cesspools, the processing plant between Tiers 4 and 5, the subcontractor guess, killing as much as they want, Nobunaga turning back, and his warning about the counteractive guard and the Nen dolls.',
    },
  },
  'light-nostrade': {
    46: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_46_(2011)',
      note: 'Corrected after review: the relay of his orders through Dalzollene is chapter 79 only and is dropped; episode 46 says only that he hired them. Chapter 79 and episode 46. Checked on the episode page and the chapter pages.',
    },
    49: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_49_(2011)',
      note: 'Chapter 89 and episode 49. Checked on the episode page and the chapter pages.',
    },
    53: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_53_(2011)',
      note: 'Chapters 100-101 and episode 53. His thoughts on the price are chapter-only. Checked on the episode page and the chapter pages.',
    },
    66: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_66_(2011)',
      note: 'Episode 66 and Chapter 149: Chapter 149 and episode 66 show distressed Light and missing fortunes; no claims about later outcome.',
    },
  },
  'shalnark': {
    '46': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_46_(2011)',
      note: 'Chapter 79 and episode 46. Franklin bringing the beer is anime-only. Checked on the episode page and the chapter pages.',
    },
    '50': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_50_(2011)',
      note: 'Corrected after review: in Italian, it is the chain user who works for the Nostrade family. Chapter 92 and episode 50. Checked on the episode page and the chapter pages.',
    },
    '53': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_53_(2011)',
      note: 'Corrected after review: in Italian, the ability’s name comes before “la sua abilità Nen”. Chapter 100 and episode 53. Italian: Voce Nera, il Cellulare del Destino (Italian Wikipedia, Brigata Fantasma). Checked on the episode page and the chapter pages.',
    },
    '62': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_62_(2011)',
      note: 'Episode 62 and Chapter 134: Chapter 134 explains deduction from copies, vacuum and disappearing bodies.',
    },
    '65': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_65_(2011)',
      note: 'Episode 65 and Chapter 145: Chapter 145 and episode 65: six Troupe members expelled by game master. His name is deliberately omitted because his anime record opens only at episode 67.',
    },
    '66': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_66_(2011)',
      note: 'Episode 66 and Chapter 149: Chapter 149 and episode 66 share these four Troupe participants. Feitan and Kortopi omitted from this scene because their presence is anime-only.',
    },
    '96': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_96_(2011)',
      note: 'Authoring correction: checked Chapter 225, Chapter 226, Chapter 227, Episode 96 (2011). Anime/chapter order differs here.',
    },
    '148:357': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_357',
      note: 'Chapter 357: with Kortopi and Machi over Hisoka’s body, the suffocation explained, the call with Chrollo, Kortopi’s head and his death.',
    },
    '148:397': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_397',
      note: 'Chapters 395–397: the tape hunt (395); his role (396); explaining the plan, the help and the three years (397).',
    },
  },
  'zepile': {
    48: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_48_(2011)',
      note: 'Chapters 86-88 and episode 48. Checked on the episode page and the chapter pages.',
    },
    53: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_53_(2011)',
      note: 'The sale left to him is chapter 89 and episode 48; the drinks and Gon’s thanks are chapter 101 and episode 53. Checked on the episode page and the chapter pages.',
    },
    60: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_60_(2011)',
      note: 'Episode 60 and Chapter 124: Chapter 124 and episode 60 establish money and decision; organ collateral is manga-only and omitted.',
    },
    66: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_66_(2011)',
      note: 'Episode 66 and Chapter 148: Chapter 148 and episode 66 show greeting, knockout and exam result.',
    },
  },
  'pakunoda': {
    '49': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_49_(2011)',
      note: 'Corrected after review: the escape attempt and the call come in a different order in the two media, so neither is put first. Chapters 90-91 and episode 49. Her arm around Killua waits for her 50/92 story, since the chapters show it in 92. Checked on the episode page and the chapter pages.',
    },
    '50': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_50_(2011)',
      note: 'Corrected after review: in Italian, “sono quasi venuti alle mani”. Her arm around Killua is episode 49 and chapter 92 (his memory of the drive); the report and his deduction are chapter 92 and episode 50. Checked on the episode page and the chapter pages.',
    },
    '56': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_56_(2011)',
      note: 'Chapters 111-112 (pages 1-8) and episode 56. Italian: Proiettile Mnemonico (Italian Wikipedia, Brigata Fantasma). Checked on the episode page and the chapter pages.',
    },
    '57': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_57_(2011)',
      note: 'The blackout is chapters 113-114, the call chapter 115, all in episode 57. Her reading of the note and her memory of the Troupe’s founding are chapter-only. Checked on the episode page and the chapter pages.',
    },
    '58': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_58_(2011)',
      note: 'Corrected after review: “unharmed” dropped (episode 58 only); she must free the boys by midnight without tricks. Chapters 117-119 and episode 58. Italian: Proiettile Mnemonico (Italian Wikipedia, Brigata Fantasma). Checked on the episode page and the chapter pages.',
    },
    '148:396': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_396',
      note: 'Chapters 395–396: the video room, the Pink Cleaner, Sheila and Sarasa, “little brother” (395); the praise for his voices, the flowers for the graves, and the name “troupe” (396). Corrected after independent verification: order of events, the flowers before the screening and the praise backstage.',
    },
  },
  'zenji': {
    51: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_51_(2011)',
      note: 'Corrected after review: the order follows chapter 95 and episode 51: he meets the assassins, gives them the job once Light and Kurapika arrive, then mocks Light. Chapter 95 and episode 51. Checked on the episode page and the chapter pages.',
    },
    53: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_53_(2011)',
      note: 'Corrected after review: he raises the bid to 1 billion and drives the price up (Kurapika wins at 2.9 billion); and Kurapika hears of the leader’s death before Zenji mocks him. Chapters 100-101 and episode 53. Checked on the episode page and the chapter pages.',
    },
  },
  'kortopi': {
    '53': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_53_(2011)',
      note: 'Lengthened (#1830). Chapter 100 and episode 53: the reopened auction run from backstage, the Mafia man relieved that the danger has passed killed by Machi after Hisoka offers a light, Shalnark controlling the auctioneer, Pakunoda with the gold sword, the vase found among the stolen goods and copied with Gallery Fake, the copy sold. The copies of the members’ bodies are told in episode 53 but explained in the chapters only later, so they are left out. Italian: La Mano Sinistra di Dio e la Mano Destra del Diavolo (Italian Wikipedia, Brigata Fantasma). Checked on the episode page and the chapter page.',
    },
    '55': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_55_(2011)',
      note: 'Chapter 108 and episode 55. Checked on the episode page and the chapter pages.',
    },
    '62': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_62_(2011)',
      note: 'Episode 62 and Chapter 134: Chapter 134: failed copied Rock card and shared deduction.',
    },
    '65': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_65_(2011)',
      note: 'Episode 65 and Chapter 145: Chapter 145 and episode 65: six Troupe members expelled by game master. His name is deliberately omitted because his anime record opens only at episode 67.',
    },
    '148:357': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_357',
      note: 'Chapters 352 and 357: Gallery Fake used by Chrollo (352); with Shalnark and Machi over the body, his question to Machi and her refusal of money, and his death and severed head (357).',
    },
  },
  'chrollo': {
    '54': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_54_(2011)',
      note: 'Corrected after review: in Italian, “ingaggiato da lui”; the fortune is what it says, not a fact. His record opens at episode 54 (unanchored), so his chronicle opens here and looks back over episodes 41-53: the order (chapter 71), Neon and the requiem (chapters 95-97), the Zoldycks and Illumi (chapters 98-100), the fake bodies (chapter 104). The fortunes are chapters 102-104 and episode 54. His book, the Indoor Fish and the copies he ordered are told differently by the two media and are left out. Checked on the episode page and the chapter pages.',
    },
    '55': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_55_(2011)',
      note: 'Corrected after review: the order follows both media, as in Hisoka’s 55/106 story: Nobunaga draws his sword, Hisoka says only that the first verse is true, and when Nobunaga attacks, Chrollo moves him away. The fake fortune is chapter 106, the groups and the copies chapter 108, all in episode 55. Checked on the episode page and the chapter pages.',
    },
    '56': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_56_(2011)',
      note: 'Corrected after review: “where they are” became “where his copies are”, so it cannot be read as the original eyes. Chapters 109-111 and episode 56. The hotel is not named before episode 57; Chrollo’s words to Gon differ between the pages, so the story says only that he gives no clear answer. Checked on the episode page and the chapter pages.',
    },
    '57': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_57_(2011)',
      note: 'Corrected after review: the lights go out just as Pakunoda reads the boys’ memories; the chains are on the chapter pages only, as episode 57 says only that he is gone, so the story says only that Kurapika has taken him. Chapters 112-114 and episode 57. His words in the car and as a hostage are chapter-only. Checked on the episode page and the chapter pages.',
    },
    '58': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_58_(2011)',
      note: 'Chapters 117-119 and episode 58. Looking east for the last part of his fortune is chapter-only. Checked on the episode page and the chapter pages.',
    },
    '148:352': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_352',
      note: 'Chapters 351–352: Black Voice, The Sun and Moon and Double Face (351); Gallery Fake, Order Stamp, Convert Hands and the ability kept after its owner’s death (352).',
    },
    '148:356': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_356',
      note: 'Chapters 353–356: the copied crowd stamped to break Hisoka (353), the marked copies (354–355), the head set off through Black Voice (355), the body bomb and the self-destructing puppets (356). Corrected after independent verification: retitled from a victory, as chapter 356 ends on the explosion and the casualty report is chapter 357; the body states no result.',
    },
    '148:357': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_357',
      note: 'Chapter 357: the call to Shalnark about the royal family’s passengers and the treasure, and the phone to be returned on board. Corrected after independent verification: Kortopi is already dead in the bathroom during the call, and Hisoka kills Shalnark right after it.',
    },
    '148:366': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_366',
      note: 'Chapter 366: on Tier 5 a passenger says Chrollo looks as if he is going to kill someone and suggests he forget his worldly ties; Chrollo answers that ties are severed, not forgotten. Tiers 3–5 hold the general passengers (chapter 358). Added after independent verification.',
    },
    '148:377': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_377',
      note: 'Chapter 377: the gathering, Illumi’s introduction, the Cha-R offer and the Tier 1 question, the order for Hisoka’s head, Shizuku and Bonolenov teaming up on his condition, and the vanished fortune ability. Corrected after independent verification: the offer comes from a Cha-R group.',
    },
    '148:395': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_395',
      note: 'Chapter 395: the tape hunt in Uvogin’s “kingdom”, Franklin’s fight, the decoy tape for Phinks, the church and the languages, Pakunoda in the video room, the Power Cleaners and the dubbing plan with Sheila and Sarasa.',
    },
    '148:396': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_396',
      note: 'Chapter 396: the screening, the tangled sound tape, Chrollo’s live voices, Uvogin’s handshake and his choice of the monster, the roles, the name “troupe” and Uvogin’s goal. Corrected after independent verification: the three girls voice the film live with him.',
    },
    '148:397': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_397',
      note: 'Chapter 397: the cancelled show, the search, the bag in Uga Forest and the note, the three years, the communication revolution and the hideout for criminals, the vow to be a villain, the nomination and the Spider’s birth.',
    },
    '148:406': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_406',
      note: 'Chapter 406: the conjured phone (Love Dial 6700) and the first failed call, the Seed Urn, the Lotus Anchorite and the Sword of Good Omens, the treasures as the system behind the contest and Kakin, Tier 1, the national-treasure condition for evolving Skill Hunter against Hisoka, the Spider going on, and the second call.',
    },
  },
  'bonolenov': {
    '55': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_55_(2011)',
      note: 'Chapter 108 and episode 55. His bandages and the members who stay at the hideout are on the chapter pages only. Checked on the episode page and the chapter pages.',
    },
    '96': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_96_(2011)',
      note: 'Checked Chapter 225, Chapter 227, Episode 96 (2011). Independent verifier correction: Removed unverified attribution of tribal exposition to direct speech; describe visible music-producing movements.',
    },
    '148:377': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_377',
      note: 'Chapter 377: the team with Chrollo, the new transformation ability, the request for help and Chrollo’s condition, and Bonolenov’s advice to Shizuku.',
    },
    '148:405': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_405',
      note: 'Chapters 393 and 405, with Lynch’s and Bonolenov’s character pages: Hinrigh’s offer of a VVIP room on Tier 1 and the deal struck in auditorium #8 (393); Chrollo’s instructions in the flashback, Lynch’s punch and the reflex knock-out, Zakuro knocked out and impersonated, the killing, Lynch’s form and the lead to the movie theater, the real Hisoka in the Tier 1 casino, the change into Owl and the narration on Metamorphosen (405). Corrected after independent verification: Italian wording aligned with the English: “struck a deal” with Hinrigh for the room.',
    },
  },
  'eliza': {
    56: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_56_(2011)',
      note: 'Corrected after review: “a better future” is the episode’s phrasing; Squala thinks about their future together. Chapters 109 and 112 (pages 1-8) and episode 56. Her strange feeling when Squala dies is anime-only. Checked on the episode page and the chapter pages.',
    },
  },
  'battera': {
    '59:chapter': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_120',
      note: 'Split by medium after verification: Chapter 120 contains the interview and love answer; episode 59 instead shows the purchase, Gon and Killua’s request, the memory card and ring, and the Ren examination (chapter 121). The chapter-only opening stays at 120; the episode-only opening contains no interview claim.',
    },
    '59:episode': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_59_(2011)',
      note: 'Split by medium after verification: Chapter 120 contains the interview and love answer; episode 59 instead shows the purchase, Gon and Killua’s request, the memory card and ring, and the Ren examination (chapter 121). The chapter-only opening stays at 120; the episode-only opening contains no interview claim.',
    },
    '60': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_60_(2011)',
      note: 'Episode 60 and chapters 124-126 show the remaining purchases, the successful second screening, the 50-billion reward and entry through the mansion consoles. The chapter is 126 so the complete entry sequence is reached.',
    },
    '73': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_73_(2011)',
      note: 'Episode 73 and chapter 174 reveal that his lover died after being in a coma and that the desired game card was meant to heal her; the canceled project is chapter 173. The lover remains unnamed.',
    },
  },
  'tsezguerra': {
    59: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_59_(2011)',
      note: 'Episode 59 and chapter 121 show Battera calling him, the boys’ Ren demonstration and his rejection. The story avoids later details from chapter 122.',
    },
    60: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_60_(2011)',
      note: 'Episode 60 and chapters 125-126 show Killua’s electricity, Gon’s fist, admission, contract and the mansion’s order of entry. The full story waits for chapter 126.',
    },
    67: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_67_(2011)',
      note: 'Episode 67 and chapter 153 contain the actual trade, distraction, concealed accomplices, Levy theft and escape. Corrected from chapter 152, which only sets up the deal.',
    },
    69: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_69_(2011)',
      note: 'Chapter 160 contains recruitment and the jump comparison; episode 69 begins with the recruited team before the return to the pirates. No dodgeball result is included.',
    },
    71: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_71_(2011)',
      note: 'The match spans chapters 161-169 and episodes 69-71. Chapter 169 and episode 71 complete the team’s victory, so this retrospective waits until the result is known.',
    },
    72: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_72_(2011)',
      note: 'Chapters 170-173 and episode 72 show the delaying deal, pursuit with travel cards, escape to the real world and discovery that Battera has canceled the project. No lover explanation appears before chapter 174 / episode 73.',
    },
    73: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_73_(2011)',
      note: 'Episode 73 and chapter 174 show the team staying out beyond the limit and Battera explaining his lover’s death. Removed the location claim: the manga’s conversation occurs at a hotel, not necessarily the mansion.',
    },
  },
  'puhat': {
    60: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_60_(2011)',
      note: 'Episode 60 and chapter 125 show him seated behind Gon and Killua, explaining why rushing is unnecessary, approving Gon’s reasoning and introducing himself before the test.',
    },
    62: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_62_(2011)',
      note: 'Chapter 131 supplies joining the alliance; chapter 132 and episode 62 supply the Fortress / Angel’s Breath briefing. Removed the memorization quiz because the episode synopsis does not establish that anime scene.',
    },
    64: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_64_(2011)',
      note: 'Episode 64 and chapter 143 show the revelation of Countdown, Puhat recalling the contact and threat, his attempt to mediate outside the game, and his killing. The Bomber stays anonymous because his record has no anime reach.',
    },
  },
  'biscuit-krueger': {
    '62': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_62_(2011)',
      note: 'Episode 62 ends with the Gyo demonstration, introduction and forty years of Nen; chapter 137 contains this introduction. The opening avoids later acceptance, Wing or Blue Planet disclosures.',
    },
    '63': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_63_(2011)',
      note: 'Episode 63 and chapters 138-140 include Binolt’s defeat, the training agreement, shovel purchase and Shu exercise. Corrected from chapter 139 to 140 because the digging and Shu lesson occur later.',
    },
    '64': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_64_(2011)',
      note: 'Episode 64 and chapters 141-142 cover studying monster weaknesses, Ken against Ko and then Ryu. Chapter 142 is required for the full aura-distribution lesson.',
    },
    '66': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_66_(2011)',
      note: 'Episode 66 and chapters 149-151 show Killua’s return, collecting and the beginning of trading. Corrected from chapter 150 to 151 because trading begins there.',
    },
    '69': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_69_(2011)',
      note: 'Recruitment and sports victories occur in chapters 157-160; chapter 161 and episode 69 introduce the eight-player dodgeball challenge. The whole story waits for chapter 161.',
    },
    '71': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_71_(2011)',
      note: 'Chapters 164-169 and episodes 70-71 show her dress elimination, exposure of Killua’s injured hands during the timeout, and tending them after the team wins.',
    },
    '72': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_72_(2011)',
      note: 'Episode 72 and chapter 171 show Killua asking for her ability and Biscuit materializing her Nen beautician and explaining massage and recovery. The beautician remains unnamed because she has no filed record.',
    },
    '73': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_73_(2011)',
      note: 'Episode 73 and chapter 177 show separating an accomplice, letting him strike her, revealing her muscular form and winning with one punch. The accomplice is anonymous in both languages (#1032).',
    },
    '75': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_75_(2011)',
      note: 'Chapter 184 selects Blue Planet; chapter 185 and episode 75 show using it outside the game and the farewell before Gon and Killua travel. No identity at their destination is disclosed.',
    },
    '86': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_86_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 86 (2011), Chapter 201.',
    },
    '89': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_89_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 89 (2011), Chapter 209, Chapter 210.',
    },
    '148:350': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_350',
      note: 'Chapter 350: recruited, the suspicious elimination of threats, her anger at Kurapika, Killua’s advice used to flatter her, and Marayam hiring her.',
    },
    '148:375': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_375',
      note: 'Chapter 375: waking Hanzo, the all-nighter, the true form, the one-month promise, Vergei as her trainee, the three Nen boundaries, the one-way space and Marayam’s beast.',
    },
    '148:415': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_415',
      note: 'Chapter 415: the change in Saquelle’s aura, the two options and the treason charge, the Nen space, Sevanti’s powerless guards (Sevanti has no record), the one-time ability and the risks to Marayam’s beast, and the decision to hole up and call Vergei.',
    },
  },
  'binolt': {
    '63:chapter': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_138',
      note: 'Split by medium after verification: the chapter-only opening at 138 stops at capture and training. The episode-only opening at episode 63 / chapter 139 includes the release already completed by that episode, with Gon thanking Binolt. This avoids withholding the anime’s completed event or leaking manga chapter 139 at 138.',
    },
    '63:episode': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_63_(2011)',
      note: 'Split by medium after verification: the chapter-only opening at 138 stops at capture and training. The episode-only opening at episode 63 / chapter 139 includes the release already completed by that episode, with Gon thanking Binolt. This avoids withholding the anime’s completed event or leaking manga chapter 139 at 138.',
    },
    '64': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_139',
      note: 'Chapter 139 shows Gon stopping the final blow, thanking Binolt, Biscuit letting him go and Binolt promising to turn himself in. This chapter-only entry has episode 64 solely for ordering; anime release is included in the episode-63 opening.',
    },
  },
  'kosofftro': {
    62: {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_132',
      note: 'Chapter 132 and Kosofftro’s character page show the travel-card checkpoint, his introduction and request to memorize his name, and the recruits’ movement to the hideout. He is absent from the 2011 anime; this is chapter-only. No inferred death is authored.',
    },
  },
  'genthru': {
    65: {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_144',
      note: 'Chapters 142-144 show Countdown’s revelation, Jispa’s attack and reported death, Puhat’s killing and detonation after the card handover. His verified naming gate is chapter 144; the chronicle remains manga-only.',
    },
    67: {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_153',
      note: 'Chapter 153 shows the completed trade, Genthru’s false protest and his accomplices’ Risky Dice / Levy theft. Corrected from chapter 152, which only plans the trick. The accomplices stay anonymous.',
    },
    71: {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_170',
      note: 'Chapter 170 contains the threat after obtaining the beach card, the claimed killing of the original fifteen-person team, Gon’s challenge and Tsezguerra’s delaying deal. Manga-only naming restriction preserved.',
    },
    72: {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_173',
      note: 'Chapters 171-173 show harassment to replenish travel cards, the pursuit and following the Hunters to Battera’s mansion. The story avoids naming either accomplice.',
    },
    74: {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_181',
      note: 'Chapters 178-181 show Little Flower, Gon’s sacrificed hand, gasoline, pitfall, large rock and final punch. Chapter 181 completes the trap and defeat; no chapter-182 healing is pulled forward.',
    },
    75: {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_183',
      note: 'Chapter 182 heals the captured Bombers; chapter 183 shows the surviving exorcist touching Genthru, saying the disarming phrase and losing his Nen beast. The exorcist is anonymous (#1032).',
    },
  },
  'jispa': {
    65: {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_144',
      note: 'Chapters 131-132 show escort and instruction, chapter 143 shows the failed attack and explosion, and chapter 144 reports his death. The opening waits for his personal-name gate at 144 and remains manga-only.',
    },
  },
  'razor': {
    67: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_67_(2011)',
      note: 'Chapter 145 and episode 65 show expulsion of the boat intruders and destruction of their boat. The retrospective opening waits for the record’s verified anime personal-name gate at episode 67. It does not claim the expulsion happens in episode 67.',
    },
    71: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_71_(2011)',
      note: 'Chapters 161-169 and episodes 69-71 show Nen-created dodgeball players, the team’s victory and Razor’s account of Ging capturing and recruiting him. The completed story waits for chapter 169 / episode 71.',
    },
  },
  'jeitsari': {
    59: {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_121',
      note: 'Chapter 121 and Jeitsari’s character page establish the seven copies and consoles entrusted to the auction under a contract with his lawyer. The story omits the disputed calendar year and makes no claim about his current fate. Manga-only naming restriction preserved.',
    },
  },
  'jitonoda': {
    61: {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_129',
      note: 'Chapter 129 contains the named mayor’s assurances and the attendance figure. Corrected after verification: attendance falls to 60 percent of normal, not by 60 percent. The report is absent from both anime and his name is omitted in Viz; the existing manga-only record policy is preserved.',
    },
  },
  'dwun': {
    75: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_75_(2011)',
      note: 'Chapter 184 and episode 75 show the messy room, the final card and three-card case, and Ging changing his name for the game title. No source-only co-creator is named in this shared story.',
    },
  },
  'list': {
    75: {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_184',
      note: 'Chapter 184 introduces List, escorts Gon to Dwun, explains the eleven creators and title initials, then celebrates completion. His name is not proven in the anime, so the complete story remains chapter-only.',
    },
  },
  'eta': {
    75: {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_184',
      note: 'Chapters 127,182-184 and Eta’s character page establish her entrance explanation, final quiz and identification as Elena’s twin and a co-creator. The retrospective waits for her named record at chapter 184 and remains chapter-only.',
    },
  },
  'elena': {
    75: {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_184',
      note: 'Chapters 146,184 and Elena’s character page establish the exit attendant, Killua’s earlier departure, twin/co-creator identification and Gon choosing three cards. The retrospective waits for chapter 184 and remains chapter-only.',
    },
  },
  'neferpitou': {
    84: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_84_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 84 (2011), Chapter 198. Opening stops before Pokkle’s disposal and Kite’s encounter, which the anime has not shown at episode84.',
    },
    85: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_85_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 85 (2011), Chapter 198, Chapter 199.',
    },
    88: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_86_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 86 (2011), Episode 88 (2011), Chapter 204, Chapter 206.',
    },
    91: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_91_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 91 (2011), Chapter 213, Chapter 214.',
    },
    93: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_93_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 93 (2011), Chapter 216, Chapter 217.',
    },
    109: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_109_(2011)',
      note: 'Checked Chapter 259, Episode 109 (2011). Independent verifier correction: Corrected to explicit En monitoring and response to danger, without inferring same care as King or repositioning.',
    },
    111: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_111_(2011)',
      note: 'Checked Chapter 263, Chapter 264, Episode 111 (2011).',
    },
    112: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_112_(2011)',
      note: 'Checked Chapter 267, Chapter 268, Episode 112 (2011).',
    },
    116: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_116_(2011)',
      note: 'Checked Chapter 273, Chapter 274, Chapter 275, Episode 116 (2011).',
    },
    130: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_130_(2011)',
      note: 'Chapter 304 and Episode 130: false Komugi rescue call; Pitou admits Kite is dead and cannot be revived.',
    },
    131: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_131_(2011)',
      note: 'Chapters 305–307 and Episode 131: Pitou dies before Terpsichora’s stronger postmortem attack.',
    },
  },
  'baro': {
    '83:chapter': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_195',
      note: 'Read the MediaWiki API synopses: Chapter 195.',
    },
  },
  'yunju': {
    '79:episode': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_79_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 79 (2011).',
    },
    '79:chapter': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_192',
      note: 'Read the MediaWiki API synopses: Chapter 192, Chapter 193.',
    },
    '82:episode': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_82_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 82 (2011).',
    },
  },
  'rammot': {
    '84': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_82_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 82 (2011), Episode 83 (2011), Episode 84 (2011), Chapter 194, Chapter 197, Chapter 198.',
    },
    '79:episode': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_79_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 79 (2011).',
    },
    '79:chapter': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_191',
      note: 'Read the MediaWiki API synopses: Chapter 191, Chapter 192. Separate opening from the earlier anime raid; chapter 192 is his manga naming gate.',
    },
    '81:episode': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_81_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 81 (2011).',
    },
    '94': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_94_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 94 (2011), Chapter 219.',
    },
  },
  'hagya': {
    '106:chapter': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_192',
      note: 'Read the MediaWiki API synopses: Chapter 192.',
    },
    '107:chapter': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_214',
      note: 'Read Chapter214. Episode107 is ordering only: the anime equivalent91 precedes the anime naming gate106; the manga opening already uses ordering number106.',
    },
    '106:episode': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_106_(2011)',
      note: 'Anime-only opening at the verified episode 106 naming gate; the earlier manga opening belongs to phase 1. The church confrontation begins by episode 106; no borrowed surfing ability or outcome is revealed here.',
    },
    '107:episode': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_107_(2011)',
      note: 'Checked Chapter 253, Chapter 254, Episode 107 (2011). Independent verification: split by medium to retain the earlier manga departure at ordering episode 107/chapter 214; anime battle 107/chapter 254, manga battle ordering 108/chapter 254.',
    },
    '108:chapter': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_107_(2011)',
      note: 'Checked Chapter 253, Chapter 254, Episode 107 (2011). Independent verification: split by medium to retain the earlier manga departure at ordering episode 107/chapter 214; anime battle 107/chapter 254, manga battle ordering 108/chapter 254.',
    },
  },
  'pike': {
    '80:chapter': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_190',
      note: 'Read the MediaWiki API synopses: Chapter 190. Integration correction: no Zazan marker because her episode gate is 84, after this entry’s ordering coordinate. The commander remains unnamed in the prose.',
    },
    '97:chapter': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_228',
      note: 'Manga-only subject: the name Pike is not established in the anime.',
    },
  },
  'zazan': {
    '84:chapter': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_189',
      note: 'Read the MediaWiki API synopses: Chapter 189.',
    },
    '84:episode': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_80_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 80 (2011), Episode 84 (2011). Recap delayed until Zazan’s anime naming gate; the manga has its own earlier opening.',
    },
    '91': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_91_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 91 (2011), Chapter 214.',
    },
    '96': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_96_(2011)',
      note: 'Checked Chapter 224, Episode 96 (2011).',
    },
    '97': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_97_(2011)',
      note: 'Checked Chapter 228, Chapter 229, Episode 97 (2011).',
    },
  },
  'cheetu': {
    79: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_79_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 79 (2011), Chapter 192.',
    },
    93: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_92_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 92 (2011), Episode 93 (2011), Chapter 216, Chapter 217, Chapter 218.',
    },
    95: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_94_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 94 (2011), Episode 95 (2011), Chapter 220, Chapter 221.',
    },
    104: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_104_(2011)',
      note: 'Checked Chapter 244, Chapter 245, Chapter 246, Chapter 247, Chapter 248, Episode 104 (2011).',
    },
    117: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_117_(2011)',
      note: 'Checked Chapter 278, Episode 117 (2011).',
    },
  },
  'peggy': {
    '79:chapter': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_189',
      note: 'Read the MediaWiki API synopses: Chapter 189.',
    },
    '91:chapter': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_213',
      note: 'Read the MediaWiki API synopses: Chapter 213.',
    },
  },
  'balda': {
    80: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_80_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 80 (2011), Chapter 190. Opening death story; Pike and Zazan remain unnamed because their episode gates are later or source-restricted.',
    },
  },
  'pekuba': {
    '79:episode': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_79_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 79 (2011).',
    },
    '80:episode': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_80_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 80 (2011).',
    },
  },
  'reina': {
    80: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_77_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 77 (2011), Episode 80 (2011), Chapter 187, Chapter 189. Reina’s opening is a recap delayed to her naming gate. The unnamed commander is not linked before Colt’s gate.',
    },
    136: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_136_(2011)',
      note: 'Chapter315 and Episode136 establish human identity of Shidore at reunion. No earlier ant identity disclosure; mother not named across media.',
    },
  },
  'haruna': {
    '77:episode': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_77_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 77 (2011).',
    },
    '78:episode': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_78_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 78 (2011).',
    },
    '136:episode': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_136_(2011)',
      note: 'Episode136 reunion. Haruna’s record is anime-only; Chapter315 orders adapted scene but does not authorize manga visibility.',
    },
  },
  'kurt': {
    '77:episode': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_77_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 77 (2011).',
    },
    '92:episode': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_92_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 92 (2011).',
    },
  },
  'wong': {
    '77:episode': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_77_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 77 (2011).',
    },
  },
  'podungo-lapoy': {
    77: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_77_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 77 (2011), Chapter 186. The anime identifies Podungo among the absent surveyors; no physical self-introduction is claimed there. Independent verifier correction: narrowed to introductions and biological research supported by both Chapter 186 and Episode 77; omitted the manga-only night survey and observations of animal skills.',
    },
    80: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_80_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 80 (2011), Chapter 190.',
    },
  },
  'lin-koshi': {
    77: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_77_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 77 (2011), Chapter 186. The anime names Lin among the two absent surveyors; this paragraph does not claim he personally introduces himself in the anime. Independent verifier correction: narrowed to introductions and biological research supported by both Chapter 186 and Episode 77; omitted the manga-only night survey and observations of animal skills.',
    },
  },
  'stick-dinner': {
    77: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_77_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 77 (2011), Chapter 186. Independent verifier correction: narrowed to introductions and biological research supported by both Chapter 186 and Episode 77; omitted the manga-only night survey and observations of animal skills.',
    },
    80: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_80_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 80 (2011), Chapter 190.',
    },
  },
  'monta-yuras': {
    77: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_77_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 77 (2011), Chapter 186. Independent verifier correction: narrowed to introductions and biological research supported by both Chapter 186 and Episode 77; omitted the manga-only night survey and observations of animal skills.',
    },
  },
  'banana-kavaro': {
    77: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_77_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 77 (2011), Chapter 186. Independent verifier correction: narrowed to introductions and biological research supported by both Chapter 186 and Episode 77; omitted the manga-only night survey and observations of animal skills.',
    },
  },
  'spinner-clow': {
    77: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_77_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 77 (2011), Chapter 186. Independent verifier correction: narrowed to introductions and biological research supported by both Chapter 186 and Episode 77; omitted the manga-only night survey and observations of animal skills.',
    },
    92: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_92_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 92 (2011), Chapter 216.',
    },
  },
  'colt': {
    '92:chapter': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_213',
      note: 'Read the MediaWiki API synopses: Chapter 213, Chapter 214.',
    },
    '92:episode': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_92_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 92 (2011).',
    },
    '93:chapter': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_215',
      note: 'Read the MediaWiki API synopses: Chapter 215. Chapter215 continuation. Episode93 is ordering only, not an anime date: the anime92 source-specific opening contains this entire scene. The separate manga opening preserves the earlier naming gate214.',
    },
    '136': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_136_(2011)',
      note: 'Chapter316 and Episode136: Colt calls Morel about child saying name is Kite. No later explanation of rebirth mechanics.',
    },
  },
  'meruem': {
    92: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_91_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 91 (2011), Episode 92 (2011), Chapter 213, Chapter 215.',
    },
    93: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_93_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 93 (2011), Chapter 216, Chapter 217.',
    },
    103: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_103_(2011)',
      note: 'Checked Chapter 243, Chapter 244, Chapter 245, Episode 103 (2011).',
    },
    105: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_105_(2011)',
      note: 'Checked Chapter 249, Episode 105 (2011).',
    },
    108: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_108_(2011)',
      note: 'Checked Chapter 257, Chapter 258, Episode 108 (2011). Independent verifier correction: Corrected to important guest; protection promise is not asserted before Chapter 259/Episode 109.',
    },
    114: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_114_(2011)',
      note: 'Authoring correction: checked Chapter 267, Chapter 268, Chapter 271, Episode 114 (2011). Anime/chapter order differs here.',
    },
    122: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_122_(2011)',
      note: 'Checked Chapter 287, Chapter 290, Episode 122 (2011).',
    },
    126: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_126_(2011)',
      note: 'Checked Chapter 296, Chapter 297, Chapter 298, Episode 126 (2011).',
    },
    128: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_128_(2011)',
      note: 'Chapter 299 and Episode 128 complete feeding and Meruem giving guards his name; rescue begins Episode 127.',
    },
    132: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_132_(2011)',
      note: 'Chapters 301–308 and Episode 132: amnesia, inherited abilities, return and capture of Knuckle/Meleoron.',
    },
    134: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_134_(2011)',
      note: 'Chapters 312–313 and Episode 134: Welfin names Komugi, memories return, Meruem frees him.',
    },
    135: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_135_(2011)',
      note: 'Chapters 314,317–318 and Episode 135: Palm agreement, reunion, contagious poison warning, final games and death.',
    },
  },
  'dr-lee': {
    '92:chapter': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_215',
      note: 'Read the MediaWiki API synopses: Chapter 215.',
    },
  },
  'baital': {
    '88:chapter': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_205',
      note: 'Read the MediaWiki API synopses: Chapter 205.',
    },
  },
  'gyro': {
    '80': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_80_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 80 (2011), Chapter 204.',
    },
    '78:episode': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_78_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 78 (2011).',
    },
    '78:chapter': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_203',
      note: 'Read the MediaWiki API synopses: Chapter 203. Gyro is unanchored78/203. The manga-only rebirth is not disclosed in the anime opening.',
    },
  },
  'menthuthuyoupi': {
    86: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_86_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 86 (2011), Chapter 202.',
    },
    88: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_88_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 88 (2011), Chapter 206.',
    },
    91: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_91_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 91 (2011), Chapter 213.',
    },
    114: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_114_(2011)',
      note: 'Checked Chapter 266, Chapter 267, Chapter 269, Chapter 272, Episode 114 (2011).',
    },
    117: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_117_(2011)',
      note: 'Checked Chapter 278, Episode 117 (2011).',
    },
    121: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_121_(2011)',
      note: 'Checked Chapter 287, Chapter 288, Chapter 289, Episode 121 (2011).',
    },
    128: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_128_(2011)',
      note: 'Chapter 299 and Episode 128 finish offering cells; rescue begins Episode 127.',
    },
    133: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_133_(2011)',
      note: 'Chapters308–310 and Episode133: agreement to hide Komugi, messenger, nosebleed and corpse. Corrected during authoring: removed poison cause because Chapter311/Episode134 explain it later.',
    },
  },
  'shaiapouf': {
    86: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_86_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 86 (2011), Chapter 202.',
    },
    91: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_91_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 91 (2011), Chapter 213.',
    },
    93: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_93_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 93 (2011), Chapter 216, Chapter 217. Independent verifier correction: shared explanation uses king as a title, omitting inheritance and personal connections not explicit in the episode synopsis.',
    },
    108: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_108_(2011)',
      note: 'Checked Chapter 255, Chapter 256, Chapter 257, Chapter 258, Episode 108 (2011).',
    },
    109: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_109_(2011)',
      note: 'Checked Chapter 259, Chapter 260, Episode 109 (2011).',
    },
    114: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_114_(2011)',
      note: 'Authoring correction: checked Chapter 273, Episode 114 (2011). Anime/chapter order differs here.',
    },
    120: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_120_(2011)',
      note: 'Checked Chapter 283, Chapter 284, Episode 120 (2011). Independent verifier/root source correction: Shared Chapter 284/Episode 120 story omits the cocoon-core explanation revealed at Chapter 286.',
    },
    128: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_128_(2011)',
      note: 'Chapters 299,301 and Episode 128: cell sacrifice, amnesia discovery and plan to kill Komugi.',
    },
    130: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_130_(2011)',
      note: 'Chapters 303–304 and Episode 130: electrical injury, removal of Gungi objects, false call using transformed voice.',
    },
    135: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_135_(2011)',
      note: 'Chapters 311–314 and Episode 135: poison symptoms, failed concealment, corpse shown. Episode 134 has revelation but not corpse.',
    },
  },
  'shoot-mcmahon': {
    86: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_86_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 86 (2011), Chapter 200.',
    },
    88: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_88_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 88 (2011), Chapter 205.',
    },
    91: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_90_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 90 (2011), Episode 91 (2011), Chapter 212, Chapter 214.',
    },
    95: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_95_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 95 (2011), Chapter 222.',
    },
    114: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_114_(2011)',
      note: 'Checked Chapter 266, Chapter 269, Chapter 272, Episode 114 (2011).',
    },
    136: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_136_(2011)',
      note: 'Chapter316 and Episode136 show injured Shoot hospitalized with Meleoron attending. No claimed recovery.',
    },
  },
  'knuckle-bine': {
    86: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_86_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 86 (2011), Chapter 200.',
    },
    87: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_87_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 87 (2011), Chapter 203. Independent verifier correction: final sentence narrowed to the repeated challenges supported by both endpoint summaries; anti-extermination explanation not asserted in the shared story.',
    },
    89: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_89_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 89 (2011), Chapter 207, Chapter 208, Chapter 209.',
    },
    91: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_90_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 90 (2011), Episode 91 (2011), Chapter 210, Chapter 211, Chapter 214.',
    },
    95: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_94_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 94 (2011), Episode 95 (2011), Chapter 220, Chapter 221.',
    },
    112: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_112_(2011)',
      note: 'Authoring correction: checked Chapter 267, Chapter 268, Episode 112 (2011). Anime/chapter order differs here.',
    },
    115: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_115_(2011)',
      note: 'Checked Chapter 272, Chapter 273, Episode 115 (2011). Independent verifier/root source correction: Drawing Youpi away and the pursuit are in Chapter 276, not 273; anime Episode 115 remains correct.',
    },
    118: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_118_(2011)',
      note: 'Checked Chapter 280, Episode 118 (2011).',
    },
    121: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_121_(2011)',
      note: 'Checked Chapter 288, Chapter 289, Episode 121 (2011).',
    },
    128: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_128_(2011)',
      note: 'Chapters300–301 and Episode128: decision to stay, refused Hakoware and invisible punch on Pouf clone.',
    },
    132: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_132_(2011)',
      note: 'Chapter308 and Episode132: withdrawal considered, En detection, both captured alive.',
    },
    136: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_136_(2011)',
      note: 'Chapter316 and Episode136: hospital conversation and doctor’s warning, no recovery.',
    },
  },
  'palm-siberia': {
    86: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_86_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 86 (2011), Chapter 200.',
    },
    88: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_88_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 88 (2011), Chapter 205.',
    },
    94: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_94_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 94 (2011), Chapter 218, Chapter 220.',
    },
    106: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_106_(2011)',
      note: 'Checked Chapter 250, Chapter 251, Chapter 252, Episode 106 (2011).',
    },
    107: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_107_(2011)',
      note: 'Checked Chapter 254, Episode 107 (2011).',
    },
    124: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_124_(2011)',
      note: 'Checked Chapter 293, Chapter 294, Episode 124 (2011).',
    },
    130: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_130_(2011)',
      note: 'Chapters 301–304 and Episode130: tracking Pouf’s core, warning of King’s survival and three-target explanation.',
    },
    133: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_133_(2011)',
      note: 'Chapters305,308–311 and Episode133: Komugi custody, underground refuge, crate and Palm’s forecast. Does not reveal poison mechanism early.',
    },
    135: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_135_(2011)',
      note: 'Chapter314 and Episode135: Palm’s resistance, Meruem bowing, permission conditional on observation.',
    },
  },
  'knov': {
    86: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_85_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 85 (2011), Episode 86 (2011), Chapter 199, Chapter 200.',
    },
    88: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_88_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 88 (2011), Chapter 205.',
    },
    94: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_94_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 94 (2011), Chapter 220.',
    },
    106: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_106_(2011)',
      note: 'Checked Chapter 250, Chapter 251, Chapter 252, Episode 106 (2011).',
    },
    121: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_121_(2011)',
      note: 'Checked Chapter 286, Chapter 289, Episode 121 (2011). Independent verifier/root source correction: Knov return, extraction and Palm question are Chapter 290, not 289; anime Episode 121 includes them.',
    },
    136: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_136_(2011)',
      note: 'Chapter316 and Episode136: no patient transfer, specialists brought in, Knov’s offer and Killua departure.',
    },
    140: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_140_(2011)',
      note: 'Chapter 325; Episode 140 (2011). Chapter 325 and episode 140.',
    },
    148: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_148_(2011)',
      note: 'Chapter 339; Episode 148 (2011). Chapter 339 and episode 148.',
    },
  },
  'morel-mackernasey': {
    86: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_85_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 85 (2011), Episode 86 (2011), Chapter 199. Recap delayed to Morel’s anime naming gate86; Knov remains unnamed before his manga gate200.',
    },
    88: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_88_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 88 (2011), Chapter 205.',
    },
    92: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_92_(2011)',
      note: 'Read the MediaWiki API synopses: Episode 92 (2011), Chapter 215. Independent verifier correction: shared promise narrowed to non-human-eating condition and protection of Colt; lifetime and both-beneficiary scope omitted because episode synopsis compresses them.',
    },
    95: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_95_(2011)',
      note: 'Checked Chapter 223, Episode 95 (2011).',
    },
    104: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_104_(2011)',
      note: 'Checked Chapter 244, Chapter 245, Chapter 246, Chapter 247, Chapter 248, Episode 104 (2011).',
    },
    107: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_107_(2011)',
      note: 'Checked Chapter 253, Chapter 254, Episode 107 (2011).',
    },
    113: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_113_(2011)',
      note: 'Checked Chapter 270, Episode 113 (2011).',
    },
    120: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_120_(2011)',
      note: 'Checked Chapter 283, Chapter 284, Chapter 285, Episode 120 (2011).',
    },
    121: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_121_(2011)',
      note: 'Checked Chapter 288, Chapter 289, Episode 121 (2011). Independent verifier/root source correction: Knov extraction completes in Chapter 290, not 289; anime Episode 121 includes it.',
    },
    136: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_136_(2011)',
      note: 'Chapter316 and Episode136 complete Colt call. Report-confidence exchange is Episode135. No Beans name used before filing.',
    },
    140: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_140_(2011)',
      note: 'Chapter 325; Episode 140 (2011). Chapter 325 and episode 140.',
    },
    148: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_148_(2011)',
      note: 'Chapter 339; Episode 148 (2011). Chapter 339 and episode 148.',
    },
  },
  'bizeff': {
    '135:chapter': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_250',
      note: 'Checked Chapter 250.',
    },
    '136': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_136_(2011)',
      note: 'Chapter315 and Episode136: Bizeff survives, drives caravan toward Meteor City, change in outlook.',
    },
    '135:episode': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_135_(2011)',
      note: 'Anime-only opening at verified naming Episode135; Chapter250 is record’s ordering coordinate, not evidence for news. Episode135 reports Bizeff missing after palace destruction.',
    },
  },
  'bloster': {
    104: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_104_(2011)',
      note: 'Checked Chapter 246, Episode 104 (2011).',
    },
    119: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_119_(2011)',
      note: 'Checked Chapter 279, Chapter 282, Chapter 283, Episode 119 (2011).',
    },
    136: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_136_(2011)',
      note: 'Chapter315 and Episode136: reunion reveals Shidore is Reina, Bloster credits Ikalgo and receives invitation. Mother unnamed here because Haruna anime-only.',
    },
  },
  'welfin': {
    104: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_104_(2011)',
      note: 'Checked Chapter 246, Episode 104 (2011).',
    },
    110: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_110_(2011)',
      note: 'Checked Chapter 261, Episode 110 (2011).',
    },
    115: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_115_(2011)',
      note: 'Checked Chapter 269, Chapter 271, Chapter 273, Episode 115 (2011).',
    },
    123: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_123_(2011)',
      note: 'Checked Chapter 295, Chapter 296, Episode 123 (2011).',
    },
    133: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_133_(2011)',
      note: 'Chapters309–310 and Episode133: messenger agreement, release of women, Youpi confrontation. No claim Welfin killed Youpi.',
    },
    134: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_134_(2011)',
      note: 'Chapters312–313 and Episode134: fear-induced change, Komugi trigger, release and declaration for Gyro.',
    },
    136: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_136_(2011)',
      note: 'Chapter315 and Episode136: departure for Meteor City and hope of Gyro there, not confirmed destination of Gyro.',
    },
  },
  'komugi': {
    103: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_103_(2011)',
      note: 'Checked Chapter 244, Chapter 245, Chapter 257, Episode 103 (2011).',
    },
    108: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_108_(2011)',
      note: 'Chapter 257 has Nen and the exchange of names; chapter 258 adds the bird rescue. All occur by episode 108. Corrected the combined story’s chapter to 258.',
    },
    105: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_105_(2011)',
      note: 'Episode 105 and Chapter 249 show the wager, the King’s apology and Komugi refusing to play until he receives treatment. The manga recap opens at Chapter 257, behind her personal naming gate; the anime opens at Episode 105. Komugi’s unanchored record prevents this delayed recap from becoming a conversion anchor.',
    },
    112: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_112_(2011)',
      note: 'Checked Chapter 267, Chapter 268, Episode 112 (2011).',
    },
    127: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_127_(2011)',
      note: 'Chapter300 and Episode127: awakening and hostage arrangement after surgery.',
    },
    135: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_135_(2011)',
      note: 'Chapters314,317–318 and Episode135: reunion, name exchange, poison warning, decision to stay and last moments.',
    },
  },
  'ikalgo': {
    '107': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_107_(2011)',
      note: 'Checked Chapter 255, Episode 107 (2011).',
    },
    '102:chapter': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_241',
      note: 'Checked Chapter 241.',
    },
    '101:episode': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_101_(2011)',
      note: 'Episode 101 ends with the rescue; Chapter 241 has Ikalgo carrying Killua. Separate medium entries avoid combining the anime rescue with the earlier shared opening at episode 101.',
    },
    '101:chapter': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_238',
      note: 'Manga opening at chapter 238; anime combines this rescue from the water and the later rescue of Killua in episode 101.',
    },
    '115': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_115_(2011)',
      note: 'Checked Chapter 271, Chapter 273, Episode 115 (2011).',
    },
    '119': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_119_(2011)',
      note: 'Checked Chapter 279, Chapter 282, Chapter 283, Episode 119 (2011).',
    },
    '123': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_123_(2011)',
      note: 'Checked Chapter 295, Chapter 296, Episode 123 (2011).',
    },
    '133': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_133_(2011)',
      note: 'Chapter309 and Episode133: underground plan, messenger and recognition of human-life comrade.',
    },
    '135': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_135_(2011)',
      note: 'Chapter316 and Episode135: Palm tells Ikalgo it is over after observing final meeting; episode chronology differs.',
    },
  },
  'remora': {
    '101:chapter': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_238',
      note: 'Checked Chapter 238.',
    },
  },
  'flutter': {
    100: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_100_(2011)',
      note: 'Checked Chapter 235, Chapter 236, Episode 100 (2011). #2157: the dragonflies, first shown in Chapter 237, are left out of this story.',
    },
    104: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_104_(2011)',
      note: 'Checked Chapter 246, Chapter 248, Episode 104 (2011).',
    },
  },
  'meleoron': {
    98: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_98_(2011)',
      note: 'Checked Chapter 231, Chapter 232, Chapter 233, Chapter 241, Episode 98 (2011). Independent verifier correction: Opening motive narrowed to observable concealed watching.',
    },
    102: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_102_(2011)',
      note: 'Checked Chapter 241, Chapter 242, Episode 102 (2011). Independent verifier correction: Shared text keeps foster father unnamed because Peggy is a manga-only record.',
    },
    108: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_108_(2011)',
      note: 'Checked Chapter 256, Episode 108 (2011).',
    },
    112: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_112_(2011)',
      note: 'Checked Chapter 267, Episode 112 (2011).',
    },
    118: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_118_(2011)',
      note: 'Checked Chapter 280, Episode 118 (2011).',
    },
    132: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_132_(2011)',
      note: 'Chapters301,308 and Episode132: invisible attack precedes capture, no God’s Accomplice escape succeeds.',
    },
    136: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_136_(2011)',
      note: 'Chapter316 and Episode136 show Meleoron beside Shoot; paragraph does not invent dialogue or recovery.',
    },
  },
  'bihorn': {
    '97:chapter': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_227',
      note: 'Checked Chapter 227.',
    },
  },
  'pell': {
    '96:episode': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_96_(2011)',
      note: 'Authoring correction: episode 96 includes the capture and autopilot deaths. Combined into one anime opening; manga Pell remains unnamed and has no chronicle.',
    },
  },
  'tsukuma': {
    '96:chapter': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_224',
      note: 'Checked Chapter 224.',
    },
  },
  'taragetter': {
    '110:chapter': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_261',
      note: 'Checked Chapter 251, Chapter 261.',
    },
  },
  'ming-jol-ik': {
    135: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_135_(2011)',
      note: 'Chapter315 and Episode135: news corpse is double; real leader’s thirty-year rural retirement, reading shown. No quotation from book.',
    },
  },
  'hishita': {
    143: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_143_(2011)',
      note: 'Chapter 329; Episode 143 (2011). Chapter 329 and episode 143; same gate as his named appearance.',
    },
  },
  'amane': {
    140: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_140_(2011)',
      note: 'Chapter 324; Episode 140 (2011). Chapter 324 and episode 140; escort only, no later confrontation.',
    },
    142: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_142_(2011)',
      note: 'Chapter 328; Episode 142 (2011). Chapter 328 and episode 142.',
    },
    148: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_148_(2011)',
      note: 'Chapter 339; Episode 148 (2011). Chapter 339 and episode 148.',
    },
  },
  'tsubone': {
    140: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_140_(2011)',
      note: 'Chapter 324; Episode 140 (2011). Chapter 324 and episode 140 escort and nail; Amane opens at the same gate.',
    },
    142: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_142_(2011)',
      note: 'Chapter 328; Episode 142 (2011). Chapter 328 and episode 142; vehicle ability only when shown.',
    },
    143: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_143_(2011)',
      note: 'Chapter 330; Episode 143 (2011). Chapters 329–330 and episode 143; no Nanika name before her manga gate.',
    },
  },
  'muna': {
    139: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_139_(2011)',
      note: 'Chapter 323; Episode 139 (2011). Chapter 323 / episode 139 flashback; no unsupported claim about an on-panel death.',
    },
  },
  'yasuha': {
    139: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_139_(2011)',
      note: 'Chapter 323; Episode 139 (2011). Chapter 322 / episode 138 event, held to Yasuha’s chapter 323 / episode 139 naming gates; wealth amount omitted because media differ.',
    },
  },
  'kasuga': {
    138: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_138_(2011)',
      note: 'Chapter 322; Episode 138 (2011). Chapter 322 and episode 138; avoids chapter 323’s wider death investigation.',
    },
  },
  'mitsuba': {
    138: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_138_(2011)',
      note: 'Chapter 322; Episode 138 (2011). Chapter 322 and episode 138; no name for the unfiled mother or second victim.',
    },
  },
  'nanika': {
    139: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_139_(2011)',
      note: 'Chapter 332; Episode 139 (2011). Episode 139 explains the distinction and touch rule; manga held to Nanika’s chapter 332 positive naming.',
    },
    145: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_145_(2011)',
      note: 'Chapter 333; Episode 145 (2011). Chapter 333 and episode 145; treatment scene rather than later election arrival.',
    },
    146: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_146_(2011)',
      note: 'Chapter 336; Episode 146 (2011). Chapter 336 and episode 146.',
    },
  },
  'alluka-zoldyck': {
    138: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_138_(2011)',
      note: 'Chapter 321; Episode 138 (2011). Chapter 321 / episode 138; keeps reunion and later rules out of the opening.',
    },
    139: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_139_(2011)',
      note: 'Chapter 324; Episode 139 (2011). Chapters 323–324 and episode 139; Nanika unnamed because her manga record opens later.',
    },
    146: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_146_(2011)',
      note: 'Chapter 336; Episode 146 (2011). Chapter 336 and episode 146.',
    },
    147: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_147_(2011)',
      note: 'Chapter 338; Episode 147 (2011). Chapter 338 and episode 147.',
    },
  },
  'teradein-neutral': {
    141: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_141_(2011)',
      note: 'Chapter 326; Episode 141 (2011). Chapter 326 / episode 141 candidate broadcast; earlier vote totals from chapter 320 / episode 137. Naming floor retained.',
    },
    142: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_142_(2011)',
      note: 'Chapter 328; Episode 142 (2011). Chapter 328 and episode 142.',
    },
    143: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_143_(2011)',
      note: 'Chapter 330; Episode 143 (2011). Chapters 329–330 and episode 143; confirms Teradein’s killer only.',
    },
  },
  'sanbica-norton': {
    141: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_141_(2011)',
      note: 'Chapter 326; Episode 141 (2011). Chapter 326 / episode 141 candidate broadcast; earlier vote totals from chapter 320 / episode 137. Naming floor retained.',
    },
  },
  'loupe-highland': {
    141: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_141_(2011)',
      note: 'Chapter 326; Episode 141 (2011). Chapter 326 / episode 141 candidate broadcast; earlier vote totals from chapter 320 / episode 137. Naming floor retained.',
    },
    142: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_142_(2011)',
      note: 'Chapter 328; Episode 142 (2011). Chapter 328 and episode 142.',
    },
    143: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_143_(2011)',
      note: 'Chapter 329; Episode 143 (2011). Chapter 329 and episode 143; Loupe survives and is eliminated from the election.',
    },
  },
  'linne-horsdoeuvre': {
    141: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_141_(2011)',
      note: 'Chapter 326; Episode 141 (2011). Chapter 326 / episode 141 candidate broadcast; earlier vote totals from chapter 320 / episode 137. Naming floor retained.',
    },
  },
  'ickshonpe-katocha': {
    '141': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_141_(2011)',
      note: 'Chapter 326; Episode 141 (2011). Chapter 326 / episode 141 candidate broadcast; earlier vote totals from chapter 320 / episode 137. Naming floor retained.',
    },
    '144:chapter': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_331',
      note: 'Independent verification correction: the trade is cited by Ickshonpe’s biography to Chapter 331; Episode 144 instead shows a cue-card speech. Manga-only; episode orders the entry.',
    },
  },
  'cutie-beauty': {
    141: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_141_(2011)',
      note: 'Chapter 326; Episode 141 (2011). Chapter 326 / episode 141 candidate broadcast; earlier vote totals from chapter 320 / episode 137. Naming floor retained.',
    },
    143: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_143_(2011)',
      note: 'Chapter 329; Episode 143 (2011). Chapter 329 / episode 143 and Cutie Beauty’s election biography; only her stated endorsement.',
    },
  },
  'bushidora-ambitious': {
    141: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_141_(2011)',
      note: 'Chapter 326; Episode 141 (2011). Chapter 326 / episode 141 candidate broadcast; earlier vote totals from chapter 320 / episode 137. Naming floor retained.',
    },
    142: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_142_(2011)',
      note: 'Chapter 328; Episode 142 (2011). Chapter 328 and episode 142; no later outcome.',
    },
    143: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_143_(2011)',
      note: 'Chapter 329; Episode 143 (2011). Chapter 329 and episode 143; death reported, killer not inferred.',
    },
  },
  'saiyu': {
    '137': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_137_(2011)',
      note: 'Chapter 321; Episode 137 (2011). Chapter 319 / episode 137 scene, held to chapter 321 naming.',
    },
    '148:349': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_349',
      note: 'Chapters 348–349: the hidden camera and the traitor found (348), Saiyu’s relief about his ability, the escape attempts expected and the secret watch with arrest before landing (349).',
    },
  },
  'saccho-kobayakawa': {
    137: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_137_(2011)',
      note: 'Chapter 326; Episode 137 (2011). Chapter 319 / episode 137 scene, held to chapter 326 naming; no premature candidate names.',
    },
  },
  'pyon': {
    137: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_137_(2011)',
      note: 'Chapter 320; Episode 137 (2011). Chapter 320 and episode 137.',
    },
    144: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_144_(2011)',
      note: 'Chapter 332; Episode 144 (2011). Chapters 331–332 and episode 144.',
    },
  },
  'pariston-hill': {
    '137': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_137_(2011)',
      note: 'Chapter 321; Episode 137 (2011). Chapters 319–320 / episode 137; held to chapter 321 positive naming.',
    },
    '138': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_138_(2011)',
      note: 'Chapter 321; Episode 138 (2011). Chapter 321 and episode 138; no claim that confiscated Hunters lose voting rights.',
    },
    '145': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_145_(2011)',
      note: 'Chapter 334; Episode 145 (2011). Chapter 334 and episode 145; his explanation is attributed, not presented as omniscient fact.',
    },
    '146': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_146_(2011)',
      note: 'Chapter 335; Episode 146 (2011). Chapter 335 and episode 146.',
    },
    '148:345': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_345',
      note: 'Chapters 340–345: among Beyond’s followers (340), Ging’s analysis and Pariston’s admission (343), his calling himself number two and Ging taking it (343), and the first time he hates anyone (345).',
    },
    '148:347': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_347',
      note: 'Chapter 347: the escape, Ging’s imitation of Leorio’s technique, the staging exposed, the challenge to come himself, the congratulations and Pariston declining to lead.',
    },
  },
  'mizaistom-nana': {
    '137': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_137_(2011)',
      note: 'Chapter 326; Episode 137 (2011). Chapter 319 / episode 137 scene, held to his chapter 326 naming gate.',
    },
    '144': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_144_(2011)',
      note: 'Chapter 332; Episode 144 (2011). Chapter 332 and episode 144.',
    },
    '148:343': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_343',
      note: 'Chapter 343: the search, the three men stopped by the card (named Cross Game in the notes, not in the story), Kurapika’s refusal, the Scarlet Eyes offer and the picture.',
    },
    '148:349': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_349',
      note: 'Chapter 349: the recording with Beyond, Kurapika confirming he told the truth, Pariston behind Saiyu, the secret watch and arrest before arrival, the expected criticism, and the six princes hiring bodyguards.',
    },
    '148:380': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_380',
      note: 'Chapter 380: the meeting with the officials, desire and the succession contest, human sacrifice, the redistribution of soldiers, Illumi and the Troupe, and Fugetsu in the interrogation room.',
    },
    '148:383': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_383',
      note: 'Chapters 381 and 383: the interrogation, the escort and the call to Melody (381); the Hunter code revealed and the hidden message, “Assist Princes escape fully” in the Viz translation (383).',
    },
    '148:410': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_410',
      note: 'Chapter 410: the three waiting with hands up, the command centre, Mizaistom’s two requests, the bioweapon basis and the letter being written, the hostages and the half-truths, and Botobai’s question about Benjamin looking pale.',
    },
  },
  'kanzai': {
    137: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_137_(2011)',
      note: 'Chapter 320; Episode 137 (2011). Chapter 320 and episode 137.',
    },
  },
  'ginta': {
    137: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_137_(2011)',
      note: 'Chapter 320; Episode 137 (2011). Chapters 319–320 and episode 137.',
    },
  },
  'gel': {
    137: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_137_(2011)',
      note: 'Chapter 321; Episode 137 (2011). The scene is chapter 319 / episode 137; chapter 321 is her existing positive naming gate.',
    },
  },
  'cluck': {
    '137:episode': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_137_(2011)',
      note: 'Chapter 320; Episode 137 (2011). The record opens in both media at 320 (#1443); this story alone is episode-only. Episode 137 shows the objection and distribution; chapter is ordering only.',
    },
  },
  'cheadle-yorkshire': {
    '137': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_137_(2011)',
      note: 'Chapter 319; Episode 137 (2011). Chapter 319 and episode 137; only the proposal, not the full rules read in chapter 320.',
    },
    '144': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_144_(2011)',
      note: 'Chapter 332; Episode 144 (2011). Chapters 331–332 and episode 144.',
    },
    '146': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_146_(2011)',
      note: 'Chapter 335; Episode 146 (2011). Chapter 335 and episode 146; does not claim the chapter 340 formal presidency.',
    },
    '148:341': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_341',
      note: 'Chapters 340–341: the resignations and the V5 assignment to hunt Beyond (340), the second DVD, Cheadle accepting with no other Hunters, and Beyond’s appearance (341). Her later change of plan at 342 is left out.',
    },
    '148:346': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_346',
      note: 'Chapter 346: Cheadle and Leorio greet Kurapika and Mizaistom; V5 now V6 with Kakin; the Five Threats ranked above the Chimera Ants; the objective; each member’s role.',
    },
    '148:404': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_404',
      note: 'Chapter 404: the five assistants including Leorio, the possible head injury, the CHEM-7 panel and the CT scan, the question to his guards, the vomitus to Gel in forensics, and the royal and military teams forcing them out.',
    },
  },
  'botobai-gigante': {
    137: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_137_(2011)',
      note: 'Chapter 319; Episode 137 (2011). Chapter 319 and episode 137; avoids naming the vice chairman before his manga gate.',
    },
    144: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_144_(2011)',
      note: 'Chapter 331; Episode 144 (2011). Chapter 331 and episode 144.',
    },
  },
  'beans': {
    '137': {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_137_(2011)',
      note: 'Chapter 319 and Episode 137 (2011): the draw and first rule. Remaining rules and rigging belong to chapter 320 and are told in Ging’s story.',
    },
    '148:341': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_341',
      note: 'Chapters 340–341: the video and the two DVDs (340), the second DVD shown and Beyond’s call to Beans (341).',
    },
  },
  'beyond-netero': {
    '148:340': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_340',
      note: 'Chapter 340: the king’s video, Beyond named as Netero’s hired son, his promise of equal chances and the invitation to Kakin, the Zodiacs’ surprise, and his speech to ten followers with Pariston. Manga only.',
    },
    '148:341': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_341',
      note: 'Chapter 341: the second DVD (Beyond’s earlier trip and the new threats, the request to go first), Beans’s call and Beyond’s surrender. The prison cell is left to chapter 342.',
    },
    '148:342': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_342',
      note: 'Chapter 342: the cell interview, his prediction, Cheadle calling it a delusion, Saccho’s summary of the deal, the declaration of war and Saccho’s offer to watch him.',
    },
    '148:345': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_345',
      note: 'Chapter 345: the IPA Director’s order, the life-imprisonment clause, the signature, the pen through the pad and the three things left. The agency is described, not named, in the story.',
    },
    '148:412': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_412',
      note: 'Chapters 401 and 412: the book, the pen and paper refused, the threat with the book and the request for a meeting (401, day ten); Cleapatro’s visit, the 1,047 dismissed cases, the check of the documents and the argument (412, day twelve).',
    },
    '148:415': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_415',
      note: 'Chapter 415: the flashback two months before departure, Furykov’s call, Beyond confirming the curse, attached after birth and drawing his aura for over 20 years, the Post-Mortem Nen on a prince and the gift of his ability to Benjamin, no more information, the luxurious mansion, and the father-and-son advice. Chosen over 401, where Beyond only appears in Longhi’s account. Added after independent verification (missing beat).',
    },
  },
  'zigg-zoldyck': {
    '148:344': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_344',
      note: 'Chapter 344 synopsis and notes: Ging’s account of the trip by Netero, Linne and Zigg, the gigantic continent and the ban Netero and the V5 placed to stop Beyond. The large creatures are the chapter’s flashback image, as the record’s log says. Corrected after independent verification: “secret” dropped; the synopsis does not say it.',
    },
  },
  'tserriednich-hui-guo-rou': {
    '148:343': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_343',
      note: 'Chapters 342–343: the fourteen princes on the maiden voyage (342), Mizaistom’s offer and the picture of the Fourth Prince as owner of the Scarlet Eyes (343). Corrected during authoring: Mizaistom’s warning about the prince’s darker side is chapter 344 and was cut.',
    },
    '148:345': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_345',
      note: 'Chapter 345: the dance club invitation, the hotel, the call to Mark from the bath and the blood-covered bathroom; the synopsis says they were most likely not his first victims.',
    },
    '148:349': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_349',
      note: 'Chapter 349: the butler’s rules (legal wives’ children, boarding and the ceremony), the urn, the drop of blood, the creature feeding him an egg and the Guardian Spirit Beast explanation.',
    },
    '148:362': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_362',
      note: 'Chapter 362: the alliance with Tubeppa, the bodyguard’s talk with a colleague about hiding Nen, and the confrontation in which she admits she knows and uses it. The bodyguard is unnamed because her record is not filed.',
    },
    '148:368': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_368',
      note: 'Chapters 366 and 368: the Nen training that shows him a genius (366), then the threat after Zhang Lei’s two-week message, her answer, the beast closing in and the blood (368). No death is claimed.',
    },
    '148:376': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_376',
      note: 'Chapter 376: Danjin’s report, the Manipulator hypothesis, Theta’s astonishment, and the water divination with the boiling, filthy, putrid water.',
    },
    '148:387': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_387',
      note: 'Chapters 384–387: the Specialist alter-ego beast (384); the shot during Melody’s music, the vanished body, the beast’s warning and the invitation to Melody (385); the ten-second vision, the dodge and his resolve (387).',
    },
    '148:404': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_404',
      note: 'Chapters 402 and 404: 9.67 seconds on the treadmill, a day’s learning against six months, Salkov’s guess about an ability during Zetsu, Vantine’s report and the order to win Melody over (402); under 3.5 seconds in three days, the vow for the last second and the ball of aura (404). Salkov and Vantine have no record and are described. Corrected after independent verification: he is under ten seconds at 402 (9.67) and under 3.5 “in only three days” at 404.',
    },
    '148:418': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_418',
      note: 'Chapters 416–418: Benjamin’s shot (416) and the stomping with Salkov’s doubts (417) are a cliffhanger and a doubt; 418 settles them: the rules of the ability, the instructions not to resist and “he is going to die”, watching Benjamin from the side and the annoyance, the corpse seen by everyone, the last will, the guns in the coffin, and just under four hours left.',
    },
    '148:419': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_419',
      note: 'Chapter 419: walking out unseen, the 36-metre radius, the ability breaking in the shared VVIP corridor, the shots and the hostage, Laplace’s Devil again, the three soldiers collapsing who are later found alive, the test on soldiers entering afterwards, the vanishing “corpse”, the route through the entertainment area, and the casino.',
    },
    '148:420': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_420',
      note: 'Chapter 420, with Hisoka’s character page (chap420): the soldiers with slit throats, the pachinko player identified as Hisoka, the vanishing and the man behind him, the vision with the shot, the slit throat and the “spider” disappointment, the glance at the beast and at the real Tserriednich, the vow, and the main deck with the bridges gone.',
    },
  },
  'mark': {
    '148:345': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_345',
      note: 'Chapter 345: the two women invited to the prince’s hotel, the phone call from the bath to someone named Mark, the complaint about fashion, the order for two more and the bloody bathroom. Who invited the women is left passive, as on the page.',
    },
  },
  'curly': {
    '148:346': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_346',
      note: 'Chapters 343, 344 and 346: the shunned question (343), the question about Ging’s sources (344) and, a month later, the Kappe vocabulary contest won by Ging, after which Curly accepts him and his money (346).',
    },
  },
  'golem': {
    '148:347': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_347',
      note: 'Chapter 347: the Stone Wall squad, the symbiotic weapon worked by an Emitter, the firearms given to the henchmen, Ging’s question and the distorted answer about the name.',
    },
  },
  'nasubi-hui-guo-rou': {
    '148:340': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_340',
      note: 'Chapter 340, owner-checked gate (#1141): the video with humanity’s dreams on Kakin’s back, the voyage starting in Kakin, Beyond as leader, the silent revolution thirty years earlier and Cheadle’s point about the treaties not renewed.',
    },
    '148:349': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_349',
      note: 'Chapter 349: eight legal wives and fourteen princes numbered by birth whatever their gender, the rules set out by the butler, the sole survivor as king (announced to Tserriednich at 348) and the king’s belief that the contest is the historically correct use of the urn the first king created (the synopsis’s word at 349; the Nen wording comes later).',
    },
  },
  'marione': {
    '148:343': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_343',
      note: 'Chapter 343, owner-checked gate (#1141): Ging lifts Usamen, asks who is strongest and turns to Marione in her corner; Pariston says he is number two and Ging claims the place (Marione’s page, chap343).',
    },
  },
  'usamen': {
    '148:343': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_343',
      note: 'Chapter 343, owner-checked gate (#1141): Usamen goes for Ging, is lifted and imagines his face caved in; the blows were feints (Usamen’s page).',
    },
    '148:346': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_346',
      note: 'Chapter 346: Pip-Play a month later, the self-proclaimed master who cannot keep up, ‘no practical use’ and his answer, and the interruption of Muherr with the request to give Ging a few days.',
    },
  },
  'pairo': {
    '148:344': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_344',
      note: 'Chapter 344, owner-checked gate and death (#1141): Kurapika recalls recovering the eyes, holds Tserriednich’s picture and thinks of Pairo: no home to return to and no one to welcome him back (Pairo’s page, chap344).',
    },
  },
  'muherr': {
    '148:346': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_346',
      note: 'Chapter 346, owner-checked gate (#1141): back at the hideout, Ging taken for an Association spy, Ging’s aims, Muherr unconvinced, Usamen’s defence, and the soldiers’ demand that Ging or Pariston leave.',
    },
    '148:347': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_347',
      note: 'Chapter 347: the conjured-gun attack and Ging seeing through it (Muherr’s page: on Pariston’s orders, left out), Golem introduced, the money as the offence, the Norwell Fund, absolute battlefield orders and the salute; the question to Mascher.',
    },
  },
  'pekotero': {
    '148:346': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_346',
      note: 'Chapter 346, owner-checked gate (#1141), with Pekotero’s page: he took the money (345), praises Ging for beating Curly, plays a video game with him, and Muherr tells him to scram.',
    },
  },
  'mascher': {
    '148:347': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_347',
      note: 'Chapter 347, owner-checked gate (#1141): Muherr asks his opinion; he had questioned Ging during the argument with Pariston, took him for a troublemaker, forgave him after the talk of Netero and the Dark Continent, and with Marione grants the merits of Ging’s lead.',
    },
  },
  'nugui': {
    '148:349': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_349',
      note: 'Chapter 349, owner-checked gate (#1141), with Nugui’s page: the rules (legal wives’ children, boarding and the departure ceremony, secrecy, cancellation before the horn, any means after, sole survivor as heir), the urn held out, the drop of blood and the hand inside.',
    },
  },
  'woody': {
    '148:359': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_359',
      note: 'Chapter 359, owner-checked gate (#1142): the body found in the bathroom, the drained blood, the holes Kurapika finds and his question about Nen.',
    },
    '148:360': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_360',
      note: 'Chapter 360, with Woody’s page: the bound guards reveal that the five dead guards served the other queens as informants, and Kurapika’s theory that Woble’s beast killed them. Added after independent verification (missing beat).',
    },
  },
  'sayird': {
    '148:360': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_360',
      note: 'Chapter 360, owner-checked gate (#1142): the truthful answer about the succession war, the beasts asking if he is free, the small one that stays, the stabbing of the two bound guards and one other, and Bill’s confrontation.',
    },
    '148:361': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_361',
      note: 'Chapter 361: the charge, the chain, the Steal Chain draining his aura, the creature leaving his ear, Little Eye named by Stealth Dolphin, the interrogation in the chair and the royal army taking him away.',
    },
  },
  'kurton': {
    '148:361': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_361',
      note: 'Chapter 361, owner-checked gate (#1142): Bill names Kurton’s Conjuration ability (a boat or a car for five, using their aura) as the escape route lost with him; the other two routes need Pariston or Beyond. His death by Sayird’s knife is told at 360.',
    },
  },
  'sevanti-hui-guo-rou': {
    '148:361': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_361',
      note: 'Chapter 361, with Vergei’s page: six guards left with Momoze, Marayam needing more, Vergei’s point about the contract, Momoze’s answer and Hanzo’s regret.',
    },
  },
  'babimyna': {
    '148:371': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_371',
      note: 'Chapter 371, owner-checked gate (#1143), with Babimyna’s page: Kurapika’s request about the Nen course, Oito taken to another room, Furykov’s question and Babimyna’s answer; his posting in Vincent’s place is told at 364.',
    },
    '148:374': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_374',
      note: 'Chapter 374: Sakata’s question about Room 1013, Kurapika looking to Babimyna for permission, Babimyna allowing it, and Kurapika’s guess about Marayam’s Nen beast.',
    },
  },
  'tuffdy': {
    '148:372': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_372',
      note: 'Chapter 372, owner-checked gate (#1143), with Tuffdy’s page: the shift at 10:00, Hanzo’s double, the story of Benjamin’s offer and the frame-up of Nagmum, the unintended confession, the two suspects, and the death staged as a suicide (chapter notes).',
    },
  },
  'nagmum': {
    '148:372': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_372',
      note: 'Chapter 372, owner-checked gate (#1143), with Nagmum’s and Tuffdy’s pages: the two suspects on break (368), the frame-up Hanzo describes to Tuffdy, and Tuffdy’s confession. Nagmum is absent; he was seen at 366.',
    },
  },
  'giuliano': {
    '148:372': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_372',
      note: 'Chapter 372, owner-checked gate (#1143), with Giuliano’s page: Tyson’s question about the book, Izunavi’s admission, Giuliano’s lie, the creature on their shoulders, and its absence on Orau.',
    },
    '148:375': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_375',
      note: 'Chapter 375: Tyson’s meeting and the applause, Izunavi and Giuliano wondering about the creatures, and the narration on her beast (Emitter, diffusive levy type), the eye-wogs, the aura for happiness and the taboo.',
    },
  },
  'orau': {
    '148:372': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_372',
      note: 'Chapter 372, owner-checked gate (#1143), with Orau’s page: Benjamin’s soldiers sent as guards and spies (363), and Giuliano’s remark that the eye-wogs are not on Orau (chapter notes: they avoid Benjamin’s soldier).',
    },
  },
  'theta': {
    '148:376': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_376',
      note: 'Chapter 376, with Theta’s page: Danjin’s report on Myuhan, Tserriednich’s hypothesis about Kurapika, Theta’s astonishment and the wound from the beast (368), and the water divination (Specialist, boiling, filthy, putrid). Her name is printed in the 374 diagram (owner-checked gate, #1143).',
    },
  },
  'wolfe': {
    '148:376': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_376',
      note: 'Chapters 373 and 376, owner-checked gate (#1143), with Wolfe’s and Cleapatro’s pages: the shot at Benjamin’s door (373); Nukuocon (no record) arguing self-defence and naming Wolfe, the postponement and the surveillance (376).',
    },
  },
  'sun-bin': {
    '148:377': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_377',
      note: 'Chapter 377, owner-checked gate (#1143), with Sun-bin’s page: the table, the guns, the offer and Chrollo’s refusal, the leader’s question, “wild firedrakes”, the unhidden Nen, the hatred of blood and “liar”.',
    },
  },
  'brocco-li': {
    '148:378': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_378',
      note: 'Chapter 378, owner-checked gate (#1143), with Brocco Li’s page: the call with Onior among the animals, the etiquette, the savages, the secret fans, the clash with the Heil-Ly and the order to the underbosses.',
    },
  },
  'luini': {
    '148:378': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_378',
      note: 'Chapter 378, owner-checked gate (#1143), with Luini’s page: Contagion passed by a kiss, the twenty victims on Tier 3 and the witness’s description, the Cha-R guide killed in the warehouse, the opening in the ceiling and the idols.',
    },
    '148:379': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_379',
      note: 'Chapter 379: Cashew’s testimony and the plan with Luini, the scar, the test of the investigators, the sealed room with one door (chapter notes), the further Cha-R guards and the “collaboration” with the Spiders.',
    },
  },
  'ittoku': {
    '148:379': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_379',
      note: 'Chapter 379, owner-checked gate (#1143), with Ittoku’s page: Franklin alone, the question about Hisoka, the warehouse guards killed and taken, the denial, the last question and Franklin’s answer.',
    },
  },
  'tsudonke': {
    '148:380': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_380',
      note: 'Chapter 380, owner-checked gate (#1143), with Tsudonke’s page: the base and the footage, the deal, the pairing with his squad, his introduction, the roughly 250 members and the autographs he wants.',
    },
  },
  'mizuri': {
    '148:380': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_380',
      note: 'Chapter 380, owner-checked gate (#1143), with Mizuri’s page: the curfew, the tickets, the VVIP in the lower tiers, the escort refused, and Botobai and Mizaistom vouching for Illumi.',
    },
  },
  'yushohi': {
    '148:381': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_381',
      note: 'Chapter 381, owner-checked gate (#1143), with Yushohi’s page: Predator eating the beast, the 48 hours, the request to switch, Yushohi’s report on Fugetsu, the Stinger Ball (Stand by Me) and the order.',
    },
    '148:382': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_382',
      note: 'Chapter 382: Salé-salé on the bed, the attempt to revive him and the call for help, Yushohi’s radio report to Benjamin, 8:00 p.m. on the eighth day and the banquet.',
    },
  },
  'gantai': {
    '148:383': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_383',
      note: 'Chapter 383, owner-checked gate (#1143), with Gantai’s and Tamazo’s pages: the departure ceremony (358), the welcome, the concert and Salé-salé’s illness, the acts, the talk show, Keeney’s solo and Melody’s introduction.',
    },
  },
  'tamazo': {
    '148:383': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_383',
      note: 'Chapter 383, owner-checked gate (#1143), with Tamazo’s page: the departure ceremony (358), the concert, Salé-salé’s illness, Melody’s introduction as a Music Hunter whose favourite is the flute, and the solo that entrances its listeners.',
    },
  },
  'ridge': {
    '148:383': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_383',
      note: 'Chapter 383, owner-checked gate (#1143), with Ridge’s and Giuliano’s pages: the concert, Luzurus’s hired Hunters (362), the freestyle rap battle and its seriousness, and the rock performance.',
    },
  },
  'benjamin-hui-guo-rou': {
    '148:349': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_349',
      note: 'Chapters 348–349: the call to Tserriednich about whoever survives becoming king is in 348, where Benjamin is not yet filed; the roster that gives his title and mother is 349, so the story waits for it.',
    },
    '148:363': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_363',
      note: 'Chapter 363: the quarrel with Camilla before the king, the oath about the diseased branches, his beast behind him, the question about not seeing the beasts, the fourteen soldiers sent as royal guards with leave to kill in self-defence.',
    },
    '148:373': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_373',
      note: 'Chapter 373: the order to let her pass, the shots blocked with aura, the arrest, Benjamin Baton, Air Blow and Secret Window. Corrected after independent verification: he calls for her arrest before she empties her magazine (Camilla’s character page).',
    },
    '148:382': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_382',
      note: 'Chapter 382: Yushohi’s report on Salé-salé, Halkenburg’s return, Benjamin’s order to Shikaku to kill him and take his ability, and the arrow. Added after independent verification.',
    },
    '148:389': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_389',
      note: 'Chapters 386 and 389: Shikaku’s suicide at Room 1007 (386); the fourth rumbling, Vict’s broken radio message, the stars on his hand, Balsamilco’s plan, the task force and the trial (389).',
    },
    '148:403': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_403',
      note: 'Chapter 403: the postponed trial and both requests, the attack on Balsamilco and the suspicion of manipulation, “make the call himself”, red alert and martial law if Balsamilco leaves without notice, the completed-mission report, and the letter dismissed as rumours.',
    },
    '148:410': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_410',
      note: 'Chapter 410: the report on Room 3101 and the hidden room, the orders on Zhang Lei and Luzurus, the coma in 10 hours and death 2 hours after with about 9.5 hours left, the succession by inheritance, and the consolidation of the three branches with the bioterrorism charge against Tserriednich and Halkenburg.',
    },
    '148:413': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_413',
      note: 'Chapter 413: the rumbling and the soul still around, the order to detain Balsamilco and the followers, the nausea and TSK-17 symptoms, the safe with only Balsamilco’s vial gone, Unma and Furykov, the confrontation and forgiveness, 2:15 p.m., guards executed on sight, Hunters left alone, Room 1001, and the vial in the shoe.',
    },
    '148:416': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_416',
      note: 'Chapter 416: Room 302 with Furykov and Butch (no record), the shots off his Ken and the two servants killed, the counteractive ability, Moswana’s curse as she dies (no record), the silent TSK-17 infection and the question on whom her ability could kill to resurrect her, and Danjin taken for questioning. Added after independent verification (missing beat); the curse and infection are chapter 416, not 417.',
    },
    '148:417': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_417',
      note: 'Chapter 417: the stomping and the pardons, the second dose in his boot, the covert release in Room 1001, Balsamilco and Coventoba joining, Gypsy Life: Bohemian Rhapsody fusing with Benjamin Baton and passing to a blood relative, and his anger at Unma and the decision to confront her.',
    },
  },
  'unma-hui-guo-rou': {
    '148:349': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_349',
      note: 'Chapter 349 synopsis and notes: eight legal wives, fourteen princes, the boarding and ceremony conditions and the participants kept confidential until then; the roster gives Unma as mother of the First and Fourth Princes.',
    },
    '148:403': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_403',
      note: 'Chapter 403: Unma’s call, her support, the missed banquet and “proud of him”, the letter’s claim that she is Halkenburg’s real mother, the theory on international websites about Duazul and the order of succession, and Benjamin’s dismissal.',
    },
    '148:413': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_413',
      note: 'Chapter 413: the safe with only the vial Balsamilco took gone, Benjamin’s realisation that his mother chose Halkenburg and leaked to Furykov, Furykov’s account of Unma’s 48-hour demand under threat of Beyond activating the curse under Furykov’s tongue, and Benjamin keeping his beast’s ability from Unma’s faction. Added after independent verification (missing beat).',
    },
  },
  'tang-zhao-li-hui-guo-rou': {
    '148:349': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_349',
      note: 'Chapter 349: the roster gives Tang Zhao Li as mother of Zhang Lei, the Third Prince; princes are numbered by birth and called princes regardless of gender.',
    },
  },
  'katrono-hui-guo-rou': {
    '148:349': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_349',
      note: 'Chapters 348–349: the succession rules and the roster with Katrono as Tyson’s mother (349); the sole-survivor rule is first said in Benjamin’s call at 348.',
    },
  },
  'seiko-hui-guo-rou': {
    '148:349': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_349',
      note: 'Chapter 349: the roster gives Seiko as mother of Kacho and Fugetsu, the Tenth and Eleventh Princes. Corrected during authoring: “twin daughters” was cut, as the synopsis calls them twins only at chapter 359.',
    },
    '148:400': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_400',
      note: 'Chapters 372 and 400: the silence before the investigator (372); the cordon, the demand to see Fugetsu, hiding Kacho’s death, her feelings about Kacho and Fugetsu, and the Justice Bureau (400). Corrected after independent verification: the Italian now says that Seiko controls Fugetsu.',
    },
  },
  'woble-hui-guo-rou': {
    '148:350': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_350',
      note: 'Chapter 350: the posting Kurapika takes for Halkenburg’s, the queen as employer, the succession war, deserters killed, ten times the pay to leave the ship, Kurapika’s conditions and the baby in his arms.',
    },
    '148:360': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_360',
      note: 'Chapters 358–360: the aura from the cradle (358), Woody and four more guards drained (359), and Kurapika’s two hypotheses after learning of the ceremony a little over a month earlier (360).',
    },
    '148:412': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_412',
      note: 'Chapter 412: the two pronunciations noticed by Bill, the questioning with the chain, the younger sister’s son, Woble with the sister at an unknown place, the Seed Urn and departure ceremonies split between the two, neither eligible, and the fear of being killed. Woble’s `missing` status at 412 is already filed.',
    },
  },
  'izunavi': {
    '148:350': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_350',
      note: 'Chapter 350: Kurapika recruits Biscuit, Basho, Izunavi, Hanzo and Melody; Izunavi’s remark about six simultaneous postings; Tyson hires him. “Nen teacher” is left to the chapter-361 story, where the flashback shows it.',
    },
    '148:361': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_361',
      note: 'Chapter 361: the flashback to Izunavi’s advice: one chain left empty, the value of combination, an ability to make up for the lack of help, and the truth shown by fighting beside someone.',
    },
    '148:400': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_400',
      note: 'Chapters 389–400: the warning to Giuliano (389); his calm, the link to the beast, the copies for the lower princes, the mother’s permission and the next banquet (400).',
    },
  },
  'tokarine': {
    '148:359': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_359',
      note: 'Chapter 359 synopsis and notes: the First-Class Cabin meeting, New Continent versus Dark Continent, Morel’s ship, Knov’s staging base, Tokarine’s transport, her ability’s limits and her request to Gel.',
    },
  },
  'kacho-hui-guo-rou': {
    '148:359': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_359',
      note: 'Chapter 359 synopsis and notes: the twins leaving one at a time, Kacho’s plan to kill the others together and keep Fugetsu alive, the cameras, her demands on her guards and Melody’s thought. Whether both or only Fugetsu would be spared differs between synopsis and notes; the story says the sister. Corrected after independent verification: Italian agreement “se stessa”.',
    },
    '148:383': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_383',
      note: 'Chapters 377 and 383: the concert plan, the pretence and “old hag” (377); the banquet, the lifeboat, the hands, the door back, the twins in bed, Without You and Kacho dead on the drifting boat (383).',
    },
    '148:400': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_400',
      note: 'Chapter 400: Kacho’s beast in her form, the guardian spirit and Fugetsu’s aura, no regrets, making Fugetsu king, keeping the death secret, Fugetsu’s breakthrough and collapse, and the request to Melody.',
    },
    '148:403': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_403',
      note: 'Chapters 402–403: the suspicion of Luzurus and his drugs, the plan through the door and the need to visit the bedroom first, the letters written with Kaiser’s leaked information (402); the delivery and “Kacho” declaring that they act the night of the next day (403).',
    },
  },
  'fugetsu-hui-guo-rou': {
    '148:359': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_359',
      note: 'Chapter 359: the twins getting along, Fugetsu’s question, Kacho’s plan, sparing Fugetsu, and the guards working together.',
    },
    '148:376': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_376',
      note: 'Chapters 374–376: the door and the tunnel to Kacho’s bed (374); the failed attempt (375); once a day and the escape hope (376).',
    },
    '148:381': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_381',
      note: 'Chapters 380–381: found without ID (380); the police station, the escort to Tier 1, Seiko’s welcome, the 72-hour watch instead of confinement, and her promise (381).',
    },
    '148:383': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_383',
      note: 'Chapter 383: the escape during Melody’s performance, Keeney and the lifeboat, the hands, the door back, Fugetsu alone in the tunnel, the twins in bed and Kacho dead on the boat. Added after independent verification.',
    },
    '148:400': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_400',
      note: 'Chapter 400: the breakthrough, the return door when alone, the tears and her collapse, and Melody’s observation in the hallway.',
    },
    '148:402': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_402',
      note: 'Chapter 402: the low-level evil spirits, the tour of Tier 1 with Kaiser, the letters presented as Kacho’s last message, Benjamin’s beast dispelling the spirits and his ten-day estimate, Luzurus’s apology, and Basho’s haiku charm. Corrected after independent verification: the beast’s screech dispels the spirits first, then Benjamin judges “she would not last ten more days”.',
    },
  },
  'halkenburg-hui-guo-rou': {
    '148:361': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_361',
      note: 'Chapter 361: the banquet, the cyclops-like beast on his shoulders, the withdrawal for respect and against a bloody throne, the king’s smile.',
    },
    '148:366': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_366',
      note: 'Chapters 362 and 366: the eleven unconscious guards (362); waking in his bed, the guards awake and unpacking, the question whether it was a dream and the pinion-shaped mark on the back of his left hand (366, Halkenburg’s character page citing chapter 366). Corrected after independent verification: the dream is a question, not a conclusion, and the mark is added.',
    },
    '148:382': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_382',
      note: 'Chapters 376 and 382: the daily letters (376); the four days, the guns, the frozen bullet, the ritual, the shot at himself stopped by his beast, the trolley problem and the king’s words, Benjamin’s order, the bow and arrow, and Shikaku rising for orders (382). Corrected after independent verification: the soldier was already posted in his quarters and then ordered to kill him.',
    },
    '148:386': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_386',
      note: 'Chapter 386: Sumidori on the table, Sumidori-Shikaku, the four options, the resolve after meeting his father, the request, the suicide at Room 1007, and the post and service number check.',
    },
    '148:389': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_389',
      note: 'Chapter 389: the fourth rumbling, Vict’s message about the bow, the cost of each attack, the charge of premeditated murder, Steiner and Peuckert’s task force, and no contact until the trial.',
    },
    '148:403': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_403',
      note: 'Chapter 403: the twelve civilian followers, the man at the laptop signalling the distance, the arrow through the wall, the collapse and postponement, the sick bay, and the possession of Balsamilco’s body reporting to Benjamin.',
    },
    '148:404': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_404',
      note: 'Chapter 404: the stretcher and Cheadle, the twelve-hour report, the forced mind swap with a random member, the sleeping pill and the ten hours, the failed resuscitation and the announcement, the procession, and the charges dropped so that his guards can join.',
    },
    '148:413': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_413',
      note: 'Chapter 413: the priests and the burial chamber between Salé-salé and Kacho, the flame of life not ignited unlike the Eighth, Tenth and Twelfth Princes, Nasubi’s words on the soul in a body (the king has no record), and Halkenburg bound in Room 1009 with his followers and the arrow at Benjamin.',
    },
  },
  'momoze-hui-guo-rou': {
    '148:361': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_361',
      note: 'Chapter 361: Hanzo among her guards (350), her mother keeping six guards for her because Marayam needs more, Momoze knitting, and her beast, the one that first spoke to Sayird. The mother is unnamed because her record is not filed.',
    },
    '148:368': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_368',
      note: 'Chapters 366 and 368: the guards’ plans (366); the early retirement, the suffocation while the guards were outside, the warning too late, the mother’s demand, Kurapika’s aura explanation, Hanzo’s grief (368).',
    },
  },
  'tubeppa-hui-guo-rou': {
    '148:365': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_365',
      note: 'Chapters 362, 363 and 365: the alliance (362), her reading of the emergency call and request for information (363), the truce offered through a guard and the one-hour delay (365). The guard is unnamed until chapter 370.',
    },
    '148:388': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_388',
      note: 'Chapter 388: the report, the alliance and more guards, Salé-salé’s absence, Benjamin’s swapped soldiers, the investigation, Heisen’s flash drive, and the need for a partner like Kurapika.',
    },
    '148:402': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_402',
      note: 'Chapter 402: Maor and Longhi’s report and the condition about Woble and Oito, living together, the hope that Benjamin turns to Zhang Lei, the order for the next class, and the beast appearing to Benjamin’s soldier (Rihan, filed at 413), who deduces a conditional type.',
    },
    '148:417': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_417',
      note: 'Chapters 415 and 417: leaving for Room 1001 with Royal Army guards only and the tests for Heisen and Komiya (415); the stolen-weapon explanation, Kurapika’s hypothesis, the covert TSK-17 release, the confinement and inspections, and her distrust until Benjamin and Camilla are gone (417).',
    },
  },
  'camilla-hui-guo-rou': {
    '148:363': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_363',
      note: 'Chapter 363: biological death, the king’s answer, Benjamin’s remark, her wish that all siblings obey and kill themselves, the insults and her exit.',
    },
    '148:366': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_366',
      note: 'Chapters 363 and 366: the warning about Benjamin’s men in her living room (363), the order to her mother about Halkenburg and Benjamin, and the guard who records the evidence (366).',
    },
    '148:373': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_373',
      note: 'Chapters 372–373: the announcement to Musse (372); the shots, the cat and the revival, the two guards, Benjamin’s aura, Furykov’s arrest and reply, solitary confinement (373).',
    },
    '148:376': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_376',
      note: 'Chapter 376: the court, Nukuocon’s self-defence claim, Balsamilco’s account, the demands to search Rooms 1001 and 1002, the postponement, the surveillance and Secret Window.',
    },
    '148:416': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_416',
      note: 'Chapter 416: the massage by Fukataki and another servant, Camilla’s shots off Benjamin’s Ken, the two servants killed, the counteractive ability he knows of, Moswana (no record) pulling the knife from her throat and dying, Dust in the Wind: Hell Fruit darkening Benjamin, the ten-year plan, the slowed metabolism, the hypothetical disease and the silent TSK-17 infection.',
    },
  },
  'zhang-lei-hui-guo-rou': {
    '148:363': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_363',
      note: 'Chapter 363: the deaths in Woble’s quarters, the queens choosing her guards, his guard on Nen beasts, Benjamin’s soldier and his reading of the plan.',
    },
    '148:366': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_366',
      note: 'Chapters 365–366: the call before Benjamin, the reason, the invitation, the explanation of Nen and the beasts (365) and the two royal guards sent to Kurapika (366).',
    },
    '148:376': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_376',
      note: 'Chapters 374 and 376: the first visible coin and Coventoba hiding its origin (374); the third coin, Zhang Lei’s awareness, and the conditions (376).',
    },
    '148:390': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_390',
      note: 'Chapters 378, 389 and 390: Onior as the king’s half-brother (378); the coin for Tenftory and Coventoba’s “10” (389); the distribution dream, the visit, the three deaths and the promise about Nen (390).',
    },
    '148:404': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_404',
      note: 'Chapters 403–404: the coin from 1 to 10 and the guards’ mediocre ideas, the call to Room 1014 (403); the different back of Tenftory’s coin, the 10 coin changing in Kurapika’s hand, the cumulative ability and the six months, the day’s coin, and the unspoken Manipulation guess (404). Corrected after independent verification: Tenftory realises that his coin’s design differs after Kurapika asks about it.',
    },
    '148:410': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_410',
      note: 'Chapter 410: the cross-bridge from Onior’s residence to Tier 2 right before the declaration, Zhang Lei and Luzurus unaccounted for, Benjamin’s two guesses, and Squad 2’s reconnaissance team.',
    },
  },
  'vincent': {
    '148:363': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_363',
      note: 'Chapter 363: the intercom introduction on Benjamin’s orders, the servant with the knife, the self-defence claim, the vial and Kurapika’s conclusion. The servant is unnamed because her record is not filed.',
    },
    '148:364': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_364',
      note: 'Chapter 364: Kurapika avoids a fight, the ability transferred to the queen read by Vincent as an attack, the Hunter closing in, the stolen aura and the poison behind his teeth. His death is the record’s status at 364.',
    },
  },
  'tyson-hui-guo-rou': {
    '148:366': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_366',
      note: 'Chapters 348, 350, 362 and 366: her guards and Benjamin’s skipping the exam (348), Izunavi hired (350), aware of Nen and the beasts (362), her book and Izunavi’s praise (366).',
    },
    '148:389': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_389',
      note: 'Chapters 375 and 389: the meeting, the eye-wogs, the aura for happiness and the taboo (375); the cake for Giuliano and the goodbye in two months (389).',
    },
    '148:400': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_400',
      note: 'Chapter 400: the five employees and their roles, rebirth, her mother’s disappointment and revenge, love as her only weapon, and the promise to negotiate with her mother.',
    },
    '148:417': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_417',
      note: 'Chapters 415 and 417: skipping along the hallways with her guards (415); Benjamin’s thanks, the stolen weapon for the New Continent’s creatures, the covert release, the confinement, and his estimate that Tubeppa and Tyson die around the same time as Camilla (417).',
    },
  },
  'luzurus-hui-guo-rou': {
    '148:366': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_366',
      note: 'Chapters 348, 350, 362 and 366: all his guards failed the exam (348), Basho hired (350), aware of Nen (362), the healthy drug and the therapy idea (366).',
    },
    '148:402': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_402',
      note: 'Chapter 402: the exchange for vouching that the quarters are clean, “mind-blowing”, the line about Tserriednich, his conclusion that the letters differ and the risk of being pitted against his fellow “snake”, and leaving the letter to Kaiser.',
    },
    '148:417': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_417',
      note: 'Chapters 414, 415 and 417: Rice’s report on Room 1009, the prediction, no resistance and weapons in one place, the drugs burned, Ridge sent to stall Benjamin’s soldier (414); Luzurus missing and Kanjidol named (415); the Hunter Association member who assaulted Kanjidol and aided the escape (417).',
    },
  },
  'sale-sale-hui-guo-rou': {
    '148:366': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_366',
      note: 'Chapters 349 and 366: the roster with his mother (349) and his frivolity, her anxiety and the promise about the next banquet (366).',
    },
    '148:382': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_382',
      note: 'Chapters 374, 381 and 382: Rihan’s analysis of the smoke (374); the 70 hours, the dictatorship, Predator eating the beast and the swap with Yushohi (381); the prince not breathing, the CPR and the reported success (382).',
    },
  },
  'swinko-swinko-hui-guo-rou': {
    '148:366': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_366',
      note: 'Chapters 349 and 366: the roster (349) and her son’s frivolity, her anxiety and his promise (366).',
    },
  },
  'duazul-hui-guo-rou': {
    '148:366': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_366',
      note: 'Chapters 349 and 366: her four children in the roster (349), Camilla’s order about Halkenburg and Benjamin, and the overheard evidence (366). Corrected after independent verification: “four children competing for the throne” became “among the princes”, as Halkenburg asked to withdraw at 361.',
    },
  },
  'marayam-hui-guo-rou': {
    '148:367': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_367',
      note: 'Chapters 350, 360, 366 and 367: Biscuit hired (350), Marayam fine and unaware (360), the beast growing (366), and the cockroach seeing him, his mother, one guard and the dragon-like beast (367).',
    },
  },
  'slakka': {
    '148:367': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_367',
      note: 'Chapters 366–367: the collusion with Unma’s soldiers, the arrival with Zhang Lei’s two guards and the pact with Benjamin’s soldier (366), and his question about coaching everyone (367).',
    },
    '148:412': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_412',
      note: 'Chapters 411–412: Slakka’s introduction and request, the grin at Sakata (411); the accusation of lying and drowning them in information, and being the only one not to return (412).',
    },
  },
  'barrigen': {
    '148:370': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_370',
      note: 'Chapters 369–370: sent by the Thirteenth Prince’s mother and glad to be chosen (369); the introductions, Loberry’s woman, the snakes wrapped around his neck and arms, the shot and his death (370). Corrected after independent verification: “four snakes coil around him” became the synopsis wording.',
    },
  },
  'belerainte': {
    '148:370': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_370',
      note: 'Chapters 369–370: told to report incorrect teaching (369); the raised hands, the judging role, and his claim that the shooter killed Barrigen, with the reply (370).',
    },
    '148:376': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_376',
      note: 'Chapters 375–376: leaving Room 1013 and the vanishing arm (375); the defence of Kurapika and the use of Bill to talk next to the door (376).',
    },
  },
  'danjin': {
    '148:370': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_370',
      note: 'Chapters 369–370: Tserriednich’s order and Danjin’s warning (369); Myuhan made to answer, held back and apologised for (370).',
    },
    '148:376': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_376',
      note: 'Chapter 376: the report, Danjin’s trust in Kurapika and the two weeks, the Association’s role, the manipulation hypothesis and the “present”.',
    },
    '148:416': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_416',
      note: 'Chapter 416: the door kicked in, the kneeling men, Danjin’s aura, the question about Room 1014, Butch (no record) taking him for questioning at the central Ministry of Justice, and the thought of recruiting Kurapika. Chapter 417 confirms he is to be detained there. His `captured` status is pinned at 416.',
    },
  },
  'furykov': {
    '148:370': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_370',
      note: 'Chapters 369–370: already a Nen user, the eyes in profile and four pretenders (369); the Conjurer reading of Kurapika and the questions to Benjamin’s other soldier (370).',
    },
    '148:373': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_373',
      note: 'Chapter 373: the confrontation outside Benjamin’s quarters, the shots and Furykov’s Nen, the arrest, the threat and his answer, the confinement and permission to leave. Corrected after independent verification: she claims to be looking for her assailant.',
    },
    '148:413': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_413',
      note: 'Chapter 413: the admission, Beyond as his father, the eye-mark under the tongue and the curse at his death, Unma’s 48-hour threat, the fear for the beast’s ability, the curse reflected back if Benjamin dies, “could not have asked for a better fate”, the fool for not trusting him, and the kneeling.',
    },
    '148:415': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_415',
      note: 'Chapter 415: the flashback two months before departure, Combo Master’s laptop and the warning, the Seed Urn Ceremony as trigger, the hidden fellow cursee and Beyond, the call, the curse attached after birth with Post-Mortem Nen, the two birds with one stone, 365 and about 700 days, and the advice as father and son.',
    },
  },
  'illardia': {
    '148:370': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_370',
      note: 'Chapters 369–370: Fugetsu’s two servants wonder why they are there (369); the tape line, introductions, Loberry and Barrigen’s death (370).',
    },
  },
  'ladiolus': {
    '148:370': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_370',
      note: 'Chapters 369–370: the two servants of Fugetsu (369); the introductions, Kurapika’s question about Nen, Loberry pointing and Barrigen’s death (370).',
    },
    '148:388': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_388',
      note: 'Chapters 386 and 388: Ladiolus singled out (386); the first test, her aura compared to a year of practice, no manipulation, and the gag order (388).',
    },
  },
  'loberry': {
    '148:370': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_370',
      note: 'Chapters 369–370: Kacho’s servants glad to be away (369); the sixteen introductions finish, Kurapika asks who uses Nen, then she sees the woman Yuri cannot see, shouts, Barrigen dies and the woman is gone (370). Corrected after independent verification: she sees the woman after the introductions.',
    },
    '148:372': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_372',
      note: 'Chapters 371–372 (with Loberry’s character page): the accusation and detention by Sakata and Hashito, Cleapatro’s refusal and the investigator (371); the royal army’s custody and the Silent Majority initiation (372). Corrected after independent verification: she was the unknowing host of the hidden assassin’s ability, not someone who saw its user.',
    },
  },
  'yuri': {
    '148:370': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_370',
      note: 'Chapters 369–370: Kacho’s servants glad to be away (369); Loberry’s question, the shout, Barrigen’s death and Yuri asking afterwards (370).',
    },
    '148:388': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_388',
      note: 'Chapter 388: Yuri’s awakening through Stealth Dolphin, the borrowed aura, Ten and Hatsu, and Kurapika’s request about Kacho and Seiko.',
    },
  },
  'longhi': {
    '148:370': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_370',
      note: 'Chapters 369–370: sent by Tubeppa to recruit Kurapika and Woble’s camp, and the letter (369); introductions and Barrigen’s death (370).',
    },
    '148:400': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_400',
      note: 'Chapters 388 and 400 (with Longhi’s character page): the report to Tubeppa (388); “she can already use Nen”, the contract, and Kurapika’s agreement (400). The terms are chapter 401 and are left out.',
    },
    '148:401': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_401',
      note: 'Chapter 401: the aura pen and paper, the loan and restriction and the voluntary signature, the snakes not hers, Beyond’s daughter raised by officers, the seal under the tongue and the “strong curse sacrifice”, her belief that a prince is Beyond’s child, the truce with Woble and Oito, the reward, her plan to kill the child, and the motionless chain. Corrected after independent verification: if Beyond’s child is one of the princes, as she expects, she will kill them herself.',
    },
  },
  'maor': {
    '148:370': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_370',
      note: 'Chapters 365, 367 and 369–370: the truce offer (365), the explanation he hears (367), the recruitment mission and letter (369), Barrigen’s death (370). His name is first given at 370, so the story waits.',
    },
    '148:388': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_388',
      note: 'Chapter 388: the private room, the stalemate, the seed and Bill’s ability, the loan, Maor’s aura and breathing, and the report to Tubeppa.',
    },
  },
  'mushaho': {
    '148:370': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_370',
      note: 'Chapters 369–370: the importance of the mission (369); the tape line, the two-week promise, introductions and Barrigen’s death (370).',
    },
  },
  'myuhan': {
    '148:370': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_370',
      note: 'Chapters 369–370: the order and his excitement (369); the tape, the warning, his promise, the lunge, Danjin and the compliment (370).',
    },
    '148:376': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_376',
      note: 'Chapter 376 (notes: Myuhan is killed by Silent Majority): the death during the teaching, Kurapika’s fear, Maor and Satobi’s accusation and Danjin’s report.',
    },
  },
  'satobi': {
    '148:370': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_370',
      note: 'Chapters 369–370: talking with other guards and the fear of manipulation (369); the promise, introductions and Barrigen’s death (370).',
    },
    '148:386': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_386',
      note: 'Chapters 376 and 386: the accusation and the rumour, Belerainte’s answer (376); Satobi’s objection to the closed-door tests (386).',
    },
  },
  'shedule': {
    '148:370': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_370',
      note: 'Chapters 369–370: Halkenburg’s order and the feather marks (369); stunned by Barrigen’s death and wondering whether it was meant to stop them learning Nen (370).',
    },
    '148:372': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_372',
      note: 'Chapter 372: the suspicion, the denial and the private request, Furykov’s realisation, and the notes on Halkenburg’s half-awakened guards.',
    },
  },
  'yuhirai': {
    '148:370': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_370',
      note: 'Chapters 369–370: the order and the feather marks (369); after Barrigen’s death, the idea of a beast from a prince who sent no one (370).',
    },
    '148:372': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_372',
      note: 'Chapter 372: the private talk with Sakata present, Halkenburg’s request, the feather mark and memory loss, the soliciting-type Manipulator, the shared risk, the countermeasure and the agreement.',
    },
  },
  'tenftory': {
    '148:370': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_370',
      note: 'Chapters 369–370: Zhang Lei’s order and the wariness of the First, Fourth and Fifth Princes (369); introductions and Barrigen’s death (370). Corrected after independent verification: the Italian now says he is wary of the princes, not their guards.',
    },
    '148:389': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_389',
      note: 'Chapters 388–389: Tenftory going last (388); his report, the coin and Coventoba’s “10” (389).',
    },
    '148:402': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_402',
      note: 'Chapter 402: the conditional renunciation in Zhang Lei’s favour, put in writing, the request for Sakata and Hashito, the second coin and the advice to carry the coins.',
    },
  },
  'vergei': {
    '148:361': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_361',
      note: 'Chapter 361, owner-checked gate (#1142), with Vergei’s page: the transfer to Marayam, the contract with Momoze, and his compliance once Momoze tells the guards to rest in the other room.',
    },
    '148:374': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_374',
      note: 'Chapters 373–374: Vergei introduces himself on the phone while Hanzo finds Room 1013 empty (373); the insistence that they are still in Room 1013, the six suspects whom neither client can reach, the coalition, and the suspicion of Kurapika and of the Association (374).',
    },
    '148:375': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_375',
      note: 'Chapter 375: Vergei’s warning after Barrigen’s death and his disbelief, Biscuit’s true form and the promise of doubled physical abilities in a month, his request to be taught, Belerainte leaving and his arm disappearing, the one-way boundary.',
    },
  },
  'cashew': {
    '148:379': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_379',
      note: 'Chapters 378–379: twenty victims killed with a blade on Tier 3, Mizaistom asking for the witness (378); her account, the bathroom, her tears, her true identity as a Heil-Ly member and accomplice, the plan to mix truth and lies, and her decision to take it slow (379).',
    },
  },
  'ken-i-wang': {
    '148:379': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_379',
      note: 'Chapters 378–379: the bosses’ order and the reward, the Heavens Arena floor master with a score to settle (378); the warehouse corridor, the question about the keepers, the radio update and apology, the private decision to crush them and the proposed collaboration (379).',
    },
    '148:393': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_393',
      note: 'Chapters 392–393: Hisoka as the first priority, to crush the Heil-Ly and the Troupe and keep the balance (392); the corporal, the matched fifty million, the Fourth Prince’s approval, the five-million rewards, the smile and the rumour (393).',
    },
    '148:405': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_405',
      note: 'Chapter 405: Ken’i’s question about the previous boss, “not so close to her”, his silence after Tajao’s offer, sending a grunt for the others, and his inner words to Morena about the problem, the schedule and the “joker”.',
    },
  },
  'keeney': {
    '148:381': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_381',
      note: 'Chapter 381: Chapters 377 and 381: Keeney’s En (377) and the caller who names Keeney in his instructions to Melody (381).',
    },
    '148:383': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_383',
      note: 'Chapter 383: the piano solo, the escort to the lifeboat, the last-resort instruction, the shot, and the flashback with his wife and daughter and the risk to the Association.',
    },
  },
  'tajao': {
    '148:384': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_384',
      note: 'Chapter 384: Tajao’s titles, the missing workers, Phinks’s offer for Tier 4, the 24-hour rule and the turf condition, the risk of war and Nobunaga’s offer to kill the Heil-Ly boss.',
    },
    '148:406': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_406',
      note: 'Chapters 405–406: “crazy”, the Mafia’s balance and civilians as customers, the door upstairs and the support of both families (405); the sword and the young soldiers, the pipes, the processing area, the Heil-Ly as subcontractors and the model citizen (406).',
    },
  },
  'famule': {
    '148:389': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_389',
      note: 'Chapters 386 and 389, with Famule’s character page: the suicide at Room 1007’s door, Famule’s answer to Basho and the search (386); Kanjidol’s account naming those present and his suspicion of Duazul’s men (389).',
    },
  },
  'fukataki': {
    '148:389': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_389',
      note: 'Chapter 389: Camilla’s army of the lowest caste as curse assassins, Fukataki summoned and her timeline, the six months for the twins in custody, the beasts’ protection and suicide in front of a prince.',
    },
    '148:416': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_416',
      note: 'Chapters 411 and 416, with Fukataki’s character page (status Deceased): her question to Sarahell after Halkenburg’s death (411); the massage, Benjamin’s order, Camilla’s shots off his Ken, and one shot into each servant, killing them instantly (416). Her `deceased` status at 416 is left to #1158 with her drawing stage.',
    },
  },
  'taler': {
    '148:389': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_389',
      note: 'Chapter 389: the afterlife companions and the lowest caste, Camilla’s army, the curse assassins and their method, the twins in custody, Taler sent after Marayam and Fukataki’s warning.',
    },
  },
  'zakuro-custard': {
    '148:390': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_390',
      note: 'Chapter 390: the underboss’s orders and the need for more blood, the burger joint, the slash to Zakuro’s neck, his blood ability and his thanks, and the civilians’ registration.',
    },
    '148:393': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_393',
      note: 'Chapters 392–393: the blood drops finding a tall man, Lynch’s failed punch, Zakuro sure from his aura that it is Hisoka and telling him about the Mafia (392); waking by the rubbish, the cinema invitation, the report to the underboss and the plan to look for the Troupe’s leader (393). Corrected after independent verification: chapter 405 reveals the man was Bonolenov in disguise, so the story is told from Zakuro’s side and never asserts who he was.',
    },
    '148:406': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_406',
      note: 'Chapter 406: the body, Zakuro’s first argument, the unnaturally calm Lynch, the height objection and the manipulation idea, “That was definitely Hisoka”, Hinrigh’s conclusion, the aura, the Cha-R and the vow.',
    },
  },
  'lynch-fullbokko': {
    '148:390': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_390',
      note: 'Chapter 390: the search with Zakuro, the kick to Lynch’s stomach, her punch ability, what she learns about the Heil-Ly’s goal and Morena’s ability, and the underboss stopping them.',
    },
    '148:393': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_393',
      note: 'Chapters 392–393: the tall man who is not Hisoka, the encounter and Lynch’s collapse (392); waking, Hisoka gone, Zakuro knocked out as well, and the report to Hinrigh (393). Corrected after independent verification: the man is not asserted to be Hisoka (chapter 405 reveals Bonolenov in disguise); Lynch is sure it was him.',
    },
    '148:405': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_405',
      note: 'Chapter 405, with Lynch’s character page (“taking Lynch’s form after killing her”, cited to 405): the punch and the inner voice, the reflex knock-out, the Zakuro disguise, her anger and the hit list, the killing and her form used on Zakuro. The reader learns of her death here and her body is found in 406; moving her `deceased` pin to 405 is left to #1158 with her drawing stage. Corrected after independent verification: “the Hisoka Lynch punched”, since a different tall man was punched at 392.',
    },
  },
  'tevelares': {
    '148:391': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_391',
      note: 'Chapter 391: the three spotting Hinrigh, the ten levels for a Nen user, Tevelares’s details, the pigeons as handcuffs and the ineffective bullets, Padaille’s death, the escape and the suggestion to ask Morena.',
    },
  },
  'quorolle': {
    '148:393': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_393',
      note: 'Chapters 391 and 393: Quorolle’s details and the escape (391); the question about projectiles and the pigeons, the report to Morena, her advice on restricting the enemy, and the game master (393). Corrected after independent verification: handcuffs turned into pigeons, not the reverse.',
    },
  },
  'padaille': {
    '148:391': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_391',
      note: 'Chapter 391 (Padaille’s character page caption: Hinrigh killing Padaille with his own weapon): his level, his wish, the hammer, the handcuff pigeon, the drill through Hinrigh’s hand, the axe and his death as the others flee.',
    },
  },
  'misha-hao': {
    '148:392': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_392',
      note: 'Chapter 392: the soldiers calming the crowd, Padaille rising and walking away, Misha Hao on his back, and her post-mortem ability.',
    },
  },
  'maizan': {
    '148:393': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_393',
      note: 'Chapters 392–393: the corporal’s offer, the silenced workers and the room missing from the plans (392); Ken’i matching the offer, Room 3101, the knock, the old man and Maizan’s disappearance, named by Hinrigh (393).',
    },
  },
  'daemon': {
    '148:393': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_393',
      note: 'Chapter 393: Luini’s corpse in the hideout, Daemon’s point about hunting from the hideout, Gelato’s warning, Perigord’s proposal, and the talk of Emitters and levels.',
    },
  },
  'gelato': {
    '148:393': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_393',
      note: 'Chapter 393: Gelato’s details and warning, the need to reach level 21, the report to Morena, the hit-counting example, the Conjurer remark and the surprise.',
    },
  },
  'perigord': {
    '148:393': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_393',
      note: 'Chapter 393: Perigord’s details and proposal, Morena’s innate types, Luini as an Emitter, Bille’s answer and Gelato’s point about levels.',
    },
    '148:399': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_399',
      note: 'Chapter 399: the knife thrown at Perigord, his hand and the healing thought, Orarge’s magazine and reminder that he is the “organ” (kikan), his apology, and Hinrigh wondering about the word.',
    },
  },
  'bille': {
    '148:394': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_394',
      note: 'Chapters 393–394: Bille’s details and his chosen ability (393); Tassi’s arrival, the stab, level 21, Matvere’s cup and the Conjurer result (394). Corrected after independent verification: he says he has decided on his ability, not which one.',
    },
  },
  'voconte': {
    '148:394': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_394',
      note: 'Chapters 393–394: Voconte’s details and his “door” proposal (393); Maizan and Tassi vanishing at Room 3101, Bille killing Tassi, and Terebellum saying Voconte connected the room to processing (394).',
    },
  },
  'matvere': {
    '148:394': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_394',
      note: 'Chapters 393–394: Matvere’s details, the firearm wish, Gelato’s reply and Quorolle’s question (393); the Transmuter result, the cup for Bille, and his preference to be the “organ” at level 21 (394). Corrected after independent verification: handcuffs turned into pigeons, not the reverse.',
    },
  },
  'tassi': {
    '148:394': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_394',
      note: 'Chapter 394: the old man’s knife wound and disappearance, Tassi entering for the knife, the closed door, Bille’s stab and Terebellum carrying the body to the Totos.',
    },
  },
  'terebellum': {
    '148:399': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_399',
      note: 'Chapters 394 and 399: Terebellum’s details and the body he carries (394); the knife in his head and the blade in the can, shielding Yokotani, the ability’s rule and the blood on his left arm (399).',
    },
  },
  'chiffon-toto': {
    '148:394': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_394',
      note: 'Chapter 394: Chiffon’s details, the room full of clothes, Terebellum’s delivery and remarks, and the two women’s tasks.',
    },
  },
  'montblanc-toto': {
    '148:394': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_394',
      note: 'Chapter 394: Montblanc’s details, the body disposal, Terebellum’s remark and her preparation to dismember Tassi.',
    },
  },
  'sodom': {
    '148:394': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_394',
      note: 'Chapter 394: the silent butler in the VVIP area, Morena’s guess, the plan to infect one of Tserriednich’s soldiers, Matvere’s preference and Sodom’s details and volunteering.',
    },
  },
  'borksen': {
    '148:394': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_394',
      note: 'Chapter 394: Otocin’s source, Borksen’s rank and post, the transfer as adviser, the secret about Theta, the demotion warning, the bodyguards’ reactions and the proposal to contact the Xi-Yu or Cha-R. Corrected after independent verification: she is in the royal army, on the royal living quarters’ security detail, not Tserriednich’s quarters (Borksen’s character page).',
    },
    '148:407': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_407',
      note: 'Chapter 407: waking unrestrained with six enemies and her weapon confiscated, no memory and the Nen guess, “Morena Prudo”, the ally request, the game and the yes-or-no penalty, the five child cards and the R, Joker and X rules, the seven parent cards, the traps, and her one condition.',
    },
    '148:410': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_410',
      note: 'Chapters 408–410: the declaration of special martial law (408); the Deal card and the kiss, the three conditions, the X revealed again, Question A on the hideout between Tiers 2 and 3, five doors and 21 members, the R kept and the Yes picked (409); the marked R card, the manipulation triggered by cheating, joining at level 0, the release, and the tour before going back (410). The capture (407) and release (410) are already filed.',
    },
  },
  'otocin': {
    '148:394': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_394',
      note: 'Chapter 394 (with Momolly’s character page on the academy friendship): the question about Nen, Borksen as the source and the transfer, the nickname and Gipper’s threats, the criticism of the temper and Otocin’s closing thought. Corrected after independent verification: Italian conditional “preferirebbe”.',
    },
  },
  'gipper': {
    '148:394': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_394',
      note: 'Chapter 394: the raid and the body, the false report, the aim to hand Morena to Tserriednich, the Nen exchange with Otocin, Borksen’s transfer and Gipper’s own request.',
    },
  },
  'momolly': {
    '148:394': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_394',
      note: 'Chapter 394 (with Momolly’s character page on the academy): the new-toy remark, waiting for Borksen, the contingency plan and her closing thought.',
    },
    '148:407': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_407',
      note: 'Chapter 407: the five soldiers at 1:00 p.m., the last contact thirty minutes earlier, Momolly’s worst case and the drug-and-crowd method, Otocin’s hypnosis-like Nen and the Heil-Ly using her against Tserriednich, Borksen’s dilemma, and the decision to think it over alone.',
    },
  },
  'lisores': {
    '148:395': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_395',
      note: 'Chapter 395: the church, the videos, the small graves and the abductions, the warning, Father Lisores’s lectures, the video room, and the conversation with an elder in the basement. Corrected after independent verification: he speaks to “an older individual” about the elders, not to one of them.',
    },
  },
  'sarasa': {
    '148:396': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_396',
      note: 'Chapters 395–396: Sarasa agreeing and choosing Orange (395); the snack bowl for Phinks, the promise about Uvogin, the dub of Uvogin after the show, and her solo trip to the dump near Uga Forest (396). Corrected after independent verification: Italian title uses the character name Orange.',
    },
    '148:397': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_397',
      note: 'Chapter 397: the missing girl, the cancelled show and Chrollo’s apology, the search, the pouch and tracks, the bag in Uga Forest with the note, Machi taking her home, Renko’s embalming and the burial.',
    },
  },
  'sheila': {
    '148:395': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_395',
      note: 'Chapter 395: Sheila agreeing if Sarasa does, the Dino Hunter book and her wish to become a Hunter, the tripping, and her remark about Chrollo.',
    },
    '148:397': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_397',
      note: 'Chapter 397: Sheila joining the search for the caretakers, her tears with Pakunoda, and her walking away from the plan.',
    },
  },
  'renko': {
    '148:397': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_397',
      note: 'Chapter 397: Renko’s appearance, the embalming and Lisores’s words, Machi’s question and the aura, the jealous remark on her eyes, and the slip for Kirimori Valley.',
    },
  },
  'yokotani': {
    '148:394': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_394',
      note: 'Chapter 394: The lawyer’s identification caption in the Door C briefing and Morena’s assignment.',
    },
    '148:399': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_399',
      note: 'Chapter 399: Yokotani’s introduction and the charges, the chained katana and Terebellum’s transfer, his ability’s condition and limits, Nobunaga’s expulsion and the puppets chasing Hinrigh.',
    },
  },
  'madwig': {
    '148:400': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_400',
      note: 'Chapter 400: Room 1006, Madwig’s introduction, Giuliano’s realisation and Tyson’s answer about rebirth.',
    },
  },
  'himonce': {
    '148:400': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_400',
      note: 'Chapter 400: Himoncé’s introduction and Tyson’s rejection, the order of introductions, and the role Tyson gives Giuliano.',
    },
  },
  'anzel': {
    '148:400': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_400',
      note: 'Chapter 400: Anzel’s introduction as Tyson’s secret brother, the other roles, Giuliano’s realisation and his playing along.',
    },
  },
  'hyuga': {
    '148:400': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_400',
      note: 'Chapter 400: Hyuga’s introduction, the prince from planet Moony, and Izunavi’s suspicion about the book and the beast.',
    },
  },
  'kaiser': {
    '148:400': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_400',
      note: 'Chapters 372, 381, 386 and 400, with Kaiser’s character page (appearance 372, name 400): the 72-hour watch on Seiko (372), the questioning after the escape (386); the five requests and the leverage, the poison plan, the confession, the heartbeat and Melody’s suspicion and agreement (400).',
    },
    '148:402': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_402',
      note: 'Chapter 402: Kaiser volunteering, Fugetsu as the ruler who changes the system and his “gentle, ideal world”, the escort, the Musse question, the leading question on martial law and his conclusion, and reading Luzurus’s letter as rumours. Corrected after independent verification: he says he did not join the Ministry of Justice just to uphold the law, so he joined it; the story keeps the Justice Bureau name used across the window.',
    },
  },
  'makaha': {
    '148:401': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_401',
      note: 'Chapter 401: Longhi’s account of Makaha, her lost post under Camilla after the Have-Nots were promoted, her parents’ indifference and the flashback, finding Longhi under Duazul, the shared seal after the Seed Urn Ceremony and the examination by a renowned Nen user. Beyond’s fake marriages with officers are the same chapter.',
    },
  },
  'oito-hui-guo-rou': {
    '148:350': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_350',
      note: 'Chapter 350, owner-checked gate (#1141): Queen Oito as Kurapika’s employer, the sensed disappointment, the search for applicants who came for Halkenburg and the blackmail it allows, and Nasubi’s rule that a deserter is no longer his child.',
    },
    '148:401': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_401',
      note: 'Chapter 401: Oito in the master bedroom during Longhi’s account, named in the contract’s terms, and her nervous answer that only the “children of legal wives” compete, unable to believe the loophole.',
    },
    '148:412': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_412',
      note: 'Chapter 412: Bill noticing the masculine and feminine tones, the questioning with the chain, the younger sister’s son, Woble with the sister at an unknown place, neither eligible, the fear of being killed, and the motionless chain. Added after independent verification (missing beat).',
    },
    '148:415': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_415',
      note: 'Chapters 414–415: the relative on her mother’s side at a Yamato post office and the coded letter without a return address (414); the general store dealer, the coded postcard and Kurapika’s advice, Babimyna (filed at 371, #1143) handing the postcards over without inspection, and twenty minutes into martial law the clemency for the stand-in, her detention, the deferred indictment and the order not to leave the master bedroom (415). Her `captured` status is pinned at 415.',
    },
  },
  'hashito': {
    '148:404': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_404',
      note: 'Chapters 402 and 404: the request for Sakata and Hashito to stay (402); Kurapika’s briefing, Camilla’s guard joining, Sakata’s guess and Hashito’s list of reasons (404). Corrected after independent verification: the claims Camilla was checking are Kurapika’s (“she was checking his claims”, said of Kurapika).',
    },
  },
  'sakata': {
    '148:412': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_412',
      note: 'Chapters 411–412: Sakata with Kurapika and Hashito, Slakka’s request, the contained anger and the grin, cutting Kurapika off (411); Sakata and Babimyna (filed at 371, #1143) invited in during the 48-hours-earlier questioning (412).',
    },
  },
  'musse': {
    '148:366': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_366',
      note: 'Chapter 366: The guard’s identification caption and his plan to collect evidence.',
    },
    '148:413': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_413',
      note: 'Chapters 402 and 413, with Musse’s record: the question to Kaiser and the failed search on Tier 1 (402); Secret Window used on Camilla’s massage, levelled up to show what Musse saw before his death, and Camilla as a counteractive type (413).',
    },
  },
  'balsamilco': {
    '148:363': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_363',
      note: 'Chapter 363, owner-checked gate (#1142): the order to bring Tserriednich alive, the parasite-type beasts and the ceremony limit, the two reasons for patience, the emergency call and the Hunters’ stalemate with the Dark Continent as their goal.',
    },
    '148:403': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_403',
      note: 'Chapters 402–403: the cartridge and the vial in the shoe, the failed weapon that kills in half a day and erases its trace (402); the plan to infect Halkenburg in cross-examination, the soldier’s military sign language, the arrow through the wall, the “missed” report and the possession revealed at the chapter’s end (403). The signing soldier is Vict, filed at 404. Corrected after independent verification: order of events. The arrow hits him first, so both calls, the arrow that missed and the completed mission, are Halkenburg speaking in his body.',
    },
    '148:417': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_417',
      note: 'Chapter 417: found unconscious in Room 1009, secured, conscious and verified, Benjamin’s conclusion, the request to be detained, Gyo and Benjamin’s three afflictions, the first unit of the Kakin Royal Army, and the search for “feathers” on the backs of hands.',
    },
  },
  'worio-bay': {
    '148:403': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_403',
      note: 'Chapter 403: the staff member who fainted at a different time and place, Room E-6, Kaiser’s explanation and support conditional on Fugetsu’s safety, the pinion mark, Halkenburg’s instruction and expectation, and “Halkenburg is going to die soon”.',
    },
  },
  'vict': {
    '148:404': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_404',
      note: 'Chapters 403–404: Vict behind Balsamilco and the military sign language (403); Halkenburg’s low but expected probability of swapping with Balsamilco and the experiment on Vict in advance (404).',
    },
  },
  'shikaku': {
    '148:382': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_382',
      note: 'Chapter 382: The radio call waking Shikaku and Benjamin’s order before Halkenburg fires.',
    },
    '148:404': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_404',
      note: 'Chapters 382, 386 and 404, with Shikaku’s character page: the order to kill Halkenburg and the arrow (382), Sumidori in Shikaku’s body and the shot outside Room 1007 (386), and Halkenburg’s explanation of the experiment, the service number and the priority (404). Corrected after independent verification: the swap was backwards. Halkenburg’s page (chapter 404): “Sumidori’s body awoke and recited Shikaku’s service number”, with Shikaku’s mind asleep inside it until Sumidori’s mind stopped being awake. The story now says that Sumidori’s body woke with Shikaku’s mind inside, in the present tense.',
    },
  },
  'sumidori': {
    '148:386': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_386',
      note: 'Chapter 386: Halkenburg discusses Sumidori and Shikaku during the brainwave test and asks Sumidori for help.',
    },
    '148:404': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_404',
      note: 'Chapters 382, 386 and 404, with Sumidori’s character page: the collapse as Shikaku is hit (382), his body sleeping while his mind is in Shikaku’s (386), and the 404 explanation of the experiment and the priority. No death is filed: the window does not show one. Corrected after independent verification: Halkenburg’s page (chapter 404): “Sumidori’s body awoke and recited Shikaku’s service number”; Shikaku’s mind was asleep inside it. The record’s link text says the same.',
    },
  },
  'cleapatro': {
    '148:371': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_371',
      note: 'Chapter 371, owner-checked gate (#1143), with Cleapatro’s page: Sakata’s call, the charges against Seiko, the refusal, circumstantial evidence and the royal privilege, and the investigator sent to Room 1010 for 72 hours.',
    },
    '148:376': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_376',
      note: 'Chapter 376, with Cleapatro’s page: Nukuocon (no record) for Camilla, self-defence and the demand for Musse, Balsamilco’s objection, the postponement and the confinement of both princes until Musse is found.',
    },
    '148:412': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_412',
      note: 'Chapters 404 and 412: Benjamin’s instruction to let Cleapatro know that all charges are dropped (404); the visit with officials and boxes, the Zodiacs refusing to leave, the 1,047 dismissed cases, human rights and her complaint about her time (412).',
    },
  },
  'hinrigh': {
    '148:378': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_378',
      note: 'Chapter 378, owner-checked gate (#1143), with Hinrigh’s page: Onior’s order, the manifest, single men then families of more than three with elderly and children, the reasoning, the stowaway, and the ID and ticket checks through Queen Tang Zhao Li (unnamed in the story text).',
    },
    '148:406': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_406',
      note: 'Chapters 404 and 406: Nobunaga on the transmitter Hinrigh hid (404); the transmitter reverting from a raw oyster, the crowd, Lynch’s body and the professional’s work, the cash, the deduction about the fake Lynch and the spared Zakuro, and the vow (406).',
    },
  },
  'morena': {
    '148:378': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_378',
      note: 'Chapter 378, owner-checked gate (#1143), with Morena’s page: Room 302, the thanks to the 22 members, caring about nothing, the kiss and Contagion, the levels and the ability at level 20 (chapter notes), the scar and “this dung heap of a world”.',
    },
    '148:405': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_405',
      note: 'Chapter 405: Ken’i’s description, the Tier 2 hideout, the funeral as an opportunity, Dogman (no record) at level 62 sniffing Nen types, Sodom’s kidnapping ability for non-Nen users, the green light and “the beginning of the end”, and the three levelling up among the bodies before the Mafia hunt.',
    },
    '148:408': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_408',
      note: 'Chapter 408: the Aim card and the goal, the real Morena Prudo in a grave, Carne Levare and the carnival orphans, the mother’s death at two, the Heil-Ly trafficking institution, “flesh” for about 20 years, the ability for up to 22 “children” with the same goal, both Specialists, and the Enhancer still searching.',
    },
    '148:410': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_410',
      note: 'Chapters 409–410: the three conditions (a game ending on Yes, infecting her with the ability by a kiss, being present at a murder by a Heil-Ly member), Question A on the hideout between Tiers 2 and 3 and the 21 members (409); the marked Return card, the manipulation triggered by cheating that forces a Yes or No, joining at level 0, and Morena always knowing her level, points, location and status (410). Added after independent verification (missing beat).',
    },
  },
  'risnorth': {
    '148:405': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_405',
      note: 'Chapter 405: the programme on the tenth anniversary of the murder of the chairman of Mom’s Help, no suspects apprehended, the public outcry, people questioning the report, and Chrollo walking away with his back to the screen. The story draws no link between the two.',
    },
  },
  'onior': {
    '148:378': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_378',
      note: 'Chapter 378: The identification box during the call between the Xi-Yu and Cha-R bosses and the order to find Hisoka.',
    },
    '148:417': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_417',
      note: 'Chapters 390, 410 and 417: the Xi-Yu boss as the king’s illegitimate half-brother, his ignorance of Nen and the promise (390, told in Zhang Lei’s story); the cross-bridge from Onior’s residence (410); the bosses secured and escorted to the Ministry of Justice (417). His `captured` status at 417 is already filed.',
    },
  },
  'kako': {
    '148:411': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_411',
      note: 'Chapter 411: Sarahell (no record, described) disguising herself as a maid in Room 302, the exorcist, the week or the spot for Woble, and the request to have Kako take over. Kako is only mentioned.',
    },
  },
  'bill': {
    '148:360': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_360',
      note: 'Chapter 360, owner-checked gate (#1142): parasite-type Nen as a curse feeding on aura, the host unaware and tired, Bill refusing to resign, the Hunters’ real mission with Beyond and the three ways off the ship (chapter notes).',
    },
    '148:364': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_364',
      note: 'Chapter 364: Kurapika avoiding a fight for legal reasons, Vincent distracted by what he takes for an attack on Oito, Bill closing in, the drained aura, the restraint and the poison behind his teeth. Added after independent verification (missing beat, the gate now at 360).',
    },
    '148:388': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_388',
      note: 'Chapter 388: the seed in the glass sprouting under Bill’s hands, Kurapika naming him an Enhancer whose ability makes its target grow, the loan through Stealth Dolphin (Yuri) and Bill’s worry about corruption. Added after independent verification (missing beat).',
    },
    '148:412': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_412',
      note: 'Chapters 401 and 412: Bill in the room and his two hypotheses on the activation (401); the Shimanu correction, the masculine and feminine names, the whisper, and Oito’s two tones since setting sail (412).',
    },
    '148:414': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_414',
      note: 'Chapter 414: negotiation as the realistic option, the pardon, the trap through Moonlight Act, Kurapika’s question, Bill no longer loyal to Beyond, protecting the Queen and Prince, stopping the contest and uniting the Association.',
    },
  },
  'shimanu': {
    '148:414': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_414',
      note: 'Chapters 404, 412 and 414: Kurapika’s instruction to prioritise Oito and the baby over housekeeping (404); the Shimano correction 48 hours before martial law (412); the diaper discovery when Oito and Kurapika fainted together, her duty, and her question on the baby’s treatment (414).',
    },
  },
  'rihan': {
    '148:374': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_374',
      note: 'Chapter 374: The Predator explanation identifies its user while he studies the beast’s smoke.',
    },
    '148:415': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_415',
      note: 'Chapters 402 and 415: the beast appearing after the treaty and the conditional-type deduction (402, day ten); the orders in Room 1005, the gun at Heisen’s head (no record), Room 1001 with Royal Army guards only, the ceasefire, and the hypothesis about Kurapika (415).',
    },
  },
  'saquelle': {
    '148:415': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_415',
      note: 'Chapters 413 and 415: Marayam’s unknown location left to Saquelle (413); the orders over the radio set fifteen minutes before, and Biscuit noticing the change in his aura (415).',
    },
  },
  'kanjidol': {
    '148:415': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_415',
      note: 'Chapters 413–415: the knife fifteen minutes before (413); the two sleeping guards, the excitement, Ridge (filed at 383, #1143) finding him and the self-defence claim, the leap (414); Ridge’s report that Kanjidol had killed the guards, and Kanjidol bound and bruised and smirking (415). His `captured` status at 415 is already filed. Ridge is a Hunter Association member per chapters 414 and 417.',
    },
  },
  'coventoba': {
    '148:374': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_374',
      note: 'Chapter 374, owner-checked gate (#1143), with Coventoba’s page: the breakfast, the coin behind the prince, the two guards, the coin handed over and its origin hidden, the coin of the day before, and its flower and number “1”.',
    },
    '148:376': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_376',
      note: 'Chapters 374 and 376: the third coin and Zhang Lei’s awareness (376), Coventoba’s reasoning about abilities and conditions (376), and his being the only one who knows of the first coin (374 chapter notes).',
    },
    '148:417': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_417',
      note: 'Chapters 404, 415 and 417: Kurapika on the person hiding the first coin (404); the panic in Room 1003 over the coin (415); the report on the manipulation and the request to be detained, the refusal, Gyo, taking up arms, the coins’ capabilities at “10”, and the order to keep holding his (417).',
    },
  },
  'salkov': {
    '148:386': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_386',
      note: 'Chapter 386 with Salkov’s page: the luminol test with no blood where Theta saw the body, his surprise that the prince already works on the four major principles, the faster Zetsu, the spar promised under one second, and his worry. Background from Chapter 362 (he and Theta the only Nen users among the bodyguards) and Chapter 385 (he watches over Theta after her failed attempt and says he will take over). Gate 386 is #1144’s owner-checked naming.',
    },
    '148:404': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_404',
      note: 'Chapters 402 and 404: 9.67 seconds on the treadmill while the prince plays on his phone, Zetsu since birth, a day against six months, the two explanations of Theta’s testimony (an ability in Zetsu, or her manipulation by the beast) and the jealousy (402); under 3.5 seconds in three days, the vow to get under one second within ten days or two weeks, and his fear of the spar (404). The jester-beast theory is left out. Also read: Chapter 402.',
    },
    '148:417': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_417',
      note: 'Chapters 415–417: no reaction to the martial-law announcement (415); the remembered handover of the gun and the plan to feign death, with its three instructions, Zetsu as the trigger, and his resolve for Theta’s sake, the kicked door, Salkov kneeling with his hands up and the shot (416); the head crushed under the boot, his doubts about the body and about Benjamin, the order to report exactly what he saw, the echo of the prince’s words, and the wound on Theta’s face only Nen users see (417). Benjamin’s order to escort him and Danjin to the Justice Bureau is left out: he is free in Room 1004 at 418, and the phase 4 inventory files no captured step. Also read: Chapter 415, Chapter 416.',
    },
    '148:418': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_418',
      note: 'Chapter 418: the body bag with another guard and his doubts over its weight and the smell, the will (no funeral, sendoffs or viewings, the viewings barred at the prince’s request in case Benjamin killed him), the aide’s blame and Salkov’s answer, the soldier’s threat of arrest, the corporal’s announcement (body kept until 6 a.m., Salkov alone carries the coffin), and Salkov’s own warning to Theta not to open it a second time. Vantine has no record and stays unnamed.',
    },
  },
  'bharate': {
    '148:389': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_389',
      note: 'Chapter 386 with Bharate’s page: at the table beside Famule when the aura from Room 1009 returns, up to guard the door at the doorbell, the shot and his confusion. Chapter 389: Kanjidol’s report goes over everyone present; #1144’s owner check places Bharate’s naming there. Also read: Chapter 386.',
    },
    '148:414': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_414',
      note: 'Chapter 414: Bharate and Rice on guard outside Room 1007, the two soldiers of Benjamin outside Room 1009, Rice reporting inside and Luzurus concluding that special martial law is beginning. The twelfth day comes from Bharate’s page.',
    },
  },
  'rice': {
    '148:389': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_389',
      note: 'Chapter 386 with Rice’s and Javietti’s pages: the intercom, the salute and the shout for Benjamin, the shot to the head, Rice shaken, Javietti armed and Rice’s answer. Chapter 389, from Rice’s page: calm when Kanjidol asks for his account again, with no explanation for the place. Gate 389 is #1144’s owner-checked naming in Kanjidol’s report. Also read: Chapter 386.',
    },
    '148:415': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_415',
      note: 'Chapters 414 and 415: Rice reporting, Basho offering to listen while Luzurus sleeps, the prince awake, the automatic rifles outside Room 1009, the start of special martial law and the order not to resist, Rice called aside (414); Luzurus and Rice gone from Room 1007 when martial law is declared (415). No status changes: Luzurus files none for leaving either. Also read: Chapter 414.',
    },
  },
  'javietti': {
    '148:389': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_389',
      note: 'Chapter 386 with Javietti’s page: armed, he runs to Rice and demands what happened, hears that Shikaku simply shot himself, and the guards examine the spot. Chapter 389, from Javietti’s page and #1144’s owner check: named in Kanjidol’s report, on guard in the living room with Rice at the time. Also read: Chapter 386.',
    },
    '148:411': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_411',
      note: 'Chapter 411: Javietti with Satobi at the second round of classes, the question about the extra guard, Satobi’s whispered reasons (Luzurus waits for the mafia trouble to settle, a reshuffle whoever becomes king, Nen for their future), the contact with Camilla’s guards and the maid they suspect. The twelfth day comes from Javietti’s page; his staying in the class (412) is left out.',
    },
  },
  'odessa': {
    '148:389': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_389',
      note: 'Chapter 389 with Odessa’s page: asleep in the break room with Gadeau, Macne and Scairt, Kanjidol’s suspicion of Odessa and Gadeau, his choice not to question them, and Basho’s warning that Duazul’s men may be plotting and hiding Nen. Gate 389 is #1144’s owner-checked naming by Basho.',
    },
  },
  'gadeau': {
    '148:389': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_389',
      note: 'Chapter 389 with Gadeau’s page: the diversion theory, the four asleep in the break room, the suspicion that Macne was manipulated to kill Luzurus, waiting rather than questioning, and Basho’s proposal that Luzurus rejects. Gate 389 is #1144’s owner-checked naming by Basho.',
    },
    '148:411': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_411',
      note: 'Chapter 411 with Gadeau’s page: the extra representative of Luzurus, placed in the introductory class, contempt for Satobi’s order to stay together and wait, and his aim to target Woble for a promotion. The twelfth day comes from the page; the spelling Gateau at 411 is left to the record, which keeps Gadeau.',
    },
  },
  'macne': {
    '148:389': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_389',
      note: 'Chapter 389 with Macne’s page: asleep with Scairt, Odessa and Gadeau, Kanjidol’s guess that Macne was manipulated to kill Luzurus, his guard shift that afternoon, Kanjidol’s choice not to interfere, and Basho’s proposal that Luzurus rejects. His report at 415 that the prince is gone is a bare appearance and has no story.',
    },
  },
  'scairt': {
    '148:389': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_389',
      note: 'Chapter 389 with Scairt’s page: asleep with Macne and two of Duazul’s soldiers, Kanjidol’s doubt that the two could act without waking the Hunter, and Basho’s proposal that Luzurus rejects. Background from Chapter 362: the year it takes to see Nen and Luzurus giving up the idea, on the first day per Scairt’s page. Also read: Chapter 362.',
    },
  },
  'umanma': {
    '148:389': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_389',
      note: 'Chapter 389 with Umanma’s page: Camilla under watch, the meeting on whether Shikaku used the Have-Nots’ kind of curse, the Nen exorcist on standby and Umanma’s acceptance at the risk of her life. Background from Chapter 373: Camilla’s guards try to talk her out of pursuing. The captain (Sarahell) has no record and stays unnamed. Also read: Chapter 373.',
    },
  },
  'nukuocon': {
    '148:389': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_389',
      note: 'Chapter 389 with Nukuocon’s page: the Have-Nots as curse assassins assigned to rival princes, Salé-salé already dead (382), and the new task with Cavic to find the other camps’ exorcists, without trouble for Camilla. The trial speech of Chapter 376 is left out: its synopsis gives it to Nukuocon, but its notes give it to the captain of the guards.',
    },
  },
  'cavic': {
    '148:389': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_389',
      note: 'Chapter 389 with Cavic’s page: one of Camilla’s Have-Not curse assassins, Momoze already killed (368), and the reassignment with Nukuocon to find the other camps’ exorcists.',
    },
  },
  'connelly': {
    '148:393': {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_393',
      note: 'Chapter 393: the corporal’s offer on the Heil-Ly hideout, Connelly, a Xi-Yu lieutenant, with the paper bag of money, Room 3101 with Hinrigh and Ken’i, and the corporal vanishing inside; Hinrigh names Corporal Maizan here. Background from Chapter 378 and Connelly’s page: Hinrigh’s orders to search the manifest and to have the Queen order ID and ticket checks. Also read: Chapter 378.',
    },
  },
  'noko': {
    37: {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_64',
      note: 'Manga only (the record’s source). Chapter 64: back on Whale Island, Gon tells Killua the island is an outpost for fishermen far from home with few permanent residents, and the only other child is a girl named Noko. Chapter 1, from Noko’s page: at the front of the crowd for the swamp’s biggest fish, and smiling at the docks when Gon leaves (the 2011 anime has her crying). Her mentions at 205 and her picture at 414 are bare appearances.',
    },
  },
  'michael': {
    66: {
      source: 'https://hunterxhunter.fandom.com/wiki/Chapter_148',
      note: 'Manga only (the record’s source; episode 66’s synopsis shows only a man). Chapter 148: the Kiriko disguised as humans, apartment 503 and the intercom, 603, the card for a shop by the station, the cashier, the door and the lift down to the exam site.',
    },
  },
  'chimera-ant-queen': {
    77: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_77_(2011)',
      note: 'Episode 77 and chapters 186–187: the cave, fish and a bat, bigger prey needed to recover and give birth to the King (186; episodes 76–77), rows of eggs on the ceiling and the order to the soldiers (187; dozens in episode 77), the two children taken by a crab-like soldier and eaten, and her wanting more. Her record’s gate. Also read: Chapter 186, Chapter 187, Episode 76 (2011).',
    },
    78: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_78_(2011)',
      note: 'Episode 78 and chapter 188: the telepathic summons of the Squadron Leaders, her focus on bearing the King, the request for names and her leave to do as they wish, her fascination with their individuality and her question about human blood, and the three large eggs on the ceiling she will name herself. The ant who asks has no record and Colt and Zazan open later, so no one is named; the nest’s log tells the same scene at this gate and already uses the term Squadron Leaders. Also read: Chapter 188.',
    },
    91: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_91_(2011)',
      note: 'Episode 91 and chapters 212–213: labour (212), the King tearing his way out and her grave wounds, his demand for food, the Squadron Leader killed by his tail as he runs to her, Neferpitou’s answer that she is of no use now, and the white flag to Morel and Knov to save her (213). Colt and Peggy are not named: Colt opens at 214 / 92 and Peggy is the manga’s alone. Also read: Chapter 212, Chapter 213.',
    },
    92: {
      source: 'https://hunterxhunter.fandom.com/wiki/Episode_92_(2011)',
      note: 'Episode 92 and chapter 215: the surgeons, Colt’s offered organs, the telepathic question about her son and Colt’s answer, her purpose fulfilled, the name Meruem and its meaning, and her death; her deceased status sits at the same pair. Colt’s lie about herbs is the manga’s alone and left out. Also read: Chapter 215.',
    },
  },
}
