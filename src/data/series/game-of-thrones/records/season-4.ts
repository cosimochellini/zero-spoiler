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
    // #1753: the Dreadfort, Ramsay, Theon as Reek, Roose's return and Moat
    // Cailin.
    // The show alone: the hunt in the woods near the Dreadfort is all of
    // her, in "The Lion and the Rose" (episode 32), and she dies in it.
    // Reek I of A Dance with Dragons (chapter 284), the chapter the hunt
    // adapts, only orders every entry.
    'tansy': {
      role: { it: 'Serva a Forte Terrore', en: 'Servant at the Dreadfort' },
      log: {
        it: 'Divide il letto con Ramsay Snow, e Myranda ne è gelosa. Ramsay e Myranda le danno la caccia nei boschi intorno a Forte Terrore con i cani, e Theon Greyjoy arranca dietro di loro. Myranda la abbatte con una freccia e Ramsay le aizza contro i cani.',
        en: 'She shares Ramsay Snow’s bed, and Myranda is jealous of her. Ramsay and Myranda hunt her through the woods near the Dreadfort with his dogs, Theon Greyjoy limping behind them. Myranda brings her down with an arrow, and Ramsay sets the dogs on her.',
      },
      status: [
        { episode: 32, chapter: 284, source: 'episode', value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 32,
          chapter: 284,
          source: 'episode',
          value: { it: 'Casa Bolton', en: 'House Bolton' },
        },
      ],
    },
    // Her log says only what both media tell at her gate: the dowry Roose
    // speaks of in "The Rains of Castamere" (episode 29) and Catelyn VII
    // (chapter 195), and her road north with him, to the Dreadfort in "The
    // Lion and the Rose" (episode 32), to Moat Cailin in Reek II of A Dance
    // with Dragons (chapter 292).
    'walda-frey': {
      role: { it: 'Moglie di Roose Bolton', en: 'Wife of Roose Bolton' },
      log: {
        it: 'Roose Bolton l’ha sposata per la dote che lord Walder Frey gli ha offerto: il suo peso in argento. Viaggia verso nord con il marito e conosce Ramsay, il figlio bastardo di lui.',
        en: 'Roose Bolton married her for the dowry Lord Walder Frey offered him: her weight in silver. She travels north with her husband and meets Ramsay, his bastard son.',
      },
      status: [{ episode: 32, chapter: 304, value: 'alive' }],
      affiliation: [
        {
          episode: 32,
          chapter: 304,
          value: { it: 'Casa Bolton', en: 'House Bolton' },
        },
      ],
    },
    // Both media kill him the day Theon comes with the terms, by different
    // hands: one of his own men in "The Mountain and the Viper" (episode
    // 38), Theon himself in Reek II of A Dance with Dragons (chapter 292).
    // The log names neither.
    'ralf-kenning': {
      role: {
        it: 'Comandante degli uomini di ferro a Moat Cailin',
        en: 'Commander of the ironborn at Moat Cailin',
      },
      log: {
        it: 'Comanda quel che resta degli uomini di ferro che tengono Moat Cailin, ed è gravemente malato. Muore il giorno in cui Theon Greyjoy arriva alla fortezza per offrire alla guarnigione la resa.',
        en: 'He commands what is left of the ironborn holding Moat Cailin, and he is gravely ill. He dies the day Theon Greyjoy comes to the fortress to offer the garrison terms of surrender.',
      },
      status: [{ episode: 38, chapter: 292, value: 'deceased' }],
      affiliation: [
        {
          episode: 38,
          chapter: 292,
          value: { it: 'Casa Greyjoy', en: 'House Greyjoy' },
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
    // #1753: the Dreadfort.
    // Show only: in "The Lion and the Rose" (episode 32) Ramsay and Myranda
    // call after her as they hunt her, "Tansy! Tansy!" and "Run, Tansy,
    // run!" (a fan transcript, an owner check). The books' Tansies are other
    // people and none is at the Dreadfort (Game of Thrones Wiki, Tansy);
    // Reek I of A Dance with Dragons (chapter 284), the chapter the hunt
    // adapts, only orders her.
    {
      id: 'tansy',
      kind: 'character',
      source: 'episode',
      // The name is said before her: Hoster Tully murmurs it in his fever,
      // meaning someone else, and Catelyn's relationships repeat it from
      // episode 21.
      nameSaidAt: 21,
      revealedAtEpisode: 32,
      revealedAtChapter: 284,
      name: { it: 'Tansy', en: 'Tansy' },
      summary: {
        it: 'Una giovane serva di Forte Terrore, a cui Ramsay Snow dà la caccia per divertimento.',
        en: 'A young servant at the Dreadfort whom Ramsay Snow hunts for sport.',
      },
      visual: { art: 'tansy', tint: 'flamingo' },
    },
    // Show: in "The Lion and the Rose" (episode 32) Roose brings her to the
    // Dreadfort and says, "Walda, this is Ramsay Snow, my bastard" (a fan
    // transcript, an owner check). Books: Reek III of A Dance with Dragons
    // (chapter 304), Roose tells Theon, "Lady Walda is a Frey, and she has
    // a fertile feel to her" (Ice and Fire Wiki, Walda Frey (daughter of
    // Merrett)), past the stage (#852). She is at the Red Wedding in
    // Catelyn VII (chapter 195), named there in narration only, and meets
    // Ramsay at Moat Cailin in Reek II (292), where no line naming her was
    // read: both owner checks. Filed under her birth name, as Roslin Frey
    // is, and as A Wiki of Ice and Fire and Italian Wikipedia name her; the
    // Game of Thrones Wiki titles her Walda Bolton.
    {
      id: 'walda-frey',
      kind: 'character',
      // The books name Roose's bride long before she is seen: in his
      // letters in Arya X of A Clash of Kings (chapter 138) and at Harrenhal
      // in Jaime V (181), which Roose's relationships and stories order from
      // episode 20.
      nameSaidAt: 20,
      revealedAtEpisode: 32,
      revealedAtChapter: 304,
      name: { it: 'Walda Frey', en: 'Walda Frey' },
      summary: {
        it: 'Una nipote di lord Walder Frey, la nuova moglie di Roose Bolton.',
        en: 'A granddaughter of Lord Walder Frey, Roose Bolton’s new wife.',
      },
      visual: { art: 'walda-frey', tint: 'azure' },
    },
    // Show: in "The Mountain and the Viper" (episode 38) Ramsay tells Theon
    // to "Bring me Lord Kenning", and the commander greets Theon, "I'm
    // Kenning, commander of this garrison" (a fan transcript); the show
    // never says Ralf. Both are owner checks. Books: Reek II of A Dance
    // with Dragons (chapter 292), Theon is told that Ralf Kenning commands
    // the garrison (A Wiki of Ice and Fire, Chapter 20; Ice and Fire Wiki,
    // Ralf Kenning), past the stage (#852). The line itself was not read.
    {
      id: 'ralf-kenning',
      kind: 'character',
      revealedAtEpisode: 38,
      revealedAtChapter: 292,
      name: { it: 'Ralf Kenning', en: 'Ralf Kenning' },
      summary: {
        it: 'Un capitano degli uomini di ferro, al comando della guarnigione che tiene Moat Cailin.',
        en: 'An ironborn captain, in command of the garrison holding Moat Cailin.',
      },
      visual: { art: 'ralf-kenning', tint: 'cyan' },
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
