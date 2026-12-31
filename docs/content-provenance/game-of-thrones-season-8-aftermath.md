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
- **Returning characters' cards on Ebrose** (Samwell's, Tyrion's): #2658's.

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
