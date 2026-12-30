# Harry Potter drawings

What Harry Potter adds to the [line-drawings](SKILL.md) rules. Its drawings are
`DRAWINGS` in `src/data/series/harry-potter/art/index.ts`, spread from
`characters.ts`, `places.ts` and `houses.ts` beside it. Render them with
`npm run art:sheet -- --series harry-potter <id>`.

## The books are the reference

Three media tell the story and each looks different, so a drawing follows what
the books describe (#2576). No costume, prop or set of the films or of the show
is copied. A comment above each drawing names the object and its chapter.

- **The object is from the record's own chapter, or tells nothing more.** Fred is
  the trunk he lifts at the station, not the bat he plays with three chapters
  later. Three records of chapter 1 are drawn by a plain object of chapter 2 that
  gives away no plot: Harry's glasses, Petunia's scissors and Dudley's presents.
- **A secret is a stage.** Quirrell's turban, on from chapter 7, comes off at chapter 17 and film 1,
  with `untold: 'episode'` until the show tells it.

## Houses

Each house is its animal on the same banner (`BANNER`), so the four read as a
set. The accent is on the animal, never on the banner.

## Compare the leads

Run `npm run art:sheet -- --series harry-potter harry-potter ron-weasley hermione-granger albus-dumbledore rubeus-hagrid`.
At 56 px, Harry's round glasses and Dumbledore's half-moon ones should read as
different faces.
