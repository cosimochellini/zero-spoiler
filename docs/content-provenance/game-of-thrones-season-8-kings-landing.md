# Game of Thrones, season 8 characters: King's Landing

Research for #2647, the third cast group of the eighth stage (#2631, #2636): HBO
season 8, episodes 68–73. The books do not reach it. The group is King's
Landing, episodes 68 to 72: Cersei, Euron, the Golden Company and Harry
Strickland, Qyburn, the Mountain, the burning of the city, and Arya and the
Hound there.

- **Gates.** A character opens at the first explicit naming signal: the name
  said aloud or shown in a caption (`filing-records` §2, owner, 2026-11-26,
  #1145), including a name in someone's speech that a page reports (Ned Umber's
  gate in the seventh stage, #2561). Narration alone and the credits never
  count. Each gate cites its naming scene (#1425). A name only a transcript or
  the subtitles give stays pending (#2631). A corpse named on screen is filed
  (owner, 2026-12-30, #2601).
- **Show only.** Each record filed here is `source: 'episode'`, with chapter 344
  only to order it (#852, #2631). They are season 8's first records, so this
  group also does the season's first-record checklist (#2632).
- **Earlier records.** The group's returning characters are filed already:
  Cersei, Euron, Qyburn, Gregor Clegane, Bronn, Yara, Theon, Jaime, Tyrion,
  Varys, Missandei, Grey Worm, Jon, Davos, Daenerys and Drogon, Arya, Sandor
  Clegane, the Queensguard (Boros Blount, Preston Greenfield, Arys Oakheart,
  Balon Swann, Osmund Kettleblack), and Harry Strickland, the books' alone.
  Their season-8 steps are #2633's. Nothing here steps them.
- **Not viewed.** The episodes were not viewed. Facts come from the Game of
  Thrones Wiki's pages for "Winterfell" (68), "The Last of the Starks" (71) and
  "The Bells" (72): synopses, Firsts, Deaths, Cast, Quotes and each one's
  Appearances subpage. Its Nora, Alanna, Vicky, Dirah, Craya, Marei, Eddie,
  Archie, William, Harry Strickland, Lead Kingsguard, Boros Blount, Preston
  Greenfield, Arys Oakheart, Balon Swann, Osmund Kettleblack, Martha, Golden
  Company, Battle of King's Landing, Qyburn and Euron Greyjoy pages were read
  too. All were read through its API and pinned in `sources.json`. Each
  candidate's open points are under `unverified` in `game-of-thrones.json`.

Candidates come from the "In King's Landing" synopsis of 68, the "After the
ambush" and "At the gates of King's Landing" sections of 71, the "In King's
Landing" synopsis of 72, the Firsts, Deaths, Cast and Appearances lists of all
three episodes, and every person those sections link to. "A Knight of the Seven
Kingdoms" (69) and "The Long Night" (70) have no King's Landing scene.

Counts: 2 filed, 3 pending, 1 earlier record with an owner check, the rest
omitted or other groups'.

Leads: this group files season 8's first records, so it fills
`LEADS_BY_SEASON['season-8']` with the Winterfell, Long Night and King's Landing
groups' leads: Jon, Daenerys, Jaime and Brienne (Winterfell, #2639), Arya and
the Night King (the Long Night, #2643), and this group's own, Cersei and Euron.
All eight are returning characters. Each has a `leadsNamed` waiver
(`ruling:#2075`), except Jaime and Cersei, whom a chapter-344 story already
names. The season's `relationships` field was waived to #2638 until #2649
authored this group's cards.

## Filed

- **Eddie** (`eddie`), show gate **68**, "Winterfell". In King's Landing Craya
  tells Dirah that a soldier named Eddie survived the battle on the Goldroad,
  but Drogon burned his face off, leaving him without eyelids (the Craya, Dirah,
  Eddie and Marei pages, each reporting her speech; no page quotes the line
  itself). He is not seen at 68 (the episode's Appearances lists him as
  mentioned). Floor: first seen, unnamed, at 61, "Dragonstone", the singer among
  the young Lannister soldiers at the campfire where Arya stops in the
  Riverlands; the seventh stage's south group (#2570) kept him pending, as no
  page read had his name said there. Alive, House Lannister, at 68.
- **Alanna** (`alanna`), show gate **72**, "The Bells", her one scene. During
  the battle for King's Landing, a man asks Arya "Alanna?! Have you seen my
  wife?!" (her page's quote, cited to the episode). Her page lists her as a
  corpse in the episode, played uncredited by Kim Chapman, and the episode lists
  her among its Deaths. She is filed dead at her gate, as a named corpse
  (#2601), with no house. How she dies is not told, so no text says it. The
  Appearances subpage lists her under Mentions. No page says the body is named
  on screen; that the body is hers is her page's and the uncredited cast's
  account: owner check.

The other Firsts of these episodes in King's Landing are Harry Strickland
(filed, books only), Craya and Dirah (68) and Nora (72); 71 has none there.

## Relationships (#2649)

Each owner filed above gets one snapshot, `source: 'episode'` at chapter 344, in
`season-8.relationships.ts`:

| Snapshot                           | Cards                                                                                            |
| ---------------------------------- | ------------------------------------------------------------------------------------------------ |
| Eddie, 68, "Winterfell", his gate  | Arya (Girl at the campfire), Drogon (Dragon that burned him), Daenerys (Queen he fought against) |
| Alanna, 72, "The Bells", her death | Arya (Stranger her husband asked)                                                                |

The King's Landing row of `STAGE_8_GROUPS` lists them, and
`thronesSeason8KingsLandingRelationships.test.ts` checks each card, in both
locales, closed at its episode − 1 and open at it, with its type, kept off the
books' pages, and unchanged to the end of the show.

- **Eddie's Arya card** tells the campfire of "Dragonstone" (61): the song, the
  food and wine shared, and his laugh when she says she will kill Cersei (his
  page, citing the episode). He is unnamed there, so the card opens at his gate.
- **Eddie's Drogon card** tells the burns as Craya reports them to Dirah at 68
  (the Eddie and Craya pages), without naming the women, who have no record.
- **Eddie's Daenerys card** tells only the battle: he fights in it (Eddie), and
  she rides Drogon there (Battle of the Goldroad, citing "The Spoils of War",
  64, and that episode's page). She never meets him. The battle has no record
  and no checked Italian name, so the cards leave it unnamed, as Dickon Tarly's
  do.
- **Alanna's Arya card** is her husband's question (her page's quote, cited to
  the episode), retold without the quote. How she dies is not told, so no card
  says it.

Left out:

- **Craya, Dirah and Marei** on Eddie's page, and **Alanna's husband** on hers:
  the women are pending or out of the window's scope, and the husband has no
  record.
- **Jon** on Eddie's page: no page read ties them.
- **Returning characters' cards on Eddie and Alanna** (Arya's): #2650's.

## Relationships of the returning characters (#2650)

Season-8 snapshots for nine returning owners, in a `kingsLanding8` block of the
module that first filed each one (`season-1`, `season-3` and
`season-5.relationships.ts`). They are the show's alone, at the episodes of the
owners' King's Landing scenes, and every card stays true through 73. The pins
are in `thronesSeason8KingsLandingReturningRelationships.test.ts`.

| Owner  | Snapshots  | New cards                                                   |
| ------ | ---------- | ----------------------------------------------------------- |
| Cersei | 68, 71, 72 | Euron (68, 71, 72), Tyrion (71), Missandei (71), Jaime (72) |
| Euron  | 68, 71, 72 | Cersei (68, 71, 72), Jaime (72)                             |
| Qyburn | 68, 71, 72 | Bronn (68), Tyrion (71), Cersei (72), the Mountain (72)     |
| Gregor | 71, 72     | Cersei (71, 72), Sandor (72), Qyburn (72)                   |
| Jaime  | 72         | Cersei, Tyrion, Euron                                       |
| Tyrion | 71, 72, 73 | Cersei (71, 72), Jaime (72)                                 |
| Arya   | 72         | Sandor (Alanna's card left at #2654)                        |
| Sandor | 72         | Arya, Gregor                                                |
| Bronn  | 68, 71, 73 | Qyburn (68)                                                 |

- **Sources.** The Game of Thrones Wiki's synopses of "Winterfell" (729847, "In
  King's Landing"), "The Last of the Starks" (749435, "Departing Winterfell",
  "After the ambush", "At the gates of King's Landing") and "The Bells"
  (749465), with its Alanna (728560) page, all pinned in `sources.json`. The
  episodes were not viewed. No card quotes the episodes.
- **The sweep's cards.** Where a page already had a snapshot of #2634's at the
  same episode, the new cards merge into it. A card that replaces one of #2634's
  at 72 keeps that card's opening words and type, and the sweep's card is gone:
  Cersei's on Euron, Euron's and Qyburn's on Cersei, the Mountain's on Cersei,
  Jaime's on Cersei, and Tyrion's on Cersei and Jaime.
  `thronesSeason8StaleCards.test.ts` keeps its pins on those words; these nine
  owners leave its snapshot table for the new test's.
- **Built on the other groups' pages.** Where the Winterfell group (#2642) or
  the Long Night (#2646) filed an owner's page earlier, each snapshot here
  starts from that page at the count before and adds the King's Landing cards:
  Jaime's 72 from his 69, Arya's 72 from her 71, Sandor's 72 from his 70.
  Sandor's new Arya card replaces the Long Night's at 72 and keeps its fight at
  Winterfell, and his Jon and Beric cards are retold there in the past tense
  (`sanJon72`, `sanBeric72`).
- **The five-card cap.** Cards leave a page to make room: Jon leaves Cersei's at
  71, Theon Euron's at 72, Ellaria Qyburn's at 68 and Bronn Qyburn's at 71, Bran
  Jaime's at 72, and Beric and Melisandre Arya's at 72.
- **Arya on Eddie** is not filed: her pages at 68 to 71 are the Winterfell
  group's and the Long Night's, already five cards each. Eddie's own card on her
  (#2649) tells the campfire. **Arya on Alanna** told the husband's question at
  72 until #2654 gave her place to Gendry (Arya never knew Alanna, and Alanna's
  own page keeps the tie).
- **Left to other groups.** Jaime's and Tyrion's Winterfell scenes, Arya's at
  Winterfell and in the Long Night, Bronn's at the Winterfell inn (71), and the
  road south: Missandei's, Varys's, Daenerys's, Jon's, Davos's and Grey Worm's
  pages. Harry Strickland's show side has no gate, so no card names him.

## Pending

Each keeps its research in `game-of-thrones.json` with `pending: true`. If a
line of 68 to 73 is found that says the name, the character is filed at that
episode, show only.

- **Craya** ("Winterfell", 68). One of the three women with Bronn when Qyburn
  brings him Cersei's commission, with Marei and Dirah. She mourns the soldiers
  Drogon burned on the Goldroad, and as she leaves she tells Qyburn she is
  partial to older men. The synopsis names her only in narration, and neither
  the line her page quotes nor the women's exchange on Dirah's page says her
  name. The name is the credits'.
- **Dirah** ("Winterfell", 68). The second woman. The three women talk about the
  soldiers the dragon burned. The synopsis names her only in narration, and the
  exchange her page quotes does not say her name. The name is the credits'.
- **Nora** ("The Bells", 72, the episode's only First; her body in 73). The
  mother Arya finds with her young daughter among the women and children
  sheltering in a building as the city burns, and who asks Arya to take the
  girl. The synopsis calls her only "a mother", and the one line her page
  quotes, to Arya, says no name. The name is the credits'.

## Earlier record, owner check

- **Harry Strickland** (`harry-strickland`, filed in season 6 as the books'
  alone, `source: 'chapter'`). The show's Harry Strickland, captain of the
  Golden Company, is seen in 68, where Euron presents him to Cersei in the
  throne room, and in 72, at the gates of King's Landing. The synopses name him
  only in narration, and neither of the quoted passages of 68 (his "We look
  forward to fighting on your behalf, Your Grace." and his exchange with Cersei
  about the men and horses) says his name. So the show side still has no gate,
  and nothing here changes the record. The season-6 filing (#1957) left the same
  check: opening a show side is an owner decision. His season-8 steps, if the
  show side opens, are #2633's.

## For the returning records (#2633)

- **The Queensguard in 72.** The wiki lists Boros Blount, Preston Greenfield,
  Arys Oakheart, Balon Swann and Osmund Kettleblack among the Deaths of "The
  Bells". Each knight's page puts him among the guards escorting Cersei, killed
  by the Hound or crushed by debris (Boros's: "killed by Sandor Clegane or
  crushed by debris"; Osmund's gives the Queensguard as a whole), and only the
  Lead Kingsguard page lists them as candidates for an unnamed guard. The
  synopsis names none of them. Whether any of them takes a death step is #2633's
  call.

## Omitted

- **Seen before the stage, and named before it:** Marei (seen from "The North
  Remembers", 11, named by Tyrion in "Walk of Punishment", 22, and omitted by
  the season-3 inventory as a bit part with one scene in the stage). She is with
  Bronn in 68; the window gives her no first naming, so she is out of the
  group's scope.
- **Only mentioned, never seen:** Archie and William, the soldiers Craya and
  Dirah mourn in 68 (#2570 omitted them for the same reason); Vicky, whom a
  commoner shouts for as the Red Keep's gate closes in 72.
- **Aberdolf Strongbeard** (72, uncredited). Never named on screen (#2561,
  #2639).
- **Descriptors and collectives:** Nora's daughter (credited as Nora's
  Daughter), the young woman Jon saves from one of his own men, the Lannister
  captain Grey Worm kills after the surrender and the Lannister officer, the
  Lannister soldiers and guards, the Northern sentry, the King's Landing
  citizens, the grieving daughter, the lead Kingsguard and the Queensguard, the
  Golden Company's men, the ironborn of the Iron Fleet and of the _Silence_
  (three of them credited as Ironborn 1, 2 and 3 in 68), the Unsullied, the
  Dothraki, the Northmen and the Vale's men.
- **Only mentioned in King's Landing:** Robert Baratheon, Joffrey, Tywin, Lollys
  Stokeworth, the Night King, Aerys II and the rest of the histories in the
  synopses and Quotes. Each is filed already or only spoken of.

## Other groups

- **Missandei's capture and death and Rhaegal's** (71), **Varys and Martha on
  Dragonstone** (72), and **Jaime's road south** (71, 72): the road south and
  the fall (#2651). Their records are filed; their steps are #2633's.
- **Yara's rescue from the _Silence_** in 68: Theon and Yara are filed; Theon's
  return to Winterfell belongs to the Winterfell and Long Night groups (#2639,
  #2643).
- **The aftermath in King's Landing** in "The Iron Throne" (73): the aftermath
  (#2655).
