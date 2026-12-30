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
  dossiers: {
    // #2570: the war in the south. Every fact is the show's alone, told at
    // the record's gate or at its dated step.
    // "Stormborn" (episode 62): Cersei gathers the lords of the Reach in the
    // throne room, Randyll Tarly among them, and Jaime then meets Randyll
    // alone (the episode's "In King's Landing"); Dickon is at court beside
    // his father (Game of Thrones Wiki, Dickon Tarly). That he is Randyll's
    // son and Sam's brother is shown in "Blood of My Blood" (56), at the
    // Tarlys' table at Horn Hill, where no line read says his name.
    'dickon-tarly': {
      role: { it: 'Figlio di Randyll Tarly', en: 'Randyll Tarly’s son' },
      log: {
        it: 'È il figlio minore di Randyll Tarly e il fratello di Samwell Tarly. Ad Approdo del Re accompagna il padre alla corte della regina Cersei Lannister, che chiama a raccolta i lord dell’Altopiano. Jaime Lannister sbaglia il suo nome, e lui gli dice come si chiama.',
        en: 'He is Randyll Tarly’s younger son and Samwell Tarly’s brother. In King’s Landing he comes with his father to the court of Queen Cersei Lannister, who has summoned the lords of the Reach. Jaime Lannister gets his name wrong, and he tells him what it is.',
      },
      status: [
        { episode: 62, chapter: 344, source: 'episode', value: 'alive' },
        // "Eastwatch" (episode 65): after the battle on the Goldroad he
        // refuses to bend the knee beside his father, and Drogon burns them
        // both at Daenerys's command (the episode's "In the Reach", and its
        // Deaths).
        { episode: 65, chapter: 344, source: 'episode', value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 62,
          chapter: 344,
          source: 'episode',
          value: { it: 'Casa Tarly', en: 'House Tarly' },
        },
      ],
    },
    // #2570 end.
  },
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
        it: 'Un monumento di Approdo del Re, ormai in rovina.',
        en: 'A monument of King’s Landing, now in ruins.',
      },
      visual: { art: 'dragonpit', tint: 'sand' },
    },
    // #2551 end.
    // #2570: the war in the south. The inventory is
    // `docs/content-provenance/game-of-thrones-season-7-south.md`. Each
    // record is the show's alone, and chapter 344 only orders it.
    //
    // "Stormborn" (episode 62): at Cersei's court Jaime takes him for
    // "Rickard", "causing him to announce to both Jaime and the audience that
    // he is in fact Dickon Tarly" (Game of Thrones Wiki, the episode's Behind
    // the scenes, In King's Landing; reported speech, an owner check). His
    // own page reports only the wrong name there, and puts his correction of
    // a second wrong name, "Rickon", in "The Spoils of War" (64), the later
    // point if the scene of 62 is found to give no name. He is first seen,
    // unnamed, at Horn Hill in "Blood of My Blood" (56), a floor (the
    // sixth stage's Dorne and Reach inventory, #1961). The books name him
    // and never show him. Italian: the name is kept, as no Italian
    // Wikipedia page or section has him.
    {
      id: 'dickon-tarly',
      kind: 'character',
      source: 'episode',
      revealedAtEpisode: 62,
      revealedAtChapter: 344,
      name: { it: 'Dickon Tarly', en: 'Dickon Tarly' },
      summary: {
        it: 'Il figlio minore di Randyll Tarly, fratello di Samwell Tarly.',
        en: 'Randyll Tarly’s younger son, Samwell Tarly’s brother.',
      },
      visual: { art: 'dickon-tarly', tint: 'green' },
    },
    // #2570 end.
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
    landmark: { it: 'Rovine nella capitale', en: 'Ruins in the capital' },
    log: {
      it: 'Un giovane soldato dei Lannister che Arya Stark incontra per strada racconta di essere andato a vederla nella capitale e di averla trovata in rovina.',
      en: 'A young Lannister soldier Arya Stark meets on the road says he went to see it in the capital and found it a ruin.',
    },
    filedHere: [],
  },
  // #2551 end.
}
