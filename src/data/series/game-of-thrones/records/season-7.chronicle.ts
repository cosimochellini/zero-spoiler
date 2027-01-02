import type { Story, Timeline } from '~/data/types'

import { onScreen } from './media'

/**
 * Season 7: the stories of the characters the seventh stage files (#2552),
 * by id, for episodes 61 to 67 (#2763). No book tells the season, so every
 * story is the show's alone (`onScreen` in `./media`), at its episode, and
 * chapter 344, the books' last site chapter, only orders it (#852): a book
 * reader at 344 meets none. `chronicled` in `./saga` hands each list to its
 * dossier in `season-7.ts`. A returning character's season-7 stories go in
 * the module that first filed them (`season-1.chronicle.ts` to `season-6.chronicle.ts`). The sources are in
 * `scripts/chronicle-sources-got-7.mjs`.
 */
export const season7Chronicles = {
  // Winterfell and the North (#2767).
  'ned-umber': [
    onScreen(
      [61, 344],
      { it: 'La fedeltà rinnovata', en: 'Fealty renewed' },
      {
        it: 'Ned Umber, un ragazzo, siede tra i lord al primo consiglio di [[jon-snow|Jon]] a Grande Inverno. La sua casata ha combattuto per i Bolton, e [[sansa-stark|Sansa]] chiede a Jon di dare Ultimo Focolare a una famiglia fedele, ma Jon non vuole punire un figlio per la scelta del padre. Jon chiama avanti Ned Umber insieme a una giovane Karstark, e i due ragazzi si presentano al re, spaventati. Jon chiede loro di giurare di nuovo fedeltà a Casa Stark. Il ragazzo e la ragazza si inginocchiano e giurano, e Ned Umber conserva Ultimo Focolare.',
        en: 'Ned Umber, a boy, sits among the lords at [[jon-snow|Jon]]’s first council in Winterfell. His house fought for the Boltons, and [[sansa-stark|Sansa]] asks Jon to give Last Hearth to a loyal family, but Jon will not punish a son for what his father chose. Jon calls Ned Umber forward with a young Karstark, and the two children come before the king, afraid. Jon asks them to swear fealty to House Stark again. The boy and the girl kneel and swear, and Ned Umber keeps Last Hearth.',
      },
    ),
  ],
} satisfies Record<string, Timeline<Story>>
