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
    // #1846: Winterfell, the Boltons' household and Sansa as Alayne.
    // Both media. Every text says only what both tell at their gates: she is
    // Lord Walder Frey's granddaughter, and Roose chose her because Lord
    // Walder offered her weight in silver ("The Rains of Castamere", episode
    // 29, Roose to Catelyn; Jaime V, chapter 181, Roose to Jaime and
    // Brienne). Her show pregnancy ("Kill the Boy", 45) is the show's alone
    // at the gate: the books tell it in A Dance with Dragons' Theon I
    // (chapter 323), so it waits for stage 6.
    'walda-frey': {
      role: { it: 'Moglie di Roose Bolton', en: 'Roose Bolton’s wife' },
      log: {
        it: 'È una nipote di lord Walder Frey. Roose Bolton l’ha scelta in sposa perché lord Walder ha offerto a Roose in dote il peso della ragazza in argento.',
        en: 'She is a granddaughter of Lord Walder Frey. Roose Bolton chose her as his bride because Lord Walder offered Roose her weight in silver as a dowry.',
      },
      status: [{ episode: 45, chapter: 304, value: 'alive' }],
      affiliation: [
        {
          episode: 45,
          chapter: 304,
          value: { it: 'Casa Bolton', en: 'House Bolton' },
        },
      ],
    },
    // Books only: his log holds what Sansa VI of A Storm of Swords (chapter
    // 212) and Sansa I of A Feast for Crows (chapter 236) tell. In the
    // Fingers he drives the drunken singer Marillion away from Sansa; at the
    // Eyrie Petyr tells Sansa that Ser Lothor knows who she is, and that
    // Lothor and Oswell Kettleblack watch each other for him; Sansa has
    // Lothor lock young Lord Robert in the boy's room at night (A Wiki of Ice and
    // Fire, Lothor Brune, citing Chapters 68 of A Storm of Swords and 10 of
    // A Feast for Crows).
    'lothor-brune': {
      role: {
        it: 'Cavaliere al servizio di Petyr Baelish',
        en: 'Knight in Petyr Baelish’s service',
      },
      log: {
        it: 'Serve Petyr Baelish. Alle Dita, Lothor allontana da Sansa il cantastorie Marillion, ubriaco. Al Nido dell’Aquila Petyr dice a Sansa che ser Lothor sa chi è lei davvero, e che Lothor e Oswell Kettleblack si sorvegliano a vicenda per conto di Petyr. Su richiesta di Sansa, Lothor chiude il giovane lord Robert nella stanza del ragazzo per la notte.',
        en: 'He serves Petyr Baelish. In the Fingers, Lothor drives the drunken singer Marillion away from Sansa. At the Eyrie Petyr tells Sansa that Ser Lothor knows who she really is, and that Lothor and Oswell Kettleblack watch each other for Petyr. At Sansa’s request, Lothor shuts young Lord Robert in the boy’s own room for the night.',
      },
      status: [
        { episode: 41, chapter: 236, source: 'chapter', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 41,
          chapter: 236,
          source: 'chapter',
          value: {
            it: 'Al servizio di Petyr Baelish',
            en: 'In Petyr Baelish’s service',
          },
        },
      ],
    },
  },
  entries: [
    // #1846: Winterfell.
    // Show: "Kill the Boy" (episode 45), Roose at dinner: "Walda and I have
    // some good news as well" (Game of Thrones Wiki, the episode's quotes).
    // She is on screen from "The Lion and the Rose" (32) and greets Sansa in
    // "High Sparrow" (43), named only in the synopses there.
    // Books: Reek III of A Dance with Dragons (site chapter 304), Roose to
    // Theon: "Lady Walda is a Frey" (Ice and Fire Wiki, Walda Frey, quoted).
    // That is past the stage, a later threshold kept (#852): a book reader
    // at 271 never sees her. Lower book points (owner check): Arya X of A
    // Clash of Kings (138), where Qyburn reads Roose a letter from her;
    // Jaime V (181), where Roose tells Jaime and Brienne he chose to wed
    // Walda Frey (synopsis, not quoted); Catelyn VII (195), where she speaks
    // at the wedding feast, named in narration. Roose's book chronicle at 181
    // and his relationship notes, the first ordered at episode 20, say the
    // name before the record opens (`nameSaidAt`). Italian: Italian
    // Wikipedia's section "Walda Frey".
    {
      id: 'walda-frey',
      kind: 'character',
      revealedAtEpisode: 45,
      revealedAtChapter: 304,
      nameSaidAt: 20,
      name: { it: 'Walda Frey', en: 'Walda Frey' },
      summary: {
        it: 'La giovane moglie di Roose Bolton, una nipote di lord Walder Frey.',
        en: 'Roose Bolton’s young wife, a granddaughter of Lord Walder Frey.',
      },
      visual: { art: 'walda-frey', tint: 'pink' },
    },
    // Books: Sansa I of A Feast for Crows (site chapter 236), Petyr to
    // Sansa: "Ser Lothor knows as well" (A Wiki of Ice and Fire, Lothor
    // Brune and Oswell Kettleblack, quoted, citing Chapter 10). Lower
    // points (owner check): Sansa VI of A Storm of Swords (212), where
    // Sansa's thoughts name him, and the tourneys of the first two books,
    // where narration names him among the jousters. Robar Royce's chronicle
    // names him at the Hand's tourney, ordered at episode 4 (`nameSaidAt`).
    // The show's Lothor is a bit part of "The North Remembers" (episode 11)
    // with no season-5 scene, so the record is the books' alone; no season-5
    // episode lists Sansa I, and episode 41, the season's first Vale
    // episode, only orders it. Italian: the name as Italian Wikipedia's
    // Dontos Hollard section writes it; no section of its own.
    {
      id: 'lothor-brune',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 41,
      revealedAtChapter: 236,
      nameSaidAt: 4,
      name: { it: 'Lothor Brune', en: 'Lothor Brune' },
      summary: {
        it: 'Un cavaliere al servizio di Petyr Baelish al Nido dell’Aquila.',
        en: 'A knight in Petyr Baelish’s service at the Eyrie.',
      },
      visual: { art: 'lothor-brune', tint: 'ocher' },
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
