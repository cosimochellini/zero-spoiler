import { describe, expect, it } from 'vitest'

import { toldIn } from '~/data/reveal'
import { type Locale, LOCALES } from '~/i18n/locales'
import { lastCountOf } from '~/test/cardRanges'
import type { Unit } from '~/test/gates'
import { loadedSeries } from '~/test/series'
import { cardOn, people, typeOn } from '~/test/thronesRelationships'

// The show's older cards on the crown, part 2, and the south that went stale
// before season 8 (#2718, a batch of #2709): each still named its person by a
// title or office the person had lost, at the episode where the person dies or
// leaves it. Renly dies in "The Ghost of Harrenhal" (15); Tywin takes over as
// Hand from Tyrion in "Valar Morghulis" (20) and dies in "The Children" (40);
// Qyburn is master of whisperers in Varys's place in "The House of Black and
// White" (42); Stannis, Selyse and Myrcella die in "Mother’s Mercy" (50), where
// Davos stops being Stannis's Hand; Doran and Trystane die in "The Red Woman"
// (51); Tommen strips Jaime of his white cloak in "Blood of My Blood" (56); and
// in "The Winds of Winter" (60) the High Sparrow, Kevan, Mace, Margaery and
// Pycelle die and Cersei is crowned. The rows are
// docs/content-provenance/game-of-thrones-older-stale-cards.md's.
//
// A card whose own snapshot opens at the count is reworded in place.
// `snapshot` marks one the owner's page files a new show-only snapshot for,
// copying the page before it with only that card swapped; `split` marks a page
// both media shared at the count, split so the books keep theirs, and gives
// the site chapter of the books' half. `words` are new on the card at `at`;
// `type` is its type there, new at `at` unless `retyped` is false. `through`
// is the last episode the page shows the card unchanged. `bookType` marks a
// type the books' own card on the person also has, so only its words and
// whole card are held off the books. `bookAt` marks a card whose event the
// books tell too, at that site chapter, with a card of their own (#2720): the
// show's card, words and type are held off the books only before it, and the
// books' card must change there. `sameIn` lists the locales where the books'
// own card there reads the same as the show's, word for word.
interface StalePin {
  at: number
  bookAt?: number
  bookType?: true
  owner: string
  person: string
  retyped?: false
  sameIn?: Locale[]
  snapshot?: true
  split?: number
  through: number
  type: Record<Locale, string>
  words?: Record<Locale, string>
}

const LATE_KING = { en: 'Late king', it: 'Re defunto' }
const LATE_CLAIMANT = { en: 'Late claimant', it: 'Defunto pretendente' }
const LATE_HIGH_SEPTON = { en: 'Late High Septon', it: 'Defunto Alto Septon' }
const LATE_HAND = { en: 'Late Hand of the King', it: 'Defunto Primo Cavaliere' }
const LATE_PRINCE = { en: 'Late prince', it: 'Principe defunto' }
const QUEEN = { en: 'Queen', it: 'Regina' }

const PINS: StalePin[] = [
  // Renly dies in "The Ghost of Harrenhal" (15).
  {
    owner: 'brienne-of-tarth',
    person: 'renly-baratheon',
    at: 15,
    bookAt: 107,
    through: 33,
    type: LATE_KING,
    words: {
      en: 'Renly, then the king she guards.',
      it: 'Renly, allora il re che Brienne protegge.',
    },
  },
  {
    owner: 'catelyn-stark',
    person: 'renly-baratheon',
    at: 15,
    through: 15,
    snapshot: true,
    type: LATE_KING,
    words: {
      en: 'Renly, the Baratheon who also called himself king',
      it: 'Renly, il Baratheon che si era proclamato re a sua volta',
    },
  },
  {
    owner: 'loras-tyrell',
    person: 'renly-baratheon',
    at: 15,
    through: 18,
    retyped: false,
    type: { en: 'Lover', it: 'Amante' },
    words: {
      en: 'His lover Renly, then king, killed in his tent.',
      it: 'Il suo amante Renly, allora re, ucciso nella sua tenda.',
    },
  },
  {
    owner: 'loras-tyrell',
    person: 'renly-baratheon',
    at: 19,
    through: 21,
    retyped: false,
    type: { en: 'Lover', it: 'Amante' },
    words: {
      en: 'His lover Renly, the late king, whose armor Loras wears',
      it: 'Il suo amante Renly, il re defunto, di cui Loras indossa',
    },
  },
  {
    owner: 'loras-tyrell',
    person: 'renly-baratheon',
    at: 22,
    through: 45,
    retyped: false,
    type: { en: 'Lover', it: 'Amante' },
    words: {
      en: 'His lover Renly, then king, who was killed in his tent.',
      it: 'Il suo amante Renly, allora re, che è stato ucciso nella sua tenda.',
    },
  },
  // Margaery is Renly's widow from his death, and the card holds once she
  // marries Joffrey (32) and when she dies (60).
  {
    owner: 'renly-baratheon',
    person: 'margaery-tyrell',
    at: 15,
    through: 73,
    type: { en: 'Wife', it: 'Moglie' },
    words: {
      en: 'His queen, then his widow.',
      it: 'La sua regina, poi sua vedova.',
    },
  },

  // Tywin takes over as Hand in "Valar Morghulis" (20).
  {
    owner: 'bronn',
    person: 'tyrion-lannister',
    at: 20,
    through: 20,
    snapshot: true,
    retyped: false,
    type: { en: 'Employer', it: 'Datore di lavoro' },
    words: {
      en: 'Tyrion, then Hand, who rewarded his loyalty',
      it: 'Tyrion, allora Primo Cavaliere, che ha premiato la sua lealtà',
    },
  },
  {
    owner: 'cersei-lannister',
    person: 'tyrion-lannister',
    at: 20,
    through: 20,
    snapshot: true,
    retyped: false,
    type: { en: 'Brother', it: 'Fratello' },
    words: {
      en: 'Her brother, then the acting Hand. He sent Myrcella to Dorne',
      it: 'Suo fratello, allora Primo Cavaliere in carica. Ha mandato Myrcella',
    },
  },
  {
    owner: 'daisy',
    person: 'tyrion-lannister',
    at: 20,
    through: 31,
    snapshot: true,
    retyped: false,
    type: { en: 'Her payer', it: 'Chi la paga' },
    words: {
      en: 'Tyrion, then Hand of the King, who hired her and Ros out',
      it: 'Tyrion, allora Primo Cavaliere del re, che l’ha mandata con Ros',
    },
  },
  {
    owner: 'janos-slynt',
    person: 'tyrion-lannister',
    at: 20,
    through: 30,
    snapshot: true,
    bookType: true,
    type: {
      en: 'Former Hand who exiled him',
      it: 'Ex Primo Cavaliere che lo ha esiliato',
    },
    words: {
      en: 'Tyrion, then the acting Hand, who sent him to the Wall',
      it: 'Tyrion, allora Primo Cavaliere in carica, che lo ha mandato',
    },
  },
  {
    owner: 'kevan-lannister',
    person: 'tyrion-lannister',
    at: 20,
    through: 31,
    snapshot: true,
    retyped: false,
    type: { en: 'Nephew', it: 'Nipote' },
    words: {
      en: 'His nephew Tyrion, then Hand of the King,',
      it: 'Suo nipote Tyrion, allora Primo Cavaliere,',
    },
  },
  {
    owner: 'pycelle',
    person: 'tyrion-lannister',
    at: 20,
    through: 22,
    snapshot: true,
    retyped: false,
    type: { en: 'Captor', it: 'Carceriere' },
    words: {
      en: 'Tyrion, then Hand, who tested him',
      it: 'Tyrion, allora Primo Cavaliere, che lo ha messo alla prova',
    },
  },
  {
    owner: 'shae',
    person: 'tyrion-lannister',
    at: 20,
    through: 21,
    snapshot: true,
    retyped: false,
    type: { en: 'Lover', it: 'Amante' },
    words: {
      en: 'Tyrion, who kept her hidden in the Tower of the Hand',
      it: 'Tyrion, che l’ha tenuta nascosta nella Torre del Primo Cavaliere',
    },
  },
  // Sibling of Pycelle's row on Tyrion: Varys's card at 20 (#2718).
  {
    owner: 'varys',
    person: 'tyrion-lannister',
    at: 20,
    through: 23,
    type: { en: 'Wounded former Hand', it: 'Ex Primo Cavaliere ferito' },
  },

  // Tyrion kills Tywin in "The Children" (40).
  {
    owner: 'addam-marbrand',
    person: 'tywin-lannister',
    at: 40,
    bookAt: 221,
    through: 73,
    snapshot: true,
    retyped: false,
    type: { en: 'Commander', it: 'Comandante' },
    words: {
      en: 'Tywin, the lord he served in the war',
      it: 'Tywin, il lord al cui servizio ha combattuto',
    },
  },
  {
    owner: 'amory-lorch',
    person: 'tywin-lannister',
    at: 40,
    through: 73,
    snapshot: true,
    retyped: false,
    type: { en: 'Lord', it: 'Signore' },
    words: {
      en: 'Tywin, the lord he served at Harrenhal, who scolded him',
      it: 'Tywin, il lord che Amory ha servito a Harrenhal. Tywin lo ha rimproverato',
    },
  },
  {
    owner: 'joffrey-baratheon',
    person: 'tywin-lannister',
    at: 40,
    bookAt: 221,
    sameIn: ['it'],
    through: 73,
    snapshot: true,
    retyped: false,
    type: { en: 'Grandfather', it: 'Nonno' },
    words: {
      en: 'His grandfather, then Hand of the King,',
      it: 'Suo nonno, allora Primo Cavaliere,',
    },
  },
  {
    owner: 'kevan-lannister',
    person: 'tywin-lannister',
    at: 40,
    bookAt: 221,
    sameIn: ['it'],
    through: 53,
    split: 221,
    retyped: false,
    type: { en: 'Brother', it: 'Fratello' },
    words: {
      en: 'His elder brother, then Hand of the King, killed by Tyrion with a crossbow.',
      it: 'Il fratello maggiore, allora Primo Cavaliere, ucciso da Tyrion con una balestra.',
    },
  },
  {
    owner: 'pycelle',
    person: 'tywin-lannister',
    at: 40,
    bookAt: 221,
    sameIn: ['en', 'it'],
    through: 52,
    type: LATE_HAND,
    words: {
      en: 'The Hand he served, killed by Tyrion in the night.',
      it: 'Il Primo Cavaliere che serviva, ucciso da Tyrion nella notte.',
    },
  },
  {
    owner: 'shae',
    person: 'tywin-lannister',
    at: 40,
    bookAt: 221,
    through: 73,
    split: 221,
    type: LATE_HAND,
    words: {
      en: 'Tywin, then Hand, in whose bed Tyrion found her. Tyrion killed him the same night.',
      it: 'Tywin, allora Primo Cavaliere, nel cui letto Tyrion l’ha trovata. Tyrion lo ha ucciso quella stessa notte.',
    },
  },
  {
    owner: 'varys',
    person: 'tywin-lannister',
    at: 40,
    bookAt: 221,
    sameIn: ['en', 'it'],
    through: 50,
    split: 221,
    type: LATE_HAND,
    words: {
      en: 'Tywin, then Hand, killed by Tyrion',
      it: 'Tywin, allora Primo Cavaliere, ucciso da Tyrion',
    },
  },

  // Qyburn is master of whisperers in "The House of Black and White" (42).
  {
    owner: 'illyrio-mopatis',
    person: 'varys',
    at: 42,
    through: 71,
    snapshot: true,
    retyped: false,
    type: { en: 'Secret ally', it: 'Alleato segreto' },
    words: {
      en: 'Varys, then the king’s master of whisperers. Illyrio met him',
      it: 'Varys, allora maestro dei sussurri del re. Illyrio lo ha incontrato',
    },
  },

  // "Mother’s Mercy" (50): Stannis, Selyse and Myrcella die, and Davos is no
  // longer Stannis's Hand.
  {
    owner: 'cressen',
    person: 'stannis-baratheon',
    at: 50,
    through: 73,
    snapshot: true,
    type: LATE_KING,
  },
  {
    owner: 'davos-seaworth',
    person: 'stannis-baratheon',
    at: 50,
    through: 50,
    type: LATE_KING,
    words: {
      en: 'Stannis, then king, whose army the Boltons rout',
      it: 'Stannis, allora re, il cui esercito viene sbaragliato',
    },
  },
  {
    owner: 'davos-seaworth',
    person: 'stannis-baratheon',
    at: 51,
    through: 51,
    retyped: false,
    type: LATE_KING,
    words: {
      en: 'Stannis, then king, whose army the Boltons routed',
      it: 'Stannis, allora re, il cui esercito è stato sbaragliato',
    },
  },
  {
    owner: 'davos-seaworth',
    person: 'stannis-baratheon',
    at: 54,
    through: 56,
    retyped: false,
    type: LATE_KING,
    words: {
      en: 'Stannis, then king, routed outside Winterfell.',
      it: 'Stannis, allora re, sconfitto fuori da Grande Inverno.',
    },
  },
  {
    owner: 'janos-slynt',
    person: 'stannis-baratheon',
    at: 50,
    through: 73,
    snapshot: true,
    type: LATE_KING,
    words: {
      en: 'Stannis, then king, who watched Jon behead Janos',
      it: 'Stannis, allora re, che ha guardato Jon decapitare Janos',
    },
  },
  {
    owner: 'melisandre',
    person: 'stannis-baratheon',
    at: 50,
    through: 50,
    type: LATE_KING,
    words: {
      en: 'Stannis, then king, whose camp she flees',
      it: 'Stannis, allora re, dal cui campo Melisandre fugge',
    },
  },
  {
    owner: 'melisandre',
    person: 'stannis-baratheon',
    at: 51,
    through: 52,
    retyped: false,
    type: LATE_KING,
    words: {
      en: 'Stannis, then king, whose camp she fled',
      it: 'Stannis, allora re, dal cui campo Melisandre è fuggita',
    },
  },
  {
    owner: 'petyr-baelish',
    person: 'stannis-baratheon',
    at: 50,
    through: 50,
    snapshot: true,
    type: LATE_CLAIMANT,
    words: {
      en: 'Stannis, whom Petyr, leaving Winterfell, expected',
      it: 'Stannis, che Petyr, lasciando Grande Inverno, dava per vincitore',
    },
  },
  // Sibling of Petyr's row on Stannis at 50: the card at 51 names him too.
  {
    owner: 'petyr-baelish',
    person: 'stannis-baratheon',
    at: 51,
    through: 53,
    type: { en: 'Defeated claimant', it: 'Pretendente sconfitto' },
    words: {
      en: 'Stannis, whom Petyr, leaving Winterfell, had expected',
      it: 'Stannis, che Petyr, lasciando Grande Inverno, dava per vincitore contro i Bolton. I Bolton hanno distrutto',
    },
  },
  {
    owner: 'podrick-payne',
    person: 'stannis-baratheon',
    at: 50,
    through: 50,
    type: LATE_CLAIMANT,
    words: {
      en: 'Stannis, whose army reaches Winterfell.',
      it: 'Stannis, il cui esercito arriva a Grande Inverno.',
    },
  },
  {
    owner: 'sansa-stark',
    person: 'stannis-baratheon',
    at: 50,
    through: 50,
    type: LATE_CLAIMANT,
    words: {
      en: 'Stannis, whose army she sees meet the Boltons',
      it: 'Stannis, il cui esercito Sansa vede scontrarsi con i Bolton',
    },
  },
  {
    owner: 'melisandre',
    person: 'selyse-baratheon',
    at: 50,
    through: 50,
    type: { en: 'Late queen', it: 'Regina defunta' },
    words: {
      en: 'Selyse, then queen, who hangs herself',
      it: 'Selyse, allora regina, che si impicca',
    },
  },
  {
    owner: 'melisandre',
    person: 'selyse-baratheon',
    at: 51,
    through: 53,
    retyped: false,
    type: { en: 'Late queen', it: 'Regina defunta' },
    words: {
      en: 'Selyse, then queen, who hanged herself',
      it: 'Selyse, allora regina, che si è impiccata',
    },
  },
  {
    owner: 'jon-snow',
    person: 'davos-seaworth',
    at: 50,
    through: 50,
    type: { en: 'Knight', it: 'Cavaliere' },
    words: {
      en: 'Davos, then Stannis’s Hand, back at Castle Black',
      it: 'Davos, allora Primo Cavaliere di Stannis, tornato a Castello Nero',
    },
  },
  {
    owner: 'melisandre',
    person: 'davos-seaworth',
    at: 50,
    through: 50,
    retyped: false,
    type: { en: 'Doubter', it: 'Scettico' },
    words: {
      en: 'Davos, then Stannis’s Hand, who asks her about Shireen',
      it: 'Davos, allora Primo Cavaliere di Stannis, che le chiede di Shireen',
    },
  },
  {
    owner: 'stannis-baratheon',
    person: 'davos-seaworth',
    at: 50,
    through: 73,
    type: { en: 'Former Hand', it: 'Ex Primo Cavaliere' },
    words: {
      en: 'Davos, then his Hand, whom Stannis sent back',
      it: 'Davos, allora suo Primo Cavaliere, che Stannis ha rimandato',
    },
  },
  {
    owner: 'doran-martell',
    person: 'myrcella-baratheon',
    at: 50,
    through: 50,
    type: {
      en: 'Son’s late betrothed',
      it: 'Defunta promessa sposa del figlio',
    },
  },
  {
    owner: 'trystane-martell',
    person: 'myrcella-baratheon',
    at: 50,
    through: 50,
    type: { en: 'Late betrothed', it: 'Defunta promessa sposa' },
  },
  // Siblings of the rows on Myrcella at 50: Doran's and Jaime's cards on
  // Trystane, who sails with her.
  {
    owner: 'doran-martell',
    person: 'trystane-martell',
    at: 50,
    through: 50,
    retyped: false,
    type: { en: 'Son', it: 'Figlio' },
    words: {
      en: 'His son, who sails for King’s Landing with Myrcella',
      it: 'Il figlio, che salpa con Myrcella per Approdo del Re',
    },
  },
  {
    owner: 'jaime-lannister',
    person: 'trystane-martell',
    at: 50,
    through: 50,
    type: {
      en: 'Myrcella’s former betrothed',
      it: 'Ex promesso sposo di Myrcella',
    },
    words: {
      en: 'In Dorne Trystane spared Bronn on one condition.',
      it: 'A Dorne Trystane ha risparmiato Bronn a una condizione.',
    },
  },
  // Siblings of Doran's row on Trystane: Jaime's card on Doran and
  // Trystane's on Jaime no longer send Myrcella home at 50.
  {
    owner: 'jaime-lannister',
    person: 'doran-martell',
    at: 50,
    through: 50,
    retyped: false,
    type: { en: 'Prince of Dorne', it: 'Principe di Dorne' },
    words: {
      en: 'He let Myrcella leave for home',
      it: 'Ha lasciato partire Myrcella verso casa',
    },
  },
  {
    owner: 'trystane-martell',
    person: 'jaime-lannister',
    at: 50,
    through: 50,
    retyped: false,
    type: { en: 'Myrcella’s uncle', it: 'Zio di Myrcella' },
    words: {
      en: 'who agreed to Doran’s terms: Myrcella would go home',
      it: 'che ha accettato le condizioni di Doran: Myrcella sarebbe tornata',
    },
  },
  {
    owner: 'doran-martell',
    person: 'jaime-lannister',
    at: 50,
    through: 50,
    retyped: false,
    type: { en: 'Lannister guest', it: 'Ospite Lannister' },
    words: {
      en: 'Doran drank to King Tommen and let Jaime take Myrcella home',
      it: 'Doran ha brindato a re Tommen e ha lasciato che Jaime riportasse',
    },
  },
  {
    owner: 'areo-hotah',
    person: 'jaime-lannister',
    at: 50,
    through: 50,
    snapshot: true,
    retyped: false,
    type: { en: 'Lannister guest', it: 'Ospite Lannister' },
    words: {
      en: 'whom Areo escorted to the prince. Doran let Jaime take',
      it: 'che Areo ha accompagnato dal principe. Doran ha lasciato',
    },
  },
  {
    owner: 'ellaria-sand',
    person: 'doran-martell',
    at: 50,
    through: 50,
    retyped: false,
    type: { en: 'Prince of Dorne', it: 'Principe di Dorne' },
    words: {
      en: 'who drank to King Tommen and let Myrcella leave for home',
      it: 'che ha brindato a re Tommen e ha lasciato partire Myrcella',
    },
  },

  // Ellaria kills Doran, and the Sand Snakes Trystane, in "The Red Woman" (51).
  {
    owner: 'areo-hotah',
    person: 'doran-martell',
    at: 51,
    through: 73,
    type: LATE_PRINCE,
    words: {
      en: 'Doran, then Prince of Dorne, whom Areo guards',
      it: 'Doran, allora principe di Dorne, che Areo scorta',
    },
  },
  {
    owner: 'jaime-lannister',
    person: 'doran-martell',
    at: 51,
    through: 51,
    type: LATE_PRINCE,
    words: {
      en: 'Doran, then Prince of Dorne, who received Jaime',
      it: 'Doran, allora principe di Dorne, che ha accolto Jaime',
    },
  },
  {
    owner: 'obara-sand',
    person: 'doran-martell',
    at: 51,
    through: 73,
    retyped: false,
    type: { en: 'Uncle', it: 'Zio' },
    words: {
      en: 'Her uncle Doran, then Prince of Dorne,',
      it: 'Lo zio Doran, allora principe di Dorne,',
    },
  },
  {
    owner: 'trystane-martell',
    person: 'doran-martell',
    at: 51,
    through: 73,
    retyped: false,
    type: { en: 'Father', it: 'Padre' },
    words: {
      en: 'His father Doran, then Prince of Dorne,',
      it: 'Suo padre Doran, allora principe di Dorne,',
    },
  },
  {
    owner: 'jaime-lannister',
    person: 'trystane-martell',
    at: 51,
    through: 51,
    type: {
      en: 'Myrcella’s late betrothed',
      it: 'Defunto promesso sposo di Myrcella',
    },
    words: {
      en: 'who was to marry Myrcella',
      it: 'che doveva sposare Myrcella',
    },
  },
  {
    owner: 'myrcella-baratheon',
    person: 'trystane-martell',
    at: 51,
    through: 73,
    snapshot: true,
    type: { en: 'Late betrothed', it: 'Defunto promesso sposo' },
    words: {
      en: 'who sailed with Myrcella',
      it: 'Trystane è salpato con Myrcella',
    },
  },

  // Tommen strips Jaime of his white cloak in "Blood of My Blood" (56).
  {
    owner: 'high-sparrow',
    person: 'jaime-lannister',
    at: 56,
    through: 59,
    retyped: false,
    type: { en: 'Kingslayer', it: 'Sterminatore di Re' },
    words: {
      en: 'Jaime, then Lord Commander, who comes with the Tyrell army',
      it: 'Jaime, allora Lord Comandante, che arriva con l’esercito Tyrell',
    },
  },
  {
    owner: 'mace-tyrell',
    person: 'jaime-lannister',
    at: 56,
    through: 59,
    retyped: false,
    type: { en: 'Ally', it: 'Alleato' },
    words: {
      en: 'Jaime, then Lord Commander, who meets Mace’s army',
      it: 'Jaime, allora Lord Comandante, che accoglie l’esercito di Mace',
    },
  },
  {
    owner: 'tommen-baratheon',
    person: 'jaime-lannister',
    at: 56,
    through: 59,
    retyped: false,
    type: { en: 'Uncle and father', it: 'Zio e padre' },
    words: {
      en: 'Jaime, then Lord Commander, whom Tommen strips',
      it: 'Jaime, allora Lord Comandante, che Tommen rimuove',
    },
  },

  // "The Winds of Winter" (60): the Great Sept burns, Pycelle is stabbed,
  // and Cersei is crowned.
  {
    owner: 'high-sparrow',
    person: 'cersei-lannister',
    at: 60,
    through: 73,
    retyped: false,
    type: { en: 'Accused', it: 'Accusata' },
    words: {
      en: 'Cersei, then the king’s mother,',
      it: 'Cersei, allora madre del re,',
    },
  },
  {
    owner: 'mace-tyrell',
    person: 'cersei-lannister',
    at: 60,
    through: 71,
    type: QUEEN,
    words: {
      en: 'Cersei, then queen mother, who does not come',
      it: 'Cersei, allora regina madre, che non si presenta',
    },
  },
  {
    owner: 'meryn-trant',
    person: 'cersei-lannister',
    at: 60,
    through: 71,
    snapshot: true,
    type: QUEEN,
    words: {
      en: 'Cersei, then queen mother, who sent Meryn',
      it: 'Cersei, allora regina madre, che aveva mandato Meryn',
    },
  },
  {
    owner: 'olenna-tyrell',
    person: 'cersei-lannister',
    at: 60,
    through: 61,
    type: QUEEN,
    words: {
      en: 'Cersei, then queen mother, who has the Great Sept burned',
      it: 'Cersei, allora regina madre, che fa bruciare',
    },
  },
  {
    owner: 'pycelle',
    person: 'cersei-lannister',
    at: 60,
    through: 71,
    bookType: true,
    type: QUEEN,
    words: {
      en: 'Cersei, then queen mother, who walked into the small council',
      it: 'Cersei, allora regina madre, che è entrata nel concilio ristretto',
    },
  },
  {
    owner: 'meryn-trant',
    person: 'mace-tyrell',
    at: 60,
    through: 73,
    snapshot: true,
    retyped: false,
    type: { en: 'Lord he guarded', it: 'Lord che scortava' },
    words: {
      en: 'Mace Tyrell, then master of coin,',
      it: 'Mace Tyrell, allora maestro del conio,',
    },
  },
  // Sibling of Meryn's row on Mace: Pycelle's card at 60 (#2718).
  {
    owner: 'pycelle',
    person: 'mace-tyrell',
    at: 60,
    through: 73,
    retyped: false,
    type: { en: 'Fellow councillor', it: 'Collega del concilio' },
    words: {
      en: 'Mace Tyrell, then master of coin, back on the small council.',
      it: 'Mace Tyrell, allora maestro del conio, di nuovo al concilio ristretto.',
    },
  },
  {
    owner: 'cersei-lannister',
    person: 'high-sparrow',
    at: 60,
    through: 60,
    retyped: false,
    type: { en: 'Enemy', it: 'Nemico' },
    words: {
      en: 'The High Sparrow, then High Septon.',
      it: 'L’Alto Passero, allora Alto Septon.',
    },
  },
  {
    owner: 'lancel-lannister',
    person: 'high-sparrow',
    at: 60,
    through: 73,
    type: LATE_HIGH_SEPTON,
    words: {
      en: 'The High Sparrow, then High Septon, who sends Lancel',
      it: 'L’Alto Passero, allora Alto Septon, che manda Lancel',
    },
  },
  {
    owner: 'loras-tyrell',
    person: 'high-sparrow',
    at: 60,
    through: 73,
    retyped: false,
    type: { en: 'Judge', it: 'Giudice' },
    words: {
      en: 'The High Sparrow, then High Septon, to whom Loras confesses',
      it: 'L’Alto Passero, allora Alto Septon, davanti al quale Loras',
    },
  },
  {
    owner: 'mace-tyrell',
    person: 'high-sparrow',
    at: 60,
    through: 73,
    type: LATE_HIGH_SEPTON,
    words: {
      en: 'The High Sparrow, then High Septon, burned to death',
      it: 'L’Alto Passero, allora Alto Septon, morto bruciato',
    },
  },
  {
    owner: 'margaery-tyrell',
    person: 'high-sparrow',
    at: 60,
    through: 73,
    type: LATE_HIGH_SEPTON,
    words: {
      en: 'The High Sparrow, then High Septon, who will not listen',
      it: 'L’Alto Passero, allora Alto Septon, che non dà ascolto',
    },
  },
  {
    owner: 'tommen-baratheon',
    person: 'high-sparrow',
    at: 60,
    through: 73,
    type: LATE_HIGH_SEPTON,
    words: {
      en: 'The High Sparrow, then High Septon, burned to death',
      it: 'L’Alto Passero, allora Alto Septon, morto bruciato',
    },
  },
  {
    owner: 'unella',
    person: 'high-sparrow',
    at: 60,
    through: 73,
    type: LATE_HIGH_SEPTON,
    words: {
      en: 'The High Sparrow, then the High Septon she served',
      it: 'L’Alto Passero, allora l’Alto Septon che Unella serviva',
    },
  },
  {
    owner: 'lancel-lannister',
    person: 'kevan-lannister',
    at: 60,
    through: 73,
    retyped: false,
    type: { en: 'Father', it: 'Padre' },
    words: {
      en: 'His father, then Hand of the King,',
      it: 'Il padre, allora Primo Cavaliere del re,',
    },
  },
  {
    owner: 'pycelle',
    person: 'kevan-lannister',
    at: 60,
    through: 73,
    type: { en: 'Late Hand of the King', it: 'Defunto Primo Cavaliere del re' },
    words: {
      en: 'whom Pycelle summoned back to court as Hand.',
      it: 'che Pycelle ha richiamato a corte come Primo Cavaliere.',
    },
  },
  {
    owner: 'tommen-baratheon',
    person: 'kevan-lannister',
    at: 60,
    through: 73,
    retyped: false,
    type: { en: 'Great-uncle', it: 'Prozio' },
    words: {
      en: 'His great-uncle, then Hand of the King,',
      it: 'Il prozio, allora Primo Cavaliere del re,',
    },
  },
  {
    owner: 'high-sparrow',
    person: 'margaery-tyrell',
    at: 60,
    through: 73,
    type: { en: 'Late queen', it: 'Regina defunta' },
    words: {
      en: 'Margaery, then the young queen,',
      it: 'Margaery, allora giovane regina,',
    },
  },
  {
    owner: 'tommen-baratheon',
    person: 'margaery-tyrell',
    at: 60,
    through: 73,
    retyped: false,
    type: { en: 'Wife', it: 'Moglie' },
    words: {
      en: 'His wife, then queen, killed',
      it: 'La moglie, allora regina, morta',
    },
  },
  {
    owner: 'qyburn',
    person: 'pycelle',
    at: 60,
    through: 61,
    retyped: false,
    type: { en: 'Rival', it: 'Rivale' },
    words: {
      en: 'Pycelle, then Grand Maester.',
      it: 'Pycelle, allora Gran Maestro.',
    },
  },
]

const { archive } = loadedSeries('game-of-thrones')

/** The last episode of the show. */
const SHOW_END = lastCountOf(archive, 'episode')

/** The last site chapter of the books. */
const BOOKS_END = lastCountOf(archive, 'chapter')

/** A card's type and words at a count, as one text. */
function cardAt(
  pair: [string, string],
  at: [Unit, number],
  locale: Locale,
): string {
  const type = typeOn(pair, at, locale)

  return type === undefined ? '' : `${type} · ${cardOn(pair, at, locale) ?? ''}`
}

/** The `source` of each of an owner's entries told at one count of a medium. */
function sourcesAt(owner: string, unit: Unit, at: number): string[] {
  const entity = archive.getCharacter(owner)
  if (entity === undefined) {
    throw new Error(`${owner} is not a character`)
  }

  return archive
    .datedOf(entity, 'relationships')
    .filter(
      (entry) =>
        toldIn(entry, unit)
        && (unit === 'episode' ? entry.episode : entry.chapter) === at,
    )
    .map(({ source }) => source ?? 'both')
}

/** Whether a pin changes a card on an owner's page at an episode. */
function pinnedAt(owner: string, person: string, at: number): boolean {
  return PINS.some(
    (pin) => pin.owner === owner && pin.person === person && pin.at === at,
  )
}

const SNAPSHOTS = PINS.filter(({ snapshot }) => snapshot === true)

/** A pin on a page split between the media. */
interface SplitPin extends StalePin {
  split: number
}

/** A pin with new words. */
interface WordedPin extends StalePin {
  words: Record<Locale, string>
}

const SPLITS = PINS.filter((pin): pin is SplitPin => pin.split !== undefined)

const IN_PLACE = PINS.filter(
  ({ snapshot, split }) => snapshot === undefined && split === undefined,
)

const RETYPED = PINS.filter(({ retyped }) => retyped !== false)

const WORDED = PINS.filter((pin): pin is WordedPin => pin.words !== undefined)

describe('Game of Thrones older stale cards on the crown and the south', () => {
  // One entry opens there, and the books never read it.
  it.each(SNAPSHOTS)(
    'files a show-only snapshot for $owner at episode $at',
    ({ owner, at }) => {
      expect(sourcesAt(owner, 'episode', at)).toStrictEqual(['episode'])
    },
  )

  // A split keeps the episode's page in the show alone, and the books'
  // page, once shared, in the books alone, so the books walk the same pages
  // as before.
  it.each(SPLITS)(
    'splits $owner’s page at episode $at and chapter $split between the media',
    ({ owner, at, split }) => {
      expect(sourcesAt(owner, 'episode', at)).toStrictEqual(['episode'])
      expect(sourcesAt(owner, 'chapter', split)).toStrictEqual(['chapter'])
    },
  )

  // A card reworded in place sits in the one show snapshot that already
  // opened at the count: the card was written at or after the change.
  it.each(IN_PLACE)(
    'rewords $owner’s card on $person in the show snapshot open at $at',
    ({ owner, at }) => {
      expect(sourcesAt(owner, 'episode', at)).toHaveLength(1)
    },
  )
})

describe.each(LOCALES)(
  'Game of Thrones older stale cards on the crown and the south, in %s',
  (locale) => {
    it.each(PINS)(
      'types $owner’s card on $person at episode $at',
      ({ owner, person, at, type }) => {
        expect(typeOn([owner, person], ['episode', at], locale)).toBe(
          type[locale],
        )
      },
    )

    it.each(RETYPED)(
      'retypes $owner’s card on $person at episode $at, and not before',
      ({ owner, person, at, type }) => {
        expect(typeOn([owner, person], ['episode', at - 1], locale)).not.toBe(
          type[locale],
        )
      },
    )

    it.each(PINS.filter(({ retyped }) => retyped === false))(
      'keeps $owner’s type on $person across episode $at',
      ({ owner, person, at, type }) => {
        const before = typeOn([owner, person], ['episode', at - 1], locale)

        expect(before === undefined || before === type[locale]).toBe(true)
      },
    )

    it.each(WORDED)(
      'opens $owner’s new words on $person at episode $at',
      ({ owner, person, at, words }) => {
        expect(
          cardAt([owner, person], ['episode', at - 1], locale),
        ).not.toContain(words[locale])
        expect(cardAt([owner, person], ['episode', at], locale)).toContain(
          words[locale],
        )
      },
    )

    it.each(PINS)(
      'carries $owner’s card on $person unchanged from episode $at to $through',
      ({ owner, person, at, through }) => {
        const opened = cardAt([owner, person], ['episode', at], locale)

        for (let count = at + 1; count <= through; count += 1) {
          expect(
            cardAt([owner, person], ['episode', count], locale),
            `episode ${String(count)}`,
          ).toBe(opened)
        }
      },
    )

    it.each(PINS.filter(({ through }) => through < SHOW_END))(
      'shows $owner’s episode-$at card on $person no further than $through',
      ({ owner, person, at, through }) => {
        expect(
          cardAt([owner, person], ['episode', through + 1], locale),
        ).not.toBe(cardAt([owner, person], ['episode', at], locale))
      },
    )

    // The books keep every page they had: no chapter, from the first to the
    // last, shows the show's new card, but where the books' own card at the
    // same event reads the same (`sameIn`). Every count is read, so an entry
    // that lost its `source` shows here. The books' own words and type may
    // meet the show's from `bookAt`.
    it.each(PINS.filter(({ sameIn }) => sameIn?.includes(locale) !== true))(
      'keeps $owner’s episode-$at card on $person out of the books',
      ({ owner, person, at }) => {
        const shown = cardAt([owner, person], ['episode', at], locale)

        for (let count = 1; count <= BOOKS_END; count += 1) {
          expect(
            cardAt([owner, person], ['chapter', count], locale),
            `chapter ${String(count)}`,
          ).not.toBe(shown)
        }
      },
    )

    it.each(WORDED)(
      'keeps $owner’s episode-$at words on $person out of the books',
      ({ owner, person, words, bookAt }) => {
        for (let count = 1; count < (bookAt ?? BOOKS_END + 1); count += 1) {
          expect(
            cardOn([owner, person], ['chapter', count], locale) ?? '',
            `chapter ${String(count)}`,
          ).not.toContain(words[locale])
        }
      },
    )

    // A type the books' own card also has, as Pycelle's "Queen" on Cersei,
    // is held off only as part of the whole card.
    it.each(RETYPED.filter(({ bookType }) => bookType === undefined))(
      'keeps $owner’s episode-$at type on $person out of the books',
      ({ owner, person, type, bookAt }) => {
        for (let count = 1; count < (bookAt ?? BOOKS_END + 1); count += 1) {
          expect(
            typeOn([owner, person], ['chapter', count], locale),
            `chapter ${String(count)}`,
          ).not.toBe(type[locale])
        }
      },
    )

    // `sameIn` is exact: the books' card at `bookAt` is the show's card.
    it.each(PINS.filter(({ sameIn }) => sameIn?.includes(locale) === true))(
      'gives $owner’s card on $person the same words in both media',
      ({ owner, person, at, bookAt = 0 }) => {
        expect(cardAt([owner, person], ['chapter', bookAt], locale)).toBe(
          cardAt([owner, person], ['episode', at], locale),
        )
      },
    )

    // Where the books tell the event too, their own card changes at their
    // count.
    it.each(PINS.filter(({ bookAt }) => bookAt !== undefined))(
      'changes the books’ card of $owner on $person at their own count',
      ({ owner, person, bookAt = 0 }) => {
        expect(cardAt([owner, person], ['chapter', bookAt], locale)).not.toBe(
          cardAt([owner, person], ['chapter', bookAt - 1], locale),
        )
      },
    )

    it.each(SNAPSHOTS)(
      'keeps $owner’s people, in order, at the episode-$at snapshot',
      ({ owner, at }) => {
        expect(people(owner, ['episode', at], locale)).toStrictEqual(
          people(owner, ['episode', at - 1], locale),
        )
      },
    )

    // A snapshot copies the page before it: every card no pin swaps there is
    // the card the page showed one episode before, type and words alike.
    it.each(SNAPSHOTS)(
      'copies $owner’s unpinned cards into the episode-$at snapshot',
      ({ owner, at }) => {
        const unpinned = people(owner, ['episode', at], locale).filter(
          (person) => !pinnedAt(owner, person, at),
        )
        const page = (count: number): string[] =>
          unpinned.map(
            (person) =>
              `${person}: ${cardAt([owner, person], ['episode', count], locale)}`,
          )

        expect(page(at)).toStrictEqual(page(at - 1))
      },
    )

    // A split page is the books' page with one card swapped. The two cards
    // read alike only where `sameIn` says so.
    it.each(SPLITS)(
      'shows $owner’s page at episode $at as the books’ at $split, but for $person',
      ({ owner, person, at, split, sameIn }) => {
        const page = (where: [Unit, number]): string[] =>
          people(owner, where, locale)
            .filter((id) => id !== person)
            .map((id) => `${id}: ${cardAt([owner, id], where, locale)}`)

        expect(people(owner, ['episode', at], locale)).toStrictEqual(
          people(owner, ['chapter', split], locale),
        )
        expect(page(['episode', at])).toStrictEqual(page(['chapter', split]))
        expect(
          cardAt([owner, person], ['episode', at], locale)
            === cardAt([owner, person], ['chapter', split], locale),
        ).toBe(sameIn?.includes(locale) ?? false)
      },
    )
  },
)
