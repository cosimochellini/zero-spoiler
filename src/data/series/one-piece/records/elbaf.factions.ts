import type { OnePieceEntity } from './saga'

/**
 * The groups the Elbaph saga's characters add (#2019): `./factions` spreads
 * them in. Their scenes, doubts and members are in
 * `docs/content-provenance/one-piece-factions-elbaf.md`.
 */
export const ELBAF_GROUPS: OnePieceEntity[] = [
  {
    // Dorry and Brogy tell of the fruit handed down in it.
    id: 'elbaph-royal-family',
    kind: 'faction',
    revealedAtEpisode: 1160,
    revealedAtChapter: 1130,
    name: { it: 'Famiglia reale di Erbaf', en: 'Elbaph royal family' },
    summary: {
      it: 'La famiglia che regna sui giganti di Erbaf. Al suo interno si tramanda un frutto del diavolo leggendario.',
      en: 'The family that reigns over the giants of Elbaph. A legendary devil fruit is handed down in it.',
    },
    visual: { art: 'elbaph-royal-family', tint: 'ice' },
  },
  {
    // The crew is shown around it.
    id: 'walrus-school',
    kind: 'faction',
    revealedAtEpisode: 1164,
    revealedAtChapter: 1134,
    name: { it: 'Scuola del Tricheco', en: 'Walrus School' },
    summary: {
      it: 'Una scuola per piccoli giganti a Erbaf. Ci lavorano Sauro e Ange, e Ripley insegna biologia.',
      en: 'A school for young giants on Elbaph. Saul and Ange work there, and Ripley teaches biology.',
    },
    visual: { art: 'walrus-school', tint: 'teal' },
  },
  {
    // Shamrock is told to be of it. Chapter 1137 has only his surname, so the
    // pair is too far out of step to anchor the chapter table.
    id: 'figarland-family',
    kind: 'faction',
    revealedAtEpisode: 1167,
    revealedAtChapter: 1138,
    unanchored: true,
    name: { it: 'Famiglia Figarland', en: 'Figarland family' },
    summary: {
      it: 'Una famiglia di Nobili Mondiali. Garling è uno dei Cinque Astri di Saggezza, e suo figlio Shamrock comanda i Cavalieri divini.',
      en: 'A family of World Nobles. Garling sits among the Five Elders, and his son Shamrock commands the Knights of God.',
    },
    visual: { art: 'figarland-family', tint: 'wine' },
  },
  {
    // Rocks tells of his ancestors. No episode adapts the chapter yet.
    id: 'davy-family',
    kind: 'faction',
    revealedAtEpisode: 1180,
    revealedAtChapter: 1159,
    source: 'chapter',
    name: { it: 'Famiglia Davy', en: 'Davy family' },
    summary: {
      it: 'I discendenti del pirata Davy Jones. Il Governo Mondiale cerca da tempo di nascondere che esistono.',
      en: 'The descendants of the pirate Davy Jones. The World Government has long tried to hide that they exist.',
    },
    visual: { art: 'davy-family', tint: 'azure' },
  },
]
