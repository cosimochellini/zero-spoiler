import type { OnePieceEntity } from './saga'

/**
 * The groups the Fish-Man Island saga's characters add (#2015): `./factions`
 * spreads them in. Their scenes, doubts and members are in
 * `docs/content-provenance/one-piece-factions-fish-man-island.md`.
 */
export const FISH_MAN_ISLAND_GROUPS: OnePieceEntity[] = [
  {
    // The caption that introduces Caribou. Held to the brothers' records.
    id: 'caribou-pirates',
    kind: 'faction',
    revealedAtEpisode: 519,
    revealedAtChapter: 602,
    name: { it: 'Pirati di Caribou', en: 'Caribou Pirates' },
    summary: {
      it: 'La ciurma dei fratelli Caribou e Coribou, entrambi capitani. Si presenta a Sabaody tra i pirati che vogliono unirsi ai Cappello di Paglia.',
      en: 'The crew of the brothers Caribou and Coribou, both captains. It turns up at Sabaody among the pirates who want to join the Straw Hats.',
    },
    visual: { art: 'caribou-pirates', tint: 'violet' },
  },
  {
    // Hammond gives the choice. Held to his own record.
    id: 'new-fish-man-pirates',
    kind: 'faction',
    revealedAtEpisode: 527,
    revealedAtChapter: 610,
    name: { it: 'Nuova Banda degli Uomini-Pesce', en: 'New Fish-Man Pirates' },
    summary: {
      it: 'Una ciurma di uomini-pesce. Ferma i Cappello di Paglia all’ingresso dell’Isola degli Uomini-Pesce e dice loro di unirsi o morire.',
      en: 'A crew of fish-men. It stops the Straw Hats at the entrance to Fish-Man Island and tells them to join or die.',
    },
    visual: { art: 'new-fish-man-pirates', tint: 'ocher' },
  },
  {
    // Trumpets announce its princes. Held to the first member's record in each
    // medium: the princes for episodes, Neptune and Megalo for chapters.
    id: 'ryugu-kingdom',
    kind: 'faction',
    revealedAtEpisode: 529,
    revealedAtChapter: 611,
    name: { it: 'Regno di Ryugu', en: 'Ryugu Kingdom' },
    summary: {
      it: 'Il regno dell’Isola degli Uomini-Pesce. I suoi tre principi vengono di persona alla Baia delle Sirene a cercare chi è entrato illegalmente sull’isola.',
      en: 'The kingdom of Fish-Man Island. Its three princes come to Mermaid Cove in person, looking for whoever entered the island illegally.',
    },
    visual: { art: 'ryugu-kingdom', tint: 'cyan' },
  },
  {
    // Chapter 613 has the name. Episode 532 adapts the scene, but its page
    // does not use it: in doubt. Held to the records of chapter 615.
    id: 'flying-pirates',
    kind: 'faction',
    revealedAtEpisode: 532,
    revealedAtChapter: 615,
    name: { it: 'Pirati Volanti', en: 'Flying Pirates' },
    summary: {
      it: 'La ciurma di Van Der Decken IX, a bordo dell’Olandese Volante. Il gigante Wadatsumi e la rana pescatrice Lucetto servono il capitano.',
      en: 'Vander Decken IX’s crew, aboard the Flying Dutchman. The giant Wadatsumi and the anglerfish Ankoro serve its captain.',
    },
    visual: { art: 'flying-pirates', tint: 'green' },
  },
  {
    // Jinbe tells how Fisher Tiger founded it.
    id: 'sun-pirates',
    kind: 'faction',
    revealedAtEpisode: 540,
    revealedAtChapter: 620,
    name: { it: 'Pirati del Sole', en: 'Sun Pirates' },
    summary: {
      it: 'La ciurma che Fisher Tiger fonda con gli uomini-pesce che ha liberato a Mary Geoise. Il suo simbolo è un sole.',
      en: 'The crew Fisher Tiger founds with the fish-men he has freed at Mary Geoise. Its symbol is a sun.',
    },
    visual: { art: 'sun-pirates', tint: 'red' },
  },
]
