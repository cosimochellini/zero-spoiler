# Harry Potter, first story: research notes

Research for #2576: the main cast, the places and the four houses of book 1,
film 1 and episodes 1 and 2 of the HBO show. Read through the MediaWiki APIs of
the Harry Potter Wiki on Fandom, for the three media, and of Italian Wikipedia,
for the Italian names. No text is copied from them. The revisions read are
pinned in `sources.json` under `hp-en-`.

- **Gates.** A record opens at the first place where a character says its name,
  or where it is printed for the reader to see, in each medium; a film's credits
  count. A narrator's mention does not count.
- **Films** count whole: film 1 opens all it tells at once.
- **The show** has aired two episodes. A record or a step it has not told is
  marked `untold: 'episode'`, and no episode reader is sent it. Its episode
  number, 8, is the season's last and only orders it.
- **Where a page leaves a point open**, the later number is filed.
- **Not viewed.** The episodes and the film were not viewed, and the book was
  not opened. The book gates come from the wiki's chapter summaries and from
  knowledge of the text. `harry-potter.json` lists each open point under
  `unverified`, for a hand check.
- **Checked again** on 2026-12-31 for #2693, against the book lines the Harry
  Potter Wiki quotes and the first film's dialogue on English Wikiquote
  (revisions 4011107, the film, and 4072622, the book). Of 111 open points, 47
  are settled and the requester decided 4, all listed in "Points settled". The
  other 60 stay in `harry-potter.json`.
- **Italian names** follow the dub of the films (requester's choice, #2576). The
  show's Italian dub uses other names for some of the cast. Peeves is not in the
  films, so he has the books' name.

## Records

| Record                                                                                            | Kind      | Chapter | Episode      | Film     | Where it is named                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------- | --------- | ------- | ------------ | -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Albus Dumbledore / Albus Silente (`albus-dumbledore`)                                             | character | 1       | 1            | 1        | Books: McGonagall says his name in Privet Drive. Show: the same night.                                                                                               |
| Minerva McGonagall / Minerva McGranitt (`minerva-mcgonagall`)                                     | character | 1       | 1            | 1        | Books: Dumbledore greets the cat as Professor McGonagall. Show: the same night.                                                                                      |
| Rubeus Hagrid / Rubeus Hagrid (`rubeus-hagrid`)                                                   | character | 1       | 1            | 1        | Books: Dumbledore says his name as he lands. Show: the same night.                                                                                                   |
| Harry Potter / Harry Potter (`harry-potter`)                                                      | character | 1       | 1            | 1        | Books: a man in the street says the Potters and their son, Harry. Show: Petunia says his name to Vernon.                                                             |
| Lord Voldemort / Lord Voldemort (`lord-voldemort`)                                                | character | 1       | 1            | 1        | Books: Dumbledore says his name. Show: McGonagall and Dumbledore talk about his fall.                                                                                |
| Petunia Dursley / Petunia Dursley (`petunia-dursley`)                                             | character | 1       | 1            | 1        | Books: her husband says her name when he asks about her sister. Show: the same evening.                                                                              |
| Dudley Dursley / Dudley Dursley (`dudley-dursley`)                                                | character | 1       | 1            | 1        | Books: his father says his name on the first evening. Show: his parents teach him to talk.                                                                           |
| Vernon Dursley / Vernon Dursley (`vernon-dursley`)                                                | character | 2       | 1            | 1        | Books: Petunia calls him by name when Mrs Figg breaks her leg. Show: at home with Petunia and Dudley.                                                                |
| Ollivander / Olivander (`ollivander`)                                                             | character | 5       | 2            | 1        | Books: his name is on the sign of his shop. Show: Harry buys his wand.                                                                                               |
| Quirrell / Raptor (`quirrell`)                                                                    | character | 5       | 2            | 1        | Books: Hagrid introduces him in the Leaky Cauldron. Show: Harry meets him in Diagon Alley in episode 2, and no source read says who names him.                       |
| Ron Weasley / Ron Weasley (`ron-weasley`)                                                         | character | 6       | 2            | 1        | Books: he gives his name on the train. Show: he meets Harry on the train; no source read says he is named at breakfast in episode 1.                                 |
| Hermione Granger / Hermione Granger (`hermione-granger`)                                          | character | 6       | 2            | 1        | Books: she gives her name on the train. Show: she boards the same train; no source read says she is named in the visit to her parents in episode 1.                  |
| Neville Longbottom / Neville Paciock (`neville-longbottom`)                                       | character | 6       | 2            | 1        | Books: his grandmother says his name on the platform. Show: he looks for his toad on the train.                                                                      |
| Draco Malfoy / Draco Malfoy (`draco-malfoy`)                                                      | character | 6       | 2            | 1        | Books: he gives his name on the train. Show: his father says it on the platform.                                                                                     |
| Crabbe / Tiger (`crabbe`)                                                                         | character | 6       | 2            | 1        | Books: Draco introduces him on the train. Show: with Draco on the train.                                                                                             |
| Goyle / Goyle (`goyle`)                                                                           | character | 6       | 2            | 1        | Books: Draco introduces him on the train. Show: Draco calls him on the platform.                                                                                     |
| Percy Weasley / Percy Weasley (`percy-weasley`)                                                   | character | 6       | 2            | 1        | Books: Ron names him on the train, among his older brothers. Show: he leads the first-years in episode 2; no source read says he is named at breakfast in episode 1. |
| Fred Weasley / Fred Weasley (`fred-weasley`)                                                      | character | 6       | 2            | 1        | Books: his mother calls him at the barrier. Show: in the cast of episode 2; no source read says he is named at breakfast in episode 1.                               |
| George Weasley / George Weasley (`george-weasley`)                                                | character | 6       | 2            | 1        | Books: Fred jokes at the barrier that he is George. Show: in the cast of episode 2; no source read says he is named at breakfast in episode 1.                       |
| Ginny Weasley / Ginny Weasley (`ginny-weasley`)                                                   | character | 6       | 2            | 1        | Books: her mother says her name on the platform. Show: with her mother at the station.                                                                               |
| Severus Snape / Severus Piton (`severus-snape`)                                                   | character | 7       | 2            | 1        | Books: Percy names him at the feast; his first name is first found at chapter 13. Show: Ron says it at the feast.                                                    |
| Filch / Gazza (`filch`)                                                                           | character | 7       | not told yet | 1        | Books: Dumbledore names him at the feast. Films: the caretaker of the first film. Show: seen at the feast in episode 2, not named by any source read.                |
| Peeves / Pix (`peeves`)                                                                           | character | 7       | not told yet | not told | Books: the ghosts say his name before the Sorting. Films: cut from the first one. Show: the wiki lists a mention in episode 2, which no page read describes.         |
| Flitwick / Vitious (`flitwick`)                                                                   | character | 9       | not told yet | 1        | Books: McGonagall says his name at his classroom door. Films: the teacher of the feather lesson. Show: seen at the feast in episode 2, not named by any source read. |
| Firenze / Fiorenzo (`firenze`)                                                                    | character | 15      | not told yet | 1        | Books: another centaur says his name. Films: Hagrid greets him. Show: not in episodes 1 and 2.                                                                       |
| Slytherin / Serpeverde (`slytherin`)                                                              | faction   | 5       | 2            | 1        | Books and show: Draco names it in the robe shop.                                                                                                                     |
| Hufflepuff / Tassorosso (`hufflepuff`)                                                            | faction   | 5       | 2            | 1        | Books and show: Draco names it in the robe shop.                                                                                                                     |
| Gryffindor / Grifondoro (`gryffindor`)                                                            | faction   | 6       | 2            | 1        | Books: Ron and Hermione name it on the train. Show: Draco names it in the robe shop.                                                                                 |
| Ravenclaw / Corvonero (`ravenclaw`)                                                               | faction   | 6       | 2            | 1        | Books: Hermione names it on the train. Show: Draco names it in the robe shop.                                                                                        |
| Privet Drive / Privet Drive (`privet-drive`)                                                      | place     | 3       | 1            | 1        | Books: printed on the letters. Show: the Dursleys’ address, where Harry’s letter comes.                                                                              |
| Hogwarts / Hogwarts (`hogwarts`)                                                                  | place     | 4       | 1            | 1        | Books: Hagrid names it in the hut. Show: Hermione’s parents are told about it, and Harry gets his letter.                                                            |
| Diagon Alley / Diagon Alley (`diagon-alley`)                                                      | place     | 5       | 2            | 1        | Books: Hagrid welcomes Harry to it. Show: he reaches it at the end of episode 1; its shops are episode 2’s.                                                          |
| Leaky Cauldron / Paiolo Magico (`leaky-cauldron`)                                                 | place     | 5       | 2            | 1        | Books: Hagrid names it at the door. Show: visited in episode 1, where no source read gives its name.                                                                 |
| Gringotts / Gringott (`gringotts`)                                                                | place     | 5       | 2            | 1        | Books: Hagrid names it in the hut, before they leave for London. Show: Harry and Hagrid visit it.                                                                    |
| King’s Cross / King’s Cross (`kings-cross`)                                                       | place     | 5       | 2            | 1        | Books: Hagrid names it when he gives Harry the ticket. Show: Vernon drives him there.                                                                                |
| Platform Nine and Three-Quarters / Binario Nove e Tre Quarti (`platform-nine-and-three-quarters`) | place     | 6       | 2            | 1        | Books: it is on the ticket, and Harry tells Vernon. Show: Harry tells Vernon.                                                                                        |
| Great Hall / Sala Grande (`great-hall`)                                                           | place     | 7       | 2            | 1        | Books: McGonagall names it before the Sorting. Show: the Sorting of episode 2.                                                                                       |
| Third-floor corridor / Corridoio del terzo piano (`third-floor-corridor`)                         | place     | 7       | not told yet | 1        | Books: Dumbledore forbids it at the feast. Films: the same speech. Show: not in episodes 1 and 2.                                                                    |
| Forbidden Forest / Foresta Proibita (`forbidden-forest`)                                          | place     | 15      | not told yet | 1        | Books: the forest is mentioned from chapter 7, and its name is safe from its own chapter. Films: the detention. Show: not in episodes 1 and 2.                       |

## Dated steps

Each step is filed at a chapter and an episode, and at film 1 unless a film does
not tell it.

- **Students' houses.** Chapter 7 and episode 2, the Sorting. Percy, Fred and
  George are in Gryffindor from their own gates.
- **Harry.** First-year at Hogwarts at chapter 7 and episode 2. Gryffindor
  Seeker at chapter 9, which the show has not told.
- **Dumbledore, McGonagall and Hagrid.** Their posts at Hogwarts at chapter 4,
  where the letter and Hagrid tell them, and at episode 2. McGonagall belongs to
  the school from episode 1, when she brings Hermione’s invitation.
- **Snape.** Potions teacher at chapter 7, and what he did for Harry at
  chapter 17. The show has told neither, and calls him a teacher in episode 2.
- **Hogwarts and the third-floor corridor.** Drawn first by what their gate
  tells. The castle comes at chapter 6 and episode 2, the locked door at chapter
  9, which the show has not told.
- **Voldemort.** Status unknown at the gate, alive at chapter 15, which the show
  has not told.
- **Quirrell.** His subject at chapter 5, which the show’s pages do not say:
  they call him a teacher at the feast of episode 2. Whom he serves, and his
  death, at chapter 17, which the show has not told. His drawing changes at the
  same point. In the books he wears the turban from chapter 7: the wiki’s book
  page has it in chapter 5, its page on the show first at the feast, and the
  later one is kept.

- **Flitwick.** A teacher at chapter 9 and film 1. His subject is the books’
  alone: the first film shows the lesson and does not say its name.

A text with no date is read in all three media, so it says only what each of
them tells, and what still holds at the end of the first film.

## Points settled

The book was still not opened, and the film and the episodes were not viewed.
The evidence is what the wikis hold: quoted lines, chapter summaries, Wikiquote
for the film, and the pages on the episodes and on how they differ from the
book. Each record in `harry-potter.json` lists its pages.

- **Book gates.** For 33 of the 39 records the wiki quotes, or its summary of
  the gate's chapter tells, the scene that names them. Still open: Petunia,
  Vernon, Filch, Flitwick, Gryffindor and Ravenclaw.
  - Chapter 1: McGonagall says Dumbledore's name, he greets her as Professor
    McGonagall and says Voldemort's and Hagrid's, and Vernon says Dudley's.
  - Chapters 3 to 5: the address on the letters, Hagrid's words in the hut,
    Gringotts among them, and his lines in London. Draco names Slytherin and
    Hufflepuff. Ollivander’s name is on the sign over his door.
  - Chapter 6: the family's lines on the platform, the introductions on the
    train, and Ron on his older brothers, a talk the chapter's summary puts
    there.
  - Chapters 7 to 15: McGonagall's welcome, Dumbledore's notices, the ghosts on
    Peeves, and Bane's words to Firenze. The forest is named from chapter 7, so
    chapter 15 is not early.
- **Voldemort alive.** Firenze leads Harry to it, chapter 15 and the first film.
- **Quirrell's turban.** Chapter 7. The wiki's page on how the show differs from
  the book has it first at the feast, and its film page only after the theft at
  Gringotts, against its summary of chapter 5.
- **Quirrell's death.** The film shows it. In chapter 17 Dumbledore tells Harry
  that Voldemort left him to die.
- **The Remembrall.** Glass with smoke inside, chapter 9.
- **The first film.** Petunia says she always knew and calls her sister a freak.
  Dudley sees the snake move and shoves Harry aside. Hermione hears Ron call her
  a nightmare. Ron says that Fred and George are on the team, as Beaters.
- **The show.** Petunia says Harry's name to Vernon in episode 1. The list of
  what appears in episode 2 has the enchanted ceiling.
- **First names.** Four records open with a first name or a surname the books
  give later: Rubeus and Minerva (chapter 4, filed at 1), Longbottom (filed at
  6, not in the lines quoted from that chapter) and Severus (chapter 13, filed
  at 7). A record's name has no date. The requester decided to leave them as
  they are (#2693): the names tell nothing about the plot.

## Left out

- Molly Weasley: no character says her first name in the first book.
- Dean Thomas, Seamus Finnigan, Oliver Wood, Rolanda Hooch, Nearly Headless Nick
  and Griphook: outside the main cast.
- Fluffy, Nicolas Flamel and Hedwig: no kind of record files them yet, or they
  tell too much of the plot by being listed.
- James and Lily Potter and Lucius Malfoy: left for the story that tells them.
