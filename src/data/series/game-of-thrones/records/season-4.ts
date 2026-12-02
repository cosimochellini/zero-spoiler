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
    // #1749: the Eyrie, Sansa and Petyr's road to the Vale.
    // Books only: his log is Sansa V's (chapter 205), where he waits on
    // Petyr's ship and his crossbowmen kill Dontos (A Wiki of Ice and Fire,
    // Chapter 61 and Lothor Brune).
    'lothor-brune': {
      role: {
        it: 'Cavaliere al servizio di Petyr Baelish',
        en: 'Knight in Petyr Baelish’s service',
      },
      log: {
        it: 'Aspetta con Petyr Baelish sulla nave che porta Sansa Stark via da Approdo del Re. Per ordine di Petyr i suoi balestrieri uccidono ser Dontos Hollard, che l’ha condotta fin lì, e lui dà fuoco alla barca con il corpo.',
        en: 'He waits with Petyr Baelish on the ship that takes Sansa Stark away from King’s Landing. On Petyr’s orders his crossbowmen kill Ser Dontos Hollard, who brought her there, and he sets the boat alight with the body.',
      },
      status: [
        { episode: 33, chapter: 205, source: 'chapter', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 33,
          chapter: 205,
          source: 'chapter',
          value: { it: 'Casa Baelish', en: 'House Baelish' },
        },
      ],
    },
    // Books only: his log is Sansa VI's (chapter 212), where Petyr calls him
    // up to let Sansa look at him and she knows him for a Kettleblack; he
    // had rowed her out of King's Landing in Sansa V (chapter 205) (A Wiki
    // of Ice and Fire, Chapters 61 and 68 and Oswell Kettleblack).
    'oswell-kettleblack': {
      role: {
        it: 'Uomo al servizio di Petyr Baelish',
        en: 'Man in Petyr Baelish’s service',
      },
      log: {
        it: 'È lui a portare in barca Sansa Stark da Approdo del Re alla nave di Petyr Baelish la notte della fuga. Alle Dita Petyr lo presenta a Sansa: è il padre dei tre fratelli Kettleblack, che lui stesso ha mandato ad Approdo del Re su consiglio di Petyr.',
        en: 'He is the one who rows Sansa Stark from King’s Landing to Petyr Baelish’s ship the night she flees. In the Fingers Petyr has Sansa take a look at him: he is the father of the three Kettleblack brothers, whom he sent to King’s Landing on Petyr’s advice.',
      },
      status: [
        { episode: 35, chapter: 212, source: 'chapter', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 35,
          chapter: 212,
          source: 'chapter',
          value: { it: 'Casa Kettleblack', en: 'House Kettleblack' },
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
    // #1749: the Eyrie.
    // Books: Sansa V (site chapter 205), he waits on the Merling King and
    // Petyr has him kill Dontos (A Wiki of Ice and Fire, Chapter 61: "Petyr
    // commands Lothor Brune to kill the drunk"); no quote read says his name
    // there or in Sansa VI (212), the first quoted one found is in A Feast
    // for Crows (owner check). The Hand's tourney of A Game of Thrones and
    // Joffrey's name-day tourney of A Clash of Kings name him in narration
    // only, in one scene each. The show's Lothor is a bit part of "The North
    // Remembers" (episode 11), which stage 2 left unfiled, and season 4 has
    // no Lothor; episode 33, its escape, only orders him.
    {
      id: 'lothor-brune',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 33,
      revealedAtChapter: 205,
      name: { it: 'Lothor Brune', en: 'Lothor Brune' },
      summary: {
        it: 'Un cavaliere al servizio di Petyr Baelish.',
        en: 'A knight in Petyr Baelish’s service.',
      },
      visual: { art: 'lothor-brune', tint: 'sand' },
    },
    // Books: Sansa VI (site chapter 212), Petyr says, "Oswell, come up here
    // and let the Lady Sansa have a look at you" (A Wiki of Ice and Fire,
    // Oswell Kettleblack, quotes). He rows Sansa out in Sansa V (205), where
    // the page calls him Oswell without a quote (owner check). The show has
    // no Oswell; episode 35, where Sansa reaches the Vale, only orders him.
    {
      id: 'oswell-kettleblack',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 35,
      revealedAtChapter: 212,
      name: { it: 'Oswell Kettleblack', en: 'Oswell Kettleblack' },
      summary: {
        it: 'Un vecchio al servizio di Petyr Baelish, padre dei tre fratelli Kettleblack.',
        en: 'An old man in Petyr Baelish’s service, the father of the three Kettleblack brothers.',
      },
      visual: { art: 'oswell-kettleblack', tint: 'ocher' },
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
