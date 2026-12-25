# Game of Thrones, season 5 characters: the Riverlands and the Iron Islands

Research for #1849, the Riverlands and Iron Islands group of the fifth stage
(#1834, #1837): HBO season 5 (episodes 41–50) and _A Feast for Crows_, prologue
to chapter 45 (site chapters 226–271). The group is Brienne and Podrick's search
for Sansa, Jaime at Riverrun, the Brotherhood Without Banners, and the
kingsmoot. Season 5 has none of these scenes: the show reaches Riverrun and the
kingsmoot in season 6, past the stage, so only a later show threshold is kept
(#852) and nothing the show tells there is filed as reached.

- **Gates.** A character opens at the first explicit naming signal in each
  medium: the name said aloud, in quoted or reported speech, a letter or a
  caption (owner, 2026-11-21; `filing-records` §2). A synopsis that only
  narrates a character speaking is narration, and so is a wiki paraphrase
  ("reveals himself"). A character named aloud before he first appears opens at
  his first appearance, as Brusco does (#1844), and the earlier line is an owner
  check. A name only the synopses, the credits or a transcript give stays
  pending. Game of Thrones prints no episode titles on screen.
- **Chapters.** Site chapter = 226 + the book's chapter N (A Wiki of Ice and
  Fire's `A_Feast_for_Crows-Chapter_N`). The group's chapters are The Prophet
  (Chapter 1, site 227), Brienne I (4, 230), Brienne II (9, 235), The Kraken's
  Daughter (11, 237), Brienne III (14, 240), The Iron Captain (18, 244), The
  Drowned Man (19, 245), Brienne IV (20, 246), Brienne V (25, 251), Jaime III
  (27, 253), The Reaver (29, 255), Brienne VI (31, 257), Jaime V (33, 259),
  Brienne VII (37, 263), Jaime VI (38, 264), Alayne II (41, 267, for Shadrich),
  Brienne VIII (42, 268) and Jaime VII (44, 270).
- **Ordering numbers.** A book-only record or step takes as its episode the one
  whose Game of Thrones Wiki "In the books" list names its chapter: "The House
  of Black and White" (42) for Jaime III, "The Door" (55) for The Drowned Man
  and The Reaver, "The Broken Man" (57) for Jaime V, "No One" (58) for Brienne
  VIII and Jaime VII (as Ryman Frey's death and Raynald Westerling's fall, filed
  before). No episode lists Brienne III, Brienne IV or The Kraken's Daughter;
  they take the season-5 episode `season-5.ts`'s header gives the first Cersei
  chapter after them: 42 for 240 (Cersei IV, 243), 43 for 237 and 246 (Cersei
  III, 238; Cersei V, 250).
- **Not viewed.** Neither the episodes nor the books were viewed. Book facts
  come from A Wiki of Ice and Fire's chapter pages, cached in the main
  checkout's `.gate/firecrawl/`, and its Hyle Hunt, Shadrich, Dick Crabb,
  Meribald, Genna Lannister, Emmon Frey, Daven Lannister, Edwyn Frey, Euron
  Greyjoy, Rodrik Harlaw and Elder Brother pages (read through the Firecrawl
  tool, now cached), and the Ice and Fire Wiki; show facts from the Game of
  Thrones Wiki's season-5 and season-6 episode pages and its Euron Greyjoy, Yara
  Greyjoy, Brynden Tully and Edmure Tully pages. Italian names from Italian
  Wikipedia's "Personaggi delle Cronache del ghiaccio e del fuoco" (revision
  152678659), "Casa Lannister" (152678748) and "Casa Greyjoy" (138934315). Every
  open point is under `unverified` in `game-of-thrones.json`.

Candidates come from the Appearing and Mentioned lists of the chapters above,
the Firsts, Deaths and In the books sections of the episode pages, and the
character pages named above.

Counts: 6 filed (1 in both media, 5 books only), 10 earlier records stepped, 15
pending or owner checks, the rest omitted.

## Filed

Gates as episode / site chapter. A `source` record gives the other number only
to order it. Every new record is drawn by the drawing child (#1857; see
Drawings), and is `pending` → #1865 in the relationship registry.

| Record                         | Show                                                                                                                                     | Books                                                                                                                                                            |
| ------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `euron-greyjoy`                | 55, "The Door", the safe later pin, as Aeron's: no page read quotes a line naming him in "Home" (52, his first appearance) or "The Door" | 244, The Iron Captain, his first appearance: Baelor Blacktyde, "Euron is maddest of them all" (Chapter 18 synopsis, quoted); `unanchored`                        |
| `hyle-hunt` (books only)       | none: the show has no Hyle; 42 orders him                                                                                                | 240, Brienne III, his first appearance: Brienne to Podrick, "Ser Hyle was one of them." (Hyle Hunt, quotes, citing Chapter 14)                                   |
| `nimble-dick` (books only)     | none; 42 orders him                                                                                                                      | 240, Brienne III, his first appearance: "Nimble Dick will say it." (Dick Crabb, quotes, citing Chapter 14)                                                       |
| `genna-lannister` (books only) | none; 57 orders her                                                                                                                      | 259, Jaime V, her first appearance: Daven, "Aunt Genna always said I had a brick for a chin" (Daven Lannister, quotes, citing Chapter 33)                        |
| `emmon-frey` (books only)      | none; 57 orders him                                                                                                                      | 259, Jaime V: "a just overlord in Emmon Frey" (Emmon Frey, quotes, citing Chapter 33); `nameSaidAt: 35` for Tommen's book story at 216                           |
| `daven-lannister` (books only) | none; 57 orders him                                                                                                                      | 259, Jaime V, his first appearance; no quote read from the chapter says his name. The Blackfish names him aloud in A Clash of Kings, Chapter 7 (81): owner check |

Opening texts:

- **Euron**: "Ironborn captain", alive, House Greyjoy. The gate texts hold what
  both media tell: back in the Iron Islands after years at sea to claim his late
  brother Balon's throne. The books' "King of the Iron Islands" is a step at 245
  (The Drowned Man), ordered at 55; the show crowns him in the gate episode
  itself, where a second shared step cannot sit.
- **Hyle**: "Knight in Lord Randyll Tarly's service", House Hunt in House
  Tarly's service; "Knight sent by Lord Randyll Tarly to follow Brienne of
  Tarth" at 246 (Brienne IV, ordered 43); "Knight no longer in Lord Randyll
  Tarly's service, riding with Brienne of Tarth" and House Hunt at 251 (Brienne
  V, ordered 57); `captured` at 268 (Brienne VIII, ordered 58).
- **Nimble Dick**: "Guide hired by Brienne of Tarth", no house; `deceased` at
  246 (Brienne IV: Shagwell kills him at the Whispers, ordered 43).
- **Genna**: "Tywin Lannister's sister, Emmon Frey's wife", House Lannister.
- **Emmon**: "Lord Walder Frey's son, named Lord of Riverrun", House Frey; "Lord
  of Riverrun" at 270 (Jaime VII, ordered 58).
- **Daven**: "Lannister commander at the siege of Riverrun", House Lannister;
  "Lannister commander in the riverlands" at 270 (ordered 58).

## Earlier records stepped

Episode / chapter; `ch` marks a step the books alone tell.

- **Catelyn Stark** (`season-1.ts`): role "With the outlaws of the Brotherhood
  Without Banners" and affiliation Brotherhood Without Banners at 30 / 225 ch (A
  Storm of Swords' epilogue, where her status already turns back to alive: the
  outlaws hang Merrett Frey before her); role "Called Lady Stoneheart, leader of
  the Brotherhood Without Banners" at 58 / 268 ch (Brienne VIII: she unhoods and
  sentences Brienne; Thoros says Lord Beric gave his life for her). Her single
  role becomes a timeline.
- **Brienne of Tarth** (`season-2.ts`): `captured` at 58 / 268 ch (Brienne VIII:
  the outlaws sentence her, Podrick and Hyle to hang; the chapter ends with the
  nooses tightening, so no fate is filed). Her role "Sent by Jaime Lannister to
  find Sansa Stark" (34 / 216) holds through the books' search; her show steps
  near Winterfell (#1846) are unchanged.
- **Podrick Payne** (`season-1.ts`): `captured` at 58 / 268 ch, as Brienne.
- **Jaime Lannister** (`season-1.ts`): "Lord Commander of the Kingsguard, sent
  to end the siege of Riverrun" at 42 / 253 ch (Jaime III); "…at Riverrun after
  its surrender" at 58 / 270 ch (Jaime VII). The show's Jaime is in Dorne in
  season 5.
- **Edmure Tully** (`season-1.ts`): "Son of Lord Hoster Tully, a prisoner of the
  Freys" at 30 / 197, both media, at the pins of his capture: his "Lord of
  Riverrun" went stale there (Walder Frey calls himself lord of Riverrun in
  "Mhysa"; Riverrun goes to Emmon in Tyrion VI), and would contradict Emmon's
  role. "…Jaime Lannister's prisoner" at 58 / 264 ch (Jaime VI: Jaime takes him
  from the Frey camp); "…sent as a prisoner to Casterly Rock" at 58 / 270 ch
  (Jaime VII).
- **Brynden Tully** (`season-1.ts`): "Knight of House Tully, holding Riverrun
  against a siege" at 57 / 259, both media ("The Broken Man", which lists Jaime
  V; the show's threshold is past the stage and kept, #852); "…escaped from
  Riverrun" at 58 / 270 ch. Affiliation House Tully at 29 / 195 ch: his book
  affiliation "House Tully, Robb Stark's host" ends with the Red Wedding. His
  single role becomes a timeline; his show death at 58 was filed before.
- **Jeyne Westerling** (`season-3.ts`): "Robb Stark's widow" at 29 / 195 ch;
  "…sent west under guard" and `captured` at 58 / 270 ch (Jaime VII: she leaves
  with Edmure under Ser Forley Prester).
- **Addam Marbrand** (`season-1.ts`): "Knight riding with Jaime Lannister in the
  riverlands" at 42 / 253 ch (Jaime III), replacing "Commander of the City
  Watch", which Cersei gives Osfryd Kettleblack in Cersei VI (254).
- **Asha Greyjoy** (`season-2.ts`): "Ironborn captain, claimant to her father's
  throne" at 43 / 237 ch (The Kraken's Daughter); "…passed over at the
  kingsmoot" at 55 / 245 ch (The Drowned Man); "…fled from the Iron Islands" at
  55 / 255 ch (The Reaver). Her single role becomes a timeline. The show's Yara
  at the kingsmoot is season 6 and not filed.
- **Victarion Greyjoy** (`season-2.ts`, books only): "Lord Captain of the Iron
  Fleet, sent by King Euron to Slaver's Bay" at 55 / 255 (The Reaver).

Checked and left as filed: Ryman Frey (`deceased` at 270, filed before), Raynald
Westerling (`presumed-dead` at 270), Rorge (`deceased` at 263) and Biter
(`deceased` at 268); Sandor Clegane (the Elder Brother's word at 257 matches his
book `presumed-dead` from 218); Aeron Greyjoy (Priest of the Drowned God
throughout); Gendry, Thoros, Lem, Tom of Sevenstreams and the other Brotherhood
members (their affiliation already holds); Roslin Frey, Walder Rivers and Ilyn
Payne (no change of role the stage tells).

## Pending or owner check

- **Shadrich** (books, 230 and 267). Both chapters name him in narration ("Ser
  Shadrich of the Shady Glen"); "Some call me the Mad Mouse" is a nickname. No
  quote read says his name. Pending.
- **Meribald** (books, 251 and 257). Named in narration and the synopses only on
  the pages read (A Wiki of Ice and Fire, Chapter 25; the Ice and Fire Wiki).
  Pending.
- **Rodrik Harlaw** (books, 237, 245, 255). His quoted lines and Euron's
  ("Reader, you would do well…") do not say "Rodrik"; the epithet is not the
  record's name. Pending.
- **The Elder Brother** (books, 257). A title, not a name, as the kindly man's.
  Pending.
- **Euron, show gate.** "Home" (52) is his first appearance, where he "reveals
  himself" to Balon (synopsis paraphrase); no quoted line read says his name in
  52 or 55. The gate is 55, the safe later pin; whether 52 is the gate is for
  the owner.
- **Euron, book lower points.** Theon names him aloud in A Clash of Kings (98)
  and Robb in A Storm of Swords (189); The Prophet (227) reports his return in
  narration. The gate is his first appearance (244).
- **Euron, show role.** The show crowns him at 55, his gate, where no second
  step can sit. #1990 reworded the opening role to hold after the crowning.
- **Nimble Dick, lower point.** Brienne II (235): a dwarf brother sends Brienne
  to look for him, reported, not quoted. If that counts, the gate is 235.
  Whether the record should be "Dick Crabb" is also open.
- **Daven, lower point and naming.** The Blackfish names him aloud in A Clash of
  Kings (81) before he appears; no quote read from Jaime V says his name.
- **Emmon, lower points.** Listed at the Hand's tourney in A Game of Thrones
  (30, narration); Little Walder asks after "Ser Emmon" in A Clash of Kings
  (reported); the council grants him Riverrun in A Storm of Swords (216,
  narration).
- **Edwyn Frey.** Named aloud and seen at the Twins in A Storm of Swords (193);
  stage 3 did not file him. He appears at 264 and 270 here. Filing him needs a
  stage-3 gate; not filed.
- **Catelyn, 225.** The step at A Storm of Swords' epilogue fixes a role that
  read "Lady of Winterfell" for a book reader after her return; it sits in stage
  3's numbers.
- **Brienne, Podrick and Hyle at 268.** The chapter ends with the hanging under
  way; the status stays `captured`, and no fate is filed.
- **Italian forms not checked against Mondadori:** "Dick lo Svelto" (the Italian
  Game of Thrones Wiki; #2111), "Hyle Hunt" (kept by owner ruling), "Lady
  Stoneheart" (Italian Wikipedia's spelling), "acclamazione di re" and "Flotta
  di Ferro" (Italian Wikipedia, Casa Greyjoy).
- **Unverified ordering.** Every ordering number of a one-medium step, as listed
  above.

## Drawings (#1857)

First drawings: Euron's in `art/ironborn.ts`, the other five in
`art/riverlands.ts`. Each shows only what its gate tells, in each medium that
sees the record.

- Euron Greyjoy (55 / 244): his ship under a full sail, bow on in 3/4. Both
  media give him his sails before his gates: "when men see my sails...they pray"
  ("Home", 52) and the same boast in The Iron Captain (244). The books' eyepatch
  and the Silence's black sails are not drawn; neither is a crown.
- Hyle Hunt (books only, 240): the arms on his white surcoat, a brown deer bound
  and slung on a pole (Brienne III).
- Nimble Dick (books only, 240): his faded doublet, torn, with the patch where a
  lord's badge was ripped off (Brienne III).
- Genna Lannister (books only, 259): the lion standard of her house; no page
  gives her an object of her own.
- Emmon Frey (books only, 259): the king's decree with the royal seal, "the stag
  and lion", that he shows Jaime (Jaime V).
- Daven Lannister (books only, 259): his gilded ringmail laid out on his fox-fur
  cloak (Jaime V).

Stages:

- Nimble Dick (books only, 246, ordered by 43): a grave mound beneath a
  weirwood, two gold dragons on it (Brienne IV). How he dies is not drawn.

Group steps checked, with no stage added:

- **Catelyn at 268.** Her return is drawn at 225, the noose of A Storm of
  Swords' epilogue (owner, 2026-11-15); the name Lady Stoneheart and her lead of
  the outlaws at 268 are a role (owner check).
- **Captures:** Brienne, Podrick and Hyle (268), Edmure (197, 264, 270) and
  Jeyne (270) are states of the body (#1755).
- **Roles:** Jaime at Riverrun (253, 270), Brynden's escape (270), Emmon as lord
  (270), Daven (270), Addam (253), Asha at the kingsmoot and in flight (237,
  245, 255), Victarion sent east (255) and Euron as king (245). No page read
  crowns Euron in A Feast for Crows, and the show's crowning at 55 is told by
  his opening role (#1990).
- **Already drawn:** Rorge's death (263), Biter's (268), Beric's (268), Ryman
  Frey's (270), Lem's helm (268).

## Omitted

- **Bit parts, one scene or two in the stage:** Illifer the Penniless and
  Creighton Longbough (235), Hibald and Naggle (251), Pyg and Timeon (246,
  killed there), Rufus Leek, Narbert and Gillam (257), Willow Heddle and Jeyne
  Heddle and the orphans of the inn (263; one of them shares a name with a
  pending Dreadfort girl), the dwarf brother of 235.
- **Kingsmoot and Ten Towers bit parts:** Gylbert Farwynd, Erik Ironmaker,
  Dunstan Drumm, Tristifer Botley, Baelor Blacktyde, Hotho Harlaw, Qarl the
  Maid, Gorold Goodbrother, Nute the Barber, Three-Tooth and the captains of the
  feast.
- **Jaime's company:** Lyle Crakehall (from 238), Josmyn Peckledon (from A Clash
  of Kings), Ronnet Connington, Kennos of Kayce, Dermot of the Rainwood, Bonifer
  Hasty, Ser Forley Prester, Lord Clement Piper, Karyl Vance and Maester Vyman.
- **Earlier books' figures not filed before:** Randyll Tarly (A Clash of Kings;
  the show's season 6; filed at 56 / 96 by #1961), Shagwell (A Clash of Kings
  and A Storm of Swords), Sybell Spicer and Amerei Frey (A Storm of Swords).
  Filing them needs earlier gates.
- **Descriptors:** the gravedigger of the Quiet Isle (never told who he is), the
  proprietor of the Stinking Goose, the septon of the sparrows.
- **Animals:** Dog, the Hound's horse Stranger.

New places (Maidenpool, the Whispers, the Quiet Isle, Saltpans, Ten Towers, Old
Wyk) belong to the places child (#1838).
