# Game of Thrones, season 4 characters: the Wall and beyond

Research for #1752, the Wall and beyond group of the fourth stage (#1739,
#1742): HBO season 4 (episodes 31–40) and _A Storm of Swords_ chapters 53–81,
Tyrion VI to the epilogue (site chapters 197–225). The group is the wildling
attack on Castle Black and Mole's Town (Mance, Tormund, Styr and the Thenns,
Ygritte, the giants), the Night's Watch (Janos Slynt, Alliser Thorne, Sam and
Gilly), Stannis's host where it reaches the Wall, and Bran's road beyond the
Wall (the Reeds, Hodor, Coldhands by medium, the mutineers at Craster's Keep in
the show, the cave by medium).

- **Gates.** A character opens at the first explicit naming signal in each
  medium (`filing-records` §2): in a book chapter, the name in quoted dialogue;
  in an episode, a spoken line or an on-screen caption. Narration, thought, cast
  lists and the credits never count. Each gate cites its naming scene (#1425). A
  synopsis that reports a line ("Mance tells Jon that the giant was Mag the
  Mighty") is taken as the spoken line it reports and listed as an owner check.
- **Chapters.** Site chapter = 144 + the book's chapter N, prologue 0 (A Wiki of
  Ice and Fire's `A_Storm_of_Swords-Chapter_N`); _A Dance with Dragons_' chapter
  N is 272 + N. The group's chapters are Jon VII (199), Bran IV (200), Jon VIII
  (208), Jon IX (213), Jon X (217), Samwell IV (219), Jon XI (220), Samwell V
  (222) and Jon XII (223); its episodes are all ten of season 4 but "The Laws of
  Gods and Men" (36).
- **Dated steps** pin both numbers and stop at episode 40 / chapter 225, except
  where the other medium tells the fact later and keeps its later number (#852):
  Jon's choosing is episode 42 in the show, and Bran's cave is _A Dance with
  Dragons_' Bran II (285) in the books. A step one medium alone tells carries
  `source`, its other number only ordering it.
- **Not viewed.** Neither the episodes nor the books were viewed. Book facts
  come from A Wiki of Ice and Fire's chapter pages, cached in the main
  checkout's `.gate/firecrawl/`, and its Coldhands, Mag Mar Tun Doh Weg, Cotter
  Pyke, Denys Mallister, Janos Slynt and Lord of Bones pages (read through the
  Firecrawl tool, now cached), with the cached Styr, Tormund and Val pages; show
  facts from the Game of Thrones Wiki's season-4 episode pages and its pages for
  Styr, Karl Tanner, Locke, Olly, Mag Mar Tun Doh Weg, Alliser Thorne, Janos
  Slynt, Tormund, Mance Rayder, Leaf, Three-Eyed Raven, Gilly, Samwell Tarly and
  the Reeds. Every open point is under `unverified` in `game-of-thrones.json`.

Counts: 5 filed (one of them in `season-3.ts`), 3 pending, 1 owner check left
unfiled, the rest omitted; 13 earlier records stepped, Styr checked and left
books-only.

Jon Snow, Mance Rayder and Bran Stark join the season's cast row
(`leads['season-4']`).

## Filed

Gates as episode / site chapter. A `source` record gives the other number only
to order it.

| Record                              | Show                                                                                                                                                         | Books                                                                                                                                                                    |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `karl-tanner` (show only)           | 34, "Oathkeeper": his own boast names him as the man from Gin Alley drinking from Lord Commander Mormont's skull (Game of Thrones Wiki, Karl Tanner, quotes) | none: the books' Karl is Clubfoot Karl, a record of his own (#1638); 276, _A Dance with Dragons_' Bran I, which these episodes adapt for the mutineers' end, orders him  |
| `coldhands` (books only)            | none: the show has no Coldhands; 30, which adapts Bran IV, orders him                                                                                        | 200, Bran IV: Jojen asks, "This ... Coldhands?", and Gilly says it is only what she and Sam call him (A Wiki of Ice and Fire, Coldhands, quotes cited to Chapter 56)     |
| `cotter-pyke` (books only)          | none in season 4; 40 orders him                                                                                                                              | 222, Samwell V: Ser Denys names Cotter Pyke by name, as a man violent since boyhood, in quoted speech (A Wiki of Ice and Fire, Cotter Pyke, quotes cited to Chapter 78)  |
| `three-eyed-crow`                   | 40, "The Children": Bran asks the old man in the roots if he is the Three-Eyed Raven of his visions, and he says he is (synopsis, reported; owner check)     | 306, _A Dance with Dragons_' Bran III, a safe later pin past the stage (#852): Bran II (285) takes Bran to him, naming him in narration only; no quote read (unverified) |
| `mag-the-mighty` (in `season-3.ts`) | 40, "The Children": Mance tells Jon that the giant who never came out of the tunnel was Mag the Mighty, the giants' king (synopsis, reported; owner check)   | 159, Jon II: Tormund tells Jon, "That was Mag Mar Tun Doh Weg. Mag the Mighty" (A Wiki of Ice and Fire, Mag Mar Tun Doh Weg, quotes cited to Chapter 15)                 |

- Karl Tanner: role leader of the mutineers at Craster's Keep, Night's Watch,
  alive at 34; `deceased` at 35 ("First of His Name": Jon drives Longclaw
  through his skull after Sissy stabs him). His log is "Oathkeeper"'s: a
  cutthroat from Gin Alley, the man who killed Craster in the mutiny, drinking
  from Mormont's skull, Craster's last son left in the woods, Bran's party taken
  and Bran known for Jon's brother. Lower points, owner checks: "Walk of
  Punishment" (23) and "And Now His Watch Is Ended" (24) name him in narration
  only (#1638 left him pending for it), and in "Breaker of Chains" (33) the
  synopsis has Jon name Rast and Karl Tanner, reported. Italian kept: "Karl
  Tanner" (Italian Wikipedia's "Karl Piededuro" is the books' Clubfoot Karl). He
  is the stage's first show record, so the season-4 heading's episode row moves
  to `season-4` / `wine` (`thronesSeason4Heading.test.ts`).
- Coldhands: role rider in black beyond the Wall, "No allegiance", alive. His
  log is what Bran IV tells: he saved Sam, Gilly and the baby from the dead with
  his ravens and brought them on his elk to the Black Gate, which he cannot
  pass; they call him Coldhands for his icy hands; Sam says he dresses like a
  brother and is pale as a wight but speaks and has no blue eyes; Jojen says
  Bran is the one he seeks. That he is dead is _A Dance with Dragons_' (past the
  stage), so he is `alive` here. Samwell III (190) shows him unnamed, a floor.
  Italian "Manifredde", the Italian Game of Thrones Wiki's form; the Mondadori
  form was not checked.
- Cotter Pyke: role commander of Eastwatch-by-the-Sea, Night's Watch, alive. His
  log is Samwell V's: at Castle Black for the choosing, one of the two leading
  candidates, he despises the commander of the Shadow Tower, and Sam talks him
  into backing Jon. Owner check: he first appears in Samwell IV (219), where the
  synopsis has Pyp suggest Sam win over Ser Denys or Cotter Pyke, reported; if a
  line there says his name, the gate is 219. Jon X (217) has Mance say his name
  while he is off the page; owner check: if that line is quoted, the gate
  is 217. Italian `Guardiani della notte#Cotter Pyke`.
- Three-eyed crow: the books' name, with `episodeName` "Three-Eyed Raven" (the
  show never says crow, the books never raven), role greenseer in the cave
  beyond the Wall, "No allegiance", alive. His log is what episode 40 shows and
  _A Dance with Dragons_' Bran II tells: an old man rooted in a weirwood deep in
  a cave, with the children of the forest, who has watched Bran all his life.
  The dream figure of earlier seasons was left out by stages 1 to 3; the record
  opens where he is met. His later identity, told in both media after the stage,
  is not filed. Italian "Corvo con tre occhi" in both media (the dub's "Corvo
  con Tre Occhi", Italian Game of Thrones Wiki).
- Mag the Mighty: role giant in Mance Rayder's host, Wildlings. Status: the
  books' `alive` at 159; `deceased` at 40 / 208, dead from his show gate (he
  dies at the inner gate in "The Watchers on the Wall", 39) and in Jon VIII
  (208), where Jon finds him dead beside Donal Noye. #1638 left him out as a bit
  part of Jon I and II; the issue names the giants, and stage 4 gives him the
  castle's gate and his death, so he is filed now, in `season-3.ts`, since a
  season-4 record gated at chapter 159 would open the season-4 heading in stage
  3 (owner check). "The Watchers on the Wall" names him only in the credits.
  Italian "Mag il Possente" (Italian Game of Thrones Wiki).

Each one is drawn in the drawing child (#1760, below). Relationships: `pending`
→ #1768.

## Pending

- **Olly** (show only). Seen from "Breaker of Chains" (33), the boy Styr sends
  to Castle Black, trains in "Oathkeeper" (34), and shoots Ygritte in "The
  Watchers on the Wall" (39). No quote or synopsis read has his name said in
  season 4; he waits for a season-5 line (owner check if a season-4 one says
  it). The books have no Olly.
- **Leaf** (both media). The child of the forest who saves Bran's party in "The
  Children" (40) answers "the First Men called us 'the Children'" and gives no
  name; the books name her only in _A Dance with Dragons_' Bran III (306), where
  Bran names her. Owner check: if a season-4 or season-6 line says "Leaf", she
  is filed at that episode with her book gate at 306.
- **Denys Mallister** (books only). He first appears in Samwell IV (219) and has
  scenes in Samwell V (222) and Jon XII (223), but no quote read says his name:
  the synopses name him, Pyp's suggestion is reported, and his own quoted lines
  and Cotter Pyke's about him do not say it. Owner check: a line in Samwell V
  surely addresses him; if the owner accepts it or a quote is found, he is filed
  at 219 or 222, books only, with Cotter Pyke's shape (commander of the Shadow
  Tower). The show's Denys comes in season 5, at the choosing of "The House of
  Black and White" (42; Game of Thrones Wiki, Jon Snow), past its stage.

## Owner check, not filed

- **Locke** (show only). Still pending from #1637: he joins the Watch in
  "Oathkeeper" (34), leads Jon's party to Craster's Keep and dies when Bran
  wargs into Hodor in "First of His Name" (35), but no quote read (his page's
  quotes, the episode pages) has his name said on screen. He is omitted unless
  the owner finds a line; he would open at the first such episode with his
  stage-3 steps.

## Earlier records stepped

Steps in the module that first filed each, as episode / site chapter.

- Mance Rayder (`season-3.ts`): `captured` at 40 / 217 ("The Children": he
  throws down his arms before Stannis; Jon X: surrounded and captured).
- Tormund (`season-3.ts`), the show's alone: `captured` at 39 ("The Watchers on
  the Wall": taken at Castle Black with Jon's crossbow bolts in him; still held
  in "The Children"). In the books he escapes Stannis's charge in Jon X; chapter
  208 only orders it.
- Val (`season-3.ts`), books only: `captured` at 219 (taken with Dalla's son
  after the battle of Jon X; Samwell IV is the first chapter that has her held,
  the safe later pin).
- Lord of Bones (`season-2.ts`), books only: `captured` at 213 (Jon IX has him a
  captive witness against Jon; that Cotter Pyke took him near Long Barrow is
  told in Jon X, 217).
- Jon Snow (`season-1.ts`): `imprisoned` at 213 and `alive` at 217, the books'
  alone (Slynt throws him into an ice cell in Jon IX and sends him to treat with
  Mance in Jon X; the show's hearing in "Two Swords" lets him go); role Lord
  Commander of the Night's Watch at 42 / 223 (Jon XII; the show's choosing is
  "The House of Black and White", past its stage, #852).
- Alliser Thorne (`season-1.ts`), the show's alone: role acting Lord Commander
  of the Night's Watch at 31 ("Two Swords"; Slynt's "you can't be acting Lord
  Commander forever" in "Oathkeeper"); Jon IX (213), where he comes back with no
  such post, orders it. His single role becomes a timeline.
- Janos Slynt (`season-1.ts`): role brother of the Night's Watch at Castle Black
  and affiliation Night's Watch at 31 / 213 (on the panel at Jon's hearing in
  "Two Swords"; at Castle Black with Thorne in Jon IX), the pair his black cloak
  is drawn at.
- Gilly (`season-2.ts`): role Craster's daughter, under Samwell Tarly's
  protection at the Wall, at 30 / 219 ("Mhysa": Aemon lets her stay at Castle
  Black; Samwell IV: back at Castle Black, nursing Mance's son).
- Bran Stark (`season-1.ts`): `captured` at 34 and `alive` at 35, the show's
  alone (the mutineers at Craster's Keep; chapter 276 orders them); role in the
  cave of the children of the forest, beyond the Wall, at 40 / 285 ("The
  Children"; _A Dance with Dragons_' Bran II, #852; reworded by #1986).
- Hodor (`season-1.ts`), Meera Reed and Jojen Reed (`season-2.ts`): `captured`
  at 34 and `alive` at 35, the show's alone, as Bran's.

Checked, not stepped:

- Styr (`season-3.ts`): the show side stays closed. His four episodes ("Two
  Swords", "Breaker of Chains", "The Mountain and the Viper", "The Watchers on
  the Wall") name him in the Game of Thrones Wiki's synopses, Firsts and credits
  only; no quoted line says "Styr" or "Magnar". His death on the stair (Jon
  VII, 199) stays the books'; if a line says his name, the record opens at that
  episode and his death becomes a pair at 39.
- Ygritte, Grenn, Pypar, Donal Noye and Rast: their deaths (39 / 199, 39 / 199
  in the show, 39 / 208, 35 / 199) were already filed.
- Stannis Baratheon: his host breaks Mance's at 40 / 217 and he is at Castle
  Black in Jon XI (220) and Samwell V (222), offering Jon Winterfell; no field
  changes. Davos, Melisandre, Selyse and Shireen at Castle Black in "The
  Children" (and Melisandre in Jon XI) change no field either. Stannis's
  Dragonstone side is another group's.
- Samwell Tarly (he kills the Thenn warg in 39, moves Gilly to Mole's Town in
  33, brings off the choosing in Samwell V), Maester Aemon, Eddison Tollett
  (left in command atop the Wall in 39), Othell Yarwyck, Bowen Marsh, Halder and
  Todder: no field changes.
- Jon's command of the Wall's defence for one night (Jon VIII; "The Watchers on
  the Wall") and his parley with Mance (40 / 217) are not roles.
- Summer and Ghost: Summer is trapped and Ghost caged by the mutineers in
  "Oathkeeper" and both freed in "First of His Name"; a direwolf's captivity is
  left out, as stage 3 left out Ghost's partings.
- Dalla: her death at 40 / 219 was filed with her season-3 record.
- Clubfoot Karl, Dirk and Ollo Lophand: Ollo's death at 35 / 276 was filed; the
  books' stage tells nothing more of the mutineers.

## Omitted

- **Bit parts, one scene of their own in the synopses read:** Satin (archer
  beside Jon in Jon VII, sparring partner in Jon XI; Jon's steward is _A Dance
  with Dragons_'), Iron Emmett (Jon XII), Varamyr Sixskins (Orell's eagle bursts
  into flames in Jon X; the prologue of _A Dance with Dragons_ is his), Harma
  Dogshead (dies in Jon X), Dormund and Toregg (Jon X), Hobb (the show's cook
  in 39) and Three-Finger Hobb, Sissy and Morag (Craster's wives in 34 and 35,
  named in the synopses and credits), the Thenn warg (a descriptor, 31–39),
  Dongo (the second giant of 39, credits only), Olly's mother and father.
- **Named in battle lists only (Appearing):** Big Boil, Cellador, Clydas,
  Dornish Dilly, Easy, Dick Follard, Hairy Hal, Kegs, Meliana, Mully, Old and
  Young Henly, Owen the Oaf, Quort, Red Alyn of the Rosewood, Sky Blue Su, Spare
  Boot, Spotted Pate of Maidenpool, Arron, Jack Bulwer (filed in the books at
  300 with #2508; see the season-6 Wall inventory), Emrick, Hareth, Zei, Glendon
  Hewett, Wynton Stout, Tim Tangletongue, Quenn, Torwynd, Donnel Hill, Ulmer of
  the Kingswood.
- **Collectives and descriptors:** the Thenns, the giants and mammoths, the
  mutineers, Craster's wives, Gilly's son and Mance's son (unnamed in the
  stage), Stannis's knights and riders.
- **Only mentioned:** Sigorn (Jon XI), Lord Commander Qorgyle, the Weeper
  (Samwell IV), Joramun, Bael the Bard, Gendel and Gorne.

The Wall's sealed-tunnel stage (39 / 217, #1782) and Mole's Town (open at 33,
sacked at 38 / 199) are filed and need no change here. New places (the cave of
the three-eyed crow, the Shieldhall, the Lance) belong to the places child
(#1743).

## Drawings (#1760)

Each replaces its `PERSON` placeholder.

- **Karl Tanner** (`art/wall.ts`): Jeor Mormont's skull made a cup of wine, with
  a dagger beside it. He drinks from the skull in "Oathkeeper" (34) and fights
  Jon with daggers in "First of His Name" (35; Game of Thrones Wiki, Karl
  Tanner). The wine is the accent. Stage at 35 / 276 (show only, as the record):
  the cup on its side and the wine spilled. The drawing audit (#1779) draws the
  cup plainly as a skull, its brow ridge and its two eye sockets hatched as
  empty hollows, because the bare cranium read as a bowl.
- **Coldhands** (`art/north.ts`): the great elk he rides. At his gate Gilly says
  he brought her and Sam there on it (Bran IV, 200). No stage: that he is dead
  is told in _A Dance with Dragons_, past the stage, and so is his elk's end.
- **Cotter Pyke** (`art/wall.ts`): his studded brigantine, with two dice at its
  foot (Samwell V, 222; A Wiki of Ice and Fire, Cotter Pyke). No stage.
- **The three-eyed crow** (`art/north.ts`): an empty seat woven of weirwood
  roots. Neither the old man nor a bird is drawn, so the drawing tells nothing
  of who he is in either medium. No stage. The drawing audit (#1779) redraws it
  as a throne of roots in 3/4, with a back, two arms and a seat, because the
  hanging roots did not read as a seat and came close to a face.
- **Mag the Mighty** (`art/wildlings.ts`): the mammoth he rides, as the books
  open him alive at 159 (Jon II). His death draws the tunnel's iron gate shut,
  the gate he went into and never came out of. It is two stages with the same
  drawing:
  - the show's, at 40 / 208 with source episode, at his gate, since the show
    opens him dead (#1683);
  - the books', at 40 / 208 with source chapter (Jon VIII).

  The drawing audit (#1779) splits them: the books' stage shows two bars of the
  gate wrenched apart and a snapped chain, as Mag wrenches it in Jon VIII, and
  the show's keeps the gate shut and whole, its accent on one bar. They share
  only the arch.

- **Returning characters, no stage added.** The captures (Mance at 40 / 217,
  Tormund at 39 in the show, Val at 219 and the Lord of Bones at 213 in the
  books, Bran's party at Craster's Keep at 34 in the show) are states, not
  objects. So are Jon's cell (213) and release (217). The roles change no drawn
  object: Alliser's acting command (31, show), Janos's posting (31 / 213, whose
  black cloak stage was already filed), Gilly's new role (30 / 219), the cave
  (40 / 285) and Jon's command (42 / 223, owner check). The deaths at the Wall
  were already drawn: Ygritte, Grenn, Pyp and Styr (39 / 199), Donal Noye (39 /
  208), Rast (35 / 199), Dalla (40 / 219) and Jojen in the show (40 / 344).
  `thronesSeason4Wall.test.ts` lists every stage-4 stage of these records in
  `STAGE_FOUR`.
