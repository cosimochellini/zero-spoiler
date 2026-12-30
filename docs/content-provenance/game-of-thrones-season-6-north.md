# Game of Thrones, season 6 characters: Winterfell and the North

Research for #1949, the Winterfell and North group of the sixth stage (#1937,
#1940): HBO season 6 (episodes 51–60) and _A Dance with Dragons_, prologue to
epilogue (site chapters 272–344). In the show the group is the Boltons at
Winterfell, Sansa's escape with Theon and Brienne, Rickon and Osha, the Umbers
and Karstarks, Lyanna Mormont and the northern houses, the battle for Winterfell
and the knights of the Vale. In the books it is Reek's chapters (the Dreadfort,
Moat Cailin, Barrowton, Winterfell and the wedding), Stannis's march with Asha
to the crofters' village, and Davos at Sisterton and White Harbor.

- **Gates.** A character opens at the first explicit naming signal in each
  medium: the name said aloud, in quoted speech, a letter or a caption (owner,
  2026-11-21; `filing-records` §2, owner, 2026-11-26, #1145). Narration and the
  credits never count. A quoted line that says the name counts whether or not
  the character is there to hear it; an unnamed sight is a floor, so the gate is
  the first sight once the name has been said (Wolkan, Arnolf Karstark), or the
  first naming after the first sight (Wylla Manderly). Each gate cites its
  naming scene (#1425). A name only a transcript gives stays pending.
- **Chapters.** Site chapter = 272 + the book's chapter N (A Wiki of Ice and
  Fire's `A_Dance_with_Dragons-Chapter_N`). The group's chapters are Davos I (9,
  281), Reek I (12, 284), Davos II (15, 287), Davos III (19, 291), Reek II (20,
  292), The Wayward Bride (26, 298), Davos IV (29, 301), Reek III (32, 304), The
  Prince of Winterfell (37, 309), The Turncloak (41, 313), The King's Prize (42,
  314), A Ghost in Winterfell (46, 318), Theon I (51, 323) and The Sacrifice
  (62, 334).
- **Episodes.** The North's scenes run through all ten episodes: "The Red Woman"
  (51), "Home" (52), "Oathbreaker" (53), "Book of the Stranger" (54), "The Door"
  (55), "Blood of My Blood" (56), "The Broken Man" (57), "No One" (58), "Battle
  of the Bastards" (59) and "The Winds of Winter" (60).
- **One-medium records and steps.** A book-only record or step takes as its
  episode the first season-6 episode whose "In the books" list names its
  chapter: 51 for Theon I, 53 for Reek I, 54 for The Sacrifice, 57 for Davos III
  and The King's Prize, 60 for Davos IV and The Prince of Winterfell. Where no
  episode lists the chapter, it is the episode at the same point of the stage,
  51 + ⌊10 × (chapter − 272) ÷ 73⌋: 53 for Reek II (292), 55 for Reek III (304).
  A step on a record whose show gate is later takes that gate instead (Wyman
  Manderly, 60). A show-only record or step that no chapter tells is ordered at
  344, the epilogue; one whose episode adapts a chapter of the scene is ordered
  there (Theon's escape in "The Red Woman", 323). The other number only orders
  it.
- **Not viewed.** Neither the episodes nor the books were viewed. Book facts
  come from A Wiki of Ice and Fire's chapter pages (cached in the main
  checkout's `.gate/firecrawl/`) and its character pages for Wylla Manderly,
  Barbrey Dustin, Arnolf Karstark, Hother Umber, Godric Borrell, Alysane Mormont
  and Rowan (read through the Firecrawl tool; Wylla's, Godric's and Rowan's are
  now cached, the other four were read from the scrape's own result, which the
  hook did not save), and from the Ice and Fire Wiki; show facts from the Game
  of Thrones Wiki's season-6 episode and character pages. Every open point is
  under `unverified` in `game-of-thrones.json`.

Counts: 6 filed (3 show only, 3 books only), 13 earlier records stepped, 8
pending, the rest omitted or left to another group.

## Filed

Gates as episode / site chapter. Each record is one medium's alone: its other
number only orders it. Each has its own drawing in `art/north.ts` (#1950, see
Drawings below), and is `pending` → #1965 in the relationship registry.

| Record            | Medium | Gate and naming                                                                                                       | Lower points (owner check)                                               |
| ----------------- | ------ | --------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| `wolkan`          | show   | 51 / 344, "The Red Woman", first sight; named at 45, "Kill the Boy": Roose, "Maester Wolkan says it looks like a boy" | none: the name at 45 comes before any sight                              |
| `harald-karstark` | show   | 53 / 344, "Oathbreaker": Smalljon Umber, "And you, Lord Karstark"                                                     | 52, "Home": seen, named in the synopsis only; no line read says "Harald" |
| `lyanna-mormont`  | show   | 57 / 344, "The Broken Man": Jon Snow, "Lady Lyanna"                                                                   | none: Stannis reads her name at 42, where she is only a letter           |
| `wylla-manderly`  | books  | 60 / 301, Davos IV: Lord Wyman, "Wylla. Did you see how brave she was?"                                               | 291, Davos III: speaks before the court, no quote read names her         |
| `barbrey-dustin`  | books  | 55 / 304, Reek III: Roose, "Lady Barbrey is a woman who knows how to nurse a grievance."                              | none in the cached chapters                                              |
| `arnolf-karstark` | books  | 53 / 284, Reek I, first sight; named at 275, Jon I: Stannis, "Is Arnolf Karstark the only man of honor in the north?" | none: the name at 275 comes before any sight                             |

- **Wolkan**: maester in House Bolton's service, alive. "Home" (52) has Ramsay
  say his name again. No text dated before 51 names him, so no `nameSaidAt`. The
  books have no Wolkan.
- **Harald Karstark**: Rickard Karstark's son, lord of Karhold, sworn to the
  Boltons, alive. His gate rests on "Lord Karstark", the surname with his title,
  as Yohn Royce's rested on "Lord Royce" (owner check). He dies in "Battle of
  the Bastards" (59): `deceased` and a closing role step there, the show's
  alone. The books have no Harald.
- **Lyanna Mormont**: lady of Bear Island, House Mormont, alive. The books only
  mention her.
- **Wylla Manderly**: Lord Wyman's granddaughter, House Manderly, alive. The
  show has no Wylla.
- **Barbrey Dustin**: lady of Barrowton, widow of Lord Dustin, House Dustin,
  alive. Her grudge against Eddard Stark is not filed. The cached Reek III page
  does not tell it, and the Ice and Fire Wiki cites it to The Turncloak (313).
  No role or affiliation step fits it, so it is left to the North's chronicle
  (owner check: A Wiki of Ice and Fire's Barbrey page, not cached, cites it to
  Chapter 32). The show has no Barbrey.
- **Arnolf Karstark**: castellan of Karhold, House Karstark, alive. In Reek I he
  speaks and knows Theon for Stark's ward. Role steps: secretly allied with the
  Boltons at 55 / 304 (Reek III), in Stannis's camp at 54 / 334 (The Sacrifice).
  A Feast for Crows has him only in its appendix. The show has no Arnolf.

Italian: Lyanna Mormont, Barbrey Dustin and Arnolf Karstark have sections on
Italian Wikipedia's character list (`THRONES_STAGE_6_TITLES`); Wolkan, Harald
Karstark and Wylla Manderly are kept as they are (`THRONES_STAGE_6_KEPT`).

## Earlier records stepped

Steps in the module that first filed each, as episode / site chapter.

- **Show only**, ordered at 344 unless the line says otherwise:
  - Sansa Stark (`season-1.ts`): roles at 51 (fled with Brienne's protection),
    54 (with Jon, set on taking back Winterfell) and 59 (back at Winterfell).
  - Brienne of Tarth (`season-2.ts`): roles at 51 (Sansa's sworn sword) and 55
    (sent to Riverrun).
  - Ramsay Snow (`season-2.ts`): roles "Lord Bolton, master of Winterfell" at 52
    and "Lord Bolton, defeated at Winterfell" at 59.
  - Walda Frey (`season-5.ts`): `deceased` at 52.
  - Rickon Stark and Osha (`season-1.ts`): `captured` at 53, with Osha's role
    "Prisoner at Winterfell with Rickon Stark".
  - Theon Greyjoy (`season-1.ts`): `alive` at 51, ordered at 323 (Theon I, which
    "The Red Woman" lists).
- **Books only**:
  - Theon Greyjoy: role "Escaped from Winterfell, brought to Stannis Baratheon's
    camp" and `alive` at 54 / 334.
  - Jeyne Poole (`season-1.ts`): her role becomes a timeline, with steps at 53 /
    292, 60 / 309, 51 / 323 and 54 / 334, and `alive` at 54 / 334.
  - Davos Seaworth (`season-2.ts`): `imprisoned` at 57 / 291, `alive` and a role
    at 60 / 301.
  - Wyman Manderly (`season-2.ts`): his role becomes a timeline, with steps at
    60 / 291 and 60 / 301.
  - Robett Glover (`season-1.ts`): his role becomes a timeline, with a step at
    60 / 301.
  - Asha Greyjoy (`season-2.ts`): role and `captured` at 57 / 314.
  - Stannis Baratheon (`season-2.ts`): role "snowbound short of Winterfell" at
    54 / 334.

The check child (#1985), which owns the group's pins already filed in seasons
1–5, filed these, as episode / site chapter:

- **Show only**, ordered at 344: Sansa's status `alive` at 51; Walda "killed
  with her newborn son" at 52; at 59 the Smalljon "fallen fighting for the
  Boltons" and Wolkan's service ended with the Boltons' defeat (role and
  affiliation); Robett Glover "sworn to Jon Snow, King in the North" at 60.
- **Books only**: both Walders "Squire to Ramsay Bolton" at 53 / 284, Ramsay
  "husband of Jeyne Poole, passed off as Arya Stark" at 60 / 309, Walda
  "expecting a child" at 51 / 323.
- **Places**: visits in the books to White Harbor (53 / 287), Moat Cailin (53
  / 292) and Barrowton (55 / 304), in the show to Bear Island (57) and
  Winterfell (59). The Dreadfort's (30 / 284) was filed already.
- **Show gates checked and kept**: the Smalljon (53), Robett Glover (57), Lord
  Wyman (60). A record opens on one role for both media, so what the show tells
  at the gate itself is left to their show stories.

Jon's "King in the North" role at 60 and his House Stark affiliation at 53 are
the Wall's (#1947).

Checked, not stepped: Roose's show death (52) and Ramsay's, Rickon's and Osha's
(59, 59, 54) are filed already; Davos I (281) changes no field of Davos's; Lord
Wyman's wound in Theon I (323) changes no field; Petyr Baelish's and Robin
Arryn's season-6 scenes (54, 59) and Yohn Royce's command at the battle (59) are
not stepped (owner check: no role or status change was read for them); Mance
Rayder as Abel at Winterfell (309–323) is the Wall's record, and his disguise is
not a record of its own.

## Pending or owner check

- **Godric Borrell** (books, Davos I, 281). The quotes read are his own lines;
  the naming is Davos's thoughts. Pending.
- **Alysane Mormont** (books, The King's Prize, 314; The Sacrifice, 334). "The
  She-Bear" and "Alysane of House Mormont" are Asha's thoughts; no quote read
  says her name. Pending.
- **Rowan, Holly, Squirrel, Frenya, Myrtle and Willow** (books, the spearwives,
  The Turncloak to Theon I, 313–323). No quote read says their names. Pending.
- **Justin Massey** (books, first seen in Jon II, 279, at the Wall). No quote
  read says his name; the Wall group's chapters and this group's both have him.
  Pending.
- **Wynafryd Manderly and Leona Woolfield** (books, Davos III, 291). Wylla's
  sister and mother stand with her before the court; Lord Wyman speaks of Lady
  Leona by name in Davos IV (301). No quote read names Wynafryd. Bit parts; not
  filed (owner check).
- **Theomore** (books, Davos III, 291). The court's maester, whom Wylla calls on
  by name. A bit part; not filed (owner check).

## Omitted

- Named and seen in earlier books, so their gate would fall before the stage and
  open the heading early: Hother "Whoresbane" Umber and Mors "Crowfood" Umber (A
  Clash of Kings, Bran II, 90), Hosteen and Aenys Frey and Ser Jared Frey (A
  Game of Thrones), Ondrew Locke and Richard Horpe (A Clash of Kings) and Kyra
  (A Clash of Kings). Big Walder and Little Walder Frey, Steelshanks Walton and
  Wex Pyke are filed already.
- Only mentioned: Harrion Karstark, Domeric Bolton, Willam Dustin, Wylis
  Manderly, Lady Sybelle Glover.
- Bit parts: Ramsay's Bastard's Boys (Damon Dance-for-Me, Skinner, Sour Alyn,
  Yellow Dick, Ben Bones, Grunt, Luton, Alyn); the Moat Cailin ironborn (Adrack
  Humble, Dagon Codd, Ralf Kenning); the Frey envoys at White Harbor (Rhaegar
  and Symond Frey); Ser Marlon Manderly, Ser Bartimus, Garth and Therry at White
  Harbor; Harwood Stout, Roger, Rickard and Roose Ryswell, Lord Slate, Medrick,
  Rhodry and Maester Henly at Winterfell; Morgan Liddle, Artos Flint, Hugo "Big
  Bucket" Wull, Clayton Suggs, Corliss Penny and Bryen Farring on Stannis's
  march; the show's Lord Cerwyn (60) and Ser Vance Corbray.
- Unnamed: Walda's newborn son, the Bolton hunters, the crofters.
- Other groups' records: Jon Snow, Davos's and Tormund's show steps, Melisandre,
  Edd and the wildlings at Castle Black, and Godry Farring, omitted there
  (#1947); Tycho Nestoris (no show gate: pending, see the season-7 King's
  Landing inventory); Theon's show side from episode 54 and Yara (#1959, then
  #1955 from 57); Brienne's and Podrick's show side from 57 (#1959).

## Drawings (#1950)

Each record's first drawing, in `art/north.ts`, and the group's stage-6 drawing
stages, with their pairs. Neither the episodes nor the books were viewed and no
frame was checked: every shape is drawn by eye from the pages named in
`game-of-thrones.json`. The sheet is
`docs/media/thrones-stage6-north-drawings.png`.

| Record            | Drawing                                                                                  | Accent            | Grade |
| ----------------- | ---------------------------------------------------------------------------------------- | ----------------- | ----- |
| `wolkan`          | A raven's letter lying open inside a loop of a maester's chain (ravens ordered at 52)    | the letter's seal | B     |
| `harald-karstark` | The Karstark banner on its staff, the sunburst on a black field                          | the sunburst      | B+    |
| `lyanna-mormont`  | Her letter to Stannis (42) lying open, rolled at both ends, two short lines, seal broken | the writing       | B     |
| `wylla-manderly`  | A girl seen from behind, her long braid down her back (dyed green, Davos III, 291)       | the braid         | B+    |
| `barbrey-dustin`  | Her banner over Barrow Hall (Reek III, 304): crossed longaxes, the spiked crown between  | the crown         | B     |
| `arnolf-karstark` | A folded letter sealed with the sunburst: Karhold's answer to Stannis (Jon I, 275)       | the sunburst seal | B+    |

Stages:

- `walda-frey`, 52 / 344, the show's alone: the balance knocked over, one pan
  still hanging and the silver spilled from the other ("Home"). A book reader
  keeps the standing balance.
- `harald-karstark`, 59 / 344, the show's alone (his record's medium): the
  banner fallen on the ground ("Battle of the Bastards").
- `arnolf-karstark`, 55 / 304, the books' alone (his record's medium): a second
  letter under the first, closed with a plain seal (the books' flayed man is too
  fine for a seal at tile size), for the pact Roose reveals in Reek III.

Steps checked with no stage: Sansa's roles (51, 54, 59) and Brienne's (51, 55)
touch neither the hoop nor Oathkeeper; Ramsay's lordship (52), Roose's,
Ramsay's, Rickon's, Osha's, Shaggydog's, the Greatjon's, the Smalljon's,
Galbart's and Maege's ends are drawn already; Theon's escape (51 / 323, 54 /
334), Jeyne Poole's road (292–334), Davos's cell and release (291, 301), Wyman
Manderly's and Robett Glover's roles (291, 301), Asha's capture (314) and
Stannis's march (334) are roles or states of the body; Wolkan's end of service
(59) and Lyanna's, Wylla's and Barbrey's records have no later look within the
stage.

## Relationships (#1965)

27 owners get stage-6 snapshots: 49 show entries and 67 book entries, 368 new
cards. Wolkan's, Harald's, Lyanna's, Wylla's, Barbrey's and Arnolf's are in
`season-6.relationships.ts`; a returning owner's stay in the module that filed
it, in a `north6` block. The North row of `STAGE_6_GROUPS` lists 26 of them;
Davos is in the Wall's row (#1964), and his book steps are filed here;
`thronesSeason6NorthRelationships.test.ts` checks 116 steps, in both locales, at
each pin and one before, at every count from the pin until a snapshot drops the
card, and keeps each out of the other medium. It also checks every card in force
on these pages, text and type, at every count its snapshot covers. Its helpers
are in `src/test/thronesRelationships.ts`.

Ordering: a show entry carries the Dance chapter its episode adapts (318 or 323
for 51, 318 for 52, 284 for 53, 341 for Ramsay's letter in 54, 307 for the
northern houses in 55 and 57, 291 for Glover's refusal, 301 for the lords at
60), 344 otherwise; a show-only record's entries all sit at 344, its chapter
gate. A book entry carries the first season-6 episode whose "In the books" list
names its chapter (51 for Jon I, Jon II, A Ghost in Winterfell and Theon I, 52
for Jon III and The Wayward Bride, 53 for Reek I and Jon IV, 54 for The
Sacrifice, 57 for Davos III and The King's Prize, 60 for Davos IV and The Prince
of Winterfell), or the stage's pace (52 for Davos I, 53 for Davos II and Reek
II, 55 for Reek III, 56 for The Turncloak), floored at the owner's episode gate
(Barbrey's 318 sits at 55, Wyman's and Wylla's at 60).

Openings: Ramsay, Jeyne, Wyman, Big Walder, Little Walder, Davos, Stannis, Asha,
Robett, the Smalljon, Petyr, Rickon, Osha and Theon open the books' stage at
272, and Petyr, Osha and Rickon the show's at 51, before their first step. Their
earlier cards were false from there on (Bran holding Winterfell, Theon as its
prince, Rodrik still castellan, Arya at the needlework lessons, Stannis about to
behead Davos, Tommen still to be named, Balon and Robb still kings, Cersei still
regent, Stannis still a claimant, Osha still to take Rickon down the kingsroad
or to Last Hearth, Jojen still to take Bran beyond the Wall, Wex still Theon's
squire, Luwin and Rodrik alive), so the opening entry restates what still holds,
in the past tense, and adds nothing the reader has not read.

Left to other groups: Theon's show side from 54 and Asha's show side (#1968,
#1970), Brienne's and Podrick's show side from 57 (#1970), Jon's (#1964), and
Davos's show side (#1964). Stannis's Wall chapters (Jon I to Jon IV, 275 to 289)
are here, so that his stage-4 page (Janos alive, Val's match, Melisandre asking
for Edric) stops at 275.

Owner checks:

- **Harald at 59**: the Game of Thrones Wiki says he is killed in the battle,
  and that his fate is only confirmed in season 7. His cards and Ramsay's say he
  leads the charge and that Ramsay's archers loose on their own men, not that he
  dies.
- **Wylla's Davos III scene** (291) comes before her gate (301), so her one
  entry at 301 tells both chapters. Wyman's and Davos's 291 entries leave her
  out, and no card names her betrothal to Little Walder, who dies at 323.
- **Wolkan at 59**: he has no scene after "Home" (52). His 59 entry only says
  that Ramsay, the lord he served, is beaten and fed to his hounds, so his page
  does not show Ramsay as lord of Winterfell to the stage's edge.
- **Davos and Stannis** step here in the books' North chapters only. Davos is
  listed in the Wall's row (#1964), which has his show steps; Stannis stays in
  this row.
- **The Wayward Bride (298) and A Ghost in Winterfell (318)** are ordered by the
  episodes whose lists name them (52 and 51), not by the stage's pace this
  filing gives them.

## Drawing audit (#1981)

The owner's answers on the sixth stage's drawing audit, applied after this
group's drawing work; `game-of-thrones.json` holds the sources and grades.

- `lyanna-mormont`: her letter laid flat, curled only along its top edge (P4).
- `wylla-manderly`: her braid alone in a loose S, the tie the accent (P5). The
  owner ruled that a figure seen from behind may not stand for a character
  (Q12). The braid reads as a braid, so the merman banner is not used.
- `arnolf-karstark`: tint ivory to cyan, so the seal shows (Q1).
- `winterfell` (a place): a show-only stage at 59 / 344, the rebuilt castle with
  the Stark banner hung on the keep again (M4, Q13).
