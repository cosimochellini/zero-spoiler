import type { PlaceDossier } from '~/data/types'

import type { ThronesSaga, ThronesVocabulary } from './saga'

/**
 * Season 7 of the show: the seventh stage (#2548), episodes 61 to 67. It is
 * the first stage past the books, so every record and step it files is the
 * show's alone (`source: 'episode'`), and its chapter, 344, the books' last
 * site chapter, only orders it (#852). It gets no chronicles (owner,
 * 2026-12-16, #2075), so it has no `season-7.chronicle.ts`. Its places are
 * filed (#2551); each cast group's filing child (#2552) adds its new
 * characters here. A character an earlier season filed keeps its dossier
 * and its new dated steps in the module that filed it.
 *
 * The heading opens with the season's first record, at episode 61, the
 * season's first in the show's table, so its summary names only the season,
 * as the earlier seasons' do. Its `visual.art` names the season's own
 * drawing in `../art/seasons.ts`, which the home page's frame draws (#1601).
 * Every record is the show's, so the heading is too: a book reader never
 * meets it, and chapter 344 stays season 6's.
 */
export const season7: ThronesSaga = {
  name: { it: 'Stagione 7', en: 'Season 7' },
  heading: {
    id: 'season-7',
    summary: {
      it: 'La settima stagione della serie.',
      en: 'The show’s seventh season.',
    },
    visual: { art: 'season-7', tint: 'wine' },
  },
  dossiers: {},
  entries: [
    // #2551: the seventh stage's places. Each is a place season 7 first
    // visits, gated at the first episode that says its name aloud, even
    // before the visit (`filing-records` §2). Every one is the show's alone
    // (`source: 'episode'`), and chapter 344 only orders it. The inventory
    // is `docs/content-provenance/game-of-thrones-season-7-places.md`.
    //
    // "Dragonstone" (episode 61): one of the Lannister soldiers Arya meets on
    // the road, Geoff, says he went to see the Dragonpit in King's Landing
    // and found it a ruin (Game of Thrones Wiki, the Dragonpit's page, which
    // cites the episode for the name, and the episode's notes, which call it
    // the place's first mention on screen). The summit of "The Dragon and
    // the Wolf" (episode 67) is its first visit; a visit cannot come after
    // chapter 344, so its log stays with what the soldier says.
    {
      id: 'dragonpit',
      kind: 'place',
      source: 'episode',
      revealedAtEpisode: 61,
      revealedAtChapter: 344,
      name: { it: 'Fossa del Drago', en: 'the Dragonpit' },
      summary: {
        it: 'Le rovine dell’arena di Approdo del Re dove i Targaryen tenevano un tempo i loro draghi.',
        en: 'The ruins of the arena in King’s Landing where the Targaryens once kept their dragons.',
      },
      visual: { art: 'dragonpit', tint: 'sand' },
    },
    // #2551 end.
  ],
}

/**
 * The log entry of every season-7 place, by the place's id, in its own words
 * (`../placeWords`), as `SEASON_6_PLACES` has season 6's (#2551).
 */
export const SEASON_7_PLACES: Record<
  string,
  PlaceDossier<ThronesVocabulary>
> = {
  // #2551: the seventh stage's places.
  dragonpit: {
    form: 'ruin',
    region: 'the-crownlands',
    landmark: {
      it: 'Un’arena di pietra in rovina, con il teschio di un drago sul fondo',
      en: 'A ruined stone arena, a dragon’s skull on its floor',
    },
    log: {
      it: 'Un giovane soldato dei Lannister che Arya Stark incontra per strada racconta di essere andato a vederla nella capitale e di averla trovata in rovina.',
      en: 'A young Lannister soldier Arya Stark meets on the road says he went to see it in the capital and found it a ruin.',
    },
    filedHere: [],
  },
  // #2551 end.
}
