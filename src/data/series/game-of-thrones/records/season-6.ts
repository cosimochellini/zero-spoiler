import type { PlaceDossier } from '~/data/types'

import type { ThronesSaga, ThronesVocabulary } from './saga'

/**
 * Season 6 of the show and *A Dance with Dragons*: the sixth stage (#1937),
 * episodes 51 to 60 and site chapters 272 to 344 (the book's prologue to its
 * epilogue, the whole book). It finishes the books; seasons 7 and 8 are
 * later, show-only stages. No records filed yet; each cast group's filing
 * child (#1940) adds its new characters here. A character an earlier season
 * filed keeps its dossier and its new dated steps in the module that filed
 * it. Chapters are site chapters: A Dance with Dragons' prologue is chapter
 * 272, so its chapter N (prologue 0) is 272 + N, and its epilogue is 344.
 *
 * The heading opens with the season's first record in each medium, so its
 * summary names only the season and the book, as the earlier seasons' do.
 * Its `visual.art` names the season's own drawing in `../art/seasons.ts`,
 * which the home page's frame draws (#1601); the archive keeps it out until
 * the season files its first record.
 *
 * A book-only record's episode only orders it: it is the episode that
 * adapts the record's gate chapter (the Game of Thrones Wiki's "In the
 * books" lists), so 50 for Cersei II (337).
 */
export const season6: ThronesSaga = {
  name: { it: 'Stagione 6', en: 'Season 6' },
  heading: {
    id: 'season-6',
    summary: {
      it: 'La sesta stagione della serie e il quinto libro, A Dance with Dragons.',
      en: 'The show’s sixth season and the fifth book, A Dance with Dragons.',
    },
    visual: { art: 'season-6', tint: 'vermilion' },
  },
  dossiers: {
    // #1945: King's Landing, the Faith and the queen's trial.
    // The gate texts hold what both media tell at her gates: the show's 51
    // has her keep the imprisoned Queen Margaery and demand a confession
    // (Game of Thrones Wiki, Unella and "The Red Woman"); the books' 326 has
    // her among the septas who keep the imprisoned Queen Cersei awake until
    // she confesses (A Wiki of Ice and Fire, Chapter 54 and Unella). "A
    // queen" is true at both.
    'unella': {
      role: { it: 'Septa della Fede', en: 'Septa of the Faith' },
      log: {
        it: 'È una septa della Fede al servizio del Grande Tempio di Baelor, ad Approdo del Re. Sorveglia una regina rinchiusa nelle celle del tempio e le ripete che prima di tutto deve confessare i propri peccati.',
        en: 'She is a septa of the Faith who serves at the Great Sept of Baelor in King’s Landing. She guards a queen held in the sept’s cells and tells her that before anything else she must confess her sins.',
      },
      status: [
        { episode: 51, chapter: 326, value: 'alive' },
        // The show alone: after the Great Sept burns, Cersei has her chained
        // in the Red Keep's dungeons and leaves her to Ser Gregor, in "The
        // Winds of Winter" (episode 60). The books leave her at the Great
        // Sept; chapter 344, the epilogue the episode adapts, only orders it.
        { episode: 60, chapter: 344, source: 'episode', value: 'captured' },
      ],
      affiliation: [
        {
          episode: 51,
          chapter: 326,
          value: { it: 'Fede dei Sette', en: 'Faith of the Seven' },
        },
      ],
    },
    // Books only: his log is Cersei II's (chapter 337), where he lifts Cersei
    // at the end of her walk and Qyburn presents him as the newest knight of
    // the Kingsguard and her champion, sworn to silence (A Wiki of Ice and
    // Fire, Chapter 65 and Robert Strong; Ice and Fire Wiki, Robert Strong).
    // Nothing on the page says who he might be: the epilogue's suspicions
    // are only Kevan's thoughts.
    'robert-strong': {
      role: {
        it: 'Cavaliere della Guardia reale, campione della regina',
        en: 'Knight of the Kingsguard, the queen’s champion',
      },
      log: {
        it: 'È un cavaliere gigantesco, alto quasi due metri e mezzo, in un’armatura bianca, con il volto sempre nascosto dall’elmo. Alla fine della sua espiazione la regina Cersei crolla nel cortile della Fortezza Rossa, e lui la solleva. Qyburn lo presenta alla regina come il nuovo cavaliere della Guardia reale e il campione che combatterà per lei al processo. Ha fatto voto di silenzio, dice Qyburn, finché i nemici del re non saranno morti.',
        en: 'He is a giant knight, some eight feet tall, in white armour, his face always hidden by his helm. At the end of her walk of atonement Queen Cersei collapses in the Red Keep’s yard, and he lifts her up. Qyburn presents him to the queen as the newest knight of the Kingsguard and the champion who will fight for her at her trial. He has sworn a vow of silence, Qyburn says, until the king’s enemies are dead.',
      },
      status: [
        { episode: 50, chapter: 337, source: 'chapter', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 50,
          chapter: 337,
          source: 'chapter',
          value: { it: 'Guardia reale', en: 'Kingsguard' },
        },
      ],
    },
  },
  entries: [
    // #1945: King's Landing.
    // Show: "The Red Woman" (episode 51), where the High Sparrow stops her
    // striking Queen Margaery and says aloud that Septa Unella at times
    // takes her devotion too far; the Game of Thrones Wiki's Unella page
    // says season 5 never names her on screen and the season-6 premiere is
    // the first to. Books: Cersei I of A Dance with Dragons (Chapter 54,
    // site 326), where Cersei tells Unella that she wishes to confess (A
    // Wiki of Ice and Fire, Unella and Chapter 54; the line itself is not
    // quoted, so the pin is unverified). Cersei X of A Feast for Crows (269)
    // lists her as appearing, with Margaery's wish to claw her eyes out
    // (owner check: whether a quoted line names her there).
    {
      id: 'unella',
      kind: 'character',
      revealedAtEpisode: 51,
      revealedAtChapter: 326,
      name: { it: 'Unella', en: 'Unella' },
      summary: {
        it: 'Una septa della Fede che sorveglia i prigionieri nelle celle del Grande Tempio di Baelor e li spinge a confessare.',
        en: 'A septa of the Faith who guards the prisoners in the cells of the Great Sept of Baelor and presses them to confess.',
      },
      visual: { art: 'unella', tint: 'ivory' },
    },
    // Books: Cersei II of A Dance with Dragons (Chapter 65, site 337), where
    // Qyburn introduces him to Cersei as Ser Robert Strong: "If it please
    // Your Grace, Ser Robert has taken a holy vow of silence" (A Wiki of Ice
    // and Fire, Robert Strong). Feast's Cersei VII (258) and X (269) have
    // Qyburn speak of an unnamed champion. The show never says the name: its
    // giant knight of "Mother's Mercy" is Gregor Clegane's record. Episode
    // 50, which adapts Cersei II, only orders him.
    {
      id: 'robert-strong',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 50,
      revealedAtChapter: 337,
      name: { it: 'Robert Strong', en: 'Robert Strong' },
      summary: {
        it: 'Un cavaliere gigantesco della Guardia reale che non mostra mai il volto, campione della regina Cersei.',
        en: 'A giant knight of the Kingsguard who never shows his face, Queen Cersei’s champion.',
      },
      visual: { art: 'robert-strong', tint: 'ivory' },
    },
  ],
}

/**
 * The log entry of every season-6 place, by the place's id, in its own words
 * (`../placeWords`), as `SEASON_5_PLACES` has season 5's. Empty until the
 * stage's places are filed (#1941).
 */
export const SEASON_6_PLACES: Record<
  string,
  PlaceDossier<ThronesVocabulary>
> = {}
