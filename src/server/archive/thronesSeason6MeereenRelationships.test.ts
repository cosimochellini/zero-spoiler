import { describe, expect, it } from 'vitest'

import { LOCALES } from '~/i18n/locales'
import type { Unit } from '~/test/gates'
import {
  checkHeld,
  checkPins,
  type HeldRow,
  people,
  pinnedSteps,
  type RelationshipPin,
  stageSixSteps,
} from '~/test/thronesRelationships'

// The sixth stage in Meereen and the Dothraki Sea (#1968): one step per row,
// in the unit that tells it, and the count of the other medium that orders
// its entry. `checkPins` checks each row at its pin, one count before it, and
// in the other medium; the one-medium owners get their own checks below.
// Every stage-6 entry has a row for each of up to two cards it brings in; an
// entry that only drops a card is listed in DROPPED instead. Varys's book
// side is King's Landing's (#1963), so only his show steps are listed here.
const PINS: RelationshipPin[] = [
  {
    owner: 'daenerys-targaryen',
    person: 'moro',
    unit: 'episode',
    at: 51,
    order: 344,
    words: {
      en: 'the widows of Vaes Dothrak',
      it: 'le vedove di Vaes Dothrak',
    },
  },
  {
    owner: 'daenerys-targaryen',
    person: 'tyrion-lannister',
    unit: 'episode',
    at: 51,
    order: 344,
    words: {
      en: 'with Grey Worm and Missandei',
      it: 'con Verme Grigio e Missandei',
    },
  },
  {
    owner: 'daenerys-targaryen',
    person: 'moro',
    unit: 'episode',
    at: 54,
    order: 344,
    words: {
      en: 'out of the fire unhurt',
      it: 'lei usciva illesa dalle fiamme',
    },
  },
  {
    owner: 'daenerys-targaryen',
    person: 'jorah-mormont',
    unit: 'episode',
    at: 54,
    order: 344,
    words: { en: 'to her with the Dothraki', it: 'a lei con i dothraki' },
  },
  {
    owner: 'daenerys-targaryen',
    person: 'jorah-mormont',
    unit: 'episode',
    at: 55,
    order: 344,
    words: {
      en: 'she takes the Seven Kingdoms',
      it: 'quando conquisterà i Sette Regni',
    },
  },
  {
    owner: 'daenerys-targaryen',
    person: 'daario-naharis',
    unit: 'episode',
    at: 55,
    order: 344,
    words: {
      en: 'the head of the Dothraki',
      it: 'fianco alla testa dei dothraki',
    },
  },
  {
    owner: 'daenerys-targaryen',
    person: 'drogon',
    unit: 'episode',
    at: 56,
    order: 343,
    words: {
      en: 'the whole khalasar her bloodriders',
      it: 'cavalieri di sangue l’intero khalasar',
    },
  },
  {
    owner: 'daenerys-targaryen',
    person: 'daario-naharis',
    unit: 'episode',
    at: 56,
    order: 343,
    words: {
      en: 'conqueror more than a ruler',
      it: 'una conquistatrice che una sovrana',
    },
  },
  {
    owner: 'daenerys-targaryen',
    person: 'tyrion-lannister',
    unit: 'episode',
    at: 58,
    order: 342,
    words: {
      en: 'masters’ fleet bombarding the city',
      it: 'padroni che bombarda la città',
    },
  },
  {
    owner: 'daenerys-targaryen',
    person: 'missandei',
    unit: 'episode',
    at: 58,
    order: 342,
    words: {
      en: 'while the queen was gone',
      it: 'mentre la regina era lontana',
    },
  },
  {
    owner: 'daenerys-targaryen',
    person: 'tyrion-lannister',
    unit: 'episode',
    at: 59,
    order: 342,
    words: {
      en: 'to meet the masters first',
      it: 'a incontrare prima i padroni',
    },
  },
  {
    owner: 'daenerys-targaryen',
    person: 'grazdan-mo-eraz',
    unit: 'episode',
    at: 59,
    order: 342,
    words: { en: 'Grey Worm cut his throat', it: 'gli ha tagliato la gola' },
  },
  {
    owner: 'daenerys-targaryen',
    person: 'tyrion-lannister',
    unit: 'episode',
    at: 60,
    order: 344,
    words: { en: 'the Hand of the Queen', it: 'si inginocchia davanti a lei' },
  },
  {
    owner: 'daenerys-targaryen',
    person: 'daario-naharis',
    unit: 'episode',
    at: 60,
    order: 344,
    words: {
      en: 'sees that Tyrion advised her',
      it: 'è stato Tyrion a consigliarla',
    },
  },
  {
    owner: 'daenerys-targaryen',
    person: 'barristan-selmy',
    unit: 'chapter',
    at: 274,
    order: 51,
    words: {
      en: 'herder brings are a child’s',
      it: 'pastore sono di un bambino',
    },
  },
  {
    owner: 'daenerys-targaryen',
    person: 'hizdahr-zo-loraq',
    unit: 'chapter',
    at: 274,
    order: 51,
    words: { en: 'might make her a husband', it: 'essere un marito per lei' },
  },
  {
    owner: 'daenerys-targaryen',
    person: 'quaithe',
    unit: 'chapter',
    at: 283,
    order: 52,
    words: {
      en: 'and to beware her seneschal',
      it: 'di guardarsi dal suo siniscalco',
    },
  },
  {
    owner: 'daenerys-targaryen',
    person: 'hizdahr-zo-loraq',
    unit: 'chapter',
    at: 283,
    order: 52,
    words: { en: 'promised to think on it', it: 'Lei ha promesso di pensarci' },
  },
  {
    owner: 'daenerys-targaryen',
    person: 'xaro-xhoan-daxos',
    unit: 'chapter',
    at: 288,
    order: 52,
    words: {
      en: 'sent her a bloody glove',
      it: 'ha mandato un guanto insanguinato',
    },
  },
  {
    owner: 'daenerys-targaryen',
    person: 'strong-belwas',
    unit: 'chapter',
    at: 288,
    order: 52,
    words: { en: 'envoy spat at her refusal', it: 'ha sputato al suo rifiuto' },
  },
  {
    owner: 'daenerys-targaryen',
    person: 'hizdahr-zo-loraq',
    unit: 'chapter',
    at: 295,
    order: 58,
    words: {
      en: 'she will accept his proposal',
      it: 'lei accetterà la sua proposta',
    },
  },
  {
    owner: 'daenerys-targaryen',
    person: 'daario-naharis',
    unit: 'chapter',
    at: 295,
    order: 58,
    words: {
      en: 'Daario from seeing her alone',
      it: 'più vedere Daario da sola',
    },
  },
  {
    owner: 'daenerys-targaryen',
    person: 'skahaz-mo-kandaq',
    unit: 'chapter',
    at: 302,
    order: 55,
    words: {
      en: 'not let Skahaz question Hizdahr',
      it: 'a Skahaz di interrogare Hizdahr',
    },
  },
  {
    owner: 'daenerys-targaryen',
    person: 'hizdahr-zo-loraq',
    unit: 'chapter',
    at: 302,
    order: 55,
    words: { en: 'the good of the city', it: 'per il bene della città' },
  },
  {
    owner: 'daenerys-targaryen',
    person: 'daario-naharis',
    unit: 'chapter',
    at: 308,
    order: 54,
    words: { en: 'takes Daario to her bed', it: 'porta Daario nel suo letto' },
  },
  {
    owner: 'daenerys-targaryen',
    person: 'grey-worm',
    unit: 'chapter',
    at: 308,
    order: 54,
    words: { en: 'walls and burn their dead', it: 'mura e bruciarne i morti' },
  },
  {
    owner: 'daenerys-targaryen',
    person: 'quentyn-martell',
    unit: 'chapter',
    at: 315,
    order: 56,
    words: { en: 'and will not marry him', it: 'guardia, e non lo sposa' },
  },
  {
    owner: 'daenerys-targaryen',
    person: 'hizdahr-zo-loraq',
    unit: 'chapter',
    at: 315,
    order: 56,
    words: { en: 'for the peace of Meereen', it: 'per la pace di Meereen' },
  },
  {
    owner: 'daenerys-targaryen',
    person: 'hizdahr-zo-loraq',
    unit: 'chapter',
    at: 322,
    order: 54,
    words: {
      en: 'the Yunkai’i hostages for it',
      it: 'ostaggi a Yunkai per garantirla',
    },
  },
  {
    owner: 'daenerys-targaryen',
    person: 'quentyn-martell',
    unit: 'chapter',
    at: 322,
    order: 54,
    words: { en: 'is not safe in Meereen', it: 'lui non se ne va' },
  },
  {
    owner: 'daenerys-targaryen',
    person: 'drogon',
    unit: 'chapter',
    at: 324,
    order: 58,
    words: { en: 'and flew out of Meereen', it: 'è volata via da Meereen' },
  },
  {
    owner: 'daenerys-targaryen',
    person: 'hizdahr-zo-loraq',
    unit: 'chapter',
    at: 324,
    order: 58,
    words: {
      en: 'spearmen to kill the dragon',
      it: 'lancieri di uccidere il drago',
    },
  },
  {
    owner: 'daenerys-targaryen',
    person: 'drogon',
    unit: 'chapter',
    at: 343,
    order: 56,
    words: {
      en: 'fifty riders finds her there',
      it: 'un khal con cinquanta cavalieri',
    },
  },
  {
    owner: 'daenerys-targaryen',
    person: 'quaithe',
    unit: 'chapter',
    at: 343,
    order: 56,
    words: { en: 'to remember who she is', it: 'dice di ricordare chi è' },
  },
  {
    owner: 'jorah-mormont',
    person: 'daario-naharis',
    unit: 'episode',
    at: 51,
    order: 344,
    words: {
      en: 'hides his greyscale from Daario',
      it: 'a Daario il morbo grigio',
    },
  },
  {
    owner: 'jorah-mormont',
    person: 'daenerys-targaryen',
    unit: 'episode',
    at: 51,
    order: 344,
    words: { en: 'a khalasar has taken her', it: 'che l’ha presa un khalasar' },
  },
  {
    owner: 'jorah-mormont',
    person: 'daenerys-targaryen',
    unit: 'episode',
    at: 54,
    order: 344,
    words: { en: 'to her with the Dothraki', it: 'a lei con i dothraki' },
  },
  {
    owner: 'jorah-mormont',
    person: 'daario-naharis',
    unit: 'episode',
    at: 54,
    order: 344,
    words: {
      en: 'the dagger he kept hidden',
      it: 'pugnale che aveva tenuto nascosto',
    },
  },
  {
    owner: 'jorah-mormont',
    person: 'daenerys-targaryen',
    unit: 'episode',
    at: 55,
    order: 344,
    words: {
      en: 'she takes the Seven Kingdoms',
      it: 'quando conquisterà i Sette Regni',
    },
  },
  {
    owner: 'jorah-mormont',
    person: 'daario-naharis',
    unit: 'episode',
    at: 55,
    order: 344,
    words: {
      en: 'left for Meereen with her',
      it: 'ripartito verso Meereen con lei',
    },
  },
  {
    owner: 'tyrion-lannister',
    person: 'varys',
    unit: 'episode',
    at: 51,
    order: 344,
    words: {
      en: 'ships in the harbour burning',
      it: 'fiamme le navi del porto',
    },
  },
  {
    owner: 'tyrion-lannister',
    person: 'daenerys-targaryen',
    unit: 'episode',
    at: 51,
    order: 344,
    words: {
      en: 'with Grey Worm and Missandei',
      it: 'con Verme Grigio e Missandei',
    },
  },
  {
    owner: 'tyrion-lannister',
    person: 'rhaegal',
    unit: 'episode',
    at: 52,
    order: 277,
    words: {
      en: 'freed both from their collars',
      it: 'ha liberati entrambi dai collari',
    },
  },
  {
    owner: 'tyrion-lannister',
    person: 'viserion',
    unit: 'episode',
    at: 52,
    order: 277,
    words: {
      en: 'freed both from their collars',
      it: 'ha liberati entrambi dai collari',
    },
  },
  {
    owner: 'tyrion-lannister',
    person: 'varys',
    unit: 'episode',
    at: 53,
    order: 344,
    words: {
      en: 'word through Varys’s little birds',
      it: 'padroni tramite gli uccelletti dell’eunuco',
    },
  },
  {
    owner: 'tyrion-lannister',
    person: 'grey-worm',
    unit: 'episode',
    at: 53,
    order: 344,
    words: {
      en: 'wants to attack their cities',
      it: 'vuole attaccare le loro città',
    },
  },
  {
    owner: 'tyrion-lannister',
    person: 'grazdan-mo-eraz',
    unit: 'episode',
    at: 54,
    order: 322,
    words: {
      en: 'the Sons of the Harpy',
      it: 'di finanziare i Figli dell’Arpia',
    },
  },
  {
    owner: 'tyrion-lannister',
    person: 'grey-worm',
    unit: 'episode',
    at: 54,
    order: 322,
    words: {
      en: 'never leave Meereen in peace',
      it: 'lasceranno mai in pace Meereen',
    },
  },
  {
    owner: 'tyrion-lannister',
    person: 'varys',
    unit: 'episode',
    at: 55,
    order: 299,
    words: { en: 'the man who gelded him', it: 'dell’uomo che lo ha castrato' },
  },
  {
    owner: 'tyrion-lannister',
    person: 'daenerys-targaryen',
    unit: 'episode',
    at: 58,
    order: 342,
    words: {
      en: 'to the pyramid on Drogon',
      it: 'piramide in groppa a Drogon',
    },
  },
  {
    owner: 'tyrion-lannister',
    person: 'varys',
    unit: 'episode',
    at: 58,
    order: 342,
    words: {
      en: 'from Tyrion before the docks',
      it: 'da Tyrion prima del porto',
    },
  },
  {
    owner: 'tyrion-lannister',
    person: 'daenerys-targaryen',
    unit: 'episode',
    at: 59,
    order: 342,
    words: {
      en: 'rides Drogon against their fleet',
      it: 'Drogon contro la loro flotta',
    },
  },
  {
    owner: 'tyrion-lannister',
    person: 'grazdan-mo-eraz',
    unit: 'episode',
    at: 59,
    order: 342,
    words: {
      en: 'Worm killed the two instead',
      it: 'ha ucciso invece loro due',
    },
  },
  {
    owner: 'tyrion-lannister',
    person: 'daenerys-targaryen',
    unit: 'episode',
    at: 60,
    order: 344,
    words: { en: 'with Tyrion at her side', it: 'con Tyrion al suo fianco' },
  },
  {
    owner: 'tyrion-lannister',
    person: 'daario-naharis',
    unit: 'episode',
    at: 60,
    order: 344,
    words: {
      en: 'queen to leave Daario behind',
      it: 'alla regina di lasciarlo indietro',
    },
  },
  {
    owner: 'varys',
    person: 'tyrion-lannister',
    unit: 'episode',
    at: 51,
    order: 344,
    words: {
      en: 'ships in the harbour burning',
      it: 'fiamme le navi del porto',
    },
  },
  {
    owner: 'varys',
    person: 'daenerys-targaryen',
    unit: 'episode',
    at: 51,
    order: 344,
    words: {
      en: 'Drogon before Varys reached Meereen',
      it: 'che Varys arrivasse a Meereen',
    },
  },
  {
    owner: 'varys',
    person: 'tyrion-lannister',
    unit: 'episode',
    at: 52,
    order: 277,
    words: {
      en: 'watches him set them free',
      it: 'incatenati e lo guarda liberarli',
    },
  },
  {
    owner: 'varys',
    person: 'grey-worm',
    unit: 'episode',
    at: 52,
    order: 277,
    words: {
      en: 'ones who burned the ships',
      it: 'chi aveva bruciato le navi',
    },
  },
  {
    owner: 'varys',
    person: 'tyrion-lannister',
    unit: 'episode',
    at: 53,
    order: 344,
    words: {
      en: 'word through the little birds',
      it: 'ai padroni tramite gli uccelletti',
    },
  },
  {
    owner: 'varys',
    person: 'tyrion-lannister',
    unit: 'episode',
    at: 55,
    order: 299,
    words: { en: 'the man who gelded him', it: 'dell’uomo che lo ha castrato' },
  },
  {
    owner: 'varys',
    person: 'tyrion-lannister',
    unit: 'episode',
    at: 58,
    order: 342,
    words: {
      en: 'from Tyrion before the docks',
      it: 'da Tyrion prima del porto',
    },
  },
  {
    owner: 'varys',
    person: 'daenerys-targaryen',
    unit: 'episode',
    at: 60,
    order: 344,
    words: {
      en: 'her fleet sails for Westeros',
      it: 'sua flotta salpa per Westeros',
    },
  },
  {
    owner: 'varys',
    person: 'tyrion-lannister',
    unit: 'episode',
    at: 60,
    order: 344,
    words: {
      en: 'flagship as the fleet sails',
      it: 'ammiraglia mentre la flotta salpa',
    },
  },
  {
    owner: 'barristan-selmy',
    person: 'daenerys-targaryen',
    unit: 'chapter',
    at: 274,
    order: 51,
    words: {
      en: 'her that more will die',
      it: 'avverte che ne moriranno altri',
    },
  },
  {
    owner: 'barristan-selmy',
    person: 'daenerys-targaryen',
    unit: 'chapter',
    at: 322,
    order: 54,
    words: {
      en: 'a message to their captain',
      it: 'messaggio per il loro capitano',
    },
  },
  {
    owner: 'barristan-selmy',
    person: 'hizdahr-zo-loraq',
    unit: 'chapter',
    at: 322,
    order: 54,
    words: {
      en: 'sealed and hostages are exchanged',
      it: 'ci si scambiano gli ostaggi',
    },
  },
  {
    owner: 'barristan-selmy',
    person: 'daenerys-targaryen',
    unit: 'chapter',
    at: 327,
    order: 58,
    words: { en: 'city fear she is dead', it: 'città temono che sia morta' },
  },
  {
    owner: 'barristan-selmy',
    person: 'skahaz-mo-kandaq',
    unit: 'chapter',
    at: 327,
    order: 58,
    words: {
      en: 'Hizdahr’s guilt can be proven',
      it: 'colpa di Hizdahr sarà provata',
    },
  },
  {
    owner: 'barristan-selmy',
    person: 'quentyn-martell',
    unit: 'chapter',
    at: 331,
    order: 59,
    words: {
      en: 'offered to pay Quentyn’s passage',
      it: 'offerto di pagargli il viaggio',
    },
  },
  {
    owner: 'barristan-selmy',
    person: 'hizdahr-zo-loraq',
    unit: 'chapter',
    at: 331,
    order: 59,
    words: {
      en: 'nothing, and Barristan suspects him',
      it: 'e Barristan sospetta di lui',
    },
  },
  {
    owner: 'barristan-selmy',
    person: 'hizdahr-zo-loraq',
    unit: 'chapter',
    at: 339,
    order: 60,
    words: {
      en: 'cell until the queen returns',
      it: 'fino al ritorno della regina',
    },
  },
  {
    owner: 'barristan-selmy',
    person: 'skahaz-mo-kandaq',
    unit: 'chapter',
    at: 339,
    order: 60,
    words: {
      en: 'children Meereen holds in return',
      it: 'a sua volta in ostaggio',
    },
  },
  {
    owner: 'barristan-selmy',
    person: 'daenerys-targaryen',
    unit: 'chapter',
    at: 342,
    order: 58,
    words: { en: 'to believe she is alive', it: 'a credere che sia viva' },
  },
  {
    owner: 'barristan-selmy',
    person: 'quentyn-martell',
    unit: 'chapter',
    at: 342,
    order: 58,
    words: {
      en: 'Quentyn’s bones home to Dorne',
      it: 'rimandarne le ossa a Dorne',
    },
  },
  {
    owner: 'jhogo',
    person: 'daenerys-targaryen',
    unit: 'chapter',
    at: 322,
    order: 54,
    words: {
      en: 'hostages for her husband’s peace',
      it: 'per la pace del marito',
    },
  },
  {
    owner: 'irri',
    person: 'daenerys-targaryen',
    unit: 'chapter',
    at: 324,
    order: 58,
    words: {
      en: 'city from the great pit',
      it: 'dalla città, dalla grande fossa',
    },
  },
  {
    owner: 'jhiqui',
    person: 'daenerys-targaryen',
    unit: 'chapter',
    at: 324,
    order: 58,
    words: {
      en: 'city from the great pit',
      it: 'dalla città, dalla grande fossa',
    },
  },
  {
    owner: 'aggo',
    person: 'daenerys-targaryen',
    unit: 'chapter',
    at: 324,
    order: 58,
    words: {
      en: 'city from the great pit',
      it: 'dalla città, dalla grande fossa',
    },
  },
  {
    owner: 'rakharo',
    person: 'daenerys-targaryen',
    unit: 'chapter',
    at: 324,
    order: 58,
    words: {
      en: 'city from the great pit',
      it: 'dalla città, dalla grande fossa',
    },
  },
  {
    owner: 'theon-greyjoy',
    person: 'asha-greyjoy',
    unit: 'episode',
    at: 57,
    order: 328,
    words: {
      en: 'win Daenerys before Euron does',
      it: 'conquistare Daenerys prima di Euron',
    },
  },
  {
    owner: 'theon-greyjoy',
    person: 'euron-greyjoy',
    unit: 'episode',
    at: 57,
    order: 328,
    words: { en: 'to kill Theon and Yara', it: 'vuole uccidere Theon e Yara' },
  },
  {
    owner: 'theon-greyjoy',
    person: 'daenerys-targaryen',
    unit: 'episode',
    at: 59,
    order: 342,
    words: {
      en: 'give up raiding and reaving',
      it: 'smetteranno di razziare e saccheggiare',
    },
  },
  {
    owner: 'theon-greyjoy',
    person: 'tyrion-lannister',
    unit: 'episode',
    at: 59,
    order: 342,
    words: { en: 'he has paid for them', it: 'Theon dice di averli pagati' },
  },
  {
    owner: 'drogon',
    person: 'daenerys-targaryen',
    unit: 'episode',
    at: 51,
    order: 344,
    words: {
      en: 'away, a khalasar took her',
      it: 'lontano, un khalasar l’ha presa',
    },
  },
  {
    owner: 'drogon',
    person: 'rhaegal',
    unit: 'episode',
    at: 51,
    order: 344,
    words: {
      en: 'behind under the pyramid of',
      it: 'lasciato sotto la piramide di',
    },
  },
  {
    owner: 'drogon',
    person: 'daenerys-targaryen',
    unit: 'episode',
    at: 56,
    order: 343,
    words: { en: 'cross the sea with her', it: 'attraversare il mare con lei' },
  },
  {
    owner: 'drogon',
    person: 'daenerys-targaryen',
    unit: 'episode',
    at: 59,
    order: 342,
    words: { en: 'and the masters gave up', it: 'i padroni si sono arresi' },
  },
  {
    owner: 'drogon',
    person: 'rhaegal',
    unit: 'episode',
    at: 59,
    order: 342,
    words: {
      en: 'Drogon against the masters’ fleet',
      it: 'contro la flotta dei padroni',
    },
  },
  {
    owner: 'drogon',
    person: 'daenerys-targaryen',
    unit: 'episode',
    at: 60,
    order: 344,
    words: { en: 'armies and her three dragons', it: 'e i suoi tre draghi' },
  },
  {
    owner: 'drogon',
    person: 'daenerys-targaryen',
    unit: 'chapter',
    at: 283,
    order: 52,
    words: {
      en: 'north over the Dothraki Sea',
      it: 'a nord, sul Mare Dothraki',
    },
  },
  {
    owner: 'drogon',
    person: 'rhaegal',
    unit: 'chapter',
    at: 283,
    order: 52,
    words: {
      en: 'a pit beneath the pyramid',
      it: 'una fossa sotto la piramide',
    },
  },
  {
    owner: 'drogon',
    person: 'daenerys-targaryen',
    unit: 'chapter',
    at: 324,
    order: 58,
    words: { en: 'him out of the city', it: 'via con lui dalla città' },
  },
  {
    owner: 'drogon',
    person: 'rhaegal',
    unit: 'chapter',
    at: 340,
    order: 52,
    words: { en: 'and is loose over Meereen', it: 'ed è libero sopra Meereen' },
  },
  {
    owner: 'drogon',
    person: 'viserion',
    unit: 'chapter',
    at: 340,
    order: 52,
    words: { en: 'and is loose over Meereen', it: 'ed è libero sopra Meereen' },
  },
  {
    owner: 'drogon',
    person: 'daenerys-targaryen',
    unit: 'chapter',
    at: 343,
    order: 56,
    words: {
      en: 'with fifty riders finds them',
      it: 'con cinquanta cavalieri li trova',
    },
  },
  {
    owner: 'rhaegal',
    person: 'daenerys-targaryen',
    unit: 'episode',
    at: 52,
    order: 277,
    words: {
      en: 'carried her out of Meereen',
      it: 'l’ha portata via da Meereen',
    },
  },
  {
    owner: 'rhaegal',
    person: 'tyrion-lannister',
    unit: 'episode',
    at: 52,
    order: 277,
    words: { en: 'and took off their collars', it: 'ha tolto loro i collari' },
  },
  {
    owner: 'rhaegal',
    person: 'daenerys-targaryen',
    unit: 'episode',
    at: 59,
    order: 342,
    words: {
      en: 'them against the masters’ fleet',
      it: 'contro la flotta dei padroni',
    },
  },
  {
    owner: 'rhaegal',
    person: 'drogon',
    unit: 'episode',
    at: 59,
    order: 342,
    words: {
      en: 'and burned the masters’ ships',
      it: 'bruciato le navi dei padroni',
    },
  },
  {
    owner: 'rhaegal',
    person: 'daenerys-targaryen',
    unit: 'episode',
    at: 60,
    order: 344,
    words: { en: 'three dragons flying above it', it: 'in volo sopra le navi' },
  },
  {
    owner: 'rhaegal',
    person: 'daenerys-targaryen',
    unit: 'chapter',
    at: 283,
    order: 52,
    words: {
      en: 'dragon killed a little girl',
      it: 'drago ha ucciso una bambina',
    },
  },
  {
    owner: 'rhaegal',
    person: 'drogon',
    unit: 'chapter',
    at: 283,
    order: 52,
    words: {
      en: 'north over the Dothraki Sea',
      it: 'a nord, sul Mare Dothraki',
    },
  },
  {
    owner: 'rhaegal',
    person: 'daenerys-targaryen',
    unit: 'chapter',
    at: 322,
    order: 54,
    words: {
      en: 'to see Rhaegal and Viserion',
      it: 'a vedere Rhaegal e Viserion',
    },
  },
  {
    owner: 'rhaegal',
    person: 'quentyn-martell',
    unit: 'chapter',
    at: 322,
    order: 54,
    words: { en: 'pit to see the dragons', it: 'fossa a vedere i draghi' },
  },
  {
    owner: 'rhaegal',
    person: 'daenerys-targaryen',
    unit: 'chapter',
    at: 340,
    order: 52,
    words: { en: 'out of Meereen on Drogon', it: 'via da Meereen su Drogon' },
  },
  {
    owner: 'rhaegal',
    person: 'quentyn-martell',
    unit: 'chapter',
    at: 340,
    order: 52,
    words: { en: 'Rhaegal set Quentyn on fire', it: 'ha dato fuoco a Quentyn' },
  },
  {
    owner: 'viserion',
    person: 'daenerys-targaryen',
    unit: 'episode',
    at: 52,
    order: 277,
    words: {
      en: 'carried her out of Meereen',
      it: 'l’ha portata via da Meereen',
    },
  },
  {
    owner: 'viserion',
    person: 'tyrion-lannister',
    unit: 'episode',
    at: 52,
    order: 277,
    words: { en: 'and took off their collars', it: 'ha tolto loro i collari' },
  },
  {
    owner: 'viserion',
    person: 'daenerys-targaryen',
    unit: 'episode',
    at: 59,
    order: 342,
    words: {
      en: 'them against the masters’ fleet',
      it: 'contro la flotta dei padroni',
    },
  },
  {
    owner: 'viserion',
    person: 'drogon',
    unit: 'episode',
    at: 59,
    order: 342,
    words: {
      en: 'and burned the masters’ ships',
      it: 'bruciato le navi dei padroni',
    },
  },
  {
    owner: 'viserion',
    person: 'daenerys-targaryen',
    unit: 'episode',
    at: 60,
    order: 344,
    words: { en: 'three dragons flying above it', it: 'in volo sopra le navi' },
  },
  {
    owner: 'viserion',
    person: 'daenerys-targaryen',
    unit: 'chapter',
    at: 283,
    order: 52,
    words: {
      en: 'dragon killed a little girl',
      it: 'drago ha ucciso una bambina',
    },
  },
  {
    owner: 'viserion',
    person: 'drogon',
    unit: 'chapter',
    at: 283,
    order: 52,
    words: {
      en: 'north over the Dothraki Sea',
      it: 'a nord, sul Mare Dothraki',
    },
  },
  {
    owner: 'viserion',
    person: 'daenerys-targaryen',
    unit: 'chapter',
    at: 322,
    order: 54,
    words: {
      en: 'to see Viserion and Rhaegal',
      it: 'a vedere Viserion e Rhaegal',
    },
  },
  {
    owner: 'viserion',
    person: 'quentyn-martell',
    unit: 'chapter',
    at: 322,
    order: 54,
    words: { en: 'pit to see the dragons', it: 'fossa a vedere i draghi' },
  },
  {
    owner: 'viserion',
    person: 'daenerys-targaryen',
    unit: 'chapter',
    at: 340,
    order: 52,
    words: { en: 'out of Meereen on Drogon', it: 'via da Meereen su Drogon' },
  },
  {
    owner: 'viserion',
    person: 'quentyn-martell',
    unit: 'chapter',
    at: 340,
    order: 52,
    words: { en: 'Rhaegal set Quentyn on fire', it: 'ha dato fuoco a Quentyn' },
  },
  {
    owner: 'asha-greyjoy',
    person: 'theon-greyjoy',
    unit: 'episode',
    at: 57,
    order: 328,
    words: {
      en: 'aside because she needs him',
      it: 'perché ha bisogno di lui',
    },
  },
  {
    owner: 'asha-greyjoy',
    person: 'euron-greyjoy',
    unit: 'episode',
    at: 57,
    order: 328,
    words: {
      en: 'fled the islands before Euron could kill them',
      it: 'fuggiti dalle isole prima che Euron potesse ucciderli',
    },
  },
  {
    owner: 'asha-greyjoy',
    person: 'daenerys-targaryen',
    unit: 'episode',
    at: 59,
    order: 342,
    words: {
      en: 'two women sealed the pact',
      it: 'donne hanno stretto il patto',
    },
  },
  {
    owner: 'asha-greyjoy',
    person: 'theon-greyjoy',
    unit: 'episode',
    at: 59,
    order: 342,
    words: {
      en: 'should rule the Iron Islands',
      it: 'di Ferro deve essere Yara',
    },
  },
  {
    owner: 'victarion-greyjoy',
    person: 'daenerys-targaryen',
    unit: 'chapter',
    at: 328,
    order: 57,
    words: {
      en: 'himself, and makes for Meereen',
      it: 'e fa rotta su Meereen',
    },
  },
  {
    owner: 'victarion-greyjoy',
    person: 'moqorro',
    unit: 'chapter',
    at: 328,
    order: 57,
    words: {
      en: 'had the fleet’s maester killed',
      it: 'uccidere il maestro della flotta',
    },
  },
  {
    owner: 'victarion-greyjoy',
    person: 'moqorro',
    unit: 'chapter',
    at: 335,
    order: 59,
    words: {
      en: 'come to the horn’s master',
      it: 'andranno dal padrone del corno',
    },
  },
  {
    owner: 'victarion-greyjoy',
    person: 'euron-greyjoy',
    unit: 'chapter',
    at: 335,
    order: 59,
    words: { en: 'gave Victarion a dragon horn', it: 'un corno per i draghi' },
  },
  {
    owner: 'strong-belwas',
    person: 'daenerys-targaryen',
    unit: 'chapter',
    at: 324,
    order: 58,
    words: {
      en: 'of Meereen on Drogon’s back',
      it: 'Meereen in groppa a Drogon',
    },
  },
  {
    owner: 'strong-belwas',
    person: 'hizdahr-zo-loraq',
    unit: 'chapter',
    at: 324,
    order: 58,
    words: { en: 'them instead and fell sick', it: 'che si è sentito male' },
  },
  {
    owner: 'xaro-xhoan-daxos',
    person: 'daenerys-targaryen',
    unit: 'chapter',
    at: 288,
    order: 52,
    words: {
      en: 'sent her a bloody glove',
      it: 'ha mandato un guanto insanguinato',
    },
  },
  {
    owner: 'quaithe',
    person: 'daenerys-targaryen',
    unit: 'chapter',
    at: 283,
    order: 52,
    words: { en: 'to trust none of them', it: 'fidarsi di nessuno di loro' },
  },
  {
    owner: 'quaithe',
    person: 'daenerys-targaryen',
    unit: 'chapter',
    at: 324,
    order: 58,
    words: { en: 'of the city on Drogon', it: 'via dalla città su Drogon' },
  },
  {
    owner: 'daario-naharis',
    person: 'daenerys-targaryen',
    unit: 'episode',
    at: 51,
    order: 344,
    words: {
      en: 'where a khalasar took her',
      it: 'dove l’ha presa un khalasar',
    },
  },
  {
    owner: 'daario-naharis',
    person: 'jorah-mormont',
    unit: 'episode',
    at: 51,
    order: 344,
    words: { en: 'admit that he loves her', it: 'a Jorah che la ama' },
  },
  {
    owner: 'daario-naharis',
    person: 'daenerys-targaryen',
    unit: 'episode',
    at: 54,
    order: 344,
    words: { en: 'out of the fire unhurt', it: 'è uscita illesa dal fuoco' },
  },
  {
    owner: 'daario-naharis',
    person: 'jorah-mormont',
    unit: 'episode',
    at: 54,
    order: 344,
    words: {
      en: 'rider with a hidden dagger',
      it: 'dothraki con un pugnale nascosto',
    },
  },
  {
    owner: 'daario-naharis',
    person: 'jorah-mormont',
    unit: 'episode',
    at: 55,
    order: 344,
    words: { en: 'command to find a cure', it: 'regina a cercare una cura' },
  },
  {
    owner: 'daario-naharis',
    person: 'daenerys-targaryen',
    unit: 'episode',
    at: 56,
    order: 343,
    words: {
      en: 'conqueror more than a ruler',
      it: 'una conquistatrice che una regnante',
    },
  },
  {
    owner: 'daario-naharis',
    person: 'daenerys-targaryen',
    unit: 'episode',
    at: 60,
    order: 344,
    words: {
      en: 'sees that Tyrion advised her',
      it: 'è stato Tyrion a consigliarla',
    },
  },
  {
    owner: 'daario-naharis',
    person: 'tyrion-lannister',
    unit: 'episode',
    at: 60,
    order: 344,
    words: {
      en: 'her to leave Daario behind',
      it: 'di lasciare Daario a Meereen',
    },
  },
  {
    owner: 'daario-naharis',
    person: 'daenerys-targaryen',
    unit: 'chapter',
    at: 295,
    order: 58,
    words: { en: 'will not see Daario alone', it: 'non vuole vederlo da sola' },
  },
  {
    owner: 'daario-naharis',
    person: 'daenerys-targaryen',
    unit: 'chapter',
    at: 308,
    order: 54,
    words: {
      en: 'who left Yunkai for him',
      it: 'avevano lasciato Yunkai per lui',
    },
  },
  {
    owner: 'daario-naharis',
    person: 'daenerys-targaryen',
    unit: 'chapter',
    at: 315,
    order: 56,
    words: {
      en: 'instead, knowing she would not',
      it: 'che non lo avrebbe fatto',
    },
  },
  {
    owner: 'daario-naharis',
    person: 'quentyn-martell',
    unit: 'chapter',
    at: 315,
    order: 56,
    words: { en: 'is a prince of Dorne', it: 'è un principe di Dorne' },
  },
  {
    owner: 'daario-naharis',
    person: 'daenerys-targaryen',
    unit: 'chapter',
    at: 322,
    order: 54,
    words: { en: 'a hostage for the peace', it: 'come ostaggio per la pace' },
  },
  {
    owner: 'grey-worm',
    person: 'tyrion-lannister',
    unit: 'episode',
    at: 52,
    order: 277,
    words: {
      en: 'chained dragons alone and freed them',
      it: 'incatenati e li ha liberati',
    },
  },
  {
    owner: 'grey-worm',
    person: 'missandei',
    unit: 'episode',
    at: 52,
    order: 277,
    words: { en: 'while the queen is gone', it: 'mentre la regina è lontana' },
  },
  {
    owner: 'grey-worm',
    person: 'tyrion-lannister',
    unit: 'episode',
    at: 54,
    order: 322,
    words: {
      en: 'backed Tyrion before the freedmen',
      it: 'sostenuto Tyrion davanti ai liberti',
    },
  },
  {
    owner: 'grey-worm',
    person: 'grazdan-mo-eraz',
    unit: 'episode',
    at: 54,
    order: 322,
    words: { en: 'leave the city in peace', it: 'mai in pace la città' },
  },
  {
    owner: 'grey-worm',
    person: 'daenerys-targaryen',
    unit: 'episode',
    at: 58,
    order: 342,
    words: {
      en: 'masters’ fleet bombards the city',
      it: 'dei padroni bombarda la città',
    },
  },
  {
    owner: 'grey-worm',
    person: 'tyrion-lannister',
    unit: 'episode',
    at: 58,
    order: 342,
    words: {
      en: 'admitted his diplomacy had failed',
      it: 'la sua diplomazia era fallita',
    },
  },
  {
    owner: 'grey-worm',
    person: 'daenerys-targaryen',
    unit: 'episode',
    at: 59,
    order: 342,
    words: { en: 'of two of the masters', it: 'gola a due dei padroni' },
  },
  {
    owner: 'grey-worm',
    person: 'grazdan-mo-eraz',
    unit: 'episode',
    at: 59,
    order: 342,
    words: { en: 'Grey Worm cut his throat', it: 'gli ha tagliato la gola' },
  },
  {
    owner: 'grey-worm',
    person: 'daenerys-targaryen',
    unit: 'episode',
    at: 60,
    order: 344,
    words: {
      en: 'Grey Worm and the Unsullied',
      it: 'Verme Grigio e gli Immacolati',
    },
  },
  {
    owner: 'grey-worm',
    person: 'tyrion-lannister',
    unit: 'episode',
    at: 60,
    order: 344,
    words: {
      en: 'she has named her Hand',
      it: 'ha nominato suo Primo Cavaliere',
    },
  },
  {
    owner: 'grey-worm',
    person: 'daenerys-targaryen',
    unit: 'chapter',
    at: 302,
    order: 55,
    words: {
      en: 'survivors are fleeing toward Meereen',
      it: 'superstiti malati fuggono verso Meereen',
    },
  },
  {
    owner: 'grey-worm',
    person: 'daenerys-targaryen',
    unit: 'chapter',
    at: 308,
    order: 54,
    words: { en: 'walls and burn their dead', it: 'e a bruciarne i morti' },
  },
  {
    owner: 'grey-worm',
    person: 'daenerys-targaryen',
    unit: 'chapter',
    at: 342,
    order: 58,
    words: { en: 'great pit on Drogon’s back', it: 'fossa in groppa a Drogon' },
  },
  {
    owner: 'grey-worm',
    person: 'barristan-selmy',
    unit: 'chapter',
    at: 342,
    order: 58,
    words: {
      en: 'plans battle against the Yunkai’i',
      it: 'prepara la battaglia contro Yunkai',
    },
  },
  {
    owner: 'missandei',
    person: 'tyrion-lannister',
    unit: 'episode',
    at: 52,
    order: 277,
    words: {
      en: 'chained dragons alone and freed them',
      it: 'incatenati e li ha liberati',
    },
  },
  {
    owner: 'missandei',
    person: 'grey-worm',
    unit: 'episode',
    at: 52,
    order: 277,
    words: { en: 'while the queen is gone', it: 'mentre la regina è lontana' },
  },
  {
    owner: 'missandei',
    person: 'tyrion-lannister',
    unit: 'episode',
    at: 54,
    order: 322,
    words: {
      en: 'his offer before the freedmen',
      it: 'di Tyrion davanti ai liberti',
    },
  },
  {
    owner: 'missandei',
    person: 'grazdan-mo-eraz',
    unit: 'episode',
    at: 54,
    order: 322,
    words: { en: 'the masters will use him', it: 'che i padroni lo useranno' },
  },
  {
    owner: 'missandei',
    person: 'daenerys-targaryen',
    unit: 'episode',
    at: 58,
    order: 342,
    words: {
      en: 'masters’ fleet bombards the city',
      it: 'dei padroni bombarda la città',
    },
  },
  {
    owner: 'missandei',
    person: 'tyrion-lannister',
    unit: 'episode',
    at: 58,
    order: 342,
    words: {
      en: 'admitted his diplomacy had failed',
      it: 'la sua diplomazia era fallita',
    },
  },
  {
    owner: 'grey-worm',
    person: 'daenerys-targaryen',
    unit: 'episode',
    at: 59,
    order: 342,
    words: {
      en: 'she burned some of their ships',
      it: 'lei ha bruciato alcune delle loro navi',
    },
  },
  {
    owner: 'missandei',
    person: 'daenerys-targaryen',
    unit: 'episode',
    at: 59,
    order: 342,
    words: {
      en: 'the queen burned some of their ships',
      it: 'ha bruciato alcune delle loro navi',
    },
  },
  {
    owner: 'missandei',
    person: 'grazdan-mo-eraz',
    unit: 'episode',
    at: 59,
    order: 342,
    words: { en: 'Grey Worm cut his throat', it: 'gli ha tagliato la gola' },
  },
  {
    owner: 'missandei',
    person: 'daenerys-targaryen',
    unit: 'episode',
    at: 60,
    order: 344,
    words: {
      en: 'the fleet sails for Westeros',
      it: 'la flotta salpa per Westeros',
    },
  },
  {
    owner: 'missandei',
    person: 'tyrion-lannister',
    unit: 'episode',
    at: 60,
    order: 344,
    words: {
      en: 'queen has named her Hand',
      it: 'ha nominato suo Primo Cavaliere',
    },
  },
  {
    owner: 'missandei',
    person: 'daenerys-targaryen',
    unit: 'chapter',
    at: 283,
    order: 52,
    words: { en: 'feels safer with the queen', it: 'al sicuro con la regina' },
  },
  {
    owner: 'missandei',
    person: 'daenerys-targaryen',
    unit: 'chapter',
    at: 322,
    order: 54,
    words: {
      en: 'feast with talk of Naath',
      it: 'la pace parlandole di Naath',
    },
  },
  {
    owner: 'missandei',
    person: 'daenerys-targaryen',
    unit: 'chapter',
    at: 327,
    order: 58,
    words: {
      en: 'would not leave them behind',
      it: 'la regina non li abbandonerebbe',
    },
  },
  {
    owner: 'missandei',
    person: 'barristan-selmy',
    unit: 'chapter',
    at: 327,
    order: 58,
    words: {
      en: 'request for a secret meeting',
      it: 'Skahaz di un incontro segreto',
    },
  },
  {
    owner: 'missandei',
    person: 'barristan-selmy',
    unit: 'chapter',
    at: 342,
    order: 58,
    words: {
      en: 'Barristan tend the dying Quentyn',
      it: 'Barristan a curare Quentyn morente',
    },
  },
  {
    owner: 'missandei',
    person: 'quentyn-martell',
    unit: 'chapter',
    at: 342,
    order: 58,
    words: { en: 'days he took to die', it: 'ci ha messo a morire' },
  },
  {
    owner: 'grazdan-mo-eraz',
    person: 'tyrion-lannister',
    unit: 'episode',
    at: 54,
    order: 322,
    words: {
      en: 'the Sons of the Harpy',
      it: 'di finanziare i Figli dell’Arpia',
    },
  },
  {
    owner: 'grazdan-mo-eraz',
    person: 'daenerys-targaryen',
    unit: 'episode',
    at: 54,
    order: 322,
    words: { en: 'her dragons drove him off', it: 'di lei lo hanno scacciato' },
  },
  {
    owner: 'grazdan-mo-eraz',
    person: 'daenerys-targaryen',
    unit: 'episode',
    at: 59,
    order: 342,
    words: { en: 'Grey Worm cut his throat', it: 'gli ha tagliato la gola' },
  },
  {
    owner: 'grazdan-mo-eraz',
    person: 'grey-worm',
    unit: 'episode',
    at: 59,
    order: 342,
    words: { en: 'Grey Worm cut his throat', it: 'gli ha tagliato la gola' },
  },
  {
    owner: 'hizdahr-zo-loraq',
    person: 'daenerys-targaryen',
    unit: 'chapter',
    at: 274,
    order: 51,
    words: {
      en: 'to reopen the fighting pits',
      it: 'riaprire le fosse da combattimento',
    },
  },
  {
    owner: 'hizdahr-zo-loraq',
    person: 'daenerys-targaryen',
    unit: 'chapter',
    at: 283,
    order: 52,
    words: { en: 'promised to think on it', it: 'lei ha promesso di pensarci' },
  },
  {
    owner: 'hizdahr-zo-loraq',
    person: 'daenerys-targaryen',
    unit: 'chapter',
    at: 295,
    order: 58,
    words: {
      en: 'peace, she will accept him',
      it: 'di pace, lei lo accetterà',
    },
  },
  {
    owner: 'hizdahr-zo-loraq',
    person: 'skahaz-mo-kandaq',
    unit: 'chapter',
    at: 295,
    order: 58,
    words: {
      en: 'have Hizdahr confessing to anything',
      it: 'confessare qualunque cosa a Hizdahr',
    },
  },
  {
    owner: 'hizdahr-zo-loraq',
    person: 'daenerys-targaryen',
    unit: 'chapter',
    at: 308,
    order: 54,
    words: {
      en: 'to go on trading slaves',
      it: 'di continuare a commerciare schiavi',
    },
  },
  {
    owner: 'hizdahr-zo-loraq',
    person: 'daenerys-targaryen',
    unit: 'chapter',
    at: 315,
    order: 56,
    words: {
      en: 'The marriage made Hizdahr king',
      it: 'fatto di Hizdahr un re',
    },
  },
  {
    owner: 'hizdahr-zo-loraq',
    person: 'daenerys-targaryen',
    unit: 'chapter',
    at: 322,
    order: 54,
    words: {
      en: 'she gave hostages for it',
      it: 'consegnato degli ostaggi per garantirla',
    },
  },
  {
    owner: 'hizdahr-zo-loraq',
    person: 'skahaz-mo-kandaq',
    unit: 'chapter',
    at: 322,
    order: 54,
    words: {
      en: 'to a cousin of Hizdahr’s',
      it: 'comando a un proprio cugino',
    },
  },
  {
    owner: 'hizdahr-zo-loraq',
    person: 'daenerys-targaryen',
    unit: 'chapter',
    at: 324,
    order: 58,
    words: { en: 'dragon’s back and flew away', it: 'drago ed è volata via' },
  },
  {
    owner: 'hizdahr-zo-loraq',
    person: 'drogon',
    unit: 'chapter',
    at: 324,
    order: 58,
    words: {
      en: 'the spearmen to kill Drogon',
      it: 'ai lancieri di uccidere Drogon',
    },
  },
  {
    owner: 'hizdahr-zo-loraq',
    person: 'barristan-selmy',
    unit: 'chapter',
    at: 327,
    order: 58,
    words: {
      en: 'pit fighters guard the king',
      it: 'sono i combattenti delle fosse',
    },
  },
  {
    owner: 'hizdahr-zo-loraq',
    person: 'barristan-selmy',
    unit: 'chapter',
    at: 339,
    order: 60,
    words: {
      en: 'cell until the queen returns',
      it: 'fino al ritorno della regina',
    },
  },
  {
    owner: 'moro',
    person: 'daenerys-targaryen',
    unit: 'episode',
    at: 51,
    order: 344,
    words: {
      en: 'must live among the widows of Vaes Dothrak',
      it: 'dovrà vivere tra le vedove di Vaes Dothrak',
    },
  },
  {
    owner: 'moro',
    person: 'daenerys-targaryen',
    unit: 'episode',
    at: 54,
    order: 344,
    words: {
      en: 'him with the other khals',
      it: 'bruciato insieme agli altri khal',
    },
  },
  {
    owner: 'quentyn-martell',
    person: 'daenerys-targaryen',
    unit: 'chapter',
    at: 278,
    order: 51,
    words: {
      en: 'to sail for Slaver’s Bay',
      it: 'per la Baia degli Schiavisti',
    },
  },
  {
    owner: 'quentyn-martell',
    person: 'doran-martell',
    unit: 'chapter',
    at: 278,
    order: 51,
    words: {
      en: 'win Daenerys as his bride',
      it: 'a conquistare Daenerys come sposa',
    },
  },
  {
    owner: 'quentyn-martell',
    person: 'daenerys-targaryen',
    unit: 'chapter',
    at: 297,
    order: 54,
    words: { en: 'in Yunkai’s pay against her', it: 'di Yunkai contro di lei' },
  },
  {
    owner: 'quentyn-martell',
    person: 'tattered-prince',
    unit: 'chapter',
    at: 297,
    order: 54,
    words: { en: 'go over to the queen', it: 'di passare con la regina' },
  },
  {
    owner: 'quentyn-martell',
    person: 'daenerys-targaryen',
    unit: 'chapter',
    at: 315,
    order: 56,
    words: { en: 'for the peace of Meereen', it: 'per la pace di Meereen' },
  },
  {
    owner: 'quentyn-martell',
    person: 'daario-naharis',
    unit: 'chapter',
    at: 315,
    order: 56,
    words: {
      en: 'brought them to the queen',
      it: 'li ha portati dalla regina',
    },
  },
  {
    owner: 'quentyn-martell',
    person: 'daenerys-targaryen',
    unit: 'chapter',
    at: 322,
    order: 54,
    words: { en: 'is not safe in Meereen', it: 'Meereen non è al sicuro' },
  },
  {
    owner: 'quentyn-martell',
    person: 'barristan-selmy',
    unit: 'chapter',
    at: 331,
    order: 59,
    words: {
      en: 'offered to pay Quentyn’s passage',
      it: 'pagare il viaggio a Quentyn',
    },
  },
  {
    owner: 'quentyn-martell',
    person: 'daenerys-targaryen',
    unit: 'chapter',
    at: 331,
    order: 59,
    words: { en: 'Quentyn will not go home', it: 'non vuole tornare a casa' },
  },
  {
    owner: 'quentyn-martell',
    person: 'tattered-prince',
    unit: 'chapter',
    at: 332,
    order: 59,
    words: {
      en: 'named Pentos as his price',
      it: 'ha chiesto Pentos come prezzo',
    },
  },
  {
    owner: 'quentyn-martell',
    person: 'rhaegal',
    unit: 'chapter',
    at: 340,
    order: 52,
    words: { en: 'Rhaegal set Quentyn on fire', it: 'ha dato fuoco a Quentyn' },
  },
  {
    owner: 'quentyn-martell',
    person: 'viserion',
    unit: 'chapter',
    at: 340,
    order: 52,
    words: {
      en: 'master Viserion with a whip',
      it: 'domare Viserion con una frusta',
    },
  },
  {
    owner: 'tattered-prince',
    person: 'quentyn-martell',
    unit: 'chapter',
    at: 297,
    order: 54,
    words: { en: 'go over to the queen', it: 'di passare con la regina' },
  },
  {
    owner: 'tattered-prince',
    person: 'daenerys-targaryen',
    unit: 'chapter',
    at: 297,
    order: 54,
    words: { en: 'to go over to her', it: 'offrire di passare con lei' },
  },
  {
    owner: 'tattered-prince',
    person: 'daenerys-targaryen',
    unit: 'chapter',
    at: 322,
    order: 54,
    words: {
      en: 'freed one of the captives from the Windblown',
      it: 'liberato uno dei prigionieri della Compagnia del Vento',
    },
  },
  {
    owner: 'tattered-prince',
    person: 'quentyn-martell',
    unit: 'chapter',
    at: 322,
    order: 54,
    words: {
      en: 'queen instead of coming back',
      it: 'la regina invece di tornare',
    },
  },
  {
    owner: 'tattered-prince',
    person: 'quentyn-martell',
    unit: 'chapter',
    at: 332,
    order: 59,
    words: {
      en: 'named Pentos as his price',
      it: 'ha chiesto Pentos come prezzo',
    },
  },
  {
    owner: 'tattered-prince',
    person: 'quentyn-martell',
    unit: 'chapter',
    at: 342,
    order: 58,
    words: { en: 'he died three days later', it: 'è morto tre giorni dopo' },
  },
  {
    owner: 'tattered-prince',
    person: 'barristan-selmy',
    unit: 'chapter',
    at: 342,
    order: 58,
    words: {
      en: 'hostages in the coming battle',
      it: 'gli ostaggi nella battaglia imminente',
    },
  },
  {
    owner: 'skahaz-mo-kandaq',
    person: 'daenerys-targaryen',
    unit: 'chapter',
    at: 295,
    order: 58,
    words: { en: 'the Sons of the Harpy', it: 'lei contro i Figli dell’Arpia' },
  },
  {
    owner: 'skahaz-mo-kandaq',
    person: 'hizdahr-zo-loraq',
    unit: 'chapter',
    at: 295,
    order: 58,
    words: {
      en: 'have Hizdahr confessing to anything',
      it: 'confessare qualunque cosa a Hizdahr',
    },
  },
  {
    owner: 'skahaz-mo-kandaq',
    person: 'hizdahr-zo-loraq',
    unit: 'chapter',
    at: 302,
    order: 58,
    words: {
      en: 'not let Skahaz question Hizdahr',
      it: 'a Skahaz di interrogare Hizdahr',
    },
  },
  {
    owner: 'skahaz-mo-kandaq',
    person: 'daenerys-targaryen',
    unit: 'chapter',
    at: 322,
    order: 58,
    words: { en: 'gave the command to another', it: 'il comando a un altro' },
  },
  {
    owner: 'skahaz-mo-kandaq',
    person: 'hizdahr-zo-loraq',
    unit: 'chapter',
    at: 322,
    order: 58,
    words: { en: 'to a cousin of Hizdahr’s', it: 'a un cugino di Hizdahr' },
  },
  {
    owner: 'skahaz-mo-kandaq',
    person: 'barristan-selmy',
    unit: 'chapter',
    at: 327,
    order: 58,
    words: {
      en: 'if Hizdahr’s guilt is proven',
      it: 'colpa di Hizdahr sarà provata',
    },
  },
  {
    owner: 'skahaz-mo-kandaq',
    person: 'hizdahr-zo-loraq',
    unit: 'chapter',
    at: 327,
    order: 58,
    words: {
      en: 'Hizdahr is behind the poisoning',
      it: 'dietro l’avvelenamento ci sia Hizdahr',
    },
  },
  {
    owner: 'skahaz-mo-kandaq',
    person: 'barristan-selmy',
    unit: 'chapter',
    at: 339,
    order: 58,
    words: {
      en: 'children Meereen holds as hostages',
      it: 'che Meereen tiene in ostaggio',
    },
  },
  {
    owner: 'skahaz-mo-kandaq',
    person: 'hizdahr-zo-loraq',
    unit: 'chapter',
    at: 339,
    order: 58,
    words: {
      en: 'mean to seize that night',
      it: 'Barristan vogliono catturare quella notte',
    },
  },
  {
    owner: 'skahaz-mo-kandaq',
    person: 'barristan-selmy',
    unit: 'chapter',
    at: 342,
    order: 58,
    words: {
      en: 'the hostages, as Skahaz urges',
      it: 'Skahaz lo esorta a fare',
    },
  },
  {
    owner: 'skahaz-mo-kandaq',
    person: 'hizdahr-zo-loraq',
    unit: 'chapter',
    at: 342,
    order: 58,
    words: {
      en: 'the pyramid demands Hizdahr’s release',
      it: 'chiede che Hizdahr sia liberato',
    },
  },
  {
    owner: 'grazdan-mo-eraz',
    person: 'daenerys-targaryen',
    unit: 'chapter',
    at: 272,
    order: 51,
    words: { en: 'went on to take Meereen', it: 'poi ha preso Meereen' },
  },
  {
    owner: 'daario-naharis',
    person: 'daenerys-targaryen',
    unit: 'episode',
    at: 58,
    order: 342,
    words: {
      en: 'came back to Meereen on Drogon',
      it: 'tornata a Meereen su Drogon',
    },
  },
  {
    owner: 'daario-naharis',
    person: 'tyrion-lannister',
    unit: 'episode',
    at: 58,
    order: 342,
    words: {
      en: 'trusted Tyrion and Grey Worm',
      it: 'ha confidato che Tyrion e Verme Grigio',
    },
  },
  {
    owner: 'daario-naharis',
    person: 'daenerys-targaryen',
    unit: 'episode',
    at: 59,
    order: 342,
    words: {
      en: 'arrived with her Dothraki',
      it: 'arrivato con i dothraki di lei',
    },
  },
  {
    owner: 'daario-naharis',
    person: 'quentyn-martell',
    unit: 'chapter',
    at: 342,
    order: 58,
    words: { en: 'he died three days later', it: 'è morto tre giorni dopo' },
  },
  {
    owner: 'rhaegal',
    person: 'drogon',
    unit: 'episode',
    at: 58,
    order: 342,
    words: {
      en: 'back in Meereen with the queen',
      it: 'tornato a Meereen con la regina',
    },
  },
  {
    owner: 'viserion',
    person: 'drogon',
    unit: 'episode',
    at: 58,
    order: 342,
    words: {
      en: 'back in Meereen with the queen',
      it: 'tornato a Meereen con la regina',
    },
  },
  {
    owner: 'daenerys-targaryen',
    person: 'daario-naharis',
    unit: 'episode',
    at: 58,
    order: 342,
    words: {
      en: 'on the way back to Meereen',
      it: 'sulla via del ritorno a Meereen',
    },
  },
  {
    owner: 'rhaegal',
    person: 'quentyn-martell',
    unit: 'chapter',
    at: 342,
    order: 58,
    words: {
      en: 'Quentyn died three days later',
      it: 'Quentyn è morto tre giorni dopo',
    },
  },
  {
    owner: 'viserion',
    person: 'quentyn-martell',
    unit: 'chapter',
    at: 342,
    order: 58,
    words: {
      en: 'Quentyn died three days later',
      it: 'Quentyn è morto tre giorni dopo',
    },
  },
  {
    owner: 'grey-worm',
    person: 'jorah-mormont',
    unit: 'episode',
    at: 54,
    order: 322,
    words: {
      en: 'rode out with Daario to find the queen',
      it: 'è partito con Daario per ritrovare la regina',
    },
  },
  {
    owner: 'grey-worm',
    person: 'jorah-mormont',
    unit: 'episode',
    at: 55,
    order: 299,
    words: {
      en: 'found the queen with Daario',
      it: 'ha ritrovato la regina con Daario',
    },
  },
  {
    owner: 'daario-naharis',
    person: 'tyrion-lannister',
    unit: 'episode',
    at: 54,
    order: 344,
    words: {
      en: 'left Tyrion behind to hold Meereen',
      it: 'ha lasciato Tyrion a tenere Meereen',
    },
  },
  {
    owner: 'strong-belwas',
    person: 'hizdahr-zo-loraq',
    unit: 'chapter',
    at: 342,
    order: 58,
    words: {
      en: 'shut Hizdahr in a cell',
      it: 'ha chiuso Hizdahr in una cella',
    },
  },
  {
    owner: 'tyrion-lannister',
    person: 'missandei',
    unit: 'episode',
    at: 60,
    order: 344,
    words: {
      en: 'sails with the queen for Westeros',
      it: 'salpa con la regina per Westeros',
    },
  },
]

/**
 * Entries that only drop a card an earlier stage left in force: the dead
 * typed as the living, or a sellsword captain the show killed. Each row
 * checks the person is on the page one count before and gone at the step.
 */
const DROPPED: { at: number; owner: string; person: string; unit: Unit }[] = [
  { owner: 'rhaegal', person: 'hizdahr-zo-loraq', unit: 'episode', at: 51 },
  { owner: 'viserion', person: 'hizdahr-zo-loraq', unit: 'episode', at: 51 },
  { owner: 'missandei', person: 'mero', unit: 'episode', at: 51 },
  {
    owner: 'daario-naharis',
    person: 'prendahl-na-ghezn',
    unit: 'chapter',
    at: 274,
  },
]

/**
 * Cards that replace an earlier stage's card on the same person that no
 * longer held. `checkHeld` checks the new words and the type for as long as
 * the card at the pin stays, across any later snapshot that reuses it, and
 * the stale words off every card on the person to the medium's end.
 */
const KHALEESI = { en: 'Khaleesi', it: 'Khaleesi' }
const STAYS = {
  en: ['stays to rule as queen'],
  it: ['resta a governare come regina'],
}

const REFRESHED: HeldRow[] = [
  {
    owner: 'grey-worm',
    person: 'jorah-mormont',
    unit: 'episode',
    at: 54,
    words: {
      en: 'Jorah rode out with Daario',
      it: 'Jorah è partito con Daario',
    },
    gone: { en: ['Jorah rides out'], it: ['Jorah parte'] },
    type: { en: 'Teacher', it: 'Maestro' },
  },
  {
    owner: 'daario-naharis',
    person: 'tyrion-lannister',
    unit: 'episode',
    at: 54,
    words: { en: 'left Tyrion behind', it: 'ha lasciato Tyrion' },
    gone: {
      en: ['will not take Tyrion along', 'new adviser'],
      it: ['non vuole portare Tyrion', 'nuovo consigliere'],
    },
    type: { en: 'Queen’s adviser', it: 'Consigliere della regina' },
  },
  {
    owner: 'strong-belwas',
    person: 'hizdahr-zo-loraq',
    unit: 'chapter',
    at: 342,
    words: { en: 'shut Hizdahr in a cell', it: 'chiuso Hizdahr in una cella' },
    type: { en: 'Deposed king', it: 'Re deposto' },
    goneType: { en: 'King', it: 'Re' },
  },
  {
    owner: 'tyrion-lannister',
    person: 'missandei',
    unit: 'episode',
    at: 60,
    words: { en: 'sails with the queen', it: 'salpa con la regina' },
    gone: { en: ['tells Tyrion a joke'], it: ['racconta una barzelletta'] },
  },
  {
    owner: 'jhogo',
    person: 'daenerys-targaryen',
    unit: 'chapter',
    at: 322,
    words: { en: 'one of the hostages', it: 'uno degli ostaggi' },
    gone: STAYS,
    type: KHALEESI,
  },
  ...['irri', 'jhiqui', 'aggo', 'rakharo'].map((owner) => ({
    owner,
    person: 'daenerys-targaryen',
    unit: 'chapter' as const,
    at: 324,
    words: {
      en: 'until Drogon carried the queen out of the city',
      it: 'finché Drogon non ha portato via la regina dalla città',
    },
    gone: STAYS,
    type: KHALEESI,
  })),
  {
    owner: 'drogon',
    person: 'rhaegal',
    unit: 'episode',
    at: 51,
    words: {
      en: 'whom Daenerys left behind under the pyramid',
      it: 'che Daenerys ha lasciato sotto la piramide',
    },
    gone: { en: ['keeps Rhaegal chained'], it: ['tiene Rhaegal incatenato'] },
    type: { en: 'Brood brother', it: 'Fratello di covata' },
  },
  {
    owner: 'rhaegal',
    person: 'viserion',
    unit: 'episode',
    at: 52,
    words: {
      en: 'whom Tyrion freed from his collar too',
      it: 'che Tyrion ha liberato anche lui dal collare',
    },
    gone: {
      en: ['chained beside Rhaegal'],
      it: ['incatenato accanto a Rhaegal'],
    },
    type: { en: 'Brood brother', it: 'Fratello di covata' },
  },
  {
    owner: 'viserion',
    person: 'rhaegal',
    unit: 'episode',
    at: 52,
    words: {
      en: 'whom Tyrion freed from his collar too',
      it: 'che Tyrion ha liberato anche lui dal collare',
    },
    gone: {
      en: ['chained beside Viserion'],
      it: ['incatenato accanto a Viserion'],
    },
    type: { en: 'Brood brother', it: 'Fratello di covata' },
  },
  {
    owner: 'grazdan-mo-eraz',
    person: 'daenerys-targaryen',
    unit: 'episode',
    at: 54,
    words: {
      en: 'took Yunkai and Meereen from the masters',
      it: 'ha tolto Yunkai e Meereen ai padroni',
    },
    gone: { en: ['camped outside Yunkai'], it: ['accampata fuori Yunkai'] },
    type: { en: 'Invader', it: 'Invasora' },
  },
  {
    owner: 'jorah-mormont',
    person: 'grey-worm',
    unit: 'episode',
    at: 51,
    words: { en: 'whom Jorah taught', it: 'allievo di Jorah' },
    gone: { en: ['still recovering'], it: ['ancora convalescente'] },
    type: { en: 'Pupil', it: 'Allievo' },
  },
  {
    owner: 'victarion-greyjoy',
    person: 'daenerys-targaryen',
    unit: 'chapter',
    at: 328,
    words: {
      en: 'means to marry Daenerys himself',
      it: 'vuole sposare lui Daenerys',
    },
    gone: {
      en: ['agrees to sail and bring'],
      it: ['accetta di salpare per riportare'],
    },
    type: { en: 'Queen he would wed', it: 'Regina che vuole sposare' },
  },
  {
    owner: 'grazdan-mo-eraz',
    person: 'daenerys-targaryen',
    unit: 'chapter',
    at: 272,
    words: { en: 'went on to take Meereen', it: 'poi ha preso Meereen' },
    gone: { en: ['camped outside Yunkai'], it: ['accampata fuori Yunkai'] },
    type: { en: 'Invader', it: 'Invasora' },
  },
  {
    owner: 'xaro-xhoan-daxos',
    person: 'daenerys-targaryen',
    unit: 'chapter',
    at: 288,
    words: { en: 'offering thirteen galleys', it: 'offrendole tredici galee' },
    gone: { en: ['The queen he hosts'], it: ['La regina che ospita'] },
    type: { en: 'Queen', it: 'Regina' },
  },
  {
    owner: 'quaithe',
    person: 'daenerys-targaryen',
    unit: 'chapter',
    at: 283,
    words: {
      en: 'to trust none of them',
      it: 'non fidarsi di nessuno di loro',
    },
    gone: { en: ['In the market'], it: ['Al mercato'] },
    type: { en: 'Mother of dragons', it: 'Madre dei draghi' },
  },
  ...[
    'barristan-selmy',
    'daario-naharis',
    'missandei',
    'rhaegal',
    'tattered-prince',
    'viserion',
  ].map((owner) => ({
    owner,
    person: 'quentyn-martell',
    unit: 'chapter' as const,
    at: 342,
    type: { en: 'Late prince', it: 'Principe defunto' },
  })),
  {
    owner: 'daenerys-targaryen',
    person: 'moro',
    unit: 'episode',
    at: 54,
    type: { en: 'Late khal', it: 'Khal defunto' },
  },
]

/** The steps an owner's rows list, pinned or dropped. */
function listedSteps(owner: string): string[] {
  const dropped = DROPPED.filter((row) => row.owner === owner).map(
    ({ unit, at }) => `${unit} ${String(at)}`,
  )

  const steps = new Set(pinnedSteps(PINS, owner))

  for (const step of dropped) {
    steps.add(step)
  }

  return [...steps].toSorted((a, b) => a.localeCompare(b))
}

/**
 * Owners whose other medium another group's table pins: Varys's book
 * epilogue is King's Landing's (#1963), Tyrion's and Jorah's book sides are
 * Tyrion's road's (#1969).
 */
const ONLY: Record<string, Unit> = {
  'jorah-mormont': 'episode',
  'tyrion-lannister': 'episode',
  'varys': 'episode',
}

/**
 * Owners whose show steps this group pins only from "The Broken Man" (57):
 * Theon's and Asha's earlier steps are the North's (#1965) and the Iron
 * Islands group's (#1970).
 */
const SHOW_FROM: Partial<Record<string, number>> = {
  'asha-greyjoy': 57,
  'theon-greyjoy': 57,
}

/** Whether a `unit count` step of the owner is this group's to pin. */
function ownStep(owner: string, step: string): boolean {
  const from = SHOW_FROM[owner]
  const [unit, count] = step.split(' ', 2)

  return from === undefined || (unit === 'episode' && Number(count) >= from)
}

/** The group's dead, the medium, and the count each dies at. */
const DEAD: [string, Unit, number][] = [
  ['moro', 'episode', 54],
  ['grazdan-mo-eraz', 'episode', 59],
  ['hizdahr-zo-loraq', 'episode', 49],
  ['barristan-selmy', 'episode', 44],
  ['quentyn-martell', 'chapter', 342],
]

/** Owners one medium alone tells, and the unit that has no page. */
const ONE_MEDIUM: [string, Unit][] = [
  ['moro', 'chapter'],
  ['quentyn-martell', 'episode'],
  ['tattered-prince', 'episode'],
  ['skahaz-mo-kandaq', 'episode'],
  ['victarion-greyjoy', 'episode'],
  ['strong-belwas', 'episode'],
  ['quaithe', 'episode'],
  ['jhogo', 'episode'],
]

describe('Game of Thrones sixth-stage Meereen pin table', () => {
  it.each([...new Set([...PINS, ...DROPPED].map(({ owner }) => owner))])(
    'lists a row for every stage-6 entry of %s',
    (owner) => {
      const only = ONLY[owner]

      expect(listedSteps(owner)).toStrictEqual(
        stageSixSteps(owner)
          .filter((step) => only === undefined || step.startsWith(only))
          .filter((step) => ownStep(owner, step))
          .toSorted((a, b) => a.localeCompare(b)),
      )
    },
  )
})

describe.each(LOCALES)(
  'Game of Thrones sixth-stage Meereen relationships in %s',
  (locale) => {
    checkPins(PINS, locale)

    it.each(DROPPED)(
      'drops $owner’s card on $person at $unit $at',
      ({ owner, person, unit, at }) => {
        expect(people(owner, [unit, at - 1], locale)).toContain(person)
        expect(people(owner, [unit, at], locale)).not.toContain(person)
      },
    )

    checkHeld(REFRESHED, locale)

    it.each(DEAD)(
      'keeps the cards %s dies with in the %s',
      (owner, unit, death) => {
        const end = unit === 'episode' ? 73 : 344

        expect(people(owner, [unit, end], locale)).toStrictEqual(
          people(owner, [unit, death], locale),
        )
      },
    )

    it.each(ONE_MEDIUM)('gives %s no page in the %s', (owner, unit) => {
      const counts = unit === 'episode' ? [51, 60, 73] : [272, 344]

      for (const count of counts) {
        expect(people(owner, [unit, count], locale)).toStrictEqual([])
      }
    })

    it('opens Hizdahr’s book page at Daenerys I', () => {
      expect(
        people('hizdahr-zo-loraq', ['chapter', 273], locale),
      ).toStrictEqual([])
      expect(people('hizdahr-zo-loraq', ['chapter', 274], locale)).toContain(
        'daenerys-targaryen',
      )
    })
  },
)
