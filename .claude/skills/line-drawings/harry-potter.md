# Harry Potter drawings

What Harry Potter adds to the [line-drawings](SKILL.md) rules. Its drawings are
`DRAWINGS` in `src/data/series/harry-potter/art/index.ts`, spread from
`characters.ts`, `places.ts`, `houses.ts`, `chamber-of-secrets.ts`,
`wizarding-world.ts`, `hogwarts-staff.ts`, `hogwarts-places.ts`,
`students.ts`, `creatures.ts`, `azkaban-wizarding-world.ts`,
`azkaban-hogwarts.ts`, `azkaban-creatures.ts`, `goblet-world-cup.ts`,
`goblet-ministry.ts`, `goblet-hogwarts.ts`, `goblet-tournament.ts`,
`goblet-last.ts`, `phoenix-order.ts`, `phoenix-portraits.ts`,
`phoenix-ministry.ts`, `phoenix-hogwarts.ts` and `phoenix-last.ts` beside it. Render them with
`npm run art:sheet -- --series harry-potter <id>`.

## The books are the reference

Three media tell the story and each looks different, so a drawing follows what
the books describe (#2576). No costume, prop or set of the films or of the show
is copied. A comment above each drawing names the object and its chapter.

- **The object is from the record's own chapter, or tells nothing more.** A few
  are ahead of their record and give away no plot: Harry's glasses, Petunia's
  scissors, Dudley's presents and the green flash over the ruined house
  (chapter 2 objects, chapter 1 records), the first story
  heading's letter (chapter 3), Lockhart's quill (chapter 27), the front of King's Cross (chapter 6), Neville's Remembrall
  (chapter 9), Fred's bat (chapter 11), Filch's chains (chapter 15), James's glasses (chapter 12), Charlie's Snitch (chapter 9), Bill's work in Egypt (chapter 29), Fudge's hat (chapter 31), Lily's wand (chapter 5), Mrs Mason's letter (chapter 19), Lucius Malfoy's parchment (chapter 21), Madam Pomfrey's cold cure (chapter 25), Madam Hooch's whistle (chapter 9), McGonagall's office from inside (chapter 35), the hospital wing's bed (chapter 17), Professor Sprout's hat (chapter 23), Lee Jordan's megaphone (chapter 11), Seamus's feather and Wood's crate (chapter 10), Justin's earmuffs (chapter 23), Millicent Bulstrode's jaw (chapter 28), Colin's camera (chapter 24), Dean's poster (chapter 9), Penelope's curls (chapter 29), Errol's letter (chapter 21), Aunt Marge's postcard (chapter 3), Hogsmeade's snow and Honeydukes' barrel (chapter 45), the Three Broomsticks' tankards (chapter 45), Zonko's teacup and the Shrieking Shack's boards (chapter 49), the Goblet (chapter 73), Viktor Krum's profile (chapter 65), Barty Crouch's moustache (chapter 64), Rita Skeeter's spectacles (chapter 75), Boris's gloves (chapter 82), the Weird Sisters' robes (chapter 80), Madame Maxime's opals (chapter 72), Durmstrang's four floors (chapter 80), the looks of both Lestranges (chapter 87), Little Whinging's swings and Malcolm's bicycle (chapter 95), Umbridge's cardigan (chapter 105), St Mungo's emblem (chapter 116), Griselda Marchbanks's lined face (chapter 125), Dedalus Diggle's hat (chapter 2), the looks of Kreacher, Phineas Nigellus, Andromeda and Ted Tonks, Regulus Black, Rufus Scrimgeour and Amelia Bones, and each
  house's animal.
- **No pets for people** (requester's rule, #2691). A person is their own
  features or an object, never their animal. The exception is an Animagus,
  drawn as the animal they turn into, and only from the chapter that reveals it: Professor McGonagall's cat. A creature
  with its own record is drawn as itself, and an animal may show its jaws: the Basilisk's
  fangs and Fang's tongue. The carved snakes keep their emerald eyes, which
  are the stones the book sets in them.
- **No lettering, but for one seal.** The H on Hogwarts' seal is the school's
  emblem. Percy's badge has a star in place of its letter.
- **One drawing serves three media.** Leave out an object one of them
  contradicts: Percy has his badge and not his glasses, which the films drop. A person's own
  features follow the books, even where an actor differs: Ron's freckles and
  long nose.
- **A secret is a stage.** Quirrell's turban, on from chapter 7, comes off at chapter 17 and film 1,
  with `untold: 'episode'` until the show tells it. Gryffindor's
  sword waits for chapter 35, Slytherin's statue for 34 and the open bathroom for 33. The Chamber has two stages, at 33 and 34, and keeps the book's pillars where the film has snakes' heads; Fawkes, Tom Riddle and the Basilisk one each, at 34.

## Houses

Each house is its animal on the same banner (`BANNER`), so the four read as a
set. The accent is on the animal, never on the banner.

## Compare the leads

Run `npm run art:sheet -- --series harry-potter harry-potter ron-weasley hermione-granger albus-dumbledore rubeus-hagrid`.
At 56 px, Harry's round glasses and Dumbledore's half-moon ones should read as
different faces.
