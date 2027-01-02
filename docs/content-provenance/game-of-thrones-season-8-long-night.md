# Game of Thrones, season 8 characters: the Long Night

Research for #2643, the second cast group of the eighth stage (#2631, #2636):
HBO season 8, episodes 68–73. The books do not reach it. The group is the Long
Night, episode 70: the battle of Winterfell, the Night King, and the dead.

- **Gates.** A character opens at the first explicit naming signal: the name
  said aloud or shown in a caption (`filing-records` §2, owner, 2026-11-26,
  #1145). Narration, the credits and a synopsis that reports a naming never
  count. Each gate cites its naming scene (#1425). A name only a transcript or
  the subtitles give stays pending (#2631).
- **Scope.** New characters first named at 70. A character filed already gets no
  new record here; its deaths and other season-8 steps are #2633's.
- **Show only.** A record filed here would be `source: 'episode'`, with chapter
  344 only to order it (#852, #2631).
- **Not viewed.** The episodes were not viewed. Facts come from the Game of
  Thrones Wiki's page for "The Long Night" (70): its synopsis, Firsts, Deaths,
  Cast, Quotes and Behind the scenes, and its Appearances subpage. Its Martha,
  Qhono, Teela, Fergus and Stark (wight) pages were read too, and so were "The
  Last of the Starks" (71) and "The Bells" (72) for the two characters whose
  next scenes are there. All were read through its API and pinned in
  `sources.json`. Each unfiled candidate's open points are under `unverified` in
  `game-of-thrones.json`.

Candidates come from the whole synopsis of 70, its Firsts, Deaths and Cast
lists, its Appearances subpage, and every person those sections link to. The
Winterfell group's inventory (`game-of-thrones-season-8-winterfell.md`, #2639)
covers the opening of 70 before the charge, and its findings are not repeated
here.

Counts: 0 filed, 1 pending (handed to #2651), 1 left unfiled with no scene to
file him at, the rest omitted, other groups' or other issues'.

Leads: none are added here. `LEADS_BY_SEASON['season-8']` stays empty until a
season-8 record is filed
(`files each arc's leads as distinct characters of the same archive` in
`src/data/archive.test.ts`). The PR that files the first one adds the Winterfell
group's leads (Jon, Daenerys, Jaime, Brienne) and this group's, each with its
`leadsNamed` waiver (`ruling:#2075`). This group's natural leads are returning
characters too: Arya, Jon, Daenerys and the Night King.

## Filed

None. The episode's only First is Martha, and no page read has her name said
in 70. Every other named character in the episode is filed already or omitted
below.

## Handed over

- **Martha** (`martha`; filed at 72 by #2651, see
  `game-of-thrones-season-8-road-south.md`). The episode's only First: a
  Winterfell girl who hides with Varys behind Lyanna Stark's statue in the
  crypts when the dead rise (her page; the synopsis does not name her). No line
  of 70 on the pages read says her name, and the credits are its only source
  there. Her first naming signal is in "The Bells" (72), on Dragonstone: her
  page's Dialogue line has Varys ask "What have I told you, Martha?". The
  episode's synopsis reports the scene in narration. So she opens at 72, show
  only, with chapter 344 ordering her, in the road south and the fall (#2651),
  whose window (71–72) holds Varys's last scenes.

## Not filed, with no later scene

- **Qhono** (seen from 51; pending since #1955, #2555 and #2639). He rides in
  the Dothraki charge under Jorah at the start of 70, dies in it and is among
  the wights the Night King raises (the synopsis names him only in narration).
  His corpse is burned with the fallen in "The Last of the Starks" (71), and his
  page lists no later scene. Neither episode's synopsis or Quotes section, nor
  his page, holds a line that says his name. So no episode of 51 to 73 is known
  to say it, and the stage ends with him unfiled. His research stays in
  `game-of-thrones.json` with `pending: true`, so that a line found later can
  still file him at its episode.

## Other issues

- **Teela** (pending, #2639). She is in the crypts in 70 and survives the rising
  of the dead. Her page still says the name comes from the subtitles and
  transcripts and is not said on screen, so she stays pending under the
  Winterfell group's key.
- **Fergus** (pending, #2639). His death in 70 was cut from the episode, his
  page says, so 70 shows him nowhere.
- **Alys Karstark** (`alys-karstark`, the books' alone). She is in the godswood
  with Theon. The synopsis, in narration only, and her page have her die there,
  but the episode page's Behind the scenes says the aired episode never shows
  her dead. Her show side is the owner check the Winterfell group left (#2561,
  #2639).
- **The returning dead and the living** are filed already: Theon, Jorah, Lyanna
  Mormont, Beric, Edd, Melisandre, the Night King and Viserion die, and Arya,
  Jon, Daenerys, Sansa, Bran, Tyrion, Varys, Missandei, Grey Worm, Davos,
  Samwell, Gilly, Jaime, Brienne, Podrick, the Hound, Gendry, Tormund, Drogon,
  Rhaegal and Ghost live through the battle. Their season-8 steps, deaths
  included, are #2633's. Nothing here steps them.
- **The Mud Gate**, only mentioned (the Blackwater): the places (#2635).

## Omitted

- **Descriptors and collectives:** the White Walkers, the wights, the wight
  giant who breaks the gate (credited as "Giant"), the Woman with Elderly
  Parents and the Northman of the credits, the Unsullied, the Dothraki, the
  Knights of the Vale, the Stark archers and bannermen, the ironborn with Theon,
  the Night's Watch officer and the soldiers and wildlings of the uncredited
  list, and the women, children and men in the crypts.
- **Stark (wight)**, the long-dead Stark who rises from a tomb in the crypts.
  His page is titled by a description, its name is conjecture, and he is never
  named.
- **A child:** Sam, Gilly's son (credited as Sam in 70), omitted in every
  earlier stage as an infant and a child.
- **Unnamed in the credits:** the three guest actors credited with no role.
- **Aberdolf Strongbeard** (uncredited). Never named on screen (#2561, #2639).
- **Only mentioned:** the King in the North whose statue stands in the crypts
  (unidentified), Shireen (filed), and the God of Death Melisandre and Arya
  speak of.

## Relationships of the returning characters (#2646)

Fourteen characters filed before stage 8 get cards at "The Long Night" (70), all
`source: 'episode'` at chapter 344, in a `longNight8` block of the module that
first filed each: Arya, Sansa, Bran, Theon, Jorah, Daenerys, Beric, Sandor and
Samwell in `season-1.relationships.ts`, Melisandre, Davos and Edd in
`season-2.relationships.ts`, and Lyanna Mormont and the Night King in
`season-6.relationships.ts`. Every fact is from the Game of Thrones Wiki's page
for the episode (717684), its synopsis and Quotes, read through its API and
pinned in `sources.json`; no transcript. The quotes are the synopsis's: “Not
today”, “Tell her that” and “stick them with the pointy end”. New cards, by
owner (a card carried from the snapshot before is not listed):

| Owner      | New cards at 70                                       |
| ---------- | ----------------------------------------------------- |
| Arya       | the Night King, Beric, Melisandre, Sansa (the crypts) |
| Sansa      | Arya (the crypts), Tyrion                             |
| Bran       | Theon, the Night King, Arya                           |
| Theon      | Bran                                                  |
| Jorah      | Sam (the Tarly sword)                                 |
| Daenerys   | Jorah (his death), Viserion (his fall)                |
| Beric      | Arya, Sandor                                          |
| Sandor     | Arya                                                  |
| Samwell    | Edd, Jorah (the Tarly sword)                          |
| Melisandre | Arya, Davos (dawn)                                    |
| Davos      | Melisandre (dawn)                                     |
| Edd        | Samwell                                               |
| Lyanna     | the Night King (the giant)                            |
| Night King | Arya, Bran, Theon, Viserion, Daenerys                 |

- **Merged with #2634.** Jorah's, Melisandre's and Sandor's pages already had a
  snapshot at 70 that rewords a stale card; these cards join it, and its pins
  hold. Arya's, Sansa's, Daenerys's and Davos's later #2634 snapshots (71,
  72, 73) carry this group's cards, with only their own card swapped.
- **Every card holds through 73.** Theon, Jorah, Beric, Lyanna, Edd, Melisandre
  and the Night King die at 70; their own pages tell the battle in the past, and
  no card gives a dead person a living title (Daenerys's knight is the "Knight
  who died for her"). Jon is no King in the North here.
- **The giant** who kills Lyanna is no record, so her card on the Night King
  tells it: one of his dead giants, and the Night King raising her.
- **Left for the five-card cap at 70**, against the Winterfell group's (#2642)
  pages at 69: Bran, Sandor and Gendry leave Arya's page; Theon and Jaime leave
  Sansa's; Sansa and Jaime leave Daenerys's; Lyanna Stark and Jaime leave
  Bran's; Bran leaves Samwell's; Wyman Manderly leaves Lyanna's; Tormund leaves
  Beric's; Brienne leaves Sandor's; Stannis leaves Melisandre's; Alliser leaves
  Edd's; the Three-Eyed Raven, Meera and Hodor leave the Night King's. Theon's
  and Jorah's pages keep their people: Theon's card on Bran and Jorah's on Sam
  are rewritten. Theon's page has no card on the Night King: his card on Bran
  tells that the Night King killed him, not the Night King's own death.
- **Merged with #2642.** The Winterfell group's 68 and 69 snapshots landed with
  this group's at 70, so each page here starts from that group's page at 69:
  Daenerys keeps its card on Jon, Theon its card on Sansa, Samwell its cards on
  Jon and Gilly, Jorah its card on Lyanna Mormont, Lyanna Mormont its card on
  Jorah, and Sansa its card on Daenerys. Bran's card on Theon and Theon's on
  Bran were already on those pages at 69, so the test no longer counts them as
  added.
- **Left out**: Jon, Tyrion, Grey Worm, Brienne, Jaime and the others who live
  through the battle get no snapshot at 70: their pages are the Winterfell
  group's (#2642) or keep #2634's carried cards. Alys Karstark, Qhono and the
  unnamed dead have no card. Pins are in
  `thronesSeason8LongNightRelationships.test.ts`.
