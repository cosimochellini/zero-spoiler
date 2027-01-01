import { describe, expect, it } from 'vitest'

import { toldIn } from '~/data/reveal'
import type { Dated, Relationship } from '~/data/types'
import { type Locale, LOCALES } from '~/i18n/locales'
import { lastCountOf } from '~/test/cardRanges'
import type { Unit } from '~/test/gates'
import { loadedSeries } from '~/test/series'
import { cardOn, people, typeOn } from '~/test/thronesRelationships'

// The books' older cards on the crown and the south that went stale before
// season 8 (#2720, a batch of #2709): each names a title or office its person
// had lost, at the site chapter where the books tell the change. Robert dies
// and Joffrey takes the throne in Eddard XIV (50); Joffrey dismisses Barristan
// in Sansa V (58); Renly is killed in Catelyn IV (107); Tywin takes over as
// Hand from Tyrion in Tyrion XV (141); Joffrey dies in Tyrion VIII (204);
// Tommen is king by Jaime IX (216); Tyrion kills Tywin in Tyrion XI (221);
// Cersei is no longer regent in Cersei I (326); Varys kills Pycelle and
// Kevan in the Epilogue (344). The rows are in
// docs/content-provenance/game-of-thrones-older-stale-cards.md, with the
// sibling rows on Robert's heir, Arya's sister and the Tyrell cousins. Every pin is a book card: `at` is the
// chapter its new type or words open, `through` the last chapter the page
// shows it. `snapshot` marks a book-only snapshot this issue files at `at`,
// copying the book page before it with only the pinned cards swapped; a pin
// without it is reworded in a book snapshot that already opened at `at`, or
// carried into one. `words` are new on the card at `at`; `type` is its type
// there, new at `at` unless `retyped` is false (`typed` marks a kept type
// that its snapshot at `at` already brought). `show` is the show's card on
// the same person, pinned word for word over the episodes it spans: the
// card the books' old one shared, which the show keeps, unless `both` marks
// a card the show rewords the same way, at its own episode, in a pin of its
// own (#2717's in thronesOlderStaleCrown1.test.ts, or `show` here);
// `both: 'type'` marks one whose type alone the show shares. `showAt` marks
// a card the show rewords at its own episode of the same event, with a card
// of its own (#2718, pinned in thronesOlderStaleSouth.test.ts): the books'
// new type and words are held off the show only before it, and `show` pins
// the show's old card only up to it. `sameIn` lists the locales where the
// show's own card there reads the same as the books', word for word.
/** The show's card on a pin's person, over the episodes it spans. */
interface ShowCard {
  from: number
  through: number
  type: Record<Locale, string>
  words: Record<Locale, string>
}

interface StalePin {
  at: number
  both?: 'type' | true
  owner: string
  person: string
  retyped?: false
  sameIn?: Locale[]
  show?: ShowCard
  showAt?: number
  snapshot?: true
  through: number
  type: Record<Locale, string>
  typed?: true
  words?: Record<Locale, string>
}

/** Robert's card on Joffrey, in both media once Robert is dead. */
const HEIR_CROWNED = {
  en: 'His heir, the queen’s eldest son, who took the throne when Robert died.',
  it: 'Il suo erede, primogenito della regina, salito al trono alla morte di Robert.',
}

/** The Tyrell cousins' card on Margaery once Joffrey is dead. */
const MARGAERY_WIDOWED = {
  en: 'The cousin she attends in King’s Landing, then Joffrey’s bride to be.',
  it: 'La cugina di cui è dama di compagnia ad Approdo del Re, allora futura sposa di Joffrey.',
}

const PINS: StalePin[] = [
  // Robert dies and Joffrey takes the throne in Eddard XIV (50).
  {
    owner: 'robert-baratheon',
    person: 'joffrey-baratheon',
    at: 50,
    through: 203,
    both: true,
    retyped: false,
    typed: true,
    type: { en: 'Heir', it: 'Erede' },
    words: HEIR_CROWNED,
    // The show's half, the sibling #2717 missed: the same words from "You
    // Win or You Die" (7), where the shared snapshot opens.
    show: {
      from: 7,
      through: 31,
      type: { en: 'Heir', it: 'Erede' },
      words: HEIR_CROWNED,
    },
  },
  {
    owner: 'arya-stark',
    person: 'sansa-stark',
    at: 50,
    through: 50,
    snapshot: true,
    retyped: false,
    type: { en: 'Sister', it: 'Sorella' },
    words: {
      en: 'Her elder sister, promised to Joffrey, then the prince. The two quarrelled over what happened on the road.',
      it: 'La sorella maggiore, promessa a Joffrey, allora principe. Le due hanno litigato per quanto era successo lungo la strada.',
    },
    show: {
      from: 3,
      through: 7,
      type: { en: 'Sister', it: 'Sorella' },
      words: {
        en: 'Her elder sister, promised to the prince. The two quarrel over what happened on the road.',
        it: 'La sorella maggiore, promessa al principe. Le due litigano per quanto è successo lungo la strada.',
      },
    },
  },
  {
    owner: 'sansa-stark',
    person: 'joffrey-baratheon',
    at: 50,
    through: 51,
    snapshot: true,
    retyped: false,
    type: { en: 'Betrothed', it: 'Promesso sposo' },
    words: {
      en: 'Joffrey, then a prince, whom she is to marry. When Arya’s wolf bit him, Sansa did not tell King Robert what she saw.',
      it: 'Joffrey, allora principe, che Sansa dovrà sposare. Quando la lupa di Arya lo ha morso, Sansa non ha raccontato a re Robert ciò che aveva visto.',
    },
    show: {
      from: 2,
      through: 6,
      type: { en: 'Betrothed', it: 'Promesso sposo' },
      words: {
        en: 'The prince she is to marry. When he is bitten by Arya’s wolf, Sansa does not tell the king what she saw.',
        it: 'Il principe che dovrà sposare. Quando la lupa di Arya lo morde, Sansa non racconta al re ciò che ha visto.',
      },
    },
  },
  {
    owner: 'barristan-selmy',
    person: 'robert-baratheon',
    at: 50,
    through: 200,
    both: true,
    type: { en: 'Late king', it: 'Re defunto' },
  },
  {
    owner: 'cersei-lannister',
    person: 'robert-baratheon',
    at: 50,
    through: 127,
    both: true,
    retyped: false,
    type: { en: 'Husband', it: 'Marito' },
    words: {
      en: 'Her husband, the late king. He died of a wound from a boar hunt.',
      it: 'Suo marito, il defunto re. È morto per la ferita di un cinghiale durante una caccia.',
    },
  },
  {
    owner: 'eddard-stark',
    person: 'robert-baratheon',
    at: 50,
    through: 344,
    both: true,
    type: { en: 'Old friend and late king', it: 'Vecchio amico e re defunto' },
  },
  {
    owner: 'ilyn-payne',
    person: 'robert-baratheon',
    at: 50,
    through: 252,
    both: true,
    type: { en: 'Late king', it: 'Re defunto' },
  },
  {
    owner: 'pycelle',
    person: 'robert-baratheon',
    at: 50,
    through: 98,
    both: true,
    type: { en: 'Late king', it: 'Re defunto' },
  },
  {
    owner: 'renly-baratheon',
    person: 'robert-baratheon',
    at: 50,
    through: 95,
    both: true,
    retyped: false,
    type: { en: 'Brother', it: 'Fratello' },
    words: {
      en: 'His elder brother, the late king. Robert died of a wound from a boar hunt.',
      it: 'Il fratello maggiore, il re defunto. Robert è morto per la ferita di un cinghiale durante una caccia.',
    },
  },
  {
    owner: 'viserys-targaryen',
    person: 'robert-baratheon',
    at: 50,
    through: 344,
    both: true,
    snapshot: true,
    retyped: false,
    type: { en: 'Usurper', it: 'Usurpatore' },
    words: {
      en: 'Robert, then the king on the throne Viserys called his father’s. Viserys died without taking it back.',
      it: 'Robert, allora re sul trono che Viserys considerava di suo padre. Viserys è morto senza riprenderselo.',
    },
  },
  // Joffrey dismisses Barristan in Sansa V (58); Boros’s card on Robert opens there.
  {
    owner: 'arys-oakheart',
    person: 'barristan-selmy',
    at: 58,
    through: 200,
    retyped: false,
    type: { en: 'Former Lord Commander', it: 'Ex Lord Comandante' },
    words: {
      en: 'Barristan, then Lord Commander of the Kingsguard, whom Joffrey dismisses before the court.',
      it: 'Barristan, allora Lord Comandante della Guardia reale: Joffrey lo congeda davanti alla corte.',
    },
  },
  {
    owner: 'boros-blount',
    person: 'barristan-selmy',
    at: 58,
    through: 200,
    retyped: false,
    type: { en: 'Former Lord Commander', it: 'Ex Lord Comandante' },
    words: {
      en: 'Barristan, then Lord Commander of the Kingsguard, whom Joffrey dismisses before the court. His sworn brothers laugh at his shame.',
      it: 'Barristan, allora Lord Comandante della Guardia reale: Joffrey lo congeda davanti alla corte. I suoi confratelli ridono della sua umiliazione.',
    },
  },
  {
    owner: 'mandon-moore',
    person: 'barristan-selmy',
    at: 58,
    through: 200,
    retyped: false,
    type: { en: 'Former Lord Commander', it: 'Ex Lord Comandante' },
    words: {
      en: 'Barristan, then Lord Commander of the Kingsguard, whom Joffrey dismisses before the court. His sworn brothers laugh at his shame.',
      it: 'Barristan, allora Lord Comandante della Guardia reale: Joffrey lo congeda davanti alla corte. I suoi confratelli ridono della sua umiliazione.',
    },
  },
  {
    owner: 'boros-blount',
    person: 'robert-baratheon',
    at: 58,
    through: 344,
    type: { en: 'Late king', it: 'Re defunto' },
  },
  // Renly is killed in Catelyn IV (107); Loras’s card comes back at 150.
  {
    owner: 'brienne-of-tarth',
    person: 'renly-baratheon',
    at: 107,
    through: 215,
    showAt: 15,
    type: { en: 'Late king', it: 'Re defunto' },
    words: {
      en: 'Renly, then king, whom she is arming when a shadow cuts his throat. His guards think she killed him.',
      it: 'Renly, allora re, che Brienne sta armando quando un’ombra gli taglia la gola. Le guardie di Renly credono che sia stata Brienne.',
    },
  },
  {
    owner: 'loras-tyrell',
    person: 'renly-baratheon',
    at: 107,
    through: 138,
    type: { en: 'Late king', it: 'Re defunto' },
  },
  // Tywin takes over as Hand from Tyrion in Tyrion XV (141).
  {
    owner: 'bronn',
    person: 'tyrion-lannister',
    at: 141,
    through: 147,
    snapshot: true,
    retyped: false,
    type: { en: 'Employer', it: 'Datore di lavoro' },
    words: {
      en: 'Tyrion, then Hand, whose guard he was recruiting. Asked whether he would kill a baby girl on command, Bronn said he would first ask how much.',
      it: 'Tyrion, allora Primo Cavaliere, di cui reclutava la guardia. Alla domanda se avrebbe ucciso una neonata a comando, Bronn ha risposto che prima avrebbe chiesto quanto.',
    },
  },
  {
    owner: 'cersei-lannister',
    person: 'tyrion-lannister',
    at: 141,
    through: 162,
    snapshot: true,
    retyped: false,
    type: { en: 'Brother', it: 'Fratello' },
    words: {
      en: 'Her brother, then acting Hand, who plotted against her from the day he arrived. She showed him a beaten girl she took for his lover.',
      it: 'Suo fratello, allora Primo Cavaliere in carica, che ha complottato contro di lei fin dal suo arrivo. Cersei gli ha mostrato una ragazza picchiata che credeva l’amante di Tyrion.',
    },
  },
  {
    owner: 'cleos-frey',
    person: 'tyrion-lannister',
    at: 141,
    through: 144,
    snapshot: true,
    type: { en: 'Former acting Hand', it: 'Ex Primo Cavaliere reggente' },
    words: {
      en: 'Tyrion, then Hand, who answered Robb’s terms with his own, and sent Cleos back with an escort of Lannister guards.',
      it: 'Tyrion, allora Primo Cavaliere, che ha risposto alle condizioni di Robb con le sue, e ha rimandato indietro Cleos con una scorta di guardie Lannister.',
    },
  },
  {
    owner: 'kevan-lannister',
    person: 'tyrion-lannister',
    at: 141,
    through: 203,
    snapshot: true,
    retyped: false,
    type: { en: 'Nephew', it: 'Nipote' },
    words: {
      en: 'His nephew, whom Tywin sent to King’s Landing as Hand of the King. Tywin now holds the office himself.',
      it: 'Suo nipote, che Tywin aveva mandato ad Approdo del Re come Primo Cavaliere. Ora la carica è di Tywin.',
    },
    show: {
      from: 10,
      through: 19,
      type: { en: 'Nephew', it: 'Nipote' },
      words: {
        en: 'His nephew, whom Tywin sends to King’s Landing as Hand of the King.',
        it: 'Suo nipote, che Tywin manda ad Approdo del Re come Primo Cavaliere.',
      },
    },
  },
  {
    owner: 'pycelle',
    person: 'tyrion-lannister',
    at: 141,
    through: 162,
    snapshot: true,
    retyped: false,
    type: { en: 'Captor', it: 'Carceriere' },
    words: {
      en: 'Tyrion, then Hand, who gave him a secret to pass on, learned that it reached the queen, and had him dragged from his bed to a black cell.',
      it: 'Tyrion, allora Primo Cavaliere, che gli ha affidato un segreto da riferire, ha scoperto che è arrivato alla regina, e lo ha fatto trascinare dal letto in una cella nera.',
    },
  },
  {
    owner: 'shae',
    person: 'tyrion-lannister',
    at: 141,
    through: 155,
    snapshot: true,
    retyped: false,
    type: { en: 'Lover', it: 'Amante' },
    words: {
      en: 'Tyrion, then Hand, who kept her in the city and saw her in secret. Varys offered a way to bring her into the keep.',
      it: 'Tyrion, allora Primo Cavaliere, che la teneva in città e la vedeva di nascosto. Varys ha offerto un modo per portarla dentro la fortezza.',
    },
  },
  {
    owner: 'varys',
    person: 'tyrion-lannister',
    at: 141,
    through: 147,
    snapshot: true,
    type: { en: 'Former Hand', it: 'Ex Primo Cavaliere' },
    words: {
      en: 'Tyrion, then the new Hand. Varys told him he served the realm, the king and Tyrion, who did not trust Varys.',
      it: 'Tyrion, allora nuovo Primo Cavaliere. Varys gli ha detto di servire il regno, il re e Tyrion, ma Tyrion non si fidava di Varys.',
    },
  },
  {
    owner: 'loras-tyrell',
    person: 'renly-baratheon',
    at: 150,
    through: 344,
    type: { en: 'Late king', it: 'Re defunto' },
  },
  // Joffrey dies in Tyrion VIII (204); Davos brings word in Davos V (207).
  {
    owner: 'megga-tyrell',
    person: 'margaery-tyrell',
    at: 204,
    through: 344,
    snapshot: true,
    retyped: false,
    type: { en: 'Cousin', it: 'Cugina' },
    words: MARGAERY_WIDOWED,
  },
  {
    owner: 'alla-tyrell',
    person: 'margaery-tyrell',
    at: 204,
    through: 344,
    snapshot: true,
    retyped: false,
    type: { en: 'Cousin', it: 'Cugina' },
    words: MARGAERY_WIDOWED,
  },
  {
    owner: 'elinor-tyrell',
    person: 'margaery-tyrell',
    at: 204,
    through: 344,
    snapshot: true,
    retyped: false,
    type: { en: 'Cousin', it: 'Cugina' },
    words: MARGAERY_WIDOWED,
  },
  {
    owner: 'arys-oakheart',
    person: 'joffrey-baratheon',
    at: 204,
    through: 246,
    type: { en: 'Late king', it: 'Re defunto' },
    words: {
      en: 'The young king he guarded as a knight of the Kingsguard. Joffrey died at his wedding feast.',
      it: 'Il giovane re che proteggeva come cavaliere della Guardia reale. Joffrey è morto al suo banchetto di nozze.',
    },
  },
  {
    owner: 'boros-blount',
    person: 'joffrey-baratheon',
    at: 204,
    through: 344,
    type: { en: 'Late king', it: 'Re defunto' },
    words: {
      en: 'The young king he guarded as a knight of the Kingsguard. Joffrey died at his wedding feast.',
      it: 'Il giovane re che proteggeva come cavaliere della Guardia reale. Joffrey è morto al suo banchetto di nozze.',
    },
  },
  {
    owner: 'cersei-lannister',
    person: 'joffrey-baratheon',
    at: 204,
    through: 213,
    both: true,
    retyped: false,
    type: { en: 'Son', it: 'Figlio' },
    words: {
      en: 'Her son, then king. He chokes and dies at his own wedding feast, and she holds his body.',
      it: 'Suo figlio, allora re. Soffoca e muore al suo stesso banchetto di nozze, e lei ne stringe il corpo.',
    },
  },
  {
    owner: 'dontos-hollard',
    person: 'joffrey-baratheon',
    at: 204,
    through: 344,
    both: true,
    type: { en: 'Late king', it: 'Re defunto' },
    words: {
      en: 'The king who once wanted him drowned. Joffrey died at his wedding feast.',
      it: 'Il re che un tempo voleva farlo annegare. Joffrey è morto al suo banchetto di nozze.',
    },
  },
  {
    owner: 'eddard-stark',
    person: 'joffrey-baratheon',
    at: 204,
    through: 344,
    both: true,
    snapshot: true,
    retyped: false,
    type: { en: 'King who had him killed', it: 'Re che lo ha fatto uccidere' },
    words: {
      en: 'Joffrey, then the boy king. Eddard confessed to treason and named him rightful king, and Joffrey had him beheaded all the same.',
      it: 'Joffrey, allora giovane re. Eddard ha confessato il tradimento e lo ha riconosciuto re legittimo, ma Joffrey lo ha fatto decapitare lo stesso.',
    },
  },
  {
    owner: 'garlan-tyrell',
    person: 'joffrey-baratheon',
    at: 204,
    through: 344,
    type: { en: 'Late king', it: 'Re defunto' },
    words: {
      en: 'The king his sister married. Joffrey died at the wedding feast.',
      it: 'Il re che ha sposato sua sorella. Joffrey è morto al banchetto di nozze.',
    },
  },
  {
    owner: 'ilyn-payne',
    person: 'joffrey-baratheon',
    at: 204,
    through: 252,
    both: true,
    type: { en: 'Late king', it: 'Re defunto' },
    words: {
      en: 'Joffrey, then the young king, who ordered him to behead Eddard Stark. Joffrey died at his wedding feast.',
      it: 'Joffrey, allora giovane re, che gli ha ordinato di decapitare Eddard Stark. Joffrey è morto al suo banchetto di nozze.',
    },
  },
  {
    owner: 'loras-tyrell',
    person: 'joffrey-baratheon',
    at: 204,
    through: 257,
    both: 'type',
    type: { en: 'Late king', it: 'Re defunto' },
    words: {
      en: 'The king who married his sister. Joffrey died at the wedding feast.',
      it: 'Il re che ha sposato sua sorella. Joffrey è morto al banchetto di nozze.',
    },
  },
  {
    owner: 'mace-tyrell',
    person: 'joffrey-baratheon',
    at: 204,
    through: 209,
    type: { en: 'Late king', it: 'Re defunto' },
    words: {
      en: 'The king his daughter married. Joffrey died at the wedding feast.',
      it: 'Il re che ha sposato sua figlia. Joffrey è morto al banchetto di nozze.',
    },
  },
  {
    owner: 'mandon-moore',
    person: 'joffrey-baratheon',
    at: 204,
    through: 344,
    type: { en: 'Late king', it: 'Re defunto' },
    words: {
      en: 'The young king he guarded as a knight of the Kingsguard. Joffrey died at his wedding feast.',
      it: 'Il giovane re che proteggeva come cavaliere della Guardia reale. Joffrey è morto al suo banchetto di nozze.',
    },
  },
  {
    owner: 'meryn-trant',
    person: 'joffrey-baratheon',
    at: 204,
    through: 344,
    both: true,
    type: { en: 'Late king', it: 'Re defunto' },
    words: {
      en: 'Joffrey, then the young king, on whose order he struck Sansa. Joffrey died at his wedding feast.',
      it: 'Joffrey, allora giovane re, per ordine del quale ha colpito Sansa. Joffrey è morto al suo banchetto di nozze.',
    },
  },
  {
    owner: 'sansa-stark',
    person: 'joffrey-baratheon',
    at: 204,
    through: 211,
    both: true,
    retyped: false,
    type: { en: 'Former betrothed', it: 'Ex promesso sposo' },
    words: {
      en: 'Joffrey, then king, who dies at his wedding feast. In the confusion she slips away.',
      it: 'Joffrey, allora re, che muore al suo banchetto di nozze. Nella confusione Sansa si allontana di nascosto.',
    },
  },
  {
    owner: 'tommen-baratheon',
    person: 'joffrey-baratheon',
    at: 204,
    through: 215,
    both: true,
    retyped: false,
    type: { en: 'Brother', it: 'Fratello' },
    words: {
      en: 'His elder brother, then king, who died at his wedding feast.',
      it: 'Il fratello maggiore, allora re, morto al suo banchetto di nozze.',
    },
  },
  {
    owner: 'tyrion-lannister',
    person: 'joffrey-baratheon',
    at: 204,
    through: 209,
    both: true,
    retyped: false,
    type: { en: 'Nephew', it: 'Nipote' },
    words: {
      en: 'His nephew Joffrey, then king. At his wedding feast he pours wine over Tyrion’s head and makes him his cupbearer. Then he drinks from the cup Tyrion filled, chokes and dies at the table.',
      it: 'Suo nipote Joffrey, allora re. Al banchetto di nozze gli versa il vino in testa e lo costringe a fargli da coppiere. Poi beve dalla coppa che Tyrion gli ha riempito, soffoca e muore a tavola.',
    },
  },
  {
    owner: 'tywin-lannister',
    person: 'joffrey-baratheon',
    at: 204,
    through: 215,
    both: true,
    retyped: false,
    type: { en: 'Grandson', it: 'Nipote' },
    words: {
      en: 'His grandson, then king, who died at his wedding feast.',
      it: 'Suo nipote, allora re, morto al banchetto di nozze.',
    },
  },
  {
    owner: 'davos-seaworth',
    person: 'joffrey-baratheon',
    at: 207,
    through: 271,
    type: { en: 'Late king', it: 'Re defunto' },
    words: {
      en: 'The late boy king. Davos brings Stannis word of Joffrey’s death.',
      it: 'Il defunto re ragazzo. Davos porta a Stannis la notizia della morte di Joffrey.',
    },
  },
  {
    owner: 'stannis-baratheon',
    person: 'joffrey-baratheon',
    at: 207,
    through: 219,
    type: { en: 'Late rival king', it: 'Defunto re rivale' },
    words: {
      en: 'The late boy king, whose death Davos brings him word of.',
      it: 'Il defunto re ragazzo, della cui morte Davos gli porta notizia.',
    },
  },
  // Tommen is king by Jaime IX (216).
  {
    owner: 'jacelyn-bywater',
    person: 'tommen-baratheon',
    at: 216,
    through: 344,
    snapshot: true,
    type: { en: 'Former prince', it: 'Ex principe' },
    words: {
      en: 'Tommen, then the younger prince, whom the queen sent to Rosby to hide. On Tyrion’s orders Jacelyn’s men seized the party and kept Tommen safe there.',
      it: 'Tommen, allora il principe più giovane, che la regina aveva mandato a nascondere a Rosby. Per ordine di Tyrion gli uomini di Jacelyn hanno preso il gruppo e hanno tenuto Tommen al sicuro lì.',
    },
  },
  // Tyrion kills Tywin in Tyrion XI (221).
  {
    owner: 'addam-marbrand',
    person: 'tywin-lannister',
    at: 221,
    through: 344,
    showAt: 40,
    snapshot: true,
    type: { en: 'Late commander', it: 'Comandante defunto' },
    words: {
      en: 'Tywin, the lord he served in the war against the Starks.',
      it: 'Tywin, il lord al cui servizio ha combattuto nella guerra contro gli Stark.',
    },
    show: {
      from: 10,
      through: 39,
      type: { en: 'Commander', it: 'Comandante' },
      words: {
        en: 'The lord he serves in the war against the Starks.',
        it: 'Il lord al cui servizio combatte nella guerra contro gli Stark.',
      },
    },
  },
  {
    owner: 'gregor-clegane',
    person: 'tywin-lannister',
    at: 221,
    through: 344,
    type: { en: 'Late lord', it: 'Signore defunto' },
    words: {
      en: 'Tywin, then his lord, who meant to keep him alive so that he could be executed. Tyrion killed Tywin with a crossbow.',
      it: 'Tywin, allora suo signore, che voleva tenerlo in vita per poterlo giustiziare. Tyrion ha ucciso Tywin con una balestra.',
    },
  },
  {
    owner: 'joffrey-baratheon',
    person: 'tywin-lannister',
    at: 221,
    through: 344,
    sameIn: ['it'],
    showAt: 40,
    snapshot: true,
    retyped: false,
    type: { en: 'Grandfather', it: 'Nonno' },
    words: {
      en: 'His grandfather, then Hand, who sent him to bed when he defied him.',
      it: 'Suo nonno, allora Primo Cavaliere, che lo ha mandato a letto quando Joffrey lo ha sfidato.',
    },
    show: {
      from: 32,
      through: 39,
      type: { en: 'Grandfather', it: 'Nonno' },
      words: {
        en: 'His grandfather, the Hand, who sent him to bed when he defied him.',
        it: 'Suo nonno, il Primo Cavaliere, che lo ha mandato a letto quando lui lo ha sfidato.',
      },
    },
  },
  {
    owner: 'kevan-lannister',
    person: 'tywin-lannister',
    at: 221,
    through: 325,
    sameIn: ['it'],
    showAt: 40,
    retyped: false,
    type: { en: 'Brother', it: 'Fratello' },
    words: {
      en: 'His elder brother, then Hand, killed by Tyrion with a crossbow.',
      it: 'Il fratello maggiore, allora Primo Cavaliere, ucciso da Tyrion con una balestra.',
    },
  },
  {
    owner: 'masha-heddle',
    person: 'tywin-lannister',
    at: 221,
    through: 344,
    snapshot: true,
    retyped: false,
    type: { en: 'Lord who hanged her', it: 'Lord che l’ha fatta impiccare' },
    words: {
      en: 'Tywin, then lord of Casterly Rock, who had her hanged for letting his son be taken at her inn.',
      it: 'Tywin, allora signore di Castel Granito, che l’ha fatta impiccare per aver lasciato catturare suo figlio nella sua locanda.',
    },
  },
  {
    owner: 'pycelle',
    person: 'tywin-lannister',
    at: 221,
    through: 325,
    sameIn: ['en', 'it'],
    showAt: 40,
    type: { en: 'Late Hand of the King', it: 'Defunto Primo Cavaliere' },
  },
  {
    owner: 'shae',
    person: 'tywin-lannister',
    at: 221,
    through: 344,
    showAt: 40,
    type: { en: 'Late Hand of the King', it: 'Defunto Primo Cavaliere' },
    words: {
      en: 'Tywin, then Hand, in whose bed Tyrion found her. Tyrion killed Tywin the same night.',
      it: 'Tywin, allora Primo Cavaliere, nel cui letto Tyrion l’ha trovata. Tyrion ha ucciso Tywin quella stessa notte.',
    },
  },
  {
    owner: 'varys',
    person: 'tywin-lannister',
    at: 221,
    through: 343,
    sameIn: ['en', 'it'],
    showAt: 40,
    type: { en: 'Late Hand of the King', it: 'Defunto Primo Cavaliere' },
    words: {
      en: 'Tywin, then Hand, killed by Tyrion on the night of his escape.',
      it: 'Tywin, allora Primo Cavaliere, ucciso da Tyrion la notte della fuga.',
    },
  },
  // Cersei is no longer regent in Cersei I (326).
  {
    owner: 'aurane-waters',
    person: 'cersei-lannister',
    at: 326,
    through: 344,
    snapshot: true,
    retyped: false,
    type: { en: 'Queen he served', it: 'Regina che serviva' },
    words: {
      en: 'Cersei, then queen regent, who let him launch his new dromonds in case Lord Tyrell marched on the city. Once the Faith held her, Aurane sailed off with the fleet.',
      it: 'Cersei, allora regina reggente, che gli ha permesso di varare i nuovi dromoni nel caso lord Tyrell marciasse sulla città. Quando la Fede ha imprigionato Cersei, Aurane è salpato con la flotta.',
    },
  },
  {
    owner: 'balman-byrch',
    person: 'cersei-lannister',
    at: 326,
    through: 344,
    snapshot: true,
    type: { en: 'Former queen regent', it: 'Ex regina reggente' },
    words: {
      en: 'Cersei, then queen regent, whose hint sent Balman against Bronn.',
      it: 'Cersei, allora regina reggente, le cui allusioni hanno spinto Balman contro Bronn.',
    },
  },
  {
    owner: 'lancel-lannister',
    person: 'cersei-lannister',
    at: 326,
    through: 336,
    snapshot: true,
    retyped: false,
    type: { en: 'Cousin', it: 'Cugina' },
    words: {
      en: 'His cousin Cersei, then queen regent, whom Lancel confessed to having bedded. The Faith she armed now holds her for trial.',
      it: 'La cugina Cersei, allora regina reggente, con cui Lancel ha confessato di essere stato a letto. La Fede che Cersei ha riarmato ora la tiene prigioniera in attesa del processo.',
    },
  },
  {
    owner: 'qyburn',
    person: 'cersei-lannister',
    at: 326,
    through: 336,
    // Reworded in #2726's snapshot at 326, which swaps his card on Pycelle.
    retyped: false,
    type: { en: 'Queen he serves', it: 'Regina che serve' },
    words: {
      en: 'Cersei, then queen regent, whom he visited in her cell while the Faith held her. He told her who governed and wrote her plea to Jaime.',
      it: 'Cersei, allora regina reggente, che Qyburn è andato a trovare in cella mentre era prigioniera della Fede. Le ha detto chi governava e ha scritto per lei la supplica a Jaime.',
    },
  },
  // Varys kills Pycelle and Kevan in the Epilogue (344).
  {
    owner: 'cersei-lannister',
    person: 'kevan-lannister',
    at: 344,
    through: 344,
    retyped: false,
    type: { en: 'Uncle', it: 'Zio' },
    words: {
      en: 'Her uncle Kevan, then Lord Regent, who dines with her and Tommen and finds her calm. Kevan tells her he has had the Kettleblacks seized. That night Varys kills Kevan.',
      it: 'Lo zio Kevan, allora lord reggente, che cena con lei e Tommen e la trova calma. Kevan le dice di aver fatto arrestare i Kettleblack. Quella notte Varys uccide Kevan.',
    },
  },
  {
    owner: 'harys-swyft',
    person: 'kevan-lannister',
    at: 344,
    through: 344,
    retyped: false,
    type: { en: 'Son-in-law', it: 'Genero' },
    words: {
      en: 'His son-in-law Kevan, then Lord Regent, who suggests Harys go to the Iron Bank in Braavos in person. That night Varys kills Kevan.',
      it: 'Il genero Kevan, allora lord reggente, che suggerisce a Harys di andare di persona alla Banca di Ferro di Braavos. Quella notte Varys uccide Kevan.',
    },
  },
  {
    owner: 'lancel-lannister',
    person: 'kevan-lannister',
    at: 344,
    through: 344,
    retyped: false,
    type: { en: 'Father', it: 'Padre' },
    words: {
      en: 'His father, then Lord Regent, who thinks of making him a knight of the Kingsguard to draw him from his new piety. That night Varys kills Kevan.',
      it: 'Il padre, allora lord reggente, che pensa di far entrare Lancel nella Guardia reale per distoglierlo dalla nuova devozione. Quella notte Varys uccide Kevan.',
    },
  },
  {
    owner: 'mace-tyrell',
    person: 'kevan-lannister',
    at: 344,
    through: 344,
    type: { en: 'Late Lord Regent', it: 'Defunto lord reggente' },
    words: {
      en: 'Kevan, then Lord Regent, who will not spare Margaery a trial: defying the Faith, Kevan says, would drive the realm to Connington or Stannis. That night Varys kills Kevan.',
      it: 'Kevan, allora lord reggente, che non vuole risparmiare il processo a Margaery: sfidare la Fede, dice Kevan, spingerebbe il regno verso Connington o Stannis. Quella notte Varys uccide Kevan.',
    },
  },
  {
    owner: 'osmund-kettleblack',
    person: 'kevan-lannister',
    at: 344,
    through: 344,
    type: { en: 'Late Lord Regent', it: 'Defunto lord reggente' },
    words: {
      en: 'Kevan, then Lord Regent, who has the Kettleblacks still free seized for lying with the queen. If they confess they go to the Wall; if not, they face Ser Robert Strong. That night Varys kills Kevan.',
      it: 'Kevan, allora lord reggente, che fa arrestare i Kettleblack ancora liberi per essere andati a letto con la regina. Se confessano andranno alla Barriera; altrimenti affronteranno ser Robert Strong. Quella notte Varys uccide Kevan.',
    },
  },
  {
    owner: 'pycelle',
    person: 'kevan-lannister',
    at: 344,
    through: 344,
    type: { en: 'Late Lord Regent', it: 'Defunto lord reggente' },
    words: {
      en: 'Kevan, then Lord Regent. Afraid of Lord Tyrell, Pycelle asks Kevan for guards and is turned down. That night a summons in Pycelle’s name brings Kevan to the Grand Maester’s chambers, where Varys kills Kevan.',
      it: 'Kevan, allora lord reggente. Per paura di lord Tyrell, Pycelle gli chiede delle guardie e Kevan rifiuta. Quella notte una chiamata a nome di Pycelle porta Kevan nelle stanze del Gran Maestro, dove Varys uccide Kevan.',
    },
  },
  {
    owner: 'qyburn',
    person: 'kevan-lannister',
    at: 344,
    through: 344,
    snapshot: true,
    type: { en: 'Late Lord Regent', it: 'Defunto lord reggente' },
    words: {
      en: 'Cersei’s uncle Kevan, then Lord Regent, whom Cersei asked to bring Qyburn a white cloak for Qyburn’s champion.',
      it: 'Lo zio di Cersei, Kevan, allora lord reggente, a cui Cersei ha chiesto di portare a Qyburn un mantello bianco per il campione di Qyburn.',
    },
  },
  {
    owner: 'randyll-tarly',
    person: 'kevan-lannister',
    at: 344,
    through: 344,
    type: { en: 'Late Lord Regent', it: 'Defunto lord reggente' },
    words: {
      en: 'Kevan, then Lord Regent, who made Randyll master of laws. At the council Kevan chides Randyll and Mace for their reluctance to march against the invaders in the stormlands. That night Varys kills Kevan.',
      it: 'Kevan, allora lord reggente, che ha nominato Randyll maestro delle leggi. Al concilio Kevan rimprovera Randyll e Mace per la riluttanza a marciare contro gli invasori nelle Terre della Tempesta. Quella notte Varys uccide Kevan.',
    },
  },
  {
    owner: 'robert-strong',
    person: 'kevan-lannister',
    at: 344,
    through: 344,
    type: { en: 'Late Lord Regent', it: 'Defunto lord reggente' },
    words: {
      en: 'Kevan, then Lord Regent, who tells the small council that Ser Robert will fight for Cersei, and silences their doubts about the knight. That night Varys kills Kevan.',
      it: 'Kevan, allora lord reggente, che annuncia al concilio ristretto che ser Robert combatterà per Cersei e mette a tacere i dubbi sul cavaliere. Quella notte Varys uccide Kevan.',
    },
  },
  {
    owner: 'tommen-baratheon',
    person: 'kevan-lannister',
    at: 344,
    through: 344,
    retyped: false,
    type: { en: 'Great-uncle', it: 'Prozio' },
    words: {
      en: 'His great-uncle Kevan, then Lord Regent, who dines with Tommen and Cersei. Later that night Varys kills Kevan.',
      it: 'Il prozio Kevan, allora lord reggente, che cena con Tommen e Cersei. Più tardi, quella notte, Varys uccide Kevan.',
    },
  },
  {
    owner: 'unella',
    person: 'kevan-lannister',
    at: 344,
    through: 344,
    snapshot: true,
    retyped: false,
    type: { en: 'Visitor', it: 'Visitatore' },
    words: {
      en: 'Cersei’s uncle Kevan, then Lord Regent. Once the High Septon allowed Cersei visitors, Unella summoned Kevan to her.',
      it: 'Lo zio di Cersei, Kevan, allora lord reggente. Quando l’Alto Septon ha concesso visite a Cersei, Unella è andata a chiamare Kevan.',
    },
  },
  {
    owner: 'varys',
    person: 'kevan-lannister',
    at: 344,
    through: 344,
    retyped: false,
    type: { en: 'Victim', it: 'Vittima' },
    words: {
      en: 'Kevan, then Lord Regent, who was uniting the realm behind Tommen. Varys shoots Kevan with a crossbow, says he bears Kevan no ill will, and has the little birds finish him.',
      it: 'Kevan, allora lord reggente, che stava riunendo il regno attorno a Tommen. Varys colpisce Kevan con una balestra, gli dice di non volergli alcun male e lo fa finire dagli uccelletti.',
    },
  },
  {
    owner: 'aurane-waters',
    person: 'pycelle',
    at: 344,
    through: 344,
    snapshot: true,
    retyped: false,
    type: { en: 'Fellow councillor', it: 'Collega del concilio' },
    words: {
      en: 'Pycelle, then Grand Maester, who warned the queen against putting off the Crown’s debts to pay for the fleet.',
      it: 'Pycelle, allora Gran Maestro, che ha sconsigliato alla regina di rinviare i debiti della Corona per pagare la flotta.',
    },
  },
  {
    owner: 'gregor-clegane',
    person: 'pycelle',
    at: 344,
    through: 344,
    snapshot: true,
    type: { en: 'Late Grand Maester', it: 'Defunto Gran Maestro' },
    words: {
      en: 'Pycelle, then Grand Maester, who kept him in his solar and tended his wounds, as Tywin ordered.',
      it: 'Pycelle, allora Gran Maestro, che lo ha tenuto nel suo studio e gli ha curato le ferite, come aveva ordinato Tywin.',
    },
  },
  {
    owner: 'harys-swyft',
    person: 'pycelle',
    at: 344,
    through: 344,
    type: { en: 'Late Grand Maester', it: 'Defunto Gran Maestro' },
    words: {
      en: 'Pycelle, then Grand Maester, whose plan to buy off the Golden Company Harys rejects: the treasury is nearly empty. That night Kevan finds Pycelle dead.',
      it: 'Pycelle, allora Gran Maestro, di cui Harys respinge l’idea di comprare la Compagnia Dorata: il tesoro è quasi vuoto. Quella notte Kevan trova Pycelle morto.',
    },
  },
  {
    owner: 'qyburn',
    person: 'pycelle',
    at: 344,
    through: 344,
    snapshot: true,
    retyped: false,
    type: { en: 'Rival', it: 'Rivale' },
    words: {
      en: 'Pycelle, then Grand Maester, who governed the realm with Harys Swyft after Cersei’s fall. Their council dropped Qyburn, though Qyburn still runs the whisperers.',
      it: 'Pycelle, allora Gran Maestro, che ha governato il regno con Harys Swyft dopo la caduta di Cersei. Il loro concilio ha estromesso Qyburn, che però dirige ancora i sussurratori.',
    },
  },
  {
    owner: 'varys',
    person: 'pycelle',
    at: 344,
    through: 344,
    type: { en: 'Late Grand Maester', it: 'Defunto Gran Maestro' },
    words: {
      en: 'Pycelle, then Grand Maester, already dead in his chambers when Kevan arrives there.',
      it: 'Pycelle, allora Gran Maestro, già morto nelle sue stanze quando vi arriva Kevan.',
    },
  },
]

/**
 * The snapshots both media shared that are split: the books' half keeps the
 * chapter with `person`'s card swapped, the show's half keeps the episode.
 * This issue splits those without `both`, the show's half as both media had
 * it; `both` marks one #2717 split, whose show half rewords the card the
 * same way, so the two halves now give the same card. `books` names Eddard
 * where the books' half rewords his card as well (#2719), so that card
 * differs between the halves.
 */
const SPLITS: {
  books?: string
  both?: true
  chapter: number
  episode: number
  owner: string
  person: string
  sameIn?: Locale[]
}[] = [
  {
    both: true,
    owner: 'barristan-selmy',
    person: 'robert-baratheon',
    episode: 7,
    chapter: 50,
  },
  {
    both: true,
    owner: 'barristan-selmy',
    person: 'robert-baratheon',
    episode: 8,
    chapter: 58,
  },
  {
    both: true,
    owner: 'cersei-lannister',
    person: 'robert-baratheon',
    books: 'eddard-stark',
    episode: 7,
    chapter: 50,
  },
  {
    both: true,
    owner: 'cersei-lannister',
    person: 'robert-baratheon',
    books: 'eddard-stark',
    episode: 9,
    chapter: 66,
  },
  {
    both: true,
    owner: 'eddard-stark',
    person: 'robert-baratheon',
    episode: 7,
    chapter: 50,
  },
  {
    both: true,
    owner: 'eddard-stark',
    person: 'robert-baratheon',
    episode: 9,
    chapter: 66,
  },
  {
    both: true,
    owner: 'ilyn-payne',
    person: 'robert-baratheon',
    episode: 7,
    chapter: 50,
  },
  {
    both: true,
    owner: 'ilyn-payne',
    person: 'robert-baratheon',
    books: 'eddard-stark',
    episode: 9,
    chapter: 66,
  },
  {
    both: true,
    owner: 'pycelle',
    person: 'robert-baratheon',
    books: 'eddard-stark',
    episode: 7,
    chapter: 50,
  },
  {
    both: true,
    owner: 'pycelle',
    person: 'robert-baratheon',
    books: 'eddard-stark',
    episode: 9,
    chapter: 66,
  },
  {
    both: true,
    owner: 'meryn-trant',
    person: 'joffrey-baratheon',
    episode: 32,
    chapter: 204,
  },
  {
    both: true,
    owner: 'tommen-baratheon',
    person: 'joffrey-baratheon',
    episode: 32,
    chapter: 204,
  },
  {
    both: true,
    owner: 'dontos-hollard',
    person: 'joffrey-baratheon',
    episode: 33,
    chapter: 205,
  },
  {
    both: true,
    owner: 'sansa-stark',
    person: 'joffrey-baratheon',
    episode: 33,
    chapter: 205,
  },
  // The show rewords the Tywin cards at 40 too (#2718): Kevan's halves
  // read alike in Italian, Varys's in both languages.
  {
    owner: 'kevan-lannister',
    person: 'tywin-lannister',
    episode: 40,
    chapter: 221,
    sameIn: ['it'],
  },
  { owner: 'shae', person: 'tywin-lannister', episode: 40, chapter: 221 },
  {
    owner: 'varys',
    person: 'tywin-lannister',
    episode: 40,
    chapter: 221,
    sameIn: ['en', 'it'],
  },
]

const { archive } = loadedSeries('game-of-thrones')

const BOOKS_END = lastCountOf(archive, 'chapter')
const SHOW_END = lastCountOf(archive, 'episode')

/** An owner's relationship entries, each with the media that tell it. */
function entriesOf(owner: string): Dated<Relationship[]>[] {
  const entity = archive.getCharacter(owner)
  if (entity === undefined) {
    throw new Error(`${owner} is not a character`)
  }

  return archive.datedOf(entity, 'relationships')
}

/** The `source` of each of an owner's snapshots told at one count of a medium. */
function snapshotSources(
  owner: string,
  unit: Unit,
  at: number,
): (string | undefined)[] {
  return entriesOf(owner)
    .filter(
      (entry) =>
        toldIn(entry, unit)
        && (unit === 'episode' ? entry.episode : entry.chapter) === at,
    )
    .map(({ source }) => source)
}

/** A card's type and words at a count, as one text. */
function cardAt(
  pair: [string, string],
  at: [Unit, number],
  locale: Locale,
): string {
  return `${typeOn(pair, at, locale) ?? ''} · ${cardOn(pair, at, locale) ?? ''}`
}

/** Whether a pin changes a card on an owner's page at a chapter. */
function pinnedAt(owner: string, person: string, at: number): boolean {
  return PINS.some(
    (pin) => pin.owner === owner && pin.person === person && pin.at === at,
  )
}

/** Ids in alphabetical order. */
function byId(a: string, b: string): number {
  return a.localeCompare(b)
}

const SNAPSHOTS = PINS.filter(({ snapshot }) => snapshot === true)

const RETYPED = PINS.filter(({ retyped }) => retyped !== false)

const WORDED = PINS.filter(({ words }) => words !== undefined)

/** The pins whose type the show keeps as it was. */
const TYPE_BOOKS_ONLY = PINS.filter(({ both }) => both === undefined)

/** The pins whose words the show keeps as they were. */
const WORDS_BOOKS_ONLY = PINS.filter(({ both }) => both !== true)

/** The pins whose show card is pinned, with it. */
const SHOWN: { owner: string; person: string; show: ShowCard }[] = []
for (const { owner, person, show } of PINS) {
  if (show !== undefined) {
    SHOWN.push({ owner, person, show })
  }
}

describe('Game of Thrones older stale book cards on the crown and the south', () => {
  it.each(SNAPSHOTS)(
    'files a book snapshot for $owner at chapter $at',
    ({ owner, at }) => {
      expect(snapshotSources(owner, 'chapter', at)).toHaveLength(1)
    },
  )

  // A new snapshot is told in the books alone: an entry that lost its
  // `source` would also reach the show, at the episode that orders it.
  it.each(SNAPSHOTS)(
    'tells $owner’s chapter-$at snapshot in the books alone',
    ({ owner, at }) => {
      expect(snapshotSources(owner, 'chapter', at)).toStrictEqual(['chapter'])
    },
  )

  // A card reworded in place sits in a book snapshot already open at the
  // chapter, told in the books alone: the show never reaches it.
  // Robert's card on Joffrey is the one rewritten for both media.
  it.each(
    PINS.filter(
      ({ snapshot, owner }) =>
        snapshot === undefined && owner !== 'robert-baratheon',
    ),
  )(
    'rewords $owner’s card on $person in the books’ snapshot at chapter $at',
    ({ owner, at }) => {
      const sources = snapshotSources(owner, 'chapter', at)

      expect(sources).toContain('chapter')
      expect(sources).not.toContain(undefined)
    },
  )

  // A split leaves no snapshot both media share at the pair: the books'
  // half is the books' alone, and the show keeps one of its own there.
  it.each(SPLITS)(
    'splits $owner’s page at chapter $chapter and episode $episode',
    ({ owner, episode, chapter }) => {
      const shared = entriesOf(owner).filter(
        (entry) =>
          entry.source === undefined
          && entry.episode === episode
          && entry.chapter === chapter,
      )

      expect(shared).toStrictEqual([])
      expect(snapshotSources(owner, 'chapter', chapter)).toContain('chapter')
      expect(snapshotSources(owner, 'episode', episode)).toContain('episode')
    },
  )
})

describe.each(LOCALES)(
  'Game of Thrones older stale book cards on the crown and the south, in %s',
  (locale) => {
    it.each(PINS)(
      'types $owner’s card on $person at chapter $at',
      ({ owner, person, at, type }) => {
        expect(typeOn([owner, person], ['chapter', at], locale)).toBe(
          type[locale],
        )
      },
    )

    it.each(RETYPED)(
      'retypes $owner’s card on $person at chapter $at, and not before',
      ({ owner, person, at, type }) => {
        expect(typeOn([owner, person], ['chapter', at - 1], locale)).not.toBe(
          type[locale],
        )
      },
    )

    it.each(
      PINS.filter(
        ({ retyped, typed }) => retyped === false && typed === undefined,
      ),
    )(
      'keeps $owner’s type on $person across chapter $at',
      ({ owner, person, at, type }) => {
        const before = typeOn([owner, person], ['chapter', at - 1], locale)

        expect(before === undefined || before === type[locale]).toBe(true)
      },
    )

    it.each(WORDED)(
      'opens $owner’s new words on $person at chapter $at, and not before',
      ({ owner, person, at, words }) => {
        const said = words?.[locale] ?? ''

        expect(said).not.toBe('')
        expect(
          cardOn([owner, person], ['chapter', at - 1], locale) ?? '',
        ).not.toContain(said)
        expect(cardOn([owner, person], ['chapter', at], locale)).toBe(said)
      },
    )

    it.each(PINS)(
      'carries $owner’s card on $person unchanged from chapter $at to $through',
      ({ owner, person, at, through }) => {
        const opened = cardAt([owner, person], ['chapter', at], locale)

        for (let count = at + 1; count <= through; count += 1) {
          expect(
            cardAt([owner, person], ['chapter', count], locale),
            `chapter ${String(count)}`,
          ).toBe(opened)
        }
      },
    )

    it.each(PINS.filter(({ through }) => through < BOOKS_END))(
      'shows $owner’s chapter-$at card on $person no further than $through',
      ({ owner, person, at, through }) => {
        expect(
          cardAt([owner, person], ['chapter', through + 1], locale),
        ).not.toBe(cardAt([owner, person], ['chapter', at], locale))
      },
    )

    // The show keeps every card it had: a new type or new words reach no
    // episode, unless the show rewords the card the same way in a pin of its
    // own (`both`). Every episode is read, so an entry that lost its
    // `source` shows here.
    it.each(TYPE_BOOKS_ONLY.filter(({ retyped }) => retyped !== false))(
      'keeps $owner’s chapter-$at type on $person out of the show',
      ({ owner, person, type, showAt }) => {
        for (let count = 1; count < (showAt ?? SHOW_END + 1); count += 1) {
          expect(
            typeOn([owner, person], ['episode', count], locale),
            `episode ${String(count)}`,
          ).not.toBe(type[locale])
        }
      },
    )

    it.each(WORDS_BOOKS_ONLY.filter(({ words }) => words !== undefined))(
      'keeps $owner’s chapter-$at words on $person out of the show',
      ({ owner, person, words, showAt }) => {
        const said = words?.[locale] ?? ''

        expect(said).not.toBe('')
        for (let count = 1; count < (showAt ?? SHOW_END + 1); count += 1) {
          expect(
            cardOn([owner, person], ['episode', count], locale) ?? '',
            `episode ${String(count)}`,
          ).not.toContain(said)
        }
      },
    )

    // No episode, from the first to the last, shows the books' new card, but
    // where the show says the same at its own event (`both`, `sameIn`).
    it.each(
      PINS.filter(
        ({ both, sameIn }) =>
          both !== true && sameIn?.includes(locale) !== true,
      ),
    )(
      'keeps $owner’s chapter-$at card on $person out of the show',
      ({ owner, person, at }) => {
        const told = cardAt([owner, person], ['chapter', at], locale)

        for (let count = 1; count <= SHOW_END; count += 1) {
          expect(
            cardAt([owner, person], ['episode', count], locale),
            `episode ${String(count)}`,
          ).not.toBe(told)
        }
      },
    )

    // `sameIn` is exact: the show's card at `showAt` is the books' card.
    it.each(PINS.filter(({ sameIn }) => sameIn?.includes(locale) === true))(
      'gives $owner’s card on $person the same words in both media',
      ({ owner, person, at, showAt = 0 }) => {
        expect(cardAt([owner, person], ['episode', showAt], locale)).toBe(
          cardAt([owner, person], ['chapter', at], locale),
        )
      },
    )

    // The card the books' old one shared stays the show's, word for word.
    it.each(SHOWN)(
      'keeps the show’s card $owner gives $person',
      ({ owner, person, show: { from, through, type, words } }) => {
        expect(from).toBeGreaterThan(0)
        for (let count = from; count <= through; count += 1) {
          expect(
            cardAt([owner, person], ['episode', count], locale),
            `episode ${String(count)}`,
          ).toBe(`${type[locale]} · ${words[locale]}`)
        }
      },
    )

    // The sibling #2717 missed: the show's card, rewritten with the books'
    // in the snapshot both media shared, opens with Robert's death. #2719
    // splits that page for Eddard's card, and both halves carry this one.
    it('opens Robert’s card on Joffrey in both media with his death', () => {
      const pair: [string, string] = ['robert-baratheon', 'joffrey-baratheon']

      expect(snapshotSources('robert-baratheon', 'episode', 7)).toStrictEqual([
        'episode',
      ])
      expect(snapshotSources('robert-baratheon', 'chapter', 50)).toStrictEqual([
        'chapter',
      ])
      expect(cardOn(pair, ['episode', 7], locale)).toBe(HEIR_CROWNED[locale])
      expect(cardOn(pair, ['chapter', 50], locale)).toBe(HEIR_CROWNED[locale])
      expect(cardOn(pair, ['episode', 6], locale) ?? '').not.toContain(
        HEIR_CROWNED[locale],
      )
      expect(cardOn(pair, ['episode', 32], locale) ?? '').not.toContain(
        HEIR_CROWNED[locale],
      )
    })

    it.each(SNAPSHOTS)(
      'keeps $owner’s people, in order, at the chapter-$at snapshot',
      ({ owner, at }) => {
        expect(people(owner, ['chapter', at], locale)).toStrictEqual(
          people(owner, ['chapter', at - 1], locale),
        )
      },
    )

    // A snapshot copies the page before it: every card no pin swaps there is
    // the card the page showed one chapter before, type and words alike.
    it.each(SNAPSHOTS)(
      'copies $owner’s unpinned cards into the chapter-$at snapshot',
      ({ owner, at }) => {
        const unpinned = people(owner, ['chapter', at], locale).filter(
          (person) => !pinnedAt(owner, person, at),
        )
        const page = (count: number): string[] =>
          unpinned.map(
            (person) =>
              `${person}: ${cardAt([owner, person], ['chapter', count], locale)}`,
          )

        expect(page(at)).toStrictEqual(page(at - 1))
      },
    )

    // A split page is the same page in both media but for the one card,
    // which is the same too where `both` marks it, and for the `books` card.
    it.each(SPLITS)(
      'shows $owner’s page at episode $episode as the books’ at chapter $chapter, but for $person',
      ({ both, owner, person, books = person, episode, chapter, sameIn }) => {
        const alike = both === true || sameIn?.includes(locale) === true
        const page = (at: [Unit, number]): string[] =>
          people(owner, at, locale)
            .filter((id) => id !== person && id !== books)
            .toSorted(byId)
            .map((id) => `${id}: ${cardAt([owner, id], at, locale)}`)

        expect(
          people(owner, ['episode', episode], locale).toSorted(byId),
        ).toStrictEqual(
          people(owner, ['chapter', chapter], locale).toSorted(byId),
        )
        expect(page(['episode', episode])).toStrictEqual(
          page(['chapter', chapter]),
        )
        // A `both` split's halves give the same card, as do those `sameIn`
        // the locale; the others differ.
        expect(
          cardAt([owner, person], ['episode', episode], locale)
            === cardAt([owner, person], ['chapter', chapter], locale),
        ).toBe(alike)
        // A `books` card always differs between the halves.
        expect(
          cardAt([owner, books], ['episode', episode], locale)
            === cardAt([owner, books], ['chapter', chapter], locale),
        ).toBe(books === person && alike)
      },
    )
  },
)
