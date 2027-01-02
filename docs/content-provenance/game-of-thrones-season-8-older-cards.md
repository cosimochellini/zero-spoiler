# Game of Thrones, season 8: the older cards it makes untrue

Research for #2692, part of the eighth stage (#2631): HBO season 8, episodes
68–73, show only. The #2634 sweep reworded the cards a season-7 snapshot carries
to 73. This inventory covers the rest: every card a show reader still sees at
68–73 whose snapshot was authored before season 7, and says whether season 8
makes it untrue.

- **Scope.** For every character and every episode from 68 to 73, the cards the
  page shows, kept when the card has been on the page unchanged since an episode
  before 61. The list came from `cardRanges` (`src/test/cardRanges.ts`) at every
  episode, as `npm run archive:cards` prints it: 589 cards on 173 owners.
- **Changed at N.** A snapshot at N (`source: 'episode'`, chapter 344 only to
  order it), filed after the owner's last show snapshot in the same block,
  copies that snapshot with the stale card swapped for one that stays true
  through 73. The page keeps its people and its five-card limit. The book
  snapshots are untouched, so a reader of the chapters sees the same cards as
  before. Pins are in `thronesSeason8OlderCards.test.ts`. 36 cards on 31 owners
  change: 1 at 68, 3 at 70, 2 at 71, 12 at 72 and 18 at 73.
- **What counts as untrue.** The rules #2634 used:
  - a type naming a title the person no longer holds, or a living title after a
    death: King in the North (68), Queen and Khaleesi for Daenerys (73), Queen
    and Queen mother for Cersei (72), King for Euron (72), Hand of the Queen and
    the queen's adviser for Tyrion (73), interpreter for Missandei (71), Sansa's
    sworn sword for Brienne and Brienne's squire for Podrick (73), sworn brother
    of the Watch for Sam (73), prisoner for Edmure (73);
  - an opener that names a dead person by a living title: "The leader of the
    White Walkers" (70), "The young lady of Bear Island" (70), "The queen." and
    "His wife, the queen" for Cersei (72), "The king's master of whisperers" for
    Varys (72), "The dragon queen" for Daenerys (73), "The queen mother" on
    Loras's page and "The giant knight who guards Cersei" on Unella's (72);
  - a present state or intention that ends: Daario's "The queen he loves" (73),
    Salladhor's plan to keep away from Melisandre (70), Edmure "back in the
    dungeons" (73), and a dead khaleesi her servants still "serve" or "guard"
    (73).
- **What stays.** Kin types, vocations (knight, guard, healer, priestess,
  steward) and types that name a past scene ("Queen he is paid to fight",
  "Khaleesi she betrayed", "Queen who doomed her"), as #2634 kept "Queen who
  sentenced him". Scene narration in the historical present stays, and so does a
  title that belongs to a third person ("the queen's brother" on Jaime). The
  half-sibling and "Eddard Stark's bastard" wording stays on the pages of owners
  who never learn Jon's parentage, as #2634 kept it on Petyr's, Robett's, Yohn's
  and Wolkan's.
- **Already stale before season 8.** This list is not complete: the sweep looked
  for what season 8 makes untrue, and the review found the rest by hand. Five
  pages call Jon "Lord Commander" (Aemon, Alliser, Janos, Olly, Othell), untrue
  since he gave up the command at 52. Joffrey's card on Sansa says "now his
  uncle's wife"; Greatjon's, Galbart's and Maege's cards on Robb are typed
  "King"; Pycelle's card on Kevan is typed "Hand of the King"; and Renly's card
  on Margaery says "now his widow". Season 8 causes none of these, so they are
  kept here and left to the follow-up #2709. Three pages call Cersei "Queen
  mother", untrue from 60; those are retyped at 72, where Cersei dies.
- **Verifier corrections.** Two independent reads of the branch at 52b230242
  found no P0 or P1. They added seven cards: Loras's and Unella's at 72, and
  Roslin's and Walder's on Edmure, Othell's on Sam, Brynden's on Podrick and
  Grazdan's on Tyrion at 73. They moved the first sentence of four khaleesi
  cards to the past tense, reworded Robert's card on Cersei ("The late queen,
  his wife."), retyped Daario's card on Tyrion to the filed "Former Hand of the
  Queen", and named Wyman and Rakharo in two Italian clauses.
- **Review round 1.** Mace's, Meryn's and Pycelle's cards on Cersei now open
  "Cersei, then queen mother"; Alton's "Cersei, then queen"; Grazdan's and
  Mero's on Missandei "Missandei, then Daenerys's interpreter"; Qotho's and
  Mago's on Daenerys "Daenerys, then Drogo's khaleesi".
- **Other open branches.** None of the stale cards found sits on a page that the
  King's Landing branch (#2699) or the aftermath branches (#2654, #2658)
  rewrite, so nothing is handed over.
- **Sources.** The Game of Thrones Wiki's synopses of "Winterfell" (729847),
  "The Long Night" (717684), "The Last of the Starks" (749435), "The Bells"
  (749465) and "The Iron Throne" (742992), and the Jon Snow page (749120) for
  Jon giving up his crown at 68, as pinned for #2634 in `sources.json`.

## will

| Card on      | Type            | Shown | Status | Reason                                                    |
| ------------ | --------------- | ----- | ------ | --------------------------------------------------------- |
| waymar-royce | Commander       | 1–73  | kept   | Season 8 changes nothing the card says about this person. |
| gared        | Fellow ranger   | 1–73  | kept   | Season 8 changes nothing the card says about this person. |
| eddard-stark | His executioner | 1–73  | kept   | Season 8 changes nothing the card says about this person. |

## gared

| Card on      | Type          | Shown | Status | Reason                                                    |
| ------------ | ------------- | ----- | ------ | --------------------------------------------------------- |
| waymar-royce | Commander     | 1–73  | kept   | Season 8 changes nothing the card says about this person. |
| will         | Fellow ranger | 1–73  | kept   | Season 8 changes nothing the card says about this person. |

## waymar-royce

| Card on | Type   | Shown | Status | Reason                                                    |
| ------- | ------ | ----- | ------ | --------------------------------------------------------- |
| will    | Scout  | 1–73  | kept   | Season 8 changes nothing the card says about this person. |
| gared   | Ranger | 1–73  | kept   | Season 8 changes nothing the card says about this person. |

## eddard-stark

| Card on           | Type                    | Shown | Status                        | Reason                                                                                     |
| ----------------- | ----------------------- | ----- | ----------------------------- | ------------------------------------------------------------------------------------------ |
| robert-baratheon  | Old friend and king     | 7–73  | kept                          | Season 8 changes nothing the card says about this person.                                  |
| joffrey-baratheon | King who had him killed | 9–73  | kept                          | Season 8 changes nothing the card says about this person.                                  |
| sansa-stark       | Daughter                | 9–73  | kept                          | Kin type; the person becomes Queen in the North at 73, which the card does not contradict. |
| arya-stark        | Daughter                | 9–73  | kept                          | Kin type; the person sails west at 73, which the card does not contradict.                 |
| cersei-lannister  | Enemy                   | 9–73  | changed at 72 (`nedCersei72`) | Opens "Cersei, then queen." in place of "The queen.": she dies.                            |

## robb-stark

| Card on       | Type     | Shown | Status | Reason                                                    |
| ------------- | -------- | ----- | ------ | --------------------------------------------------------- |
| talisa-maegyr | Wife     | 29–73 | kept   | Season 8 changes nothing the card says about this person. |
| catelyn-stark | Mother   | 29–73 | kept   | Season 8 changes nothing the card says about this person. |
| walder-frey   | Betrayer | 29–73 | kept   | Season 8 changes nothing the card says about this person. |
| roose-bolton  | Killer   | 29–73 | kept   | Season 8 changes nothing the card says about this person. |
| edmure-tully  | Uncle    | 29–73 | kept   | Season 8 changes nothing the card says about this person. |

## theon-greyjoy

| Card on            | Type              | Shown | Status           | Reason                                                                         |
| ------------------ | ----------------- | ----- | ---------------- | ------------------------------------------------------------------------------ |
| sansa-stark        | Eddard’s daughter | 57–68 | already replaced | Replaced at 69 by a season-8 snapshot already on main (#2634 or a cast group). |
| daenerys-targaryen | Ally              | 59–68 | already replaced | Replaced at 69 by a season-8 snapshot already on main (#2634 or a cast group). |

## jory-cassel

| Card on         | Type     | Shown | Status | Reason                                                                                                                                    |
| --------------- | -------- | ----- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------- |
| eddard-stark    | Lord     | 5–73  | kept   | Season 8 changes nothing the card says about this person.                                                                                 |
| jaime-lannister | Attacker | 5–73  | kept   | The person dies at 72; the type and opener name the owner's own past scene with no living title or present state, so the card stays true. |

## catelyn-stark

| Card on       | Type         | Shown | Status | Reason                                                    |
| ------------- | ------------ | ----- | ------ | --------------------------------------------------------- |
| robb-stark    | Son and king | 29–73 | kept   | Season 8 changes nothing the card says about this person. |
| walder-frey   | Betrayer     | 29–73 | kept   | Season 8 changes nothing the card says about this person. |
| roose-bolton  | Betrayer     | 29–73 | kept   | Season 8 changes nothing the card says about this person. |
| talisa-maegyr | Son’s wife   | 29–73 | kept   | Season 8 changes nothing the card says about this person. |
| edmure-tully  | Brother      | 29–73 | kept   | Season 8 changes nothing the card says about this person. |

## viserys-targaryen

| Card on            | Type           | Shown | Status | Reason                                                                                                                                    |
| ------------------ | -------------- | ----- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------- |
| daenerys-targaryen | Sister         | 6–73  | kept   | Kin type; the person dies at 73, which the card does not contradict.                                                                      |
| drogo              | Brother-in-law | 6–73  | kept   | Season 8 changes nothing the card says about this person.                                                                                 |
| robert-baratheon   | Usurper        | 6–73  | kept   | Season 8 changes nothing the card says about this person.                                                                                 |
| jorah-mormont      | Sworn knight   | 38–73 | kept   | The person dies at 70; the type and opener name the owner's own past scene with no living title or present state, so the card stays true. |

## drogo

| Card on            | Type                 | Shown | Status | Reason                                                                                                                                    |
| ------------------ | -------------------- | ----- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------- |
| qotho              | Bloodrider           | 9–73  | kept   | Season 8 changes nothing the card says about this person.                                                                                 |
| viserys-targaryen  | Brother-in-law       | 9–73  | kept   | Season 8 changes nothing the card says about this person.                                                                                 |
| daenerys-targaryen | Wife                 | 10–73 | kept   | Kin type; the person dies at 73, which the card does not contradict.                                                                      |
| mirri-maz-duur     | Healer               | 10–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                 |
| jorah-mormont      | Wife’s former knight | 38–73 | kept   | The person dies at 70; the type and opener name the owner's own past scene with no living title or present state, so the card stays true. |

## illyrio-mopatis

| Card on            | Type           | Shown | Status                       | Reason                                                                                  |
| ------------------ | -------------- | ----- | ---------------------------- | --------------------------------------------------------------------------------------- |
| daenerys-targaryen | Guest          | 2–73  | kept                         | "Guest", in the past tense ("who lived in his house").                                  |
| varys              | Secret ally    | 5–73  | changed at 72 (`ilyVarys72`) | Retyped "Late ally", opening "Varys, then the king's master of whisperers": Varys dies. |
| viserys-targaryen  | Guest          | 6–73  | kept                         | Season 8 changes nothing the card says about this person.                               |
| drogo              | Groom he found | 10–73 | kept                         | Season 8 changes nothing the card says about this person.                               |

## rickon-stark

| Card on        | Type          | Shown | Status | Reason                                                                                                      |
| -------------- | ------------- | ----- | ------ | ----------------------------------------------------------------------------------------------------------- |
| shaggydog      | Direwolf      | 53–73 | kept   | Season 8 changes nothing the card says about this person.                                                   |
| smalljon-umber | Captor        | 53–73 | kept   | Season 8 changes nothing the card says about this person.                                                   |
| osha           | Late guardian | 54–73 | kept   | Season 8 changes nothing the card says about this person.                                                   |
| ramsay-snow    | Captor        | 59–73 | kept   | Season 8 changes nothing the card says about this person.                                                   |
| jon-snow       | Half-brother  | 59–73 | kept   | Rickon never learns Jon's parentage; #2634 kept the half-sibling wording on pages whose owner never learns. |

## joffrey-baratheon

| Card on          | Type             | Shown | Status | Reason                                                                                   |
| ---------------- | ---------------- | ----- | ------ | ---------------------------------------------------------------------------------------- |
| margaery-tyrell  | Wife             | 32–73 | kept   | Season 8 changes nothing the card says about this person.                                |
| tyrion-lannister | Uncle            | 32–73 | kept   | Kin type; the person becomes Hand of the King at 73, which the card does not contradict. |
| cersei-lannister | Mother           | 32–73 | kept   | Kin type; the person dies at 72, which the card does not contradict.                     |
| tywin-lannister  | Grandfather      | 32–73 | kept   | Season 8 changes nothing the card says about this person.                                |
| sansa-stark      | Former betrothed | 32–73 | kept   | "Now his uncle's wife" was untrue before season 8. Left to the follow-up #2709.          |

## robert-baratheon

| Card on            | Type       | Shown | Status                        | Reason                                                                          |
| ------------------ | ---------- | ----- | ----------------------------- | ------------------------------------------------------------------------------- |
| cersei-lannister   | Wife       | 1–73  | changed at 72 (`robCersei72`) | Reads "The late queen, his wife." in place of "His wife, the queen.": she dies. |
| eddard-stark       | Old friend | 7–73  | kept                          | Season 8 changes nothing the card says about this person.                       |
| lancel-lannister   | Squire     | 7–73  | kept                          | Season 8 changes nothing the card says about this person.                       |
| daenerys-targaryen | Enemy      | 7–73  | kept                          | "The exiled Targaryen princess he wanted dead" names the scene.                 |
| joffrey-baratheon  | Heir       | 32–73 | kept                          | Season 8 changes nothing the card says about this person.                       |

## benjen-stark

| Card on         | Type           | Shown | Status | Reason                                                    |
| --------------- | -------------- | ----- | ------ | --------------------------------------------------------- |
| eddard-stark    | Brother        | 9–73  | kept   | Season 8 changes nothing the card says about this person. |
| three-eyed-crow | Late greenseer | 56–73 | kept   | Season 8 changes nothing the card says about this person. |

## myrcella-baratheon

| Card on          | Type               | Shown | Status | Reason                                                               |
| ---------------- | ------------------ | ----- | ------ | -------------------------------------------------------------------- |
| cersei-lannister | Mother             | 16–73 | kept   | Kin type; the person dies at 72, which the card does not contradict. |
| jaime-lannister  | Father             | 50–73 | kept   | Kin type; the person dies at 72, which the card does not contradict. |
| ellaria-sand     | Killer             | 50–73 | kept   | Season 8 changes nothing the card says about this person.            |
| trystane-martell | Betrothed          | 50–73 | kept   | Season 8 changes nothing the card says about this person.            |
| doran-martell    | Betrothed’s father | 50–73 | kept   | Season 8 changes nothing the card says about this person.            |

## tommen-baratheon

| Card on          | Type        | Shown | Status | Reason                                                               |
| ---------------- | ----------- | ----- | ------ | -------------------------------------------------------------------- |
| margaery-tyrell  | Wife        | 60–73 | kept   | Season 8 changes nothing the card says about this person.            |
| cersei-lannister | Mother      | 60–73 | kept   | Kin type; the person dies at 72, which the card does not contradict. |
| gregor-clegane   | Guard       | 60–73 | kept   | "Guard" is a vocation; Tommen is long dead.                          |
| high-sparrow     | High Septon | 60–73 | kept   | Season 8 changes nothing the card says about this person.            |
| kevan-lannister  | Great-uncle | 60–73 | kept   | Season 8 changes nothing the card says about this person.            |

## luwin

| Card on       | Type              | Shown | Status | Reason                                                                                                                                            |
| ------------- | ----------------- | ----- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| theon-greyjoy | Ward turned enemy | 20–73 | kept   | The person dies at 70; the type and opener name the owner's own past scene with no living title or present state, so the card stays true.         |
| bran-stark    | Lord he serves    | 20–73 | kept   | The person becomes king at 73; the type and opener name the owner's own past scene with no living title or present state, so the card stays true. |
| osha          | Wildling servant  | 20–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                         |

## rodrik-cassel

| Card on       | Type         | Shown | Status | Reason                                                                                                                                            |
| ------------- | ------------ | ----- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| theon-greyjoy | Former pupil | 16–73 | kept   | The person dies at 70; the type and opener name the owner's own past scene with no living title or present state, so the card stays true.         |
| bran-stark    | Boy lord     | 16–73 | kept   | The person becomes king at 73; the type and opener name the owner's own past scene with no living title or present state, so the card stays true. |
| rickon-stark  | Young lord   | 16–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                         |
| dagmer        | Enemy raider | 16–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                         |

## mordane

| Card on      | Type  | Shown | Status | Reason                                                                                                                                                          |
| ------------ | ----- | ----- | ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| sansa-stark  | Pupil | 10–73 | kept   | The person becomes Queen in the North at 73; the type and opener name the owner's own past scene with no living title or present state, so the card stays true. |
| arya-stark   | Pupil | 10–73 | kept   | The person sails west at 73; the type and opener name the owner's own past scene with no living title or present state, so the card stays true.                 |
| eddard-stark | Lord  | 10–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                                       |

## lady-direwolf

| Card on          | Type                 | Shown | Status                         | Reason                                                                                                                                                          |
| ---------------- | -------------------- | ----- | ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| sansa-stark      | Mistress             | 2–73  | kept                           | The person becomes Queen in the North at 73; the type and opener name the owner's own past scene with no living title or present state, so the card stays true. |
| eddard-stark     | Man who killed her   | 2–73  | kept                           | Season 8 changes nothing the card says about this person.                                                                                                       |
| cersei-lannister | Queen who doomed her | 2–73  | changed at 72 (`ladyCersei72`) | Opens "Cersei, then queen." in place of "The queen.": she dies. The type names the past scene and stays.                                                        |

## nymeria

| Card on           | Type           | Shown | Status | Reason                                                    |
| ----------------- | -------------- | ----- | ------ | --------------------------------------------------------- |
| joffrey-baratheon | Prince she bit | 2–73  | kept   | Season 8 changes nothing the card says about this person. |

## irri

| Card on            | Type              | Shown | Status                          | Reason                                                    |
| ------------------ | ----------------- | ----- | ------------------------------- | --------------------------------------------------------- |
| daenerys-targaryen | Khaleesi          | 16–73 | changed at 73 (`irrDaenerys73`) | Retyped "Late khaleesi": she dies.                        |
| doreah             | Fellow handmaiden | 16–73 | kept                            | Season 8 changes nothing the card says about this person. |

## doreah

| Card on            | Type                  | Shown | Status | Reason                                                    |
| ------------------ | --------------------- | ----- | ------ | --------------------------------------------------------- |
| irri               | Fellow handmaiden     | 16–73 | kept   | Season 8 changes nothing the card says about this person. |
| daenerys-targaryen | Khaleesi she betrayed | 20–73 | kept   | "Khaleesi she betrayed" names the past scene.             |
| xaro-xhoan-daxos   | Accomplice            | 20–73 | kept   | Season 8 changes nothing the card says about this person. |

## jhiqui

| Card on            | Type              | Shown | Status                          | Reason                                                                           |
| ------------------ | ----------------- | ----- | ------------------------------- | -------------------------------------------------------------------------------- |
| daenerys-targaryen | Khaleesi          | 2–73  | changed at 73 (`jhiDaenerys73`) | Retyped "Late khaleesi": she dies. Its opening sentence moves to the past tense. |
| irri               | Fellow handmaiden | 2–73  | kept                            | Season 8 changes nothing the card says about this person.                        |
| doreah             | Fellow handmaiden | 2–73  | kept                            | Season 8 changes nothing the card says about this person.                        |

## ilyn-payne

| Card on           | Type               | Shown | Status | Reason                                                    |
| ----------------- | ------------------ | ----- | ------ | --------------------------------------------------------- |
| robert-baratheon  | King               | 7–73  | kept   | Season 8 changes nothing the card says about this person. |
| eddard-stark      | Man he beheaded    | 9–73  | kept   | Season 8 changes nothing the card says about this person. |
| marillion         | Singer he silenced | 10–73 | kept   | Season 8 changes nothing the card says about this person. |
| joffrey-baratheon | King               | 32–73 | kept   | Season 8 changes nothing the card says about this person. |

## mycah

| Card on           | Type     | Shown | Status | Reason                                                                                                                                          |
| ----------------- | -------- | ----- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| arya-stark        | Friend   | 2–73  | kept   | The person sails west at 73; the type and opener name the owner's own past scene with no living title or present state, so the card stays true. |
| joffrey-baratheon | Attacker | 2–73  | kept   | Season 8 changes nothing the card says about this person.                                                                                       |
| sandor-clegane    | Killer   | 4–73  | kept   | The person dies at 72; the type and opener name the owner's own past scene with no living title or present state, so the card stays true.       |

## mikken

| Card on    | Type                     | Shown | Status | Reason                                                                                                                                          |
| ---------- | ------------------------ | ----- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| arya-stark | Girl he made a sword for | 2–73  | kept   | The person sails west at 73; the type and opener name the owner's own past scene with no living title or present state, so the card stays true. |
| jon-snow   | Customer                 | 2–73  | kept   | "Lord Eddard's bastard son" is what Mikken knows; #2634 kept such wording on pages whose owner never learns.                                    |

## yoren

| Card on     | Type          | Shown | Status | Reason                                                                                                                                                           |
| ----------- | ------------- | ----- | ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| arya-stark  | Girl he saves | 12–73 | kept   | The person sails west at 73; the type and opener name the owner's own past scene with no living title or present state, so the card stays true.                  |
| gendry      | Recruit       | 12–73 | kept   | The person becomes Lord of Storm's End at 69; the type and opener name the owner's own past scene with no living title or present state, so the card stays true. |
| jaqen-hghar | Prisoner      | 12–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                                        |

## old-nan

| Card on    | Type     | Shown | Status | Reason                                                                                                                                            |
| ---------- | -------- | ----- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| bran-stark | Listener | 3–73  | kept   | The person becomes king at 73; the type and opener name the owner's own past scene with no living title or present state, so the card stays true. |

## renly-baratheon

| Card on           | Type       | Shown | Status | Reason                                                                   |
| ----------------- | ---------- | ----- | ------ | ------------------------------------------------------------------------ |
| stannis-baratheon | Brother    | 15–73 | kept   | Season 8 changes nothing the card says about this person.                |
| catelyn-stark     | Envoy      | 15–73 | kept   | Season 8 changes nothing the card says about this person.                |
| brienne-of-tarth  | Kingsguard | 15–73 | kept   | "Kingsguard" is Renly's, and names his death scene.                      |
| loras-tyrell      | Lover      | 15–73 | kept   | Season 8 changes nothing the card says about this person.                |
| margaery-tyrell   | Queen      | 15–73 | kept   | "Now his widow" was untrue before season 8. Left to the follow-up #2709. |

## barristan-selmy

| Card on            | Type            | Shown | Status                          | Reason                                                                                                                                    |
| ------------------ | --------------- | ----- | ------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| jorah-mormont      | Banished knight | 38–73 | kept                            | The person dies at 70; the type and opener name the owner's own past scene with no living title or present state, so the card stays true. |
| daenerys-targaryen | Queen           | 44–73 | changed at 73 (`barDaenerys73`) | Retyped "Late queen": she dies.                                                                                                           |
| grey-worm          | Comrade in arms | 44–73 | kept                            | Grey Worm is alive at 73; "Comrade in arms" names the scene.                                                                              |
| daario-naharis     | Sellsword       | 44–73 | kept                            | Season 8 changes nothing the card says about this person.                                                                                 |

## jeor-mormont

| Card on       | Type                 | Shown | Status | Reason                                                                                                                                                                                          |
| ------------- | -------------------- | ----- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| jon-snow      | Steward              | 15–73 | kept   | The person has given up his crown by 68 and is sent back to the Watch at 73; the type and opener name the owner's own past scene with no living title or present state, so the card stays true. |
| craster       | Host                 | 24–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                                                                       |
| rast          | Killer               | 24–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                                                                       |
| samwell-tarly | Steward              | 24–73 | kept   | The person becomes Grand Maester at 73; the type and opener name the owner's own past scene with no living title or present state, so the card stays true.                                      |
| grenn         | Brother of the Watch | 24–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                                                                       |

## alliser-thorne

| Card on        | Type            | Shown | Status | Reason                                                                                                                    |
| -------------- | --------------- | ----- | ------ | ------------------------------------------------------------------------------------------------------------------------- |
| tormund        | Enemy           | 52–73 | kept   | Season 8 changes nothing the card says about this person.                                                                 |
| jon-snow       | Lord Commander  | 53–73 | kept   | "Lord Commander" was untrue from 52, not season 8's doing; the text ties it to the stabbing. Left to the follow-up #2709. |
| olly           | Fellow mutineer | 53–73 | kept   | Season 8 changes nothing the card says about this person.                                                                 |
| othell-yarwyck | Fellow mutineer | 53–73 | kept   | Season 8 changes nothing the card says about this person.                                                                 |
| bowen-marsh    | Fellow mutineer | 53–73 | kept   | Season 8 changes nothing the card says about this person.                                                                 |

## grenn

| Card on         | Type                | Shown | Status | Reason                                                                                                                                                                                          |
| --------------- | ------------------- | ----- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| jeor-mormont    | Late Lord Commander | 24–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                                                                       |
| eddison-tollett | Fellow brother      | 33–73 | kept   | The person dies at 70; the type and opener name the owner's own past scene with no living title or present state, so the card stays true.                                                       |
| jon-snow        | Friend              | 39–73 | kept   | The person has given up his crown by 68 and is sent back to the Watch at 73; the type and opener name the owner's own past scene with no living title or present state, so the card stays true. |
| janos-slynt     | Brother he tricks   | 39–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                                                                       |
| samwell-tarly   | Friend              | 39–73 | kept   | The person becomes Grand Maester at 73; the type and opener name the owner's own past scene with no living title or present state, so the card stays true.                                      |

## pypar

| Card on       | Type                 | Shown | Status | Reason                                                                                                                                                                                          |
| ------------- | -------------------- | ----- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| jon-snow      | Friend               | 30–73 | kept   | The person has given up his crown by 68 and is sent back to the Watch at 73; the type and opener name the owner's own past scene with no living title or present state, so the card stays true. |
| samwell-tarly | Friend               | 39–73 | kept   | The person becomes Grand Maester at 73; the type and opener name the owner's own past scene with no living title or present state, so the card stays true.                                      |
| ygritte       | Killer               | 39–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                                                                       |
| gilly         | Woman at the gate    | 39–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                                                                       |
| grenn         | Brother of the Watch | 39–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                                                                       |

## pycelle

| Card on          | Type              | Shown | Status                        | Reason                                                                                                                                    |
| ---------------- | ----------------- | ----- | ----------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| kevan-lannister  | Hand of the King  | 48–73 | kept                          | "Hand of the King" on Kevan, dead since 60, was untrue before season 8. Left to the follow-up #2709.                                      |
| gregor-clegane   | Former patient    | 53–73 | kept                          | "Former patient" names the past; no title.                                                                                                |
| cersei-lannister | Queen mother      | 53–73 | changed at 72 (`pycCersei72`) | Retyped "Late queen", opening "Cersei, then queen mother": she dies. ("Queen mother" was already past from 60, when she is crowned.)      |
| mace-tyrell      | Fellow councillor | 53–73 | kept                          | Season 8 changes nothing the card says about this person.                                                                                 |
| qyburn           | Rival and killer  | 60–73 | kept                          | The person dies at 72; the type and opener name the owner's own past scene with no living title or present state, so the card stays true. |

## aemon

| Card on            | Type                | Shown | Status | Reason                                                                                                                                                     |
| ------------------ | ------------------- | ----- | ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| jeor-mormont       | Late Lord Commander | 24–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                                  |
| daenerys-targaryen | Great-niece         | 45–73 | kept   | Kin type; the person dies at 73, which the card does not contradict.                                                                                       |
| jon-snow           | Lord Commander      | 45–73 | kept   | Untrue since Jon gave up the command (52), not season 8's doing. Left to the follow-up #2709.                                                              |
| samwell-tarly      | Steward             | 47–73 | kept   | The person becomes Grand Maester at 73; the type and opener name the owner's own past scene with no living title or present state, so the card stays true. |
| gilly              | Craster’s daughter  | 47–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                                  |

## syrio-forel

| Card on      | Type     | Shown | Status | Reason                                                                                                                                          |
| ------------ | -------- | ----- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| arya-stark   | Pupil    | 3–73  | kept   | The person sails west at 73; the type and opener name the owner's own past scene with no living title or present state, so the card stays true. |
| eddard-stark | Employer | 3–73  | kept   | Season 8 changes nothing the card says about this person.                                                                                       |
| meryn-trant  | Enemy    | 8–73  | kept   | Season 8 changes nothing the card says about this person.                                                                                       |

## rakharo

| Card on            | Type              | Shown | Status                          | Reason                                                                                                                                   |
| ------------------ | ----------------- | ----- | ------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| daenerys-targaryen | Khaleesi          | 12–73 | changed at 73 (`rakDaenerys73`) | Retyped "Late khaleesi": she dies. Its Italian, and the older card's, now name Rakharo where "la sua testa" could point to the khaleesi. |
| kovarro            | Fellow bloodrider | 12–73 | kept                            | Season 8 changes nothing the card says about this person.                                                                                |
| aggo               | Fellow bloodrider | 12–73 | kept                            | Season 8 changes nothing the card says about this person.                                                                                |

## rast

| Card on        | Type   | Shown | Status | Reason                                                                                                 |
| -------------- | ------ | ----- | ------ | ------------------------------------------------------------------------------------------------------ |
| jeor-mormont   | Victim | 24–73 | kept   | Season 8 changes nothing the card says about this person.                                              |
| craster        | Host   | 24–73 | kept   | Season 8 changes nothing the card says about this person.                                              |
| ghost-direwolf | Killer | 35–73 | kept   | Season 8 changes nothing the card says about this person.                                              |
| jon-snow       | Enemy  | 35–73 | kept   | "Eddard Stark's bastard" is what the Watch knows; kept as #2634 did on pages whose owner never learns. |
| karl-tanner    | Leader | 35–73 | kept   | Season 8 changes nothing the card says about this person.                                              |

## lancel-lannister

| Card on          | Type          | Shown | Status | Reason                                                                                 |
| ---------------- | ------------- | ----- | ------ | -------------------------------------------------------------------------------------- |
| gregor-clegane   | Queen’s guard | 58–73 | kept   | "Queen's guard" is a vocation he held until he died, as #2634 kept knights and guards. |
| high-sparrow     | High Septon   | 60–73 | kept   | Season 8 changes nothing the card says about this person.                              |
| cersei-lannister | Cousin        | 60–73 | kept   | Kin type; the person dies at 72, which the card does not contradict.                   |
| kevan-lannister  | Father        | 60–73 | kept   | Season 8 changes nothing the card says about this person.                              |

## ghost-direwolf

| Card on       | Type            | Shown | Status | Reason                                                                                                                                                                                          |
| ------------- | --------------- | ----- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| rast          | Captor he kills | 35–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                                                                       |
| samwell-tarly | Master’s friend | 47–73 | kept   | The person becomes Grand Maester at 73; the type and opener name the owner's own past scene with no living title or present state, so the card stays true.                                      |
| jon-snow      | Master          | 52–73 | kept   | The person has given up his crown by 68 and is sent back to the Watch at 73; the type and opener name the owner's own past scene with no living title or present state, so the card stays true. |

## summer-direwolf

| Card on    | Type             | Shown | Status | Reason                                                                                                                                            |
| ---------- | ---------------- | ----- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| bran-stark | Master           | 55–73 | kept   | The person becomes king at 73; the type and opener name the owner's own past scene with no living title or present state, so the card stays true. |
| meera-reed | Bran’s protector | 55–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                         |
| hodor      | Bran’s carrier   | 55–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                         |

## hodor

| Card on         | Type            | Shown | Status | Reason                                                                                                                                            |
| --------------- | --------------- | ----- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| bran-stark      | Boy he carries  | 55–73 | kept   | The person becomes king at 73; the type and opener name the owner's own past scene with no living title or present state, so the card stays true. |
| meera-reed      | Companion       | 55–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                         |
| summer-direwolf | Bran’s direwolf | 55–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                         |
| three-eyed-crow | Late greenseer  | 55–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                         |

## ros

| Card on           | Type                  | Shown | Status | Reason                                                    |
| ----------------- | --------------------- | ----- | ------ | --------------------------------------------------------- |
| petyr-baelish     | Employer              | 26–73 | kept   | Season 8 changes nothing the card says about this person. |
| joffrey-baratheon | King she was given to | 26–73 | kept   | Season 8 changes nothing the card says about this person. |
| varys             | Spymaster             | 26–73 | kept   | "Spymaster" is a vocation.                                |

## janos-slynt

| Card on           | Type                       | Shown | Status | Reason                                                                                                                                                        |
| ----------------- | -------------------------- | ----- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| tyrion-lannister  | Former Hand who exiled him | 31–73 | kept   | The person becomes Hand of the King at 73; the type and opener name the owner's own past scene with no living title or present state, so the card stays true. |
| jon-snow          | Lord Commander             | 43–73 | kept   | "Lord Commander" was untrue from 52, not season 8's doing. Left to the follow-up #2709.                                                                       |
| olly              | Steward                    | 43–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                                     |
| alliser-thorne    | Ally                       | 43–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                                     |
| stannis-baratheon | King                       | 43–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                                     |

## tobho-mott

| Card on      | Type              | Shown | Status | Reason                                                                                                                                                           |
| ------------ | ----------------- | ----- | ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| eddard-stark | Visitor           | 4–73  | kept   | Season 8 changes nothing the card says about this person.                                                                                                        |
| gendry       | Former apprentice | 10–73 | kept   | The person becomes Lord of Storm's End at 69; the type and opener name the owner's own past scene with no living title or present state, so the card stays true. |

## marillion

| Card on           | Type                        | Shown | Status | Reason                                                                                                                                                        |
| ----------------- | --------------------------- | ----- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| tyrion-lannister  | Lord he offered to sing for | 4–73  | kept   | The person becomes Hand of the King at 73; the type and opener name the owner's own past scene with no living title or present state, so the card stays true. |
| joffrey-baratheon | King who punished him       | 10–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                                     |
| ilyn-payne        | Headsman                    | 10–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                                     |
| catelyn-stark     | Lady he followed            | 29–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                                     |

## willis-wode

| Card on          | Type          | Shown | Status | Reason                                                                                                                                                        |
| ---------------- | ------------- | ----- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| catelyn-stark    | Lady he backs | 4–73  | kept   | Season 8 changes nothing the card says about this person.                                                                                                     |
| tyrion-lannister | Prisoner      | 4–73  | kept   | The person becomes Hand of the King at 73; the type and opener name the owner's own past scene with no living title or present state, so the card stays true. |

## masha-heddle

| Card on          | Type  | Shown | Status | Reason                                                                                                                                                        |
| ---------------- | ----- | ----- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| tyrion-lannister | Guest | 4–73  | kept   | The person becomes Hand of the King at 73; the type and opener name the owner's own past scene with no living title or present state, so the card stays true. |
| catelyn-stark    | Guest | 29–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                                     |

## gregor-clegane

| Card on | Type   | Shown | Status | Reason                                            |
| ------- | ------ | ----- | ------ | ------------------------------------------------- |
| qyburn  | Healer | 52–73 | kept   | "Healer" is a vocation; the scene is in the past. |

## hugh-of-the-vale

| Card on         | Type                  | Shown | Status | Reason                                                                                                                                    |
| --------------- | --------------------- | ----- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------- |
| gregor-clegane  | Killer                | 4–73  | kept   | The person dies at 72; the type and opener name the owner's own past scene with no living title or present state, so the card stays true. |
| jory-cassel     | Rebuffed messenger    | 4–73  | kept   | Season 8 changes nothing the card says about this person.                                                                                 |
| barristan-selmy | Knight who kept vigil | 5–73  | kept   | Season 8 changes nothing the card says about this person.                                                                                 |

## loras-tyrell

| Card on          | Type                  | Shown | Status                        | Reason                                                                                                |
| ---------------- | --------------------- | ----- | ----------------------------- | ----------------------------------------------------------------------------------------------------- |
| olenna-tyrell    | Grandmother           | 46–73 | kept                          | Season 8 changes nothing the card says about this person.                                             |
| high-sparrow     | Judge                 | 60–73 | kept                          | Season 8 changes nothing the card says about this person.                                             |
| margaery-tyrell  | Sister                | 60–73 | kept                          | Season 8 changes nothing the card says about this person.                                             |
| mace-tyrell      | Father                | 60–73 | kept                          | Season 8 changes nothing the card says about this person.                                             |
| cersei-lannister | Former intended bride | 60–73 | changed at 72 (`lorCersei72`) | Opens "Cersei, then queen mother, whom he was to marry": she dies. The type names the past and stays. |

## lysa-arryn

| Card on       | Type    | Shown | Status | Reason                                                                                     |
| ------------- | ------- | ----- | ------ | ------------------------------------------------------------------------------------------ |
| catelyn-stark | Sister  | 29–73 | kept   | Season 8 changes nothing the card says about this person.                                  |
| petyr-baelish | Husband | 37–73 | kept   | Season 8 changes nothing the card says about this person.                                  |
| sansa-stark   | Niece   | 37–73 | kept   | Kin type; the person becomes Queen in the North at 73, which the card does not contradict. |
| robin-arryn   | Son     | 37–73 | kept   | Season 8 changes nothing the card says about this person.                                  |

## robin-arryn

| Card on       | Type              | Shown | Status | Reason                                                                                     |
| ------------- | ----------------- | ----- | ------ | ------------------------------------------------------------------------------------------ |
| petyr-baelish | Stepfather        | 54–73 | kept   | Season 8 changes nothing the card says about this person.                                  |
| yohn-royce    | Lord of Runestone | 54–73 | kept   | Season 8 changes nothing the card says about this person.                                  |
| sansa-stark   | Cousin            | 54–73 | kept   | Kin type; the person becomes Queen in the North at 73, which the card does not contradict. |

## mhaegen

| Card on          | Type                | Shown | Status | Reason                                                    |
| ---------------- | ------------------- | ----- | ------ | --------------------------------------------------------- |
| eddard-stark     | Visitor             | 5–73  | kept   | Season 8 changes nothing the card says about this person. |
| petyr-baelish    | Employer            | 5–73  | kept   | Season 8 changes nothing the card says about this person. |
| robert-baratheon | Father of her child | 7–73  | kept   | Season 8 changes nothing the card says about this person. |

## qotho

| Card on            | Type                  | Shown | Status                          | Reason                                                                                                                                    |
| ------------------ | --------------------- | ----- | ------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| drogo              | Khal                  | 6–73  | kept                            | Season 8 changes nothing the card says about this person.                                                                                 |
| daenerys-targaryen | Khaleesi              | 9–73  | changed at 73 (`qotDaenerys73`) | Retyped "Late khaleesi": opening "Daenerys, then Drogo's khaleesi": she dies.                                                             |
| mirri-maz-duur     | Maegi                 | 9–73  | kept                            | Season 8 changes nothing the card says about this person.                                                                                 |
| jorah-mormont      | Knight who killed him | 38–73 | kept                            | The person dies at 70; the type and opener name the owner's own past scene with no living title or present state, so the card stays true. |

## vardis-egen

| Card on          | Type       | Shown | Status | Reason                                                                                                                                                          |
| ---------------- | ---------- | ----- | ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| lysa-arryn       | Liege lady | 6–73  | kept   | Season 8 changes nothing the card says about this person.                                                                                                       |
| bronn            | Killer     | 6–73  | kept   | The person becomes Lord of Highgarden at 73; the type and opener name the owner's own past scene with no living title or present state, so the card stays true. |
| tyrion-lannister | Accused    | 6–73  | kept   | The person becomes Hand of the King at 73; the type and opener name the owner's own past scene with no living title or present state, so the card stays true.   |

## osha

| Card on        | Type            | Shown | Status | Reason                                                                                                                                    |
| -------------- | --------------- | ----- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------- |
| rickon-stark   | Boy she guards  | 53–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                 |
| smalljon-umber | Captor          | 53–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                 |
| ramsay-snow    | Captor          | 54–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                 |
| theon-greyjoy  | Man she tricked | 54–73 | kept   | The person dies at 70; the type and opener name the owner's own past scene with no living title or present state, so the card stays true. |

## stiv

| Card on       | Type              | Shown | Status | Reason                                                                                                                                            |
| ------------- | ----------------- | ----- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| bran-stark    | Boy he threatened | 6–73  | kept   | The person becomes king at 73; the type and opener name the owner's own past scene with no living title or present state, so the card stays true. |
| theon-greyjoy | Killer            | 6–73  | kept   | The person dies at 70; the type and opener name the owner's own past scene with no living title or present state, so the card stays true.         |
| robb-stark    | Enemy             | 6–73  | kept   | Season 8 changes nothing the card says about this person.                                                                                         |
| osha          | Companion         | 6–73  | kept   | Season 8 changes nothing the card says about this person.                                                                                         |

## wallen

| Card on    | Type           | Shown | Status | Reason                                                                                                                                            |
| ---------- | -------------- | ----- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| robb-stark | Killer         | 6–73  | kept   | Season 8 changes nothing the card says about this person.                                                                                         |
| bran-stark | Boy he waylaid | 6–73  | kept   | The person becomes king at 73; the type and opener name the owner's own past scene with no living title or present state, so the card stays true. |
| stiv       | Companion      | 6–73  | kept   | Season 8 changes nothing the card says about this person.                                                                                         |
| osha       | Companion      | 6–73  | kept   | Season 8 changes nothing the card says about this person.                                                                                         |

## mord

| Card on          | Type             | Shown | Status | Reason                                                                                                                                                        |
| ---------------- | ---------------- | ----- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| tyrion-lannister | Prisoner he kept | 6–73  | kept   | The person becomes Hand of the King at 73; the type and opener name the owner's own past scene with no living title or present state, so the card stays true. |
| lysa-arryn       | Liege lady       | 37–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                                     |

## dareon

| Card on      | Type                | Shown | Status | Reason                                                                                                     |
| ------------ | ------------------- | ----- | ------ | ---------------------------------------------------------------------------------------------------------- |
| jon-snow     | Fellow recruit      | 7–73  | kept   | "Eddard Stark's bastard son" is what the Watch knows; kept as #2634 did on pages whose owner never learns. |
| jeor-mormont | Late Lord Commander | 24–73 | kept   | Season 8 changes nothing the card says about this person.                                                  |

## halder

| Card on      | Type                | Shown | Status | Reason                                                                                                     |
| ------------ | ------------------- | ----- | ------ | ---------------------------------------------------------------------------------------------------------- |
| jon-snow     | Fellow recruit      | 7–73  | kept   | "Eddard Stark's bastard son" is what the Watch knows; kept as #2634 did on pages whose owner never learns. |
| jeor-mormont | Late Lord Commander | 24–73 | kept   | Season 8 changes nothing the card says about this person.                                                  |

## jaremy-rykker

| Card on       | Type                | Shown | Status | Reason                                                    |
| ------------- | ------------------- | ----- | ------ | --------------------------------------------------------- |
| othor         | Dead ranger         | 8–73  | kept   | Season 8 changes nothing the card says about this person. |
| jafer-flowers | Dead ranger         | 8–73  | kept   | Season 8 changes nothing the card says about this person. |
| jeor-mormont  | Late Lord Commander | 24–73 | kept   | Season 8 changes nothing the card says about this person. |

## tomard

| Card on      | Type | Shown | Status | Reason                                                    |
| ------------ | ---- | ----- | ------ | --------------------------------------------------------- |
| eddard-stark | Lord | 9–73  | kept   | Season 8 changes nothing the card says about this person. |

## tywin-lannister

| Card on          | Type             | Shown | Status | Reason                                                                                   |
| ---------------- | ---------------- | ----- | ------ | ---------------------------------------------------------------------------------------- |
| tyrion-lannister | Younger son      | 40–73 | kept   | Kin type; the person becomes Hand of the King at 73, which the card does not contradict. |
| shae             | Woman in his bed | 40–73 | kept   | Season 8 changes nothing the card says about this person.                                |
| jaime-lannister  | Elder son        | 40–73 | kept   | Kin type; the person dies at 72, which the card does not contradict.                     |
| cersei-lannister | Daughter         | 40–73 | kept   | Kin type; the person dies at 72, which the card does not contradict.                     |
| tommen-baratheon | Grandson         | 40–73 | kept   | Season 8 changes nothing the card says about this person.                                |

## grey-wind

| Card on        | Type       | Shown | Status | Reason                                                    |
| -------------- | ---------- | ----- | ------ | --------------------------------------------------------- |
| robb-stark     | Master     | 29–73 | kept   | Season 8 changes nothing the card says about this person. |
| greatjon-umber | Man he bit | 29–73 | kept   | Season 8 changes nothing the card says about this person. |

## vayon-poole

| Card on      | Type | Shown | Status | Reason                                                    |
| ------------ | ---- | ----- | ------ | --------------------------------------------------------- |
| eddard-stark | Lord | 8–73  | kept   | Season 8 changes nothing the card says about this person. |

## meryn-trant

| Card on           | Type               | Shown | Status                        | Reason                                                                                                                                          |
| ----------------- | ------------------ | ----- | ----------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| joffrey-baratheon | King               | 32–73 | kept                          | Season 8 changes nothing the card says about this person.                                                                                       |
| arya-stark        | Girl who kills him | 50–73 | kept                          | The person sails west at 73; the type and opener name the owner's own past scene with no living title or present state, so the card stays true. |
| syrio-forel       | Enemy              | 50–73 | kept                          | Season 8 changes nothing the card says about this person.                                                                                       |
| mace-tyrell       | Lord he guarded    | 50–73 | kept                          | Season 8 changes nothing the card says about this person.                                                                                       |
| cersei-lannister  | Queen mother       | 50–73 | changed at 72 (`merCersei72`) | Retyped "Late queen", opening "Cersei, then queen mother": she dies. ("Queen mother" was already past from 60, when she is crowned.)            |

## shagga

| Card on          | Type               | Shown | Status | Reason                                                                                                                                                        |
| ---------------- | ------------------ | ----- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| tyrion-lannister | Ally               | 8–73  | kept   | The person becomes Hand of the King at 73; the type and opener name the owner's own past scene with no living title or present state, so the card stays true. |
| bronn            | Tyrion’s sellsword | 8–73  | kept   | "Tyrion's sellsword" names the scene of season 1; Bronn's lordship at 73 does not change it.                                                                  |
| tywin-lannister  | Ally’s father      | 8–73  | kept   | Season 8 changes nothing the card says about this person.                                                                                                     |
| timett           | Clan leader        | 8–73  | kept   | Season 8 changes nothing the card says about this person.                                                                                                     |
| chella           | Clan leader        | 8–73  | kept   | Season 8 changes nothing the card says about this person.                                                                                                     |

## othor

| Card on       | Type                     | Shown | Status | Reason                                                                                                                   |
| ------------- | ------------------------ | ----- | ------ | ------------------------------------------------------------------------------------------------------------------------ |
| benjen-stark  | Ranger he rode with      | 8–73  | kept   | Season 8 changes nothing the card says about this person.                                                                |
| jafer-flowers | Fellow ranger            | 8–73  | kept   | Season 8 changes nothing the card says about this person.                                                                |
| jeor-mormont  | Lord Commander           | 8–73  | kept   | Season 8 changes nothing the card says about this person.                                                                |
| jon-snow      | Lord Commander’s steward | 8–73  | kept   | "Eddard Stark's bastard son" is what the Watch knows; kept as #2634 kept such wording on pages whose owner never learns. |

## jafer-flowers

| Card on      | Type                | Shown | Status | Reason                                                    |
| ------------ | ------------------- | ----- | ------ | --------------------------------------------------------- |
| othor        | Fellow ranger       | 8–73  | kept   | Season 8 changes nothing the card says about this person. |
| benjen-stark | Ranger he rode with | 8–73  | kept   | Season 8 changes nothing the card says about this person. |

## greatjon-umber

| Card on    | Type              | Shown | Status | Reason                                                                                  |
| ---------- | ----------------- | ----- | ------ | --------------------------------------------------------------------------------------- |
| robb-stark | King              | 29–73 | kept   | "King" on Robb, dead since 29, was untrue before season 8. Left to the follow-up #2709. |
| grey-wind  | Wolf that bit him | 29–73 | kept   | Season 8 changes nothing the card says about this person.                               |

## maege-mormont

| Card on    | Type | Shown | Status | Reason                                                                                  |
| ---------- | ---- | ----- | ------ | --------------------------------------------------------------------------------------- |
| robb-stark | King | 29–73 | kept   | "King" on Robb, dead since 29, was untrue before season 8. Left to the follow-up #2709. |

## galbart-glover

| Card on        | Type  | Shown | Status | Reason                                                                                  |
| -------------- | ----- | ----- | ------ | --------------------------------------------------------------------------------------- |
| greatjon-umber | Rival | 8–73  | kept   | Season 8 changes nothing the card says about this person.                               |
| robb-stark     | King  | 29–73 | kept   | "King" on Robb, dead since 29, was untrue before season 8. Left to the follow-up #2709. |

## timett

| Card on          | Type          | Shown | Status | Reason                                                                                                                                                        |
| ---------------- | ------------- | ----- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| tyrion-lannister | Ally          | 8–73  | kept   | The person becomes Hand of the King at 73; the type and opener name the owner's own past scene with no living title or present state, so the card stays true. |
| shagga           | Clan warrior  | 8–73  | kept   | Season 8 changes nothing the card says about this person.                                                                                                     |
| tywin-lannister  | Ally’s father | 8–73  | kept   | Season 8 changes nothing the card says about this person.                                                                                                     |
| chella           | Clan leader   | 8–73  | kept   | Season 8 changes nothing the card says about this person.                                                                                                     |

## chella

| Card on          | Type          | Shown | Status | Reason                                                                                                                                                        |
| ---------------- | ------------- | ----- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| tyrion-lannister | Ally          | 8–73  | kept   | The person becomes Hand of the King at 73; the type and opener name the owner's own past scene with no living title or present state, so the card stays true. |
| shagga           | Clan warrior  | 8–73  | kept   | Season 8 changes nothing the card says about this person.                                                                                                     |
| tywin-lannister  | Ally’s father | 8–73  | kept   | Season 8 changes nothing the card says about this person.                                                                                                     |
| timett           | Clan leader   | 8–73  | kept   | Season 8 changes nothing the card says about this person.                                                                                                     |

## kevan-lannister

| Card on          | Type         | Shown | Status | Reason                                                               |
| ---------------- | ------------ | ----- | ------ | -------------------------------------------------------------------- |
| jaime-lannister  | Nephew       | 54–73 | kept   | Kin type; the person dies at 72, which the card does not contradict. |
| tommen-baratheon | Great-nephew | 58–73 | kept   | Season 8 changes nothing the card says about this person.            |
| olenna-tyrell    | Ally         | 58–73 | kept   | Season 8 changes nothing the card says about this person.            |
| cersei-lannister | Niece        | 60–73 | kept   | Kin type; the person dies at 72, which the card does not contradict. |
| lancel-lannister | Son          | 60–73 | kept   | Season 8 changes nothing the card says about this person.            |

## mirri-maz-duur

| Card on            | Type                   | Shown | Status | Reason                                                                                                                                    |
| ------------------ | ---------------------- | ----- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------- |
| daenerys-targaryen | Khaleesi who saved her | 10–73 | kept   | "Khaleesi who saved her" names the past scene.                                                                                            |
| drogo              | Khal she treated       | 10–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                 |
| qotho              | Bloodrider             | 10–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                 |
| jorah-mormont      | Knight who bound her   | 38–73 | kept   | The person dies at 70; the type and opener name the owner's own past scene with no living title or present state, so the card stays true. |

## mago

| Card on            | Type               | Shown | Status                          | Reason                                                                        |
| ------------------ | ------------------ | ----- | ------------------------------- | ----------------------------------------------------------------------------- |
| drogo              | Khal he challenges | 8–73  | kept                            | Season 8 changes nothing the card says about this person.                     |
| daenerys-targaryen | Khaleesi           | 8–73  | changed at 73 (`magDaenerys73`) | Retyped "Late khaleesi": opening "Daenerys, then Drogo's khaleesi": she dies. |

## walder-frey

| Card on         | Type     | Shown | Status                        | Reason                                                                                                                                          |
| --------------- | -------- | ----- | ----------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| jaime-lannister | Guest    | 60–73 | kept                          | The person dies at 72; the type and opener name the owner's own past scene with no living title or present state, so the card stays true.       |
| arya-stark      | Killer   | 60–73 | kept                          | The person sails west at 73; the type and opener name the owner's own past scene with no living title or present state, so the card stays true. |
| lothar-frey     | Late son | 60–73 | kept                          | Season 8 changes nothing the card says about this person.                                                                                       |
| walder-rivers   | Late son | 60–73 | kept                          | Season 8 changes nothing the card says about this person.                                                                                       |
| edmure-tully    | Prisoner | 60–73 | changed at 73 (`walEdmure73`) | Retyped "Former prisoner", in the past tense: Edmure is free and at the Dragonpit.                                                              |

## stevron-frey

| Card on       | Type   | Shown | Status | Reason                                                    |
| ------------- | ------ | ----- | ------ | --------------------------------------------------------- |
| walder-frey   | Father | 9–73  | kept   | Season 8 changes nothing the card says about this person. |
| catelyn-stark | Guest  | 29–73 | kept   | Season 8 changes nothing the card says about this person. |

## shae

| Card on          | Type             | Shown | Status | Reason                                                                                                                                                          |
| ---------------- | ---------------- | ----- | ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| sansa-stark      | Tyrion’s wife    | 36–73 | kept   | The person becomes Queen in the North at 73; the type and opener name the owner's own past scene with no living title or present state, so the card stays true. |
| tyrion-lannister | Former lover     | 40–73 | kept   | The person becomes Hand of the King at 73; the type and opener name the owner's own past scene with no living title or present state, so the card stays true.   |
| tywin-lannister  | Hand of the King | 40–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                                       |

## shaggydog

| Card on         | Type             | Shown | Status | Reason                                                                                                                                            |
| --------------- | ---------------- | ----- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| rickon-stark    | Master           | 29–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                         |
| osha            | Guardian         | 29–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                         |
| summer-direwolf | Fellow direwolf  | 29–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                         |
| jon-snow        | Stark he defends | 29–73 | kept   | "Rickon's half-brother" is the family the direwolf knows; kept as #2634 did on pages whose owner never learns.                                    |
| bran-stark      | Rickon’s brother | 29–73 | kept   | The person becomes king at 73; the type and opener name the owner's own past scene with no living title or present state, so the card stays true. |

## addam-marbrand

| Card on         | Type      | Shown | Status | Reason                                                    |
| --------------- | --------- | ----- | ------ | --------------------------------------------------------- |
| tywin-lannister | Commander | 10–73 | kept   | Season 8 changes nothing the card says about this person. |

## hot-pie

| Card on          | Type          | Shown | Status | Reason                                                                                                                                                           |
| ---------------- | ------------- | ----- | ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| gendry           | Friend        | 23–73 | kept   | The person becomes Lord of Storm's End at 69; the type and opener name the owner's own past scene with no living title or present state, so the card stays true. |
| thoros-of-myr    | Outlaw priest | 23–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                                        |
| brienne-of-tarth | Customer      | 37–73 | kept   | The person leads the Kingsguard at 73; the type and opener name the owner's own past scene with no living title or present state, so the card stays true.        |
| podrick-payne    | Customer      | 37–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                                        |

## dontos-hollard

| Card on           | Type            | Shown | Status | Reason                                                                                                                                                          |
| ----------------- | --------------- | ----- | ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| petyr-baelish     | Paymaster       | 33–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                                       |
| sansa-stark       | Girl he led out | 33–73 | kept   | The person becomes Queen in the North at 73; the type and opener name the owner's own past scene with no living title or present state, so the card stays true. |
| joffrey-baratheon | King            | 33–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                                       |

## aggo

| Card on            | Type              | Shown | Status                          | Reason                                                                           |
| ------------------ | ----------------- | ----- | ------------------------------- | -------------------------------------------------------------------------------- |
| daenerys-targaryen | Khaleesi          | 11–73 | changed at 73 (`aggDaenerys73`) | Retyped "Late khaleesi": she dies. Its opening sentence moves to the past tense. |
| rakharo            | Fellow bloodrider | 11–73 | kept                            | Season 8 changes nothing the card says about this person.                        |
| kovarro            | Fellow bloodrider | 11–73 | kept                            | Season 8 changes nothing the card says about this person.                        |

## stannis-baratheon

| Card on           | Type             | Shown | Status | Reason                                                                                                                                                    |
| ----------------- | ---------------- | ----- | ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| shireen-baratheon | Daughter         | 49–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                                 |
| davos-seaworth    | Hand of the King | 49–73 | kept   | "Hand of the King" ended with Stannis (50), not in season 8. Davos is master of ships at 73, a later office.                                              |
| brienne-of-tarth  | Renly’s avenger  | 50–73 | kept   | The person leads the Kingsguard at 73; the type and opener name the owner's own past scene with no living title or present state, so the card stays true. |
| selyse-baratheon  | Wife             | 50–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                                 |
| melisandre        | Priestess        | 50–73 | kept   | The person dies at 70; the type and opener name the owner's own past scene with no living title or present state, so the card stays true.                 |

## melisandre

| Card on           | Type      | Shown | Status           | Reason                                                                         |
| ----------------- | --------- | ----- | ---------------- | ------------------------------------------------------------------------------ |
| stannis-baratheon | Late king | 53–69 | already replaced | Replaced at 70 by a season-8 snapshot already on main (#2634 or a cast group). |
| davos-seaworth    | Enemy     | 60–69 | already replaced | Replaced at 70 by a season-8 snapshot already on main (#2634 or a cast group). |

## davos-seaworth

| Card on    | Type  | Shown | Status           | Reason                                                                         |
| ---------- | ----- | ----- | ---------------- | ------------------------------------------------------------------------------ |
| melisandre | Enemy | 60–69 | already replaced | Replaced at 70 by a season-8 snapshot already on main (#2634 or a cast group). |

## cressen

| Card on           | Type  | Shown | Status | Reason                                                                                                                                                       |
| ----------------- | ----- | ----- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| melisandre        | Rival | 11–73 | kept   | The person dies at 70; the type and opener name the owner's own past scene with no living title or present state, so the card stays true.                    |
| stannis-baratheon | King  | 11–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                                    |
| davos-seaworth    | Ally  | 11–73 | kept   | The person becomes master of ships at 73; the type and opener name the owner's own past scene with no living title or present state, so the card stays true. |

## daisy

| Card on           | Type                 | Shown | Status | Reason                                                                                                                                                        |
| ----------------- | -------------------- | ----- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ros               | Fellow prostitute    | 26–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                                     |
| joffrey-baratheon | King she was sent to | 32–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                                     |
| tyrion-lannister  | Her payer            | 32–73 | kept   | The person becomes Hand of the King at 73; the type and opener name the owner's own past scene with no living title or present state, so the card stays true. |

## alton-lannister

| Card on          | Type     | Shown | Status                        | Reason                                                                                                                                    |
| ---------------- | -------- | ----- | ----------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| jaime-lannister  | Cellmate | 17–73 | kept                          | The person dies at 72; the type and opener name the owner's own past scene with no living title or present state, so the card stays true. |
| robb-stark       | Captor   | 17–73 | kept                          | Season 8 changes nothing the card says about this person.                                                                                 |
| cersei-lannister | Queen    | 17–73 | changed at 72 (`altCersei72`) | Retyped "Late queen", opening "Cersei, then queen": she dies.                                                                             |

## kovarro

| Card on            | Type              | Shown | Status                          | Reason                                                                                                                                    |
| ------------------ | ----------------- | ----- | ------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| malakho            | Fellow warrior    | 15–73 | kept                            | Season 8 changes nothing the card says about this person.                                                                                 |
| rakharo            | Fellow bloodrider | 15–73 | kept                            | Season 8 changes nothing the card says about this person.                                                                                 |
| daenerys-targaryen | Khaleesi          | 20–73 | changed at 73 (`kovDaenerys73`) | Retyped "Late khaleesi": she dies. Its opening sentence moves to the past tense.                                                          |
| xaro-xhoan-daxos   | Traitor           | 20–73 | kept                            | Season 8 changes nothing the card says about this person.                                                                                 |
| jorah-mormont      | Exiled knight     | 38–73 | kept                            | The person dies at 70; the type and opener name the owner's own past scene with no living title or present state, so the card stays true. |

## craster

| Card on       | Type                   | Shown | Status | Reason                                                                                                                                                     |
| ------------- | ---------------------- | ----- | ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| jeor-mormont  | Late Lord Commander    | 24–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                                  |
| gilly         | Daughter and wife      | 24–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                                  |
| samwell-tarly | Guest                  | 24–73 | kept   | The person becomes Grand Maester at 73; the type and opener name the owner's own past scene with no living title or present state, so the card stays true. |
| rast          | Guest who insulted him | 35–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                                  |

## matthos-seaworth

| Card on        | Type      | Shown | Status | Reason                                                                                                                                    |
| -------------- | --------- | ----- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------- |
| melisandre     | Priestess | 12–73 | kept   | The person dies at 70; the type and opener name the owner's own past scene with no living title or present state, so the card stays true. |
| davos-seaworth | Father    | 19–73 | kept   | Kin type; the person becomes master of ships at 73, which the card does not contradict.                                                   |

## jaqen-hghar

| Card on    | Type                | Shown | Status | Reason                                                                                                                                                           |
| ---------- | ------------------- | ----- | ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| gendry     | Friend of Arya      | 51–73 | kept   | The person becomes Lord of Storm's End at 69; the type and opener name the owner's own past scene with no living title or present state, so the card stays true. |
| hot-pie    | Friend of Arya      | 51–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                                        |
| arya-stark | Former pupil        | 58–73 | kept   | The person sails west at 73; the type and opener name the owner's own past scene with no living title or present state, so the card stays true.                  |
| lady-crane | Actress Arya spared | 58–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                                        |

## salladhor-saan

| Card on           | Type        | Shown | Status                            | Reason                                                                                                                                                       |
| ----------------- | ----------- | ----- | --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| davos-seaworth    | Friend      | 21–73 | kept                              | The person becomes master of ships at 73; the type and opener name the owner's own past scene with no living title or present state, so the card stays true. |
| melisandre        | Danger      | 21–73 | changed at 70 (`salMelisandre70`) | Retyped "Red priestess", in the past tense: "Danger" and his plan to keep away from her end with her death.                                                  |
| stannis-baratheon | Former king | 21–73 | kept                              | Season 8 changes nothing the card says about this person.                                                                                                    |

## balon-greyjoy

| Card on       | Type     | Shown | Status | Reason                                                               |
| ------------- | -------- | ----- | ------ | -------------------------------------------------------------------- |
| ramsay-snow   | Enemy    | 36–73 | kept   | Season 8 changes nothing the card says about this person.            |
| asha-greyjoy  | Daughter | 52–73 | kept   | Season 8 changes nothing the card says about this person.            |
| theon-greyjoy | Son      | 52–73 | kept   | Kin type; the person dies at 70, which the card does not contradict. |

## margaery-tyrell

| Card on          | Type             | Shown | Status | Reason                                                               |
| ---------------- | ---------------- | ----- | ------ | -------------------------------------------------------------------- |
| loras-tyrell     | Brother          | 60–73 | kept   | Season 8 changes nothing the card says about this person.            |
| high-sparrow     | High Septon      | 60–73 | kept   | Season 8 changes nothing the card says about this person.            |
| mace-tyrell      | Father           | 60–73 | kept   | Season 8 changes nothing the card says about this person.            |
| cersei-lannister | Husband’s mother | 60–73 | kept   | Kin type; the person dies at 72, which the card does not contradict. |
| tommen-baratheon | Husband          | 60–73 | kept   | Season 8 changes nothing the card says about this person.            |

## roose-bolton

| Card on     | Type            | Shown | Status | Reason                                                                                     |
| ----------- | --------------- | ----- | ------ | ------------------------------------------------------------------------------------------ |
| sansa-stark | Daughter-in-law | 51–73 | kept   | Kin type; the person becomes Queen in the North at 73, which the card does not contradict. |
| ramsay-snow | Son             | 52–73 | kept   | Season 8 changes nothing the card says about this person.                                  |
| walda-frey  | Wife            | 52–73 | kept   | Season 8 changes nothing the card says about this person.                                  |
| wolkan      | Maester         | 52–73 | kept   | Season 8 changes nothing the card says about this person.                                  |

## polliver

| Card on        | Type               | Shown | Status | Reason                                                                                                                                          |
| -------------- | ------------------ | ----- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| gregor-clegane | Commander          | 14–73 | kept   | The person dies at 72; the type and opener name the owner's own past scene with no living title or present state, so the card stays true.       |
| arya-stark     | Girl who kills him | 31–73 | kept   | The person sails west at 73; the type and opener name the owner's own past scene with no living title or present state, so the card stays true. |
| sandor-clegane | Enemy              | 31–73 | kept   | The person dies at 72; the type and opener name the owner's own past scene with no living title or present state, so the card stays true.       |
| lommy          | Boy he killed      | 31–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                       |

## gilly

| Card on | Type               | Shown | Status | Reason                                                    |
| ------- | ------------------ | ----- | ------ | --------------------------------------------------------- |
| craster | Father and husband | 24–73 | kept   | Season 8 changes nothing the card says about this person. |
| aemon   | Late maester       | 47–73 | kept   | Season 8 changes nothing the card says about this person. |

## tickler

| Card on        | Type               | Shown | Status | Reason                                                                                                                                                           |
| -------------- | ------------------ | ----- | ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| gregor-clegane | Commander          | 15–73 | kept   | The person dies at 72; the type and opener name the owner's own past scene with no living title or present state, so the card stays true.                        |
| gendry         | Prisoner           | 15–73 | kept   | The person becomes Lord of Storm's End at 69; the type and opener name the owner's own past scene with no living title or present state, so the card stays true. |
| arya-stark     | Girl who names him | 15–73 | kept   | The person sails west at 73; the type and opener name the owner's own past scene with no living title or present state, so the card stays true.                  |
| jaqen-hghar    | Killer             | 15–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                                        |

## malakho

| Card on            | Type       | Shown | Status                          | Reason                                                                           |
| ------------------ | ---------- | ----- | ------------------------------- | -------------------------------------------------------------------------------- |
| kovarro            | Bloodrider | 15–73 | kept                            | Season 8 changes nothing the card says about this person.                        |
| daenerys-targaryen | Khaleesi   | 20–73 | changed at 73 (`malDaenerys73`) | Retyped "Late khaleesi": she dies. Its opening sentence moves to the past tense. |
| xaro-xhoan-daxos   | Traitor    | 20–73 | kept                            | Season 8 changes nothing the card says about this person.                        |

## dagmer

| Card on       | Type             | Shown | Status | Reason                                                                                                                                    |
| ------------- | ---------------- | ----- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------- |
| ramsay-snow   | Killer           | 30–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                 |
| theon-greyjoy | Former commander | 51–73 | kept   | The person dies at 70; the type and opener name the owner's own past scene with no living title or present state, so the card stays true. |
| luwin         | Late maester     | 51–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                 |

## xaro-xhoan-daxos

| Card on            | Type               | Shown | Status | Reason                                                                                                                                    |
| ------------------ | ------------------ | ----- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------- |
| daenerys-targaryen | Guest he betrayed  | 20–73 | kept   | "The queen whose dragons he had stolen" is in the past tense and names the scene.                                                         |
| doreah             | Accomplice         | 20–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                 |
| malakho            | Guest’s warrior    | 20–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                 |
| jorah-mormont      | Her former adviser | 38–73 | kept   | The person dies at 70; the type and opener name the owner's own past scene with no living title or present state, so the card stays true. |

## qhorin-halfhand

| Card on  | Type                 | Shown | Status | Reason                                                                                                                                                                                          |
| -------- | -------------------- | ----- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| jon-snow | Brother of the Watch | 20–73 | kept   | The person has given up his crown by 68 and is sent back to the Watch at 73; the type and opener name the owner's own past scene with no living title or present state, so the card stays true. |
| ygritte  | Wildling prisoner    | 20–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                                                                       |

## amory-lorch

| Card on         | Type    | Shown | Status | Reason                                                                                                                                          |
| --------------- | ------- | ----- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| tywin-lannister | Lord    | 16–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                       |
| arya-stark      | Suspect | 16–73 | kept   | The person sails west at 73; the type and opener name the owner's own past scene with no living title or present state, so the card stays true. |
| jaqen-hghar     | Killer  | 16–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                       |

## talisa-maegyr

| Card on       | Type             | Shown | Status | Reason                                                    |
| ------------- | ---------------- | ----- | ------ | --------------------------------------------------------- |
| robb-stark    | Husband          | 29–73 | kept   | Season 8 changes nothing the card says about this person. |
| catelyn-stark | Husband’s mother | 29–73 | kept   | Season 8 changes nothing the card says about this person. |
| walder-frey   | Host             | 29–73 | kept   | Season 8 changes nothing the card says about this person. |
| edmure-tully  | Husband’s uncle  | 29–73 | kept   | Season 8 changes nothing the card says about this person. |

## ygritte

| Card on      | Type               | Shown | Status | Reason                                                                                                                                                                                          |
| ------------ | ------------------ | ----- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| gilly        | Woman she spares   | 38–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                                                                       |
| jon-snow     | Lover              | 39–73 | kept   | The person has given up his crown by 68 and is sent back to the Watch at 73; the type and opener name the owner's own past scene with no living title or present state, so the card stays true. |
| pypar        | Brother she kills  | 39–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                                                                       |
| tormund      | Leader of the band | 39–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                                                                       |
| mance-rayder | King               | 39–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                                                                       |

## rickard-karstark

| Card on          | Type                   | Shown | Status | Reason                                                    |
| ---------------- | ---------------------- | ----- | ------ | --------------------------------------------------------- |
| robb-stark       | King who beheaded him  | 25–73 | kept   | Season 8 changes nothing the card says about this person. |
| willem-lannister | Prisoner he had killed | 25–73 | kept   | Season 8 changes nothing the card says about this person. |
| martyn-lannister | Prisoner he killed     | 25–73 | kept   | Season 8 changes nothing the card says about this person. |
| catelyn-stark    | Woman he blamed        | 25–73 | kept   | Season 8 changes nothing the card says about this person. |
| brynden-tully    | Man who struck him     | 25–73 | kept   | Season 8 changes nothing the card says about this person. |

## podrick-payne

| Card on     | Type | Shown | Status           | Reason                                                                         |
| ----------- | ---- | ----- | ---------------- | ------------------------------------------------------------------------------ |
| sansa-stark | Lady | 58–72 | already replaced | Replaced at 73 by a season-8 snapshot already on main (#2634 or a cast group). |

## eddison-tollett

| Card on        | Type           | Shown | Status           | Reason                                                                                                                                                                                          |
| -------------- | -------------- | ----- | ---------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| grenn          | Fellow brother | 39–73 | kept             | Season 8 changes nothing the card says about this person.                                                                                                                                       |
| davos-seaworth | Ally           | 51–73 | kept             | The person becomes master of ships at 73; the type and opener name the owner's own past scene with no living title or present state, so the card stays true.                                    |
| tormund        | Wildling ally  | 52–73 | kept             | Season 8 changes nothing the card says about this person.                                                                                                                                       |
| alliser-thorne | Mutineer       | 53–69 | already replaced | Replaced at 70 by a season-8 snapshot already on main (#2634 or a cast group).                                                                                                                  |
| jon-snow       | Friend         | 55–73 | kept             | The person has given up his crown by 68 and is sent back to the Watch at 73; the type and opener name the owner's own past scene with no living title or present state, so the card stays true. |

## mance-rayder

| Card on           | Type                 | Shown | Status | Reason                                                                                                                                                                                          |
| ----------------- | -------------------- | ----- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| tormund           | War leader           | 39–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                                                                       |
| ygritte           | Wildling of his host | 40–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                                                                       |
| jon-snow          | Envoy of the Watch   | 41–73 | kept   | The person has given up his crown by 68 and is sent back to the Watch at 73; the type and opener name the owner's own past scene with no living title or present state, so the card stays true. |
| stannis-baratheon | King who burns him   | 41–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                                                                       |
| melisandre        | Priestess            | 41–73 | kept   | The person dies at 70; the type and opener name the owner's own past scene with no living title or present state, so the card stays true.                                                       |

## meera-reed

| Card on    | Type             | Shown | Status | Reason                                                    |
| ---------- | ---------------- | ----- | ------ | --------------------------------------------------------- |
| jojen-reed | Brother          | 40–73 | kept   | Season 8 changes nothing the card says about this person. |
| hodor      | Former companion | 55–73 | kept   | Season 8 changes nothing the card says about this person. |

## jojen-reed

| Card on         | Type      | Shown | Status | Reason                                                                                                                                            |
| --------------- | --------- | ----- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| hodor           | Companion | 30–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                         |
| bran-stark      | Warg      | 40–73 | kept   | The person becomes king at 73; the type and opener name the owner's own past scene with no living title or present state, so the card stays true. |
| meera-reed      | Sister    | 40–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                         |
| three-eyed-crow | Greenseer | 40–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                         |

## olenna-tyrell

| Card on         | Type          | Shown | Status | Reason                                                    |
| --------------- | ------------- | ----- | ------ | --------------------------------------------------------- |
| margaery-tyrell | Granddaughter | 60–73 | kept   | Season 8 changes nothing the card says about this person. |

## orell

| Card on      | Type               | Shown | Status | Reason                                                                                                                                                                                          |
| ------------ | ------------------ | ----- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| jon-snow     | Killer             | 29–73 | kept   | The person has given up his crown by 68 and is sent back to the Watch at 73; the type and opener name the owner's own past scene with no living title or present state, so the card stays true. |
| tormund      | Leader of the band | 29–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                                                                       |
| ygritte      | Woman he wanted    | 29–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                                                                       |
| mance-rayder | King               | 29–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                                                                       |

## brynden-tully

| Card on          | Type                | Shown | Status                         | Reason                                                                                                                                                           |
| ---------------- | ------------------- | ----- | ------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| brienne-of-tarth | Sansa’s sworn sword | 58–73 | changed at 73 (`bryBrienne73`) | Retyped "Sansa's former sworn sword", opening "Brienne, then Sansa's sworn sword": she leads Bran's Kingsguard.                                                  |
| edmure-tully     | Nephew              | 58–73 | kept                           | Season 8 changes nothing the card says about this person.                                                                                                        |
| jaime-lannister  | Enemy               | 58–73 | kept                           | The person dies at 72; the type and opener name the owner's own past scene with no living title or present state, so the card stays true.                        |
| sansa-stark      | Great-niece         | 58–73 | kept                           | Kin type; the person becomes Queen in the North at 73, which the card does not contradict.                                                                       |
| podrick-payne    | Brienne’s squire    | 58–73 | changed at 73 (`bryPodrick73`) | Retyped "Brienne's former squire", opening "Podrick, then Brienne's squire": Brienne leads Bran's Kingsguard at 73, the verifier's finding on Brynden's 73 page. |

## edmure-tully

| Card on         | Type          | Shown | Status | Reason                                                                                                                                    |
| --------------- | ------------- | ----- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------- |
| catelyn-stark   | Sister        | 29–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                 |
| brynden-tully   | Late uncle    | 58–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                 |
| roslin-frey     | Wife          | 58–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                 |
| walder-frey     | Late captor   | 60–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                 |
| jaime-lannister | Former captor | 60–73 | kept   | The person dies at 72; the type and opener name the owner's own past scene with no living title or present state, so the card stays true. |

## hoster-tully

| Card on       | Type     | Shown | Status | Reason                                                    |
| ------------- | -------- | ----- | ------ | --------------------------------------------------------- |
| brynden-tully | Brother  | 23–73 | kept   | Season 8 changes nothing the card says about this person. |
| catelyn-stark | Daughter | 23–73 | kept   | Season 8 changes nothing the card says about this person. |
| edmure-tully  | Son      | 23–73 | kept   | Season 8 changes nothing the card says about this person. |
| robb-stark    | Grandson | 23–73 | kept   | Season 8 changes nothing the card says about this person. |

## willem-lannister

| Card on          | Type            | Shown | Status | Reason                                                    |
| ---------------- | --------------- | ----- | ------ | --------------------------------------------------------- |
| rickard-karstark | Killer          | 25–73 | kept   | Season 8 changes nothing the card says about this person. |
| martyn-lannister | Fellow prisoner | 25–73 | kept   | Season 8 changes nothing the card says about this person. |
| talisa-maegyr    | Healer          | 25–73 | kept   | Season 8 changes nothing the card says about this person. |
| edmure-tully     | Captor          | 25–73 | kept   | Season 8 changes nothing the card says about this person. |

## martyn-lannister

| Card on          | Type            | Shown | Status | Reason                                                    |
| ---------------- | --------------- | ----- | ------ | --------------------------------------------------------- |
| rickard-karstark | Killer          | 25–73 | kept   | Season 8 changes nothing the card says about this person. |
| willem-lannister | Fellow prisoner | 25–73 | kept   | Season 8 changes nothing the card says about this person. |
| talisa-maegyr    | Healer          | 25–73 | kept   | Season 8 changes nothing the card says about this person. |

## missandei

| Card on          | Type              | Shown | Status           | Reason                                                                         |
| ---------------- | ----------------- | ----- | ---------------- | ------------------------------------------------------------------------------ |
| tyrion-lannister | Hand of the Queen | 60–70 | already replaced | Replaced at 71 by a season-8 snapshot already on main (#2634 or a cast group). |

## selyse-baratheon

| Card on           | Type      | Shown | Status | Reason                                                                                                                                    |
| ----------------- | --------- | ----- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------- |
| shireen-baratheon | Daughter  | 49–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                 |
| stannis-baratheon | Husband   | 49–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                 |
| melisandre        | Priestess | 49–73 | kept   | The person dies at 70; the type and opener name the owner's own past scene with no living title or present state, so the card stays true. |

## shireen-baratheon

| Card on           | Type      | Shown | Status | Reason                                                                                                                                                       |
| ----------------- | --------- | ----- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| gilly             | Pupil     | 42–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                                    |
| stannis-baratheon | Father    | 49–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                                    |
| melisandre        | Priestess | 49–73 | kept   | The person dies at 70; the type and opener name the owner's own past scene with no living title or present state, so the card stays true.                    |
| selyse-baratheon  | Mother    | 49–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                                    |
| davos-seaworth    | Friend    | 49–73 | kept   | The person becomes master of ships at 73; the type and opener name the owner's own past scene with no living title or present state, so the card stays true. |

## grey-worm

| Card on        | Type            | Shown | Status | Reason                                                    |
| -------------- | --------------- | ----- | ------ | --------------------------------------------------------- |
| daario-naharis | Comrade in arms | 60–73 | kept   | Season 8 changes nothing the card says about this person. |

## roslin-frey

| Card on       | Type             | Shown | Status                        | Reason                                                                                                     |
| ------------- | ---------------- | ----- | ----------------------------- | ---------------------------------------------------------------------------------------------------------- |
| robb-stark    | Late king        | 29–73 | kept                          | Season 8 changes nothing the card says about this person.                                                  |
| catelyn-stark | Husband’s sister | 29–73 | kept                          | Season 8 changes nothing the card says about this person.                                                  |
| talisa-maegyr | Late king’s wife | 29–73 | kept                          | Season 8 changes nothing the card says about this person.                                                  |
| edmure-tully  | Husband          | 60–73 | changed at 73 (`rosEdmure73`) | "Edmure is back in the dungeons" ends: he is free and at the Dragonpit. Past tense, "and was later freed". |
| walder-frey   | Late father      | 60–73 | kept                          | Season 8 changes nothing the card says about this person.                                                  |

## grazdan-mo-eraz

| Card on            | Type            | Shown | Status                           | Reason                                                                                                                                                |
| ------------------ | --------------- | ----- | -------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| missandei          | Interpreter     | 27–73 | changed at 71 (`graMissandei71`) | Retyped "Late interpreter", opening "Missandei, then Daenerys's interpreter": she dies.                                                               |
| tyrion-lannister   | Queen’s adviser | 54–73 | changed at 73 (`graTyrion73`)    | Retyped "Queen's former adviser", opening "Tyrion, then the queen's adviser in Meereen": the queen dies.                                              |
| daenerys-targaryen | Enemy           | 59–73 | changed at 73 (`graDaenerys73`)  | Opens "Daenerys, then the dragon queen, back in Meereen": she dies. #2634 treated "the dragon queen" on Yara's page as a living title.                |
| grey-worm          | Killer          | 59–73 | kept                             | The person leaves for Naath at 73; the type and opener name the owner's own past scene with no living title or present state, so the card stays true. |

## myranda

| Card on       | Type             | Shown | Status | Reason                                                                                                                                                          |
| ------------- | ---------------- | ----- | ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ramsay-snow   | Lover            | 45–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                                       |
| sansa-stark   | Rival            | 50–73 | kept   | The person becomes Queen in the North at 73; the type and opener name the owner's own past scene with no living title or present state, so the card stays true. |
| theon-greyjoy | Ramsay’s servant | 50–73 | kept   | The person dies at 70; the type and opener name the owner's own past scene with no living title or present state, so the card stays true.                       |

## mero

| Card on            | Type                      | Shown | Status                           | Reason                                                                                                                |
| ------------------ | ------------------------- | ----- | -------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| daenerys-targaryen | Queen he is paid to fight | 28–73 | kept                             | "Queen he is paid to fight" names the past scene, as #2634 kept "Queen who sentenced him".                            |
| daario-naharis     | Lieutenant                | 28–73 | kept                             | Season 8 changes nothing the card says about this person.                                                             |
| missandei          | Interpreter               | 28–73 | changed at 71 (`merMissandei71`) | Retyped "Late interpreter", as #2634 did on Davos's page, opening "Missandei, then Daenerys's interpreter": she dies. |
| grey-worm          | Unsullied commander       | 28–73 | kept                             | Grey Worm still commands the Unsullied at 73.                                                                         |

## daario-naharis

| Card on            | Type                   | Shown | Status                          | Reason                                                                                                                       |
| ------------------ | ---------------------- | ----- | ------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| jorah-mormont      | Former companion       | 55–73 | kept                            | "Former companion"; "Daenerys's knight, who rode with Daario" names the scene. Knight is a vocation.                         |
| daenerys-targaryen | Queen and former lover | 60–73 | changed at 73 (`daaDaenerys73`) | Retyped "Late queen and former lover", in the past tense ("The queen Daario loved"): she dies.                               |
| tyrion-lannister   | Hand of the Queen      | 60–73 | changed at 73 (`daaTyrion73`)   | Retyped "Former Hand of the Queen", the form #2634 filed, in the past tense: the queen dies, and Tyrion becomes Bran's Hand. |
| grey-worm          | Comrade in arms        | 60–73 | kept                            | Grey Worm still commands the Unsullied at 73.                                                                                |

## ramsay-snow

| Card on         | Type           | Shown | Status | Reason                                                                                                              |
| --------------- | -------------- | ----- | ------ | ------------------------------------------------------------------------------------------------------------------- |
| jon-snow        | Enemy          | 59–73 | kept   | "Sansa's half-brother" is what Ramsay knows; kept as #2634 kept it on Petyr's, Robett's, Yohn's and Wolkan's pages. |
| rickon-stark    | Youngest Stark | 59–73 | kept   | Season 8 changes nothing the card says about this person.                                                           |
| sansa-stark     | Wife           | 59–73 | kept   | Kin type; the person becomes Queen in the North at 73, which the card does not contradict.                          |
| smalljon-umber  | Ally           | 59–73 | kept   | Season 8 changes nothing the card says about this person.                                                           |
| harald-karstark | Ally           | 59–73 | kept   | Season 8 changes nothing the card says about this person.                                                           |

## lommy

| Card on    | Type           | Shown | Status | Reason                                                                                                                                                           |
| ---------- | -------------- | ----- | ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| arya-stark | Companion      | 31–73 | kept   | The person sails west at 73; the type and opener name the owner's own past scene with no living title or present state, so the card stays true.                  |
| polliver   | Killer         | 31–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                                        |
| gendry     | Fellow recruit | 31–73 | kept   | The person becomes Lord of Storm's End at 69; the type and opener name the owner's own past scene with no living title or present state, so the card stays true. |
| hot-pie    | Fellow recruit | 31–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                                        |

## oberyn-martell

| Card on          | Type               | Shown | Status                        | Reason                                                                                                                                                        |
| ---------------- | ------------------ | ----- | ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| gregor-clegane   | Man who killed him | 38–73 | kept                          | The person dies at 72; the type and opener name the owner's own past scene with no living title or present state, so the card stays true.                     |
| tyrion-lannister | Man he fought for  | 38–73 | kept                          | The person becomes Hand of the King at 73; the type and opener name the owner's own past scene with no living title or present state, so the card stays true. |
| ellaria-sand     | Paramour           | 38–73 | kept                          | Season 8 changes nothing the card says about this person.                                                                                                     |
| tywin-lannister  | Lord he blamed     | 38–73 | kept                          | Season 8 changes nothing the card says about this person.                                                                                                     |
| cersei-lannister | Queen              | 38–73 | changed at 72 (`obeCersei72`) | Retyped "Late queen": Cersei dies.                                                                                                                            |

## mace-tyrell

| Card on          | Type         | Shown | Status                        | Reason                                                                                                                               |
| ---------------- | ------------ | ----- | ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| olenna-tyrell    | Mother       | 56–73 | kept                          | Season 8 changes nothing the card says about this person.                                                                            |
| loras-tyrell     | Son          | 60–73 | kept                          | Season 8 changes nothing the card says about this person.                                                                            |
| margaery-tyrell  | Daughter     | 60–73 | kept                          | Season 8 changes nothing the card says about this person.                                                                            |
| high-sparrow     | High Septon  | 60–73 | kept                          | Season 8 changes nothing the card says about this person.                                                                            |
| cersei-lannister | Queen mother | 60–73 | changed at 72 (`macCersei72`) | Retyped "Late queen", opening "Cersei, then queen mother": she dies. ("Queen mother" was already past from 60, when she is crowned.) |

## karl-tanner

| Card on      | Type                | Shown | Status | Reason                                                                                 |
| ------------ | ------------------- | ----- | ------ | -------------------------------------------------------------------------------------- |
| jeor-mormont | Late Lord Commander | 34–73 | kept   | Season 8 changes nothing the card says about this person.                              |
| jon-snow     | Killer              | 35–73 | kept   | "The bastard" is what Karl knows; kept as #2634 did on pages whose owner never learns. |
| jojen-reed   | Prisoner            | 35–73 | kept   | Season 8 changes nothing the card says about this person.                              |
| meera-reed   | Prisoner            | 35–73 | kept   | Season 8 changes nothing the card says about this person.                              |
| rast         | Fellow mutineer     | 35–73 | kept   | Season 8 changes nothing the card says about this person.                              |

## othell-yarwyck

| Card on        | Type            | Shown | Status                    | Reason                                                                                                                    |
| -------------- | --------------- | ----- | ------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| samwell-tarly  | Brother         | 51–73 | changed at 73 (`otSam73`) | Retyped "Former sworn brother": "Brother" means a brother of the Watch, which Sam leaves (#2703).                         |
| jon-snow       | Lord Commander  | 53–73 | kept                      | "Lord Commander" was untrue from 52, not season 8's doing; the text ties it to the stabbing. Left to the follow-up #2709. |
| alliser-thorne | Fellow mutineer | 53–73 | kept                      | Season 8 changes nothing the card says about this person.                                                                 |
| olly           | Fellow mutineer | 53–73 | kept                      | Season 8 changes nothing the card says about this person.                                                                 |

## yohn-royce

| Card on     | Type     | Shown | Status | Reason                                                    |
| ----------- | -------- | ----- | ------ | --------------------------------------------------------- |
| robin-arryn | Ward     | 54–73 | kept   | Season 8 changes nothing the card says about this person. |
| tormund     | Wildling | 60–73 | kept   | Season 8 changes nothing the card says about this person. |

## anya-waynwood

| Card on       | Type             | Shown | Status | Reason                                                                                                                                                          |
| ------------- | ---------------- | ----- | ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| petyr-baelish | Questioned       | 38–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                                       |
| sansa-stark   | Witness          | 38–73 | kept   | The person becomes Queen in the North at 73; the type and opener name the owner's own past scene with no living title or present state, so the card stays true. |
| lysa-arryn    | Late lady        | 38–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                                       |
| yohn-royce    | Lord of the Vale | 38–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                                       |

## drogon

| Card on            | Type          | Shown | Status | Reason                                                                                                                |
| ------------------ | ------------- | ----- | ------ | --------------------------------------------------------------------------------------------------------------------- |
| rhaegal            | Brood brother | 59–73 | kept   | Kin type; the person dies at 71, which the card does not contradict.                                                  |
| viserion           | Brood brother | 59–73 | kept   | Season 8 changes nothing the card says about this person.                                                             |
| daenerys-targaryen | Mother        | 60–73 | kept   | Kin type ("Mother"). "The mother of dragons" is her epithet, still true; the scene is told in the historical present. |

## mag-the-mighty

| Card on      | Type                      | Shown | Status | Reason                                                                                                                                                                                          |
| ------------ | ------------------------- | ----- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| mance-rayder | King                      | 40–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                                                                       |
| grenn        | Brother who held the gate | 40–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                                                                       |
| jon-snow     | Crow                      | 40–73 | kept   | The person has given up his crown by 68 and is sent back to the Watch at 73; the type and opener name the owner's own past scene with no living title or present state, so the card stays true. |

## three-eyed-crow

| Card on    | Type             | Shown | Status                          | Reason                                                                                                                                            |
| ---------- | ---------------- | ----- | ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| bran-stark | Pupil            | 55–73 | kept                            | The person becomes king at 73; the type and opener name the owner's own past scene with no living title or present state, so the card stays true. |
| night-king | Enemy            | 55–73 | changed at 70 (`tcNightKing70`) | Opens "He led the White Walkers": the Night King is destroyed.                                                                                    |
| meera-reed | Bran’s companion | 55–73 | kept                            | Season 8 changes nothing the card says about this person.                                                                                         |
| hodor      | Bran’s carrier   | 55–73 | kept                            | Season 8 changes nothing the card says about this person.                                                                                         |

## rhaegal

| Card on            | Type          | Shown | Status | Reason                                                                                                                                                        |
| ------------------ | ------------- | ----- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| tyrion-lannister   | Liberator     | 52–73 | kept   | The person becomes Hand of the King at 73; the type and opener name the owner's own past scene with no living title or present state, so the card stays true. |
| viserion           | Brood brother | 52–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                                     |
| drogon             | Brood brother | 59–73 | kept   | Kin type; the person carries Daenerys away at 73, which the card does not contradict.                                                                         |
| daenerys-targaryen | Mother        | 60–73 | kept   | Kin type ("Mother"); the scene is told in the historical present.                                                                                             |

## viserion

| Card on            | Type          | Shown | Status | Reason                                                                                                                                                        |
| ------------------ | ------------- | ----- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| tyrion-lannister   | Liberator     | 52–73 | kept   | The person becomes Hand of the King at 73; the type and opener name the owner's own past scene with no living title or present state, so the card stays true. |
| rhaegal            | Brood brother | 52–73 | kept   | Kin type; the person dies at 71, which the card does not contradict.                                                                                          |
| drogon             | Brood brother | 59–73 | kept   | Kin type; the person carries Daenerys away at 73, which the card does not contradict.                                                                         |
| daenerys-targaryen | Mother        | 60–73 | kept   | Kin type ("Mother"); the scene is told in the historical present.                                                                                             |

## denys-mallister

| Card on        | Type                  | Shown | Status | Reason                                                                     |
| -------------- | --------------------- | ----- | ------ | -------------------------------------------------------------------------- |
| alliser-thorne | Candidate             | 42–73 | kept   | Season 8 changes nothing the card says about this person.                  |
| aemon          | Maester               | 47–73 | kept   | Season 8 changes nothing the card says about this person.                  |
| jon-snow       | Former Lord Commander | 53–73 | kept   | "Former Lord Commander" stays true at 73, when Jon goes back to the Watch. |

## high-sparrow

| Card on          | Type     | Shown | Status | Reason                                                                                                                                    |
| ---------------- | -------- | ----- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------- |
| tommen-baratheon | King     | 56–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                 |
| loras-tyrell     | Penitent | 60–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                 |
| margaery-tyrell  | Queen    | 60–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                 |
| cersei-lannister | Accused  | 60–73 | kept   | The person dies at 72; the type and opener name the owner's own past scene with no living title or present state, so the card stays true. |
| lancel-lannister | Follower | 60–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                 |

## olly

| Card on        | Type            | Shown | Status | Reason                                                                                                                                                     |
| -------------- | --------------- | ----- | ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| janos-slynt    | Condemned       | 43–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                                  |
| samwell-tarly  | Jon’s friend    | 51–73 | kept   | The person becomes Grand Maester at 73; the type and opener name the owner's own past scene with no living title or present state, so the card stays true. |
| tormund        | Enemy           | 52–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                                  |
| jon-snow       | Lord Commander  | 53–73 | kept   | "Lord Commander" was untrue from 52, not season 8's doing; the text ties it to the stabbing. Left to the follow-up #2709.                                  |
| alliser-thorne | Fellow mutineer | 53–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                                  |

## doran-martell

| Card on            | Type                  | Shown | Status | Reason                                                    |
| ------------------ | --------------------- | ----- | ------ | --------------------------------------------------------- |
| ellaria-sand       | Killer                | 51–73 | kept   | Season 8 changes nothing the card says about this person. |
| areo-hotah         | Captain of his guards | 51–73 | kept   | Season 8 changes nothing the card says about this person. |
| trystane-martell   | Son                   | 51–73 | kept   | Season 8 changes nothing the card says about this person. |
| myrcella-baratheon | Son’s late betrothed  | 51–73 | kept   | Season 8 changes nothing the card says about this person. |

## obara-sand

| Card on          | Type              | Shown | Status | Reason                                                                                             |
| ---------------- | ----------------- | ----- | ------ | -------------------------------------------------------------------------------------------------- |
| trystane-martell | Cousin she kills  | 51–73 | kept   | Season 8 changes nothing the card says about this person.                                          |
| doran-martell    | Uncle             | 51–73 | kept   | Season 8 changes nothing the card says about this person.                                          |
| olenna-tyrell    | Ally              | 60–73 | kept   | Season 8 changes nothing the card says about this person.                                          |
| varys            | Ally              | 60–73 | kept   | "The former master of whisperers"; Obara's alliance ends with her own death (62), not in season 8. |
| ellaria-sand     | Father’s paramour | 60–73 | kept   | Season 8 changes nothing the card says about this person.                                          |

## hizdahr-zo-loraq

| Card on            | Type           | Shown | Status | Reason                                                                                                                                    |
| ------------------ | -------------- | ----- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------- |
| daenerys-targaryen | Betrothed      | 49–73 | kept   | "The queen he was to marry" is in the past tense.                                                                                         |
| daario-naharis     | Rival          | 49–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                 |
| barristan-selmy    | Queen’s knight | 49–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                 |
| rhaegal            | Dragon         | 49–73 | kept   | The person dies at 71; the type and opener name the owner's own past scene with no living title or present state, so the card stays true. |

## walda-frey

| Card on      | Type    | Shown | Status | Reason                                                    |
| ------------ | ------- | ----- | ------ | --------------------------------------------------------- |
| roose-bolton | Husband | 52–73 | kept   | Season 8 changes nothing the card says about this person. |
| ramsay-snow  | Stepson | 52–73 | kept   | Season 8 changes nothing the card says about this person. |
| wolkan       | Maester | 52–73 | kept   | Season 8 changes nothing the card says about this person. |

## areo-hotah

| Card on       | Type              | Shown | Status | Reason                                                    |
| ------------- | ----------------- | ----- | ------ | --------------------------------------------------------- |
| obara-sand    | Oberyn’s daughter | 49–73 | kept   | Season 8 changes nothing the card says about this person. |
| doran-martell | Prince            | 51–73 | kept   | Season 8 changes nothing the card says about this person. |
| ellaria-sand  | Prince’s killer   | 51–73 | kept   | Season 8 changes nothing the card says about this person. |

## trystane-martell

| Card on            | Type           | Shown | Status | Reason                                                    |
| ------------------ | -------------- | ----- | ------ | --------------------------------------------------------- |
| obara-sand         | Killer         | 51–73 | kept   | Season 8 changes nothing the card says about this person. |
| myrcella-baratheon | Late betrothed | 51–73 | kept   | Season 8 changes nothing the card says about this person. |
| doran-martell      | Father         | 51–73 | kept   | Season 8 changes nothing the card says about this person. |

## brusco

| Card on    | Type                     | Shown | Status | Reason                                                                                                                                          |
| ---------- | ------------------------ | ----- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| arya-stark | Girl at the brothel door | 51–73 | kept   | The person sails west at 73; the type and opener name the owner's own past scene with no living title or present state, so the card stays true. |

## unella

| Card on          | Type              | Shown | Status                       | Reason                                                                                                                                    |
| ---------------- | ----------------- | ----- | ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| cersei-lannister | Captor            | 60–73 | kept                         | The person dies at 72; the type and opener name the owner's own past scene with no living title or present state, so the card stays true. |
| gregor-clegane   | Torturer          | 60–73 | changed at 72 (`unGregor72`) | Opens "The giant knight who then guarded Cersei": both die. The type names the dungeon scene and stays.                                   |
| high-sparrow     | High Septon       | 60–73 | kept                         | Season 8 changes nothing the card says about this person.                                                                                 |
| margaery-tyrell  | Queen she watched | 60–73 | kept                         | Season 8 changes nothing the card says about this person.                                                                                 |

## moro

| Card on            | Type                   | Shown | Status | Reason                                                                                                                                    |
| ------------------ | ---------------------- | ----- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------- |
| daenerys-targaryen | Captive who burned him | 54–73 | kept   | The person dies at 73; the type and opener name the owner's own past scene with no living title or present state, so the card stays true. |

## wolkan

| Card on     | Type         | Shown | Status | Reason                                                    |
| ----------- | ------------ | ----- | ------ | --------------------------------------------------------- |
| ramsay-snow | Former liege | 59–73 | kept   | Season 8 changes nothing the card says about this person. |

## smalljon-umber

| Card on      | Type           | Shown | Status | Reason                                                                                         |
| ------------ | -------------- | ----- | ------ | ---------------------------------------------------------------------------------------------- |
| jon-snow     | Enemy          | 59–73 | kept   | "The bastard" is what the Smalljon knows; kept as #2634 did on pages whose owner never learns. |
| tormund      | Killer         | 59–73 | kept   | Season 8 changes nothing the card says about this person.                                      |
| ramsay-snow  | Ally           | 59–73 | kept   | Season 8 changes nothing the card says about this person.                                      |
| rickon-stark | Youngest Stark | 59–73 | kept   | Season 8 changes nothing the card says about this person.                                      |

## harald-karstark

| Card on          | Type          | Shown | Status | Reason                                                                                   |
| ---------------- | ------------- | ----- | ------ | ---------------------------------------------------------------------------------------- |
| rickard-karstark | Father        | 53–73 | kept   | Season 8 changes nothing the card says about this person.                                |
| ramsay-snow      | Former liege  | 59–73 | kept   | Season 8 changes nothing the card says about this person.                                |
| jon-snow         | Enemy         | 59–73 | kept   | "The bastard" is what Harald knows; kept as #2634 did on pages whose owner never learns. |
| smalljon-umber   | Northern lord | 59–73 | kept   | Season 8 changes nothing the card says about this person.                                |

## aeron-greyjoy

| Card on       | Type         | Shown | Status                       | Reason                                                    |
| ------------- | ------------ | ----- | ---------------------------- | --------------------------------------------------------- |
| euron-greyjoy | King         | 55–73 | changed at 72 (`aerEuron72`) | Retyped "Late king": Euron dies.                          |
| asha-greyjoy  | Niece        | 55–73 | kept                         | Season 8 changes nothing the card says about this person. |
| theon-greyjoy | Nephew       | 55–73 | kept                         | Kin type ("Nephew").                                      |
| balon-greyjoy | Late brother | 55–73 | kept                         | Season 8 changes nothing the card says about this person. |

## lady-crane

| Card on    | Type               | Shown | Status | Reason                                                                                                                                          |
| ---------- | ------------------ | ----- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| arya-stark | Girl she sheltered | 58–73 | kept   | The person sails west at 73; the type and opener name the owner's own past scene with no living title or present state, so the card stays true. |

## night-king

| Card on         | Type           | Shown | Status           | Reason                                                                         |
| --------------- | -------------- | ----- | ---------------- | ------------------------------------------------------------------------------ |
| bran-stark      | Marked boy     | 55–69 | already replaced | Replaced at 70 by a season-8 snapshot already on main (#2634 or a cast group). |
| three-eyed-crow | Enemy          | 55–69 | already replaced | Replaced at 70 by a season-8 snapshot already on main (#2634 or a cast group). |
| meera-reed      | Enemy          | 55–69 | already replaced | Replaced at 70 by a season-8 snapshot already on main (#2634 or a cast group). |
| hodor           | Bran’s carrier | 55–69 | already replaced | Replaced at 70 by a season-8 snapshot already on main (#2634 or a cast group). |

## randyll-tarly

| Card on       | Type | Shown | Status | Reason                                                                                |
| ------------- | ---- | ----- | ------ | ------------------------------------------------------------------------------------- |
| samwell-tarly | Son  | 56–73 | kept   | Kin type; the person becomes Grand Maester at 73, which the card does not contradict. |

## robett-glover

| Card on    | Type      | Shown | Status | Reason                                                    |
| ---------- | --------- | ----- | ------ | --------------------------------------------------------- |
| robb-stark | Late king | 57–73 | kept   | Season 8 changes nothing the card says about this person. |

## lyanna-mormont

| Card on        | Type          | Shown | Status           | Reason                                                                         |
| -------------- | ------------- | ----- | ---------------- | ------------------------------------------------------------------------------ |
| davos-seaworth | Envoy         | 57–68 | already replaced | Replaced at 69 by a season-8 snapshot already on main (#2634 or a cast group). |
| maege-mormont  | Mother        | 57–73 | kept             | Season 8 changes nothing the card says about this person.                      |
| wyman-manderly | Northern lord | 60–69 | already replaced | Replaced at 70 by a season-8 snapshot already on main (#2634 or a cast group). |

## wyman-manderly

| Card on        | Type              | Shown | Status                       | Reason                                                                              |
| -------------- | ----------------- | ----- | ---------------------------- | ----------------------------------------------------------------------------------- |
| jon-snow       | King in the North | 60–73 | changed at 68 (`wmJon68`)    | Retyped "Former King in the North": Jon has given up his crown.                     |
| lyanna-mormont | Accuser           | 60–73 | changed at 70 (`wmLyanna70`) | Opens "Lyanna Mormont, then the young lady of Bear Island": she dies in the battle. |
| robb-stark     | Young Wolf        | 60–73 | kept                         | Season 8 changes nothing the card says about this person.                           |

## lothar-frey

| Card on       | Type         | Shown | Status | Reason                                                                                                                                          |
| ------------- | ------------ | ----- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| walder-frey   | Late father  | 60–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                       |
| walder-rivers | Late brother | 60–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                       |
| arya-stark    | Killer       | 60–73 | kept   | The person sails west at 73; the type and opener name the owner's own past scene with no living title or present state, so the card stays true. |

## walder-rivers

| Card on     | Type         | Shown | Status | Reason                                                                                                                                          |
| ----------- | ------------ | ----- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| walder-frey | Late father  | 60–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                       |
| lothar-frey | Late brother | 60–73 | kept   | Season 8 changes nothing the card says about this person.                                                                                       |
| arya-stark  | Killer       | 60–73 | kept   | The person sails west at 73; the type and opener name the owner's own past scene with no living title or present state, so the card stays true. |
