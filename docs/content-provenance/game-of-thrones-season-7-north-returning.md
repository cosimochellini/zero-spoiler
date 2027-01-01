# Game of Thrones, season 7 relationships: the North's returning characters

Research for #2615, part of #2603 (stage 7, #2548): the season-7 relationship
cards of the characters of Winterfell and the North who were filed before
stage 7. The cards of the three records season 7 files there (Ned Umber, Lyanna
Stark, Rhaegar Targaryen) are #2563's, in `game-of-thrones-season-7-north.md`.

- **Show only.** Every snapshot is `source: 'episode'`, at episodes 61 to 67,
  with chapter 344, the books' last, only to order it (#852). A book reader's
  pages do not change at any chapter.
- **Where they live.** A returning character's snapshots stay in the
  relationships file of the module that first filed it: Jon, Sansa, Arya, Bran,
  Petyr, Podrick, Robett Glover and Yohn Royce in `season-1.relationships.ts`,
  Hot Pie and Nymeria in `season-1.relationships.ts` too, Brienne and Meera in
  `season-2.relationships.ts`, Lyanna Mormont and Wolkan in
  `season-6.relationships.ts`. Each file holds the new cards in a `north7`
  block.
- **Sources.** The episodes were not viewed. Every fact is from the Game of
  Thrones Wiki's synopses of "Dragonstone" (61, revision 739572), "Stormborn"
  (62, 740228), "The Queen's Justice" (63, 746359), "The Spoils of War" (64,
  740232), "Eastwatch" (65, 740233), "Beyond the Wall" (66, 749411) and "The
  Dragon and the Wolf" (67, 748723), read through its API. All seven are already
  pinned in `sources.json`. No transcript was read and no line is quoted.
  Nothing was fetched from A Wiki of Ice and Fire.
- **Five cards a page.** A snapshot is the whole page, so each one keeps the
  earlier cards that still hold, up to five, and drops the ones the season
  leaves behind.

## Snapshots

Each row is one snapshot. "New" are the cards first written for that episode;
the rest are carried from earlier snapshots.

| Owner              | Episode | New cards                                                            |
| ------------------ | ------- | -------------------------------------------------------------------- |
| `jon-snow`         | 61      | Sansa (Lady of Winterfell), Ned Umber (Bannerman), Lyanna Mormont    |
|                    | 62      | Sansa (left to rule), Petyr (in the crypts), Lyanna Mormont          |
|                    | 65      | Bran (Half-brother), with Dragonstone's four                         |
|                    | 67      | Lyanna Stark (Mother), Rhaegar (Father), with Dragonstone's three    |
| `sansa-stark`      | 61      | Jon (King in the North), Ned Umber (Bannerman), Petyr, Brienne       |
|                    | 62      | Jon (leaves her to rule the North)                                   |
|                    | 63      | Bran (Brother), Petyr                                                |
|                    | 64      | Arya (Sister), Bran                                                  |
|                    | 65      | Arya, Jon (she rules in his name)                                    |
|                    | 66      | Arya (the letter, the faces), Petyr, Brienne (sent south)            |
|                    | 67      | Petyr (Accused), Arya, Bran, Jon (pledged to Daenerys)               |
| `arya-stark`       | 61      | Walder Frey (Enemy): the Freys' feast                                |
|                    | 62      | Jon (King in the North), Hot Pie (Friend), Nymeria (Direwolf)        |
|                    | 64      | Sansa (Sister), Bran (Brother), Brienne, Petyr                       |
|                    | 65      | Sansa, Petyr (the letter in his room)                                |
|                    | 66      | Sansa                                                                |
|                    | 67      | Petyr (Accused), Sansa                                               |
| `bran-stark`       | 61      | Eddison Tollett (Acting Lord Commander), Meera                       |
|                    | 63      | Sansa (Sister)                                                       |
|                    | 64      | Petyr (the dagger), Meera (her farewell), Arya (Sister)              |
|                    | 67      | Petyr (Accused), Samwell, Lyanna Stark (Aunt), Rhaegar, Jon (Cousin) |
| `petyr-baelish`    | 61      | Sansa, Brienne                                                       |
|                    | 62      | Jon (in the crypts)                                                  |
|                    | 63      | Sansa                                                                |
|                    | 64      | Bran (the dagger), Arya                                              |
|                    | 65      | Arya (the letter)                                                    |
|                    | 66      | Sansa                                                                |
|                    | 67      | Sansa, Arya, Bran, Yohn Royce: his trial, where he dies              |
| `brienne-of-tarth` | 61      | Sansa, Podrick, Petyr (Enemy)                                        |
|                    | 64      | Arya (Catelyn's daughter), Podrick                                   |
|                    | 66      | Sansa (sends her to King's Landing)                                  |
|                    | 67      | Jaime, Sandor (Old opponent), Podrick: the Dragonpit                 |
| `podrick-payne`    | 61      | Brienne, Tormund (Wildling)                                          |
|                    | 64      | Brienne                                                              |
|                    | 66      | Brienne                                                              |
|                    | 67      | Brienne, Bronn, Tyrion (Former lord): the Dragonpit                  |
| `robett-glover`    | 61      | Jon, Lyanna Mormont                                                  |
|                    | 62      | Jon                                                                  |
|                    | 65      | Sansa (Lady of Winterfell), Petyr (in private with the lords)        |
|                    | 67      | none: Petyr leaves the page at his trial                             |
| `yohn-royce`       | 61      | Sansa                                                                |
|                    | 62      | Jon                                                                  |
|                    | 65      | Sansa                                                                |
|                    | 67      | Petyr (Accused): the trial, where he dies                            |
| `meera-reed`       | 61      | Bran, Eddison Tollett (Acting Lord Commander)                        |
|                    | 63      | Bran (home to Winterfell)                                            |
|                    | 64      | Bran (Former companion): her farewell                                |
| `lyanna-mormont`   | 61      | Jon, Robett Glover                                                   |
|                    | 62      | Jon                                                                  |
| `hot-pie`          | 62      | Arya (Friend): at his inn                                            |
| `nymeria`          | 62      | Arya (Mistress): she leaves with her pack                            |
| `wolkan`           | 61      | Jon, Sansa (Cersei's letter)                                         |
|                    | 64      | Bran (his chair)                                                     |
|                    | 65      | Bran (the ravens), Petyr (the only copy)                             |
|                    | 67      | Petyr (Accused): the trial, where he dies                            |

`STAGE_7_GROUPS` in `thronesRelationships.test.ts` lists the thirteen owners in
a row of their own; Jon is in the Dragonstone row (#2613).
`thronesSeason7NorthReturningRelationships.test.ts` checks every new card, in
both locales: closed at its episode − 1 and open at it, with its type, kept off
the books' side, and each snapshot's people. For the thirteen owners it also
checks that the season-7 snapshots fall at the listed counts, that each page
holds from one snapshot to the next, and that the long-carried cards stay
unchanged.

## Decisions

- **Jon's page is shared.** This group writes Jon's Winterfell snapshots
  (61, 62) and his cards on Sansa, Arya (removed by #2724), Bran, Ned Umber,
  Lyanna Mormont, Petyr, Lyanna Stark and Rhaegar. His cards on Daenerys, Davos,
  Tyrion, Jorah, Theon, Gendry, Benjen, Beric and Cersei are the Dragonstone
  group's (#2613), and Jon is filed in that group's row. Each episode has one
  snapshot of at most five cards, each episode's new cards first:
  - 61 and 62 carry Davos's and Tormund's season-6 cards, since Dragonstone
    writes no newer one before 63;
  - 63 and 64 carry the North's card on Sansa from 62;
  - 65 keeps Daenerys, Jorah, Gendry, Tyrion and Bran: Dragonstone's card on
    Davos gives way, and since #2724 the North's card on Arya gives way to
    Tyrion's;
  - 67 keeps Daenerys, Cersei, Tyrion, Lyanna Stark and Rhaegar: since #2724
    Tyrion's card stays, and Dragonstone's card on Theon gives way.
- **Jon on Bran from 65.** Jon never meets him in the season. In "Eastwatch" he
  tells Daenerys that Arya and Bran are home, which is the first scene where the
  pair changes for him. The card on Arya written for that scene gave way to
  Tyrion's (#2724) and is removed; Jon's next card on Arya is the Winterfell
  group's at 68.
- **Jon on his parents at 67.** Bran tells Sam, not Jon; the cards say so ("Far
  from Jon"). The name Jon is given at birth is left out, as in #2563.
- **Titles name no fate.** Petyr's card on his own trial is typed "Accused" on
  Sansa's, Arya's, Bran's, Yohn's and Wolkan's pages, and Robett's page drops
  him at 67; Walder Frey's card on Arya's page changes from "Man she killed" to
  "Enemy" at 61.
- **Sansa on Jon at 67.** The Sansa Stark page (revision 735757) tells that she
  and Petyr discuss Jon's choice to bend the knee to Daenerys, that she feels
  betrayed, and that Petyr suggests she would make a better ruler. Her 65 card
  says "away from Winterfell", since it is still shown at 66, when Jon has left
  Dragonstone for beyond the Wall.
- **The letter in Petyr's room.** The synopsis of 65 shows Petyr asking Wolkan
  whether something is the only copy, then Arya finding Sansa's letter. That
  Petyr planned it is told only at 66, as a narrator's aside, so no card says he
  planted it.
- **Petyr and the lords at 65.** The Yohn Royce page (revision 748395, citing
  "Eastwatch") tells that Arya sees Petyr speak in private with Robett and Lord
  Royce; Robett's page gets that card.
- **The dagger at 66.** Arya leaves Sansa alone with it; the synopsis does not
  say she hands it over.

## Left out

- **Ned Umber's sight at 62** and Alys Karstark (the books' record alone): as in
  #2563.
- **Sansa and the armour, 63**: she tells Yohn Royce to line it with leather.
  Too slight for a card on either page.
- **Wolkan at 62 and 66** (Sam's letter to Jon, Cersei's second letter to
  Sansa): carried by Jon's and Sansa's cards.
- **Lyanna Mormont after 62**: she is only named at 66, not seen.
- **Sam's and Gilly's cards on Bran at 67**: the Oldtown group's (#2617).
- **Edd's and Tormund's own pages**: the Beyond the Wall group's (#2616).
- **Jaime's, Bronn's, Tyrion's and Sandor's pages at the Dragonpit**: the King's
  Landing, Dragonstone and Beyond the Wall groups'.
