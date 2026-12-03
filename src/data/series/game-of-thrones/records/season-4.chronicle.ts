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
 * The Eyrie cast (#1773) follows, on the same rules. The show and the books
 * part over Sansa's escape, Lysa's wedding, the snow castle and Lysa's death,
 * so every story is again one medium's. A show story sits at the chapter its
 * episode adapts: Tyrion VII, 202, for the garden and the godswood of 31;
 * Tyrion VIII, 204, for the feast of 32; Sansa V, 205, for the ship of 33
 * and 34; Sansa VI, 212, for the Eyrie of 35; Sansa VII, 224, for the snow
 * of 37; and Sansa I of A Feast for Crows, 236, past the stage, for the
 * lords' questions of 38, which only orders those stories (#852). A book
 * story sits at the episode that adapts its chapter: 32 for Sansa IV and
 * Tyrion VIII, 33 for Sansa V, 35 for Sansa VI and 37 for Sansa VII. Oswell
 * Kettleblack is the books' alone, so his one story is a book story, at his
 * gate, 35 / 212.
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
 *
 * Arya and the Hound (#1774) file no new character either: Arya's, Sandor's
 * and Lommy's stories go in `season-1.chronicle.ts`, Polliver's and the
 * Tickler's in `season-2.chronicle.ts`. The show parts the pair at Brienne's
 * fight and lets Arya kill Polliver; the books part them after the inn at
 * the crossroads, where the Hound kills Polliver and Arya the Tickler, and
 * the Hound's wound turns to fever. So every story is one medium's, and none
 * says the Hound dies. A show story sits at the Arya chapter its episode
 * adapts: Arya XIII, 218, for 31, 37 and 40; Arya XII, 209, for 33 and for
 * the road of 35; Cat of the Canals of A Feast for Crows, 260, for the
 * Bloody Gate of 38 (#852). A book story sits at the episode that adapts its
 * part: 37 for Arya XII, 31 for the inn of Arya XIII and 40 for the road
 * after it. Rorge and Biter have no show record (#1490), so the show's 37
 * leaves them unnamed, and the harbour and the Braavosi captain stay
 * unnamed in both media.
 *
 * The Dreadfort (#1777) files no new character either: Theon's and Roose's
 * stories go in `season-1.chronicle.ts`, Ramsay's and Yara's in
 * `season-2.chronicle.ts`, Myranda's in `season-3.chronicle.ts`. The books
 * tell the Dreadfort, Theon as Reek and Moat Cailin in A Dance with Dragons,
 * past the stage (#852), and the raid and Myranda belong to the show alone,
 * so every show story sits at the Reek chapter that orders it, as the
 * group's relationships do: Reek I, 284, for the hunt of 32 (Roose's 32 at
 * Reek II, 292, where the books bring him north); Reek II, 292, for the
 * bath of 36 and Moat Cailin of 38; The Wayward Bride, 298, for Yara's raid
 * of 36. Inside the stage the books reach only Jaime IX (216), where the
 * crown legitimises Ramsay and names Roose Warden of the North, so Roose's
 * and Ramsay's book stories sit there, at episode 38, the show's
 * legitimisation (#1788). Moat Cailin opens at 38 (#1741), so the 32 and 36
 * stories call it the ironborn's stronghold that bars the road north. The
 * hunted girl, Roose's wife, the man he sends after the Stark boys and
 * Moat Cailin's commander and his killer stay unnamed (#1788).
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
  // The Eyrie (#1773).
  'oswell-kettleblack': [
    inBooks(
      [35, 212],
      { it: 'Il rematore', en: 'The oarsman' },
      {
        it: 'La notte in cui muore re [[joffrey-baratheon|Joffrey]], Oswell aspetta su una piccola barca alla riva del fiume e porta [[sansa-stark|Sansa Stark]] e ser [[dontos-hollard|Dontos]] fino alla nave di [[petyr-baelish|Petyr Baelish]]. Nelle Dita aiuta a portare a terra Sansa e Petyr. Alla torre Petyr lo fa avvicinare perché Sansa lo guardi bene, e lei lo riconosce come un Kettleblack. Petyr le racconta che, quando [[bronn|Bronn]], l’uomo di [[tyrion-lannister|Tyrion]], cercava spade da assoldare, è stato Petyr stesso a consigliare a Oswell di mandare i tre figli ad Approdo del Re, tra cui [[osmund-kettleblack|Osmund]].',
        en: 'On the night King [[joffrey-baratheon|Joffrey]] dies, Oswell waits in a skiff on the riverbank and rows [[sansa-stark|Sansa Stark]] and Ser [[dontos-hollard|Dontos]] out to [[petyr-baelish|Petyr Baelish]]’s ship. In the Fingers he helps row Sansa and Petyr ashore. At the tower Petyr calls him up so that Sansa can take a good look at him, and she knows him for a Kettleblack. Petyr tells her that when [[bronn|Bronn]], [[tyrion-lannister|Tyrion]]’s man, was hiring swords, it was Petyr who advised Oswell to send his three sons to King’s Landing, [[osmund-kettleblack|Osmund]] among them.',
      },
    ),
  ],
} satisfies Record<string, Timeline<Story>>
