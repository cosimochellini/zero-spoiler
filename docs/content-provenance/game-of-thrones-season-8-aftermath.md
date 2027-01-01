# Game of Thrones, season 8 characters: the aftermath

Research for #2655, the fifth cast group of the eighth stage (#2631, #2636): HBO
season 8, episodes 68–73. The books do not reach it. The group is the aftermath,
episode 73, "The Iron Throne": Daenerys's end, the Dragonpit council, King Bran
and the small council, the North, the Night's Watch and the free folk, and
King's Landing in 73.

- **Gates.** A character opens at the first explicit naming signal: the name
  said aloud or shown in a caption, in someone's quoted or reported speech
  included (`filing-records` §2, owner, 2026-11-26, #1145). Narration, the
  credits and a synopsis that reports a naming never count. Each gate cites its
  naming scene (#1425). A name only a transcript or the subtitles give stays
  pending (#2631). A corpse named on screen is filed (owner, #2601).
- **Scope.** New characters first named at 73. A character filed already gets no
  new record here; its finale steps are #2633's.
- **Show only.** A record filed here is `source: 'episode'`, with chapter 344
  only to order it (#852, #2631).
- **Not viewed.** The episode was not viewed. Facts come from the Game of
  Thrones Wiki's page for "The Iron Throne" (73): its synopsis, Firsts, Deaths,
  Cast, Quotes and Behind the scenes, and its Appearances subpage. Its Great
  Council in the Dragonpit, Prince of Dorne (The Iron Throne), Une, Nora, Ebrose
  and "A Song of Ice and Fire (Ebrose)" pages were read too. All were read
  through its API and pinned in `sources.json`.

Candidates come from the whole synopsis of 73 ("Queen of the ashes", "The Great
Council", "A dream of spring"), its Firsts, Deaths and Cast lists, its
Appearances subpage, the Great Council's page, and every person those sections
link to. The earlier groups' inventories (Winterfell, #2639; the Long Night,
#2643; King's Landing, #2647; the road south and the fall, #2651) are not
repeated here.

Counts: 1 filed, 0 pending, 1 other group's pending candidate checked again, the
rest omitted or returning.

Leads: `LEADS_BY_SEASON['season-8']` gets this group's three, Bran, Tyrion and
Sansa. Bran and Sansa carry `leadsNamed` waivers (`ruling:#2075`); a chapter-344
story already names Tyrion. Jon, Daenerys and Arya, whose scenes the episode
also tells, are the earlier groups' leads.

## Filed

- **Ebrose** (`ebrose`, show only). Gate **73**, "The Iron Throne": at the small
  council Sam hands Tyrion a book and says "Archmaester Ebrose's history of the
  wars following the death of King Robert" (the "A Song of Ice and Fire
  (Ebrose)" page, its Dialogue line, cited to the episode). The synopsis names
  him in narration only, and he is not seen there: the Appearances list him
  among the mentions. He was first seen, unnamed, at the Citadel in
  "Dragonstone" (61), a floor, and the Oldtown group (#2564) left him pending
  because no line it read from 60 to 67 says his name. A candidate seen earlier
  whose name is first said in a later window is filed there (`filing-records`
  §2, as Martha at 72, #2651). Role "Archmaester of the Citadel", status alive
  and affiliation the Citadel, all at 73. The log tells his season-7 scenes from
  his page, and the history Sam presents. The book's title is left out: the
  Italian dub's form was not heard. The books only speak of an Archmaester
  Ebrose (his page's "In the books"), so chapter 344 only orders the record.
  #2656 draws him as his history shut under a maester's chain. Owner check, as
  the Oldtown inventory left it: whether a line of 60, 61, 62, 63 or 65 says
  "Ebrose"; a naming there would move the gate to it. The Appearances subpage of
  60 lists "Archmaester Ebrose" under Mentions without the {{Unnamed}} tag; if
  his name is said at 60, the gate moves to 61.

## Relationships (#2657)

Ebrose gets one snapshot, `source: 'episode'` at chapter 344, in
`season-8.relationships.ts`. It opens at his gate, 73, the show's last episode,
and tells his season-7 scenes, where he is unnamed:

| Snapshot                                | Cards                                                                                                                                                                                                     |
| --------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Ebrose, 73, "The Iron Throne", his gate | Samwell (Former student who helped name his history), Jorah (Patient he gave up on), Bran (Sender of a letter he doubted), Tyrion (Man his history leaves out), Weyland (Maester whose body he dissected) |

The aftermath's row of `STAGE_8_GROUPS` lists him, and
`thronesSeason8NewcomersRelationships.test.ts` checks each card, in both
locales, closed at 72 and open at 73, with its type, and kept off the books'
pages.

- **Samwell**: the dissection of Weyland (61), Sam curing Jorah against his
  orders (62), the copying he sets Sam (63), and Sam's help with the history's
  title (73; Ebrose, Samwell Tarly, "A Song of Ice and Fire (Ebrose)").
- **Jorah**: Ebrose judges the greyscale too far gone (62), and the next morning
  finds Jorah cured and sees that Sam treated him (63; Ebrose, Jorah Mormont).
  Jorah dies at 70, so the card gives him no title.
- **Bran**: the Conclave doubts his message about the army of the dead, and the
  archmaesters agree to write to Winterfell (65; Ebrose, Eastwatch). Bran is
  king at 73, so the card names him by his father.
- **Tyrion**: Sam shows him the history at the small council and says he is not
  in it (73; the episode's synopsis, "A Song of Ice and Fire (Ebrose)").
- **Weyland**: Ebrose dissects the body with Sam and puts the death down to
  drink (61; Ebrose, Weyland).
- The book's title is left out of every card, as on his log.

Left out:

- **Daenerys** on Ebrose's page: he only speaks of her at the Conclave (65).
- **Wolkan**: the letter to Winterfell names no maester on Ebrose's page.
- **Returning characters' cards on Ebrose** (Samwell's, Tyrion's): #2658's,
  filed below.

## Relationships of the returning characters (#2658)

The season-8 snapshots of the returning characters "The Iron Throne" (73) ties
in, in new `aftermath8` blocks in the module that first filed each owner:
`season-1.relationships.ts` (Daenerys, Jon, Tyrion, Sansa, Arya, Bran, Bronn,
Podrick, Samwell, Edmure, Ghost), `season-2.relationships.ts` (Drogon, Brienne,
Davos, Yara) and `season-3.relationships.ts` (Grey Worm, Tormund). They are the
show's alone (`source: 'episode'`, chapter 344 only orders them). Each 73
snapshot starts from main's page at the count before, with the cards #2634,
#2642, #2646, #2650 and #2654 carry or filed, and applies this group's changes
on top. The pins are in `thronesSeason8AftermathReturningRelationships.test.ts`.

| Owner     | Built on   | New cards at 73 (person, type)                                                                                                                 | Left for the five-card cap |
| --------- | ---------- | ---------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------- |
| Daenerys  | 73 (#2634) | Jon (Lover and nephew who killed her), Tyrion (Former Hand), Grey Worm (Commander of the Unsullied), Drogon (Dragon)                           | Cersei, Varys              |
| Jon       | 73 (#2634) | Daenerys (Lover and aunt he killed), Tyrion (Friend), Arya (Cousin), Sansa (Cousin), Tormund (Friend)                                          | Sam, Varys (#2724)         |
| Tyrion    | 73 (#2634) | Daenerys (Queen he served), Jon (Friend), Jaime (Brother), Bran (King he serves as Hand), Ebrose (Archmaester whose history leaves Tyrion out) | Cersei, Varys              |
| Grey Worm | 73 (#2634) | Daenerys (Queen he served), Jon (Man who killed his queen), Tyrion (Former Hand of the Queen), Missandei (Late beloved)                        | Euron                      |
| Drogon    | 72         | Daenerys (Mother), Jon (Man he spared)                                                                                                         | none                       |
| Sansa     | 73 (#2634) | Bran (Brother, King of the Six Kingdoms), Jon (Cousin), Arya (Sister)                                                                          | Brienne                    |
| Arya      | 72         | Jon (Cousin), Sansa (Sister)                                                                                                                   | none                       |
| Bran      | 70         | Tyrion (Hand), Sansa (Sister), Jon (Cousin)                                                                                                    | Theon, Sam                 |
| Brienne   | 73 (#2634) | Jaime (Late lover), Bran (King she guards), Podrick (Knight of the Kingsguard)                                                                 | Arya                       |
| Podrick   | 73 (#2634) | Brienne (Lady he squired for), Bran (King he guards)                                                                                           | Tormund                    |
| Bronn     | 73 (#2634) | Tyrion (Old friend)                                                                                                                            | none                       |
| Davos     | 73 (#2634) | Jon (Former King in the North), Tyrion (Hand of the King)                                                                                      | none                       |
| Samwell   | 70         | Ebrose (Archmaester he worked under), Bran (King he serves)                                                                                    | Edd, Randyll               |
| Tormund   | 73 (#2634) | Jon (Friend)                                                                                                                                   | none                       |
| Yara      | 73 (#2634) | Daenerys (Late ally)                                                                                                                           | none                       |
| Edmure    | 60         | Sansa (Niece)                                                                                                                                  | Walder Frey                |
| Ghost     | 52         | Jon (Master)                                                                                                                                   | none                       |

- **Source.** The Game of Thrones Wiki's synopsis of "The Iron Throne" (742992:
  "Queen of the ashes", "The Great Council", "A dream of spring"), read through
  its API and pinned in `sources.json`. Earlier facts a card repeats come from
  the card it replaces. The episode was not viewed. No card quotes a line.
- **The sweep's 73 cards.** Where #2634 had a 73 snapshot, its cards that still
  told season-7 scenes (the Dragonpit, the ship north) are rewritten to tell
  where things stand at 73, and the old cards are deleted: Daenerys's and Grey
  Worm's on Tyrion, Jon's, Tyrion's and Grey Worm's on Daenerys, Bronn's and
  Davos's on Tyrion, Brienne's on Podrick, Yara's on Daenerys, and the
  Winterfell group's Podrick on Brienne. Yara's and Podrick's keep their opening
  words and type; Sansa's #2634 card on Brienne leaves her page for the cap.
  Podrick's card on Tyrion (`podTyrion73`) and Bronn's on Podrick
  (`brnPodrick73`) stay as finished season-7 scenes.
- **Drogon.** His 72 card on Daenerys opened with her sailing from Meereen; at
  73 `drgDaenerys73` tells her burning of the city, her death, the melted throne
  and the flight with her body.
- **Ebrose.** Samwell's and Tyrion's cards on him are the reverse of #2702's
  `ebSamwell73` and `ebTyrion73`. The book's title is left out, as on his log.
- **Titles.** Bran is king, Sansa Queen in the North, Tyrion Hand, Brienne Lady
  Commander of King Bran's Kingsguard and Podrick a knight of it, Sam Grand
  Maester, Bronn Lord of Highgarden and master of coin, Davos master of ships,
  as their role steps and the ranks (#2707) say. Jon is no king and no card says
  "Aegon". Daenerys, Cersei, Jaime, Varys, Missandei and the other dead get no
  living title.
- **Considered, no card.** Robin Arryn, Gendry and Yohn Royce sit at the
  council, but the synopsis gives none of them a scene with another owner; their
  pages stay as they were. Jaime's and Cersei's pages tell nothing after their
  deaths at 72. Ghost goes beyond the Wall in the show, but the synopsis does
  not say so, so no card does.
- **Tests.** `STAGE_8_GROUPS` moves Yara and Tormund from #2634's row to the
  aftermath's, and adds Edmure and Ghost; the other owners stay in their first
  group's row. `SEASON_8_PAGES` gains Brienne, Edmure, Podrick and Tyrion at 73.
  The Winterfell, Long Night, King's Landing, road-south and stale-cards tests
  get the new 73 STEPS rows, and their `CARRIED` rows end at 72 where a card
  changes or leaves at 73.

## Other groups

- **Nora** (King's Landing, #2647, pending there). Her body is among the
  episode's corpses. No line of 73 on the pages read says her name, and her page
  quotes none, so 73 changes nothing for her.
- **Nora's daughter**, a corpse with no name: omitted by #2647.

## Returning

Filed already, with their finale steps in #2633 (#2668): Tyrion, Jon, Davos,
Grey Worm, Arya, Daenerys (who dies here), Samwell, Edmure Tully, Bran, Sansa,
Brienne, Gendry, Yara Greyjoy, Robin Arryn (the Lord of the Vale), Yohn Royce,
Bronn, Podrick, Tormund, Wolkan (in the credits), Drogon and Ghost, and Jaime
and Cersei, seen as corpses. Nothing here steps them.

## Omitted

- **Balerion**, a long-dead dragon whose broken skull the Appearances list as a
  corpse. No line of 73 on the pages read names him.

- **The Prince of Dorne** (a First). The council's new prince, in Martell
  colours. His page says the show names him by neither name nor house, and is
  titled by his title. A title is not a name, and Varys only spoke of "the new
  Prince of Dorne" in 71.
- **Lord Une** (a First). A stormlands lord at the council beside Gendry, who
  says only "Aye". His page says the name is given neither in the show nor in
  the credits; it comes from the actor's CV.
- **Descriptors and collectives:** the Unsullied captain, Lord 1 and Lord 2, the
  Northern lord, the Crying Man, Villager 1 and the Old Man of the credits,
  Sansa's handmaiden (uncredited), the Lannister prisoners Grey Worm executes,
  the Unsullied, the Dothraki, the Northmen, the lords and ladies of the
  council, the Night's Watch and the free folk who follow Jon and Tormund north.
- **Unnamed in the credits:** the four guest actors credited with no role.
- **Aberdolf Strongbeard** (uncredited). Never named on screen (#2561, #2639).
- **Only mentioned:** the khals Daenerys burned (unnamed here), Shae, Viserys,
  Ser Gerold Hightower, and Missandei and Rhaegal, unnamed; Aemon, Tywin,
  Joffrey, Eddard and the rest of the histories in the synopsis; and the knights
  of the Book of Brothers on the pages Brienne writes in (Duncan the Tall, Arlan
  of Pennytree, Lucas Inchfield, Symon Gaunt, Harlan Grandison, Lyonel Selmy and
  the rest). Each is filed already or only spoken of, never seen, except Ser
  Gerold Hightower, seen at 53 and omitted there because no line names him; 73
  does not name him either.
