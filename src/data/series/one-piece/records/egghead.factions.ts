import type { OnePieceEntity } from './saga'

/**
 * The groups the Egghead saga's characters add (#2018), by the saga that names
 * each: `./factions` spreads them in. Their scenes, doubts and members are in
 * `docs/content-provenance/one-piece-factions-egghead.md`.
 */
export const EGGHEAD_GROUPS = {
  wholeCake: [
    // Its queen dowager is among the guests of the Reverie.
    {
      id: 'sorbet-kingdom',
      kind: 'faction',
      revealedAtEpisode: 888,
      revealedAtChapter: 908,
      name: { it: 'Regno di Sorbet', en: 'Sorbet Kingdom' },
      summary: {
        it: 'Un regno del Governo Mondiale, un tempo governato da Orso Bartholomew.',
        en: 'A kingdom of the World Government, once ruled by Bartholomew Kuma.',
      },
      visual: { art: 'sorbet-kingdom', tint: 'flamingo' },
    },
  ],
  wano: [
    // Brannew names it to the Marines. The anime’s prose has it only when
    // Vegapunk is introduced, too far apart to anchor the chapter table.
    {
      id: 'ssg',
      kind: 'faction',
      revealedAtEpisode: 1096,
      revealedAtChapter: 957,
      unanchored: true,
      name: {
        it: 'Special Science Group (SSG)',
        en: 'Special Science Group (SSG)',
      },
      summary: {
        it: 'La divisione scientifica della Marina. Il Governo Mondiale conta sul suo lavoro per sostituire la Flotta dei Sette.',
        en: 'The Marines’ science division. The World Government counts on its work to replace the Seven Warlords.',
      },
      visual: { art: 'ssg', tint: 'cyan' },
    },
  ],
  egghead: [
    // Lucci speaks of its lost ship. No episode’s prose names it, so the anime
    // waits for the agents to be found, too late to anchor the chapter table.
    {
      id: 'cp8',
      kind: 'faction',
      revealedAtEpisode: 1108,
      revealedAtChapter: 1068,
      unanchored: true,
      name: { it: 'Cipher Pol 8', en: 'Cipher Pol 8' },
      summary: {
        it: 'Una sezione dei servizi segreti del Governo Mondiale. Una nave con i suoi agenti scompare a Egghead.',
        en: 'A branch of the World Government’s intelligence service. A ship of its agents goes missing at Egghead.',
      },
      visual: { art: 'cp8', tint: 'blue' },
    },
    // The cover of chapter 1078. No episode shows it.
    {
      id: 'neo-mads',
      kind: 'faction',
      revealedAtEpisode: 1111,
      revealedAtChapter: 1078,
      source: 'chapter',
      name: { it: 'NEO MADS', en: 'NEO MADS' },
      summary: {
        it: 'Un gruppo di scienziati fondato da Judge e Caesar, che hanno fatto di Vegapunk il nemico comune.',
        en: 'A group of scientists founded by Judge and Caesar, who have made Vegapunk their common enemy.',
      },
      visual: { art: 'neo-mads', tint: 'acid' },
    },
  ],
} satisfies Record<string, OnePieceEntity[]>
