import { describe, expect, it } from 'vitest'

import { toldIn } from '~/data/reveal'
import type { Dated, Relationship } from '~/data/types'
import { type Locale, LOCALES } from '~/i18n/locales'
import { lastCountOf } from '~/test/cardRanges'
import { loadedSeries } from '~/test/series'
import { cardOn, people, typeOn } from '~/test/thronesRelationships'

// The show's older cards on the North, the Wall and Essos that went stale
// before season 8 (#2716, the last batch of #2709): each still named its
// person by a title or office the person had lost, at the episode where the
// person dies, leaves the office or gives up the crown. The rows, with the
// scene that makes each old card untrue, are in
// docs/content-provenance/game-of-thrones-older-stale-cards.md. Each card is
// reworded from that episode on in the show alone: in place, when the card
// already sits in a show-only snapshot opening there; in a new show-only
// snapshot (`snapshot`), a copy of the page the episode before with only the
// pinned cards swapped; or in the show's half of a page both media shared
// (SPLITS), which the books keep as it was. `words` are new on the card at
// `at`; `type` is its type there, new at `at` unless `retyped` is false.
// `shared` marks a type the books give the card too, from before the event.
// `through` is the last episode the page shows the card. `bookEvent` is the
// site chapter where the books reach the same event, from which they may word
// the card their own way; without one, the books never do. `book` is a site
// chapter where the books show the same person's card, and `old` its words
// there, which the books keep.
interface StalePin {
  at: number
  book?: number
  bookEvent?: number
  old?: Record<Locale, string>
  owner: string
  person: string
  retyped?: false
  shared?: true
  snapshot?: true
  through: number
  type: Record<Locale, string>
  words?: Record<Locale, string>
}

/** A pin whose person the books show a card on too. */
interface BookPin extends StalePin {
  book: number
  old: Record<Locale, string>
}

const LATE_KING = { en: 'Late king', it: 'Re defunto' }

const LATE_KING_BEYOND_THE_WALL = {
  en: 'Late King-Beyond-the-Wall',
  it: 'Defunto Re oltre la Barriera',
}

const LATE_LORD_COMMANDER = {
  en: 'Late Lord Commander',
  it: 'Defunto Lord comandante',
}

const FORMER_LORD_COMMANDER = {
  en: 'Former Lord Commander',
  it: 'Ex Lord Comandante',
}

const PINS: StalePin[] = [
  // Eddard, seized as Robert dies in "You Win or You Die" (7); the books reach
  // it at site chapter 50.
  {
    owner: 'cersei-lannister',
    person: 'eddard-stark',
    at: 7,
    through: 8,
    bookEvent: 50,
    type: { en: 'Enemy', it: 'Nemico' },
    words: {
      en: 'Eddard Stark, then Robert’s Hand. He found out that her children are Jaime’s and told her to flee. When Robert dies, she has him seized.',
      it: 'Eddard Stark, allora Primo Cavaliere di Robert. Ha scoperto che i figli della regina sono di Jaime e le ha detto di fuggire. Alla morte di Robert, Cersei fa arrestare Eddard.',
    },
  },
  {
    owner: 'janos-slynt',
    person: 'eddard-stark',
    at: 7,
    through: 11,
    bookEvent: 50,
    book: 49,
    old: {
      en: 'Eddard Stark, who as Hand lends him twenty of his own guards while the city is full for the tourney.',
      it: 'Eddard Stark, che da Primo Cavaliere gli presta venti delle sue guardie mentre la città è piena per il torneo.',
    },
    type: { en: 'Man he betrayed', it: 'Uomo tradito da lui' },
    words: {
      en: 'Eddard Stark, then Robert’s Hand.',
      it: 'Eddard Stark, allora Primo Cavaliere di Robert.',
    },
  },
  {
    owner: 'joffrey-baratheon',
    person: 'eddard-stark',
    at: 7,
    through: 8,
    bookEvent: 50,
    type: { en: 'Traitor in his eyes', it: 'Traditore ai suoi occhi' },
    words: {
      en: 'Eddard Stark, then Robert’s Hand, who says the throne is not Joffrey’s.',
      it: 'Eddard Stark, allora Primo Cavaliere di Robert, che sostiene che il trono non spetti a Joffrey.',
    },
  },
  {
    owner: 'pycelle',
    person: 'eddard-stark',
    at: 7,
    through: 8,
    bookEvent: 50,
    book: 49,
    old: {
      en: 'Eddard Stark, whom he receives as the new Hand with the small council.',
      it: 'Eddard Stark, che lui accoglie come nuovo Primo Cavaliere insieme al Concilio ristretto.',
    },
    type: { en: 'Prisoner', it: 'Prigioniero' },
    words: {
      en: 'Eddard Stark, Robert’s former Hand, seized for treason in the throne room after Robert’s death.',
      it: 'Eddard Stark, ex Primo Cavaliere di Robert, arrestato per tradimento nella sala del trono dopo la morte di Robert.',
    },
  },
  {
    owner: 'renly-baratheon',
    person: 'eddard-stark',
    at: 7,
    through: 8,
    bookEvent: 50,
    book: 49,
    old: {
      en: 'Eddard Stark, who joins Renly on the small council as the new Hand.',
      it: 'Eddard Stark, che entra nel Concilio ristretto, dove siede Renly, come nuovo Primo Cavaliere.',
    },
    type: { en: 'Councillor', it: 'Consigliere' },
    words: {
      en: 'Eddard Stark, then Robert’s Hand. As Robert lay dying, Renly offered him men to seize the queen’s children, and Eddard refused.',
      it: 'Eddard Stark, allora Primo Cavaliere di Robert. Mentre Robert moriva, Renly ha offerto a Eddard degli uomini per prendere i figli della regina, ed Eddard ha rifiutato.',
    },
    retyped: false,
  },
  {
    owner: 'robert-baratheon',
    person: 'eddard-stark',
    at: 7,
    through: 73,
    bookEvent: 50,
    book: 49,
    old: {
      en: 'His Hand. He refuses to have Daenerys killed and gives up his office.',
      it: 'Il suo Primo Cavaliere. Si rifiuta di far uccidere Daenerys e rinuncia alla carica.',
    },
    type: { en: 'Old friend', it: 'Vecchio amico' },
    words: {
      en: 'Eddard Stark, then his Hand, whom he named Protector of the Realm as he lay dying.',
      it: 'Eddard Stark, allora suo Primo Cavaliere, che Robert ha nominato Protettore del Regno mentre stava morendo.',
    },
    retyped: false,
  },
  // Eddard, beheaded in "Baelor" (9); the books reach it at site chapter 66.
  {
    owner: 'benjen-stark',
    person: 'eddard-stark',
    at: 9,
    through: 73,
    bookEvent: 50,
    book: 65,
    old: {
      en: 'His elder brother, the lord of Winterfell, whom he visits from the Wall.',
      it: 'Il fratello maggiore, il lord di Grande Inverno, che va a trovare dalla Barriera.',
    },
    type: { en: 'Brother', it: 'Fratello' },
    words: {
      en: 'His elder brother, then lord of Winterfell, beheaded in the capital.',
      it: 'Il fratello maggiore, allora lord di Grande Inverno, decapitato nella capitale.',
    },
    retyped: false,
  },
  {
    owner: 'cersei-lannister',
    person: 'eddard-stark',
    at: 9,
    through: 17,
    bookEvent: 50,
    type: { en: 'Enemy', it: 'Nemico' },
    words: {
      en: 'Eddard Stark, then Robert’s Hand, who found out that her children are Jaime’s.',
      it: 'Eddard Stark, allora Primo Cavaliere di Robert, che aveva scoperto che i figli della regina sono di Jaime.',
    },
    retyped: false,
  },
  {
    owner: 'ilyn-payne',
    person: 'eddard-stark',
    at: 9,
    through: 73,
    bookEvent: 50,
    type: { en: 'Man he beheaded', it: 'Uomo decapitato da lui' },
    words: {
      en: 'Eddard Stark, Robert’s former Hand, whom he beheaded on Joffrey’s order with Eddard’s own sword.',
      it: 'Eddard Stark, ex Primo Cavaliere di Robert, decapitato da Ilyn per ordine di Joffrey con la spada dello stesso Eddard.',
    },
  },
  {
    owner: 'joffrey-baratheon',
    person: 'eddard-stark',
    at: 9,
    through: 13,
    bookEvent: 50,
    type: { en: 'Man he had beheaded', it: 'Uomo fatto decapitare da lui' },
    words: {
      en: 'Eddard Stark, Robert’s former Hand, who confessed to treason before the Great Sept.',
      it: 'Eddard Stark, ex Primo Cavaliere di Robert, che ha confessato il tradimento davanti al Grande Tempio.',
    },
  },
  {
    owner: 'jon-snow',
    person: 'eddard-stark',
    at: 9,
    through: 9,
    bookEvent: 50,
    book: 65,
    old: {
      en: 'The Lord of Winterfell, whose bastard son Jon is. Word reaches the Wall that he has been arrested for treason.',
      it: 'Il lord di Grande Inverno, di cui Jon è il figlio bastardo. Alla Barriera arriva la notizia che è stato arrestato per tradimento.',
    },
    type: { en: 'Father', it: 'Padre' },
    words: {
      en: 'Eddard Stark, then Lord of Winterfell, whose bastard son Jon is.',
      it: 'Eddard Stark, allora lord di Grande Inverno, di cui Jon è il figlio bastardo.',
    },
    retyped: false,
  },
  {
    owner: 'jon-snow',
    person: 'eddard-stark',
    at: 10,
    through: 10,
    bookEvent: 50,
    book: 65,
    old: {
      en: 'The Lord of Winterfell, whose bastard son Jon is. Word reaches the Wall that he has been arrested for treason.',
      it: 'Il lord di Grande Inverno, di cui Jon è il figlio bastardo. Alla Barriera arriva la notizia che è stato arrestato per tradimento.',
    },
    type: { en: 'Father', it: 'Padre' },
    words: {
      en: 'Eddard Stark, then Lord of Winterfell, beheaded in King’s Landing.',
      it: 'Eddard Stark, allora lord di Grande Inverno, decapitato ad Approdo del Re.',
    },
    retyped: false,
  },
  {
    owner: 'pycelle',
    person: 'eddard-stark',
    at: 9,
    through: 12,
    bookEvent: 50,
    book: 49,
    old: {
      en: 'Eddard Stark, whom he receives as the new Hand with the small council.',
      it: 'Eddard Stark, che lui accoglie come nuovo Primo Cavaliere insieme al Concilio ristretto.',
    },
    type: { en: 'Prisoner', it: 'Prigioniero' },
    words: {
      en: 'Eddard Stark, Robert’s former Hand, seized for treason after Robert’s death and beheaded on Joffrey’s order.',
      it: 'Eddard Stark, ex Primo Cavaliere di Robert, arrestato per tradimento dopo la morte di Robert e decapitato per ordine di Joffrey.',
    },
    retyped: false,
  },
  {
    owner: 'renly-baratheon',
    person: 'eddard-stark',
    at: 9,
    through: 12,
    bookEvent: 50,
    book: 49,
    old: {
      en: 'Eddard Stark, who joins Renly on the small council as the new Hand.',
      it: 'Eddard Stark, che entra nel Concilio ristretto, dove siede Renly, come nuovo Primo Cavaliere.',
    },
    type: { en: 'Councillor', it: 'Consigliere' },
    words: {
      en: 'Eddard Stark, then Robert’s Hand, who refused the men Renly offered him to seize the queen’s children.',
      it: 'Eddard Stark, allora Primo Cavaliere di Robert, che aveva rifiutato gli uomini offerti da Renly per prendere i figli della regina.',
    },
    retyped: false,
  },
  {
    owner: 'varys',
    person: 'eddard-stark',
    at: 9,
    through: 19,
    bookEvent: 50,
    book: 58,
    old: {
      en: 'Eddard Stark, whom Varys warned in secret that Jon Arryn had been poisoned and that the king’s life was in danger.',
      it: 'Eddard Stark, a cui Varys ha rivelato in segreto che Jon Arryn era stato avvelenato e che la vita del re era in pericolo.',
    },
    type: { en: 'Prisoner', it: 'Prigioniero' },
    words: {
      en: 'Eddard Stark, Robert’s former Hand.',
      it: 'Eddard Stark, ex Primo Cavaliere di Robert.',
    },
  },
  {
    owner: 'will',
    person: 'eddard-stark',
    at: 9,
    through: 73,
    bookEvent: 50,
    type: { en: 'His executioner', it: 'Il suo giustiziere' },
    words: {
      en: 'Eddard Stark, then Lord of Winterfell.',
      it: 'Eddard Stark, allora lord di Grande Inverno.',
    },
    retyped: false,
    snapshot: true,
  },
  {
    owner: 'yoren',
    person: 'eddard-stark',
    at: 9,
    through: 11,
    bookEvent: 50,
    type: {
      en: 'Late Lord of Winterfell',
      it: 'Defunto lord di Grande Inverno',
    },
    words: {
      en: 'Yoren once rode to him with word that his wife had seized Tyrion. Eddard was beheaded before a crowd in King’s Landing.',
      it: 'Yoren gli aveva portato la notizia che sua moglie aveva catturato Tyrion. Eddard è stato decapitato davanti alla folla ad Approdo del Re.',
    },
  },
  // Drogo dies in "Fire and Blood" (10); the books reach it at site chapter 69.
  {
    owner: 'qotho',
    person: 'drogo',
    at: 10,
    through: 73,
    bookEvent: 69,
    book: 68,
    old: {
      en: 'The khal he rides beside as a bloodrider.',
      it: 'Il khal al cui fianco cavalca come cavaliere di sangue.',
    },
    type: { en: 'Late khal', it: 'Khal defunto' },
    words: {
      en: 'Drogo, the khal he rode beside as a bloodrider.',
      it: 'Drogo, il khal al cui fianco cavalcava come cavaliere di sangue.',
    },
    snapshot: true,
  },
  // Petyr gives up his council chair in "Walk of Punishment" (23).
  {
    owner: 'tywin-lannister',
    person: 'petyr-baelish',
    at: 23,
    through: 25,
    bookEvent: 163,
    book: 175,
    old: {
      en: 'Littlefinger, who goes to wed Lysa Arryn and deliver the Vale. He has proved loyal by telling of the Tyrells’ plan for Sansa.',
      it: 'Ditocorto, che parte per sposare Lysa Arryn e consegnargli la Valle. Si è dimostrato leale rivelando il piano dei Tyrell su Sansa.',
    },
    type: { en: 'Former master of coin', it: 'Ex maestro del conio' },
  },
  // Jeor is killed at Craster’s Keep in "And Now His Watch Is Ended" (24); the
  // books reach it at site chapter 177.
  {
    owner: 'aemon',
    person: 'jeor-mormont',
    at: 24,
    through: 73,
    bookEvent: 177,
    book: 176,
    old: {
      en: 'The head of the Night’s Watch. Aemon is his maester.',
      it: 'Il capo dei Guardiani della notte. Aemon è il suo maestro.',
    },
    type: LATE_LORD_COMMANDER,
    words: {
      en: 'Jeor Mormont, then head of the Night’s Watch, whose maester Aemon was.',
      it: 'Jeor Mormont, allora capo dei Guardiani della notte, di cui Aemon era il maestro.',
    },
  },
  {
    owner: 'alliser-thorne',
    person: 'jeor-mormont',
    at: 24,
    through: 46,
    bookEvent: 177,
    book: 176,
    old: {
      en: 'The head of the Night’s Watch. He sends Alliser to King’s Landing with the dead man’s hand, to ask the king for help.',
      it: 'Il capo dei Guardiani della notte. Manda Alliser ad Approdo del Re con la mano del morto, per chiedere aiuto al re.',
    },
    type: LATE_LORD_COMMANDER,
    words: {
      en: 'Jeor Mormont, then head of the Night’s Watch, who sent Alliser to King’s Landing with the dead man’s hand to ask the king for help.',
      it: 'Jeor Mormont, allora capo dei Guardiani della notte, che aveva mandato Alliser ad Approdo del Re con la mano del morto, per chiedere aiuto al re.',
    },
  },
  {
    owner: 'craster',
    person: 'jeor-mormont',
    at: 24,
    through: 73,
    bookEvent: 177,
    book: 176,
    old: {
      en: 'The Lord Commander, who offers wine. Craster refuses an escort back to the Wall, and says any man who lays a hand on his wives loses the hand.',
      it: 'Il lord comandante, che offre del vino. Craster rifiuta una scorta fino alla Barriera, e dice che chi mette le mani sulle sue mogli perde la mano.',
    },
    type: LATE_LORD_COMMANDER,
    words: {
      en: 'Jeor Mormont, then Lord Commander, whom Craster told to kill his wounded or leave.',
      it: 'Jeor Mormont, allora lord comandante, a cui Craster aveva detto di uccidere i feriti o di andarsene.',
    },
  },
  {
    owner: 'dareon',
    person: 'jeor-mormont',
    at: 24,
    through: 73,
    bookEvent: 177,
    book: 176,
    old: {
      en: 'The head of the Night’s Watch. He takes Dareon’s group of recruits into the Watch.',
      it: 'Il capo dei Guardiani della notte. Accoglie nei Guardiani il gruppo di reclute di Dareon.',
    },
    type: LATE_LORD_COMMANDER,
    words: {
      en: 'Jeor Mormont, then head of the Night’s Watch, who took Dareon’s group of recruits into the Watch.',
      it: 'Jeor Mormont, allora capo dei Guardiani della notte, che aveva accolto nei Guardiani il gruppo di reclute di Dareon.',
    },
  },
  {
    owner: 'eddison-tollett',
    person: 'jeor-mormont',
    at: 24,
    through: 47,
    bookEvent: 177,
    book: 176,
    old: {
      en: 'The Lord Commander, who orders the houses searched. Edd jokes that the dead walking is bad enough, and now Jeor wants them talking.',
      it: 'Il lord comandante, che ordina di perquisire le case. Edd scherza dicendo che i morti che camminano sono già troppo, e ora Jeor li vuole anche parlanti.',
    },
    type: LATE_LORD_COMMANDER,
    words: {
      en: 'Jeor Mormont, then Lord Commander, killed by Rast in the mutiny at Craster’s Keep.',
      it: 'Jeor Mormont, allora lord comandante, ucciso da Rast nell’ammutinamento alla Fortezza di Craster.',
    },
  },
  {
    owner: 'grenn',
    person: 'jeor-mormont',
    at: 24,
    through: 73,
    bookEvent: 177,
    type: LATE_LORD_COMMANDER,
    words: {
      en: 'Jeor Mormont, then Lord Commander, stabbed in the back by Rast.',
      it: 'Jeor Mormont, allora lord comandante, pugnalato alla schiena da Rast.',
    },
  },
  {
    owner: 'halder',
    person: 'jeor-mormont',
    at: 24,
    through: 73,
    bookEvent: 177,
    type: LATE_LORD_COMMANDER,
    words: {
      en: 'Jeor Mormont, then head of the Night’s Watch, who took Halder’s group into the Watch and sent Halder to the builders.',
      it: 'Jeor Mormont, allora capo dei Guardiani della notte, che aveva accolto nei Guardiani il gruppo di Halder e aveva assegnato Halder ai costruttori.',
    },
  },
  {
    owner: 'jaremy-rykker',
    person: 'jeor-mormont',
    at: 24,
    through: 73,
    bookEvent: 177,
    book: 176,
    old: {
      en: 'The head of the Night’s Watch, under whom Jaremy commanded rangers.',
      it: 'Il capo dei Guardiani della notte. Jaremy comandava i ranger ai suoi ordini.',
    },
    type: LATE_LORD_COMMANDER,
    words: {
      en: 'Jeor Mormont, then head of the Night’s Watch, under whom Jaremy commanded rangers.',
      it: 'Jeor Mormont, allora capo dei Guardiani della notte.',
    },
  },
  {
    owner: 'karl-tanner',
    person: 'jeor-mormont',
    at: 34,
    through: 73,
    bookEvent: 177,
    type: { en: 'Late Lord Commander', it: 'Defunto Lord Comandante' },
    words: {
      en: 'Jeor Mormont, then Lord Commander, killed in the mutiny at Craster’s Keep.',
      it: 'Jeor Mormont, allora Lord Comandante, ucciso nell’ammutinamento alla Fortezza di Craster.',
    },
  },
  {
    owner: 'othor',
    person: 'jeor-mormont',
    at: 24,
    through: 73,
    bookEvent: 177,
    book: 176,
    old: {
      en: 'The head of the Night’s Watch. Othor’s corpse rises and attacks him in his rooms.',
      it: 'Il capo dei Guardiani della notte. Il cadavere di Othor si rialza e lo aggredisce nelle sue stanze.',
    },
    type: LATE_LORD_COMMANDER,
    words: {
      en: 'Jeor Mormont, then head of the Night’s Watch.',
      it: 'Jeor Mormont, allora capo dei Guardiani della notte.',
    },
    snapshot: true,
  },
  {
    owner: 'rast',
    person: 'jeor-mormont',
    at: 24,
    through: 73,
    bookEvent: 177,
    type: { en: 'Victim', it: 'Vittima' },
    words: {
      en: 'Jeor Mormont, then Lord Commander, who pulled him away from Craster’s axe.',
      it: 'Jeor Mormont, allora lord comandante, che aveva allontanato Rast dall’ascia di Craster.',
    },
  },
  {
    owner: 'samwell-tarly',
    person: 'jeor-mormont',
    at: 24,
    through: 38,
    bookEvent: 177,
    book: 176,
    old: {
      en: 'The Lord Commander, who had him send the ravens as the dead fell on the Fist, and led the survivors out in a wedge.',
      it: 'Il lord comandante, che gli ha fatto mandare i corvi mentre i morti assalivano il Pugno, e ha guidato i sopravvissuti fuori a cuneo.',
    },
    type: LATE_LORD_COMMANDER,
    words: {
      en: 'Jeor Mormont, then Lord Commander, who forbade Sam to die on the march.',
      it: 'Jeor Mormont, allora lord comandante, che durante la marcia aveva proibito a Sam di morire.',
    },
  },
  // Jon, Jeor’s steward until Jeor dies in "And Now His Watch Is Ended" (24).
  {
    owner: 'aemon',
    person: 'jon-snow',
    at: 24,
    through: 30,
    bookEvent: 177,
    book: 344,
    old: {
      en: 'The Lord Commander, who sends him to Oldtown by sea with Sam.',
      it: 'Il Lord Comandante, che lo manda per mare a Vecchia Città con Sam.',
    },
    type: { en: 'Brother of the Watch', it: 'Confratello' },
    words: {
      en: 'Jon, then the Lord Commander’s steward, torn between his vows and his brother’s war.',
      it: 'Jon, allora attendente del lord comandante, diviso tra il giuramento e la guerra di suo fratello.',
    },
    retyped: false,
  },
  {
    owner: 'othor',
    person: 'jon-snow',
    at: 24,
    through: 73,
    bookEvent: 177,
    book: 176,
    old: {
      en: 'Eddard Stark’s bastard son. He destroys Othor’s corpse with fire.',
      it: 'Il figlio bastardo di Eddard Stark. Distrugge il cadavere di Othor con il fuoco.',
    },
    type: { en: 'Jeor’s former steward', it: 'Ex attendente di Jeor' },
    words: {
      en: 'Eddard Stark’s bastard son, then steward to the Lord Commander.',
      it: 'Il figlio bastardo di Eddard Stark, allora attendente del lord comandante.',
    },
    snapshot: true,
  },
  // Robb dies at the Red Wedding, "The Rains of Castamere" (29); the books reach
  // it at site chapter 195.
  {
    owner: 'catelyn-stark',
    person: 'robb-stark',
    at: 29,
    through: 73,
    bookEvent: 195,
    book: 344,
    old: {
      en: 'Her son, struck by crossbow bolts at the wedding feast. She begged Lord Walder to trade his life for a Frey’s, and watched a man in a pink cloak run him through.',
      it: 'Suo figlio, colpito dai dardi delle balestre alla festa nuziale. Lei ha implorato lord Walder di scambiare la sua vita con quella di un Frey, e ha visto un uomo dal mantello rosa trafiggerlo.',
    },
    type: { en: 'Late son and king', it: 'Figlio e re defunto' },
  },
  {
    owner: 'galbart-glover',
    person: 'robb-stark',
    at: 29,
    through: 73,
    bookEvent: 195,
    book: 194,
    old: {
      en: 'The young lord he marched south with. Lord Glover joins the lords who proclaim him King in the North.',
      it: 'Il giovane lord con cui ha marciato verso sud. Lord Glover si unisce ai lord che lo proclamano Re del Nord.',
    },
    type: LATE_KING,
    words: {
      en: 'The young lord he marched south with, and proclaimed King in the North. Robb was killed at the Twins.',
      it: 'Il giovane lord con cui aveva marciato verso sud e che aveva proclamato Re del Nord. Robb è stato ucciso alle Torri Gemelle.',
    },
  },
  {
    owner: 'greatjon-umber',
    person: 'robb-stark',
    at: 29,
    through: 73,
    bookEvent: 195,
    book: 194,
    old: {
      en: 'The young lord he once drew steel on. After Eddard’s death the Greatjon is the first to proclaim him King in the North.',
      it: 'Il giovane lord contro cui aveva sguainato la spada. Dopo la morte di Eddard il Greatjon è il primo a proclamarlo Re del Nord.',
    },
    type: LATE_KING,
    words: {
      en: 'The young lord he once drew steel on, and was the first to proclaim King in the North. Robb was killed at the Twins.',
      it: 'Il giovane lord contro cui aveva sguainato la spada, e che lui per primo aveva proclamato Re del Nord. Robb è stato ucciso alle Torri Gemelle.',
    },
  },
  {
    owner: 'hoster-tully',
    person: 'robb-stark',
    at: 29,
    through: 73,
    bookEvent: 195,
    book: 344,
    old: {
      en: 'His grandson, Catelyn’s son, who launched his funeral boat with the river lords.',
      it: 'Suo nipote, figlio di Catelyn, che ha varato la sua barca funebre con i lord dei fiumi.',
    },
    type: { en: 'Grandson', it: 'Nipote' },
    words: {
      en: 'His grandson, then King in the North, who came to Riverrun to launch his funeral boat.',
      it: 'Suo nipote, allora Re del Nord, venuto a Delta delle Acque a varare la sua barca funebre.',
    },
    retyped: false,
    snapshot: true,
  },
  {
    owner: 'joffrey-baratheon',
    person: 'robb-stark',
    at: 30,
    through: 31,
    bookEvent: 195,
    type: { en: 'Enemy', it: 'Nemico' },
    words: {
      en: 'Robb Stark, then King in the North, killed at the Frey wedding.',
      it: 'Robb Stark, allora Re del Nord, ucciso al matrimonio dei Frey.',
    },
  },
  {
    owner: 'maege-mormont',
    person: 'robb-stark',
    at: 29,
    through: 73,
    bookEvent: 195,
    book: 194,
    old: {
      en: 'The young lord she marched south with. She is among the lords who proclaim him King in the North.',
      it: 'Il giovane lord con cui ha marciato verso sud. È tra i lord che lo proclamano Re del Nord.',
    },
    type: LATE_KING,
    words: {
      en: 'The young lord she marched south with, and proclaimed King in the North. He was killed at the Twins.',
      it: 'Il giovane lord con cui aveva marciato verso sud e che aveva proclamato Re del Nord. È stato ucciso alle Torri Gemelle.',
    },
  },
  {
    owner: 'sansa-stark',
    person: 'robb-stark',
    at: 30,
    through: 30,
    bookEvent: 195,
    type: { en: 'Brother', it: 'Fratello' },
    words: {
      en: 'Her brother Robb, then King in the North. She learned that he had been killed at a wedding.',
      it: 'Suo fratello Robb, allora Re del Nord. Sansa ha saputo che era stato ucciso durante un matrimonio.',
    },
  },
  {
    owner: 'sansa-stark',
    person: 'robb-stark',
    at: 32,
    through: 32,
    bookEvent: 195,
    type: { en: 'Brother', it: 'Fratello' },
    words: {
      en: 'Her brother Robb, then King in the North. She learned that he had been killed at a wedding.',
      it: 'Suo fratello Robb, allora Re del Nord. Sansa ha saputo che era stato ucciso durante un matrimonio.',
    },
  },
  {
    owner: 'tywin-lannister',
    person: 'robb-stark',
    at: 30,
    through: 31,
    bookEvent: 195,
    type: { en: 'Enemy', it: 'Nemico' },
    words: {
      en: 'Robb Stark, then King in the North, killed with his mother at the Frey wedding Tywin arranged.',
      it: 'Robb Stark, allora Re del Nord, ucciso con la madre al matrimonio dei Frey organizzato da Tywin.',
    },
  },
  // Lysa falls through the Moon Door in "Mockingbird" (37); the books reach it
  // at site chapter 224.
  {
    owner: 'anya-waynwood',
    person: 'lysa-arryn',
    at: 38,
    through: 73,
    bookEvent: 224,
    type: { en: 'Late lady', it: 'Defunta signora' },
    words: {
      en: 'Lysa Arryn, the late lady of the Eyrie, dead so soon after her wedding that the lords doubt she took her own life.',
      it: 'Lysa Arryn, la defunta signora del Nido dell’Aquila, morta così poco dopo le nozze che i lord dubitano si sia tolta la vita.',
    },
  },
  {
    owner: 'mord',
    person: 'lysa-arryn',
    at: 37,
    through: 73,
    bookEvent: 224,
    book: 223,
    old: {
      en: 'The lady of the Eyrie, whose sky cells he keeps.',
      it: 'La signora del Nido dell’Aquila, di cui custodisce le celle del cielo.',
    },
    type: { en: 'Liege lady', it: 'Signora' },
    words: {
      en: 'Lysa Arryn, then lady of the Eyrie, whose sky cells he kept.',
      it: 'Lysa Arryn, allora signora del Nido dell’Aquila, di cui Mord custodiva le celle del cielo.',
    },
    retyped: false,
  },
  {
    owner: 'vardis-egen',
    person: 'lysa-arryn',
    at: 37,
    through: 73,
    bookEvent: 224,
    book: 223,
    old: {
      en: 'The lady of the Eyrie, for whom he fights as champion in the trial by combat.',
      it: 'La signora del Nido dell’Aquila, per cui combatte come campione nel processo per duello.',
    },
    type: { en: 'Liege lady', it: 'Signora' },
    words: {
      en: 'Lysa Arryn, then lady of the Eyrie, for whom he fought as champion in the trial by combat.',
      it: 'Lysa Arryn, allora signora del Nido dell’Aquila, per cui Vardis ha combattuto come campione nel processo per duello.',
    },
    retyped: false,
    snapshot: true,
  },
  {
    owner: 'yohn-royce',
    person: 'lysa-arryn',
    at: 38,
    through: 53,
    bookEvent: 224,
    type: { en: 'Late lady', it: 'Defunta signora' },
    words: {
      en: 'Lysa Arryn, the late lady of the Eyrie, dead so soon after her wedding that the lords doubt she took her own life.',
      it: 'Lysa Arryn, la defunta signora del Nido dell’Aquila, morta così poco dopo le nozze che i lord dubitano si sia tolta la vita.',
    },
  },
  // Mance is burned in "The Wars to Come" (41); the books reach his pyre at site chapter 282.
  {
    owner: 'davos-seaworth',
    person: 'mance-rayder',
    at: 41,
    through: 50,
    bookEvent: 282,
    type: LATE_KING_BEYOND_THE_WALL,
    words: {
      en: 'Mance Rayder, then King-Beyond-the-Wall, whose host Davos and Stannis rode down.',
      it: 'Mance Rayder, allora Re oltre la Barriera, il cui esercito Davos e Stannis hanno travolto.',
    },
  },
  {
    owner: 'jon-snow',
    person: 'mance-rayder',
    at: 41,
    through: 42,
    bookEvent: 282,
    book: 278,
    old: {
      en: 'The captive wildling king, whom Stannis means to burn as a deserter of the Night’s Watch.',
      it: 'Il re dei bruti prigioniero, che Stannis vuole bruciare come disertore dei Guardiani della notte.',
    },
    type: LATE_KING_BEYOND_THE_WALL,
    words: {
      en: 'Mance Rayder, then the captive wildling king.',
      it: 'Mance Rayder, allora re dei bruti prigioniero.',
    },
  },
  {
    owner: 'mag-the-mighty',
    person: 'mance-rayder',
    at: 41,
    through: 73,
    bookEvent: 282,
    book: 281,
    old: {
      en: 'The King-Beyond-the-Wall, whose host he follows south at the head of the giants.',
      it: 'Il Re oltre la Barriera, di cui segue l’esercito verso sud alla testa dei giganti.',
    },
    type: LATE_KING,
    words: {
      en: 'Mance Rayder, then King-Beyond-the-Wall, who told Jon after the battle that the giant who never came out of the tunnel was Mag the Mighty, king of the giants, and drank to him.',
      it: 'Mance Rayder, allora Re oltre la Barriera, che dopo la battaglia ha detto a Jon che il gigante mai uscito dal tunnel era Mag il Possente, re dei giganti, e ha brindato alla sua memoria.',
    },
    snapshot: true,
  },
  {
    owner: 'melisandre',
    person: 'mance-rayder',
    at: 41,
    through: 48,
    bookEvent: 282,
    book: 281,
    old: {
      en: 'The captive wildling king, whom Stannis means to burn as a deserter.',
      it: 'Il re dei bruti prigioniero, che Stannis vuole bruciare come disertore.',
    },
    type: LATE_KING_BEYOND_THE_WALL,
    words: {
      en: 'Mance Rayder, then the wildling king, who will not kneel.',
      it: 'Mance Rayder, allora re dei bruti, che rifiuta di inginocchiarsi.',
    },
  },
  {
    owner: 'orell',
    person: 'mance-rayder',
    at: 41,
    through: 73,
    bookEvent: 282,
    type: LATE_KING,
    words: {
      en: 'Mance Rayder, then King-Beyond-the-Wall, for whom he scouted with his eagle.',
      it: 'Mance Rayder, allora Re oltre la Barriera, per cui Orell faceva da esploratore con la sua aquila.',
    },
    snapshot: true,
  },
  {
    owner: 'stannis-baratheon',
    person: 'mance-rayder',
    at: 41,
    through: 43,
    bookEvent: 282,
    book: 281,
    old: {
      en: 'The King-Beyond-the-Wall, his prisoner, whom Stannis means to burn as a deserter.',
      it: 'Il Re oltre la Barriera, suo prigioniero, che Stannis intende bruciare come disertore.',
    },
    type: { en: 'Condemned', it: 'Condannato' },
    words: {
      en: 'Mance Rayder, then the captive wildling king, who will not kneel and fight for Stannis.',
      it: 'Mance Rayder, allora re dei bruti prigioniero, che non vuole inginocchiarsi e combattere per Stannis.',
    },
  },
  {
    owner: 'tormund',
    person: 'mance-rayder',
    at: 41,
    through: 50,
    bookEvent: 282,
    book: 302,
    old: {
      en: 'The King-Beyond-the-Wall, taken when Stannis’s knights broke the free folk, and burned in a cage at Castle Black.',
      it: 'Il Re oltre la Barriera, catturato quando i cavalieri di Stannis hanno spezzato il popolo libero, e bruciato in una gabbia a Castello Nero.',
    },
    type: LATE_KING,
    words: {
      en: 'Mance Rayder, then King-Beyond-the-Wall.',
      it: 'Mance Rayder, allora Re oltre la Barriera.',
    },
  },
  {
    owner: 'ygritte',
    person: 'mance-rayder',
    at: 41,
    through: 73,
    bookEvent: 282,
    book: 281,
    old: {
      en: 'The King-Beyond-the-Wall, to whose tent she brings Jon.',
      it: 'Il Re oltre la Barriera, nella cui tenda porta Jon.',
    },
    type: LATE_KING,
    words: {
      en: 'Mance Rayder, then King-Beyond-the-Wall, whose host attacked the Wall from the north the same night.',
      it: 'Mance Rayder, allora Re oltre la Barriera, il cui esercito ha attaccato la Barriera da nord la stessa notte.',
    },
    snapshot: true,
  },
  // Euron throws Balon from a bridge at Pyke in "Home" (52); the books reach
  // his death at site chapter 189.
  {
    owner: 'aeron-greyjoy',
    person: 'balon-greyjoy',
    at: 55,
    through: 73,
    bookEvent: 189,
    book: 226,
    old: {
      en: 'His brother, the lord of the Iron Islands, who called him to the solar to hear the plan for the war. A wind blew Balon off a bridge at Pyke, and he died.',
      it: 'Suo fratello, il signore delle Isole di Ferro, che lo ha chiamato nel solario per illustrargli il piano di guerra. Il vento lo ha fatto cadere da un ponte di Pyke, e Balon è morto.',
    },
    type: { en: 'Late brother', it: 'Fratello defunto' },
    words: {
      en: 'His brother, then king, whose funeral Aeron led.',
      it: 'Il fratello, allora re, di cui Aeron ha celebrato il funerale.',
    },
  },
  {
    owner: 'asha-greyjoy',
    person: 'balon-greyjoy',
    at: 52,
    through: 54,
    bookEvent: 189,
    book: 297,
    old: {
      en: 'Her father, the late king, who wanted her to follow him. After Balon’s death she claimed his throne at the kingsmoot.',
      it: 'Il padre, il defunto re, che la voleva come erede. Dopo la morte di Balon lei ne ha reclamato il trono all’acclamazione di re.',
    },
    type: { en: 'Late father', it: 'Padre defunto' },
    words: {
      en: 'Her father, then king, who would not end the war in the North and was killed on a bridge at Pyke.',
      it: 'Suo padre, allora re, che non ha voluto porre fine alla guerra nel Nord ed è stato ucciso su un ponte di Pyke.',
    },
  },
  {
    owner: 'asha-greyjoy',
    person: 'balon-greyjoy',
    at: 55,
    through: 56,
    bookEvent: 189,
    book: 297,
    old: {
      en: 'Her father, the late king, who wanted her to follow him. After Balon’s death she claimed his throne at the kingsmoot.',
      it: 'Il padre, il defunto re, che la voleva come erede. Dopo la morte di Balon lei ne ha reclamato il trono all’acclamazione di re.',
    },
    type: { en: 'Late father', it: 'Padre defunto' },
    words: {
      en: 'Her father, then king, killed on a bridge at Pyke.',
      it: 'Suo padre, allora re, ucciso su un ponte di Pyke.',
    },
    retyped: false,
  },
  {
    owner: 'asha-greyjoy',
    person: 'balon-greyjoy',
    at: 57,
    through: 62,
    bookEvent: 189,
    book: 297,
    old: {
      en: 'Her father, the late king, who wanted her to follow him. After Balon’s death she claimed his throne at the kingsmoot.',
      it: 'Il padre, il defunto re, che la voleva come erede. Dopo la morte di Balon lei ne ha reclamato il trono all’acclamazione di re.',
    },
    type: { en: 'Late father', it: 'Padre defunto' },
    words: {
      en: 'Her father, then king, killed on a bridge at Pyke. At the kingsmoot Euron admitted the killing.',
      it: 'Suo padre, allora re, ucciso su un ponte a Pyke.',
    },
    retyped: false,
  },
  {
    owner: 'euron-greyjoy',
    person: 'balon-greyjoy',
    at: 55,
    through: 61,
    bookEvent: 189,
    book: 254,
    old: {
      en: 'The elder brother, the king who sent Euron into exile. Balon is dead, and Asha blames Euron for it.',
      it: 'Il fratello maggiore, il re che aveva mandato Euron in esilio. Balon è morto, e Asha ne dà la colpa a Euron.',
    },
    type: { en: 'Brother he killed', it: 'Fratello che ha ucciso' },
    words: {
      en: 'His brother, then king, whom Euron threw from a rope bridge at Pyke.',
      it: 'Il fratello, allora re, che Euron ha gettato da un ponte di corda di Pyke.',
    },
  },
  {
    owner: 'theon-greyjoy',
    person: 'balon-greyjoy',
    at: 54,
    through: 56,
    bookEvent: 189,
    book: 119,
    old: {
      en: 'His father, who will not hear his plans and sends him to raid the coast.',
      it: 'Suo padre, che non vuole ascoltare i suoi piani e lo manda a razziare la costa.',
    },
    type: { en: 'Late father', it: 'Padre defunto' },
    words: {
      en: 'His father, then king, killed on a bridge at Pyke.',
      it: 'Suo padre, allora re, ucciso su un ponte di Pyke.',
    },
  },
  {
    owner: 'theon-greyjoy',
    person: 'balon-greyjoy',
    at: 57,
    through: 58,
    bookEvent: 189,
    book: 119,
    old: {
      en: 'His father, who will not hear his plans and sends him to raid the coast.',
      it: 'Suo padre, che non vuole ascoltare i suoi piani e lo manda a razziare la costa.',
    },
    type: { en: 'Late father', it: 'Padre defunto' },
    words: {
      en: 'His father, then king, killed on a bridge at Pyke. At the kingsmoot Euron admitted the killing.',
      it: 'Suo padre, allora re, ucciso su un ponte di Pyke. All’acclamazione di re Euron ha ammesso di averlo ucciso.',
    },
    retyped: false,
  },
  // Jon gives up his command of the Night’s Watch in "Oathbreaker" (53).
  {
    owner: 'aemon',
    person: 'jon-snow',
    at: 53,
    through: 73,
    book: 344,
    old: {
      en: 'The Lord Commander, who sends him to Oldtown by sea with Sam.',
      it: 'Il Lord Comandante, che lo manda per mare a Vecchia Città con Sam.',
    },
    type: FORMER_LORD_COMMANDER,
    words: {
      en: 'Jon, then Lord Commander, who came to him for counsel before a hard order.',
      it: 'Jon, allora Lord Comandante, che è venuto a chiedere consiglio ad Aemon prima di un ordine difficile.',
    },
    snapshot: true,
  },
  {
    owner: 'alliser-thorne',
    person: 'jon-snow',
    at: 53,
    through: 73,
    book: 344,
    old: {
      en: 'The Lord Commander, who sends Alliser ranging beyond the Wall. Sure that he is being sent to die, Alliser goes all the same rather than refuse and lose his head like Janos.',
      it: 'Il Lord Comandante, che manda Alliser in ricognizione oltre la Barriera. Convinto di essere mandato a morire, Alliser parte comunque, per non rifiutare e perdere la testa come Janos.',
    },
    type: FORMER_LORD_COMMANDER,
    words: {
      en: 'Jon, then the Lord Commander he stabbed, alive again.',
      it: 'Jon, allora il Lord Comandante pugnalato da Alliser, di nuovo vivo.',
    },
  },
  {
    owner: 'davos-seaworth',
    person: 'jon-snow',
    at: 53,
    through: 53,
    type: FORMER_LORD_COMMANDER,
    words: { en: 'Jon, alive again.', it: 'Jon, di nuovo vivo.' },
  },
  {
    owner: 'janos-slynt',
    person: 'jon-snow',
    at: 53,
    through: 73,
    book: 344,
    old: {
      en: 'The Lord Commander, who orders Janos to take command of an abandoned castle. Janos refuses twice and mocks Jon before the hall, and Jon beheads him with Longclaw.',
      it: 'Il Lord Comandante, che ordina a Janos di prendere il comando di un castello abbandonato. Janos rifiuta due volte e lo deride davanti alla sala, e Jon lo decapita con Lungo Artiglio.',
    },
    type: FORMER_LORD_COMMANDER,
    words: {
      en: 'Jon, then Lord Commander, whose order to man an abandoned castle Janos refused before the hall.',
      it: 'Jon, allora Lord Comandante, di cui Janos ha rifiutato davanti alla sala l’ordine di presidiare un castello abbandonato.',
    },
    snapshot: true,
  },
  {
    owner: 'melisandre',
    person: 'jon-snow',
    at: 53,
    through: 53,
    book: 344,
    old: {
      en: 'The Lord Commander. With the queen, she urges him to leave the free folk at Hardhome to their fate. After Ramsay’s letter Jon gives the rescue to Tormund and means to ride for Winterfell.',
      it: 'Il Lord Comandante. Con la regina, lei lo esorta ad abbandonare al loro destino quelli rimasti ad Aspra Dimora. Dopo la lettera di Ramsay, Jon affida i soccorsi a Tormund e vuole partire per Grande Inverno.',
    },
    type: FORMER_LORD_COMMANDER,
    words: {
      en: 'Jon, alive again after her rite.',
      it: 'Jon, di nuovo vivo dopo il rito di Melisandre.',
    },
  },
  {
    owner: 'olly',
    person: 'jon-snow',
    at: 53,
    through: 73,
    type: FORMER_LORD_COMMANDER,
    words: {
      en: 'Jon, then the Lord Commander he stabbed, alive again.',
      it: 'Jon, allora il Lord Comandante pugnalato da Olly, di nuovo vivo.',
    },
  },
  {
    owner: 'othell-yarwyck',
    person: 'jon-snow',
    at: 53,
    through: 73,
    book: 344,
    old: {
      en: 'The Lord Commander, who means to ride against Ramsay Bolton. Othell and his men walk out of the hall. Soon after, brothers of the Watch stab Jon in the yard.',
      it: 'Il Lord Comandante, che vuole muovere contro Ramsay Bolton. Othell e i suoi uomini escono dalla sala. Poco dopo, nel cortile, alcuni confratelli pugnalano Jon.',
    },
    type: FORMER_LORD_COMMANDER,
    words: {
      en: 'Jon, then the Lord Commander he stabbed, alive again.',
      it: 'Jon, allora il Lord Comandante pugnalato da Othell, di nuovo vivo.',
    },
  },
  // Ramsay dies in "Battle of the Bastards" (59).
  {
    owner: 'jon-snow',
    person: 'ramsay-snow',
    at: 59,
    through: 59,
    book: 344,
    old: {
      en: 'The Bolton heir, whose letter claims that Stannis is dead and Mance in a cage. Ramsay demands his bride back, with the queen and Val. Jon resolves to ride to Winterfell himself.',
      it: 'L’erede dei Bolton, la cui lettera sostiene che Stannis è morto e che Mance è in gabbia. Ramsay reclama la sua sposa, insieme alla regina e a Val. Jon decide di andare di persona a Grande Inverno.',
    },
    type: { en: 'Enemy', it: 'Nemico' },
    words: {
      en: 'Ramsay Bolton, then lord of Winterfell, who kills Rickon before the battle.',
      it: 'Ramsay Bolton, allora signore di Grande Inverno, che uccide Rickon prima della battaglia.',
    },
    shared: true,
  },
  // Arya kills Walder in "The Winds of Winter" (60).
  {
    owner: 'arya-stark',
    person: 'walder-frey',
    at: 61,
    through: 63,
    type: { en: 'Enemy', it: 'Nemico' },
    words: {
      en: 'Walder Frey, then lord of the Twins, who had Robb and Catelyn killed at the Red Wedding.',
      it: 'Walder Frey, allora lord delle Torri Gemelle, che ha fatto uccidere Robb e Catelyn alle Nozze Rosse.',
    },
  },
  {
    owner: 'catelyn-stark',
    person: 'walder-frey',
    at: 60,
    through: 73,
    book: 267,
    old: {
      en: 'The lord of the Twins, who watched the slaughter from his seat. He would not trade Robb for his grandson.',
      it: 'Il signore delle Torri Gemelle, che ha guardato il massacro dal suo seggio. Non ha voluto scambiare Robb con suo nipote.',
    },
    type: { en: 'Betrayer', it: 'Traditore' },
    words: {
      en: 'Walder Frey, then lord of the Twins.',
      it: 'Walder Frey, allora signore delle Torri Gemelle.',
    },
    retyped: false,
    snapshot: true,
  },
  {
    owner: 'jaime-lannister',
    person: 'walder-frey',
    at: 60,
    through: 60,
    type: { en: 'Late ally', it: 'Alleato defunto' },
    words: {
      en: 'Walder Frey, then lord of the Twins, who feasts Jaime for the taking of Riverrun and calls the two of them kingslayers.',
      it: 'Walder Frey, allora signore delle Torri Gemelle, che festeggia con Jaime la presa di Delta delle Acque e dice che sono entrambi sterminatori di re.',
    },
  },
  {
    owner: 'robb-stark',
    person: 'walder-frey',
    at: 60,
    through: 73,
    book: 344,
    old: {
      en: 'The lord of the Twins, who made him a guest at his table. When the slaughter began he watched from his seat and mocked the wounded king.',
      it: 'Il signore delle Torri Gemelle, che lo aveva accolto come ospite alla sua tavola. Quando è cominciato il massacro ha guardato dal suo seggio e si è fatto beffe del re ferito.',
    },
    type: { en: 'Betrayer', it: 'Traditore' },
    words: {
      en: 'Walder Frey, then lord of the Twins, who insulted him and his queen, accepted his apology and gave him guest welcome.',
      it: 'Walder Frey, allora signore delle Torri Gemelle, che ha insultato Robb e la regina, ha accettato le scuse di Robb e lo ha accolto come ospite.',
    },
    retyped: false,
    snapshot: true,
  },
  {
    owner: 'stevron-frey',
    person: 'walder-frey',
    at: 60,
    through: 73,
    book: 344,
    old: {
      en: 'His father, the lord of the Twins.',
      it: 'Suo padre, il signore delle Torri Gemelle.',
    },
    type: { en: 'Father', it: 'Padre' },
    words: {
      en: 'His father Walder, then lord of the Twins.',
      it: 'Suo padre Walder, allora signore delle Torri Gemelle.',
    },
    retyped: false,
    snapshot: true,
  },
  {
    owner: 'talisa-maegyr',
    person: 'walder-frey',
    at: 60,
    through: 73,
    type: { en: 'Host', it: 'Ospite che accoglie' },
    words: {
      en: 'Walder Frey, then lord of the Twins, who insulted her when she arrived.',
      it: 'Walder Frey, allora signore delle Torri Gemelle, che ha insultato Talisa al suo arrivo.',
    },
    retyped: false,
    snapshot: true,
  },
  // Jon, who has bent the knee to Daenerys by "Winterfell" (68).
  {
    owner: 'arya-stark',
    person: 'jon-snow',
    at: 68,
    through: 70,
    book: 65,
    old: {
      en: 'Her father’s bastard son, the brother closest to her. Before leaving for the Wall he gave her a slender sword, which she calls Needle.',
      it: 'Il figlio bastardo del padre, il fratello a cui è più legata. Prima di partire per la Barriera le ha regalato una spada sottile, che lei chiama Ago.',
    },
    type: { en: 'Half-brother', it: 'Fratellastro' },
    words: { en: 'Her half-brother.', it: 'Il suo fratellastro.' },
    shared: true,
  },
  {
    owner: 'jorah-mormont',
    person: 'jon-snow',
    at: 68,
    through: 73,
    type: { en: 'Companion', it: 'Compagno' },
    words: {
      en: 'Jon Snow, then King in the North.',
      it: 'Jon Snow, allora Re del Nord.',
    },
  },
  {
    owner: 'ned-umber',
    person: 'jon-snow',
    at: 68,
    through: 73,
    type: { en: 'King he knelt to', it: 'Re davanti a cui si è inginocchiato' },
    words: {
      en: 'Jon, then King in the North, at Winterfell.',
      it: 'Jon, allora Re del Nord, a Grande Inverno.',
    },
  },
  // Theon, a prince until he dies in "The Long Night" (70).
  {
    owner: 'luwin',
    person: 'theon-greyjoy',
    at: 70,
    through: 73,
    book: 344,
    old: {
      en: 'The prince he never told that the bodies Theon showed were not Bran and Rickon.',
      it: 'Il principe a cui non ha mai detto che i corpi mostrati da Theon non erano quelli di Bran e Rickon.',
    },
    type: { en: 'Ward turned enemy', it: 'Pupillo diventato nemico' },
    words: {
      en: 'Theon, then a prince, whom he advised to take the black.',
      it: 'Theon, allora principe, a cui Luwin ha consigliato di vestire il nero.',
    },
    retyped: false,
    snapshot: true,
  },
  // Siblings found in verification (#2716): cards that still told Benjen as
  // missing after he turns up beyond the Wall in "Blood of My Blood" (56),
  // and Hot Pie's card telling Jon's kingship as present after he has bent
  // the knee, by "Winterfell" (68).
  {
    owner: 'jafer-flowers',
    person: 'benjen-stark',
    at: 56,
    through: 73,
    type: {
      en: 'Ranger he rode with',
      it: 'Ranger al cui seguito era partito',
    },
    words: {
      en: 'Benjen did not return to Castle Black with the party.',
      it: 'Benjen non è rientrato a Castello Nero con il gruppo.',
    },
    retyped: false,
    snapshot: true,
  },
  {
    owner: 'othor',
    person: 'benjen-stark',
    at: 56,
    through: 73,
    type: {
      en: 'Ranger he rode with',
      it: 'Ranger al cui seguito era partito',
    },
    words: {
      en: 'Benjen did not return to Castle Black with the party.',
      it: 'Benjen non è rientrato a Castello Nero con il gruppo.',
    },
    retyped: false,
    snapshot: true,
  },
  {
    owner: 'hot-pie',
    person: 'arya-stark',
    at: 68,
    through: 73,
    type: { en: 'Friend', it: 'Amica' },
    words: {
      en: 'He told her that the Boltons were dead and Jon was King in the North,',
      it: 'Le ha raccontato che i Bolton erano morti e che Jon era Re del Nord,',
    },
    retyped: false,
    snapshot: true,
  },
]

/**
 * The pages both media shared, split so that the show's half swaps the stale
 * cards and the books keep the rest: each as the episode and site chapter of
 * the pair, and the people whose cards differ. #2719 and #2720 split these
 * pages for the books first; where the books' new card says word for word
 * what the show's does (Jeor on Aemon's, Alliser's and Dareon's pages, Eddard on
 * Benjen's and Jon's), the two halves match and the person is not listed.
 */
const SPLITS: {
  chapter: number
  episode: number
  owner: string
  persons: string[]
}[] = [
  { owner: 'aemon', persons: ['jon-snow'], episode: 24, chapter: 177 },
  { owner: 'alliser-thorne', persons: [], episode: 24, chapter: 177 },
  { owner: 'benjen-stark', persons: [], episode: 9, chapter: 66 },
  { owner: 'dareon', persons: [], episode: 24, chapter: 177 },
  { owner: 'janos-slynt', persons: ['eddard-stark'], episode: 7, chapter: 50 },
  { owner: 'janos-slynt', persons: ['eddard-stark'], episode: 8, chapter: 58 },
  {
    owner: 'joffrey-baratheon',
    persons: ['eddard-stark'],
    episode: 7,
    chapter: 50,
  },
  {
    owner: 'joffrey-baratheon',
    persons: ['eddard-stark'],
    episode: 8,
    chapter: 58,
  },
  {
    owner: 'joffrey-baratheon',
    persons: ['eddard-stark'],
    episode: 9,
    chapter: 66,
  },
  { owner: 'jon-snow', persons: [], episode: 10, chapter: 71 },
  { owner: 'mord', persons: ['lysa-arryn'], episode: 37, chapter: 224 },
  {
    owner: 'robert-baratheon',
    persons: ['eddard-stark'],
    episode: 7,
    chapter: 50,
  },
  {
    owner: 'robert-baratheon',
    persons: ['eddard-stark'],
    episode: 32,
    chapter: 204,
  },
  { owner: 'varys', persons: ['eddard-stark'], episode: 9, chapter: 66 },
  { owner: 'yoren', persons: ['eddard-stark'], episode: 9, chapter: 66 },
]

const { archive } = loadedSeries('game-of-thrones')

const SHOW_END = lastCountOf(archive, 'episode')
const BOOKS_END = lastCountOf(archive, 'chapter')

/** An owner's relationship entries. */
function entriesOf(owner: string): Dated<Relationship[]>[] {
  const entity = archive.getCharacter(owner)
  if (entity === undefined) {
    throw new Error(`${owner} is not a character`)
  }

  return archive.datedOf(entity, 'relationships')
}

/** The episodes of an owner's snapshots the show tells. */
function shownEpisodes(owner: string): number[] {
  return entriesOf(owner)
    .filter((entry) => toldIn(entry, 'episode'))
    .map(({ episode }) => episode)
}

/** The media of an owner's relationship entries at an episode. */
function sourcesAt(owner: string, episode: number): string[] {
  return entriesOf(owner)
    .filter((entry) => entry.episode === episode)
    .map(({ source }) => source ?? 'both')
}

/** A card's type and words at a count, as one text. */
function cardAt(
  pair: [string, string],
  at: ['chapter' | 'episode', number],
  locale: Locale,
): string {
  return `${typeOn(pair, at, locale) ?? ''} · ${cardOn(pair, at, locale) ?? ''}`
}

/** Whether a pin swaps a card on an owner's page at an episode. */
function pinnedAt(owner: string, person: string, at: number): boolean {
  return PINS.some(
    (pin) => pin.owner === owner && pin.person === person && pin.at === at,
  )
}

/** Ids in alphabetical order. */
function byId(a: string, b: string): number {
  return a.localeCompare(b)
}

/** The last site chapter that cannot yet show a pin's new card. */
function lastUntold({ bookEvent }: StalePin): number {
  return bookEvent === undefined ? BOOKS_END : bookEvent - 1
}

const SNAPSHOTS = PINS.filter(({ snapshot }) => snapshot === true)

const RETYPED = PINS.filter(({ retyped }) => retyped !== false)

const WORDED = PINS.filter(({ words }) => words !== undefined)

const IN_BOOKS = PINS.filter(
  (pin): pin is BookPin => pin.book !== undefined && pin.old !== undefined,
)

describe('Game of Thrones older stale cards on the North, the Wall and Essos', () => {
  it.each(SNAPSHOTS)(
    'files a show-only snapshot for $owner at episode $at',
    ({ owner, at }) => {
      expect(shownEpisodes(owner)).toContain(at)
      // An entry that lost its `source` would be told in the books too. A
      // books' entry the later batches (#2719) order at the same episode is
      // not the show's snapshot.
      expect(
        sourcesAt(owner, at).filter((source) => source !== 'chapter'),
      ).toStrictEqual(['episode'])
    },
  )

  // A card reworded in place, or in a split, sits in a snapshot the show
  // opens at that episode.
  it.each(PINS.filter(({ snapshot }) => snapshot === undefined))(
    'rewords $owner’s card on $person in a show snapshot at episode $at',
    ({ owner, at }) => {
      expect(shownEpisodes(owner)).toContain(at)
    },
  )

  // A split keeps the pair's episode in the show alone, so the books walk
  // the same pages as before.
  it.each(SPLITS)(
    'splits $owner’s page at episode $episode between the media',
    ({ owner, episode }) => {
      const sources = sourcesAt(owner, episode)

      expect(shownEpisodes(owner).filter((at) => at === episode)).toHaveLength(
        1,
      )
      // No page both media share at that episode: an unsplit one fails.
      expect(sources).not.toContain('both')
      expect(sources.filter((source) => source === 'episode')).toHaveLength(1)
      expect(sources).toContain('chapter')
    },
  )
})

describe.each(LOCALES)(
  'Game of Thrones older stale cards on the North, the Wall and Essos, in %s',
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
      'opens $owner’s new words on $person at episode $at, and not before',
      ({ owner, person, at, words }) => {
        const said = words?.[locale] ?? ''

        expect(said).not.toBe('')
        expect(
          cardOn([owner, person], ['episode', at - 1], locale) ?? '',
        ).not.toContain(said)
        expect(cardOn([owner, person], ['episode', at], locale)).toContain(said)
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
      'shows $owner’s new card on $person no further than episode $through',
      ({ owner, person, at, through }) => {
        expect(
          cardAt([owner, person], ['episode', through + 1], locale),
        ).not.toBe(cardAt([owner, person], ['episode', at], locale))
      },
    )

    // The change stays in the show: the new type and words reach no site
    // chapter before the books' own telling of the event, and none at all
    // where the books have no such event. Every chapter is read, so an
    // entry that lost its `source` shows here.
    it.each(RETYPED.filter(({ shared }) => shared === undefined))(
      'keeps $owner’s episode-$at type on $person out of the books',
      (pin) => {
        const { owner, person, type } = pin

        for (let count = 1; count <= lastUntold(pin); count += 1) {
          expect(
            typeOn([owner, person], ['chapter', count], locale),
            `chapter ${String(count)}`,
          ).not.toBe(type[locale])
        }
      },
    )

    it.each(WORDED)(
      'keeps $owner’s episode-$at words on $person out of the books',
      (pin) => {
        const { owner, person, words } = pin
        const said = words?.[locale] ?? ''

        expect(said).not.toBe('')
        for (let count = 1; count <= lastUntold(pin); count += 1) {
          expect(
            cardOn([owner, person], ['chapter', count], locale) ?? '',
            `chapter ${String(count)}`,
          ).not.toContain(said)
        }
      },
    )

    // The books keep the card they had.
    it.each(IN_BOOKS)(
      'keeps $owner’s old book words on $person at chapter $book',
      ({ owner, person, book, old }) => {
        expect(cardOn([owner, person], ['chapter', book], locale)).toBe(
          old[locale],
        )
      },
    )

    // A split page is the books' page with the pinned cards swapped.
    it.each(SPLITS)(
      'shows $owner’s page at episode $episode as the books’ at $chapter, but for $persons',
      ({ owner, persons, episode, chapter }) => {
        const page = (at: ['chapter' | 'episode', number]): string[] =>
          people(owner, at, locale)
            .filter((id) => !persons.includes(id))
            .toSorted(byId)
            .map((id) => `${id}: ${cardAt([owner, id], at, locale)}`)

        expect(people(owner, ['episode', episode], locale)).toStrictEqual(
          people(owner, ['chapter', chapter], locale),
        )
        expect(page(['episode', episode])).toStrictEqual(
          page(['chapter', chapter]),
        )
        for (const person of persons) {
          expect(
            cardAt([owner, person], ['episode', episode], locale),
            person,
          ).not.toBe(cardAt([owner, person], ['chapter', chapter], locale))
        }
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
    // the card the page showed the episode before, type and words alike.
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
  },
)
