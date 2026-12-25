import { describe, expect, it } from 'vitest'

import { LOCALES } from '~/i18n/locales'
import {
  checkHeld,
  checkPins,
  type HeldRow,
  people,
  pinnedSteps,
  type RelationshipPin,
  stageSixSteps,
} from '~/test/thronesRelationships'

// The sixth stage in the Riverlands and the Iron Islands (#1970): one step
// per row, in the unit that tells it, and the count of the other medium that
// orders its entry. `checkPins` checks each row at its pin, one count before
// it, and in the other medium. Every stage-6 entry has a row for each card it
// brings in. Theon’s and Asha’s show sides from "The Broken Man" (57) are
// Meereen’s (#1968) and their book sides the North’s (#1965), as are
// Brienne’s and Podrick’s show sides to 56, so only this group's steps of
// those owners are listed. Jaime sits in the King’s Landing row (#1963),
// which leaves these steps to this table.
const PINS: RelationshipPin[] = [
  {
    owner: 'theon-greyjoy',
    person: 'asha-greyjoy',
    unit: 'episode',
    at: 54,
    order: 334,
    words: { en: 'will help her win it', it: 'che aiuterà Yara a ottenerla' },
  },
  {
    owner: 'theon-greyjoy',
    person: 'balon-greyjoy',
    unit: 'episode',
    at: 54,
    order: 334,
    words: { en: 'death when he comes home', it: 'Balon quando torna a casa' },
  },
  {
    owner: 'theon-greyjoy',
    person: 'ramsay-snow',
    unit: 'episode',
    at: 54,
    order: 334,
    words: {
      en: 'fled from Ramsay with Sansa',
      it: 'da Ramsay insieme a Sansa',
    },
  },
  {
    owner: 'theon-greyjoy',
    person: 'sansa-stark',
    unit: 'episode',
    at: 54,
    order: 334,
    words: { en: 'Brienne and rode for home', it: 'ed è tornato a casa' },
  },
  {
    owner: 'theon-greyjoy',
    person: 'asha-greyjoy',
    unit: 'episode',
    at: 55,
    order: 298,
    words: { en: 'much of the Iron Fleet', it: 'parte della Flotta di Ferro' },
  },
  {
    owner: 'theon-greyjoy',
    person: 'euron-greyjoy',
    unit: 'episode',
    at: 55,
    order: 298,
    words: {
      en: 'before Euron can kill them',
      it: 'prima che Euron possa ucciderli',
    },
  },
  {
    owner: 'jaime-lannister',
    person: 'brynden-tully',
    unit: 'episode',
    at: 57,
    order: 259,
    words: { en: 'has food for two years', it: 'ha cibo per due anni' },
  },
  {
    owner: 'jaime-lannister',
    person: 'edmure-tully',
    unit: 'episode',
    at: 57,
    order: 259,
    words: {
      en: 'out of the Freys’ hands',
      it: 'l’assedio dalle mani dei Frey',
    },
  },
  {
    owner: 'jaime-lannister',
    person: 'bronn',
    unit: 'episode',
    at: 57,
    order: 259,
    words: {
      en: 'the Lannister army to Riverrun',
      it: 'fino a Delta delle Acque',
    },
  },
  {
    owner: 'jaime-lannister',
    person: 'brienne-of-tarth',
    unit: 'episode',
    at: 58,
    order: 270,
    words: { en: 'castle, Jaime waves to her', it: 'la saluta con la mano' },
  },
  {
    owner: 'jaime-lannister',
    person: 'edmure-tully',
    unit: 'episode',
    at: 58,
    order: 270,
    words: {
      en: 'Edmure has the gates opened',
      it: 'Edmure fa aprire le porte',
    },
  },
  {
    owner: 'jaime-lannister',
    person: 'brynden-tully',
    unit: 'episode',
    at: 58,
    order: 270,
    words: {
      en: 'to fight and was killed',
      it: 'combattere ed è stato ucciso',
    },
  },
  {
    owner: 'jaime-lannister',
    person: 'cersei-lannister',
    unit: 'episode',
    at: 58,
    order: 270,
    words: { en: 'who stood in the way', it: 'che si mettessero in mezzo' },
  },
  {
    owner: 'jaime-lannister',
    person: 'cersei-lannister',
    unit: 'episode',
    at: 60,
    order: 344,
    words: {
      en: 'Queen of the Seven Kingdoms',
      it: 'a regina dei Sette Regni',
    },
  },
  {
    owner: 'jaime-lannister',
    person: 'tommen-baratheon',
    unit: 'episode',
    at: 60,
    order: 344,
    words: {
      en: 'after the Great Sept burned',
      it: 'del Grande Tempio di Baelor',
    },
  },
  {
    owner: 'jaime-lannister',
    person: 'walder-frey',
    unit: 'episode',
    at: 60,
    order: 344,
    words: {
      en: 'the hall of the Twins',
      it: 'nella sala delle Torri Gemelle',
    },
  },
  {
    owner: 'jaime-lannister',
    person: 'bronn',
    unit: 'episode',
    at: 60,
    order: 344,
    words: {
      en: 'army back to King’s Landing',
      it: 'l’esercito ad Approdo del Re',
    },
  },
  {
    owner: 'jaime-lannister',
    person: 'brienne-of-tarth',
    unit: 'chapter',
    at: 320,
    order: 58,
    words: {
      en: 'Hound will kill the girl',
      it: 'il Mastino ucciderà la ragazza',
    },
  },
  {
    owner: 'bronn',
    person: 'jaime-lannister',
    unit: 'episode',
    at: 51,
    order: 344,
    words: {
      en: 'Bronn sail home with Jaime',
      it: 'tornasse a casa con Jaime',
    },
  },
  {
    owner: 'bronn',
    person: 'trystane-martell',
    unit: 'episode',
    at: 51,
    order: 344,
    words: {
      en: 'Trystane when Ellaria seized Dorne',
      it: 'quando Ellaria ha preso Dorne',
    },
  },
  {
    owner: 'bronn',
    person: 'areo-hotah',
    unit: 'episode',
    at: 51,
    order: 344,
    words: {
      en: 'back when Ellaria seized Dorne',
      it: 'quando Ellaria ha preso Dorne',
    },
  },
  {
    owner: 'bronn',
    person: 'jaime-lannister',
    unit: 'episode',
    at: 57,
    order: 259,
    words: {
      en: 'out of the Freys’ hands',
      it: 'l’assedio dalle mani dei Frey',
    },
  },
  {
    owner: 'bronn',
    person: 'podrick-payne',
    unit: 'episode',
    at: 58,
    order: 270,
    words: {
      en: 'teach him to fight dirty',
      it: 'di insegnargli a combattere sporco',
    },
  },
  {
    owner: 'bronn',
    person: 'jaime-lannister',
    unit: 'episode',
    at: 60,
    order: 344,
    words: {
      en: 'find the Great Sept destroyed',
      it: 'Grande Tempio di Baelor distrutto',
    },
  },
  {
    owner: 'podrick-payne',
    person: 'brienne-of-tarth',
    unit: 'episode',
    at: 58,
    order: 344,
    words: { en: 'and the two row away', it: 'due si allontanano a remi' },
  },
  {
    owner: 'podrick-payne',
    person: 'bronn',
    unit: 'episode',
    at: 58,
    order: 344,
    words: {
      en: 'a lesson in fighting dirty',
      it: 'una lezione di combattimento sporco',
    },
  },
  {
    owner: 'podrick-payne',
    person: 'brynden-tully',
    unit: 'episode',
    at: 58,
    order: 344,
    words: { en: 'to fight, and was killed', it: 'finché non è stato ucciso' },
  },
  {
    owner: 'podrick-payne',
    person: 'sansa-stark',
    unit: 'episode',
    at: 58,
    order: 344,
    words: {
      en: 'the Blackfish will not help',
      it: 'il Pesce Nero non aiuterà',
    },
  },
  {
    owner: 'brynden-tully',
    person: 'jaime-lannister',
    unit: 'episode',
    at: 57,
    order: 259,
    words: {
      en: 'men would die taking it',
      it: 'dei Lannister morirebbero per prenderla',
    },
  },
  {
    owner: 'brynden-tully',
    person: 'edmure-tully',
    unit: 'episode',
    at: 57,
    order: 259,
    words: {
      en: 'and Brynden calls their bluff',
      it: 'Brynden non cede al ricatto',
    },
  },
  {
    owner: 'brynden-tully',
    person: 'brienne-of-tarth',
    unit: 'episode',
    at: 58,
    order: 264,
    words: {
      en: 'and stays behind to fight',
      it: 'barca e resta a combattere',
    },
  },
  {
    owner: 'brynden-tully',
    person: 'edmure-tully',
    unit: 'episode',
    at: 58,
    order: 264,
    words: {
      en: 'Riverrun and to seize Brynden',
      it: 'Acque e di catturare Brynden',
    },
  },
  {
    owner: 'brynden-tully',
    person: 'jaime-lannister',
    unit: 'episode',
    at: 58,
    order: 264,
    words: {
      en: 'Edmure yields Riverrun to Jaime',
      it: 'Delta delle Acque a Jaime',
    },
  },
  {
    owner: 'brynden-tully',
    person: 'sansa-stark',
    unit: 'episode',
    at: 58,
    order: 264,
    words: {
      en: 'leave Riverrun to help her',
      it: 'Delta delle Acque per aiutarla',
    },
  },
  {
    owner: 'brynden-tully',
    person: 'podrick-payne',
    unit: 'episode',
    at: 58,
    order: 264,
    words: {
      en: 'Brienne as the castle falls',
      it: 'Brienne mentre il castello cade',
    },
  },
  {
    owner: 'edmure-tully',
    person: 'walder-frey',
    unit: 'episode',
    at: 56,
    order: 344,
    words: {
      en: 'to use against the Blackfish',
      it: 'usarlo contro il Pesce Nero',
    },
  },
  {
    owner: 'edmure-tully',
    person: 'brynden-tully',
    unit: 'episode',
    at: 56,
    order: 344,
    words: {
      en: 'retaken Riverrun from the Freys',
      it: 'Delta delle Acque ai Frey',
    },
  },
  {
    owner: 'edmure-tully',
    person: 'roslin-frey',
    unit: 'episode',
    at: 56,
    order: 344,
    words: {
      en: 'the night of the slaughter',
      it: 'Gemelle la notte del massacro',
    },
  },
  {
    owner: 'edmure-tully',
    person: 'jaime-lannister',
    unit: 'episode',
    at: 58,
    order: 270,
    words: {
      en: 'Edmure had the gates opened',
      it: 'ha fatto aprire le porte',
    },
  },
  {
    owner: 'edmure-tully',
    person: 'brynden-tully',
    unit: 'episode',
    at: 58,
    order: 270,
    words: {
      en: 'to fight and was killed',
      it: 'combattere ed è stato ucciso',
    },
  },
  {
    owner: 'edmure-tully',
    person: 'roslin-frey',
    unit: 'episode',
    at: 58,
    order: 270,
    words: { en: 'since borne Edmure a son', it: 'dato a Edmure un figlio' },
  },
  {
    owner: 'edmure-tully',
    person: 'walder-frey',
    unit: 'episode',
    at: 60,
    order: 344,
    words: {
      en: 'the hall of the Twins',
      it: 'nella sala delle Torri Gemelle',
    },
  },
  {
    owner: 'walder-frey',
    person: 'brynden-tully',
    unit: 'episode',
    at: 51,
    order: 344,
    words: {
      en: 'before the slaughter began',
      it: 'prima che cominciasse il massacro',
    },
  },
  {
    owner: 'walder-frey',
    person: 'edmure-tully',
    unit: 'episode',
    at: 51,
    order: 344,
    words: {
      en: 'the night of the slaughter',
      it: 'Gemelle la notte del massacro',
    },
  },
  {
    owner: 'walder-frey',
    person: 'brynden-tully',
    unit: 'episode',
    at: 56,
    order: 344,
    words: {
      en: 'orders the castle taken back',
      it: 'ordina di riprendere il castello',
    },
  },
  {
    owner: 'walder-frey',
    person: 'edmure-tully',
    unit: 'episode',
    at: 56,
    order: 344,
    words: { en: 'that Edmure is going home', it: 'che Edmure torna a casa' },
  },
  {
    owner: 'walder-frey',
    person: 'jaime-lannister',
    unit: 'episode',
    at: 58,
    order: 270,
    words: { en: 'Riverrun back for the Freys', it: 'delle Acque per i Frey' },
  },
  {
    owner: 'walder-frey',
    person: 'brynden-tully',
    unit: 'episode',
    at: 58,
    order: 270,
    words: {
      en: 'it. Brynden was killed there',
      it: 'Brynden è stato ucciso lì',
    },
  },
  {
    owner: 'walder-frey',
    person: 'edmure-tully',
    unit: 'episode',
    at: 58,
    order: 270,
    words: {
      en: 'used to make Riverrun yield',
      it: 'far cedere Delta delle Acque',
    },
  },
  {
    owner: 'walder-frey',
    person: 'jaime-lannister',
    unit: 'episode',
    at: 60,
    order: 344,
    words: { en: 'scorns him and walks out', it: 'disprezza e se ne va' },
  },
  {
    owner: 'walder-frey',
    person: 'arya-stark',
    unit: 'episode',
    at: 60,
    order: 344,
    words: { en: 'Stark, and cuts his throat', it: 'e gli taglia la gola' },
  },
  {
    owner: 'walder-frey',
    person: 'lothar-frey',
    unit: 'episode',
    at: 60,
    order: 344,
    words: {
      en: 'the pie served to Walder',
      it: 'nel pasticcio servito a Walder',
    },
  },
  {
    owner: 'walder-frey',
    person: 'walder-rivers',
    unit: 'episode',
    at: 60,
    order: 344,
    words: {
      en: 'the pie served to Walder',
      it: 'nel pasticcio servito a Walder',
    },
  },
  {
    owner: 'walder-frey',
    person: 'edmure-tully',
    unit: 'episode',
    at: 60,
    order: 344,
    words: {
      en: 'that Riverrun has been yielded',
      it: 'delle Acque è stata ceduta',
    },
  },
  {
    owner: 'sandor-clegane',
    person: 'beric-dondarrion',
    unit: 'episode',
    at: 58,
    order: 344,
    words: {
      en: 'Sandor to join the Brotherhood',
      it: 'Sandor di unirsi alla Fratellanza',
    },
  },
  {
    owner: 'sandor-clegane',
    person: 'thoros-of-myr',
    unit: 'episode',
    at: 58,
    order: 344,
    words: {
      en: 'Sandor lets them hang instead',
      it: 'Sandor si accontenta di impiccarli',
    },
  },
  {
    owner: 'beric-dondarrion',
    person: 'sandor-clegane',
    unit: 'episode',
    at: 58,
    order: 344,
    words: {
      en: 'Sandor to join the Brotherhood',
      it: 'Sandor di unirsi alla Fratellanza',
    },
  },
  {
    owner: 'thoros-of-myr',
    person: 'sandor-clegane',
    unit: 'episode',
    at: 58,
    order: 344,
    words: {
      en: 'hangs two of them instead',
      it: 'così Sandor ne impicca due',
    },
  },
  {
    owner: 'balon-greyjoy',
    person: 'asha-greyjoy',
    unit: 'episode',
    at: 52,
    order: 227,
    words: { en: 'he will make another heir', it: 'si farà un altro erede' },
  },
  {
    owner: 'balon-greyjoy',
    person: 'theon-greyjoy',
    unit: 'episode',
    at: 52,
    order: 227,
    words: {
      en: 'for the men it cost',
      it: 'nell’assalto per liberare il fratello',
    },
  },
  {
    owner: 'asha-greyjoy',
    person: 'balon-greyjoy',
    unit: 'episode',
    at: 52,
    order: 227,
    words: {
      en: 'must choose the next ruler',
      it: 'dovrà sceglierlo l’acclamazione di re',
    },
  },
  {
    owner: 'asha-greyjoy',
    person: 'theon-greyjoy',
    unit: 'episode',
    at: 52,
    order: 227,
    words: { en: 'men that Theon was dead', it: 'uomini che Theon era morto' },
  },
  {
    owner: 'asha-greyjoy',
    person: 'ramsay-snow',
    unit: 'episode',
    at: 52,
    order: 227,
    words: {
      en: 'sent her father a piece of Theon',
      it: 'ha mandato a Balon un pezzo di Theon',
    },
  },
  {
    owner: 'asha-greyjoy',
    person: 'theon-greyjoy',
    unit: 'episode',
    at: 54,
    order: 334,
    words: {
      en: 'will help Yara win it',
      it: 'voler aiutare Yara a ottenerla',
    },
  },
  {
    owner: 'asha-greyjoy',
    person: 'euron-greyjoy',
    unit: 'episode',
    at: 55,
    order: 298,
    words: { en: 'ships to hunt them down', it: 'per dar loro la caccia' },
  },
  {
    owner: 'asha-greyjoy',
    person: 'theon-greyjoy',
    unit: 'episode',
    at: 55,
    order: 298,
    words: { en: 'Yara and the best ships', it: 'Yara e le navi migliori' },
  },
  {
    owner: 'asha-greyjoy',
    person: 'balon-greyjoy',
    unit: 'episode',
    at: 55,
    order: 298,
    words: {
      en: 'kingsmoot Euron admits the killing',
      it: 'Euron ammette di averlo ucciso',
    },
  },
  {
    owner: 'asha-greyjoy',
    person: 'aeron-greyjoy',
    unit: 'episode',
    at: 55,
    order: 298,
    words: {
      en: 'revives, Aeron crowns him king',
      it: 'vita Aeron lo incorona re',
    },
  },
  {
    owner: 'aeron-greyjoy',
    person: 'euron-greyjoy',
    unit: 'episode',
    at: 55,
    order: 245,
    words: {
      en: 'revives, Aeron crowns him king',
      it: 'vita, Aeron lo incorona re',
    },
  },
  {
    owner: 'aeron-greyjoy',
    person: 'asha-greyjoy',
    unit: 'episode',
    at: 55,
    order: 245,
    words: {
      en: 'Theon when Euron is chosen',
      it: 'Theon quando viene scelto Euron',
    },
  },
  {
    owner: 'aeron-greyjoy',
    person: 'theon-greyjoy',
    unit: 'episode',
    at: 55,
    order: 245,
    words: {
      en: 'Yara when Euron is chosen',
      it: 'Yara quando viene scelto Euron',
    },
  },
  {
    owner: 'aeron-greyjoy',
    person: 'balon-greyjoy',
    unit: 'episode',
    at: 55,
    order: 245,
    words: {
      en: 'Euron admits to killing Balon',
      it: 'ammette di aver ucciso Balon',
    },
  },
  {
    owner: 'dagmer',
    person: 'theon-greyjoy',
    unit: 'chapter',
    at: 272,
    order: 51,
    words: {
      en: 'led the survivors back toward',
      it: 'ha riportato i superstiti',
    },
  },
  {
    owner: 'dagmer',
    person: 'asha-greyjoy',
    unit: 'chapter',
    at: 272,
    order: 51,
    words: {
      en: 'who learned before Theon',
      it: 'che ha saputo prima di Theon',
    },
  },
  {
    owner: 'dagmer',
    person: 'rodrik-cassel',
    unit: 'chapter',
    at: 272,
    order: 51,
    words: {
      en: 'Rodrik was later killed at Winterfell',
      it: 'Rodrik è stato poi ucciso',
    },
  },
  {
    owner: 'brienne-of-tarth',
    person: 'jaime-lannister',
    unit: 'episode',
    at: 58,
    order: 344,
    words: { en: 'castle, Jaime waves to her', it: 'la saluta con la mano' },
  },
  {
    owner: 'brienne-of-tarth',
    person: 'brynden-tully',
    unit: 'episode',
    at: 58,
    order: 344,
    words: { en: 'to fight, and was killed', it: 'finché non è stato ucciso' },
  },
  {
    owner: 'brienne-of-tarth',
    person: 'sansa-stark',
    unit: 'episode',
    at: 58,
    order: 344,
    words: {
      en: 'the Blackfish will not help',
      it: 'il Pesce Nero non aiuterà',
    },
  },
  {
    owner: 'brienne-of-tarth',
    person: 'podrick-payne',
    unit: 'episode',
    at: 58,
    order: 344,
    words: {
      en: 'her as the castle falls',
      it: 'remi mentre il castello cade',
    },
  },
  {
    owner: 'brienne-of-tarth',
    person: 'jaime-lannister',
    unit: 'chapter',
    at: 320,
    order: 58,
    words: {
      en: 'Hound will kill the girl',
      it: 'il Mastino ucciderà la ragazza',
    },
  },
  {
    owner: 'brienne-of-tarth',
    person: 'catelyn-stark',
    unit: 'chapter',
    at: 320,
    order: 58,
    words: {
      en: 'When Brienne would not choose',
      it: 'Quando Brienne non ha scelto',
    },
  },
  {
    owner: 'brienne-of-tarth',
    person: 'podrick-payne',
    unit: 'chapter',
    at: 320,
    order: 58,
    words: {
      en: 'who was taken with her',
      it: 'preso prigioniero con lei, che',
    },
  },
  {
    owner: 'brienne-of-tarth',
    person: 'hyle-hunt',
    unit: 'chapter',
    at: 320,
    order: 58,
    words: {
      en: 'nooses went round their necks',
      it: 'stringevano al collo dei tre',
    },
  },
  {
    owner: 'lothar-frey',
    person: 'walder-frey',
    unit: 'episode',
    at: 60,
    order: 344,
    words: {
      en: 'then cut Lord Walder’s throat',
      it: 'gli ha tagliato la gola',
    },
  },
  {
    owner: 'lothar-frey',
    person: 'walder-rivers',
    unit: 'episode',
    at: 60,
    order: 344,
    words: {
      en: 'Arya Stark killed them both',
      it: 'Stark li ha uccisi entrambi',
    },
  },
  {
    owner: 'lothar-frey',
    person: 'arya-stark',
    unit: 'episode',
    at: 60,
    order: 344,
    words: { en: 'a pie for Lord Walder', it: 'un pasticcio per lord Walder' },
  },
  {
    owner: 'walder-rivers',
    person: 'walder-frey',
    unit: 'episode',
    at: 60,
    order: 344,
    words: {
      en: 'then cut Lord Walder’s throat',
      it: 'gli ha tagliato la gola',
    },
  },
  {
    owner: 'walder-rivers',
    person: 'lothar-frey',
    unit: 'episode',
    at: 60,
    order: 344,
    words: {
      en: 'Arya Stark killed them both',
      it: 'Stark li ha uccisi entrambi',
    },
  },
  {
    owner: 'walder-rivers',
    person: 'arya-stark',
    unit: 'episode',
    at: 60,
    order: 344,
    words: { en: 'a pie for Lord Walder', it: 'un pasticcio per lord Walder' },
  },
  {
    owner: 'roslin-frey',
    person: 'edmure-tully',
    unit: 'episode',
    at: 60,
    order: 344,
    words: {
      en: 'the dungeons of the Twins',
      it: 'nelle segrete delle Torri Gemelle',
    },
  },
  {
    owner: 'roslin-frey',
    person: 'walder-frey',
    unit: 'episode',
    at: 60,
    order: 344,
    words: {
      en: 'the hall of the Twins',
      it: 'nella sala delle Torri Gemelle',
    },
  },
  {
    owner: 'euron-greyjoy',
    person: 'balon-greyjoy',
    unit: 'episode',
    at: 55,
    order: 245,
    words: { en: 'is not doing it sooner', it: 'di non averlo fatto prima' },
  },
  {
    owner: 'euron-greyjoy',
    person: 'asha-greyjoy',
    unit: 'episode',
    at: 55,
    order: 245,
    words: { en: 'built to hunt them down', it: 'per dar loro la caccia' },
  },
  {
    owner: 'euron-greyjoy',
    person: 'theon-greyjoy',
    unit: 'episode',
    at: 55,
    order: 245,
    words: { en: 'claim and flees with Yara', it: 'sorella e fugge con Yara' },
  },
  {
    owner: 'euron-greyjoy',
    person: 'aeron-greyjoy',
    unit: 'episode',
    at: 55,
    order: 245,
    words: {
      en: 'revives, Aeron crowns him king',
      it: 'vita, Aeron lo incorona re',
    },
  },
  {
    owner: 'euron-greyjoy',
    person: 'daenerys-targaryen',
    unit: 'episode',
    at: 55,
    order: 245,
    words: {
      en: 'army and dragons to Westeros',
      it: 'e i draghi della regina',
    },
  },
]

/** The steps of shared owners that this table pins, as `unit count` labels. */
const SHARED: Record<string, string[]> = {
  'asha-greyjoy': ['episode 52', 'episode 54', 'episode 55'],
  'brienne-of-tarth': ['chapter 320', 'episode 58'],
  'jaime-lannister': ['chapter 320', 'episode 57', 'episode 58', 'episode 60'],
  'podrick-payne': ['episode 58'],
  'theon-greyjoy': ['episode 54', 'episode 55'],
}

/**
 * Cards that hold through the stage in their new words, and lose the old
 * ones: the earlier-stage cards reworded in place (ended plans and captivity
 * told in the past, the dead typed as such) and the stage-6 types of the
 * dead. `checkHeld` checks them for as long as the page shows the card.
 */
const HELD: HeldRow[] = [
  {
    owner: 'brynden-tully',
    person: 'walder-frey',
    unit: 'episode',
    at: 51,
    words: { en: 'Brynden drank too much', it: 'Brynden ha bevuto troppo' },
    gone: { en: ['drinks too much'], it: ['beve troppo'] },
  },
  {
    owner: 'jaime-lannister',
    person: 'edmure-tully',
    unit: 'chapter',
    at: 272,
    words: {
      en: 'sent Edmure west to Casterly Rock',
      it: 'ha mandato Edmure prigioniero a Castel Granito',
    },
    gone: { en: ['sends Edmure west'], it: ['e manda Edmure'] },
  },
  {
    owner: 'jaime-lannister',
    person: 'brynden-tully',
    unit: 'chapter',
    at: 272,
    words: {
      en: 'the Lannisters searched',
      it: 'i Lannister lo hanno cercato',
    },
    gone: { en: ['the Lannisters search,'], it: ['i Lannister lo cercano'] },
  },
  {
    owner: 'jaime-lannister',
    person: 'jeyne-westerling',
    unit: 'chapter',
    at: 272,
    words: {
      en: 'Jaime had Jeyne sent west',
      it: 'Jaime ha mandato Jeyne a ovest',
    },
    gone: { en: ['Jaime has Jeyne sent west'], it: ['Jaime manda Jeyne'] },
  },
  {
    owner: 'brynden-tully',
    person: 'edmure-tully',
    unit: 'chapter',
    at: 272,
    words: {
      en: 'Edmure was sent west',
      it: 'Edmure è stato mandato prigioniero',
    },
    gone: { en: ['Edmure is sent west'], it: ['Edmure viene mandato'] },
  },
  {
    owner: 'brynden-tully',
    person: 'jaime-lannister',
    unit: 'chapter',
    at: 272,
    type: { en: 'Enemy commander', it: 'Comandante nemico' },
    words: {
      en: 'who took Riverrun without a battle',
      it: 'che ha preso Delta delle Acque',
    },
    gone: { en: ['who takes Riverrun'], it: ['che prende Delta'] },
    goneType: { en: 'Besieger', it: 'Assediante' },
  },
  {
    owner: 'edmure-tully',
    person: 'jaime-lannister',
    unit: 'chapter',
    at: 272,
    words: {
      en: 'sent Edmure west to Casterly Rock',
      it: 'ha mandato Edmure prigioniero',
    },
    gone: { en: ['sends Edmure west'], it: ['e manda Edmure'] },
  },
  {
    owner: 'edmure-tully',
    person: 'emmon-frey',
    unit: 'chapter',
    at: 272,
    words: { en: 'who demanded Edmure’s head', it: 'che ha preteso la testa' },
    gone: { en: ['who demands'], it: ['che pretende'] },
  },
  {
    owner: 'daven-lannister',
    person: 'edmure-tully',
    unit: 'chapter',
    at: 272,
    words: { en: 'Jaime sent Edmure west', it: 'Jaime ha mandato Edmure' },
    gone: { en: ['Jaime sends Edmure'], it: ['Jaime manda Edmure'] },
  },
  {
    owner: 'daven-lannister',
    person: 'jaime-lannister',
    unit: 'chapter',
    at: 272,
    words: { en: 'who took Riverrun', it: 'che ha preso Delta' },
    gone: { en: ['who takes Riverrun'], it: ['che prende Delta'] },
  },
  {
    owner: 'emmon-frey',
    person: 'edmure-tully',
    unit: 'chapter',
    at: 272,
    words: {
      en: 'but Jaime sent Edmure west',
      it: 'ma Jaime ha mandato Edmure',
    },
    gone: { en: ['Jaime sends Edmure'], it: ['Jaime manda Edmure'] },
  },
  {
    owner: 'emmon-frey',
    person: 'jaime-lannister',
    unit: 'chapter',
    at: 272,
    words: {
      en: 'Emmon demanded Edmure’s head',
      it: 'Emmon ha preteso la testa',
    },
    gone: { en: ['Emmon demands'], it: ['Emmon pretende'] },
  },
  {
    owner: 'jeyne-westerling',
    person: 'jaime-lannister',
    unit: 'chapter',
    at: 272,
    words: {
      en: 'then sent Jeyne west under guard',
      it: 'poi ha mandato Jeyne a ovest',
    },
    gone: { en: ['then sends Jeyne'], it: ['poi manda Jeyne'] },
  },
  {
    owner: 'jeyne-westerling',
    person: 'edmure-tully',
    unit: 'chapter',
    at: 272,
    words: { en: 'Edmure was sent west', it: 'Edmure è stato mandato' },
    gone: { en: ['Edmure is sent west'], it: ['Edmure viene mandato'] },
  },
  {
    owner: 'bronn',
    person: 'cersei-lannister',
    unit: 'chapter',
    at: 272,
    type: { en: 'Queen', it: 'Regina' },
    words: { en: 'it was too late', it: 'ma era troppo tardi' },
    gone: { en: ['it is too late'], it: ['è troppo tardi'] },
    goneType: { en: 'Queen regent', it: 'Regina reggente' },
  },
  {
    owner: 'genna-lannister',
    person: 'cersei-lannister',
    unit: 'chapter',
    at: 272,
    words: { en: 'The queen, Genna’s niece', it: 'La regina, nipote di Genna' },
    gone: { en: ['The queen regent'], it: ['La regina reggente'] },
  },
  {
    owner: 'euron-greyjoy',
    person: 'daenerys-targaryen',
    unit: 'chapter',
    at: 272,
    words: { en: 'across the narrow sea', it: 'oltre il Mare Stretto' },
    gone: { en: ['in Slaver’s Bay'], it: ['nella Baia degli Schiavisti'] },
  },
  {
    owner: 'catelyn-stark',
    person: 'brienne-of-tarth',
    unit: 'chapter',
    at: 272,
    words: {
      en: 'Brienne would not choose',
      it: 'Brienne ha rifiutato di scegliere',
    },
    gone: {
      en: ['Brienne will not choose'],
      it: ['Brienne rifiuta di scegliere'],
    },
  },
  {
    owner: 'podrick-payne',
    person: 'catelyn-stark',
    unit: 'chapter',
    at: 272,
    words: {
      en: 'Lady Stoneheart ordered Podrick hanged',
      it: 'ha ordinato di impiccare Podrick',
    },
    gone: { en: ['orders Podrick'], it: ['ordina di impiccare'] },
  },
  {
    owner: 'podrick-payne',
    person: 'brienne-of-tarth',
    unit: 'chapter',
    at: 272,
    words: { en: 'who would not choose', it: 'che ha rifiutato di scegliere' },
    gone: { en: ['who will not choose'], it: ['che rifiuta di scegliere'] },
  },
  {
    owner: 'hyle-hunt',
    person: 'catelyn-stark',
    unit: 'chapter',
    at: 272,
    words: { en: 'Hyle begged for mercy', it: 'Hyle ha chiesto pietà' },
    gone: { en: ['Hyle begs'], it: ['Hyle chiede pietà'] },
  },
  {
    owner: 'hyle-hunt',
    person: 'brienne-of-tarth',
    unit: 'chapter',
    at: 272,
    type: { en: 'Woman taken with him', it: 'Donna presa con lui' },
    words: {
      en: 'Brienne would not choose',
      it: 'Brienne ha rifiutato di scegliere',
    },
    goneType: { en: 'Fellow captive', it: 'Compagna di prigionia' },
  },
  {
    owner: 'hyle-hunt',
    person: 'podrick-payne',
    unit: 'chapter',
    at: 272,
    words: {
      en: 'Podrick faced the noose',
      it: 'Podrick ha affrontato il cappio',
    },
    gone: { en: ['Podrick faces'], it: ['Podrick affronta'] },
  },
  {
    owner: 'thoros-of-myr',
    person: 'brienne-of-tarth',
    unit: 'chapter',
    at: 272,
    type: { en: 'Accused', it: 'Accusata' },
    goneType: { en: 'Prisoner', it: 'Prigioniera' },
  },
  {
    owner: 'lem',
    person: 'brienne-of-tarth',
    unit: 'chapter',
    at: 272,
    type: { en: 'Accused', it: 'Accusata' },
    goneType: { en: 'Prisoner', it: 'Prigioniera' },
  },
  {
    owner: 'gendry',
    person: 'brienne-of-tarth',
    unit: 'chapter',
    at: 272,
    type: { en: 'Woman he saved', it: 'Donna che ha salvato' },
    goneType: { en: 'Prisoner', it: 'Prigioniera' },
  },
  {
    owner: 'harwin',
    person: 'eddard-stark',
    unit: 'chapter',
    at: 272,
    type: { en: 'Late lord', it: 'Signore defunto' },
  },
  {
    owner: 'harwin',
    person: 'beric-dondarrion',
    unit: 'chapter',
    at: 272,
    type: { en: 'Late commander', it: 'Comandante defunto' },
  },
  {
    owner: 'ghost-of-high-heart',
    person: 'beric-dondarrion',
    unit: 'chapter',
    at: 272,
    type: { en: 'Late lord', it: 'Lord defunto' },
  },
  {
    owner: 'brynden-tully',
    person: 'robb-stark',
    unit: 'chapter',
    at: 272,
    type: { en: 'Late great-nephew', it: 'Pronipote defunto' },
  },
  {
    owner: 'brynden-tully',
    person: 'robb-stark',
    unit: 'episode',
    at: 51,
    type: { en: 'Late great-nephew', it: 'Pronipote defunto' },
  },
  {
    owner: 'edmure-tully',
    person: 'robb-stark',
    unit: 'episode',
    at: 51,
    type: { en: 'Late nephew', it: 'Nipote defunto' },
  },
  {
    owner: 'roslin-frey',
    person: 'robb-stark',
    unit: 'episode',
    at: 51,
    type: { en: 'Late king', it: 'Re defunto' },
  },
  {
    owner: 'roslin-frey',
    person: 'robb-stark',
    unit: 'chapter',
    at: 272,
    type: { en: 'Late king', it: 'Re defunto' },
  },
  {
    owner: 'roslin-frey',
    person: 'talisa-maegyr',
    unit: 'episode',
    at: 51,
    type: { en: 'Late king’s wife', it: 'Moglie del re defunto' },
  },
  {
    owner: 'raynald-westerling',
    person: 'robb-stark',
    unit: 'chapter',
    at: 272,
    type: { en: 'Late king', it: 'Re defunto' },
  },
  {
    owner: 'rolph-spicer',
    person: 'robb-stark',
    unit: 'chapter',
    at: 272,
    type: { en: 'Late king', it: 'Re defunto' },
  },
  {
    owner: 'asha-greyjoy',
    person: 'balon-greyjoy',
    unit: 'episode',
    at: 52,
    through: 56,
    type: { en: 'Late father', it: 'Padre defunto' },
    goneType: { en: 'Father', it: 'Padre' },
  },
  {
    owner: 'theon-greyjoy',
    person: 'balon-greyjoy',
    unit: 'episode',
    at: 54,
    through: 56,
    type: { en: 'Late father', it: 'Padre defunto' },
  },
  {
    owner: 'aeron-greyjoy',
    person: 'balon-greyjoy',
    unit: 'episode',
    at: 55,
    through: 60,
    type: { en: 'Late brother', it: 'Fratello defunto' },
  },
  {
    owner: 'walder-frey',
    person: 'brynden-tully',
    unit: 'episode',
    at: 58,
    through: 59,
    type: { en: 'Late enemy', it: 'Nemico defunto' },
  },
  {
    owner: 'edmure-tully',
    person: 'brynden-tully',
    unit: 'episode',
    at: 58,
    through: 60,
    type: { en: 'Late uncle', it: 'Zio defunto' },
  },
  {
    owner: 'jaime-lannister',
    person: 'brynden-tully',
    unit: 'episode',
    at: 58,
    through: 59,
    type: { en: 'Late enemy', it: 'Nemico defunto' },
  },
  {
    owner: 'jaime-lannister',
    person: 'tommen-baratheon',
    unit: 'episode',
    at: 60,
    type: { en: 'Late king and son', it: 'Re e figlio defunto' },
    goneType: { en: 'King and son', it: 'Re e figlio' },
  },
  {
    owner: 'walder-frey',
    person: 'lothar-frey',
    unit: 'episode',
    at: 60,
    type: { en: 'Late son', it: 'Figlio defunto' },
  },
  {
    owner: 'walder-frey',
    person: 'walder-rivers',
    unit: 'episode',
    at: 60,
    type: { en: 'Late son', it: 'Figlio defunto' },
  },
  {
    owner: 'roslin-frey',
    person: 'walder-frey',
    unit: 'episode',
    at: 60,
    type: { en: 'Late father', it: 'Padre defunto' },
    goneType: { en: 'Father', it: 'Padre' },
  },
  {
    owner: 'edmure-tully',
    person: 'walder-frey',
    unit: 'episode',
    at: 60,
    type: { en: 'Late captor', it: 'Carceriere defunto' },
    goneType: { en: 'Father-in-law', it: 'Suocero' },
  },
  {
    owner: 'bronn',
    person: 'areo-hotah',
    unit: 'episode',
    at: 51,
    through: 56,
    type: { en: 'Late captain', it: 'Capitano defunto' },
  },
  {
    owner: 'bronn',
    person: 'trystane-martell',
    unit: 'episode',
    at: 51,
    through: 56,
    type: { en: 'Late prince', it: 'Principe defunto' },
  },
  {
    owner: 'bronn',
    person: 'jaime-lannister',
    unit: 'episode',
    at: 51,
    through: 60,
    type: { en: 'Friend', it: 'Amico' },
    goneType: { en: 'Lord Commander', it: 'Lord Comandante' },
  },
  {
    owner: 'podrick-payne',
    person: 'brynden-tully',
    unit: 'episode',
    at: 58,
    through: 60,
    type: { en: 'Sansa’s late great-uncle', it: 'Prozio defunto di Sansa' },
  },
  {
    owner: 'brienne-of-tarth',
    person: 'brynden-tully',
    unit: 'episode',
    at: 58,
    through: 60,
    type: { en: 'Sansa’s late great-uncle', it: 'Prozio defunto di Sansa' },
  },
  {
    owner: 'brienne-of-tarth',
    person: 'jaime-lannister',
    unit: 'episode',
    at: 58,
    through: 60,
    type: { en: 'Old companion', it: 'Vecchio compagno' },
    goneType: { en: 'Man who sends her', it: 'Uomo che la manda' },
  },
  {
    owner: 'dagmer',
    person: 'rodrik-cassel',
    unit: 'chapter',
    at: 272,
    type: { en: 'Late castellan', it: 'Castellano defunto' },
    goneType: { en: 'Castellan', it: 'Castellano' },
  },
  {
    owner: 'dagmer',
    person: 'theon-greyjoy',
    unit: 'chapter',
    at: 272,
    words: {
      en: 'led the survivors back toward the coast',
      it: 'ha riportato i superstiti verso la costa',
    },
    gone: { en: ['and is leading the survivors'], it: ['e sta riportando'] },
  },
  {
    owner: 'jaime-lannister',
    person: 'cersei-lannister',
    unit: 'episode',
    at: 58,
    through: 59,
    words: {
      en: 'every Tully who stood in the way',
      it: 'tutti i Tully che si mettessero in mezzo',
    },
    gone: {
      en: ['the Mountain will fight for her'],
      it: ['sarà la Montagna a battersi per lei'],
    },
  },
  {
    owner: 'sandor-clegane',
    person: 'arya-stark',
    unit: 'episode',
    at: 51,
    words: {
      en: 'Eddard’s daughter, who was his captive',
      it: 'La figlia di Eddard, che era sua prigioniera',
    },
    gone: {
      en: ['Eddard’s daughter, his captive'],
      it: ['La figlia di Eddard, sua prigioniera'],
    },
  },
  {
    owner: 'sandor-clegane',
    person: 'brienne-of-tarth',
    unit: 'episode',
    at: 51,
    words: {
      en: 'They fought, and Brienne beat him',
      it: 'si sono battuti, e Brienne lo ha sconfitto',
    },
    gone: { en: ['They fight'], it: ['si battono'] },
  },
  {
    owner: 'walder-frey',
    person: 'robb-stark',
    unit: 'episode',
    at: 51,
    type: { en: 'Late king', it: 'Re defunto' },
    goneType: {
      en: 'King who broke his word',
      it: 'Re che ha mancato alla parola',
    },
  },
  {
    owner: 'walder-frey',
    person: 'robb-stark',
    unit: 'chapter',
    at: 272,
    type: { en: 'Late king', it: 'Re defunto' },
    goneType: {
      en: 'King who broke his word',
      it: 'Re che ha mancato alla parola',
    },
  },
  {
    owner: 'walder-rivers',
    person: 'robb-stark',
    unit: 'chapter',
    at: 272,
    type: { en: 'Late king', it: 'Re defunto' },
    goneType: {
      en: 'King who broke his word',
      it: 'Re che ha mancato alla parola',
    },
  },
  {
    owner: 'edmure-tully',
    person: 'brynden-tully',
    unit: 'chapter',
    at: 272,
    words: {
      en: 'whom Edmure helped escape',
      it: 'che Edmure ha aiutato a fuggire',
    },
    gone: { en: ['helps escape'], it: ['aiuta a fuggire'] },
  },
  {
    owner: 'jaime-lannister',
    person: 'walder-frey',
    unit: 'episode',
    at: 60,
    type: { en: 'Late ally', it: 'Alleato defunto' },
    goneType: { en: 'Ally', it: 'Alleato' },
  },
  {
    owner: 'edmure-tully',
    person: 'jaime-lannister',
    unit: 'episode',
    at: 58,
    words: {
      en: 'Edmure had the gates opened',
      it: 'Edmure ha fatto aprire le porte',
    },
    gone: { en: ['Jaime promises'], it: ['Jaime promette'] },
  },
  {
    owner: 'bronn',
    person: 'jaime-lannister',
    unit: 'episode',
    at: 60,
    words: {
      en: 'find the Great Sept destroyed',
      it: 'Grande Tempio di Baelor distrutto',
    },
    gone: { en: ['with whom Bronn leads'], it: ['con cui Bronn guida'] },
  },
  {
    owner: 'sandor-clegane',
    person: 'arya-stark',
    unit: 'chapter',
    at: 272,
    words: { en: 'who was his captive', it: 'che era sua prigioniera' },
    gone: { en: ['She leaves him'], it: ['Lei lo lascia'] },
  },
  {
    owner: 'podrick-payne',
    person: 'hyle-hunt',
    unit: 'chapter',
    at: 272,
    words: { en: 'who begged for mercy', it: 'che ha chiesto pietà' },
    gone: { en: ['who begs for mercy'], it: ['che chiede pietà'] },
  },
  {
    owner: 'raynald-westerling',
    person: 'grey-wind',
    unit: 'chapter',
    at: 272,
    type: { en: 'Wolf left with him', it: 'Lupo lasciato con lui' },
    goneType: { en: 'Wolf in his keeping', it: 'Lupo affidato a lui' },
  },
  {
    owner: 'rolph-spicer',
    person: 'grey-wind',
    unit: 'chapter',
    at: 272,
    type: {
      en: 'Wolf that growled at him',
      it: 'Lupo che gli ringhiava contro',
    },
    words: { en: 'which growled whenever', it: 'che ringhiava ogni volta' },
  },
  {
    owner: 'jeyne-westerling',
    person: 'brynden-tully',
    unit: 'chapter',
    at: 272,
    type: { en: 'Robb’s great-uncle', it: 'Prozio di Robb' },
    goneType: { en: 'Protector', it: 'Protettore' },
  },
]

/** Owners who die in the show this stage, with the episode of their death. */
const DEAD: [string, number][] = [
  ['balon-greyjoy', 52],
  ['brynden-tully', 58],
  ['walder-frey', 60],
  ['lothar-frey', 60],
  ['walder-rivers', 60],
]

/** One owner's listed steps, sorted. */
function listedSteps(owner: string): string[] {
  return pinnedSteps(PINS, owner).toSorted((a, b) => a.localeCompare(b))
}

describe('Game of Thrones sixth-stage Riverlands and Iron Islands pin table', () => {
  it.each([...new Set(PINS.map(({ owner }) => owner))])(
    'lists a row for every stage-6 entry of %s',
    (owner) => {
      const shared = SHARED[owner]

      expect(listedSteps(owner)).toStrictEqual(
        (shared ?? stageSixSteps(owner)).toSorted((a, b) => a.localeCompare(b)),
      )
    },
  )

  it.each(Object.entries(SHARED))(
    'finds every step this table lists for %s on the archive',
    (owner, steps) => {
      expect(stageSixSteps(owner)).toStrictEqual(expect.arrayContaining(steps))
    },
  )
})

describe.each(LOCALES)(
  'Game of Thrones sixth-stage Riverlands and Iron Islands relationships in %s',
  (locale) => {
    checkPins(PINS, locale)

    checkHeld(HELD, locale)

    it.each(DEAD)(
      'keeps the cards %s dies with in the show',
      (owner, death) => {
        expect(people(owner, ['episode', 73], locale)).toStrictEqual(
          people(owner, ['episode', death], locale),
        )
      },
    )

    it('opens no show card on Euron or Aeron before "The Door" (55)', () => {
      for (const owner of ['balon-greyjoy', 'asha-greyjoy', 'theon-greyjoy']) {
        for (const count of [51, 52, 53, 54]) {
          expect(people(owner, ['episode', count], locale)).not.toContain(
            'euron-greyjoy',
          )
          expect(people(owner, ['episode', count], locale)).not.toContain(
            'aeron-greyjoy',
          )
        }
      }
    })

    it('opens no show card on Lothar or Walder Rivers before "The Winds of Winter" (60)', () => {
      for (const count of [56, 57, 58, 59]) {
        expect(people('walder-frey', ['episode', count], locale)).not.toContain(
          'lothar-frey',
        )
        expect(people('walder-frey', ['episode', count], locale)).not.toContain(
          'walder-rivers',
        )
      }
      expect(people('lothar-frey', ['episode', 59], locale)).toStrictEqual([])
      expect(people('walder-rivers', ['episode', 59], locale)).toStrictEqual([])
    })
  },
)
