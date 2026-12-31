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
    // #2655: the aftermath. Every fact is the show's alone, told at the
    // record's gate, where he is only spoken of.
    // He is the archmaester Sam serves at the Citadel in season 7: Sam helps
    // him dissect Weyland's body ("Dragonstone", 61); he judges Jorah's
    // greyscale too far gone to treat ("Stormborn", 62), finds him cured and
    // sets Sam to copying old manuscripts ("The Queen's Justice", 63), and
    // doubts Bran's letter with the Conclave ("Eastwatch", 65). In "The Iron
    // Throne" (73) Sam hands Tyrion the archmaester's history of the wars
    // after King Robert's death, and says he helped with its title (Game of
    // Thrones Wiki, Ebrose and "A Song of Ice and Fire (Ebrose)"). The texts
    // leave the book's title out: the Italian dub's form was not heard.
    ebrose: {
      role: {
        it: 'Arcimaestro della Cittadella',
        en: 'Archmaester of the Citadel',
      },
      log: {
        it: 'È un arcimaestro della Cittadella di Vecchia Città. Samwell Tarly lo ha aiutato a sezionare il corpo del maestro Weyland. Ebrose ha giudicato il morbo grigio di Jorah Mormont troppo avanzato per essere curato. Quando ha trovato Jorah guarito, ha capito subito che a curarlo era stato Samwell, e ha messo Samwell a copiare vecchi manoscritti. Al Conclave Ebrose e gli altri arcimaestri hanno dubitato della lettera di Bran Stark sull’esercito dei morti. Ebrose ha poi completato una storia delle guerre seguite alla morte di re Robert, e per il titolo si è fatto aiutare da Samwell.',
        en: 'He is an archmaester of the Citadel in Oldtown. Samwell Tarly helped him dissect the body of Maester Weyland. Ebrose judged Jorah Mormont’s greyscale too far gone to treat. When he found Jorah cured, he saw at once that Samwell had treated him, and set Samwell to copying old manuscripts. At the Conclave Ebrose and the other archmaesters doubted Bran Stark’s letter about the army of the dead. Ebrose has since finished a history of the wars that followed King Robert’s death, and Samwell helped him with its title.',
      },
      status: [
        { episode: 73, chapter: 344, source: 'episode', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 73,
          chapter: 344,
          source: 'episode',
          value: { it: 'Cittadella', en: 'The Citadel' },
        },
      ],
    },
    // #2655 end.
  },
  entries: [
    // #2655: the aftermath. The inventory is
    // `docs/content-provenance/game-of-thrones-season-8-aftermath.md`. Each
    // record is the show's alone, and chapter 344 only orders it.
    //
    // "The Iron Throne" (episode 73): at the small council Sam says
    // "Archmaester Ebrose's history of the wars following the death of King
    // Robert" (Game of Thrones Wiki, "A Song of Ice and Fire (Ebrose)", the
    // line its Dialogue quotes from the episode). The episode's synopsis
    // names him in narration only. He is first seen, unnamed, at the Citadel
    // in "Dragonstone" (61), a floor; no line read from 60 to 72 says his
    // name (the Oldtown inventory, #2564). The books only speak of an
    // Archmaester Ebrose (Game of Thrones Wiki, Ebrose, "In the books"), so
    // they give him no side of his own. Italian: the name is kept, as Italian Wikipedia writes it
    // ("Arcimaestro Ebrose"). Yellow, the Order's gold, as Weyland's (#2565).
    {
      id: 'ebrose',
      kind: 'character',
      source: 'episode',
      revealedAtEpisode: 73,
      revealedAtChapter: 344,
      name: { it: 'Ebrose', en: 'Ebrose' },
      summary: {
        it: 'Un arcimaestro della Cittadella, autore di una storia delle guerre seguite alla morte di re Robert.',
        en: 'An archmaester of the Citadel, the author of a history of the wars after King Robert’s death.',
      },
      visual: { art: 'ebrose', tint: 'yellow' },
    },
    // #2655 end.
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
