# Game of Thrones, season 4 characters: the Dreadfort

Research for #1753, the Dreadfort group of the fourth stage (#1739, #1742): HBO
season 4 (episodes 31–40) and _A Storm of Swords_ chapters 53–81, Tyrion VI to
the epilogue (site chapters 197–225). The group is Ramsay, Theon as Reek,
Roose's return, Moat Cailin and Yara's raid where each medium shows them.

- **Gates.** A character opens at the first explicit naming signal in each
  medium: the name in quoted dialogue in a chapter, a spoken line or a caption
  in an episode (owner, 2026-11-21). Narration and the credits never count. Each
  gate cites its naming scene (#1425).
- **Chapters.** Site chapter = 144 + the book's chapter N, prologue 0 (A Wiki of
  Ice and Fire's `A_Storm_of_Swords-Chapter_N`); _A Feast for Crows_' chapter N
  is site 226 + N and _A Dance with Dragons_' is 272 + N. The books tell the
  Dreadfort in _A Dance with Dragons_: Reek I (284), Reek II (292) and Reek III
  (304). Inside the stage they only mention it: Tyrion VI (197), where Tywin
  says Roose's bastard will marry Arya, and Jaime IX (216), where Tommen signs
  the papers that legitimise Ramsay Snow and Steelshanks makes ready to take a
  girl north as Arya.
- **Past the stage** (#852). A book gate or step the books tell in _A Dance with
  Dragons_ keeps that later chapter; a book reader at 225 sees none of it.
- **Names in two media.** A new name is a dated step on the record, which keeps
  the id and name it has at its gate (owner, stage 4): Ramsay stays
  `ramsay-snow`, and Theon's Reek is an `epithet`.
- **Not viewed.** Neither the episodes nor the books were viewed. Book facts
  come from A Wiki of Ice and Fire's chapter pages, cached in the main
  checkout's `.gate/firecrawl/`, and from the Ice and Fire Wiki; show facts from
  the Game of Thrones Wiki's episode and character pages. Three show gates rest
  on a fan transcript, outside the lawful sources (#725), as Alton Lannister's
  did (owner, 2026-11-22): each is an owner check. Every open point is under
  `unverified` in `game-of-thrones.json`.

Candidates come from the Game of Thrones Wiki's pages for "The Lion and the
Rose", "Breaker of Chains", "Oathkeeper", "First of His Name", "The Laws of Gods
and Men" and "The Mountain and the Viper" (synopses, casts, quotes, adaptation
lists), its character pages for Ramsay Bolton, Theon Greyjoy, Yara Greyjoy,
Roose Bolton, Myranda, Tansy, Walda Bolton, Locke, Ralf Kenning and Adrack
Humble; the Ice and Fire Wiki's Walda Frey (daughter of Merrett) and Ralf
Kenning; and A Wiki of Ice and Fire's synopses and Appearing lists of _A Storm
of Swords_ chapters 53, 72 and 74 and _A Dance with Dragons_ chapters 12, 20
and 32.

Counts: 3 filed, 4 pending, the rest omitted; 3 earlier records stepped.

## Filed

As episode / site chapter.

| Record         | Show                                                                                                                                                      | Books                                                                                                                               |
| -------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `tansy` (show) | 32, "The Lion and the Rose": Ramsay and Myranda call her name as they hunt her, "Run, Tansy, run!" (fan transcript; the wiki names her in narration only) | none: the books' Tansies are other people, and the Dreadfort girl's part is Kyra's; Reek I (284), which the hunt adapts, orders her |
| `walda-frey`   | 32, "The Lion and the Rose": Roose introduces her, "Walda, this is Ramsay Snow, my bastard" (fan transcript; the wiki names her in narration only)        | 304, Reek III: Roose tells Theon, "Lady Walda is a Frey" (Ice and Fire Wiki quote)                                                  |
| `ralf-kenning` | 38, "The Mountain and the Viper": "Bring me Lord Kenning", and "I'm Kenning, commander of this garrison" (fan transcript); the show never says Ralf       | 292, Reek II: Theon is told Ralf Kenning commands the garrison (Ice and Fire Wiki; A Wiki of Ice and Fire synopsis)                 |

- Tansy: role servant at the Dreadfort, House Bolton, `deceased` at her gate
  (the dogs kill her in the same episode). `nameSaidAt` 21: the show's Hoster
  Tully murmurs the name in his fever, meaning someone else. Italian kept.
- Walda Frey: role wife of Roose Bolton, House Bolton, `alive`. Filed under her
  birth name, as Roslin Frey is, and as A Wiki of Ice and Fire and Italian
  Wikipedia (Walda Frey) name her; the Game of Thrones Wiki titles her Walda
  Bolton (`SHOW_TITLES`). Her log holds the dowry of her weight in silver and
  her road north with Roose, where she meets Ramsay: what both media tell at her
  gate.
- Ralf Kenning: role commander of the ironborn at Moat Cailin, House Greyjoy,
  `deceased` at his gate in both media, by different hands (Adrack Humble in the
  show, Theon in the books); the log names neither. Italian kept.

Each draws the shared placeholder bust until the drawing child (#1761), and
enters the relationship registry as pending for #1769. These are the show's
first season-4 records, so the heading frame's episode row moves to `season-4` /
`wine`. `ramsay-snow` and `theon-greyjoy` join `leads['season-4']`.

## Earlier records stepped

Steps in the module that first filed each.

- Ramsay Snow (`season-2.ts`): his single role becomes a timeline that opens
  with "Bastard of Roose Bolton" at his gate (30 / 140), then "Ramsay Bolton,
  Roose Bolton's legitimised son", 38 / 216 ("The Mountain and the Viper", where
  Roose hands him the royal decree after Moat Cailin; Jaime IX, where Tommen
  signs the papers that legitimise Ramsay Snow). The record keeps the id and
  name it opens with.
- Theon Greyjoy (`season-1.ts`):
  - epithet "Reek", 30 / 284 ("Mhysa", where Ramsay names him and beats him
    until he says it; Reek I of _A Dance with Dragons_, past the stage), at the
    Dreadfort visit's pin. The first `epithet` Game of Thrones files.
  - role "Ramsay's envoy to the ironborn at Moat Cailin", 38 / 292 ("The
    Mountain and the Viper", where he treats with the garrison as Theon Greyjoy
    and it surrenders; Reek II, past the stage). The text gives Ramsay no
    surname, since the show legitimises him later in the same episode.
- Myranda (`season-3.ts`, show only): role "Ramsay Snow's lover" and affiliation
  House Bolton at 32, where she hunts Tansy with Ramsay, jealous of the girl;
  chapter 284 orders both, as it orders her gate. Her season-3 notes left these
  steps to this stage.

Not stepped:

- **Roose Bolton.** He comes home to the Dreadfort with his new wife and Locke
  in "The Lion and the Rose" (32), sends Ramsay to Moat Cailin, and Ramsay hands
  it to him in "The Mountain and the Viper" (38). His role has read "Warden of
  the North" since 30 / 197 and his affiliation "allied with House Lannister"
  since 29 / 195; nothing of this changes either. The books bring him north only
  in Reek II (292).
- **Yara (Asha) Greyjoy.** Her raid on the Dreadfort to free Theon, who will not
  come, is the show's alone ("The Laws of Gods and Men", 36: "it actually has no
  equivalent in the books", the episode's notes). It changes no role ("Ironborn
  captain"), affiliation or status of hers, so no show-only step is filed; the
  castle's own visit is the places child's (#1743). Owner check.
- **Theon in the raid.** His refusal to leave with Yara (36) leaves him
  `captured` and changes no role.
- **Moat Cailin.** Filed in season 1; it opens at its first visit, 38 (#1741).
  Its surrender is told on Theon's role step.
- **Jeyne Poole.** She leaves King's Landing with Steelshanks in Jaime IX (216)
  as the girl presented as Arya, and the synopsis does not name her; the books
  tell who she is in Reek II (292). Steelshanks's step (#1751) names no girl. No
  step: pending, below.

## Pending

- **Locke** (show only; pending since stage 3). He comes to the Dreadfort with
  Roose in "The Lion and the Rose" (32), and Roose sends him north to find Bran
  and Rickon; he dies at Craster's Keep in "First of His Name" (35). The first
  line read that says his name is Roose's question in "The Mountain and the
  Viper" (38), "Has there been any word from Locke?" (fan transcript), after his
  death; no quote from 32 to 35 names him. His Castle Black and Craster's Keep
  scenes are the Wall group's (#1752). Owner check: file him at 38 (open
  `deceased`, from 35), or at an earlier episode if one says his name, and which
  group files him.
- **Adrack Humble.** The ironborn who kills Kenning in "The Mountain and the
  Viper" is unnamed on screen (the transcript's "Man 4"; the wiki names him in
  narration). The books name him in Reek II (292), past the stage.
- **Jeyne Poole** (filed in season 1, books only): her step as the false Arya
  waits for Reek II (292), where Theon knows her; inside the stage no line names
  the girl.
- **The Bastard's Boys** of the books (Damon Dance-for-Me, Skinner, Sour Alyn,
  Yellow Dick, Ben Bones) and **Dagon Codd**: first seen in Reek I and II (284,
  292), past the stage; the show has none of them.

## Omitted

- **Unnamed in both media:** Yara's ironborn and the Bolton guard of "The Laws
  of Gods and Men", the guards and the sick ironborn of Moat Cailin, the Bolton
  soldiers of the return.
- **Only mentioned:** Kyra (the books' Tansy, remembered in Reek I), Hother
  Umber and Arnolf Karstark (Reek I, past the stage), the Frey wards at the
  Dreadfort (filed in season 2), Domeric Bolton.
- **Not a character:** the Bastard's girls, Ramsay's hounds.
- **Other groups:** Steelshanks Walton's road north (#1751), Locke's Castle
  Black scenes and Bran's road (#1752).

## Owner checks

- The three show gates that rest on a fan transcript: Tansy (32), Walda Frey
  (32) and Ralf Kenning (38); Ralf Kenning's rests on his surname alone.
  Ramsay's spoken new name at 38 rests on it too, though the wiki tells the
  decree.
- Walda Frey's lower book points: Catelyn VII (195), named in narration at the
  Red Wedding; Reek II (292), where she appears and no naming line was read.
- Ralf Kenning's book floor: A Feast for Crows' The Iron Captain (244), where
  Victarion leaves him in command; no line from it was read.
- Theon's Reek as an `epithet`, a field Game of Thrones files here for the first
  time.
- Yara's raid with no step, and Locke's gate and group.
