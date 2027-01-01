# Game of Thrones, season 8: the season-7 cards it makes untrue

Research for #2634, part of the eighth stage (#2631): HBO season 8, episodes
68–73, show only. Stage 7 checked its relationship cards to stay true
through 67. This inventory lists every card a season-7 snapshot (episodes 61–67)
carries to 73, the show's end, and says whether season 8 makes it untrue.

- **Scope.** Every owner whose last show snapshot is told in 61–67: their cards
  in the `oldtown7`, `north7`, `south7`, `kingsLanding7`, `dragonstone7` and
  `beyond7` blocks of `season-1`, `season-2`, `season-3`, `season-5` and
  `season-6.relationships.ts`, Tyene Sand's `dorne7` block in
  `season-5.relationships.ts`, and the season-7 records of
  `season-7.relationships.ts` (Ned Umber, Dickon Tarly, Lyanna Stark, Rhaegar
  Targaryen). The list came from `cardRanges` at every episode, as
  `npm run archive:cards` prints it.
- **Changed at N.** A snapshot at N, in the owner's `*7` block, copies the one
  before it with the stale card swapped for one that stays true through 73. The
  page keeps its people and its five-card limit. An owner who dies in season 8
  gets the snapshot at the death, with each card worded to stay true through 73,
  when a card needs rewording; an owner whose cards all hold gets no snapshot.
  The new card says only the fact that makes the old one false; what the owner
  does in season 8 is the relationships children's (#2641–#2658). Pins are in
  `thronesSeason8StaleCards.test.ts`.
- **What counts as untrue.** A type or opener naming a title the person no
  longer holds (King in the North, Queen, Hand of the Queen, Lady of Winterfell,
  Lord Commander, Brotherhood leader, interpreter, squire) or a living title
  after a death; a present-tense state that ends ("who holds Yara", "now Jaime's
  man", "the queen he serves"); a belief the owner learns is wrong (Sansa's and
  Arya's "half-brother"). Scene narration in the historical present, kin types
  and vocations (red priest, knight, smith) stay, as stage 7 left them.
- **Flagged by stage 7's reviews.** Cersei as "Queen" on Olenna's and Randyll's
  pages (changed at 72); Tyrion as "Hand of the Queen" (changed at 73 on every
  page that carries it); `smRandyll65` (changed at 68); every "King in the
  North" card (changed at 68, where Jon has given up his crown). Two flags are
  not carried to 73: Jaime's "Enemy queen" card on Daenerys (`jaiDaenerys64`)
  and Bronn's promised castle (`jaiBronn64`, `brnJaime64`) leave the page at
  Jaime's and Bronn's 67 snapshots.
- **Sources.** The Game of Thrones Wiki's synopses of "Winterfell" (729847), "A
  Knight of the Seven Kingdoms" (729922), "The Long Night" (717684), "The Last
  of the Starks" (749435), "The Bells" (749465) and "The Iron Throne" (742992),
  with "The Dragon and the Wolf" (67) for Jaime leaving Cersei, and the Jon Snow
  and Robett Glover pages for Jon giving up his crown at 68 ("Jon responds that
  he gave up his crown"; "After Jon steps down as King in the North"). All were
  read through the wiki's API and are pinned in `sources.json`.
- **Verifier corrections.** Two independent reads of the branch moved every
  "King in the North" card from 73 (or the owner's death) to 68, and found
  eleven more cards that season 8 makes untrue. Those are Dickon's on Jaime (at
  67), Yara's on Daenerys, Davos's and Grey Worm's on Missandei, Sandor's,
  Thoros's and Tormund's on Beric, Tormund's on the Night King, Tyrion's on
  Jaime, and Robett's and Yohn's on Sansa at 68. Brienne's card on Arya and
  Meera's on Bran were reworded in place at 64. Review round 1 renamed the
  openers of six new cards that kept a living title, and found three more stale
  cards: Ellaria's on Cersei, and Randyll's and Dickon's on Daenerys. Review
  round 2 retyped Yara's card on Ellaria at 68, when Theon frees her.
- **Later groups.** The Winterfell group (#2642) builds its 68 and 69 snapshots
  on these pages: its cards are merged into the sweep's 68 snapshots, and the
  later ones copy its pages. It rewrites Daenerys's card on Jon at 69, and
  rewords its own new cards on Grey Worm's and Podrick's pages at 71 and 73, as
  this sweep did. The aftermath's returning characters (#2658) rewrite the 73
  snapshots of Jon, Daenerys, Tyrion, Grey Worm, Davos, Bronn, Brienne, Podrick,
  Sansa, Yara and Tormund: their cards on each other at 73 now tell the finale,
  and the sweep's 73 cards on the people listed here are gone, while
  `podTyrion73` and `brnPodrick73` stay as finished season-7 scenes (see
  game-of-thrones-season-8-aftermath.md). The tables below list the season-7
  cards as the sweep found them.

## arya-stark

| Card on          | Opened | Status            | Reason                                                                                                                                                                                                                                                                    |
| ---------------- | ------ | ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| jon-snow         | 62     | changed at 68, 71 | The “King in the North” type: Jon has given up his crown to Daenerys by “Winterfell” (68), and is called Warden of the North there. The body is Hot Pie’s news at 62, which stays true. Bran tells Sansa and Arya whose son Jon is (71): “Her half-brother” ends for her. |
| bran-stark       | 64     | still true        | Kin, and finished scenes; season 8 makes none of it false.                                                                                                                                                                                                                |
| brienne-of-tarth | 64     | still true        | The sparring at 64 is finished.                                                                                                                                                                                                                                           |
| petyr-baelish    | 67     | still true        | Petyr’s trial and death are finished (67).                                                                                                                                                                                                                                |
| sansa-stark      | 67     | still true        | Kin, and finished scenes; season 8 makes none of it false.                                                                                                                                                                                                                |

## asha-greyjoy

| Card on            | Opened | Status        | Reason                                                                                                                            |
| ------------------ | ------ | ------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| theon-greyjoy      | 62     | still true    | Brother; Theon’s death (70) leaves a kin card true, and the 62 scene is finished.                                                 |
| daenerys-targaryen | 62     | changed at 73 | Daenerys dies (73): “The dragon queen, whom Yara backs” is a living title and a present state.                                    |
| euron-greyjoy      | 63     | still true    | “Uncle”; the parade is finished.                                                                                                  |
| cersei-lannister   | 63     | changed at 72 | Cersei dies (72): the bare “Queen” is a living title. The opener now reads “Cersei, then queen in King’s Landing”.                |
| ellaria-sand       | 63     | changed at 68 | Theon frees Yara from Euron’s ship (68): “Fellow prisoner” ends. It is retyped “Captured with her”, as on Ellaria’s card on Yara. |

## benjen-stark

| Card on         | Opened | Status     | Reason                                |
| --------------- | ------ | ---------- | ------------------------------------- |
| eddard-stark    | 9      | still true | Kin, already past.                    |
| three-eyed-crow | 56     | still true | “Late greenseer”; already past.       |
| jon-snow        | 66     | still true | Benjen’s last stand (66) is finished. |
| bran-stark      | 66     | still true | Benjen’s rescue (66) is finished.     |
| meera-reed      | 66     | still true | Benjen’s rescue (66) is finished.     |

## beric-dondarrion

| Card on        | Opened | Status        | Reason                                                                                                                                         |
| -------------- | ------ | ------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| thoros-of-myr  | 66     | still true    | “Red priest” is what Thoros was.                                                                                                               |
| jon-snow       | 66     | changed at 68 | The “King in the North” type and opener: Jon has given up his crown to Daenerys by “Winterfell” (68), and is called Warden of the North there. |
| sandor-clegane | 66     | still true    | “Companion”; “they will meet again” is reported speech, and they do (69).                                                                      |
| gendry         | 66     | still true    | “Smith he sold”; finished.                                                                                                                     |
| tormund        | 67     | still true    | “Companion”; the Eastwatch scene is finished.                                                                                                  |

## bran-stark

| Card on           | Opened | Status     | Reason                                                     |
| ----------------- | ------ | ---------- | ---------------------------------------------------------- |
| petyr-baelish     | 67     | still true | Petyr’s trial and death are finished (67).                 |
| samwell-tarly     | 67     | still true | Finished scenes; season 8 makes none of it false.          |
| lyanna-stark      | 67     | still true | Kin, and finished scenes; season 8 makes none of it false. |
| rhaegar-targaryen | 67     | still true | Kin, and finished scenes; season 8 makes none of it false. |
| jon-snow          | 67     | still true | Bran keeps the truth he told Sam; season 8 confirms it.    |

## brienne-of-tarth

| Card on         | Opened | Status        | Reason                                                                                                                                                               |
| --------------- | ------ | ------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| arya-stark      | 64     | still true    | Reworded in place at 64: “home at Winterfell with her sister and brother” ended when Arya rode south (71). It now reads “back at Winterfell when Brienne meets her”. |
| sansa-stark     | 66     | changed at 73 | Brienne leads Bran’s Kingsguard (73): “Lady she serves” ends.                                                                                                        |
| jaime-lannister | 67     | still true    | “Old companion”; the Dragonpit scene is finished.                                                                                                                    |
| sandor-clegane  | 67     | still true    | “Old opponent”; finished.                                                                                                                                            |
| podrick-payne   | 67     | changed at 73 | Podrick is a knight (73): “Squire” ends.                                                                                                                             |

## bronn

| Card on            | Opened | Status        | Reason                                                                                                                                               |
| ------------------ | ------ | ------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| daenerys-targaryen | 64     | changed at 71 | Bronn takes Tyrion’s offer of Highgarden and bets on Daenerys (71): “Enemy queen” ends.                                                              |
| jaime-lannister    | 67     | still true    | “Friend”: Bronn takes Cersei’s offer at 68 but never carries it out; he spares Jaime and Tyrion at 71 and is paid instead, so the friendship stands. |
| tyrion-lannister   | 67     | changed at 73 | “Tyrion, Daenerys’s Hand”: Tyrion resigns as Hand of the Queen (73).                                                                                 |
| podrick-payne      | 67     | changed at 73 | Podrick is a knight (73): “Brienne’s squire” ends.                                                                                                   |

## cersei-lannister

| Card on            | Opened | Status        | Reason                                                                                                                         |
| ------------------ | ------ | ------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| jaime-lannister    | 67     | still true    | Brother and lover; the 67 scene is finished, and their death together (72) does not contradict it.                             |
| tyrion-lannister   | 67     | still true    | Brother; the promise “she did not mean to keep” is what Jaime reveals at 69.                                                   |
| euron-greyjoy      | 67     | changed at 72 | Cersei dies (72); “The king of the Iron Islands” is a living title: Euron dies the same night.                                 |
| daenerys-targaryen | 67     | changed at 72 | Cersei dies (72); “Enemy queen” is a living title past Daenerys’s death (73).                                                  |
| jon-snow           | 67     | changed at 68 | “The King in the North”: Jon has given up his crown to Daenerys by “Winterfell” (68), and is called Warden of the North there. |

## daenerys-targaryen

| Card on          | Opened | Status        | Reason                                                                                                                                             |
| ---------------- | ------ | ------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| jon-snow         | 67     | changed at 68 | Daenerys dies (73); “The King in the North”: Jon has given up his crown to Daenerys by “Winterfell” (68), and is called Warden of the North there. |
| cersei-lannister | 67     | changed at 72 | Cersei dies (72): “The queen who sits on the Iron Throne” ends.                                                                                    |
| tyrion-lannister | 67     | changed at 73 | Tyrion resigns as her Hand before Daenerys dies (73).                                                                                              |
| jorah-mormont    | 67     | still true    | “Her knight” and the 67 scene stay true after Jorah dies (70).                                                                                     |
| viserion         | 67     | still true    | Viserion was killed and raised; his second death (70) does not contradict it.                                                                      |

## davos-seaworth

| Card on          | Opened | Status        | Reason                                                                                                            |
| ---------------- | ------ | ------------- | ----------------------------------------------------------------------------------------------------------------- |
| melisandre       | 60     | still true    | “Enemy”; his oath to kill her is what he moves to keep at 70.                                                     |
| missandei        | 64     | changed at 71 | Missandei is executed (71): “The queen’s interpreter” is a living office.                                         |
| tyrion-lannister | 65     | changed at 73 | “Hand of the Queen”: Tyrion resigns as Hand of the Queen (73).                                                    |
| gendry           | 66     | still true    | “Old friend”; finished.                                                                                           |
| jon-snow         | 66     | changed at 68 | “His king”: Jon has given up his crown to Daenerys by “Winterfell” (68), and is called Warden of the North there. |

## dickon-tarly

| Card on            | Opened | Status        | Reason                                                                                |
| ------------------ | ------ | ------------- | ------------------------------------------------------------------------------------- |
| samwell-tarly      | 62     | still true    | Kin, and finished scenes; season 8 makes none of it false.                            |
| jaime-lannister    | 64     | changed at 67 | Jaime leaves Cersei to fight the dead in the North (67): “who leads her armies” ends. |
| randyll-tarly      | 65     | still true    | Kin, and finished scenes; season 8 makes none of it false.                            |
| daenerys-targaryen | 65     | changed at 73 | Daenerys dies (73): the opener “The Targaryen queen” is a living title.               |
| tyrion-lannister   | 65     | changed at 73 | “Hand of the Queen”: Tyrion resigns as Hand of the Queen (73).                        |

## ellaria-sand

| Card on          | Opened | Status        | Reason                                                      |
| ---------------- | ------ | ------------- | ----------------------------------------------------------- |
| cersei-lannister | 63     | changed at 72 | Cersei dies (72): the opener “The queen” is a living title. |
| tyene-sand       | 63     | still true    | Kin; finished.                                              |
| euron-greyjoy    | 63     | still true    | “Captor”; the parade is finished.                           |
| gregor-clegane   | 63     | still true    | “Enemy”; the cell scene is finished.                        |
| asha-greyjoy     | 63     | still true    | “Captured with her”; finished.                              |

## euron-greyjoy

| Card on            | Opened | Status        | Reason                                                                                                                                                                          |
| ------------------ | ------ | ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| cersei-lannister   | 67     | changed at 72 | Euron dies (72): “The queen, his ally” after Cersei’s death.                                                                                                                    |
| theon-greyjoy      | 67     | still true    | “Nephew”; the Dragonpit scene is finished.                                                                                                                                      |
| tyrion-lannister   | 67     | changed at 72 | Euron dies (72); the opener “Daenerys’s Hand” ends at 73 (Tyrion resigns as Hand of the Queen), so it now names the past scene: “who came to the Dragonpit as Daenerys’s Hand”. |
| daenerys-targaryen | 67     | changed at 72 | Euron dies (72); “Enemy queen” and “The dragon queen” are living titles past Daenerys’s death (73).                                                                             |
| jon-snow           | 67     | changed at 72 | Euron dies (72); “Daenerys’s ally” ends when Jon kills her (73).                                                                                                                |

## gendry

| Card on          | Opened | Status        | Reason                                                                                                |
| ---------------- | ------ | ------------- | ----------------------------------------------------------------------------------------------------- |
| jon-snow         | 66     | changed at 68 | Jon has given up his crown to Daenerys by “Winterfell” (68), and is called Warden of the North there. |
| davos-seaworth   | 66     | still true    | “Old friend”; finished.                                                                               |
| tormund          | 66     | still true    | “Wildling”; finished.                                                                                 |
| sandor-clegane   | 66     | still true    | “Companion”; finished.                                                                                |
| beric-dondarrion | 66     | still true    | “Leader who sold him”; finished.                                                                      |

## gilly

| Card on       | Opened | Status     | Reason                                                                                               |
| ------------- | ------ | ---------- | ---------------------------------------------------------------------------------------------------- |
| craster       | 24     | still true | Kin; already past.                                                                                   |
| aemon         | 47     | still true | “Late maester”; already past.                                                                        |
| randyll-tarly | 65     | still true | Gilly never learns of the burning on screen, but the card states it as a fact, not as her knowledge. |
| samwell-tarly | 67     | still true | “Lover”; they stay together (71).                                                                    |

## gregor-clegane

| Card on          | Opened | Status        | Reason                                                                          |
| ---------------- | ------ | ------------- | ------------------------------------------------------------------------------- |
| qyburn           | 52     | still true    | “Healer”; finished scenes.                                                      |
| cersei-lannister | 67     | changed at 72 | Gregor dies (72): “Queen he guards” ends.                                       |
| sandor-clegane   | 67     | still true    | Reports Sandor’s threat at the Dragonpit (67); their fight at 72 keeps it true. |
| tyrion-lannister | 67     | changed at 72 | Gregor dies (72); “The queen’s brother” is a living title after Cersei’s death. |
| jaime-lannister  | 67     | changed at 72 | Gregor dies (72); “The queen’s brother” is a living title after Cersei’s death. |

## grey-worm

| Card on            | Opened | Status        | Reason                                                                              |
| ------------------ | ------ | ------------- | ----------------------------------------------------------------------------------- |
| daario-naharis     | 60     | still true    | “Comrade in arms”; Daario is not in season 8.                                       |
| missandei          | 62     | changed at 71 | Missandei is executed (71): the opener “Daenerys’s interpreter” is a living office. |
| daenerys-targaryen | 62     | changed at 73 | Daenerys dies (73): “Queen” and “the queen he serves” end.                          |
| tyrion-lannister   | 63     | changed at 73 | “Hand of the Queen”: Tyrion resigns as Hand of the Queen (73).                      |
| euron-greyjoy      | 63     | still true    | “Enemy”; Casterly Rock is finished.                                                 |

## hot-pie

| Card on          | Opened | Status     | Reason                                                                       |
| ---------------- | ------ | ---------- | ---------------------------------------------------------------------------- |
| gendry           | 23     | still true | “Friend”; finished.                                                          |
| thoros-of-myr    | 23     | still true | “Outlaw priest”; finished.                                                   |
| brienne-of-tarth | 37     | still true | A finished scene at the inn.                                                 |
| podrick-payne    | 37     | still true | “The squire travelling with Brienne” describes the 37 scene.                 |
| arya-stark       | 62     | still true | “Jon is King in the North” is what Hot Pie tells her at 62, reported speech. |

## jaime-lannister

| Card on          | Opened | Status        | Reason                                                                                                                                               |
| ---------------- | ------ | ------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| cersei-lannister | 67     | changed at 72 | Jaime dies (72): “Queen” and “the queen” after Cersei’s death.                                                                                       |
| tyrion-lannister | 67     | still true    | Brother; the 67 scene is finished.                                                                                                                   |
| brienne-of-tarth | 67     | still true    | “Old companion” and the Dragonpit scene hold; their later nights (71) do not contradict it.                                                          |
| euron-greyjoy    | 67     | still true    | “Rival”; the Dragonpit scene is finished.                                                                                                            |
| bronn            | 67     | still true    | “Friend”: Bronn takes Cersei’s offer at 68 but never carries it out; he spares Jaime and Tyrion at 71 and is paid instead, so the friendship stands. |

## jon-snow

| Card on            | Opened | Status        | Reason                                                                                     |
| ------------------ | ------ | ------------- | ------------------------------------------------------------------------------------------ |
| daenerys-targaryen | 67     | changed at 73 | Daenerys dies (73): “the queen he has pledged himself to” ends.                            |
| cersei-lannister   | 67     | changed at 72 | Cersei dies (72): “Queen on the Iron Throne” ends. #2724 later gives Jon's slot to Tyrion. |
| theon-greyjoy      | 67     | still true    | “Old companion”; the 67 scene is finished, and Theon’s death (70) does not contradict it.  |
| lyanna-stark       | 67     | still true    | The parentage Sam tells Jon at 68; nothing in season 8 contradicts it.                     |
| rhaegar-targaryen  | 67     | still true    | The parentage Sam tells Jon at 68; nothing in season 8 contradicts it.                     |

## jorah-mormont

| Card on            | Opened | Status        | Reason                                                                                                                                         |
| ------------------ | ------ | ------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| samwell-tarly      | 63     | still true    | “Healer”; finished.                                                                                                                            |
| jon-snow           | 66     | changed at 68 | The “King in the North” type and opener: Jon has given up his crown to Daenerys by “Winterfell” (68), and is called Warden of the North there. |
| thoros-of-myr      | 66     | still true    | “Old comrade”; finished.                                                                                                                       |
| jeor-mormont       | 66     | still true    | Kin; finished.                                                                                                                                 |
| daenerys-targaryen | 67     | changed at 70 | Jorah dies (70): “the queen he loves”, and a bare “Queen” past Daenerys’s death (73).                                                          |

## lyanna-mormont

| Card on        | Opened | Status        | Reason                                                                                                            |
| -------------- | ------ | ------------- | ----------------------------------------------------------------------------------------------------------------- |
| davos-seaworth | 57     | still true    | “Envoy”; the 57 pledge is finished.                                                                               |
| maege-mormont  | 57     | still true    | Kin; already past.                                                                                                |
| wyman-manderly | 60     | still true    | “Northern lord”; the 60 council is finished.                                                                      |
| robett-glover  | 61     | still true    | “Northern lord”; Robett is still Lord of Deepwood Motte (68).                                                     |
| jon-snow       | 62     | changed at 68 | “Her king”: Jon has given up his crown to Daenerys by “Winterfell” (68), and is called Warden of the North there. |

## lyanna-stark

| Card on           | Opened | Status     | Reason                                                     |
| ----------------- | ------ | ---------- | ---------------------------------------------------------- |
| rhaegar-targaryen | 67     | still true | Kin, and finished scenes; season 8 makes none of it false. |
| jon-snow          | 67     | still true | Kin, and finished scenes; season 8 makes none of it false. |
| eddard-stark      | 67     | still true | Kin, and finished scenes; season 8 makes none of it false. |
| bran-stark        | 67     | still true | Kin, and finished scenes; season 8 makes none of it false. |
| robert-baratheon  | 67     | still true | Kin, and finished scenes; season 8 makes none of it false. |

## meera-reed

| Card on         | Opened | Status        | Reason                                                                                                                                        |
| --------------- | ------ | ------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| jojen-reed      | 40     | still true    | Kin; finished.                                                                                                                                |
| hodor           | 55     | still true    | “Former companion”; finished.                                                                                                                 |
| eddison-tollett | 61     | changed at 70 | Edd dies (70): “Acting Lord Commander” and “The head of the Night’s Watch” are living titles.                                                 |
| bran-stark      | 64     | still true    | Reworded in place at 64: “Bran, safe at Winterfell” ended when Bran left to be king (73). It now reads “whom she brought safe to Winterfell”. |
| benjen-stark    | 66     | still true    | “Rescuer”; finished.                                                                                                                          |

## melisandre

| Card on            | Opened | Status        | Reason                                                                                                                              |
| ------------------ | ------ | ------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| stannis-baratheon  | 53     | still true    | “Late king”; already past.                                                                                                          |
| davos-seaworth     | 60     | still true    | “Enemy”; the 60 scene is finished.                                                                                                  |
| daenerys-targaryen | 62     | changed at 70 | Melisandre dies (70); “Targaryen queen” is a living title past Daenerys’s death (73).                                               |
| jon-snow           | 62     | changed at 68 | The “King in the North” type: Jon has given up his crown to Daenerys by “Winterfell” (68), and is called Warden of the North there. |
| varys              | 63     | changed at 70 | Melisandre dies (70); “who advises the queen” ends when Varys is burned (72).                                                       |

## missandei

| Card on            | Opened | Status        | Reason                                                                                                                                         |
| ------------------ | ------ | ------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| tyrion-lannister   | 60     | changed at 71 | Missandei dies (71); “Hand of the Queen”: Tyrion resigns as Hand of the Queen (73).                                                            |
| daenerys-targaryen | 62     | changed at 71 | Missandei dies (71): “the queen she serves”, and a bare “Queen” past Daenerys’s death (73).                                                    |
| grey-worm          | 64     | still true    | “Beloved”; the 64 scene is finished.                                                                                                           |
| jon-snow           | 64     | changed at 68 | The “King in the North” type and opener: Jon has given up his crown to Daenerys by “Winterfell” (68), and is called Warden of the North there. |
| davos-seaworth     | 64     | changed at 71 | Missandei dies (71); “Jon’s adviser” ends when Jon goes to the Watch (73).                                                                     |

## ned-umber

| Card on     | Opened | Status        | Reason                                                                                                                                                                   |
| ----------- | ------ | ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| jon-snow    | 61     | changed at 68 | Ned Umber dies (68); his death snapshot drops “King in the North”. Jon has given up his crown to Daenerys by “Winterfell” (68), and is called Warden of the North there. |
| sansa-stark | 61     | changed at 68 | Ned Umber dies (68); “Lady of House Stark” becomes “Lord Eddard’s daughter”, since Sansa is crowned Queen in the North (73).                                             |

## nymeria

| Card on           | Opened | Status     | Reason                         |
| ----------------- | ------ | ---------- | ------------------------------ |
| joffrey-baratheon | 2      | still true | A finished scene.              |
| arya-stark        | 62     | still true | Nymeria has no season-8 scene. |

## olenna-tyrell

| Card on            | Opened | Status        | Reason                                                                                                                              |
| ------------------ | ------ | ------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| margaery-tyrell    | 60     | still true    | Kin; already past.                                                                                                                  |
| daenerys-targaryen | 62     | changed at 73 | Daenerys dies (73): “Queen she backs” and the opener “The Targaryen queen” end.                                                     |
| jaime-lannister    | 63     | still true    | “Enemy commander”; the Highgarden scene is finished.                                                                                |
| joffrey-baratheon  | 63     | still true    | Kin by marriage; already past.                                                                                                      |
| cersei-lannister   | 63     | changed at 72 | Cersei dies (72): the bare “Queen” is a living title. The opener now reads “Cersei, whose army took Highgarden”, in the past tense. |

## petyr-baelish

| Card on     | Opened | Status        | Reason                                                                                                                          |
| ----------- | ------ | ------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| jon-snow    | 62     | changed at 68 | Jon has given up his crown to Daenerys by “Winterfell” (68), and is called Warden of the North there.                           |
| sansa-stark | 67     | changed at 73 | Sansa is crowned Queen in the North (73): “Lady of Winterfell” ends; the opener dates the scene with “then Lady of Winterfell”. |
| arya-stark  | 67     | still true    | Kin, and finished scenes; season 8 makes none of it false.                                                                      |
| bran-stark  | 67     | still true    | Kin, and finished scenes; season 8 makes none of it false.                                                                      |
| yohn-royce  | 67     | still true    | Yohn is still Lord of Runestone at the Dragonpit council (73).                                                                  |

## podrick-payne

| Card on          | Opened | Status        | Reason                                                                |
| ---------------- | ------ | ------------- | --------------------------------------------------------------------- |
| sansa-stark      | 58     | changed at 73 | Brienne leads Bran’s Kingsguard (73): “The lady Brienne serves” ends. |
| tormund          | 61     | still true    | “Wildling”; finished.                                                 |
| brienne-of-tarth | 67     | changed at 73 | Podrick is a knight (73): “Lady he squires for” ends.                 |
| bronn            | 67     | changed at 68 | Bronn takes Cersei’s gold to kill Jaime (68): “now Jaime’s man” ends. |
| tyrion-lannister | 67     | changed at 73 | “now Daenerys’s Hand”: Tyrion resigns as Hand of the Queen (73).      |

## qyburn

| Card on            | Opened | Status        | Reason                                                                                                  |
| ------------------ | ------ | ------------- | ------------------------------------------------------------------------------------------------------- |
| daenerys-targaryen | 62     | changed at 72 | Qyburn dies (72); “Enemy queen” and “The Targaryen queen” are living titles past Daenerys’s death (73). |
| gregor-clegane     | 62     | still true    | “Subject”: the Mountain he remade; Gregor’s killing him (72) does not contradict it.                    |
| ellaria-sand       | 63     | still true    | “Prisoner”; season 8 does not show Ellaria.                                                             |
| cersei-lannister   | 67     | changed at 72 | Qyburn dies (72): “the queen he serves as Hand” ends.                                                   |
| jon-snow           | 67     | changed at 72 | Qyburn dies (72); “Daenerys’s ally” ends when Jon kills her (73).                                       |

## randyll-tarly

| Card on            | Opened | Status        | Reason                                                                  |
| ------------------ | ------ | ------------- | ----------------------------------------------------------------------- |
| samwell-tarly      | 56     | still true    | Kin, and finished scenes; season 8 makes none of it false.              |
| daenerys-targaryen | 65     | changed at 73 | Daenerys dies (73): the opener “The Targaryen queen” is a living title. |
| tyrion-lannister   | 65     | changed at 73 | “Hand of the Queen”: Tyrion resigns as Hand of the Queen (73).          |
| dickon-tarly       | 65     | still true    | Kin, and finished scenes; season 8 makes none of it false.              |
| cersei-lannister   | 65     | changed at 72 | Cersei dies (72): the bare “Queen” is a living title.                   |

## rhaegar-targaryen

| Card on            | Opened | Status     | Reason                                                     |
| ------------------ | ------ | ---------- | ---------------------------------------------------------- |
| lyanna-stark       | 67     | still true | Kin, and finished scenes; season 8 makes none of it false. |
| jon-snow           | 67     | still true | Kin, and finished scenes; season 8 makes none of it false. |
| robert-baratheon   | 67     | still true | Finished scenes; season 8 makes none of it false.          |
| daenerys-targaryen | 67     | still true | Kin, and finished scenes; season 8 makes none of it false. |

## robett-glover

| Card on        | Opened | Status            | Reason                                                                                                                  |
| -------------- | ------ | ----------------- | ----------------------------------------------------------------------------------------------------------------------- |
| robb-stark     | 57     | still true        | “Late king”; already past.                                                                                              |
| lyanna-mormont | 61     | changed at 70     | Lyanna Mormont dies (70): “Lady of Bear Island” and “The young lady of Bear Island” are living titles.                  |
| jon-snow       | 62     | changed at 68     | Jon has given up his crown to Daenerys by “Winterfell” (68), and is called Warden of the North there.                   |
| sansa-stark    | 65     | changed at 68, 73 | Jon is home (68): “who rules in his absence” ends. Sansa is crowned Queen in the North (73): “Lady of Winterfell” ends. |

## samwell-tarly

| Card on       | Opened | Status        | Reason                                                                                                             |
| ------------- | ------ | ------------- | ------------------------------------------------------------------------------------------------------------------ |
| jorah-mormont | 63     | still true    | The cure and Jorah’s return to Daenerys are finished scenes.                                                       |
| randyll-tarly | 65     | changed at 68 | Daenerys tells Sam that she executed his father and brother (68).                                                  |
| bran-stark    | 67     | still true    | Bran is still the Three-Eyed Raven when he is chosen king (73).                                                    |
| jon-snow      | 67     | still true    | “who left the Watch after the mutiny” stays past; his return to the Watch (73) is a new fact, not a contradiction. |
| gilly         | 67     | still true    | Sam and Gilly stay together; the 67 scene is finished.                                                             |

## sandor-clegane

| Card on          | Opened | Status        | Reason                                                                                                                                         |
| ---------------- | ------ | ------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| beric-dondarrion | 66     | changed at 70 | Beric dies (70): “Brotherhood leader” and “The lord of the Brotherhood” are living titles.                                                     |
| thoros-of-myr    | 66     | still true    | “Red priest” is what Thoros was.                                                                                                               |
| gregor-clegane   | 67     | still true    | “he still means to kill him” reports 67; Sandor goes after him at 72, which keeps it true.                                                     |
| brienne-of-tarth | 67     | still true    | “Old opponent”; finished.                                                                                                                      |
| jon-snow         | 67     | changed at 68 | The “King in the North” type and opener: Jon has given up his crown to Daenerys by “Winterfell” (68), and is called Warden of the North there. |

## sansa-stark

| Card on          | Opened | Status            | Reason                                                                                                                                                                                                                                                  |
| ---------------- | ------ | ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| brienne-of-tarth | 66     | changed at 73     | Brienne becomes Lady Commander of Bran’s Kingsguard (73): “Sworn sword” ends.                                                                                                                                                                           |
| petyr-baelish    | 67     | still true        | Petyr’s trial and death are finished (67).                                                                                                                                                                                                              |
| arya-stark       | 67     | still true        | Kin, and finished scenes; season 8 makes none of it false.                                                                                                                                                                                              |
| bran-stark       | 67     | still true        | Kin, and finished scenes; season 8 makes none of it false.                                                                                                                                                                                              |
| jon-snow         | 67     | changed at 68, 71 | The “King in the North” type: Jon has given up his crown to Daenerys by “Winterfell” (68), and is called Warden of the North there. The body moves to the past tense. Bran tells Sansa and Arya whose son Jon is (71): “Her half-brother” ends for her. |

## theon-greyjoy

| Card on            | Opened | Status        | Reason                                                                                                                         |
| ------------------ | ------ | ------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| sansa-stark        | 57     | still true    | Kin, and finished scenes; season 8 makes none of it false.                                                                     |
| daenerys-targaryen | 59     | still true    | “Ally”: the 59 meeting is finished; Theon dies backing her (70).                                                               |
| jon-snow           | 67     | changed at 68 | “now King in the North”: Jon has given up his crown to Daenerys by “Winterfell” (68), and is called Warden of the North there. |
| asha-greyjoy       | 67     | changed at 68 | Theon frees Yara from Euron’s ship (68): “Euron’s prisoner” ends.                                                              |
| euron-greyjoy      | 67     | changed at 68 | Theon frees Yara (68): “who holds Yara” ends.                                                                                  |

## thoros-of-myr

| Card on          | Opened | Status        | Reason                                                                                                |
| ---------------- | ------ | ------------- | ----------------------------------------------------------------------------------------------------- |
| jon-snow         | 65     | changed at 68 | Jon has given up his crown to Daenerys by “Winterfell” (68), and is called Warden of the North there. |
| sandor-clegane   | 66     | still true    | “Companion”; finished.                                                                                |
| beric-dondarrion | 66     | changed at 70 | Beric dies (70): “Brotherhood leader” is a living title.                                              |
| jorah-mormont    | 66     | still true    | “Old comrade”; finished.                                                                              |
| gendry           | 66     | still true    | “Young smith” is a vocation, and it stays true after Gendry is made Lord of Storm’s End (71).         |

## tormund

| Card on          | Opened | Status        | Reason                                                                                                |
| ---------------- | ------ | ------------- | ----------------------------------------------------------------------------------------------------- |
| brienne-of-tarth | 61     | changed at 73 | Brienne leads Bran’s Kingsguard (73): “Sansa’s sworn sword” ends.                                     |
| sandor-clegane   | 66     | still true    | “Companion”; finished.                                                                                |
| jon-snow         | 66     | changed at 68 | Jon has given up his crown to Daenerys by “Winterfell” (68), and is called Warden of the North there. |
| beric-dondarrion | 67     | changed at 70 | Beric dies (70): the opener “The lord of the Brotherhood” is a living title.                          |
| night-king       | 67     | changed at 70 | The Night King is destroyed (70): “The leader of the White Walkers” ends.                             |

## tyene-sand

| Card on          | Opened | Status        | Reason                                                                                                             |
| ---------------- | ------ | ------------- | ------------------------------------------------------------------------------------------------------------------ |
| ellaria-sand     | 63     | still true    | Kin, and finished scenes; season 8 makes none of it false.                                                         |
| oberyn-martell   | 63     | still true    | Kin, and finished scenes; season 8 makes none of it false.                                                         |
| cersei-lannister | 63     | changed at 72 | Cersei dies (72): the bare “Queen” is a living title. The opener now reads “Cersei, then queen in King’s Landing”. |
| euron-greyjoy    | 63     | still true    | “Captor”; the parade is finished.                                                                                  |

## tyrion-lannister

| Card on            | Opened | Status        | Reason                                                                                                                     |
| ------------------ | ------ | ------------- | -------------------------------------------------------------------------------------------------------------------------- |
| varys              | 65     | changed at 72 | Varys is burned after Tyrion gives him up (72): “who serves the queen with him” and “Ally” end.                            |
| cersei-lannister   | 67     | changed at 72 | Cersei dies (72): “His sister, the queen” ends.                                                                            |
| jaime-lannister    | 67     | changed at 72 | Jaime dies (72): “believes in the dead but cannot move Cersei” moves to the past.                                          |
| daenerys-targaryen | 67     | changed at 73 | Daenerys dies, after Tyrion resigns (73): “the queen he serves as Hand” ends.                                              |
| jon-snow           | 67     | changed at 68 | “King in the North”: Jon has given up his crown to Daenerys by “Winterfell” (68), and is called Warden of the North there. |

## varys

| Card on            | Opened | Status        | Reason                                                                                                                                                                                                                               |
| ------------------ | ------ | ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| melisandre         | 63     | still true    | Her prophecy that both will die in Westeros comes true (70, 72).                                                                                                                                                                     |
| ellaria-sand       | 63     | still true    | Ellaria’s capture is finished; season 8 does not name her.                                                                                                                                                                           |
| illyrio-mopatis    | 63     | still true    | A finished conversation; Illyrio has no season-8 scene.                                                                                                                                                                              |
| daenerys-targaryen | 65     | changed at 72 | Varys dies (72): “the queen he serves” ends.                                                                                                                                                                                         |
| tyrion-lannister   | 65     | changed at 72 | Varys dies (72), after Tyrion gives him up: “Ally” ends, and the opener “The queen’s Hand” ends at 73 (Tyrion resigns as Hand of the Queen), so it now names the past scene: “the queen’s Hand when Varys asked him to rein her in”. |

## wolkan

| Card on       | Opened | Status        | Reason                                                                                                |
| ------------- | ------ | ------------- | ----------------------------------------------------------------------------------------------------- |
| ramsay-snow   | 59     | still true    | “Former liege”; already past.                                                                         |
| jon-snow      | 61     | changed at 68 | Jon has given up his crown to Daenerys by “Winterfell” (68), and is called Warden of the North there. |
| sansa-stark   | 61     | changed at 73 | Sansa is crowned Queen in the North (73): “Lady of Winterfell” ends.                                  |
| bran-stark    | 65     | still true    | Kin, and finished scenes; season 8 makes none of it false.                                            |
| petyr-baelish | 67     | still true    | Petyr’s trial and death are finished (67).                                                            |

## yohn-royce

| Card on       | Opened | Status            | Reason                                                                                                                  |
| ------------- | ------ | ----------------- | ----------------------------------------------------------------------------------------------------------------------- |
| robin-arryn   | 54     | still true        | “Ward”; Robin, still Lord of the Vale, sits at the Dragonpit council (73).                                              |
| tormund       | 60     | still true        | “Wildling”; finished.                                                                                                   |
| jon-snow      | 62     | changed at 68     | Jon has given up his crown to Daenerys by “Winterfell” (68), and is called Warden of the North there.                   |
| sansa-stark   | 65     | changed at 68, 73 | Jon is home (68): “who rules in his absence” ends. Sansa is crowned Queen in the North (73): “Lady of Winterfell” ends. |
| petyr-baelish | 67     | still true        | Petyr’s trial and death are finished (67).                                                                              |

46 owners, 219 cards: 93 changed, 126 still true.
