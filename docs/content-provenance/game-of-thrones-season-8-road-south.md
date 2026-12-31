# Game of Thrones, season 8 characters: the road south and the fall

Research for #2651, the fourth cast group of the eighth stage (#2631, #2636):
HBO season 8, episodes 68–73. The books do not reach it. The group is the road
south and the fall, episodes 71 and 72: Rhaegal, Missandei, Varys and Jaime's
return.

- **Gates.** A character opens at the first explicit naming signal: the name
  said aloud, in a line someone speaks or in reported speech, or shown in a
  caption (`filing-records` §2, owner, 2026-11-26, #1145). Narration and the
  credits never count. Each gate cites its naming scene (#1425). A name only a
  transcript or the subtitles give stays pending (#2631).
- **Scope.** New characters first named at 71 or 72 in this group's scenes. A
  character filed already gets no new record here; its deaths and other season-8
  steps are #2633's.
- **Show only.** Every record filed here is `source: 'episode'`, with chapter
  344 only to order it (#852, #2631).
- **Not viewed.** The episodes were not viewed. Facts come from the Game of
  Thrones Wiki's pages for "The Last of the Starks" (71) and "The Bells" (72):
  their synopses, Firsts, Deaths, Cast, Quotes and Behind the scenes, and each
  one's Appearances subpage, with the Appearances subpages of "The Long Night"
  (70) and "The Iron Throne" (73). Its Martha, Varys, Missandei, Rhaegal, Little
  birds, Battle at Dragonstone, Willa (The Last of the Starks), Sarra and
  Winterfell girl pages were read too. All were read through its API and pinned
  in `sources.json`. Italian Wikipedia's season-8 episode list was read for the
  Italian name. Each record's and each pending candidate's open points are under
  `unverified` in `game-of-thrones.json`.

## The split with King's Landing (#2647)

The two groups share episodes 71 and 72, so they split them by scene. King's
Landing's research is in
`docs/content-provenance/game-of-thrones-season-8-kings-landing.md`.

| Episode | Scene                                                                | Group                       |
| ------- | -------------------------------------------------------------------- | --------------------------- |
| 71      | The pyres, the feast and the nights after it at Winterfell           | the road south (this group) |
| 71      | The war council, the godswood, the winter town inn, the departures   | the road south              |
| 71      | "Approaching Dragonstone": the fleet, Rhaegal, Missandei taken       | the road south              |
| 71      | "After the ambush" in the Red Keep: Cersei, Euron, Qyburn, Missandei | King's Landing              |
| 71      | "After the ambush" on Dragonstone, Varys's raven, Jaime riding south | the road south              |
| 71      | "At the gates of King's Landing": the parley and Missandei's death   | the road south              |
| 72      | "On Dragonstone": Martha, Jon, Varys's arrest and death, the orders  | the road south              |
| 72      | The camp before the city: Tyrion frees Jaime from his tent           | the road south              |
| 72      | The Iron Fleet, the gates, the city's burning, the Red Keep          | King's Landing              |

Counts: 1 filed, 2 pending, the rest omitted, returning or other groups'.

Leads: `LEADS_BY_SEASON['season-8']` gets this group's two, Varys and Missandei,
each a returning character. Missandei is waived in `coverage.json`'s
`leadsNamed` (`ruling:#2075`); a chapter-344 story already names Varys. Jaime,
whose return the group tells, is the Winterfell group's lead. The other groups'
leads were added by King's Landing's PR (#2669).

## Filed

- **Martha** (`martha`, show only). Gate **72**, "The Bells": on Dragonstone
  Varys asks her "What have I told you, Martha?" (her page's Dialogue line,
  cited to the episode). The synopsis has her report to Varys in narration only.
  She is first seen, unnamed, in the crypts of Winterfell in "The Long Night"
  (70), where she hides with Varys behind Lyanna Stark's statue: a floor, which
  the Long Night group handed over (#2643). The books have no Martha. Status
  alive, affiliation "Formerly of Varys's little birds", role "Former spy for
  Varys", all at 72: Varys dies at her gate, so both take the archive's "former"
  form, as Loras's and Brienne's do for Renly. The little birds are kept over
  House Stark, as the only allegiance a page tells as story. Her log tells, in
  the past tense, her report that Daenerys has not eaten, Varys's answer that
  they will try again at supper, and her word that the guards are on alert, in
  that order. Her page has Varys say "tomorrow"; the synopsis and Behind the
  scenes have "supper", which the log follows. The wiki reads the exchange as an
  attempt to poison Daenerys; no line read says so, so the texts do not.
  Italian: the name is kept, as Italian Wikipedia's season-8 episode list writes
  it. #2652 draws her as Varys's songbird on a winter branch, and her
  relationships are under Relationships below (#2653).

## Relationships (#2653)

Martha gets one snapshot, `source: 'episode'` at chapter 344, in
`season-8.relationships.ts`:

| Snapshot                          | Cards                                                       |
| --------------------------------- | ----------------------------------------------------------- |
| Martha, 72, "The Bells", her gate | Varys (Man she spied for), Daenerys (Woman she reported on) |

The road south's row of `STAGE_8_GROUPS` lists her, and
`thronesSeason8NewcomersRelationships.test.ts` checks each card, in both
locales, closed at 71 and open at 72, with its type, kept off the books' pages,
and unchanged to the end of the show.

- **Martha's Varys card** tells the crypts of "The Long Night" (70), where she
  hides with Varys (her page), and her report on Dragonstone at 72: Daenerys has
  not eaten in days, Varys says they will try again at supper and sends her back
  to the kitchen (the episode's "On Dragonstone"). She is unnamed at 70, so the
  card opens at her gate. Varys dies at 72, so the card tells it as done and
  gives him no title. The wiki's reading of a poisoning is no line read, so the
  card does not say it.
- **Martha's Daenerys card** tells the same report, and her word that Daenerys's
  soldiers are always on alert. Daenerys dies at 73, so the card gives her no
  title.

Left out:

- **Jon** on Martha's page: Varys hears of his arrival as she leaves, and no
  page read ties them.
- **Lyanna Stark**, whose statue Martha hides behind: a statue, not a meeting.
- **Returning characters' cards on Martha** (Varys's, Daenerys's): #2654's.

## Pending

Each keeps its research in `game-of-thrones.json` with `pending: true`. If a
line of 71 to 73 is found that says the name, the character is filed at that
episode, show only.

- **Willa** (`willa`, "The Last of the Starks", 71, the episode's Firsts). The
  serving girl who takes Tormund out of the great hall at the feast. The
  synopsis calls the women "Northern serving girls", the line her page quotes
  does not say her name, and the credits are its only source.
- **Sarra** (`sarra`, 71, the episode's Firsts). The woman who sits with Sandor
  Clegane at the feast, is turned away, and leaves with Podrick Payne. The
  synopsis calls her "another serving girl", the exchange her page quotes does
  not say her name, and the credits are its only source.

Both follow the stage's rule for one-scene newcomers named only in the credits
(Fergus, #2639; Craya, Dirah and Nora, #2647).

## Returning, for #2633

Filed already, so no new record here. Their season-8 steps are #2633's.

- **Rhaegal** dies at sea off Dragonstone in 71 (the episode's Deaths).
- **Missandei** is taken in the ambush and dies at the gates of King's Landing
  in 71 (the episode's Deaths).
- **Varys** sends a raven to Winterfell in 71, writes letters about Jon, is
  arrested and dies on Dragonstone in 72 (the episode's Deaths).
- **Jaime** leaves Winterfell in 71, is caught at the lines before the city and
  freed by Tyrion in 72. His death in the Red Keep is King's Landing's scene.
- The others the group's scenes show: Daenerys, Drogon, Tyrion, Jon, Grey Worm,
  Sansa, Arya, Bran, Brienne, Podrick, Tormund, Sandor Clegane, Davos, Gendry,
  Samwell, Gilly, Bronn, Yohn Royce, Wolkan, Ghost, Euron, Cersei, Qyburn and
  Gregor Clegane, and the corpses of the pyres (Jorah, Theon, Lyanna Mormont,
  Beric, Edd, Qhono).

## Omitted

- **Descriptors and collectives:** the Winterfell girl Podrick leaves the feast
  with (her page is titled by a description, and she is unnamed), the wildlings
  of the feast (credited as Wildling 1 and 2), the Knight of the Vale, the torch
  bearer, the Unsullied who arrest Varys and guard Jaime's tent, the Northern
  sentry of 72's credits (no page), the Iron Fleet's crews and the Golden
  Company men aboard them, and the Dothraki and Northmen of the march south.
- **Aberdolf Strongbeard** (71 and 72, uncredited). Never named on screen
  (#2561, #2639).
- **Only mentioned:** Tysha, Alton Lannister, Lann the Clever, Daeron II and his
  nephew, the Prince of Dorne, Yara Greyjoy, Ramsay Bolton, Petyr Baelish and
  the rest of the histories in 71's synopsis and Quotes; Sam and Gilly's unborn
  child, and Jaime and Cersei's. Each is filed already or only spoken of.

## Other groups

- **King's Landing** (#2647): the Red Keep in 71, and the city in 72, with Nora
  and her daughter, Alanna, the Queensguard, Harry Strickland and Eddie (see its
  inventory).
- **The aftermath** (#2655): episode 73.
