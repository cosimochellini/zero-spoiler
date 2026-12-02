import type { PlaceDossier } from '~/data/types'

import type { ThronesSaga, ThronesVocabulary } from './saga'

/**
 * Season 4 of the show and the rest of *A Storm of Swords*: the fourth stage
 * (#1739), episodes 31 to 40 and site chapters 197 to 225 (the book's
 * Tyrion VI to its epilogue). No records filed yet; each cast group's filing
 * child adds its new characters here. A character an earlier season filed
 * keeps its dossier and its new dated steps in the module that filed it.
 * Chapters are site chapters: A Storm of Swords' prologue is chapter 144, so
 * its chapter N (prologue 0) is 144 + N.
 *
 * The heading opens with the season's first record in each medium, so its
 * summary names only the season and the book, as the earlier seasons' do.
 * Its `visual.art` names the season's own drawing in `../art/seasons.ts`,
 * which the home page's frame draws (#1601); the archive keeps it out until
 * the season files its first record.
 */
export const season4: ThronesSaga = {
  name: { it: 'Stagione 4', en: 'Season 4' },
  heading: {
    id: 'season-4',
    summary: {
      it: 'La quarta stagione della serie e la seconda parte del terzo libro, A Storm of Swords.',
      en: 'The show’s fourth season and the second part of the third book, A Storm of Swords.',
    },
    visual: { art: 'season-4', tint: 'wine' },
  },
  dossiers: {},
  entries: [],
}

/**
 * The log entry of every season-4 place, by the place's id, in its own words
 * (`../placeWords`), as `SEASON_3_PLACES` has season 3's. Empty until the
 * stage's places are filed.
 */
export const SEASON_4_PLACES: Record<
  string,
  PlaceDossier<ThronesVocabulary>
> = {}
