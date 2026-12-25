import type { OnePieceEntity } from './saga'

/**
 * The groups the Wano saga's characters add (#2017): `./factions` spreads them
 * in. Their scenes, doubts and members are in
 * `docs/content-provenance/one-piece-factions-wano.md`.
 */
export const WANO_GROUPS: OnePieceEntity[] = [
  {
    // Holdem takes the travellers for some of them.
    id: 'mt-atama-thieves',
    kind: 'faction',
    revealedAtEpisode: 912,
    revealedAtChapter: 917,
    name: { it: 'Briganti della Testa montuosa', en: 'Mt. Atama Thieves' },
    summary: {
      it: 'La banda guidata da Shutenmaru. Ruba il cibo dalla fattoria dello shogun.',
      en: 'The gang led by Shutenmaru. They steal food from the shogun’s farm.',
    },
    visual: { art: 'mt-atama-thieves', tint: 'ocher' },
  },
  {
    // Three of its men ask Sanji for money at his soba stand.
    id: 'kyoshiro-family',
    kind: 'faction',
    revealedAtEpisode: 920,
    revealedAtChapter: 927,
    name: { it: 'Famiglia Kyoshiro', en: 'Kyoshiro family' },
    summary: {
      it: 'La yakuza della Capitale fiorita. Fa pagare la propria protezione a chi ha un’attività e distrugge il banco di chi rifiuta.',
      en: 'The yakuza of the Flower Capital. They make shopkeepers pay for their protection and wreck the stall of anyone who refuses.',
    },
    visual: { art: 'kyoshiro-family', tint: 'lavender' },
  },
  {
    // They corner Robin in the castle.
    id: 'orochi-oniwabanshu',
    kind: 'faction',
    revealedAtEpisode: 925,
    revealedAtChapter: 931,
    name: { it: 'Guardiani del cortile di Orochi', en: 'Orochi Oniwabanshu' },
    summary: {
      it: 'I ninja che servono in segreto lo shogun Orochi. Sorprendono Robin mentre fruga nel suo castello.',
      en: 'The ninja who serve the shogun Orochi in secret. They catch Robin searching his castle.',
    },
    visual: { art: 'orochi-oniwabanshu', tint: 'violet' },
  },
  {
    // Sengoku tells the Marines about them.
    id: 'rocks-pirates',
    kind: 'faction',
    revealedAtEpisode: 958,
    revealedAtChapter: 957,
    name: { it: 'Pirati Rocks', en: 'Rocks Pirates' },
    summary: {
      it: 'Una ciurma così violenta che i suoi uomini si combattevano a bordo della stessa nave. Garp e Roger unirono le forze per sconfiggerla a God Valley.',
      en: 'A crew so violent that its members fought one another aboard the same ship. Garp and Roger joined forces to defeat it at God Valley.',
    },
    visual: { art: 'rocks-pirates', tint: 'red' },
  },
  {
    // Kin’emon steals from them. No episode’s prose names them.
    id: 'hyogoro-family',
    kind: 'faction',
    revealedAtEpisode: 960,
    revealedAtChapter: 960,
    name: { it: 'Famiglia Hyogoro', en: 'Hyogoro family' },
    summary: {
      it: 'La yakuza di Hyogoro nella Capitale fiorita, ai tempi in cui Oden era giovane.',
      en: 'Hyogoro’s yakuza in the Flower Capital, in the days when Oden was young.',
    },
    visual: { art: 'hyogoro-family', tint: 'sand' },
  },
  {
    // Kawamatsu tells of Ringo; the anime names the daimyo families later, too
    // far apart to anchor the chapter table.
    id: 'shimotsuki-family',
    kind: 'faction',
    revealedAtEpisode: 965,
    revealedAtChapter: 953,
    unanchored: true,
    name: { it: 'Famiglia Shimotsuki', en: 'Shimotsuki family' },
    summary: {
      it: 'Una famiglia che un tempo governava due regioni del Paese di Wano, Ringo e Hakumai.',
      en: 'A family that once ruled two regions of Wano, Ringo and Hakumai.',
    },
    visual: { art: 'shimotsuki-family', tint: 'cyan' },
  },
]
