import type { Relationship, Timeline } from '~/data/types'

/**
 * The relationships of the characters season 4 files (#1745), one cast group
 * per child, King's Landing first (#1763). Chapters are the site's absolute
 * ones: A Storm of Swords' chapter N (prologue 0) is 144 + N. An entry
 * without `source` reads in both media; a fact one medium alone tells sits
 * in an entry of its own. A returning character's stage-4 snapshots stay in
 * the relationships file of the module that first filed it
 * (`season-1.relationships.ts`, `season-2.relationships.ts`,
 * `season-3.relationships.ts`). The pages read are in
 * docs/content-provenance/game-of-thrones-relationships.json.
 */
const kingsLanding = {
  // Taena Merryweather (books only)
  taeCersei: {
    character: 'cersei-lannister',
    type: { en: 'Queen', it: 'Regina' },
    summary: {
      en: 'The queen, who calls her as a witness at Tyrion’s trial.',
      it: 'La regina, che la chiama a testimoniare al processo di Tyrion.',
    },
  },
  taeTyrion: {
    character: 'tyrion-lannister',
    type: { en: 'Accused', it: 'Accusato' },
    summary: {
      en: 'The dwarf on trial for the king’s death. She swears she saw him drop something into the king’s cup.',
      it: 'Il nano processato per la morte del re. Giura di averlo visto versare qualcosa nella coppa del re.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * The Eyrie (#1765): Oswell Kettleblack, the books' alone. Sansa V (chapter
 * 205) has him row Sansa and Dontos out to Petyr's ship; Sansa VI (212), his
 * gate, has Petyr show him to Sansa as the Kettleblacks' father (A Wiki of
 * Ice and Fire, Chapters 61 and 68 and Oswell Kettleblack).
 */
const eyrie = {
  oswPetyr: {
    character: 'petyr-baelish',
    type: { en: 'Lord he serves', it: 'Signore che serve' },
    summary: {
      en: 'The lord he rows for. On Petyr’s advice he sent his three sons to King’s Landing.',
      it: 'Il signore per cui rema. Su consiglio di Petyr ha mandato i suoi tre figli ad Approdo del Re.',
    },
  },
  oswSansa: {
    character: 'sansa-stark',
    type: { en: 'Passenger', it: 'Passeggera' },
    summary: {
      en: 'The girl he rows out to Petyr’s ship the night the king dies, then ashore in the Fingers. Petyr has her look at him until she knows him.',
      it: 'La ragazza che porta in barca alla nave di Petyr la notte in cui muore il re, e poi a riva alle Dita. Petyr le fa osservare Oswell finché lei non lo riconosce.',
    },
  },
  oswDontos: {
    character: 'dontos-hollard',
    type: { en: 'Passenger', it: 'Passeggero' },
    summary: {
      en: 'The fool he rows out to the ship with Sansa. There, instead of paying him, Petyr has him killed with crossbows.',
      it: 'Il buffone che porta in barca alla nave insieme a Sansa. Lì, invece di pagarlo, Petyr lo fa uccidere a colpi di balestra.',
    },
  },
  oswOsmund: {
    character: 'osmund-kettleblack',
    type: { en: 'Son', it: 'Figlio' },
    summary: {
      en: 'One of the three sons he sent to King’s Landing, a knight in the queen’s service.',
      it: 'Uno dei tre figli che ha mandato ad Approdo del Re, un cavaliere al servizio della regina.',
    },
  },
} satisfies Record<string, Relationship>

export const season4Relationships = {
  // King's Landing (#1763). Books only: Tyrion IX (chapter 210), the trial.
  // The show has no Taena; episode 36, its trial, only orders the entry.
  'taena-merryweather': [
    {
      episode: 36,
      chapter: 210,
      source: 'chapter',
      value: [kingsLanding.taeCersei, kingsLanding.taeTyrion],
    },
  ],
  // The Eyrie (#1765). Books only: Sansa VI (chapter 212), his gate. The
  // show has no Oswell; episode 35 only orders the entry.
  'oswell-kettleblack': [
    {
      episode: 35,
      chapter: 212,
      source: 'chapter',
      value: [eyrie.oswPetyr, eyrie.oswSansa, eyrie.oswDontos, eyrie.oswOsmund],
    },
  ],
} satisfies Record<string, Timeline<Relationship[]>>
