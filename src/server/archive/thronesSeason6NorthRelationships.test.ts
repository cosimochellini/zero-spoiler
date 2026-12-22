import { describe, expect, it } from 'vitest'

import { LOCALES } from '~/i18n/locales'
import {
  checkPins,
  people,
  pinnedSteps,
  type RelationshipPin,
  stageSixSteps,
} from '~/test/thronesRelationships'

// The sixth stage in Winterfell and the North (#1965): one step per row, in
// the unit that tells it, and the count of the other medium that orders its
// entry. `checkPins` checks each row at its pin, one count before it, and in
// the other medium; that last check means something only for an owner both
// media tell, so the one-medium owners get their own empty-page checks below.
// Every stage-6 entry of an owner listed here has a row.
const PINS: RelationshipPin[] = [
  {
    owner: 'sansa-stark',
    person: 'theon-greyjoy',
    unit: 'episode',
    at: 51,
    order: 323,
    words: {
      en: 'hides her from Ramsay’s hounds',
      it: 'la nasconde ai cani di Ramsay',
    },
  },
  {
    owner: 'sansa-stark',
    person: 'theon-greyjoy',
    unit: 'episode',
    at: 52,
    order: 318,
    words: { en: 'rides for home', it: 'parte per tornare a casa' },
  },
  {
    owner: 'sansa-stark',
    person: 'jon-snow',
    unit: 'episode',
    at: 54,
    order: 341,
    words: { en: 'Jon agrees to fight', it: 'Jon accetta di combattere' },
  },
  {
    owner: 'sansa-stark',
    person: 'petyr-baelish',
    unit: 'episode',
    at: 55,
    order: 307,
    words: { en: 'refuses his help', it: 'rifiuta il suo aiuto' },
  },
  {
    owner: 'sansa-stark',
    person: 'lyanna-mormont',
    unit: 'episode',
    at: 57,
    order: 307,
    words: { en: 'Sansa a Bolton', it: 'Sansa una Bolton' },
  },
  {
    owner: 'sansa-stark',
    person: 'ramsay-snow',
    unit: 'episode',
    at: 59,
    order: 344,
    words: { en: 'starving hounds', it: 'cani affamati' },
  },
  {
    owner: 'sansa-stark',
    person: 'jon-snow',
    unit: 'episode',
    at: 60,
    order: 344,
    words: {
      en: 'until she sees Petyr watching her',
      it: 'finché non vede Petyr che la osserva',
    },
  },
  {
    owner: 'theon-greyjoy',
    person: 'sansa-stark',
    unit: 'episode',
    at: 51,
    order: 323,
    words: {
      en: 'lead the hounds away from her',
      it: 'allontanare i cani da lei',
    },
  },
  {
    owner: 'theon-greyjoy',
    person: 'sansa-stark',
    unit: 'episode',
    at: 52,
    order: 318,
    words: {
      en: 'they embrace, and he rides for home',
      it: 'si abbracciano, e lui parte per tornare a casa',
    },
  },
  {
    owner: 'ramsay-snow',
    person: 'myranda',
    unit: 'episode',
    at: 51,
    order: 318,
    words: { en: 'fed to the hounds', it: 'in pasto ai cani' },
  },
  {
    owner: 'ramsay-snow',
    person: 'roose-bolton',
    unit: 'episode',
    at: 52,
    order: 344,
    words: { en: 'stabs Roose to death', it: 'pugnala a morte Roose' },
  },
  {
    owner: 'ramsay-snow',
    person: 'smalljon-umber',
    unit: 'episode',
    at: 53,
    order: 284,
    words: { en: 'with Shaggydog’s head', it: 'con la testa di Cagnaccio' },
  },
  {
    owner: 'ramsay-snow',
    person: 'osha',
    unit: 'episode',
    at: 54,
    order: 341,
    words: { en: 'cuts her throat', it: 'le taglia la gola' },
  },
  {
    owner: 'ramsay-snow',
    person: 'jon-snow',
    unit: 'episode',
    at: 59,
    order: 344,
    words: { en: 'beats him to the ground', it: 'lo atterra a pugni' },
  },
  {
    owner: 'roose-bolton',
    person: 'ramsay-snow',
    unit: 'episode',
    at: 51,
    order: 344,
    words: {
      en: 'could be his heir instead',
      it: 'potrebbe diventare erede al suo posto',
    },
  },
  {
    owner: 'roose-bolton',
    person: 'ramsay-snow',
    unit: 'episode',
    at: 52,
    order: 344,
    words: { en: 'Ramsay stabs him', it: 'Ramsay lo pugnala' },
  },
  {
    owner: 'walda-frey',
    person: 'roose-bolton',
    unit: 'episode',
    at: 52,
    order: 344,
    words: {
      en: 'soon after she gives birth',
      it: 'poco dopo che lei ha dato alla luce',
    },
  },
  {
    owner: 'wolkan',
    person: 'ramsay-snow',
    unit: 'episode',
    at: 51,
    order: 344,
    words: { en: 'mourns Myranda', it: 'piange Myranda' },
  },
  {
    owner: 'wolkan',
    person: 'roose-bolton',
    unit: 'episode',
    at: 52,
    order: 344,
    words: { en: 'before his eyes', it: 'sotto i suoi occhi' },
  },
  {
    owner: 'wolkan',
    person: 'ramsay-snow',
    unit: 'episode',
    at: 59,
    order: 344,
    words: { en: 'fed to his own hounds', it: 'in pasto ai suoi stessi cani' },
  },
  {
    owner: 'harald-karstark',
    person: 'ramsay-snow',
    unit: 'episode',
    at: 53,
    order: 344,
    words: { en: 'Harald stood by', it: 'Harald è rimasto a guardare' },
  },
  {
    owner: 'harald-karstark',
    person: 'ramsay-snow',
    unit: 'episode',
    at: 59,
    order: 344,
    words: { en: 'friend and foe alike', it: 'amici e nemici' },
  },
  {
    owner: 'smalljon-umber',
    person: 'ramsay-snow',
    unit: 'episode',
    at: 53,
    order: 284,
    words: {
      en: 'He will not kneel to Ramsay',
      it: 'Non si inginocchia davanti a Ramsay',
    },
  },
  {
    owner: 'smalljon-umber',
    person: 'jon-snow',
    unit: 'episode',
    at: 59,
    order: 344,
    words: { en: 'climbs the wall of bodies', it: 'scala il muro di cadaveri' },
  },
  {
    owner: 'rickon-stark',
    person: 'ramsay-snow',
    unit: 'episode',
    at: 53,
    order: 284,
    words: { en: 'as a prisoner', it: 'come prigioniero' },
  },
  {
    owner: 'rickon-stark',
    person: 'ramsay-snow',
    unit: 'episode',
    at: 59,
    order: 344,
    words: {
      en: 'tells him to run to his brother',
      it: 'gli dice di correre da suo fratello',
    },
  },
  {
    owner: 'osha',
    person: 'rickon-stark',
    unit: 'episode',
    at: 53,
    order: 284,
    words: {
      en: 'delivered with her to Ramsay',
      it: 'consegnato con lei a Ramsay',
    },
  },
  {
    owner: 'osha',
    person: 'ramsay-snow',
    unit: 'episode',
    at: 54,
    order: 344,
    words: {
      en: 'reaches for his knife',
      it: 'cerca di prendergli il coltello',
    },
  },
  {
    owner: 'lyanna-mormont',
    person: 'jon-snow',
    unit: 'episode',
    at: 57,
    order: 344,
    words: {
      en: 'She tells him he is a Snow',
      it: 'Lei gli dice che è uno Snow',
    },
  },
  {
    owner: 'lyanna-mormont',
    person: 'jon-snow',
    unit: 'episode',
    at: 60,
    order: 344,
    words: { en: 'names him her king', it: 'lo riconosce come suo re' },
  },
  {
    owner: 'robett-glover',
    person: 'jon-snow',
    unit: 'episode',
    at: 57,
    order: 291,
    words: { en: 'an army of wildlings', it: 'un esercito di bruti' },
  },
  {
    owner: 'robett-glover',
    person: 'jon-snow',
    unit: 'episode',
    at: 60,
    order: 301,
    words: {
      en: 'forgive him for not fighting',
      it: 'chiede perdono per non aver combattuto',
    },
  },
  {
    owner: 'wyman-manderly',
    person: 'jon-snow',
    unit: 'episode',
    at: 60,
    order: 301,
    words: { en: 'the White Wolf', it: 'Lupo Bianco' },
  },
  {
    owner: 'yohn-royce',
    person: 'petyr-baelish',
    unit: 'episode',
    at: 54,
    order: 344,
    words: { en: 'Petyr has him spared', it: 'Petyr lo fa risparmiare' },
  },
  {
    owner: 'yohn-royce',
    person: 'jon-snow',
    unit: 'episode',
    at: 60,
    order: 344,
    words: { en: 'wildling invaders', it: 'invasori bruti' },
  },
  {
    owner: 'petyr-baelish',
    person: 'robin-arryn',
    unit: 'episode',
    at: 54,
    order: 344,
    words: { en: 'he brings a falcon', it: 'porta un falco' },
  },
  {
    owner: 'petyr-baelish',
    person: 'sansa-stark',
    unit: 'episode',
    at: 55,
    order: 344,
    words: { en: 'her wedding night', it: 'prima notte di nozze' },
  },
  {
    owner: 'petyr-baelish',
    person: 'sansa-stark',
    unit: 'episode',
    at: 59,
    order: 344,
    words: {
      en: 'rides with her onto the field',
      it: 'cavalca con lei sul campo',
    },
  },
  {
    owner: 'petyr-baelish',
    person: 'sansa-stark',
    unit: 'episode',
    at: 60,
    order: 344,
    words: { en: 'She stops his kiss', it: 'Lei ferma il suo bacio' },
  },
  {
    owner: 'robin-arryn',
    person: 'petyr-baelish',
    unit: 'episode',
    at: 54,
    order: 344,
    words: { en: 'Robin asks Petyr whether', it: 'Robin chiede a Petyr se' },
  },
  {
    owner: 'brienne-of-tarth',
    person: 'sansa-stark',
    unit: 'episode',
    at: 51,
    order: 323,
    words: { en: 'Sansa accepts it', it: 'Sansa li accetta' },
  },
  {
    owner: 'brienne-of-tarth',
    person: 'melisandre',
    unit: 'episode',
    at: 54,
    order: 344,
    words: {
      en: 'does not forgive or forget',
      it: 'non perdona e non dimentica',
    },
  },
  {
    owner: 'brienne-of-tarth',
    person: 'sansa-stark',
    unit: 'episode',
    at: 55,
    order: 344,
    words: {
      en: 'to win the Blackfish’s help',
      it: 'per ottenere l’aiuto del Pesce Nero',
    },
  },
  {
    owner: 'podrick-payne',
    person: 'brienne-of-tarth',
    unit: 'episode',
    at: 51,
    order: 323,
    words: { en: 'kills a man', it: 'uccide un uomo' },
  },
  {
    owner: 'podrick-payne',
    person: 'brienne-of-tarth',
    unit: 'episode',
    at: 55,
    order: 344,
    words: { en: 'He rides with her', it: 'Lui parte con lei' },
  },
  {
    owner: 'theon-greyjoy',
    person: 'ramsay-snow',
    unit: 'chapter',
    at: 284,
    order: 53,
    words: { en: 'bring home his bride', it: 'portare a casa la sua sposa' },
  },
  {
    owner: 'theon-greyjoy',
    person: 'ramsay-snow',
    unit: 'chapter',
    at: 292,
    order: 53,
    words: { en: 'under a peace banner', it: 'sotto un vessillo di pace' },
  },
  {
    owner: 'theon-greyjoy',
    person: 'roose-bolton',
    unit: 'chapter',
    at: 304,
    order: 55,
    words: { en: 'born of a rape', it: 'nato da uno stupro' },
  },
  {
    owner: 'theon-greyjoy',
    person: 'jeyne-poole',
    unit: 'chapter',
    at: 309,
    order: 60,
    words: { en: 'gives away to Ramsay', it: 'consegna a Ramsay' },
  },
  {
    owner: 'theon-greyjoy',
    person: 'barbrey-dustin',
    unit: 'chapter',
    at: 313,
    order: 56,
    words: { en: 'Eddard Stark’s bones', it: 'ossa di Eddard Stark' },
  },
  {
    owner: 'theon-greyjoy',
    person: 'roose-bolton',
    unit: 'chapter',
    at: 318,
    order: 51,
    words: {
      en: 'too broken to be the killer',
      it: 'troppo distrutto per essere l’assassino',
    },
  },
  {
    owner: 'theon-greyjoy',
    person: 'jeyne-poole',
    unit: 'chapter',
    at: 323,
    order: 51,
    words: { en: 'he takes hold of her and jumps', it: 'la afferra e salta' },
  },
  {
    owner: 'theon-greyjoy',
    person: 'asha-greyjoy',
    unit: 'chapter',
    at: 334,
    order: 54,
    words: {
      en: 'until he tells her who he is',
      it: 'finché lui non le dice chi è',
    },
  },
  {
    owner: 'ramsay-snow',
    person: 'theon-greyjoy',
    unit: 'chapter',
    at: 284,
    order: 53,
    words: { en: 'promises him a bath', it: 'gli promette un bagno' },
  },
  {
    owner: 'ramsay-snow',
    person: 'theon-greyjoy',
    unit: 'chapter',
    at: 292,
    order: 53,
    words: { en: 'a place among his dogs', it: 'un posto tra i suoi cani' },
  },
  {
    owner: 'ramsay-snow',
    person: 'roose-bolton',
    unit: 'chapter',
    at: 304,
    order: 55,
    words: {
      en: 'the wedding held at Winterfell',
      it: 'sposta le nozze a Grande Inverno',
    },
  },
  {
    owner: 'ramsay-snow',
    person: 'jeyne-poole',
    unit: 'chapter',
    at: 309,
    order: 60,
    words: {
      en: 'weds in Winterfell’s godswood',
      it: 'sposa nel parco degli dei di Grande Inverno',
    },
  },
  {
    owner: 'ramsay-snow',
    person: 'roose-bolton',
    unit: 'chapter',
    at: 323,
    order: 51,
    words: {
      en: 'ends the fight in the hall',
      it: 'mette fine alla rissa nella sala',
    },
  },
  {
    owner: 'roose-bolton',
    person: 'ramsay-snow',
    unit: 'chapter',
    at: 292,
    order: 53,
    words: { en: 'taken Moat Cailin', it: 'preso Moat Cailin' },
  },
  {
    owner: 'roose-bolton',
    person: 'ramsay-snow',
    unit: 'chapter',
    at: 304,
    order: 55,
    words: { en: 'to lure Stannis there', it: 'per attirarvi Stannis' },
  },
  {
    owner: 'roose-bolton',
    person: 'stannis-baratheon',
    unit: 'chapter',
    at: 313,
    order: 56,
    words: {
      en: 'the old gods do not favour him',
      it: 'gli antichi dei non sono dalla sua parte',
    },
  },
  {
    owner: 'roose-bolton',
    person: 'wyman-manderly',
    unit: 'chapter',
    at: 318,
    order: 51,
    words: { en: 'Roose does nothing', it: 'Roose non fa nulla' },
  },
  {
    owner: 'roose-bolton',
    person: 'ramsay-snow',
    unit: 'chapter',
    at: 323,
    order: 51,
    words: {
      en: 'let them turn it on Stannis',
      it: 'lo rivolgano contro Stannis',
    },
  },
  {
    owner: 'jeyne-poole',
    person: 'ramsay-snow',
    unit: 'chapter',
    at: 292,
    order: 53,
    words: { en: 'brought north to marry', it: 'portata al nord a sposare' },
  },
  {
    owner: 'jeyne-poole',
    person: 'ramsay-snow',
    unit: 'chapter',
    at: 309,
    order: 60,
    words: {
      en: 'wed in Winterfell’s godswood',
      it: 'sposato nel parco degli dei',
    },
  },
  {
    owner: 'jeyne-poole',
    person: 'theon-greyjoy',
    unit: 'chapter',
    at: 323,
    order: 51,
    words: {
      en: 'jumps with her from the walls',
      it: 'salta con lei dalle mura',
    },
  },
  {
    owner: 'jeyne-poole',
    person: 'theon-greyjoy',
    unit: 'chapter',
    at: 334,
    order: 54,
    words: {
      en: 'brought to Stannis’s camp',
      it: 'portata al campo di Stannis',
    },
  },
  {
    owner: 'walda-frey',
    person: 'roose-bolton',
    unit: 'chapter',
    at: 304,
    order: 55,
    words: { en: 'grown fond of her', it: 'essersi affezionato a lei' },
  },
  {
    owner: 'walda-frey',
    person: 'little-walder-frey',
    unit: 'chapter',
    at: 323,
    order: 51,
    words: { en: 'She grieves for him', it: 'Lei lo piange' },
  },
  {
    owner: 'barbrey-dustin',
    person: 'roose-bolton',
    unit: 'chapter',
    at: 304,
    order: 55,
    words: { en: 'He brings Theon to her', it: 'Le porta Theon' },
  },
  {
    owner: 'barbrey-dustin',
    person: 'theon-greyjoy',
    unit: 'chapter',
    at: 309,
    order: 60,
    words: {
      en: 'speaks frankly at the wedding feast',
      it: 'parla apertamente della sua diffidenza',
    },
  },
  {
    owner: 'barbrey-dustin',
    person: 'theon-greyjoy',
    unit: 'chapter',
    at: 313,
    order: 56,
    words: { en: 'betrothed to Catelyn Tully', it: 'promesso a Catelyn Tully' },
  },
  {
    owner: 'barbrey-dustin',
    person: 'theon-greyjoy',
    unit: 'chapter',
    at: 318,
    order: 55,
    words: { en: 'clear of the killings', it: 'scagionano dagli omicidi' },
  },
  {
    owner: 'arnolf-karstark',
    person: 'ramsay-snow',
    unit: 'chapter',
    at: 284,
    order: 53,
    words: { en: 'at whose table he sits', it: 'alla cui tavola siede' },
  },
  {
    owner: 'arnolf-karstark',
    person: 'stannis-baratheon',
    unit: 'chapter',
    at: 304,
    order: 55,
    words: {
      en: 'a trap at the Dreadfort',
      it: 'una trappola a Forte Terrore',
    },
  },
  {
    owner: 'arnolf-karstark',
    person: 'stannis-baratheon',
    unit: 'chapter',
    at: 334,
    order: 54,
    words: {
      en: 'hold Winterfell for Stannis',
      it: 'tenere Grande Inverno per Stannis',
    },
  },
  {
    owner: 'big-walder-frey',
    person: 'theon-greyjoy',
    unit: 'chapter',
    at: 284,
    order: 53,
    words: {
      en: 'he and his cousin fetch',
      it: 'lui e suo cugino vanno a prendere',
    },
  },
  {
    owner: 'big-walder-frey',
    person: 'theon-greyjoy',
    unit: 'chapter',
    at: 304,
    order: 55,
    words: { en: 'follows to the stables', it: 'segue alle stalle' },
  },
  {
    owner: 'big-walder-frey',
    person: 'little-walder-frey',
    unit: 'chapter',
    at: 323,
    order: 51,
    words: { en: 'collect silver he was owed', it: 'riscuotere dell’argento' },
  },
  {
    owner: 'little-walder-frey',
    person: 'theon-greyjoy',
    unit: 'chapter',
    at: 284,
    order: 53,
    words: { en: 'the cowering prisoner', it: 'il prigioniero tremante' },
  },
  {
    owner: 'wyman-manderly',
    person: 'davos-seaworth',
    unit: 'chapter',
    at: 291,
    order: 60,
    words: { en: 'calls for Davos’s head', it: 'chiede la testa di Davos' },
  },
  {
    owner: 'wyman-manderly',
    person: 'davos-seaworth',
    unit: 'chapter',
    at: 301,
    order: 60,
    words: {
      en: 'brings home Rickon Stark',
      it: 'riporterà a casa Rickon Stark',
    },
  },
  {
    owner: 'wyman-manderly',
    person: 'little-walder-frey',
    unit: 'chapter',
    at: 323,
    order: 60,
    words: {
      en: 'along with all his house',
      it: 'insieme a tutta la sua casata',
    },
  },
  {
    owner: 'wylla-manderly',
    person: 'wyman-manderly',
    unit: 'chapter',
    at: 301,
    order: 60,
    words: {
      en: 'refuses the Frey match',
      it: 'rifiuta il matrimonio con un Frey',
    },
  },
  {
    owner: 'robett-glover',
    person: 'davos-seaworth',
    unit: 'chapter',
    at: 301,
    order: 60,
    words: { en: 'by secret ways', it: 'per passaggi segreti' },
  },
  {
    owner: 'davos-seaworth',
    person: 'stannis-baratheon',
    unit: 'chapter',
    at: 281,
    order: 52,
    words: {
      en: 'reach White Harbor for Stannis',
      it: 'raggiungere Porto Bianco per conto di Stannis',
    },
  },
  {
    owner: 'davos-seaworth',
    person: 'wyman-manderly',
    unit: 'chapter',
    at: 287,
    order: 53,
    words: { en: 'King Tommen’s warship', it: 'nave da guerra di re Tommen' },
  },
  {
    owner: 'davos-seaworth',
    person: 'wyman-manderly',
    unit: 'chapter',
    at: 291,
    order: 57,
    words: { en: 'hears him out', it: 'lo ascolta' },
  },
  {
    owner: 'davos-seaworth',
    person: 'wyman-manderly',
    unit: 'chapter',
    at: 301,
    order: 60,
    words: {
      en: 'beheaded in Davos’s place',
      it: 'decapitare un altro uomo al posto di Davos',
    },
  },
  {
    owner: 'asha-greyjoy',
    person: 'ramsay-snow',
    unit: 'chapter',
    at: 298,
    order: 52,
    words: {
      en: 'a strip of Theon’s skin',
      it: 'un lembo della pelle di Theon',
    },
  },
  {
    owner: 'asha-greyjoy',
    person: 'stannis-baratheon',
    unit: 'chapter',
    at: 314,
    order: 57,
    words: { en: 'keeps her in chains', it: 'la tiene in catene' },
  },
  {
    owner: 'asha-greyjoy',
    person: 'theon-greyjoy',
    unit: 'chapter',
    at: 334,
    order: 54,
    words: {
      en: 'so aged that she does not know him',
      it: 'così invecchiato che lei non lo riconosce',
    },
  },
  {
    owner: 'stannis-baratheon',
    person: 'asha-greyjoy',
    unit: 'chapter',
    at: 314,
    order: 57,
    words: { en: 'show her at Winterfell', it: 'mostrarla a Grande Inverno' },
  },
  {
    owner: 'stannis-baratheon',
    person: 'arnolf-karstark',
    unit: 'chapter',
    at: 334,
    order: 54,
    words: {
      en: 'joins him at the crofters’ village',
      it: 'lo raggiunge al villaggio di contadini',
    },
  },
]

/** The group's books-only owners with stage-6 entries. */
const BOOKS_ONLY = [
  'arnolf-karstark',
  'barbrey-dustin',
  'big-walder-frey',
  'jeyne-poole',
  'little-walder-frey',
  'wylla-manderly',
]

/** The group's show-only owners with stage-6 entries. */
const SHOW_ONLY = ['harald-karstark', 'lyanna-mormont', 'wolkan']

describe('Game of Thrones sixth-stage North pin table', () => {
  it.each([...new Set(PINS.map(({ owner }) => owner))])(
    'lists a row for every stage-6 entry of %s',
    (owner) => {
      expect(
        pinnedSteps(PINS, owner).toSorted((a, b) => a.localeCompare(b)),
      ).toStrictEqual(
        stageSixSteps(owner).toSorted((a, b) => a.localeCompare(b)),
      )
    },
  )
})

describe.each(LOCALES)(
  'Game of Thrones sixth-stage North relationships in %s',
  (locale) => {
    checkPins(PINS, locale)

    it.each(BOOKS_ONLY)('gives %s no page for a show reader', (owner) => {
      for (const count of [51, 60, 73]) {
        expect(people(owner, ['episode', count], locale)).toStrictEqual([])
      }
    })

    it.each(SHOW_ONLY)('gives %s no page for a book reader', (owner) => {
      expect(people(owner, ['chapter', 272], locale)).toStrictEqual([])
      expect(people(owner, ['chapter', 344], locale)).toStrictEqual([])
    })

    it('opens the new owners at their gates', () => {
      expect(people('wolkan', ['episode', 50], locale)).toStrictEqual([])
      expect(people('wolkan', ['episode', 51], locale)).toContain('myranda')
      expect(people('harald-karstark', ['episode', 52], locale)).toStrictEqual(
        [],
      )
      expect(people('lyanna-mormont', ['episode', 56], locale)).toStrictEqual(
        [],
      )
      expect(people('barbrey-dustin', ['chapter', 303], locale)).toStrictEqual(
        [],
      )
      expect(people('arnolf-karstark', ['chapter', 283], locale)).toStrictEqual(
        [],
      )
      expect(people('wylla-manderly', ['chapter', 300], locale)).toStrictEqual(
        [],
      )
      expect(people('wylla-manderly', ['chapter', 301], locale)).toContain(
        'wyman-manderly',
      )
    })

    it('keeps each medium’s scenes out of the other', () => {
      expect(people('sansa-stark', ['chapter', 344], locale)).not.toContain(
        'ramsay-snow',
      )
      expect(people('theon-greyjoy', ['episode', 60], locale)).not.toContain(
        'jeyne-poole',
      )
      expect(people('ramsay-snow', ['episode', 60], locale)).not.toContain(
        'jeyne-poole',
      )
      expect(people('ramsay-snow', ['chapter', 344], locale)).not.toContain(
        'harald-karstark',
      )
      expect(people('roose-bolton', ['chapter', 344], locale)).not.toContain(
        'wolkan',
      )
      expect(people('wyman-manderly', ['episode', 60], locale)).not.toContain(
        'wylla-manderly',
      )
      expect(people('wyman-manderly', ['chapter', 344], locale)).not.toContain(
        'lyanna-mormont',
      )
      expect(people('davos-seaworth', ['chapter', 344], locale)).toContain(
        'wex-pyke',
      )
      expect(people('asha-greyjoy', ['episode', 60], locale)).not.toContain(
        'arnolf-karstark',
      )
      expect(
        people('stannis-baratheon', ['episode', 60], locale),
      ).not.toContain('arnolf-karstark')
    })

    it('drops Lancel from Petyr’s show page once he leaves for the Vale', () => {
      expect(people('petyr-baelish', ['episode', 53], locale)).toContain(
        'lancel-lannister',
      )
      expect(people('petyr-baelish', ['episode', 54], locale)).not.toContain(
        'lancel-lannister',
      )
    })
  },
)
