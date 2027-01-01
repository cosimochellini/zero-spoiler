import type { PlaceDossier } from '~/data/types'

import { chronicled, type ThronesSaga, type ThronesVocabulary } from './saga'
import { season8Chronicles } from './season-8.chronicle'
import { season8Relationships } from './season-8.relationships'

/**
 * Season 8 of the show: the eighth and last stage (#2631), episodes 68 to
 * 73. Like season 7 it is past the books, so every record and step it files
 * is the show's alone (`source: 'episode'`), and its chapter, 344, the
 * books' last site chapter, only orders it (#852). Its new cast's stories
 * are in `season-8.chronicle.ts` (#2763), show-only too. Its
 * places file none (#2635); each cast group's filing child (#2636) adds its
 * new characters here. A character an earlier season filed keeps its
 * dossier and its new dated steps in the module that filed it.
 *
 * The heading opens with the season's first record, at episode 68, the
 * season's first in the show's table, so its summary names only the season,
 * as the earlier seasons' do. Its `visual.art` names the season's own
 * drawing in `../art/seasons.ts`, which the home page's frame draws (#1601).
 * Every record is the show's, so the heading is too: a book reader never
 * meets it, and chapter 344 stays season 6's.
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
  dossiers: chronicled(season8Chronicles, {
    // #2647: King's Landing. Every fact is the show's alone, told at the
    // record's gate. The inventory is
    // `docs/content-provenance/game-of-thrones-season-8-kings-landing.md`.
    //
    // "Dragonstone" (episode 61): in the Riverlands he leads the Lannister
    // soldiers at their campfire in a song when Arya comes upon them, and
    // they share their food and wine with her (Game of Thrones Wiki, Eddie).
    // "Winterfell" (episode 68): in King's Landing Craya, one of the women
    // with Bronn, tells another that Eddie survived the battle on the
    // Goldroad, but Drogon's fire burned his face off (the Craya, Dirah and
    // Eddie pages). No text names the women, who have no record.
    eddie: {
      role: { it: 'Soldato dei Lannister', en: 'Lannister soldier' },
      log: {
        it: 'È un soldato dei Lannister. Nelle Terre dei Fiumi ha intonato una canzone con i compagni attorno al fuoco, e insieme hanno diviso il cibo con Arya Stark. È sopravvissuto a una battaglia contro l’esercito di Daenerys, ma il fuoco di Drogon ha bruciato via il volto di Eddie. Ad Approdo del Re una delle donne che erano con Bronn ne ha parlato a un’altra.',
        en: 'He is a Lannister soldier. In the Riverlands he led his comrades in a song by their campfire, and they shared their food with Arya Stark. He survived a battle against Daenerys’s army, but Drogon’s fire burned his face away. In King’s Landing one of the women with Bronn told another about it.',
      },
      status: [
        { episode: 68, chapter: 344, source: 'episode', value: 'alive' },
      ],
      // A soldier whose text names House Lannister is a member, as Bronn is
      // (#2495, ruling 6), from his gate (#2659).
      affiliation: [
        {
          episode: 68,
          chapter: 344,
          source: 'episode',
          factions: ['house-lannister'],
          value: { it: 'Casa Lannister', en: 'House Lannister' },
        },
      ],
      relationships: season8Relationships.eddie, // #2649
    },
    // A named corpse (owner, 2026-12-30, #2601). "The Bells" (episode 72):
    // during the battle for King's Landing, a man shouts for his wife Alanna
    // and asks Arya whether she has seen her; her page lists her body in the
    // episode and her death in the city (Game of Thrones Wiki, Alanna, and the
    // episode's Deaths). How she dies is not told.
    alanna: {
      role: {
        it: 'Popolana di Approdo del Re',
        en: 'Commoner of King’s Landing',
      },
      log: {
        it: 'Era una popolana di Approdo del Re. Durante la battaglia per la città, suo marito l’ha chiamata gridando e ha chiesto ad Arya Stark se l’avesse vista. Alanna è morta in città quel giorno.',
        en: 'She was a commoner of King’s Landing. During the battle for the city, her husband shouted her name and asked Arya Stark if Arya had seen her. Alanna died in the city that day.',
      },
      status: [
        { episode: 72, chapter: 344, source: 'episode', value: 'deceased' },
      ],
      // Smallfolk sworn to no house, as Sally is.
      affiliation: [
        {
          episode: 72,
          chapter: 344,
          source: 'episode',
          value: { it: 'Nessuna casata', en: 'No house' },
        },
      ],
      relationships: season8Relationships.alanna, // #2649
    },
    // #2647 end.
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
      relationships: season8Relationships.martha, // #2653
    },
    // #2651 end.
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
      relationships: season8Relationships.ebrose, // #2657
    },
    // #2655 end.
  }),
  entries: [
    // #2647: King's Landing. Each record is the show's alone, and chapter
    // 344 only orders it.
    //
    // "Winterfell" (episode 68): in King's Landing Craya tells Dirah that a
    // soldier named Eddie survived the Goldroad with his face burned off
    // (Game of Thrones Wiki, Craya, Dirah, Eddie and Marei: reported speech,
    // an owner check; no page quotes the line). He is not seen there. He is
    // first seen, unnamed, at the soldiers' campfire in "Dragonstone"
    // (episode 61), a floor: the seventh stage's south inventory (#2570)
    // kept him pending, as no page read had his name said there. The books
    // have no Eddie. Italian: the name is kept, as no Italian Wikipedia page
    // or section has him. Ocher, for the campfire's flame.
    {
      id: 'eddie',
      kind: 'character',
      source: 'episode',
      revealedAtEpisode: 68,
      revealedAtChapter: 344,
      name: { it: 'Eddie', en: 'Eddie' },
      summary: {
        it: 'Soldato dei Lannister. Il fuoco di Drogon gli ha bruciato via il volto.',
        en: 'A Lannister soldier whose face Drogon’s fire burned away.',
      },
      visual: { art: 'eddie', tint: 'ocher' },
    },
    // A named corpse (#2601). "The Bells" (episode 72), her one scene: a man
    // asks Arya "Alanna?! Have you seen my wife?!" (Game of Thrones Wiki,
    // Alanna, quote cited to the episode). Her page lists her as a corpse in
    // the episode, played uncredited by Kim Chapman. The synopsis does not
    // name her. The books have no Alanna. Italian: the name is kept, as no
    // Italian Wikipedia page or section has her.
    {
      id: 'alanna',
      kind: 'character',
      source: 'episode',
      revealedAtEpisode: 72,
      revealedAtChapter: 344,
      name: { it: 'Alanna', en: 'Alanna' },
      summary: {
        it: 'Una donna di Approdo del Re, cercata dal marito durante la battaglia per la città.',
        en: 'A woman of King’s Landing whose husband searched for her during the battle for the city.',
      },
      visual: { art: 'alanna', tint: 'sand' },
    },
    // #2647 end.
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
