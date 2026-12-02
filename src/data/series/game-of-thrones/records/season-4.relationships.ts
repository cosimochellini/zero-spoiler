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
} satisfies Record<string, Timeline<Relationship[]>>
