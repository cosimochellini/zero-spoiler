import { describe, expect, it } from 'vitest'

import { LOCALES } from '~/i18n/locales'
import {
  checkPins,
  people,
  pinnedSteps,
  type RelationshipPin,
  stageSixSteps,
} from '~/test/thronesRelationships'

// The sixth stage in King's Landing (#1963): one step per row, in the unit
// that tells it, and the count of the other medium that orders its entry.
// `checkPins` checks each row at its pin, one count before it, and in the
// other medium; that last check means something only for an owner both
// media tell, so the books-only owners get their own empty-page check below.
// Every stage-6 entry of an owner listed here has a row.
const PINS: RelationshipPin[] = [
  {
    owner: 'unella',
    person: 'margaery-tyrell',
    unit: 'episode',
    at: 51,
    order: 344,
    words: { en: 'reads to her of sin', it: 'le legge passi sul peccato' },
  },
  {
    owner: 'unella',
    person: 'margaery-tyrell',
    unit: 'episode',
    at: 54,
    order: 344,
    words: { en: 'Book of the Stranger', it: 'Libro dello Sconosciuto' },
  },
  {
    owner: 'unella',
    person: 'olenna-tyrell',
    unit: 'episode',
    at: 57,
    order: 344,
    words: { en: 'insults the septa', it: 'insulta la septa' },
  },
  {
    owner: 'unella',
    person: 'gregor-clegane',
    unit: 'episode',
    at: 60,
    order: 344,
    words: { en: 'takes off his helm', it: 'si toglie l’elmo' },
  },
  {
    owner: 'unella',
    person: 'cersei-lannister',
    unit: 'chapter',
    at: 326,
    order: 51,
    words: { en: 'keep her from sleep', it: 'non la lasciano dormire' },
  },
  {
    owner: 'unella',
    person: 'kevan-lannister',
    unit: 'chapter',
    at: 326,
    order: 51,
    words: { en: 'Unella summons Kevan', it: 'Unella va a chiamare Kevan' },
  },
  {
    owner: 'unella',
    person: 'cersei-lannister',
    unit: 'chapter',
    at: 337,
    order: 51,
    words: { en: 'silent sisters', it: 'sorelle silenziose' },
  },
  {
    owner: 'robert-strong',
    person: 'qyburn',
    unit: 'chapter',
    at: 337,
    order: 50,
    words: { en: 'vow of silence', it: 'voto di silenzio' },
  },
  {
    owner: 'robert-strong',
    person: 'mace-tyrell',
    unit: 'chapter',
    at: 344,
    order: 60,
    words: { en: 'where he comes from', it: 'da dove venga' },
  },
  {
    owner: 'cersei-lannister',
    person: 'myrcella-baratheon',
    unit: 'episode',
    at: 51,
    order: 344,
    words: { en: 'shrouded body', it: 'corpo avvolto in un sudario' },
  },
  {
    owner: 'cersei-lannister',
    person: 'gregor-clegane',
    unit: 'episode',
    at: 52,
    order: 344,
    words: { en: 'kills a drunk', it: 'Uccide un ubriaco' },
  },
  {
    owner: 'cersei-lannister',
    person: 'qyburn',
    unit: 'episode',
    at: 53,
    order: 344,
    words: { en: 'with sweets', it: 'con i dolci' },
  },
  {
    owner: 'cersei-lannister',
    person: 'olenna-tyrell',
    unit: 'episode',
    at: 54,
    order: 344,
    words: { en: 'agrees to march', it: 'accetta di mandare' },
  },
  {
    owner: 'cersei-lannister',
    person: 'jaime-lannister',
    unit: 'episode',
    at: 56,
    order: 326,
    words: { en: 'white cloak', it: 'mantello bianco' },
  },
  {
    owner: 'cersei-lannister',
    person: 'olenna-tyrell',
    unit: 'episode',
    at: 57,
    order: 344,
    words: { en: 'one comfort', it: 'sola consolazione' },
  },
  {
    owner: 'cersei-lannister',
    person: 'lancel-lannister',
    unit: 'episode',
    at: 58,
    order: 344,
    words: { en: 'tears the head off', it: 'stacca la testa' },
  },
  {
    owner: 'cersei-lannister',
    person: 'unella',
    unit: 'episode',
    at: 60,
    order: 344,
    words: { en: 'strapped to a table', it: 'legare Unella a un tavolo' },
  },
  {
    owner: 'cersei-lannister',
    person: 'unella',
    unit: 'chapter',
    at: 326,
    order: 48,
    words: { en: 'keep her from sleep', it: 'non la lasciano dormire' },
  },
  {
    owner: 'cersei-lannister',
    person: 'robert-strong',
    unit: 'chapter',
    at: 337,
    order: 50,
    words: {
      en: 'carries her into the Red Keep',
      it: 'la porta dentro la Fortezza Rossa',
    },
  },
  {
    owner: 'cersei-lannister',
    person: 'taena-merryweather',
    unit: 'chapter',
    at: 344,
    order: 60,
    words: { en: 'after the trial', it: 'dopo il processo' },
  },
  {
    owner: 'jaime-lannister',
    person: 'myrcella-baratheon',
    unit: 'episode',
    at: 51,
    order: 344,
    words: {
      en: 'poisoned on the voyage home',
      it: 'avvelenata durante il viaggio di ritorno',
    },
  },
  {
    owner: 'jaime-lannister',
    person: 'high-sparrow',
    unit: 'episode',
    at: 52,
    order: 344,
    words: { en: 'overthrow an empire', it: 'rovesciare un impero' },
  },
  {
    owner: 'jaime-lannister',
    person: 'kevan-lannister',
    unit: 'episode',
    at: 54,
    order: 344,
    words: { en: 'leads the council out', it: 'fa uscire il concilio' },
  },
  {
    owner: 'jaime-lannister',
    person: 'mace-tyrell',
    unit: 'episode',
    at: 56,
    order: 326,
    words: { en: 'to free Margaery', it: 'per liberare Margaery' },
  },
  {
    owner: 'tommen-baratheon',
    person: 'jaime-lannister',
    unit: 'episode',
    at: 52,
    order: 344,
    words: { en: 'keeps vigil', it: 'veglia con lui' },
  },
  {
    owner: 'tommen-baratheon',
    person: 'high-sparrow',
    unit: 'episode',
    at: 53,
    order: 344,
    words: { en: 'Mother’s love', it: 'amore della Madre' },
  },
  {
    owner: 'tommen-baratheon',
    person: 'margaery-tyrell',
    unit: 'episode',
    at: 56,
    order: 326,
    words: {
      en: 'speaks well of the High Sparrow',
      it: 'parla bene dell’Alto Passero',
    },
  },
  {
    owner: 'tommen-baratheon',
    person: 'loras-tyrell',
    unit: 'episode',
    at: 58,
    order: 344,
    words: { en: 'Festival of the Mother', it: 'Festa della Madre' },
  },
  {
    owner: 'tommen-baratheon',
    person: 'gregor-clegane',
    unit: 'episode',
    at: 60,
    order: 344,
    words: { en: 'bars the door', it: 'sbarra la porta' },
  },
  {
    owner: 'tommen-baratheon',
    person: 'kevan-lannister',
    unit: 'chapter',
    at: 326,
    order: 48,
    words: {
      en: 'rules for him as Lord Regent',
      it: 'governa per lui come lord reggente',
    },
  },
  {
    owner: 'tommen-baratheon',
    person: 'kevan-lannister',
    unit: 'chapter',
    at: 344,
    order: 60,
    words: { en: 'Varys kills Kevan', it: 'Varys uccide Kevan' },
  },
  {
    owner: 'loras-tyrell',
    person: 'margaery-tyrell',
    unit: 'episode',
    at: 54,
    order: 344,
    words: { en: 'make it end', it: 'porre fine a tutto' },
  },
  {
    owner: 'loras-tyrell',
    person: 'mace-tyrell',
    unit: 'episode',
    at: 60,
    order: 344,
    words: { en: 'push through the crowd', it: 'farsi largo tra la folla' },
  },
  {
    owner: 'loras-tyrell',
    person: 'mace-tyrell',
    unit: 'chapter',
    at: 326,
    order: 48,
    words: { en: 'now Hand of the King', it: 'ora Primo Cavaliere del re' },
  },
  {
    owner: 'lancel-lannister',
    person: 'gregor-clegane',
    unit: 'episode',
    at: 58,
    order: 344,
    words: { en: 'tears the head off', it: 'stacca la testa' },
  },
  {
    owner: 'lancel-lannister',
    person: 'kevan-lannister',
    unit: 'episode',
    at: 60,
    order: 344,
    words: {
      en: 'dies in the Great Sept',
      it: 'muore nel Grande Tempio di Baelor',
    },
  },
  {
    owner: 'lancel-lannister',
    person: 'cersei-lannister',
    unit: 'chapter',
    at: 337,
    order: 50,
    words: { en: 'escort her on her walk', it: 'la scortano nella camminata' },
  },
  {
    owner: 'lancel-lannister',
    person: 'kevan-lannister',
    unit: 'chapter',
    at: 344,
    order: 60,
    words: {
      en: 'draw him from his new piety',
      it: 'distoglierlo dalla nuova devozione',
    },
  },
  {
    owner: 'kevan-lannister',
    person: 'olenna-tyrell',
    unit: 'episode',
    at: 54,
    order: 344,
    words: {
      en: 'agrees to bring the Tyrell army',
      it: 'accetta di far venire l’esercito Tyrell',
    },
  },
  {
    owner: 'kevan-lannister',
    person: 'cersei-lannister',
    unit: 'episode',
    at: 58,
    order: 344,
    words: { en: 'to the gallery', it: 'manda in galleria' },
  },
  {
    owner: 'kevan-lannister',
    person: 'lancel-lannister',
    unit: 'episode',
    at: 60,
    order: 344,
    words: {
      en: 'trying to reach the wildfire',
      it: 'cercando di raggiungere l’altofuoco',
    },
  },
  {
    owner: 'kevan-lannister',
    person: 'mace-tyrell',
    unit: 'chapter',
    at: 326,
    order: 48,
    words: { en: 'strongest at hand', it: 'esercito più forte' },
  },
  {
    owner: 'kevan-lannister',
    person: 'robert-strong',
    unit: 'chapter',
    at: 337,
    order: 50,
    words: { en: 'carries Cersei inside', it: 'porta dentro Cersei' },
  },
  {
    owner: 'kevan-lannister',
    person: 'varys',
    unit: 'chapter',
    at: 344,
    order: 60,
    words: { en: 'crossbow', it: 'balestra' },
  },
  {
    owner: 'pycelle',
    person: 'qyburn',
    unit: 'episode',
    at: 53,
    order: 344,
    words: { en: 'Qyburn’s experiments', it: 'esperimenti di Qyburn' },
  },
  {
    owner: 'pycelle',
    person: 'qyburn',
    unit: 'episode',
    at: 60,
    order: 344,
    words: { en: 'stab Pycelle to death', it: 'uccidono Pycelle a coltellate' },
  },
  {
    owner: 'pycelle',
    person: 'mace-tyrell',
    unit: 'chapter',
    at: 326,
    order: 48,
    words: { en: 'now Hand of the King', it: 'ora Primo Cavaliere del re' },
  },
  {
    owner: 'pycelle',
    person: 'harys-swyft',
    unit: 'chapter',
    at: 344,
    order: 60,
    words: { en: 'Golden Company', it: 'Compagnia Dorata' },
  },
  {
    owner: 'gregor-clegane',
    person: 'cersei-lannister',
    unit: 'episode',
    at: 52,
    order: 344,
    words: { en: 'kills a drunk', it: 'Uccide un ubriaco' },
  },
  {
    owner: 'gregor-clegane',
    person: 'lancel-lannister',
    unit: 'episode',
    at: 58,
    order: 344,
    words: {
      en: 'tells her to order the Mountain',
      it: 'le dice di ordinare alla Montagna',
    },
  },
  {
    owner: 'gregor-clegane',
    person: 'unella',
    unit: 'episode',
    at: 60,
    order: 344,
    words: { en: 'takes off his helm', it: 'si toglie l’elmo' },
  },
  {
    owner: 'varys',
    person: 'young-griff',
    unit: 'chapter',
    at: 344,
    order: 60,
    words: { en: 'Prince Aegon', it: 'principe Aegon' },
  },
  {
    owner: 'margaery-tyrell',
    person: 'unella',
    unit: 'episode',
    at: 51,
    order: 344,
    words: { en: 'moves to strike her', it: 'fa per colpirla' },
  },
  {
    owner: 'margaery-tyrell',
    person: 'loras-tyrell',
    unit: 'episode',
    at: 54,
    order: 344,
    words: { en: 'future of House Tyrell', it: 'futuro di Casa Tyrell' },
  },
  {
    owner: 'margaery-tyrell',
    person: 'high-sparrow',
    unit: 'episode',
    at: 56,
    order: 326,
    words: { en: 'calls off her walk', it: 'Annulla la camminata' },
  },
  {
    owner: 'margaery-tyrell',
    person: 'olenna-tyrell',
    unit: 'episode',
    at: 57,
    order: 344,
    words: { en: 'drawing of a rose', it: 'disegno di una rosa' },
  },
  {
    owner: 'margaery-tyrell',
    person: 'mace-tyrell',
    unit: 'episode',
    at: 60,
    order: 344,
    words: { en: 'whom she holds back', it: 'Margaery trattiene' },
  },
  {
    owner: 'margaery-tyrell',
    person: 'high-sparrow',
    unit: 'chapter',
    at: 326,
    order: 48,
    words: {
      en: 'case against her is weak',
      it: 'accuse contro di lei sono deboli',
    },
  },
  {
    owner: 'mace-tyrell',
    person: 'jaime-lannister',
    unit: 'episode',
    at: 56,
    order: 326,
    words: { en: 'rides with him', it: 'cavalca con lui' },
  },
  {
    owner: 'mace-tyrell',
    person: 'loras-tyrell',
    unit: 'episode',
    at: 60,
    order: 344,
    words: { en: 'Mace tries to reach him', it: 'Mace cerca di raggiungerlo' },
  },
  {
    owner: 'mace-tyrell',
    person: 'kevan-lannister',
    unit: 'chapter',
    at: 326,
    order: 48,
    words: { en: 'has Mace as his Hand', it: 'ha Mace come Primo Cavaliere' },
  },
  {
    owner: 'mace-tyrell',
    person: 'robert-strong',
    unit: 'chapter',
    at: 344,
    order: 60,
    words: { en: 'where he comes from', it: 'da dove venga' },
  },
  {
    owner: 'osmund-kettleblack',
    person: 'margaery-tyrell',
    unit: 'chapter',
    at: 326,
    order: 48,
    words: {
      en: 'case against her is weak',
      it: 'accuse contro di lei sono deboli',
    },
  },
  {
    owner: 'osmund-kettleblack',
    person: 'kevan-lannister',
    unit: 'chapter',
    at: 344,
    order: 60,
    words: {
      en: 'face Ser Robert Strong',
      it: 'affronteranno ser Robert Strong',
    },
  },
  {
    owner: 'olenna-tyrell',
    person: 'kevan-lannister',
    unit: 'episode',
    at: 54,
    order: 344,
    words: {
      en: 'leaves the council with her',
      it: 'esce dal concilio con lei',
    },
  },
  {
    owner: 'olenna-tyrell',
    person: 'high-sparrow',
    unit: 'episode',
    at: 56,
    order: 326,
    words: { en: 'without a fight', it: 'senza combattere' },
  },
  {
    owner: 'olenna-tyrell',
    person: 'loras-tyrell',
    unit: 'episode',
    at: 57,
    order: 344,
    words: {
      en: 'still held by the Faith',
      it: 'ancora prigioniero della Fede',
    },
  },
  {
    owner: 'olenna-tyrell',
    person: 'mace-tyrell',
    unit: 'episode',
    at: 60,
    order: 344,
    words: { en: 'killed with his children', it: 'morto con i figli' },
  },
  {
    owner: 'olenna-tyrell',
    person: 'mace-tyrell',
    unit: 'chapter',
    at: 326,
    order: 48,
    words: { en: 'now Hand of the King', it: 'ora Primo Cavaliere del re' },
  },
  {
    owner: 'qyburn',
    person: 'gregor-clegane',
    unit: 'episode',
    at: 53,
    order: 344,
    words: {
      en: 'remade by Qyburn’s work',
      it: 'trasformata dal lavoro di Qyburn',
    },
  },
  {
    owner: 'qyburn',
    person: 'cersei-lannister',
    unit: 'episode',
    at: 58,
    order: 344,
    words: { en: 'more than a rumour', it: 'più di una voce' },
  },
  {
    owner: 'qyburn',
    person: 'pycelle',
    unit: 'episode',
    at: 60,
    order: 344,
    words: { en: 'apologises', it: 'gli chiede scusa' },
  },
  // Present states (#2726): Kevan governs as Lord Regent in Cersei I (326).
  {
    owner: 'qyburn',
    person: 'pycelle',
    unit: 'chapter',
    at: 326,
    order: 48,
    words: { en: 'governed the realm', it: 'ha governato il regno' },
  },
  {
    owner: 'qyburn',
    person: 'robert-strong',
    unit: 'chapter',
    at: 337,
    order: 50,
    words: { en: 'vow of silence', it: 'voto di silenzio' },
  },
  {
    owner: 'taena-merryweather',
    person: 'margaery-tyrell',
    unit: 'chapter',
    at: 326,
    order: 48,
    words: {
      en: 'case against her is weak',
      it: 'accuse contro di lei sono deboli',
    },
  },
  {
    owner: 'high-sparrow',
    person: 'unella',
    unit: 'episode',
    at: 51,
    order: 344,
    words: { en: 'takes her devotion too far', it: 'esagera con la devozione' },
  },
  {
    owner: 'high-sparrow',
    person: 'jaime-lannister',
    unit: 'episode',
    at: 52,
    order: 344,
    words: { en: 'overthrow an empire', it: 'rovesciare un impero' },
  },
  {
    owner: 'high-sparrow',
    person: 'tommen-baratheon',
    unit: 'episode',
    at: 53,
    order: 344,
    words: { en: 'Mother’s love', it: 'amore della Madre' },
  },
  {
    owner: 'high-sparrow',
    person: 'loras-tyrell',
    unit: 'episode',
    at: 54,
    order: 344,
    words: { en: 'broken in his cell', it: 'distrutto nella sua cella' },
  },
  {
    owner: 'high-sparrow',
    person: 'margaery-tyrell',
    unit: 'episode',
    at: 56,
    order: 326,
    words: {
      en: 'brought the king to the Faith',
      it: 'portato il re alla Fede',
    },
  },
  {
    owner: 'high-sparrow',
    person: 'lancel-lannister',
    unit: 'episode',
    at: 60,
    order: 344,
    words: { en: 'never comes back', it: 'non torna più' },
  },
  {
    owner: 'high-sparrow',
    person: 'unella',
    unit: 'chapter',
    at: 326,
    order: 48,
    words: { en: 'record Cersei’s confession', it: 'mettere per iscritto' },
  },
  {
    owner: 'high-sparrow',
    person: 'cersei-lannister',
    unit: 'chapter',
    at: 337,
    order: 50,
    words: { en: 'walks naked', it: 'va nuda' },
  },
  {
    owner: 'harys-swyft',
    person: 'mace-tyrell',
    unit: 'chapter',
    at: 326,
    order: 48,
    words: { en: 'now Hand of the King', it: 'ora Primo Cavaliere del re' },
  },
  {
    owner: 'harys-swyft',
    person: 'kevan-lannister',
    unit: 'chapter',
    at: 344,
    order: 60,
    words: { en: 'Iron Bank', it: 'Banca di Ferro' },
  },
  {
    owner: 'osney-kettleblack',
    person: 'margaery-tyrell',
    unit: 'chapter',
    at: 326,
    order: 48,
    words: {
      en: 'case against her is weak',
      it: 'accuse contro di lei sono deboli',
    },
  },
  {
    owner: 'orton-merryweather',
    person: 'cersei-lannister',
    unit: 'chapter',
    at: 326,
    order: 48,
    words: { en: 'No longer regent', it: 'Non più reggente' },
  },
  {
    owner: 'falyse-stokeworth',
    person: 'cersei-lannister',
    unit: 'chapter',
    at: 326,
    order: 48,
    words: { en: 'no longer regent', it: 'non più reggente' },
  },
  {
    owner: 'blue-bard',
    person: 'cersei-lannister',
    unit: 'chapter',
    at: 326,
    order: 48,
    words: { en: 'no longer regent', it: 'non più reggente' },
  },
  {
    owner: 'kevan-lannister',
    person: 'lancel-lannister',
    unit: 'chapter',
    at: 326,
    order: 48,
    words: { en: 'means to give up Darry', it: 'intende rinunciare a Darry' },
  },
  {
    owner: 'kevan-lannister',
    person: 'lancel-lannister',
    unit: 'chapter',
    at: 337,
    order: 50,
    words: {
      en: 'now one of the Warrior’s Sons',
      it: 'ora tra i Figli del Guerriero',
    },
  },
  {
    owner: 'kevan-lannister',
    person: 'lancel-lannister',
    unit: 'chapter',
    at: 344,
    order: 60,
    words: {
      en: 'raising Lancel to the Kingsguard',
      it: 'farlo entrare nella Guardia reale',
    },
  },
  {
    owner: 'kevan-lannister',
    person: 'olenna-tyrell',
    unit: 'episode',
    at: 58,
    order: 344,
    words: {
      en: 'leave the city as soon as she can',
      it: 'lascerà la città appena possibile',
    },
  },
  {
    owner: 'olenna-tyrell',
    person: 'loras-tyrell',
    unit: 'chapter',
    at: 326,
    order: 48,
    words: {
      en: 'scalded with boiling oil',
      it: 'ustionato dall’olio bollente',
    },
  },
  {
    owner: 'cersei-lannister',
    person: 'jaime-lannister',
    unit: 'chapter',
    at: 344,
    order: 60,
    words: { en: 'no news of Jaime', it: 'non ha notizie di Jaime' },
  },
  {
    owner: 'kevan-lannister',
    person: 'tommen-baratheon',
    unit: 'chapter',
    at: 344,
    order: 60,
    words: { en: 'as much time as he can', it: 'più tempo possibile' },
  },
  {
    owner: 'kevan-lannister',
    person: 'robert-strong',
    unit: 'chapter',
    at: 344,
    order: 60,
    words: {
      en: 'Margaery’s place as queen',
      it: 'posto di Margaery come regina',
    },
  },
  // Older book cards on the crown and the south (#2720): Cersei is no longer
  // regent in Cersei I (326), and Varys kills Pycelle and Kevan in the
  // Epilogue (344). Each snapshot copies the book page before it with those
  // cards swapped.
  {
    owner: 'lancel-lannister',
    person: 'cersei-lannister',
    unit: 'chapter',
    at: 326,
    order: 48,
    words: {
      en: 'His cousin Cersei, then queen regent',
      it: 'La cugina Cersei, allora regina reggente',
    },
  },
  {
    owner: 'qyburn',
    person: 'cersei-lannister',
    unit: 'chapter',
    at: 326,
    order: 48,
    words: {
      en: 'Cersei, then queen regent',
      it: 'Cersei, allora regina reggente',
    },
  },
  {
    owner: 'qyburn',
    person: 'kevan-lannister',
    unit: 'chapter',
    at: 344,
    order: 60,
    words: { en: 'Kevan, then Lord Regent', it: 'Kevan, allora lord reggente' },
  },
  {
    owner: 'qyburn',
    person: 'pycelle',
    unit: 'chapter',
    at: 344,
    order: 60,
    // The show's card opens "Pycelle, then Grand Maester." too, at his death
    // in "The Winds of Winter" (60) (#2718): the pin takes the books' clause.
    words: {
      en: 'Pycelle, then Grand Maester, who governed the realm',
      it: 'Pycelle, allora Gran Maestro, che ha governato il regno',
    },
  },
  {
    owner: 'unella',
    person: 'kevan-lannister',
    unit: 'chapter',
    at: 344,
    order: 60,
    words: { en: 'Kevan, then Lord Regent', it: 'Kevan, allora lord reggente' },
  },
  {
    owner: 'gregor-clegane',
    person: 'pycelle',
    unit: 'chapter',
    at: 344,
    order: 60,
    words: {
      en: 'Pycelle, then Grand Maester',
      it: 'Pycelle, allora Gran Maestro',
    },
  },
]

/** The group's books-only owners. */
const BOOKS_ONLY = [
  'blue-bard',
  'falyse-stokeworth',
  'harys-swyft',
  'orton-merryweather',
  'osney-kettleblack',
]

/**
 * Steps another group’s table pins: Varys’s show side is the Meereen
 * group’s (#1968, thronesSeason6MeereenRelationships.test.ts). Jaime’s show side from "The Broken Man"
 * (57) and his book side are the Riverlands group’s (#1970,
 * thronesSeason6RiverlandsRelationships.test.ts).
 */
const PINNED_ELSEWHERE: Record<string, string[]> = {
  'jaime-lannister': ['episode 57', 'episode 58', 'episode 60', 'chapter 320'],
  'varys': [
    'episode 51',
    'episode 52',
    'episode 53',
    'episode 55',
    'episode 58',
    'episode 60',
  ],
}

describe('Game of Thrones sixth-stage King’s Landing pin table', () => {
  it.each([...new Set(PINS.map(({ owner }) => owner))])(
    'lists a row for every stage-6 entry of %s',
    (owner) => {
      const elsewhere = PINNED_ELSEWHERE[owner] ?? []

      expect(
        pinnedSteps(PINS, owner).toSorted((a, b) => a.localeCompare(b)),
      ).toStrictEqual(
        stageSixSteps(owner)
          .filter((step) => !elsewhere.includes(step))
          .toSorted((a, b) => a.localeCompare(b)),
      )
    },
  )
})

describe.each(LOCALES)(
  'Game of Thrones sixth-stage King’s Landing relationships in %s',
  (locale) => {
    checkPins(PINS, locale)

    it.each(BOOKS_ONLY)('gives %s no page for a show reader', (owner) => {
      for (const count of [51, 60, 73]) {
        expect(people(owner, ['episode', count], locale)).toStrictEqual([])
      }
    })

    it('opens Unella at her first episode and chapter', () => {
      expect(people('unella', ['episode', 50], locale)).toStrictEqual([])
      expect(people('unella', ['chapter', 325], locale)).toStrictEqual([])
      expect(people('unella', ['episode', 51], locale)).toContain(
        'margaery-tyrell',
      )
      expect(people('unella', ['chapter', 326], locale)).toContain(
        'cersei-lannister',
      )
    })

    it('keeps Robert Strong to the books', () => {
      expect(people('robert-strong', ['chapter', 336], locale)).toStrictEqual(
        [],
      )
      expect(people('robert-strong', ['episode', 73], locale)).toStrictEqual([])
      expect(people('cersei-lannister', ['episode', 60], locale)).not.toContain(
        'robert-strong',
      )
      expect(people('cersei-lannister', ['chapter', 344], locale)).toContain(
        'robert-strong',
      )
    })

    it('keeps each medium’s scenes out of the other', () => {
      expect(
        people('cersei-lannister', ['chapter', 344], locale),
      ).not.toContain('unella')
      expect(people('gregor-clegane', ['chapter', 344], locale)).not.toContain(
        'unella',
      )
      expect(people('varys', ['episode', 60], locale)).not.toContain(
        'young-griff',
      )
      expect(people('kevan-lannister', ['episode', 60], locale)).not.toContain(
        'varys',
      )
    })
  },
)
