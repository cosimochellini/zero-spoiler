# Game of Thrones, season 8 characters: Winterfell before the battle

Research for #2639, the first cast group of the eighth stage (#2631, #2636): HBO
season 8, episodes 68–73. The books do not reach it. The group is Winterfell
before the battle, episodes 68 to 70: the armies' arrival, Jon and Daenerys, the
parentage told to Jon, Jaime's trial and the knighting of Brienne.

- **Gates.** A character opens at the first explicit naming signal: the name
  said aloud or shown in a caption (`filing-records` §2, owner, 2026-11-26,
  #1145). Narration, the credits and a synopsis that reports a naming never
  count. Each gate cites its naming scene (#1425). A name only a transcript or
  the subtitles give stays pending (#2631).
- **Show only.** A record filed here would be `source: 'episode'`, with chapter
  344 only to order it (#852, #2631).
- **Earlier records.** The group's returning characters are filed already: Jon,
  Daenerys, Sansa, Arya, Bran, Tyrion, Varys, Missandei, Grey Worm, Jorah,
  Davos, Samwell, Gilly, Gendry, the Hound, Jaime, Brienne, Podrick, Theon,
  Lyanna Mormont, Yohn Royce, Wolkan, Alys Karstark, Tormund, Beric, Edd,
  Melisandre, the Night King, the dragons and Ghost, and Lyanna Stark and
  Rhaegar Targaryen, who are spoken of. Their season-8 steps are #2633's.
  Nothing here steps them.
- **Not viewed.** The episodes were not viewed. Facts come from the Game of
  Thrones Wiki's pages for "Winterfell" (68), "A Knight of the Seven Kingdoms"
  (69) and "The Long Night" (70): synopses, Firsts, Deaths, Cast, Quotes and
  Behind the scenes, and each one's Appearances subpage. Its Qhono, Teela,
  Fergus, Winter town boy, Archie, William and Eddie pages were read too. All
  were read through its API and pinned in `sources.json`. Each pending
  candidate's open points are under `unverified` in `game-of-thrones.json`.

Candidates come from the "At Winterfell" synopsis of 68, the whole synopsis of
69 (every scene is at Winterfell), the opening of 70 before the charge ("The
cavalry charge"), the Firsts, Cast and Appearances lists of all three episodes,
and every person those sections link to.

Counts: 0 filed, 3 pending, 1 earlier record with an owner check, the rest
omitted or other groups'.

Leads: none are added here. `LEADS_BY_SEASON['season-8']` stays empty until a
season-8 record is filed, and the PR that files the first one adds this group's
leads (Jon, Daenerys, Jaime, Brienne) with their `leadsNamed` waivers
(`ruling:#2075`).

## Filed

None. No new character seen at Winterfell before the battle has an explicit
naming signal on the pages read. The only Firsts of 68 (Harry Strickland, Craya,
Dirah) are King's Landing's, and 69 lists none.

## Pending

Each keeps its research in `game-of-thrones.json` with `pending: true`. If a
line of 68 to 73 is found that says the name, the character is filed at that
episode, show only.

- **Qhono** (seen from 51, pending since #1955 and #2555). He rides into
  Winterfell behind Daenerys and Jon in "Winterfell" (68), tells her in Dothraki
  that her dragons are hardly eating (the synopsis has "Dothraki scouts"), and
  attends the war council in "A Knight of the Seven Kingdoms" (69). The synopses
  name him only in narration, or not at all, and neither episode's Quotes
  section holds a line that says his name. He rides with the Dothraki in "The
  Long Night" (70), which the Long Night group (#2643) checks.
- **Teela** ("A Knight of the Seven Kingdoms", 69, and in the crypts in 70). The
  girl who tells Davos, as he serves stew, that she wants to fight, and whom
  Gilly asks down to the crypts. Her page says the name comes from the subtitles
  and transcripts and is not said on screen. A name only a transcript gives
  stays pending (#2631).
- **Fergus** ("A Knight of the Seven Kingdoms", 69). The commoner who tells
  Davos that the smallfolk are not soldiers, and is sent to the quartermaster.
  The synopsis does not name him, the line his page quotes does not say his
  name, and the credits are the only source of it. His death in 70 was cut from
  the episode, his page says.

## Earlier record, owner check

- **Alys Karstark** (`alys-karstark`, filed in season 6 as the books' alone,
  `source: 'chapter'`). The show's Alys is at Winterfell in 68 and 69, and in
  the godswood with Theon in 70. The pages read name her only in narration and
  the credits, so the show side still has no gate, and nothing here changes the
  record. The stage-7 Winterfell group (#2561) left the same check: the record
  is one person in the books and another in the show, so opening a show side is
  an owner decision.

## For the returning records (#2633)

- **"Aegon Targaryen" for Jon Snow.** In the crypts in "Winterfell" (68) Sam
  tells Jon "You're Aegon Targaryen, true heir to the Iron Throne" (the
  episode's Quotes), and Jon tells Daenerys the same name in 69. It is a real
  name that says who Jon is, so the leak scan's short names may need it
  (`filing-records` §2, Joker for Doflamingo). The books' Aegon Targaryen is
  Young Griff's claim, and the stage-7 group left the name out of every text.
  Whether `jon-snow` takes it is #2633's call.

## Returning characters' relationships (#2642)

Sixteen returning owners get season-8 snapshots at "Winterfell" (68) and "A
Knight of the Seven Kingdoms" (69), in the `winterfell8` block of the module
that first filed each one (`season-1`, `season-2`, `season-3` and
`season-6.relationships.ts`). Each card is the show's alone, gated at the
episode whose synopsis tells the scene, and worded to stay true through "The
Iron Throne" (73). Pins are in `thronesSeason8WinterfellRelationships.test.ts`.

| Owner              | Snapshots  | New cards on                                                     |
| ------------------ | ---------- | ---------------------------------------------------------------- |
| arya-stark         | 68, 69     | the Hound (68), Gendry (68, 69)                                  |
| bran-stark         | 68, 69     | Jaime (68, 69), Theon (69)                                       |
| brienne-of-tarth   | 69         | Jaime                                                            |
| daenerys-targaryen | 68, 69     | Sansa (68, 69), Sam (68), Jon, Jaime (69)                        |
| gendry             | 68, 69, 71 | Arya (68, 69, retyped at 71)                                     |
| gilly              | 69         | Sam                                                              |
| grey-worm          | 69, 71     | Missandei (69, and the sweep's rewording at 71)                  |
| jaime-lannister    | 68, 69     | Bran (68, 69), Daenerys, Brienne, Tyrion (69)                    |
| jon-snow           | 68, 69     | Sam, Arya (68), Lyanna Stark (69)                                |
| jorah-mormont      | 69         | Lyanna Mormont, Sam                                              |
| lyanna-mormont     | 69         | Jorah                                                            |
| missandei          | 69         | Grey Worm                                                        |
| podrick-payne      | 69, 73     | Brienne (69, and the sweep's rewording at 73)                    |
| samwell-tarly      | 68, 69     | Jon (68), Gilly, Jorah (69)                                      |
| sansa-stark        | 68, 69     | Daenerys (68, 69, retyped at 73), Tyrion (68), Theon, Jaime (69) |
| theon-greyjoy      | 69         | Sansa, Bran                                                      |

- **Owner rulings (#2631).** Jon is no longer King in the North from 68, and no
  card gives him the name Aegon. Gilly is Sam's partner, "compagna" in Italian,
  never "amante".
- **The sweep's snapshots (#2634).** Where a sweep snapshot is filed at 68, the
  group's cards are merged into it; every later sweep snapshot copies the
  group's page with its own stale card swapped. Daenerys's card on Jon is
  rewritten at 69, so the sweep's 68 card ends there. Grey Worm's card on
  Missandei (71) and Podrick's on Brienne (73) are the group's own cards
  reworded at the sweep's counts, with the sweep's words.
- **Retyped cards.** Gendry's card on Arya becomes "Former lover" at 71, and
  tells his proposal and Arya's refusal; Gendry gets a 71 snapshot for it.
  Gendry leaves Arya's page at 70 for the cap; #2654 brings him back at 71 with
  the proposal. Sansa's card on Daenerys becomes "Jon’s late beloved" in the
  sweep's 73 snapshot. Jaime's card on Daenerys is typed "Daughter of the king
  he killed", which stays true through 73.
- **From 70.** Eight of these pages get the Long Night group's (#2646) snapshots
  at 70, built on this group's pages at 69: Arya's, Bran's, Daenerys's, Jorah's,
  Lyanna Mormont's, Samwell's, Sansa's and Theon's. For the five-card cap, the
  Hound and Gendry leave Arya's page there; Theon and Jaime leave Sansa's; Sansa
  and Jaime leave Daenerys's; Jaime and Lyanna Stark leave Bran's; Bran leaves
  Samwell's; and Wyman Manderly leaves Lyanna Mormont's. Bran's card on Theon
  and Theon's on Bran are rewritten there.
- **Dropped cards.** A page keeps five cards, so each new card takes the place
  of an older one: Jon's cards on Cersei and Rhaegar (Cersei's so that Tyrion's
  card at 67 stays to 70, #2724), Daenerys's on Jorah and Viserion, Sansa's on
  Petyr, Bran and Arya, Arya's on Petyr and Brienne, Bran's on Petyr and
  Rhaegar, Jaime's on Bronn and Euron, Gendry's on Beric, Theon's on Daenerys,
  Jorah's on Thoros, and Lyanna Mormont's on Davos.

## Omitted

- **Descriptors and collectives:** the winter town boy who climbs a tree to see
  the army (68; his page is titled by a description), the village and winter
  town women, the Stark soldier who spits near the Lannister brothers (69), the
  Stark guards, archers and bannermen, the Knights of the Vale, the Unsullied,
  the Dothraki scouts, the Night's Watch and Eastwatch survivors, and the
  ironborn with Theon.
- **Unnamed in the credits:** the two guest actors of 68 and the five of 69
  credited with no role.
- **Aberdolf Strongbeard** (68, 69, uncredited). His page says the name was
  never said on screen (#2561).
- **Only mentioned at Winterfell:** Jenny of Oldstones, of Podrick's song (69);
  the Thenn Sam once killed (69); Locke, Viserys, Aerys II, Drogo, Jeor Mormont,
  Grenn, Pypar, Thoros, Tywin, Robert, Catelyn and the rest of the histories in
  the synopses and Quotes. Each is filed already or only spoken of.

## Other groups

- **The battle and the crypts** in "The Long Night" (70), with Martha, its only
  First, the dead and the Night King: the Long Night (#2643).
- **King's Landing** in 68: Harry Strickland (filed), Marei, Craya, Dirah, and
  the soldiers they speak of: Archie and William (only mentioned, omitted by
  #2570) and Eddie (pending since #2570): King's Landing (#2647).
- **Last Hearth** in 68: Tormund, Beric and Edd find Ned Umber's body (all
  filed). Ned's death is #2633's step.
