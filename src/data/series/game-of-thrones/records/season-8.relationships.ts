import type { Relationship, Timeline } from '~/data/types'

/**
 * The relationships of the characters season 8 files (#2638), one cast group
 * per child: King's Landing (#2649). The stage is the show's alone, so every
 * snapshot is `source: 'episode'`, and its chapter, 344, the books' last site
 * chapter, only orders it (#852). A card opens no earlier than its owner, its
 * person and the fact it states, and stays true through the show's last
 * episode, 73.
 *
 * A returning character's stage-8 snapshots stay in the relationships file
 * of the module that first filed it (`season-1.relationships.ts` to
 * `season-7.relationships.ts`). The pages read are in
 * docs/content-provenance/game-of-thrones-relationships.json.
 */
const kingsLanding = {
  // Eddie, "Winterfell" (68), his gate. "Dragonstone" (61): he leads the
  // Lannister soldiers in a song at their campfire in the Riverlands when
  // Arya comes upon them; they share their food and wine with her, and he
  // laughs with the others when she says she is going to King's Landing to
  // kill Cersei, taking it for a joke (Game of Thrones Wiki, Eddie, citing
  // the episode). He is unnamed there, so the card waits for his gate.
  edArya68: {
    character: 'arya-stark',
    type: { en: 'Girl at the campfire', it: 'Ragazza al bivacco' },
    summary: {
      en: 'Eddard Stark’s daughter. In the Riverlands she came upon the camp as Eddie led his comrades in a song, and the soldiers shared their food and wine with her. When Arya said she was going to King’s Landing to kill Cersei, he laughed with the others, taking it for a joke.',
      it: 'La figlia di Eddard Stark. Nelle Terre dei Fiumi è arrivata all’accampamento mentre Eddie guidava i compagni in una canzone, e i soldati hanno diviso con Arya il cibo e il vino. Quando Arya ha detto che andava ad Approdo del Re per uccidere Cersei, Eddie ha riso con gli altri, credendo che scherzasse.',
    },
  },
  // "Winterfell" (68): in King's Landing Craya tells Dirah, another of the
  // women with Bronn, that Eddie survived the battle on the Goldroad, but
  // Drogon burned his face off, leaving him without eyelids (Eddie, Craya; the episode's
  // "In King's Landing" has the women talk of the Lannister men the
  // Targaryen dragon burned in that battle). The women have no record, so
  // no card names them, and the battle, with no record, stays unnamed.
  edDrogon68: {
    character: 'drogon',
    type: { en: 'Dragon that burned him', it: 'Drago che lo ha bruciato' },
    summary: {
      en: 'Daenerys’s black dragon. Eddie survived a battle against Daenerys’s army, but Drogon’s fire burned Eddie’s face away and left him without eyelids. In King’s Landing, one of the women with Bronn told another.',
      it: 'Il drago nero di Daenerys. Eddie è sopravvissuto a una battaglia contro l’esercito di Daenerys, ma il fuoco di Drogon ha bruciato via il volto di Eddie, lasciandolo senza palpebre. Ad Approdo del Re una delle donne che erano con Bronn lo ha raccontato a un’altra.',
    },
  },
  // Eddie fights in the battle on the Goldroad (Eddie), where Daenerys's
  // Dothraki ambush the Lannister army and she rides Drogon in combat
  // (Battle of the Goldroad, citing "The Spoils of War", 64, and that
  // episode's page). She never meets
  // him, so the card tells only the battle.
  edDaenerys68: {
    character: 'daenerys-targaryen',
    type: {
      en: 'Queen he fought against',
      it: 'Regina contro cui ha combattuto',
    },
    summary: {
      en: 'The Targaryen queen. Eddie fought for the Lannisters in the battle against her army, and survived it. Daenerys rode Drogon in that battle.',
      it: 'La regina Targaryen. Eddie ha combattuto per i Lannister nella battaglia contro l’esercito di Daenerys, ed è sopravvissuto. In quella battaglia Daenerys cavalcava Drogon.',
    },
  },
  // Alanna, "The Bells" (72), her gate and her death: during the battle for
  // King's Landing a man shouts for his wife Alanna and asks Arya whether she
  // has seen her (Game of Thrones Wiki, Alanna, citing the episode). The
  // husband has no record, so no card is his. How she dies is not told.
  alArya72: {
    character: 'arya-stark',
    type: {
      en: 'Stranger her husband asked',
      it: 'Sconosciuta interpellata dal marito',
    },
    summary: {
      en: 'Eddard Stark’s daughter. During the battle for King’s Landing, Alanna’s husband shouted for his wife and asked Arya whether Arya had seen her.',
      it: 'La figlia di Eddard Stark. Durante la battaglia per Approdo del Re, il marito di Alanna ha gridato il nome della moglie e ha chiesto ad Arya se avesse visto Alanna.',
    },
  },
} satisfies Record<string, Relationship>

export const season8Relationships = {
  // The show only: "Winterfell" (68), his gate (#2649).
  eddie: [
    {
      episode: 68,
      chapter: 344,
      source: 'episode',
      value: [
        kingsLanding.edArya68,
        kingsLanding.edDrogon68,
        kingsLanding.edDaenerys68,
      ],
    },
  ],
  // The show only: "The Bells" (72), her gate and her death (#2649). She
  // keeps this card to the end of the show.
  alanna: [
    {
      episode: 72,
      chapter: 344,
      source: 'episode',
      value: [kingsLanding.alArya72],
    },
  ],
} satisfies Record<string, Timeline<Relationship[]>>
