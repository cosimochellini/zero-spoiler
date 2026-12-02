import type { Story, Timeline } from '~/data/types'

import { inBooks } from './chronicle'

/**
 * Season 4 and the rest of *A Storm of Swords*: the stories of the characters
 * the fourth stage files (#1739), each at the first episode and the first
 * site chapter by whose end the reader knows all of it, on the earlier
 * seasons' rules (`season-1.chronicle.ts` to `season-3.chronicle.ts`). A
 * returning character's stage-4 stories go in the module that first filed
 * them, so this one holds only the stage's new cast.
 *
 * The King's Landing cast (#1771) comes first. The show and the books tell
 * the royal wedding, the trial, the escape and the deaths of Tywin and Shae
 * in different scenes, so every story is one medium's. A show story sits at
 * the King's Landing chapter its episode adapts: Tyrion VI, 197, stays with
 * the third stage's episode 30; Tyrion VII, 202, for the Shae scenes of 31
 * and 32; Jaime VII, 206, for the Red Keep of 31 and the sept of 33; Jaime
 * VIII, 211, for the White Book of 31; Tyrion VIII, 204, for the wedding of
 * 32; Sansa V, 205, for Dontos's 33; Tyrion IX, 210, for the cell and the
 * judges of 33, 36 and 37; Jaime IX, 216, for the crowning and Margaery of
 * 34 and 35; Tyrion X, 214, for the trial's end of 36 and the combat of 38;
 * Tyrion XI, 221, for Jaime's visit of 34 and the escape of 40. A book story
 * sits at the episode that adapts its chapter: 30 for Tyrion VI, 32 for
 * Sansa IV and Tyrion VIII, 33 for Sansa V and the sept of Jaime VII, 31 for
 * the rest of Jaime VII, 35 for Jaime IX (Tommen's king step), 36 for Tyrion
 * IX (Taena's gate) and Shae's testimony, 37 for Bronn's betrothal, 38 for
 * Tyrion X's combat and 40 for Tyrion XI. Taena Merryweather is the books'
 * alone, so her one story is a book story, at her gate.
 *
 * Dorne's visitors (#1772) file no new character: Oberyn's and Ellaria's
 * stories go in `season-3.chronicle.ts`, Gregor's in `season-1.chronicle.ts`.
 * The show and the books tell Oberyn's arrival, his bargain and the trial by
 * combat in different scenes, so here too every story is one medium's. A
 * show story sits at the chapter its scene adapts, on the King's Landing
 * pins: Tyrion V, 182, for Oberyn's arrival in 31; Tyrion VIII, 204, for the
 * wedding of 32; Tyrion IX, 210, for the bargain of 33 and the cells of 37;
 * Jaime IX, 216, for the gardens of 35; Tyrion X, 214, for the trial of 36
 * and the combat of 38. Gregor's 40 sits at Cersei II of A Feast for Crows,
 * 233, the chapter that tells Qyburn and the venom (#852), as Qyburn's step
 * does. A book story sits at the episode that adapts its chapter, or at 31,
 * Oberyn's show gate, when it names him: Tyrion VI (197) and Jaime VII (206)
 * at 31, Sansa IV and Tyrion VIII (203, 204) at 32, Tyrion IX (210) at 37,
 * and Tyrion X and Jaime IX (214, 216) at 38, after the combat they follow.
 *
 * Brienne, Pod and Jaime’s road (#1775) files no new character either:
 * Jaime’s, Podrick’s and Hot Pie’s stories go in `season-1.chronicle.ts`,
 * Brienne’s in `season-2.chronicle.ts`, Qyburn’s and Steelshanks Walton’s in
 * `season-3.chronicle.ts`. The show sends Brienne out with Podrick; the books
 * send her alone at Jaime IX (216), and Podrick and her search wait for A
 * Feast for Crows. A show story in King’s Landing sits at the chapter its
 * scene adapts, on the King’s Landing pins; one on Brienne’s road at the
 * Brienne chapter of A Feast for Crows its episode page lists (#852):
 * Brienne III (240) for 35, Brienne VI (257) for 37 and Brienne VIII (268)
 * for 40. Qyburn’s 40 sits at Cersei II (233), as Gregor’s does. A book
 * story sits at the episode that adapts its chapter: 33 for Jaime VII (206,
 * the sept), 32 for Jaime VIII (211, after the show’s 31), 35 for Jaime IX
 * (216), 38 for Tyrion X (214) and 40 for Tyrion XI (221); Brienne’s and
 * Steelshanks’s 206 at 31.
 */
export const season4Chronicles = {
  // King’s Landing (#1771).
  'taena-merryweather': [
    inBooks(
      [36, 210],
      { it: 'La testimone della regina', en: 'The queen’s witness' },
      {
        it: 'Taena Merryweather è la moglie di lord Merryweather, venuto ad Approdo del Re con l’esercito dei Tyrell per il fidanzamento di [[margaery-tyrell|Margaery]] con re [[joffrey-baratheon|Joffrey]]. È al banchetto di nozze in cui il re muore. Al processo a [[tyrion-lannister|Tyrion]] è una dei molti testimoni di [[cersei-lannister|Cersei]], e giura di aver visto Tyrion versare qualcosa nel vino del re.',
        en: 'Taena Merryweather is the wife of Lord Merryweather, who came to King’s Landing with the Tyrell host for [[margaery-tyrell|Margaery]]’s betrothal to King [[joffrey-baratheon|Joffrey]]. She is at the wedding feast where the king dies. At [[tyrion-lannister|Tyrion]]’s trial she is one of [[cersei-lannister|Cersei]]’s many witnesses, and swears that she saw Tyrion drop something into the king’s wine.',
      },
    ),
  ],
} satisfies Record<string, Timeline<Story>>
