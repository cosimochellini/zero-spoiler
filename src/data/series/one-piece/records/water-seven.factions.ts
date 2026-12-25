import type { OnePieceEntity } from './saga'

/**
 * The groups the Water Seven saga's characters add (#2012): `./factions`
 * spreads them in. Their scenes, doubts and members are in
 * `docs/content-provenance/one-piece-factions-water-seven.md`.
 */
export const WATER_SEVEN_GROUPS: OnePieceEntity[] = [
  {
    // The crew challenges the Straw Hats. Held to Foxy’s own record.
    id: 'foxy-pirates',
    kind: 'faction',
    revealedAtEpisode: 208,
    revealedAtChapter: 307,
    name: { it: 'Pirati di Foxy', en: 'Foxy Pirates' },
    summary: {
      it: 'La ciurma di Foxy. Sfida altri pirati al Davy Back Fight, una gara in cui chi vince prende compagni all’equipaggio che perde.',
      en: 'Foxy’s crew. It challenges other pirates to the Davy Back Fight, a contest where the winner takes crewmates from the loser.',
    },
    visual: { art: 'foxy-pirates', tint: 'vermilion' },
  },
  {
    // The men who come for Zoro say who they are.
    id: 'franky-family',
    kind: 'faction',
    revealedAtEpisode: 231,
    revealedAtChapter: 325,
    name: { it: 'Franky Family', en: 'Franky Family' },
    summary: {
      it: 'Cacciatori di taglie di Water Seven. Salgono sulla Going Merry per la taglia di Zoro.',
      en: 'Bounty hunters in Water Seven. They board the Going Merry for the reward on Zoro.',
    },
    visual: { art: 'franky-family', tint: 'cyan' },
  },
  {
    // The flashback of Tom’s yard. Held to his own record.
    id: 'toms-workers',
    kind: 'faction',
    revealedAtEpisode: 248,
    revealedAtChapter: 357,
    name: { it: 'Tom’s Workers', en: 'Tom’s Workers' },
    summary: {
      it: 'Il cantiere che Tom aveva a Water Seven. Kokoro ne era la segretaria, e Iceburg e Franky ci sono cresciuti come allievi di Tom.',
      en: 'The shipyard Tom had in Water Seven. Kokoro was its secretary, and Iceburg and Franky grew up there as Tom’s apprentices.',
    },
    visual: { art: 'toms-workers', tint: 'ocher' },
  },
  {
    // The flashback of Robin’s childhood. Held to Clover’s own record.
    id: 'scholars-of-ohara',
    kind: 'faction',
    revealedAtEpisode: 275,
    revealedAtChapter: 392,
    name: { it: 'Studiosi di Ohara', en: 'Scholars of Ohara' },
    summary: {
      it: 'Gli archeologi di Ohara, vent’anni prima. Studiavano la storia nella biblioteca dell’Albero della Conoscenza, e Clover era il loro professore.',
      en: 'The archaeologists of Ohara, twenty years earlier. They studied history in the library of the Tree of Knowledge, and Clover was their professor.',
    },
    visual: { art: 'scholars-of-ohara', tint: 'teal' },
  },
]
