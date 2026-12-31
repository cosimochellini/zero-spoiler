import type { PlaceDossier } from '~/data/types'

import type { ThronesSaga, ThronesVocabulary } from './saga'

/**
 * Season 8 of the show: the eighth and last stage (#2631), episodes 68 to
 * 73. Like season 7 it is past the books, so every record and step it files
 * is the show's alone (`source: 'episode'`), and its chapter, 344, the
 * books' last site chapter, only orders it (#852). It gets no chronicles
 * (owner, 2026-12-16, #2075), so it has no `season-8.chronicle.ts`. No
 * records filed yet; each cast group's filing child (#2636) adds its new
 * characters here. A character an earlier season filed keeps its dossier
 * and its new dated steps in the module that filed it.
 *
 * The heading opens with the season's first record, at episode 68, the
 * season's first in the show's table, so its summary names only the season,
 * as the earlier seasons' do. Its `visual.art` names the season's own
 * drawing in `../art/seasons.ts`, which the home page's frame draws (#1601);
 * the archive keeps it out until the season files its first record. Every
 * record is the show's, so the heading is too: a book reader never meets
 * it, and chapter 344 stays season 6's.
 *
 * The child that files the season's first record also (#2632):
 * - adds season 8 to `SEASONS` (73, no chapter) and `OPENINGS` (68 and 344)
 *   in `src/server/archive/thronesSeasonHeadings.test.ts`, and drops that
 *   file's "before its first record" block;
 * - adds season 8 to `arcs.test.ts`, `seasonPages.test.ts` and
 *   `seasonTiles.test.ts` in `src/server/archive`;
 * - adds 8 to the seasons `src/server/seo/sitemap.test.ts` pins;
 * - drops `season-8` from the `unfiled Game of Thrones seasons` test in
 *   `src/data/series/index.test.ts`;
 * - corrects "season 8, which has no page" in `currentOf`'s comment in
 *   `src/server/archive/arcs.server.ts`;
 * - deletes this paragraph.
 */
export const season8: ThronesSaga = {
  name: { it: 'Stagione 8', en: 'Season 8' },
  heading: {
    id: 'season-8',
    summary: {
      it: 'L’ottava stagione della serie.',
      en: 'The show’s eighth season.',
    },
    visual: { art: 'season-8', tint: 'ice' },
  },
  dossiers: {
    // #2651: the road south and the fall. Every fact is the show's alone,
    // told at the record's gate.
    // "The Bells" (episode 72): on Dragonstone one of Varys's spies tells him
    // that Daenerys has not eaten in days and that her soldiers are always
    // on alert; Varys says they will try again at supper and sends her back
    // to the kitchen (the episode's "On Dragonstone"). She is the girl from
    // Winterfell who hid with Varys behind Lyanna Stark's statue in the
    // crypts in "The Long Night" (70; Game of Thrones Wiki, Martha). Varys
    // dies in the same episode, so every text tells her scenes as done.
    martha: {
      role: { it: 'Ex spia di Varys', en: 'Former spy for Varys' },
      log: {
        it: 'È una ragazza di Grande Inverno che faceva la spia per Varys. Durante la battaglia contro i morti si è nascosta con Varys nelle cripte di Grande Inverno. A Roccia del Drago ha lavorato nelle cucine, e ha riferito a Varys che Daenerys Targaryen non mangiava da giorni. Varys ha risposto che avrebbero riprovato a cena. Martha ha aggiunto che i soldati della regina erano sempre all’erta.',
        en: 'She is a girl from Winterfell who spied for Varys. During the battle against the dead she hid with Varys in the crypts of Winterfell. On Dragonstone she worked in the kitchens, and told Varys that Daenerys Targaryen had not eaten in days. Varys answered that they would try again at supper. Martha added that the queen’s soldiers were always on alert.',
      },
      status: [
        { episode: 72, chapter: 344, source: 'episode', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 72,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Un tempo tra gli uccelletti di Varys',
            en: 'Formerly of Varys’s little birds',
          },
        },
      ],
    },
    // #2651 end.
  },
  entries: [
    // #2651: the road south and the fall. The inventory is
    // `docs/content-provenance/game-of-thrones-season-8-road-south.md`.
    // Each record is the show's alone, and chapter 344 only orders it.
    //
    // "The Bells" (episode 72): on Dragonstone Varys asks her "What have I
    // told you, Martha?" (Game of Thrones Wiki, Martha, the line its
    // Dialogue quotes from the episode). The episode's synopsis names her
    // in narration only. She is first seen, unnamed, in the crypts of
    // Winterfell in "The Long Night" (70), a floor (#2643). The books have
    // no Martha. Italian: the name is kept, as Italian Wikipedia's season-8
    // episode list writes it.
    {
      id: 'martha',
      kind: 'character',
      source: 'episode',
      revealedAtEpisode: 72,
      revealedAtChapter: 344,
      name: { it: 'Martha', en: 'Martha' },
      summary: {
        it: 'Una ragazza di Grande Inverno che faceva la spia per Varys.',
        en: 'A girl from Winterfell who spied for Varys.',
      },
      visual: { art: 'martha', tint: 'teal' },
    },
    // #2651 end.
  ],
}

/**
 * The log entry of every season-8 place, by the place's id, in its own words
 * (`../placeWords`), as `SEASON_7_PLACES` has season 7's. Empty: season 8
 * shows no unfiled place that passes the naming rule (#2635). Last Hearth,
 * filed as named only, takes its first visit (68) in `season-3.ts`; every
 * other place the season shows is filed and visited earlier, inside a filed
 * place, a road, or never named on screen (the Sunset Sea). The inventory is
 * `docs/content-provenance/game-of-thrones-season-8-places.md`.
 */
export const SEASON_8_PLACES: Record<
  string,
  PlaceDossier<ThronesVocabulary>
> = {}
