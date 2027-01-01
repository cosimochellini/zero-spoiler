import type { Story, Timeline } from '~/data/types'

/**
 * Season 8: the stories of the characters the eighth stage files (#2636),
 * by id, for episodes 68 to 73 (#2763). No book tells the season, so every
 * story is the show's alone (`onScreen` in `./media`), at its episode, and
 * chapter 344, the books' last site chapter, only orders it (#852): a book
 * reader at 344 meets none. `chronicled` in `./saga` hands each list to its
 * dossier in `season-8.ts`. A returning character's season-8 stories go in
 * the module that first filed them (`season-1.chronicle.ts` to `season-7.chronicle.ts`). The sources are in
 * `scripts/chronicle-sources-got-7.mjs`.
 */
export const season8Chronicles = {} satisfies Record<string, Timeline<Story>>
