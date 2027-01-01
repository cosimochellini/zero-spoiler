import { describe, expect, it } from 'vitest'

import { toldIn } from '~/data/reveal'
import type { Relationship } from '~/data/types'
import { type Locale, LOCALES } from '~/i18n/locales'
import type { RelationshipView } from '~/lib/view/relationships'
import { relationshipsPage } from '~/server/archive/pages.server'
import { readerFor } from '~/server/archive/reader.server'
import { bookmarkAt, type Unit } from '~/test/gates'
import { loadedSeries } from '~/test/series'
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
    words: { en: 'Ramsay stabs him', it: 'Ramsay pugnala Roose' },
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
    words: { en: 'before his eyes', it: 'sotto gli occhi di Wolkan' },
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
    words: {
      en: 'Harald was there when Ramsay stabbed Roose',
      it: 'Harald era presente quando Ramsay ha pugnalato Roose',
    },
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
    person: 'osha',
    unit: 'episode',
    at: 51,
    order: 344,
    words: {
      en: 'who set out with him and Shaggydog',
      it: 'che è partita con lui e Cagnaccio',
    },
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
    person: 'osha',
    unit: 'episode',
    at: 54,
    order: 344,
    words: {
      en: 'Ramsay kills her at Winterfell',
      it: 'Ramsay la uccide a Grande Inverno',
    },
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
    person: 'jojen-reed',
    unit: 'episode',
    at: 51,
    order: 344,
    words: {
      en: 'who meant to take Bran beyond the Wall',
      it: 'che voleva portare Bran oltre la Barriera',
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
      it: 'consegnato con Osha a Ramsay',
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
    person: 'stannis-baratheon',
    unit: 'episode',
    at: 51,
    order: 344,
    words: {
      en: 'The Boltons destroyed his army',
      it: 'I Bolton hanno distrutto il suo esercito',
    },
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
    words: { en: 'She stops his kiss', it: 'Lei ferma il bacio di Petyr' },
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
    words: {
      en: 'Sansa accepts it',
      it: 'che Brienne salva dai cacciatori dei Bolton',
    },
  },
  {
    owner: 'brienne-of-tarth',
    person: 'melisandre',
    unit: 'episode',
    at: 54,
    order: 344,
    words: {
      en: 'neither forgiven nor forgotten',
      it: 'non è perdonata né dimenticata',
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
    person: 'luwin',
    unit: 'chapter',
    at: 272,
    order: 51,
    words: {
      en: 'The maester who told him to yield',
      it: 'Il maestro che gli ha detto di arrendersi',
    },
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
    words: { en: 'gives away to Ramsay', it: 'che Theon consegna a Ramsay' },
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
    at: 272,
    order: 51,
    words: {
      en: 'took Winterfell and lost it to him',
      it: 'ha preso Grande Inverno e l’ha perso',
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
      it: 'gli antichi dei non sono dalla parte di Stannis',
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
    person: 'arya-stark',
    unit: 'chapter',
    at: 272,
    order: 51,
    words: {
      en: 'with whom Jeyne and Sansa once shared',
      it: 'con cui Jeyne e Sansa un tempo condividevano',
    },
  },
  {
    owner: 'jeyne-poole',
    person: 'ramsay-snow',
    unit: 'chapter',
    at: 292,
    order: 53,
    words: {
      en: 'brought north to marry',
      it: 'che Jeyne è stata portata al nord a sposare',
    },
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
      it: 'con cui Jeyne viene portata',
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
    words: {
      en: 'brings Theon before her at Barrowton',
      it: 'le presenta Theon come Theon Greyjoy',
    },
  },
  {
    owner: 'barbrey-dustin',
    person: 'theon-greyjoy',
    unit: 'chapter',
    at: 309,
    order: 60,
    words: {
      en: 'speaks frankly at the wedding feast',
      it: 'Barbrey parla apertamente della propria diffidenza',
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
    words: { en: 'Arnolf among them', it: 'tra cui Arnolf' },
  },
  {
    owner: 'arnolf-karstark',
    person: 'stannis-baratheon',
    unit: 'chapter',
    at: 304,
    order: 55,
    words: {
      en: 'a trap at the Dreadfort',
      it: 'Arnolf intende tradire Stannis',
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
  // The cousin cards now open at Bran VII (143), where Winterfell is in
  // ashes, and are pinned there in thronesOlderPresentStatesBooks.test.ts
  // (#2726). Big Walder's stage opening still brings his Bran card.
  {
    owner: 'big-walder-frey',
    person: 'bran-stark',
    unit: 'chapter',
    at: 272,
    order: 51,
    words: {
      en: 'while the Freys were wards there',
      it: 'quando i Frey vi erano pupilli',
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
    person: 'rodrik-cassel',
    unit: 'chapter',
    at: 272,
    order: 60,
    words: {
      en: 'could not stop the fighting',
      it: 'non è riuscito a fermare gli scontri',
    },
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
    person: 'robb-stark',
    unit: 'chapter',
    at: 272,
    order: 57,
    words: {
      en: 'Lord Eddard’s heir and the late king',
      it: 'L’erede di lord Eddard e defunto re',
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
    at: 272,
    order: 51,
    words: { en: 'who would have beheaded him', it: 'che voleva decapitarlo' },
  },
  {
    owner: 'davos-seaworth',
    person: 'stannis-baratheon',
    unit: 'chapter',
    at: 281,
    order: 52,
    words: {
      en: 'he seeks Lord Manderly’s support',
      it: 'per il quale Davos cerca',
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
    words: { en: 'hears him out', it: 'che ascolta Davos' },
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
    person: 'balon-greyjoy',
    unit: 'chapter',
    at: 272,
    order: 51,
    words: { en: 'Her father, the late king', it: 'Il padre, il defunto re' },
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
    person: 'melisandre',
    unit: 'chapter',
    at: 272,
    order: 51,
    words: {
      en: 'She had not seen in her flames that the boy was gone',
      it: 'Nelle sue fiamme non aveva visto che il ragazzo era partito',
    },
  },
  {
    owner: 'stannis-baratheon',
    person: 'jon-snow',
    unit: 'chapter',
    at: 275,
    order: 51,
    words: {
      en: 'refuses him the Watch’s castles',
      it: 'gli rifiuta i castelli dei Guardiani',
    },
  },
  {
    owner: 'stannis-baratheon',
    person: 'janos-slynt',
    unit: 'chapter',
    at: 279,
    order: 51,
    words: { en: 'nods his approval', it: 'annuisce in segno di approvazione' },
  },
  {
    owner: 'stannis-baratheon',
    person: 'melisandre',
    unit: 'chapter',
    at: 282,
    order: 52,
    words: {
      en: 'proclaims him Azor Ahai reborn',
      it: 'lo proclama Azor Ahai rinato',
    },
  },
  {
    owner: 'stannis-baratheon',
    person: 'jon-snow',
    unit: 'chapter',
    at: 289,
    order: 53,
    words: {
      en: 'counsels him to win the mountain clans',
      it: 'conquistare i clan delle montagne',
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
  {
    owner: 'smalljon-umber',
    person: 'robb-stark',
    unit: 'chapter',
    at: 272,
    order: 53,
    words: {
      en: 'The late young king he guarded',
      it: 'Il defunto giovane re che Smalljon proteggeva',
    },
  },
  {
    owner: 'petyr-baelish',
    person: 'cersei-lannister',
    unit: 'chapter',
    at: 272,
    order: 51,
    words: {
      en: 'The king’s mother, whose downfall',
      it: 'La madre del re, della cui caduta',
    },
  },
  {
    owner: 'rickon-stark',
    person: 'osha',
    unit: 'chapter',
    at: 272,
    order: 51,
    words: {
      en: 'who took him and Shaggydog away from Winterfell',
      it: 'che ha portato via lui e Cagnaccio',
    },
  },
  {
    owner: 'osha',
    person: 'rickon-stark',
    unit: 'chapter',
    at: 272,
    order: 51,
    words: {
      en: 'whom she took away from Winterfell',
      it: 'che Osha ha portato via da Grande Inverno',
    },
  },
]

/**
 * Cards rewritten in review round 1 (#2357): a card carried into a later
 * entry, or left in force to the owner's next snapshot, where it was no
 * longer true. Each row checks the fresh words at every count from `from`
 * to `to` and that the stale ones are gone over the same counts.
 */
interface Refreshed {
  fresh: Record<Locale, string>
  from: number
  owner: string
  person: string
  /** The stale words, in the locales where they were ever filed. */
  stale: Partial<Record<Locale, string>>
  to: number
  unit: Unit
}

const REFRESHED: Refreshed[] = [
  {
    owner: 'big-walder-frey',
    person: 'ramsay-snow',
    unit: 'chapter',
    from: 284,
    to: 322,
    fresh: { en: 'serve as squires', it: 'servono come scudieri' },
    stale: { en: 'serve at the Dreadfort', it: 'servono a Forte Terrore' },
  },
  {
    owner: 'big-walder-frey',
    person: 'ramsay-snow',
    unit: 'chapter',
    from: 323,
    to: 344,
    fresh: {
      en: 'served with him until he was found dead',
      it: 'finché non è stato trovato morto',
    },
    stale: { en: 'he and his cousin serve', it: 'lui e suo cugino servono' },
  },
  {
    owner: 'little-walder-frey',
    person: 'ramsay-snow',
    unit: 'chapter',
    from: 284,
    to: 344,
    fresh: { en: 'he and Big Walder serve', it: 'lui e Grande Walder servono' },
    stale: {
      en: 'in whose service the two Frey boys are',
      it: 'al cui servizio sono i due ragazzi Frey',
    },
  },
  {
    owner: 'arnolf-karstark',
    person: 'ramsay-snow',
    unit: 'chapter',
    from: 284,
    to: 303,
    fresh: { en: 'Arnolf among them', it: 'tra cui Arnolf' },
    stale: {
      en: 'as a guest at the Dreadfort',
      it: 'come ospite a Forte Terrore',
    },
  },
  {
    owner: 'barbrey-dustin',
    person: 'roose-bolton',
    unit: 'chapter',
    from: 304,
    to: 344,
    fresh: {
      en: 'brings Theon before her at Barrowton',
      it: 'le presenta Theon come Theon Greyjoy',
    },
    stale: { en: 'whose host she lodges', it: 'il cui esercito ospita' },
  },
  {
    owner: 'davos-seaworth',
    person: 'stannis-baratheon',
    unit: 'chapter',
    from: 281,
    to: 344,
    fresh: {
      en: 'he seeks Lord Manderly’s support',
      it: 'cerca l’appoggio di lord Manderly',
    },
    stale: {
      en: 'means to reach White Harbor',
      it: 'intende raggiungere Porto Bianco',
    },
  },
  {
    owner: 'stannis-baratheon',
    person: 'roose-bolton',
    unit: 'chapter',
    from: 314,
    to: 344,
    fresh: {
      en: 'the castle Stannis marches to take',
      it: 'il castello che Stannis vuole prendere',
    },
    stale: { en: 'marches through the snow', it: 'marcia nella neve' },
  },
  {
    owner: 'asha-greyjoy',
    person: 'theon-greyjoy',
    unit: 'chapter',
    from: 298,
    to: 333,
    fresh: { en: 'A strip of his skin', it: 'Un lembo della pelle di Theon' },
    stale: { en: 'Ramsay’s prisoner', it: 'prigioniero di Ramsay' },
  },
  {
    owner: 'stannis-baratheon',
    person: 'janos-slynt',
    unit: 'chapter',
    from: 279,
    to: 313,
    fresh: { en: 'nods his approval', it: 'annuisce in segno di approvazione' },
    stale: {
      en: 'whose fawning Stannis sees through',
      it: 'le cui lusinghe non ingannano Stannis',
    },
  },
  {
    owner: 'stannis-baratheon',
    person: 'melisandre',
    unit: 'chapter',
    from: 275,
    to: 281,
    fresh: {
      en: 'at his side at Castle Black',
      it: 'al fianco di Stannis a Castello Nero',
    },
    stale: { en: 'asks again for Edric', it: 'chiede di nuovo Edric' },
  },
  {
    owner: 'ramsay-snow',
    person: 'sansa-stark',
    unit: 'episode',
    from: 54,
    to: 58,
    fresh: { en: 'who has fled to Jon', it: 'fuggita da Jon' },
    stale: { en: 'at Castle Black with Jon', it: 'a Castello Nero con Jon' },
  },
  {
    owner: 'ramsay-snow',
    person: 'jon-snow',
    unit: 'episode',
    from: 54,
    to: 58,
    fresh: { en: 'Ramsay writes to him', it: 'Ramsay gli scrive' },
    stale: {
      en: 'Sansa’s half-brother at Castle Black',
      it: 'Il fratellastro di Sansa a Castello Nero',
    },
  },
  {
    owner: 'theon-greyjoy',
    person: 'ramsay-snow',
    unit: 'episode',
    from: 52,
    to: 53,
    fresh: {
      en: 'whose hunters Brienne and Podrick',
      it: 'i cui cacciatori Brienne e Podrick',
    },
    stale: {
      en: 'hunt them through the woods',
      it: 'danno loro la caccia nel bosco',
    },
  },
  {
    owner: 'smalljon-umber',
    person: 'osha',
    unit: 'episode',
    from: 53,
    to: 58,
    fresh: {
      en: 'hands to Ramsay with Rickon',
      it: 'consegna a Ramsay insieme a Rickon',
    },
    stale: {
      en: 'brought to Winterfell with Rickon',
      it: 'portata a Grande Inverno con Rickon',
    },
  },
  {
    owner: 'rickon-stark',
    person: 'osha',
    unit: 'episode',
    from: 54,
    to: 60,
    fresh: {
      en: 'Ramsay kills her at Winterfell',
      it: 'Ramsay la uccide a Grande Inverno',
    },
    stale: {
      en: 'taken with him to Winterfell',
      it: 'portata con lui a Grande Inverno',
    },
  },
  {
    owner: 'smalljon-umber',
    person: 'rickon-stark',
    unit: 'episode',
    from: 59,
    to: 60,
    fresh: {
      en: 'whom Ramsay shoots with an arrow',
      it: 'che Ramsay colpisce con una freccia',
    },
    stale: { en: 'brings to Ramsay as a gift', it: 'porta in dono a Ramsay' },
  },
  {
    owner: 'robin-arryn',
    person: 'yohn-royce',
    unit: 'episode',
    from: 54,
    to: 60,
    fresh: {
      en: 'swears his loyalty to Robin and is spared',
      it: 'giura fedeltà a Robin e viene risparmiato',
    },
    stale: {
      en: 'now teaches him archery',
      it: 'ora gli insegna il tiro con l’arco',
    },
  },
  {
    owner: 'brienne-of-tarth',
    person: 'melisandre',
    unit: 'episode',
    from: 54,
    to: 54,
    fresh: {
      en: 'neither forgiven nor forgotten',
      it: 'non è perdonata né dimenticata',
    },
    stale: {
      en: 'does not forgive or forget',
      it: 'non perdona e non dimentica',
    },
  },
  {
    owner: 'robett-glover',
    person: 'theon-greyjoy',
    unit: 'chapter',
    from: 301,
    to: 344,
    fresh: { en: 'as Robett tells Davos', it: 'come Robett racconta a Davos' },
    stale: {
      en: 'taken at Winterfell and being flayed',
      it: 'catturato a Grande Inverno e scuoiato dai Bolton',
    },
  },
  {
    owner: 'roose-bolton',
    person: 'wyman-manderly',
    unit: 'chapter',
    from: 323,
    to: 344,
    fresh: { en: 'wounded by Hosteen Frey', it: 'colpito da Hosteen Frey' },
    stale: { en: 'cut down by Hosteen Frey' },
  },
  {
    owner: 'brienne-of-tarth',
    person: 'brynden-tully',
    unit: 'episode',
    from: 55,
    to: 57,
    fresh: {
      en: 'who took back Riverrun',
      it: 'che ha ripreso Delta delle Acque',
    },
    stale: { en: 'who holds Riverrun', it: 'che tiene Delta delle Acque' },
  },
  {
    owner: 'podrick-payne',
    person: 'brynden-tully',
    unit: 'episode',
    from: 55,
    to: 57,
    fresh: {
      en: 'who took back Riverrun',
      it: 'che ha ripreso Delta delle Acque',
    },
    stale: { en: 'who holds Riverrun', it: 'che tiene Delta delle Acque' },
  },
  {
    owner: 'petyr-baelish',
    person: 'brynden-tully',
    unit: 'episode',
    from: 55,
    to: 58,
    fresh: {
      en: 'Petyr tells her the Blackfish',
      it: 'Petyr le dice che il Pesce Nero',
    },
    stale: {
      en: 'who has retaken Riverrun',
      it: 'che ha ripreso Delta delle Acque.',
    },
  },
  {
    owner: 'yohn-royce',
    person: 'robin-arryn',
    unit: 'episode',
    from: 54,
    to: 60,
    fresh: {
      en: 'There Yohn swore his loyalty to Robin',
      it: 'Lì Yohn ha giurato fedeltà a Robin',
    },
    stale: {
      en: 'whose training Yohn oversees',
      it: 'di cui Yohn segue l’addestramento',
    },
  },
  {
    owner: 'robett-glover',
    person: 'wyman-manderly',
    unit: 'chapter',
    from: 301,
    to: 344,
    fresh: { en: 'faked Davos’s death', it: 'finto la morte di Davos' },
    stale: {
      en: 'while his son is a hostage',
      it: 'finché suo figlio è un ostaggio',
    },
  },
  {
    owner: 'stannis-baratheon',
    person: 'val',
    unit: 'chapter',
    from: 275,
    to: 288,
    fresh: {
      en: 'whom he and Jon discuss',
      it: 'di cui Stannis e Jon discutono',
    },
    stale: {
      en: 'whom Stannis meant to wed to Jon',
      it: 'che Stannis voleva dare in sposa a Jon',
    },
  },
  {
    owner: 'podrick-payne',
    person: 'theon-greyjoy',
    unit: 'episode',
    from: 51,
    to: 57,
    fresh: {
      en: 'killed a hunter who had Pod down',
      it: 'ha ucciso un cacciatore che aveva atterrato Pod',
    },
    stale: { en: 'The man fleeing with Sansa', it: 'L’uomo in fuga con Sansa' },
  },
  {
    owner: 'jeyne-poole',
    person: 'ramsay-snow',
    unit: 'chapter',
    from: 334,
    to: 344,
    fresh: {
      en: 'from whom she has fled with Theon',
      it: 'da cui Jeyne è fuggita con Theon',
    },
    stale: { en: 'will not run', it: 'non scapperà' },
  },
  {
    owner: 'theon-greyjoy',
    person: 'ramsay-snow',
    unit: 'episode',
    from: 52,
    to: 53,
    fresh: { en: 'His former master', it: 'Il suo ex padrone' },
    stale: { en: 'His master,', it: 'Il suo padrone,' },
  },
]

/**
 * Earlier stages' cards that were false from the stage's first chapter (272)
 * until the owner's first stage-6 step: each owner now opens the stage at
 * 272, and the stale words must be gone at every chapter of the stage.
 */
interface Opened {
  owner: string
  person: string
  stale: Record<Locale, string>
}

const OPENED: Opened[] = [
  {
    owner: 'big-walder-frey',
    person: 'bran-stark',
    stale: {
      en: 'The boy who holds Winterfell for Robb',
      it: 'Il ragazzo che regge Grande Inverno per Robb',
    },
  },
  {
    owner: 'big-walder-frey',
    person: 'little-walder-frey',
    stale: {
      en: 'They joust at the quintains together',
      it: 'Si esercitano insieme alla giostra',
    },
  },
  {
    owner: 'big-walder-frey',
    person: 'rickon-stark',
    stale: {
      en: 'They play monsters and maidens together',
      it: 'Giocano insieme ai mostri e alle fanciulle',
    },
  },
  {
    owner: 'little-walder-frey',
    person: 'bran-stark',
    stale: {
      en: 'The boy who holds Winterfell.',
      it: 'Il ragazzo che regge Grande Inverno.',
    },
  },
  {
    owner: 'little-walder-frey',
    person: 'shaggydog',
    stale: {
      en: 'The wolves are now kept in the godswood',
      it: 'Ora i lupi sono tenuti nel parco degli dèi',
    },
  },
  {
    owner: 'jeyne-poole',
    person: 'arya-stark',
    stale: {
      en: 'who sits at the same needlework lesson',
      it: 'che partecipa alla stessa lezione di ricamo',
    },
  },
  {
    owner: 'ramsay-snow',
    person: 'theon-greyjoy',
    stale: {
      en: 'The prince of Winterfell.',
      it: 'Il principe di Grande Inverno.',
    },
  },
  {
    owner: 'wyman-manderly',
    person: 'rodrik-cassel',
    stale: {
      en: 'Rodrik lacks the strength to stop them',
      it: 'Rodrik non ha la forza di fermarli',
    },
  },
  {
    owner: 'rickon-stark',
    person: 'osha',
    stale: { en: 'along the kingsroad', it: 'lungo la strada del re' },
  },
  {
    owner: 'osha',
    person: 'rickon-stark',
    stale: { en: 'along the kingsroad', it: 'lungo la strada del re' },
  },
  {
    owner: 'rickon-stark',
    person: 'bran-stark',
    stale: { en: 'Luwin said the two', it: 'Luwin ha detto' },
  },
  {
    owner: 'theon-greyjoy',
    person: 'luwin',
    stale: { en: 'He is cut down', it: 'Viene abbattuto' },
  },
]

/**
 * Stale words and types found in review round 3 (#2357). Each must be off
 * the owner's card on the person at every count of the stage in that unit,
 * from `from` and to `to` when a row gives them. A `type` row matches the whole type; a
 * `summary` row any part of the text.
 */
interface Stale {
  field: 'summary' | 'type'
  from?: number
  owner: string
  person: string
  stale: Record<Locale, string>
  to?: number
  unit: Unit
}

const STALE: Stale[] = [
  {
    owner: 'rickon-stark',
    person: 'osha',
    unit: 'episode',
    field: 'summary',
    from: 51,
    stale: {
      en: 'who took him and Shaggydog to the Umbers',
      it: 'che ha portato lui e Cagnaccio dagli Umber',
    },
  },
  {
    owner: 'brienne-of-tarth',
    person: 'theon-greyjoy',
    unit: 'episode',
    field: 'type',
    stale: { en: 'Sansa’s companion', it: 'Compagno di Sansa' },
  },
  {
    owner: 'big-walder-frey',
    person: 'ramsay-snow',
    unit: 'chapter',
    field: 'summary',
    from: 323,
    stale: { en: 'he and his cousin serve', it: 'lui e suo cugino servono' },
  },
  {
    owner: 'wyman-manderly',
    person: 'rodrik-cassel',
    unit: 'chapter',
    field: 'type',
    stale: { en: 'Castellan', it: 'Castellano' },
  },
  {
    owner: 'wyman-manderly',
    person: 'rodrik-cassel',
    unit: 'chapter',
    field: 'summary',
    stale: {
      en: 'Winterfell’s castellan',
      it: 'Il castellano di Grande Inverno',
    },
  },
  {
    owner: 'wolkan',
    person: 'roose-bolton',
    unit: 'episode',
    field: 'type',
    from: 52,
    stale: { en: 'Lord', it: 'Signore' },
  },
  {
    owner: 'robin-arryn',
    person: 'sansa-stark',
    unit: 'episode',
    field: 'summary',
    stale: { en: 'wed to Ramsay Bolton', it: 'sposata a Ramsay Bolton' },
  },
  {
    owner: 'davos-seaworth',
    person: 'stannis-baratheon',
    unit: 'chapter',
    field: 'summary',
    stale: {
      en: 'The king who would behead him',
      it: 'Il re che vorrebbe decapitarlo',
    },
  },
  {
    owner: 'stannis-baratheon',
    person: 'melisandre',
    unit: 'chapter',
    field: 'summary',
    stale: {
      en: 'says Tommen will be named king',
      it: 'annuncia che Tommen sarà proclamato re',
    },
  },
  {
    owner: 'petyr-baelish',
    person: 'stannis-baratheon',
    unit: 'episode',
    field: 'type',
    stale: { en: 'Claimant', it: 'Pretendente' },
  },
  {
    owner: 'asha-greyjoy',
    person: 'balon-greyjoy',
    unit: 'chapter',
    field: 'summary',
    stale: { en: 'Her father, the king', it: 'Il padre, il re' },
  },
  {
    owner: 'sansa-stark',
    person: 'theon-greyjoy',
    unit: 'episode',
    field: 'type',
    from: 52,
    stale: { en: 'Companion in flight', it: 'Compagno di fuga' },
  },
  {
    owner: 'wolkan',
    person: 'ramsay-snow',
    unit: 'episode',
    field: 'type',
    from: 59,
    stale: { en: 'Lord Bolton', it: 'Lord Bolton' },
  },
  {
    owner: 'harald-karstark',
    person: 'ramsay-snow',
    unit: 'episode',
    field: 'type',
    from: 59,
    stale: { en: 'Liege', it: 'Signore' },
  },
  {
    owner: 'theon-greyjoy',
    person: 'ramsay-snow',
    unit: 'chapter',
    field: 'type',
    from: 323,
    stale: { en: 'Master', it: 'Padrone' },
  },
  {
    owner: 'ramsay-snow',
    person: 'little-walder-frey',
    unit: 'chapter',
    field: 'type',
    from: 323,
    stale: { en: 'Squire', it: 'Scudiero' },
  },
  {
    owner: 'theon-greyjoy',
    person: 'little-walder-frey',
    unit: 'chapter',
    field: 'type',
    from: 323,
    stale: { en: 'Ramsay’s squire', it: 'Scudiero di Ramsay' },
  },
  {
    owner: 'arnolf-karstark',
    person: 'ramsay-snow',
    unit: 'chapter',
    field: 'type',
    stale: { en: 'Host', it: 'Ospite' },
  },
  {
    owner: 'big-walder-frey',
    person: 'theon-greyjoy',
    unit: 'chapter',
    field: 'type',
    stale: { en: 'Prisoner', it: 'Prigioniero' },
  },
  {
    owner: 'little-walder-frey',
    person: 'theon-greyjoy',
    unit: 'chapter',
    field: 'type',
    stale: { en: 'Prisoner', it: 'Prigioniero' },
  },
  {
    owner: 'sansa-stark',
    person: 'petyr-baelish',
    unit: 'episode',
    field: 'summary',
    from: 57,
    to: 58,
    stale: { en: 'Vale', it: 'Valle' },
  },
  {
    owner: 'harald-karstark',
    person: 'ramsay-snow',
    unit: 'episode',
    field: 'summary',
    stale: { en: 'fed Walda', it: 'dava Walda' },
  },
  {
    owner: 'davos-seaworth',
    person: 'joffrey-baratheon',
    unit: 'chapter',
    field: 'type',
    stale: { en: 'Rival king', it: 'Re rivale' },
  },
  {
    owner: 'davos-seaworth',
    person: 'robb-stark',
    unit: 'chapter',
    field: 'type',
    stale: { en: 'Slandered king', it: 'Re calunniato' },
  },
  {
    owner: 'robett-glover',
    person: 'robb-stark',
    unit: 'chapter',
    field: 'type',
    stale: { en: 'King', it: 'Re' },
  },
  {
    owner: 'robett-glover',
    person: 'robb-stark',
    unit: 'episode',
    field: 'type',
    stale: { en: 'King', it: 'Re' },
  },
  {
    owner: 'wyman-manderly',
    person: 'robb-stark',
    unit: 'chapter',
    field: 'type',
    stale: { en: 'King', it: 'Re' },
  },
  {
    owner: 'smalljon-umber',
    person: 'robb-stark',
    unit: 'chapter',
    field: 'type',
    stale: { en: 'King', it: 'Re' },
  },
  {
    owner: 'jeyne-poole',
    person: 'arya-stark',
    unit: 'chapter',
    field: 'summary',
    stale: { en: 'with whom they once', it: 'con cui un tempo' },
  },
  {
    owner: 'sansa-stark',
    person: 'ramsay-snow',
    unit: 'episode',
    field: 'type',
    from: 59,
    stale: { en: 'Husband', it: 'Marito' },
  },
  {
    owner: 'petyr-baelish',
    person: 'cersei-lannister',
    unit: 'chapter',
    field: 'type',
    stale: { en: 'Queen regent', it: 'Regina reggente' },
  },
  {
    owner: 'wolkan',
    person: 'walda-frey',
    unit: 'episode',
    field: 'type',
    from: 52,
    stale: { en: 'Lady Bolton', it: 'Lady Bolton' },
  },
  {
    owner: 'wolkan',
    person: 'myranda',
    unit: 'episode',
    field: 'type',
    stale: { en: 'Ramsay’s lover', it: 'Amante di Ramsay' },
  },
  {
    owner: 'sansa-stark',
    person: 'jon-snow',
    unit: 'episode',
    field: 'summary',
    stale: { en: 'their parents’', it: 'dei loro genitori' },
  },
  {
    owner: 'yohn-royce',
    person: 'jon-snow',
    unit: 'episode',
    field: 'summary',
    stale: { en: 'kneels', it: 'inginocchia' },
  },
  {
    owner: 'arnolf-karstark',
    person: 'theon-greyjoy',
    unit: 'chapter',
    field: 'type',
    stale: { en: 'Stark’s ward', it: 'Pupillo di Stark' },
  },
  {
    owner: 'arnolf-karstark',
    person: 'theon-greyjoy',
    unit: 'chapter',
    field: 'summary',
    stale: { en: 'knows for Stark’s ward', it: 'riconosce il pupillo' },
  },
  {
    owner: 'ramsay-snow',
    person: 'arnolf-karstark',
    unit: 'chapter',
    field: 'summary',
    stale: { en: 'for Stark’s ward', it: 'in Reek il pupillo' },
  },
  {
    owner: 'theon-greyjoy',
    person: 'arnolf-karstark',
    unit: 'chapter',
    field: 'summary',
    stale: { en: 'for Stark’s ward', it: 'distrutto il pupillo' },
  },
  {
    owner: 'theon-greyjoy',
    person: 'wex-pyke',
    unit: 'chapter',
    field: 'type',
    stale: { en: 'Squire', it: 'Scudiero' },
  },
  {
    owner: 'theon-greyjoy',
    person: 'luwin',
    unit: 'chapter',
    field: 'type',
    stale: { en: 'Maester', it: 'Maestro' },
  },
  {
    owner: 'theon-greyjoy',
    person: 'rodrik-cassel',
    unit: 'chapter',
    field: 'type',
    stale: { en: 'Enemy', it: 'Nemico' },
  },
  {
    owner: 'osha',
    person: 'luwin',
    unit: 'chapter',
    field: 'type',
    stale: { en: 'Maester', it: 'Maestro' },
  },
  {
    owner: 'osha',
    person: 'jojen-reed',
    unit: 'episode',
    field: 'summary',
    stale: { en: 'who means to take Bran', it: 'che vuole portare Bran' },
  },
  {
    owner: 'osha',
    person: 'bran-stark',
    unit: 'episode',
    field: 'summary',
    stale: { en: 'who goes on beyond', it: 'che prosegue oltre' },
  },
  {
    owner: 'rickon-stark',
    person: 'osha',
    unit: 'episode',
    field: 'summary',
    stale: {
      en: 'who takes him and Shaggydog',
      it: 'che porta lui e Cagnaccio',
    },
  },
  {
    owner: 'theon-greyjoy',
    person: 'ramsay-snow',
    unit: 'chapter',
    field: 'summary',
    stale: { en: 'was dead, and he was', it: 'era morto, e lui era' },
  },
  {
    owner: 'yohn-royce',
    person: 'jon-snow',
    unit: 'episode',
    field: 'summary',
    stale: { en: 'to whom Yohn objects', it: 'a cui Yohn contesta' },
  },
]

/** Card types retyped in review round 1, held over the same kind of range. */
interface Retyped {
  from: number
  owner: string
  person: string
  to: number
  type: Record<Locale, string>
  unit: Unit
}

const RETYPED: Retyped[] = [
  {
    owner: 'ramsay-snow',
    person: 'myranda',
    unit: 'episode',
    from: 51,
    to: 52,
    type: { en: 'Late lover', it: 'Defunta amante' },
  },
  {
    owner: 'rickon-stark',
    person: 'osha',
    unit: 'episode',
    from: 54,
    to: 60,
    type: { en: 'Late guardian', it: 'Defunta protettrice' },
  },
  {
    owner: 'theon-greyjoy',
    person: 'ramsay-snow',
    unit: 'chapter',
    from: 334,
    to: 344,
    type: { en: 'Former master', it: 'Ex padrone' },
  },
  {
    owner: 'big-walder-frey',
    person: 'theon-greyjoy',
    unit: 'chapter',
    from: 304,
    to: 322,
    type: { en: 'Ramsay’s servant', it: 'Servo di Ramsay' },
  },
  {
    owner: 'robett-glover',
    person: 'theon-greyjoy',
    unit: 'chapter',
    from: 301,
    to: 344,
    type: { en: 'Turncloak', it: 'Voltagabbana' },
  },
  {
    owner: 'barbrey-dustin',
    person: 'roose-bolton',
    unit: 'chapter',
    from: 304,
    to: 344,
    type: { en: 'Warden of the North', it: 'Protettore del Nord' },
  },
  {
    owner: 'roose-bolton',
    person: 'barbrey-dustin',
    unit: 'chapter',
    from: 304,
    to: 317,
    type: { en: 'Ally', it: 'Alleata' },
  },
  {
    owner: 'jeyne-poole',
    person: 'roose-bolton',
    unit: 'chapter',
    from: 292,
    to: 333,
    type: { en: 'Ramsay’s father', it: 'Padre di Ramsay' },
  },
  {
    owner: 'robin-arryn',
    person: 'yohn-royce',
    unit: 'episode',
    from: 54,
    to: 60,
    type: { en: 'Lord of Runestone', it: 'Lord di Runestone' },
  },
  {
    owner: 'roose-bolton',
    person: 'stannis-baratheon',
    unit: 'episode',
    from: 51,
    to: 51,
    type: { en: 'Defeated claimant', it: 'Pretendente sconfitto' },
  },
  {
    owner: 'smalljon-umber',
    person: 'osha',
    unit: 'episode',
    from: 53,
    to: 58,
    type: { en: 'Wildling', it: 'Bruta' },
  },
  {
    owner: 'brienne-of-tarth',
    person: 'davos-seaworth',
    unit: 'episode',
    from: 54,
    to: 54,
    type: { en: 'Stannis’s former Hand', it: 'Ex Primo Cavaliere di Stannis' },
  },
  {
    owner: 'ramsay-snow',
    person: 'osha',
    unit: 'episode',
    from: 54,
    to: 58,
    type: { en: 'Wildling', it: 'Bruta' },
  },
  {
    owner: 'ramsay-snow',
    person: 'rickon-stark',
    unit: 'episode',
    from: 59,
    to: 60,
    type: { en: 'Youngest Stark', it: 'Il più giovane degli Stark' },
  },
  {
    owner: 'smalljon-umber',
    person: 'rickon-stark',
    unit: 'episode',
    from: 59,
    to: 60,
    type: { en: 'Youngest Stark', it: 'Il più giovane degli Stark' },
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

const { archive } = loadedSeries('game-of-thrones')

/** The owners this file pins. */
const OWNERS = [...new Set(PINS.map(({ owner }) => owner))]

const UNITS: Unit[] = ['episode', 'chapter']

/** The first count of stage 6 in each unit. */
const FIRST: Record<Unit, number> = { episode: 51, chapter: 272 }

/** The last count of stage 6 in each unit. */
const EDGE: Record<Unit, number> = { episode: 60, chapter: 344 }

/** An owner's card on a person at a count, if any. */
function cardAt(
  [owner, person]: [string, string],
  [unit, count]: [Unit, number],
  locale: Locale,
): RelationshipView | undefined {
  return relationshipsPage(
    owner,
    readerFor(archive, bookmarkAt(unit, count), locale),
  ).find((relation) => relation.person.id === person)
}

/** One of an owner's snapshots told in a unit, at its count. */
interface Step {
  count: number
  value: Relationship[]
}

/**
 * The last count a pinned step's card holds in its unit. A later snapshot
 * that restates the same card keeps it in force, so the range runs on
 * through every snapshot that reuses it, up to one before the first that
 * drops it, or to the stage's edge.
 */
function lastOf({ owner, person, unit, at }: RelationshipPin): number {
  const entity = archive.getCharacter(owner)
  if (entity === undefined) {
    throw new Error(`${owner} is not a character`)
  }
  const steps = archive
    .datedOf(entity, 'relationships')
    .filter((entry) => toldIn(entry, unit))
    .flatMap((entry): Step[] => {
      const count = unit === 'episode' ? entry.episode : entry.chapter

      return count === undefined ? [] : [{ count, value: entry.value }]
    })
    .toSorted((a, b) => a.count - b.count)
  const card = steps
    .find((step) => step.count === at)
    ?.value.find((relation) => relation.character === person)
  const dropped = steps.find(
    (step) =>
      step.count > at && (card === undefined || !step.value.includes(card)),
  )

  return (dropped?.count ?? EDGE[unit] + 1) - 1
}

/** One card in force on an owner's page, over the counts it holds. */
interface InForce {
  card: Relationship
  counts: number[]
}

/**
 * Every card an owner's page shows in a unit during the stage, each over the
 * counts its snapshot is in force: from the snapshot (or the stage's first
 * count) to one before the next snapshot told in that unit (or the edge). A
 * card that leaves and comes back is followed in each snapshot that has it.
 */
function inForce(owner: string, unit: Unit): InForce[] {
  const entity = archive.getCharacter(owner)
  if (entity === undefined) {
    throw new Error(`${owner} is not a character`)
  }
  const byCount = new Map<number, Relationship[]>()
  for (const entry of archive.datedOf(entity, 'relationships')) {
    const count = unit === 'episode' ? entry.episode : entry.chapter
    if (count !== undefined && toldIn(entry, unit)) {
      byCount.set(count, entry.value)
    }
  }
  const steps = [...byCount].toSorted(([a], [b]) => a - b)

  return steps.flatMap(([count, value], index) => {
    const next = steps[index + 1]?.[0] ?? EDGE[unit] + 1
    const counts = countsOf(
      Math.max(count, FIRST[unit]),
      Math.min(next - 1, EDGE[unit]),
    )

    return counts.length === 0 ? [] : value.map((card) => ({ card, counts }))
  })
}

/** The counts from `from` to `to`, both included. */
function countsOf(from: number, to: number): number[] {
  return Array.from({ length: to - from + 1 }, (_, index) => from + index)
}

/**
 * Owners whose stage-6 steps two groups share, by medium: Davos's book
 * steps are this group's, his show steps the Wall's (#1964).
 */
const SPLIT: Partial<Record<string, Unit>> = { 'davos-seaworth': 'chapter' }

/**
 * Steps of this group's owners that another table pins: Theon and
 * Yara at Pyke and the kingsmoot, Brienne and Podrick at Riverrun, are the
 * Riverlands and Iron Islands group's (#1970); Theon's and Yara's from "The
 * Broken Man" (57) are Meereen's (#1968).
 */
const PINNED_ELSEWHERE: Partial<Record<string, string[]>> = {
  'asha-greyjoy': [
    'episode 52',
    'episode 54',
    'episode 55',
    'episode 57',
    'episode 59',
  ],
  'brienne-of-tarth': ['chapter 320', 'episode 58'],
  // Little Walder's stage opening (272) brings no words a pin can catch in
  // both locales: it drops Luwin, and the cards it carries open at 120, 124
  // and 143, pinned in thronesOlderPresentStatesBooks.test.ts (#2726).
  'little-walder-frey': ['chapter 272'],
  'podrick-payne': ['episode 58'],
  'theon-greyjoy': ['episode 54', 'episode 55', 'episode 57', 'episode 59'],
}

describe('Game of Thrones sixth-stage North pin table', () => {
  it.each([...new Set(PINS.map(({ owner }) => owner))])(
    'lists a row for every stage-6 entry of %s',
    (owner) => {
      expect(
        pinnedSteps(PINS, owner).toSorted((a, b) => a.localeCompare(b)),
      ).toStrictEqual(
        stageSixSteps(owner)
          .filter((step) => {
            const unit = SPLIT[owner]

            return (
              (unit === undefined || step.startsWith(unit))
              && !(PINNED_ELSEWHERE[owner] ?? []).includes(step)
            )
          })
          .toSorted((a, b) => a.localeCompare(b)),
      )
    },
  )
})

describe.each(LOCALES)(
  'Game of Thrones sixth-stage North relationships in %s',
  (locale) => {
    checkPins(PINS, locale)

    it.each(PINS)(
      'holds $owner’s step on $person from $unit $at until a snapshot drops it',
      (pin) => {
        const counts = countsOf(pin.at, lastOf(pin))
        for (const count of counts) {
          expect(
            cardAt([pin.owner, pin.person], [pin.unit, count], locale)?.summary,
            `${pin.unit} ${String(count)}`,
          ).toContain(pin.words[locale])
        }
      },
    )

    it.each(REFRESHED)(
      'keeps $owner’s card on $person true from $unit $from to $to',
      ({ owner, person, unit, from, to, fresh, stale }) => {
        for (const count of countsOf(from, to)) {
          const summary =
            cardAt([owner, person], [unit, count], locale)?.summary ?? ''

          expect(summary, `${unit} ${String(count)}`).toContain(fresh[locale])
          const gone = stale[locale]

          expect(
            gone === undefined || !summary.includes(gone),
            `${unit} ${String(count)}: ${gone ?? ''}`,
          ).toBe(true)
        }
      },
    )

    it.each(OWNERS.flatMap((owner) => UNITS.map((unit) => ({ owner, unit }))))(
      'keeps every card on $owner’s $unit page unchanged while it is in force',
      ({ owner, unit }) => {
        for (const { card, counts } of inForce(owner, unit)) {
          for (const count of counts) {
            const shown = cardAt([owner, card.character], [unit, count], locale)
            const where = `${card.character} at ${unit} ${String(count)}`

            expect(shown?.summary, where).toBe(card.summary[locale])
            expect(shown?.type, where).toBe(card.type[locale])
          }
        }
      },
    )

    it.each(STALE)(
      'keeps the stale $field off $owner’s card on $person',
      ({ owner, person, unit, field, from, to, stale }) => {
        const counts = countsOf(from ?? FIRST[unit], to ?? EDGE[unit])

        for (const count of counts) {
          const shown = cardAt([owner, person], [unit, count], locale)
          const where = `${unit} ${String(count)}`

          const carried =
            field === 'type' ?
              shown?.type === stale[locale]
            : (shown?.summary ?? '').includes(stale[locale])

          expect(carried, where).toBe(false)
        }
      },
    )

    it.each(OPENED)(
      'keeps $owner’s earlier card on $person out of the whole stage',
      ({ owner, person, stale }) => {
        for (const count of countsOf(FIRST.chapter, EDGE.chapter)) {
          expect(
            cardAt([owner, person], ['chapter', count], locale)?.summary ?? '',
            `chapter ${String(count)}`,
          ).not.toContain(stale[locale])
        }
      },
    )

    it.each(RETYPED)(
      'types $owner’s card on $person from $unit $from to $to',
      ({ owner, person, unit, from, to, type }) => {
        for (const count of countsOf(from, to)) {
          expect(
            cardAt([owner, person], [unit, count], locale)?.type,
            `${unit} ${String(count)}`,
          ).toBe(type[locale])
        }
      },
    )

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

    it('drops the cards whose people are gone by the next snapshot', () => {
      expect(people('petyr-baelish', ['episode', 60], locale)).not.toContain(
        'ramsay-snow',
      )
      expect(people('big-walder-frey', ['chapter', 323], locale)).not.toContain(
        'theon-greyjoy',
      )
      expect(people('arnolf-karstark', ['chapter', 304], locale)).not.toContain(
        'ramsay-snow',
      )
      expect(
        people('stannis-baratheon', ['chapter', 289], locale),
      ).not.toContain('val')
      expect(
        people('stannis-baratheon', ['chapter', 282], locale),
      ).not.toContain('mance-rayder')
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
