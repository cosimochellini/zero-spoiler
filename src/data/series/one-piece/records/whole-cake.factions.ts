import type { OnePieceEntity } from './saga'

/**
 * The groups the Whole Cake Island saga's characters add (#2420): `./factions`
 * spreads each into the saga that names it. Their scenes, doubts and members
 * are in `docs/content-provenance/one-piece-factions-whole-cake.md`.
 */
export const WHOLE_CAKE_GROUPS: Record<
  'summitWar' | 'wholeCake',
  OnePieceEntity[]
> = {
  summitWar: [
    {
      // Dadan’s household lives outside its walls, and the memory of the three
      // boys tells of it.
      id: 'goa-kingdom',
      kind: 'faction',
      revealedAtEpisode: 496,
      revealedAtChapter: 584,
      name: { it: 'Regno di Goa', en: 'Goa Kingdom' },
      summary: {
        it: 'Un regno dell’East Blue, con una discarica fuori dalle mura. Ace e Rufy crescono lì intorno.',
        en: 'A kingdom of the East Blue, with a rubbish tip outside its walls. Ace and Luffy grow up around it.',
      },
      visual: { art: 'goa-kingdom', tint: 'green' },
    },
  ],
  wholeCake: [
    {
      // The crew walks into its ruined city.
      id: 'mokomo-dukedom',
      kind: 'faction',
      revealedAtEpisode: 753,
      revealedAtChapter: 807,
      name: { it: 'Ducato di Mokomo', en: 'Mokomo Dukedom' },
      summary: {
        it: 'Il paese di Zo, un’isola sulla schiena di un elefante gigantesco. I Cappello di Paglia lo trovano in rovina.',
        en: 'The country on Zou, an island on the back of a giant elephant. The Straw Hats find it in ruins.',
      },
      visual: { art: 'mokomo-dukedom', tint: 'orange' },
    },
    {
      // Wanda warns that they will show an intruder no mercy.
      id: 'whale-forest-guardians',
      kind: 'faction',
      revealedAtEpisode: 754,
      revealedAtChapter: 805,
      name: { it: 'Guardiani', en: 'Guardians' },
      commonWord: true,
      summary: {
        it: 'Visoni che fanno la guardia alla Foresta della Balena, a Zo. Attaccano chiunque ci entri.',
        en: 'Minks who guard the Whale Forest on Zou. They attack anyone who enters it.',
      },
      visual: { art: 'whale-forest-guardians', tint: 'teal' },
    },
    {
      // Shishilian is introduced as one of them; the raid shows them in episode
      // 758.
      id: 'inuarashi-musketeers',
      kind: 'faction',
      revealedAtEpisode: 758,
      revealedAtChapter: 808,
      name: { it: 'Moschettieri di Cane-tempesta', en: 'Inuarashi Musketeers' },
      summary: {
        it: 'I soldati del duca Cane-tempesta, nel Ducato di Mokomo. Il loro capitano è Sicilian.',
        en: 'The soldiers of Duke Inuarashi, in the Mokomo Dukedom. Shishilian is their captain.',
      },
      visual: { art: 'inuarashi-musketeers', tint: 'ocher' },
    },
    {
      // Sanji’s promised bride is told to be of it.
      id: 'charlotte-family',
      kind: 'faction',
      revealedAtEpisode: 763,
      revealedAtChapter: 812,
      name: { it: 'Famiglia Charlotte', en: 'Charlotte family' },
      summary: {
        it: 'La famiglia della sposa promessa a Sanji. L’invito alle nozze arriva da Big Mom.',
        en: 'The family of the bride promised to Sanji. The invitation to the wedding comes from Big Mom.',
      },
      visual: { art: 'charlotte-family', tint: 'pink' },
    },
    {
      // Sanji is told to be its third son.
      id: 'vinsmoke-family',
      kind: 'faction',
      revealedAtEpisode: 763,
      revealedAtChapter: 812,
      name: { it: 'Famiglia Vinsmoke', en: 'Vinsmoke family' },
      summary: {
        it: 'La famiglia di Sanji, che ne è il terzo figlio. Per lui è stato combinato un matrimonio.',
        en: 'Sanji’s family. He is its third son, and a wedding has been arranged for him.',
      },
      visual: { art: 'vinsmoke-family', tint: 'ice' },
    },
    {
      // The crew learns whose army it is.
      id: 'germa-66',
      kind: 'faction',
      revealedAtEpisode: 765,
      revealedAtChapter: 815,
      name: { it: 'Germa 66', en: 'Germa 66' },
      summary: {
        it: 'Un esercito della malavita, comandato dalla famiglia Vinsmoke.',
        en: 'An army of the underworld, commanded by the Vinsmoke family.',
      },
      visual: { art: 'germa-66', tint: 'blue' },
    },
    {
      // The carriage they step out of is episode 830 and chapter 860; the
      // episode names them there, the manga in chapter 861.
      id: 'underworld-emperors',
      kind: 'faction',
      revealedAtEpisode: 830,
      revealedAtChapter: 861,
      name: { it: 'Signori della malavita', en: 'Emperors of the Underworld' },
      summary: {
        it: 'Le persone più potenti della malavita. Big Mom le ha invitate alle nozze di Pudding.',
        en: 'The most powerful people in the underworld. Big Mom has invited them to Pudding’s wedding.',
      },
      visual: { art: 'underworld-emperors', tint: 'violet' },
    },
    {
      // The flashback opens on it.
      id: 'sheeps-house',
      kind: 'faction',
      revealedAtEpisode: 836,
      revealedAtChapter: 866,
      name: { it: 'Casa delle Pecorelle', en: 'Sheep’s House' },
      summary: {
        it: 'Una casa per bambini smarriti a Erbaf, diretta da Mamma Carmel. Accoglie tutte le razze.',
        en: 'A home for lost children on Elbaph, run by Mother Carmel. It takes in every race.',
      },
      visual: { art: 'sheeps-house', tint: 'yellow' },
    },
  ],
}
