import type { PlaceDossier } from '~/data/types'

import type { ThronesSaga, ThronesVocabulary } from './saga'

/**
 * Season 4 of the show and the rest of *A Storm of Swords*: the fourth stage
 * (#1739), episodes 31 to 40 and site chapters 197 to 225 (the book's
 * Tyrion VI to its epilogue). Each cast group's filing child adds its new
 * characters here. A character an earlier season filed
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
  dossiers: {
    // #1747: King's Landing, the court after the royal wedding and through
    // Tyrion's trial.
    // Books only: her log is Tyrion IX's (chapter 210), where she is at the
    // king's wedding feast and testifies at the trial that she saw Tyrion
    // drop something into the king's wine (A Wiki of Ice and Fire,
    // Chapter 66; Ice and Fire Wiki, Taena Merryweather).
    'taena-merryweather': {
      role: {
        it: 'Moglie di lord Merryweather',
        en: 'Wife of Lord Merryweather',
      },
      log: {
        it: 'Viene da Myr ed è a corte con il marito, che arriva ad Approdo del Re con i Tyrell. Siede al banchetto di nozze del re. Al processo di Tyrion Lannister giura di averlo visto versare qualcosa nella coppa del re.',
        en: 'She comes from Myr and is at court with her husband, who comes to King’s Landing with the Tyrells. She sits at the king’s wedding feast. At Tyrion Lannister’s trial she swears she saw him drop something into the king’s cup.',
      },
      status: [
        { episode: 36, chapter: 210, source: 'chapter', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 36,
          chapter: 210,
          source: 'chapter',
          value: { it: 'Casa Merryweather', en: 'House Merryweather' },
        },
      ],
    },
  },
  entries: [
    // #1747: King's Landing.
    // Books: Tyrion IX (site chapter 210), she is among the queen's witnesses
    // at Tyrion's trial (A Wiki of Ice and Fire, Chapter 66). Sansa I
    // (150), Sansa III (172) and Tyrion VIII (204) list her as appearing,
    // with no scene of her own. The show has no Taena; episode 36, its
    // trial, only orders her.
    {
      id: 'taena-merryweather',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 36,
      revealedAtChapter: 210,
      name: { it: 'Taena Merryweather', en: 'Taena Merryweather' },
      summary: {
        it: 'Una dama di Myr, moglie di un lord giunto ad Approdo del Re con i Tyrell.',
        en: 'A lady from Myr, the wife of a lord who came to King’s Landing with the Tyrells.',
      },
      visual: { art: 'taena-merryweather', tint: 'magenta' },
    },
  ],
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
