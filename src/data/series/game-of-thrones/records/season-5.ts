import type { PlaceDossier } from '~/data/types'

import type { ThronesSaga, ThronesVocabulary } from './saga'

/**
 * Season 5 of the show and *A Feast for Crows*: the fifth stage (#1834),
 * episodes 41 to 50 and site chapters 226 to 271 (the book's prologue to its
 * chapter 45, the whole book). *A Dance with Dragons* (sites 272–344) waits
 * for stage 6. Each cast group's filing child adds its new characters here.
 * A character an earlier season filed keeps its dossier and its new dated
 * steps in the module that filed it. Chapters are site chapters: A Feast for
 * Crows' prologue is chapter 226, so its chapter N (prologue 0) is 226 + N.
 *
 * The heading opens with the season's first record in each medium, so its
 * summary names only the season and the book, as the earlier seasons' do.
 * Its `visual.art` names the season's own drawing in `../art/seasons.ts`,
 * which the home page's frame draws (#1601); the archive keeps it out until
 * the season files its first record.
 */
export const season5: ThronesSaga = {
  name: { it: 'Stagione 5', en: 'Season 5' },
  heading: {
    id: 'season-5',
    summary: {
      it: 'La quinta stagione della serie e il quarto libro, A Feast for Crows.',
      en: 'The show’s fifth season and the fourth book, A Feast for Crows.',
    },
    visual: { art: 'season-5', tint: 'teal' },
  },
  dossiers: {
    // #1844: Braavos, Arya at the temple of the Many-Faced God.
    // Books only: her log is Arya II's (chapter 248), where the old priest
    // makes Arya a novice and tells her and the waif to teach each other
    // their languages; the waif teaches Arya to read a lie on a face, and
    // the priest tells Arya that the girl is a grown woman who has given
    // her life to the god (A Wiki of Ice and Fire, Chapter 22 and Waif).
    'waif': {
      role: {
        it: 'Serva del Dio dei Mille Volti',
        en: 'Servant of the Many-Faced God',
      },
      log: {
        it: 'Serve nel tempio di Braavos dove Arya viene accolta. Sembra una bambina pallida, ma il vecchio sacerdote del tempio dice ad Arya che è una donna adulta, che ha dato al dio tutta la sua vita. L’Orfana e Arya si insegnano a vicenda le loro lingue, e l’Orfana insegna ad Arya a leggere una bugia su un volto.',
        en: 'She serves in the temple in Braavos where Arya is taken in. She looks like a pale little girl, but the temple’s old priest tells Arya that she is a grown woman who has given her whole life to the god. The waif and Arya teach each other their languages, and the waif teaches Arya to read a lie on a face.',
      },
      status: [
        { episode: 43, chapter: 248, source: 'chapter', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 43,
          chapter: 248,
          source: 'chapter',
          value: { it: 'Uomini senza volto', en: 'Faceless Men' },
        },
      ],
    },
    // Books only: his log is Arya I's (chapter 232), where his ship brings
    // Arya under the Titan into Braavos, the captain and his crew have her
    // learn their names, and he has his elder son, Yorko, row her ashore
    // before the customs men come aboard (A Wiki of Ice and Fire, Chapter 6;
    // Ice and Fire Wiki, Ternesio Terys).
    'ternesio-terys': {
      role: {
        it: 'Capitano di una nave mercantile di Braavos',
        en: 'Captain of a Braavosi trading ship',
      },
      log: {
        it: 'Comanda la nave che porta Arya a Braavos, la città da cui viene. Lui e i suoi marinai vogliono che Arya impari i loro nomi. Prima che salgano a bordo gli uomini della dogana, il capitano fa portare Arya a terra in barca dal figlio maggiore.',
        en: 'He commands the ship that carries Arya to Braavos, his home city. He and his sailors want Arya to learn their names. Before the customs men come aboard, the captain has his elder son row Arya ashore.',
      },
      status: [
        { episode: 42, chapter: 232, source: 'chapter', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 42,
          chapter: 232,
          source: 'chapter',
          value: { it: 'Nessuna casata', en: 'No house' },
        },
      ],
    },
    // Both media, different men under one name, so every text says only
    // what both tell: Arya, under another name, meets him while she sells
    // shellfish. The show's is a brothel's doorman who tries to send her
    // away ("The Dance of Dragons", episode 49; Game of Thrones Wiki,
    // Brusco); the books' a fishmonger she sells for and lodges with (Cat
    // of the Canals, chapter 260; A Wiki of Ice and Fire, Chapter 34 and
    // Brusco). A card's first role is shared by both media, so the role
    // names neither trade.
    'brusco': {
      role: { it: 'Uomo di Braavos', en: 'Man of Braavos' },
      log: {
        it: 'Vive a Braavos. Arya, che in città si fa chiamare con un altro nome, lo incontra mentre vende molluschi per le strade.',
        en: 'He lives in Braavos. Arya, who goes by another name in the city, meets him while she sells shellfish in the streets.',
      },
      status: [{ episode: 49, chapter: 260, value: 'alive' }],
      affiliation: [
        {
          episode: 49,
          chapter: 260,
          value: { it: 'Nessuna casata', en: 'No house' },
        },
      ],
    },
  },
  entries: [
    // #1844: Braavos.
    // Books: Arya II (site chapter 248), the old priest tells Arya "The one
    // you call waif is a woman grown who has spent her life serving Him of
    // Many Faces" (A Wiki of Ice and Fire, Waif, quotes, citing Chapter 22).
    // Arya I (232) has her appear, named only in Arya's narration (owner
    // check). The show's acolyte (from "High Sparrow", episode 43) is never
    // called the waif aloud on the pages read, so the record is the books'
    // alone; episode 43, which adapts Arya II, only orders it. Italian:
    // "L'Orfana", Italian Wikipedia's cast table for the show; the Mondadori
    // form is not checked.
    {
      id: 'waif',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 43,
      revealedAtChapter: 248,
      name: { it: 'Orfana', en: 'Waif' },
      summary: {
        it: 'Una ragazza pallida che serve nel tempio di Braavos dove Arya viene accolta.',
        en: 'A pale girl who serves in the temple in Braavos where Arya is taken in.',
      },
      visual: { art: 'waif', tint: 'ivory' },
    },
    // Books: Arya I (site chapter 232), the captain makes sure Arya knows
    // his name before she goes ashore (Ice and Fire Wiki, Ternesio Terys; A
    // Wiki of Ice and Fire, Chapter 6: the sailors and the captain try to
    // get her to learn their names). The line is not quoted (owner check).
    // Stage 4 left him pending from Arya XIII (218), where the synopsis calls
    // him the captain. The show's captain ("The Children", 40; "The House of
    // Black and White", 42) is never named aloud on the pages read, so the
    // record is the books' alone; episode 42, which adapts Arya I, only
    // orders it.
    {
      id: 'ternesio-terys',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 42,
      revealedAtChapter: 232,
      name: { it: 'Ternesio Terys', en: 'Ternesio Terys' },
      summary: {
        it: 'Il capitano di Braavos che porta Arya nella sua città.',
        en: 'The Braavosi captain who carries Arya to his home city.',
      },
      visual: { art: 'ternesio-terys', tint: 'azure' },
    },
    // Show: "The Dance of Dragons" (episode 49), Lhara: "Oh, let her in,
    // Brusco, I'm hungry" (Game of Thrones Wiki, Lhara and Brusco, quoted).
    // Books: Cat of the Canals (site chapter 260), his first appearance: Arya
    // sells his shellfish and sleeps with his daughters (A Wiki of Ice and
    // Fire, Chapter 34). Arya II (248) names him aloud before he appears,
    // when the old priest tells Arya to find a fishmonger named Brusco; the
    // gate is his first appearance after it, as Doran's is after his name is
    // said in season 4 (owner check: whether 260 says the name aloud, or
    // 248 should be the gate). Episode 49 adapts A Dance with Dragons'
    // chapters for Arya, far from 260, so the pair vouches for no chapter
    // table row.
    {
      id: 'brusco',
      kind: 'character',
      revealedAtEpisode: 49,
      revealedAtChapter: 260,
      unanchored: true,
      name: { it: 'Brusco', en: 'Brusco' },
      summary: {
        it: 'Un uomo di Braavos che Arya incontra mentre vende molluschi per la città.',
        en: 'A man of Braavos whom Arya meets while she sells shellfish in the city.',
      },
      visual: { art: 'brusco', tint: 'sand' },
    },
  ],
}

/**
 * The log entry of every season-5 place, by the place's id, in its own words
 * (`../placeWords`), as `SEASON_4_PLACES` has season 4's. Empty until the
 * stage's places are filed.
 */
export const SEASON_5_PLACES: Record<
  string,
  PlaceDossier<ThronesVocabulary>
> = {}
