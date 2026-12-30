# Game of Thrones, season 7 characters: Winterfell and the North

Research for #2561, the Winterfell and North group of the seventh stage (#2548,
#2552): HBO season 7, episodes 61–67. The books do not reach it. The group is
Sansa, Arya's and Bran's returns, Littlefinger and his trial, Lyanna Mormont and
the northern lords, and Brienne and Podrick.

- **Gates.** A character opens at the first explicit naming signal: the name
  said aloud, in quoted or reported speech, an introduction or a caption
  (`filing-records` §2, owner, 2026-11-26, #1145). Narration and the credits
  never count. Each gate cites its naming scene (#1425). A name only a
  transcript gives stays pending.
- **Visions.** A vision counts as narration (owner, 2026-11-22, #1525), so a
  sight in a vision opens nobody, even when the name was said before. A vision
  character is filed only where the show names them on screen in that scene
  (owner, #1951). The sixth stage left Lyanna Stark pending on that ruling.
  Owner check: whether #1951's test carries into season 7.
- **Show only.** Every record filed here is `source: 'episode'`, with chapter
  344 only to order it (#852, #2548).
- **Earlier records.** The group's returning characters (Sansa, Arya, Bran,
  Petyr Baelish, Brienne, Podrick, Jon, Davos, Meera, Wolkan, Yohn Royce, Robett
  Glover, Lyanna Mormont, Samwell Tarly, Gilly and little Sam) are filed
  already. Their season-7 steps are #2550's. Nothing here steps them.
- **Not viewed.** The episodes were not viewed. Facts come from the Game of
  Thrones Wiki's pages for episodes 61–67 (synopses, Firsts, Cast, Quotes,
  Behind the scenes and Appearances), and its Ned Umber, Alys Karstark, Lyanna
  Stark, Rhaegar Targaryen, Aberdolf Strongbeard, Henk, Koner, High Septon
  (Robert's Rebellion), Stark soldier (The Queen's Justice), Winterfell spy and
  Trial of Petyr Baelish pages, read through its API and pinned in
  `sources.json`. Every open point is under `unverified` in
  `game-of-thrones.json`.

Candidates come from every "At Winterfell" synopsis of the season (61 to 67),
the Firsts, Cast and Appearances lists of all seven episodes, and every person
those sections link to.

Counts: 3 filed, 3 pending, 1 earlier record with an owner check, the rest
omitted or other groups'.

## Filed

Each record is the show's alone, gated as an episode, with chapter 344 ordering
it. Each shows the placeholder bust until #2562 draws it, and is `pending` →
#2563 in the relationship registry.

| Record              | Gate and naming                                                                                                                                                           | Lower points (owner check)                                                                                                                                                                                                                                                                                       |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ned-umber`         | 61, "Dragonstone", his first sight: "Jon speaks Ned's name and he stands up" (Ned Umber page, reported speech)                                                            | none: he is first seen there. The episode's synopsis says only that Jon summons him (narration)                                                                                                                                                                                                                  |
| `lyanna-stark`      | 67, "The Dragon and the Wolf": Bran to Sam, "He's the son of Rhaegar Targaryen and my aunt Lyanna Stark" (Rhaegar Targaryen page, quotes), then the vision of her wedding | Seen in visions at 52 ("Home"), 56 ("Blood of My Blood", a flash) and 60 ("The Winds of Winter"); only heard at 53 ("Oathbreaker"); no line read says her name there. 57 ("The Broken Man"): Sansa tells Lyanna Mormont she was named for Sansa's aunt Lyanna, named aloud, but not in a scene where she is seen |
| `rhaegar-targaryen` | 67, "The Dragon and the Wolf", his first sight (the episode's Firsts): the same line, and "Rhaegar didn't kidnap or rape my aunt." (Lyanna Stark page, quotes)            | none: he is seen only in that vision                                                                                                                                                                                                                                                                             |

- **Ned Umber**: the boy at the head of House Umber, lord of Last Hearth, alive.
  At Winterfell Jon will not take Last Hearth from the Umbers for siding with
  the Boltons, and Ned swears fealty to the Starks again. That he is the
  Smalljon's son, and ten, comes from HBO's viewer's guide only, so no text says
  it. "Ned" is dropped from his short names: it is also Eddard Stark's. Italian:
  the name is kept (`THRONES_STAGE_7_KEPT`), as Italian Wikipedia's season-7
  episode list writes it.
- **Lyanna Stark**: Eddard's sister, House Stark, dead at her gate. Her log
  tells the earlier visions (the girl at Winterfell in 52, the dying woman at
  the tower in 60) and the reveal of 67: Jon is hers and Rhaegar's, born in
  Dorne, Rhaegar's first marriage was annulled, and the two married before a
  heart tree. The name she gives her son is left out of every text, since the
  books' Aegon Targaryen is Young Griff's claim. `nameSaidAt: 1`: in "Winter Is
  Coming" Robert asks to pay his respects to her in the crypts (the synopsis,
  reported speech). A season-1 story of Cersei's, at 5, says her name. Lyanna
  Mormont's record no longer drops "Lyanna", since the word is now in two
  characters' names and so says neither. Italian: Italian Wikipedia, "Casa
  Stark", section 5.5.3 "Lyanna Stark", Rickard's daughter (the page has a
  second section of that name, for Cregan's daughter).
- **Rhaegar Targaryen**: Daenerys's elder brother, House Targaryen, dead at his
  gate. Robert kills him in the rebellion, which the show says from season 1.
  `nameSaidAt: 1`: in "Winter Is Coming" Robert tells Eddard he kills Rhaegar in
  his dreams every night (the synopsis, reported speech). A season-1 story of
  Robert's, at 1, says the name. Italian: Italian Wikipedia, "Casa Targaryen".

The leads of `LEADS_BY_SEASON['season-7']` this group adds are Sansa, Arya, Bran
and Petyr Baelish. Season 7 has no chronicles (#2075), so each is waived in
`coverage.json`'s `leadsNamed`, each new record in its `chronicle`, and the
season's missing chronicle and relationships in its `arcFields` (the
relationships until #2554 authors them).

## Pending

Each keeps its research in `game-of-thrones.json` with `pending: true`. If a
line of the window is found that says the name, the character is filed at that
episode, show only.

- **Henk and Koner** ("The Spoils of War", 64). The two guards at Winterfell's
  gate who turn Arya away and then report to Sansa. The synopsis and their pages
  name them only in narration and the credits, and neither line their pages
  quote says a name.
- **Maynard**, the High Septon of Robert's Rebellion ("The Dragon and the Wolf",
  67, in Bran's vision). He marries Rhaegar and Lyanna in the vision. Gilly
  reads his name aloud from his journal in "Eastwatch" (65), at Oldtown. At 67
  the pages read give Sam's mention of him in narration only, and no line ties
  the name to the man seen. If a line of 67 says "Maynard" in that scene, he is
  filed there. Oldtown and the Citadel (#2564) has the 65 scene.

## Earlier record, owner check

- **Alys Karstark** (`alys-karstark`, filed in season 6 as the books' alone,
  `source: 'chapter'`). The show's Alys is seen at Winterfell in "Dragonstone"
  (61) and "Stormborn" (62), where she swears fealty with Ned Umber. The pages
  read name her only in narration ("Jon calls Alys and Ned Umber forward"), so
  the show side has no gate yet, and nothing here changes the record. If a line
  of 61 or 62 says her name, opening the show side is an owner decision: the
  record is one person in the books (Rickard's daughter, who flees to Castle
  Black) and another in the show (Harald's daughter, at Winterfell). #2550 left
  the book-only records unstepped for the same reason.

## Omitted

- **Aberdolf Strongbeard** (seen from 49, at Winterfell in 63). His page says
  the name was never said on screen: the extra gave it in a documentary and on
  social media. He is first seen before the stage.
- **Descriptors and collectives:** the Stark soldier who calls Sansa to the gate
  (63), the Stark soldier and the Winterfell local of 64, the Winterfell spy
  Littlefinger talks to (65), the guards, the Stark and Arryn men at the trial
  (67), and the northern and Vale lords who are not named.
- **Only mentioned at Winterfell:** Harald Karstark's death (filed already),
  Luwin and Rodrik Cassel (filed already), Lysa and Jon Arryn, Rickon, Elia
  Martell, and the rest of the histories in the synopses.

## Relationships (#2563)

The three owners filed above get one snapshot each, all `source: 'episode'` at
chapter 344, in the new `season-7.relationships.ts`: Ned Umber at his gate,
"Dragonstone" (61), with cards on Jon and Sansa; Lyanna Stark at hers, "The
Dragon and the Wolf" (67), with cards on Rhaegar, Jon, Eddard, Bran and Robert;
Rhaegar Targaryen at his, 67, with cards on Lyanna, Jon, Robert and Daenerys.
The North row of `STAGE_7_GROUPS` lists the three, and
`thronesSeason7NorthRelationships.test.ts` checks each card, in both locales,
closed at its gate − 1 and open at its gate, kept off the books' pages, and
unchanged to the end of the show. A book reader sees none of it.

Each card opens no earlier than both records and the fact it states: the secret
wedding, the annulment and Jon's parentage are told at 67, so no card says them
earlier. Left out:

- **Ned Umber at "Stormborn"** (62): in the background of the council, with no
  line, so no new snapshot.
- **Alys Karstark**, who swears beside Ned at 61: her record is the books'
  alone, so the show has no page to link.
- **The Smalljon** as Ned's father: only HBO's viewer's guide says it.
- **The name Jon is given at birth**: the books' Aegon Targaryen is Young
  Griff's claim.
- **Elia Martell and the High Septon who married Rhaegar and Lyanna**: neither
  is filed, so the cards say "his first marriage" and "the High Septon".
- **Benjen Stark**, Lyanna's brother: her page is at the five-card cap.
- **Viserys Targaryen**, Rhaegar's brother: left out by choice; #2603 can add
  him.
- **Returning characters' cards on the three** (Jon's, Bran's, Sam's) are not
  authored here: this child files the three owners' own cards, and #2603 authors
  those.

## Other groups

- **Gendry, the Hound, Beric and the wight hunt** (65 to 67), and the captured
  wight: Beyond the Wall (#2567).
- **Sam, Gilly and little Sam** arrive at Winterfell in 67. They are filed, and
  their Oldtown scenes (Archmaester Ebrose, Maynard's journal) are Oldtown and
  the Citadel (#2564).
- **Brienne and Podrick at the dragonpit** (67) and Brienne's errand south (66):
  King's Landing (#2558) for the summit. They are filed.
- **Hot Pie, Nymeria and the Lannister soldiers** on Arya's road home (61, 62):
  the war in the south (#2570).
