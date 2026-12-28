import type { ThronesEntity } from './saga'

/**
 * Game of Thrones' factions (#2024): one record per group of
 * `~/i18n/dictionaries/game-of-thrones/groups`, under the group's own id and
 * label. Each is spread into the season module of its earlier stage
 * (`../sagas`), so no season's heading opens sooner than its first record.
 * A gate is the first scene where a character says the house's or the
 * body's name, in each medium. Members are tagged stage by stage (#2026 to
 * #2031). The scenes behind every gate, and what is left out and why, are in
 * `docs/content-provenance/game-of-thrones-factions.md`.
 */

/** Named in season 1 or in A Game of Thrones. */
export const SEASON_1_FACTIONS: ThronesEntity[] = [
  {
    // The rangers argue about turning back in the prologue, in both media.
    id: 'nights-watch',
    kind: 'faction',
    revealedAtEpisode: 1,
    revealedAtChapter: 1,
    name: { it: 'Guardiani della notte', en: 'Night’s Watch' },
    summary: {
      it: 'Un ordine di confratelli giurati che vestono di nero. Tre dei suoi ranger sono di pattuglia in una foresta dell’estremo Nord.',
      en: 'An order of sworn brothers who dress in black. Three of its rangers are on patrol in a forest of the far north.',
    },
    visual: { art: 'nights-watch', tint: 'cyan' },
  },
  {
    // Eddard sentences the deserter "of the House Stark".
    id: 'house-stark',
    kind: 'faction',
    revealedAtEpisode: 1,
    revealedAtChapter: 2,
    name: { it: 'Casa Stark', en: 'House Stark' },
    summary: {
      it: 'La famiglia di Eddard Stark, lord di Grande Inverno e Protettore del Nord. Il suo simbolo è il metalupo.',
      en: 'The family of Eddard Stark, Lord of Winterfell and Warden of the North. Its sigil is the direwolf.',
    },
    visual: { art: 'house-stark', tint: 'ice' },
  },
  {
    // The same sentence is passed in the name of the king "of the House
    // Baratheon".
    id: 'house-baratheon',
    kind: 'faction',
    revealedAtEpisode: 1,
    revealedAtChapter: 2,
    name: { it: 'Casa Baratheon', en: 'House Baratheon' },
    summary: {
      it: 'La casata del re dei Sette Regni. Eddard Stark condanna a morte un disertore in nome del re.',
      en: 'The house of the king of the Seven Kingdoms. Eddard Stark sentences a deserter to death in the king’s name.',
    },
    visual: { art: 'house-baratheon', tint: 'ocher' },
  },
  {
    // Catelyn tells Eddard whom the king brings north with him.
    id: 'house-lannister',
    kind: 'faction',
    revealedAtEpisode: 1,
    revealedAtChapter: 3,
    name: { it: 'Casa Lannister', en: 'House Lannister' },
    summary: {
      it: 'La famiglia della regina. I suoi fratelli viaggiano verso nord con il seguito del re.',
      en: 'The queen’s family. Her brothers ride north with the king’s party.',
    },
    visual: { art: 'house-lannister', tint: 'yellow' },
  },
  {
    // Viserys tells Daenerys who will rise for their house.
    id: 'house-targaryen',
    kind: 'faction',
    revealedAtEpisode: 1,
    revealedAtChapter: 4,
    name: { it: 'Casa Targaryen', en: 'House Targaryen' },
    summary: {
      it: 'La casata reale che regnava prima dell’attuale re. I figli dell’ultimo re, Viserys e Daenerys, vivono in esilio oltre il mare.',
      en: 'The royal house that ruled before the present king. The last king’s children, Viserys and Daenerys, live in exile across the sea.',
    },
    visual: { art: 'house-targaryen', tint: 'red' },
  },
  {
    // The king's party reaches Winterfell, a white knight of his guard
    // among them.
    id: 'kingsguard',
    kind: 'faction',
    revealedAtEpisode: 1,
    revealedAtChapter: 5,
    name: { it: 'Guardia reale', en: 'Kingsguard' },
    summary: {
      it: 'I cavalieri giurati a proteggere il re, con il mantello bianco. Jaime Lannister, il fratello della regina, è uno di loro.',
      en: 'The knights sworn to guard the king, in white cloaks. Jaime Lannister, the queen’s brother, is one of them.',
    },
    visual: { art: 'kingsguard', tint: 'ivory' },
  },
  {
    // Books: Eddard asks Robert for the title the house has always held.
    // Show: Catelyn brings Tyrion to the Eyrie.
    id: 'house-arryn',
    kind: 'faction',
    revealedAtEpisode: 5,
    revealedAtChapter: 5,
    // Episode 5 adapts chapters from about 30 on, and chapter 5 is in
    // episode 1: the pair vouches for no chapter table row.
    unanchored: true,
    name: { it: 'Casa Arryn', en: 'House Arryn' },
    summary: {
      it: 'La casata di Jon Arryn, il defunto Primo Cavaliere del re.',
      en: 'The house of Jon Arryn, the late Hand of the King.',
    },
    visual: { art: 'house-arryn', tint: 'blue' },
  },
  {
    // Theon Greyjoy, Eddard's ward, at the deserter's beheading.
    id: 'house-greyjoy',
    kind: 'faction',
    revealedAtEpisode: 1,
    revealedAtChapter: 2,
    name: { it: 'Casa Greyjoy', en: 'House Greyjoy' },
    summary: {
      it: 'La casata di Theon, il pupillo di Eddard Stark.',
      en: 'The house of Theon, Eddard Stark’s ward.',
    },
    visual: { art: 'house-greyjoy', tint: 'teal' },
  },
  {
    // Books: Viserys lists the houses that will rise for him. Show: Loras
    // rides in the Hand's tourney.
    id: 'house-tyrell',
    kind: 'faction',
    revealedAtEpisode: 5,
    revealedAtChapter: 4,
    // Episode 5 adapts chapters from about 30 on; chapter 4 is in episode 1.
    unanchored: true,
    name: { it: 'Casa Tyrell', en: 'House Tyrell' },
    summary: {
      it: 'Una delle grandi casate dei Sette Regni.',
      en: 'One of the great houses of the Seven Kingdoms.',
    },
    visual: { art: 'house-tyrell', tint: 'green' },
  },
  {
    // Books: Jon jokes about a sigil for the Starks and the Tullys. Show:
    // Eddard sends men against the raiders of the Tully lands.
    id: 'house-tully',
    kind: 'faction',
    revealedAtEpisode: 6,
    revealedAtChapter: 8,
    // Episode 6 adapts chapters from about 40 on; chapter 8 is in episode 2.
    unanchored: true,
    name: { it: 'Casa Tully', en: 'House Tully' },
    summary: {
      it: 'La famiglia d’origine di Catelyn Stark, prima che sposasse Eddard.',
      en: 'Catelyn Stark’s own family, before she married Eddard.',
    },
    visual: { art: 'house-tully', tint: 'azure' },
  },
  {
    // Books: Tywin tells Tyrion that only the Freys and the Mallisters still
    // stand against him. Show: Catelyn and Robb weigh what the Freys will
    // ask for the crossing.
    id: 'house-frey',
    kind: 'faction',
    revealedAtEpisode: 9,
    revealedAtChapter: 57,
    name: { it: 'Casa Frey', en: 'House Frey' },
    summary: {
      it: 'Una casata delle Terre dei Fiumi, vassalla di Casa Tully.',
      en: 'A house of the riverlands, sworn to House Tully.',
    },
    visual: { art: 'house-frey', tint: 'lavender' },
  },
  {
    // Roose Bolton answers Robb's call to arms.
    id: 'house-bolton',
    kind: 'faction',
    revealedAtEpisode: 14,
    revealedAtChapter: 54,
    // Episode 14 adapts the second book; chapter 54 is in episode 9.
    unanchored: true,
    name: { it: 'Casa Bolton', en: 'House Bolton' },
    summary: {
      it: 'La casata di Roose Bolton, uno dei lord del Nord che rispondono alla chiamata di Robb.',
      en: 'The house of Roose Bolton, one of the northern lords who answer Robb’s call.',
    },
    visual: { art: 'house-bolton', tint: 'wine' },
  },
  {
    // Lowered (owner, 2026-12-28): Catelyn reaches the city in secret and
    // the Watch brings her to Littlefinger, whose story prints the name.
    id: 'city-watch',
    kind: 'faction',
    revealedAtEpisode: 3,
    revealedAtChapter: 19,
    name: { it: 'Guardia cittadina', en: 'City Watch' },
    summary: {
      it: 'La guardia di Approdo del Re, i cui uomini portano cappe dorate.',
      en: 'The watch of King’s Landing, whose men wear gold cloaks.',
    },
    visual: { art: 'city-watch', tint: 'yellow' },
  },
  {
    // Books: Varys tells Eddard that the Martells lust for vengeance for
    // Elia. Show: Luwin hears Bran recite the house's words.
    id: 'house-martell',
    kind: 'faction',
    revealedAtEpisode: 5,
    revealedAtChapter: 59,
    // Episode 5 adapts chapters from about 30 on; chapter 59 is in episode 9.
    unanchored: true,
    name: { it: 'Casa Martell', en: 'House Martell' },
    summary: {
      it: 'Una delle grandi casate dei Sette Regni.',
      en: 'One of the great houses of the Seven Kingdoms.',
    },
    visual: { art: 'house-martell', tint: 'orange' },
  },
  {
    // Books: Littlefinger lists the crown's creditors to the small council.
    // Show: Tyrion tells Bronn what the bank does to a king who cannot pay.
    id: 'iron-bank',
    kind: 'faction',
    revealedAtEpisode: 23,
    revealedAtChapter: 21,
    // Episode 23 adapts the third book; chapter 21 is in episode 3.
    unanchored: true,
    name: { it: 'Banca di Ferro', en: 'Iron Bank' },
    summary: {
      it: 'La banca di Braavos. La corona è in debito con lei.',
      en: 'The bank of Braavos. The crown has borrowed from it.',
    },
    visual: { art: 'iron-bank', tint: 'azure' },
  },
]

/** Named in season 4 or in A Storm of Swords. */
export const SEASON_4_FACTIONS: ThronesEntity[] = [
  {
    // Books: Arianne hears that Quentyn is hiring the company. Show: Davos
    // urges Stannis to hire it.
    id: 'golden-company',
    kind: 'faction',
    revealedAtEpisode: 33,
    revealedAtChapter: 239,
    // Episode 33 adapts the third book; chapter 239 is in the fourth.
    unanchored: true,
    name: { it: 'Compagnia Dorata', en: 'Golden Company' },
    summary: {
      it: 'Una compagnia di mercenari al di là del Mare Stretto.',
      en: 'A company of sellswords across the narrow sea.',
    },
    visual: { art: 'golden-company', tint: 'ocher' },
  },
]

/** Named in season 5 or in A Feast for Crows. */
export const SEASON_5_FACTIONS: ThronesEntity[] = [
  {
    // Books: Doran and Areo Hotah speak of Oberyn's daughters. Show: Ellaria
    // tells Doran the Sand Snakes are with her.
    id: 'sand-snakes',
    kind: 'faction',
    revealedAtEpisode: 42,
    revealedAtChapter: 228,
    name: { it: 'Serpi delle Sabbie', en: 'Sand Snakes' },
    summary: {
      it: 'Le figlie bastarde di Oberyn Martell. A Dorne vogliono vendicare il padre.',
      en: 'Oberyn Martell’s bastard daughters. In Dorne they want vengeance for their father.',
    },
    visual: { art: 'sand-snakes', tint: 'sand' },
  },
  {
    // Cersei offers to restore the Faith's armed orders.
    id: 'faith-militant',
    kind: 'faction',
    revealedAtEpisode: 44,
    revealedAtChapter: 254,
    name: { it: 'Credo Militante', en: 'Faith Militant' },
    summary: {
      it: 'Gli ordini armati della Fede dei Sette, sciolti da secoli. Cersei si offre di ripristinarli.',
      en: 'The armed orders of the Faith of the Seven, disbanded centuries ago. Cersei offers to restore them.',
    },
    visual: { art: 'faith-militant', tint: 'ivory' },
  },
]
