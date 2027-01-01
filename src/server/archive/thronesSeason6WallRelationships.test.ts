import { describe, expect, it } from 'vitest'

import { type Locale, LOCALES } from '~/i18n/locales'
import type { Unit } from '~/test/gates'
import {
  cardOn,
  checkPins,
  people,
  pinnedSteps,
  type RelationshipPin,
  stageSixSteps,
  typeOn,
} from '~/test/thronesRelationships'

// The sixth stage at the Wall (#1964): one step per row, in the unit that
// tells it, and the count of the other medium that orders its entry.
// `checkPins` checks each row at its pin, one count before it, and in the
// other medium; that last check means something only for an owner both
// media tell, so the books-only and show-only owners get their own checks
// below. Every stage-6 entry of an owner listed here has a row, two where
// it adds two cards, so a card hidden by its person's gate still leaves
// one that moves with the pin.
const PINS: RelationshipPin[] = [
  {
    owner: 'denys-mallister',
    person: 'jon-snow',
    unit: 'episode',
    at: 51,
    order: 344,
    words: {
      en: 'stabbed him and left him in the snow',
      it: 'hanno pugnalato Jon e lo hanno lasciato nella neve',
    },
  },
  {
    owner: 'denys-mallister',
    person: 'jon-snow',
    unit: 'episode',
    at: 52,
    order: 344,
    words: { en: 'but he woke again', it: 'ma Jon si è risvegliato' },
  },
  {
    owner: 'denys-mallister',
    person: 'jon-snow',
    unit: 'episode',
    at: 53,
    order: 344,
    words: { en: 'Jon gave up the command', it: 'Jon ha lasciato il comando' },
  },
  // Janos's last show page, reworded where Jon gives up the command
  // (#2716): his card on Jon names the Lord Commander Jon then was.
  {
    owner: 'janos-slynt',
    person: 'jon-snow',
    unit: 'episode',
    at: 53,
    order: 344,
    words: {
      en: 'Jon, then Lord Commander, whose order',
      it: 'Jon, allora Lord Comandante, di cui Janos',
    },
  },
  {
    owner: 'mance-rayder',
    person: 'jon-snow',
    unit: 'chapter',
    at: 272,
    order: 51,
    words: { en: 'Jon is now Lord Commander', it: 'Ora Jon è Lord Comandante' },
  },
  {
    owner: 'jon-snow',
    person: 'davos-seaworth',
    unit: 'episode',
    at: 51,
    order: 344,
    words: {
      en: 'Stannis’s former Hand',
      it: 'L’ex Primo Cavaliere di Stannis',
    },
  },
  {
    owner: 'tormund',
    person: 'mance-rayder',
    unit: 'chapter',
    at: 282,
    order: 52,
    words: {
      en: 'burned in a cage at Castle Black',
      it: 'bruciato in una gabbia a Castello Nero',
    },
  },
  {
    owner: 'tormund',
    person: 'mance-rayder',
    unit: 'chapter',
    at: 303,
    order: 55,
    words: { en: 'broke the free folk.', it: 'spezzato il popolo libero.' },
  },
  {
    owner: 'tormund',
    person: 'mance-rayder',
    unit: 'episode',
    at: 51,
    order: 344,
    words: {
      en: 'Stannis had Mance burned',
      it: 'Stannis ha fatto bruciare Mance',
    },
  },
  {
    owner: 'patrek-of-kings-mountain',
    person: 'val',
    unit: 'chapter',
    at: 325,
    order: 58,
    words: { en: 'back at Castle Black', it: 'tornata a Castello Nero' },
  },
  {
    owner: 'cotter-pyke',
    person: 'stannis-baratheon',
    unit: 'chapter',
    at: 293,
    order: 53,
    words: {
      en: 'gone south from the Wall',
      it: 'partito dalla Barriera verso sud',
    },
  },
  {
    owner: 'melisandre',
    person: 'stannis-baratheon',
    unit: 'chapter',
    at: 293,
    order: 53,
    words: { en: 'She stayed behind', it: 'Lei è rimasta' },
  },
  {
    owner: 'eddison-tollett',
    person: 'jon-snow',
    unit: 'chapter',
    at: 316,
    order: 57,
    words: {
      en: 'has sent Edd from Castle Black',
      it: 'ha mandato Edd via da Castello Nero',
    },
  },
  {
    owner: 'alliser-thorne',
    person: 'jon-snow',
    unit: 'chapter',
    at: 272,
    order: 51,
    words: {
      en: 'though Alliser shouted against him',
      it: 'nonostante le proteste di Alliser',
    },
  },
  {
    owner: 'alliser-thorne',
    person: 'janos-slynt',
    unit: 'chapter',
    at: 272,
    order: 51,
    words: { en: 'Janos lost to Jon', it: 'Janos ha perso contro Jon' },
  },
  {
    owner: 'bowen-marsh',
    person: 'jon-snow',
    unit: 'chapter',
    at: 272,
    order: 51,
    words: {
      en: 'The steward chosen Lord Commander',
      it: 'L’attendente scelto Lord Comandante',
    },
  },
  {
    owner: 'bowen-marsh',
    person: 'janos-slynt',
    unit: 'chapter',
    at: 272,
    order: 51,
    words: { en: 'Janos lost to Jon', it: 'Janos ha perso contro Jon' },
  },
  {
    owner: 'othell-yarwyck',
    person: 'jon-snow',
    unit: 'chapter',
    at: 272,
    order: 51,
    words: {
      en: 'Othell backed at the choosing, now Lord Commander',
      it: 'Othell ha sostenuto alla scelta',
    },
  },
  {
    owner: 'othell-yarwyck',
    person: 'janos-slynt',
    unit: 'chapter',
    at: 272,
    order: 51,
    words: {
      en: 'wanted Othell to back',
      it: 'volevano far sostenere a Othell',
    },
  },
  {
    owner: 'othell-yarwyck',
    person: 'samwell-tarly',
    unit: 'episode',
    at: 51,
    order: 344,
    words: { en: 'Jon has sent Sam south', it: 'Jon lo ha mandato a sud' },
  },
  {
    owner: 'othell-yarwyck',
    person: 'jon-snow',
    unit: 'episode',
    at: 52,
    order: 344,
    words: {
      en: 'Othell was among the brothers who stabbed Jon',
      it: 'Othell era tra i confratelli che hanno pugnalato Jon',
    },
  },
  {
    owner: 'janos-slynt',
    person: 'othell-yarwyck',
    unit: 'chapter',
    at: 272,
    order: 51,
    words: {
      en: 'wanted to withdraw and back Janos',
      it: 'volevano far ritirare a favore di Janos',
    },
  },
  {
    owner: 'jon-snow',
    person: 'stannis-baratheon',
    unit: 'chapter',
    at: 293,
    order: 53,
    words: { en: 'as Jon advised', it: 'come gli ha consigliato Jon' },
  },
  {
    owner: 'eddison-tollett',
    person: 'jon-snow',
    unit: 'chapter',
    at: 272,
    order: 51,
    words: {
      en: 'now Lord Commander himself',
      it: 'ora a sua volta Lord Comandante',
    },
  },
  {
    owner: 'eddison-tollett',
    person: 'samwell-tarly',
    unit: 'chapter',
    at: 272,
    order: 51,
    words: { en: 'sent to the Citadel', it: 'mandato alla Cittadella' },
  },
  {
    owner: 'melisandre',
    person: 'stannis-baratheon',
    unit: 'chapter',
    at: 272,
    order: 51,
    words: {
      en: 'followed north to save the Wall',
      it: 'a nord per salvare la Barriera',
    },
  },
  {
    owner: 'melisandre',
    person: 'davos-seaworth',
    unit: 'chapter',
    at: 272,
    order: 51,
    words: {
      en: 'came north with Stannis to save the Wall',
      it: 'venuto a nord con Stannis per salvare',
    },
  },
  {
    owner: 'selyse-baratheon',
    person: 'stannis-baratheon',
    unit: 'chapter',
    at: 272,
    order: 51,
    words: {
      en: 'gone north to save the Wall',
      it: 'partito verso nord per salvare la Barriera',
    },
  },
  {
    owner: 'selyse-baratheon',
    person: 'melisandre',
    unit: 'chapter',
    at: 272,
    order: 51,
    words: {
      en: 'gone north with the king',
      it: 'partita verso nord con il re',
    },
  },
  {
    owner: 'shireen-baratheon',
    person: 'edric-storm',
    unit: 'chapter',
    at: 272,
    order: 51,
    words: {
      en: 'Davos smuggled him away',
      it: 'Davos lo ha portato via di nascosto',
    },
  },
  {
    owner: 'shireen-baratheon',
    person: 'melisandre',
    unit: 'chapter',
    at: 272,
    order: 51,
    words: {
      en: 'gone north with the king',
      it: 'partita verso nord con il re',
    },
  },
  {
    owner: 'lord-of-bones',
    person: 'jon-snow',
    unit: 'chapter',
    at: 272,
    order: 51,
    words: { en: 'Jon is now Lord Commander', it: 'Ora Jon è Lord Comandante' },
  },
  {
    owner: 'lord-of-bones',
    person: 'janos-slynt',
    unit: 'chapter',
    at: 272,
    order: 51,
    words: {
      en: 'who mocked him at Jon’s trial',
      it: 'che lo ha deriso al processo di Jon',
    },
  },
  {
    owner: 'lord-of-bones',
    person: 'mance-rayder',
    unit: 'chapter',
    at: 282,
    order: 52,
    words: {
      en: 'burned in a cage at Castle Black',
      it: 'bruciato in una gabbia a Castello Nero',
    },
  },
  {
    owner: 'lord-of-bones',
    person: 'jon-snow',
    unit: 'chapter',
    at: 289,
    order: 53,
    words: {
      en: 'into whose keeping Stannis hands him',
      it: 'alla cui custodia Stannis lo affida',
    },
  },
  {
    owner: 'lord-of-bones',
    person: 'stannis-baratheon',
    unit: 'chapter',
    at: 289,
    order: 53,
    words: { en: 'who hands him over to Jon', it: 'che lo affida a Jon' },
  },
  {
    owner: 'tormund',
    person: 'mance-rayder',
    unit: 'chapter',
    at: 272,
    order: 51,
    words: {
      en: 'taken when Stannis’s knights broke the free folk.',
      it: 'hanno spezzato il popolo libero.',
    },
  },
  {
    owner: 'tormund',
    person: 'stannis-baratheon',
    unit: 'chapter',
    at: 272,
    order: 51,
    words: {
      en: 'broke Tormund’s spearmen beneath the Wall.',
      it: 'sotto la Barriera.',
    },
  },
  {
    owner: 'val',
    person: 'mance-rayder',
    unit: 'chapter',
    at: 272,
    order: 51,
    words: {
      en: 'a captive at Castle Black',
      it: 'tenuto prigioniero a Castello Nero',
    },
  },
  {
    owner: 'val',
    person: 'mance-rayder',
    unit: 'chapter',
    at: 282,
    order: 52,
    words: {
      en: 'burned in a cage before the free folk',
      it: 'bruciato in una gabbia davanti al popolo libero',
    },
  },
  {
    owner: 'val',
    person: 'mance-rayder',
    unit: 'chapter',
    at: 303,
    order: 55,
    words: {
      en: 'another man burned in his place',
      it: 'al suo posto è bruciato un altro uomo',
    },
  },
  {
    owner: 'cotter-pyke',
    person: 'jon-snow',
    unit: 'chapter',
    at: 272,
    order: 51,
    words: {
      en: 'he backed at the choosing, now Lord Commander',
      it: 'che ha sostenuto alla scelta, ora',
    },
  },
  {
    owner: 'cotter-pyke',
    person: 'samwell-tarly',
    unit: 'chapter',
    at: 272,
    order: 51,
    words: {
      en: 'talked him into backing Jon',
      it: 'lo ha convinto a sostenere Jon',
    },
  },
  {
    owner: 'cotter-pyke',
    person: 'stannis-baratheon',
    unit: 'chapter',
    at: 289,
    order: 53,
    words: {
      en: 'plans to march south',
      it: 'si prepara a marciare verso sud',
    },
  },
  {
    owner: 'cotter-pyke',
    person: 'janos-slynt',
    unit: 'chapter',
    at: 289,
    order: 53,
    words: { en: 'since beheaded by Jon', it: 'poi decapitato da Jon' },
  },
  {
    owner: 'olly',
    person: 'samwell-tarly',
    unit: 'episode',
    at: 51,
    order: 344,
    words: {
      en: 'Sam has left for the Citadel',
      it: 'Sam è partito per la Cittadella',
    },
  },
  {
    owner: 'jon-snow',
    person: 'alliser-thorne',
    unit: 'episode',
    at: 53,
    order: 344,
    words: {
      en: 'Lord Commander or the Watch',
      it: 'Lord Comandante o i Guardiani',
    },
  },
  {
    owner: 'jon-snow',
    person: 'olly',
    unit: 'episode',
    at: 53,
    order: 344,
    words: {
      en: 'Jon cuts the rope himself',
      it: 'taglia la corda di persona',
    },
  },
  {
    owner: 'jon-snow',
    person: 'sansa-stark',
    unit: 'episode',
    at: 54,
    order: 341,
    words: {
      en: 'fighting until Ramsay’s letter comes',
      it: 'arriva la lettera di Ramsay',
    },
  },
  {
    owner: 'jon-snow',
    person: 'ramsay-snow',
    unit: 'episode',
    at: 54,
    order: 341,
    words: { en: 'is sent back to him', it: 'Sansa non gli verrà restituita' },
  },
  {
    owner: 'jon-snow',
    person: 'sansa-stark',
    unit: 'episode',
    at: 55,
    order: 307,
    words: {
      en: 'a cloak like their father’s',
      it: 'come quello del loro padre',
    },
  },
  {
    owner: 'jon-snow',
    person: 'eddison-tollett',
    unit: 'episode',
    at: 55,
    order: 307,
    words: { en: 'out to raise an army', it: 'parte per radunare un esercito' },
  },
  {
    owner: 'jon-snow',
    person: 'lyanna-mormont',
    unit: 'episode',
    at: 57,
    order: 344,
    words: {
      en: 'she pledges her sixty-two men',
      it: 'promette i suoi sessantadue uomini',
    },
  },
  {
    owner: 'jon-snow',
    person: 'robett-glover',
    unit: 'episode',
    at: 57,
    order: 344,
    words: {
      en: 'the ironborn took Deepwood Motte',
      it: 'gli uomini di ferro hanno preso Deepwood Motte',
    },
  },
  {
    owner: 'jon-snow',
    person: 'ramsay-snow',
    unit: 'episode',
    at: 59,
    order: 344,
    words: {
      en: 'Ramsay to his starving hounds',
      it: 'Ramsay in pasto ai cani che lui stesso ha affamato',
    },
  },
  {
    owner: 'jon-snow',
    person: 'rickon-stark',
    unit: 'episode',
    at: 59,
    order: 344,
    words: {
      en: 'before Jon can reach him',
      it: 'prima che Jon possa raggiungerlo',
    },
  },
  {
    owner: 'jon-snow',
    person: 'melisandre',
    unit: 'episode',
    at: 60,
    order: 344,
    words: { en: 'her if she comes back', it: 'che la impiccherà se tornerà' },
  },
  {
    owner: 'jon-snow',
    person: 'davos-seaworth',
    unit: 'episode',
    at: 60,
    order: 344,
    words: { en: 'the North with the lords', it: 'del Nord insieme ai lord' },
  },
  {
    owner: 'jon-snow',
    person: 'stannis-baratheon',
    unit: 'chapter',
    at: 275,
    order: 51,
    words: {
      en: 'with officers of the Watch',
      it: 'presidiarli con ufficiali dei Guardiani',
    },
  },
  {
    owner: 'jon-snow',
    person: 'melisandre',
    unit: 'chapter',
    at: 275,
    order: 51,
    words: { en: 'and daggers in the dark', it: 'e dai pugnali nel buio' },
  },
  {
    owner: 'jon-snow',
    person: 'janos-slynt',
    unit: 'chapter',
    at: 279,
    order: 51,
    words: {
      en: 'Jon beheads Janos with Longclaw',
      it: 'decapita Janos con Lungo Artiglio',
    },
  },
  {
    owner: 'jon-snow',
    person: 'stannis-baratheon',
    unit: 'chapter',
    at: 279,
    order: 51,
    words: {
      en: 'the King’s Tower and nods',
      it: 'Jon decapitare Janos e annuisce',
    },
  },
  {
    owner: 'jon-snow',
    person: 'mance-rayder',
    unit: 'chapter',
    at: 282,
    order: 52,
    words: {
      en: 'archers end it with arrows',
      it: 'al supplizio dai suoi arcieri',
    },
  },
  {
    owner: 'jon-snow',
    person: 'melisandre',
    unit: 'chapter',
    at: 282,
    order: 52,
    words: { en: 'the free folk’s true king', it: 'vero re del popolo libero' },
  },
  {
    owner: 'jon-snow',
    person: 'stannis-baratheon',
    unit: 'chapter',
    at: 289,
    order: 53,
    words: {
      en: 'and again turns down Winterfell',
      it: 'rifiuta di nuovo Grande Inverno',
    },
  },
  {
    owner: 'jon-snow',
    person: 'lord-of-bones',
    unit: 'chapter',
    at: 289,
    order: 53,
    words: { en: 'the ruby at his wrist', it: 'rubino che porta al polso' },
  },
  {
    owner: 'jon-snow',
    person: 'alliser-thorne',
    unit: 'chapter',
    at: 300,
    order: 54,
    words: {
      en: 'a reason to behead him',
      it: 'Jon un pretesto per decapitarlo',
    },
  },
  {
    owner: 'jon-snow',
    person: 'lord-of-bones',
    unit: 'chapter',
    at: 300,
    order: 54,
    words: { en: 'sparring bout in the yard', it: 'il prigioniero batte Jon' },
  },
  {
    owner: 'jon-snow',
    person: 'mance-rayder',
    unit: 'chapter',
    at: 303,
    order: 55,
    words: { en: 'to bring Jon his sister', it: 'porti a Jon sua sorella' },
  },
  {
    owner: 'jon-snow',
    person: 'lord-of-bones',
    unit: 'chapter',
    at: 303,
    order: 55,
    words: {
      en: 'the cage in Mance’s likeness',
      it: 'con le sembianze di Mance',
    },
  },
  {
    owner: 'jon-snow',
    person: 'stannis-baratheon',
    unit: 'chapter',
    at: 307,
    order: 55,
    words: { en: 'save Arya if he can', it: 'di salvare Arya, se potrà' },
  },
  {
    owner: 'jon-snow',
    person: 'mance-rayder',
    unit: 'chapter',
    at: 307,
    order: 55,
    words: {
      en: 'girl Ramsay is to marry',
      it: 'ragazza che Ramsay deve sposare',
    },
  },
  {
    owner: 'jon-snow',
    person: 'val',
    unit: 'chapter',
    at: 311,
    order: 56,
    words: { en: 'back by the full moon', it: 'tornare entro la luna piena' },
  },
  {
    owner: 'jon-snow',
    person: 'bowen-marsh',
    unit: 'chapter',
    at: 311,
    order: 56,
    words: {
      en: 'the wildlings dying at Hardhome',
      it: 'Dimora a Bowen importa poco',
    },
  },
  {
    owner: 'jon-snow',
    person: 'selyse-baratheon',
    unit: 'chapter',
    at: 316,
    order: 57,
    words: {
      en: 'ruins and urges Eastwatch instead',
      it: 'le consiglia invece Forte Orientale',
    },
  },
  {
    owner: 'jon-snow',
    person: 'shireen-baratheon',
    unit: 'chapter',
    at: 316,
    order: 57,
    words: {
      en: 'before the queen and Shireen',
      it: 'alla regina e a Shireen',
    },
  },
  {
    owner: 'jon-snow',
    person: 'alys-karstark',
    unit: 'chapter',
    at: 321,
    order: 57,
    words: { en: 'Jon weds her to Sigorn', it: 'le dà in sposo Sigorn' },
  },
  {
    owner: 'jon-snow',
    person: 'sigorn',
    unit: 'chapter',
    at: 321,
    order: 57,
    words: {
      en: 'Black. Melisandre performs the rite',
      it: 'rito è celebrato da Melisandre',
    },
  },
  {
    owner: 'jon-snow',
    person: 'tormund',
    unit: 'chapter',
    at: 325,
    order: 58,
    words: {
      en: 'hostages and all their valuables',
      it: 'tutti gli oggetti di valore',
    },
  },
  {
    owner: 'jon-snow',
    person: 'selyse-baratheon',
    unit: 'chapter',
    at: 325,
    order: 58,
    words: {
      en: 'never part of the bargain',
      it: 'ha mai fatto parte dell’accordo',
    },
  },
  {
    owner: 'jon-snow',
    person: 'tormund',
    unit: 'chapter',
    at: 330,
    order: 58,
    words: { en: 'not the Horn of Joramun', it: 'era il Corno di Joramun' },
  },
  {
    owner: 'jon-snow',
    person: 'cotter-pyke',
    unit: 'chapter',
    at: 330,
    order: 58,
    words: {
      en: 'woods and in the water',
      it: 'morti nei boschi e nell’acqua',
    },
  },
  {
    owner: 'jon-snow',
    person: 'ramsay-snow',
    unit: 'chapter',
    at: 341,
    order: 57,
    words: {
      en: 'to ride to Winterfell himself',
      it: 'di persona a Grande Inverno',
    },
  },
  {
    owner: 'jon-snow',
    person: 'tormund',
    unit: 'chapter',
    at: 341,
    order: 57,
    words: {
      en: 'roar to ride with Jon',
      it: 'gridano che cavalcheranno con Jon',
    },
  },
  {
    owner: 'alliser-thorne',
    person: 'jon-snow',
    unit: 'episode',
    at: 51,
    order: 344,
    words: {
      en: 'of them side with Alliser',
      it: 'tutti si schierano con Alliser',
    },
  },
  {
    owner: 'alliser-thorne',
    person: 'davos-seaworth',
    unit: 'episode',
    at: 51,
    order: 344,
    words: {
      en: 'they give up by sundown',
      it: 'si arrenderanno entro il tramonto',
    },
  },
  {
    owner: 'alliser-thorne',
    person: 'tormund',
    unit: 'episode',
    at: 52,
    order: 344,
    words: {
      en: 'seized before he can strike',
      it: 'bloccato prima di poter colpire',
    },
  },
  {
    owner: 'alliser-thorne',
    person: 'davos-seaworth',
    unit: 'episode',
    at: 52,
    order: 344,
    words: {
      en: 'has the door battered in',
      it: 'Alliser fa sfondare la porta',
    },
  },
  {
    owner: 'alliser-thorne',
    person: 'jon-snow',
    unit: 'episode',
    at: 53,
    order: 344,
    words: {
      en: 'Lord Commander or the Watch',
      it: 'Lord Comandante o i Guardiani',
    },
  },
  {
    owner: 'alliser-thorne',
    person: 'olly',
    unit: 'episode',
    at: 53,
    order: 344,
    words: {
      en: 'Jon’s steward, hanged beside Alliser',
      it: 'Jon, impiccato accanto ad Alliser',
    },
  },
  {
    owner: 'alliser-thorne',
    person: 'jon-snow',
    unit: 'chapter',
    at: 300,
    order: 54,
    words: {
      en: 'lose his head like Janos',
      it: 'perdere la testa come Janos',
    },
  },
  {
    owner: 'alliser-thorne',
    person: 'janos-slynt',
    unit: 'chapter',
    at: 300,
    order: 54,
    words: {
      en: 'Jon for refusing an order',
      it: 'per aver rifiutato un ordine',
    },
  },
  {
    owner: 'othell-yarwyck',
    person: 'jon-snow',
    unit: 'episode',
    at: 53,
    order: 344,
    words: {
      en: 'her son died fighting wildlings',
      it: 'è morto combattendo i bruti',
    },
  },
  {
    owner: 'othell-yarwyck',
    person: 'alliser-thorne',
    unit: 'episode',
    at: 53,
    order: 344,
    words: {
      en: 'First Ranger, hanged beside Othell',
      it: 'Ranger, impiccato accanto a Othell',
    },
  },
  {
    owner: 'othell-yarwyck',
    person: 'jon-snow',
    unit: 'chapter',
    at: 311,
    order: 56,
    words: {
      en: 'keeps in the ice cells',
      it: 'tiene nelle celle di ghiaccio',
    },
  },
  {
    owner: 'othell-yarwyck',
    person: 'bowen-marsh',
    unit: 'chapter',
    at: 311,
    order: 56,
    words: {
      en: 'complaints to Jon with Othell',
      it: 'Othell le lamentele degli ufficiali',
    },
  },
  {
    owner: 'othell-yarwyck',
    person: 'jon-snow',
    unit: 'chapter',
    at: 341,
    order: 57,
    words: {
      en: 'stab Jon in the yard',
      it: 'cortile, alcuni confratelli pugnalano Jon',
    },
  },
  {
    owner: 'othell-yarwyck',
    person: 'bowen-marsh',
    unit: 'chapter',
    at: 341,
    order: 57,
    words: { en: 'Othell and later stabs Jon', it: 'Othell e poi pugnala Jon' },
  },
  {
    owner: 'ghost-direwolf',
    person: 'jon-snow',
    unit: 'episode',
    at: 51,
    order: 344,
    words: { en: 'to lie beside Jon’s body', it: 'accanto al corpo di Jon' },
  },
  {
    owner: 'ghost-direwolf',
    person: 'jon-snow',
    unit: 'episode',
    at: 52,
    order: 344,
    words: {
      en: 'Jon wakes, gasping for air',
      it: 'Jon si risvegli senza fiato',
    },
  },
  {
    owner: 'ghost-direwolf',
    person: 'jon-snow',
    unit: 'chapter',
    at: 275,
    order: 51,
    words: {
      en: 'hunted south of the Wall',
      it: 'cacciava a sud della Barriera',
    },
  },
  {
    owner: 'ghost-direwolf',
    person: 'jon-snow',
    unit: 'chapter',
    at: 341,
    order: 57,
    words: {
      en: 'by brothers of the Watch',
      it: 'da alcuni confratelli dei Guardiani',
    },
  },
  {
    owner: 'janos-slynt',
    person: 'jon-snow',
    unit: 'chapter',
    at: 279,
    order: 51,
    words: {
      en: 'Jon beheads him with Longclaw',
      it: 'lo decapita con Lungo Artiglio',
    },
  },
  {
    owner: 'janos-slynt',
    person: 'stannis-baratheon',
    unit: 'chapter',
    at: 279,
    order: 51,
    words: { en: 'the King’s Tower and nods', it: 'Torre del Re e annuisce' },
  },
  {
    owner: 'bowen-marsh',
    person: 'jon-snow',
    unit: 'chapter',
    at: 282,
    order: 52,
    words: {
      en: 'Jon has taken Stannis’s side',
      it: 'si è schierato con Stannis',
    },
  },
  {
    owner: 'bowen-marsh',
    person: 'stannis-baratheon',
    unit: 'chapter',
    at: 282,
    order: 52,
    words: {
      en: 'they came through the gate',
      it: 'libero che attraversava la porta',
    },
  },
  {
    owner: 'bowen-marsh',
    person: 'jon-snow',
    unit: 'chapter',
    at: 311,
    order: 56,
    words: {
      en: 'the wildlings dying at Hardhome',
      it: 'che muoiono ad Aspra Dimora',
    },
  },
  {
    owner: 'bowen-marsh',
    person: 'leathers',
    unit: 'chapter',
    at: 311,
    order: 56,
    words: {
      en: 'Castle Black over Bowen’s objection',
      it: 'nonostante le proteste di Bowen',
    },
  },
  {
    owner: 'bowen-marsh',
    person: 'jon-snow',
    unit: 'chapter',
    at: 325,
    order: 58,
    words: {
      en: 'guards the realms of men',
      it: 'proteggono i regni degli uomini',
    },
  },
  {
    owner: 'bowen-marsh',
    person: 'tormund',
    unit: 'chapter',
    at: 325,
    order: 58,
    words: {
      en: 'the Wall, against Bowen’s counsel',
      it: 'contro il parere di Bowen',
    },
  },
  {
    owner: 'bowen-marsh',
    person: 'jon-snow',
    unit: 'chapter',
    at: 341,
    order: 57,
    words: {
      en: 'other brothers, for the Watch',
      it: 'altri confratelli, per i Guardiani',
    },
  },
  {
    owner: 'bowen-marsh',
    person: 'othell-yarwyck',
    unit: 'chapter',
    at: 341,
    order: 57,
    words: {
      en: 'leaves the hall with Bowen',
      it: 'esce dalla sala con Bowen',
    },
  },
  {
    owner: 'eddison-tollett',
    person: 'jon-snow',
    unit: 'episode',
    at: 51,
    order: 344,
    words: {
      en: 'curses Alliser and wants revenge',
      it: 'maledice Alliser e vuole vendetta',
    },
  },
  {
    owner: 'eddison-tollett',
    person: 'davos-seaworth',
    unit: 'episode',
    at: 51,
    order: 344,
    words: { en: 'who owe Jon their lives', it: 'devono la vita a Jon' },
  },
  {
    owner: 'eddison-tollett',
    person: 'tormund',
    unit: 'episode',
    at: 52,
    order: 344,
    words: {
      en: 'the castle almost without bloodshed',
      it: 'quasi senza spargimento di sangue',
    },
  },
  {
    owner: 'eddison-tollett',
    person: 'alliser-thorne',
    unit: 'episode',
    at: 52,
    order: 344,
    words: {
      en: 'the officers who joined him',
      it: 'ufficiali che lo hanno seguito',
    },
  },
  {
    owner: 'eddison-tollett',
    person: 'jon-snow',
    unit: 'episode',
    at: 53,
    order: 344,
    words: {
      en: 'cloak and leaves the Watch',
      it: 'Comandante e lascia i Guardiani',
    },
  },
  {
    owner: 'eddison-tollett',
    person: 'alliser-thorne',
    unit: 'episode',
    at: 53,
    order: 344,
    words: { en: 'with Olly and two officers', it: 'con Olly e due ufficiali' },
  },
  {
    owner: 'eddison-tollett',
    person: 'jon-snow',
    unit: 'episode',
    at: 54,
    order: 341,
    words: {
      en: 'enemy they saw at Hardhome',
      it: 'nemico visto ad Aspra Dimora',
    },
  },
  {
    owner: 'eddison-tollett',
    person: 'jon-snow',
    unit: 'episode',
    at: 55,
    order: 307,
    words: {
      en: 'in command of the Watch',
      it: 'resta al comando dei Guardiani',
    },
  },
  {
    owner: 'eddison-tollett',
    person: 'jon-snow',
    unit: 'chapter',
    at: 279,
    order: 51,
    words: {
      en: 'block and beheads Janos himself',
      it: 'e lo decapita di persona',
    },
  },
  {
    owner: 'eddison-tollett',
    person: 'janos-slynt',
    unit: 'chapter',
    at: 279,
    order: 51,
    words: {
      en: 'beheaded for refusing Jon’s order',
      it: 'rifiutato un ordine di Jon',
    },
  },
  {
    owner: 'eddison-tollett',
    person: 'jon-snow',
    unit: 'chapter',
    at: 307,
    order: 55,
    words: {
      en: 'he will man with wildlings',
      it: 'vuole presidiare con i bruti',
    },
  },
  {
    owner: 'davos-seaworth',
    person: 'jon-snow',
    unit: 'episode',
    at: 51,
    order: 344,
    words: {
      en: 'brothers still loyal to Jon',
      it: 'confratelli ancora fedeli a Jon',
    },
  },
  {
    owner: 'davos-seaworth',
    person: 'alliser-thorne',
    unit: 'episode',
    at: 51,
    order: 344,
    words: { en: 'for mutton for the road', it: 'del montone per il viaggio' },
  },
  {
    owner: 'davos-seaworth',
    person: 'melisandre',
    unit: 'episode',
    at: 52,
    order: 344,
    words: { en: 'Jon back, and she agrees', it: 'vita Jon, e lei accetta' },
  },
  {
    owner: 'davos-seaworth',
    person: 'alliser-thorne',
    unit: 'episode',
    at: 52,
    order: 344,
    words: {
      en: 'arrive and Alliser is taken',
      it: 'bruti, e Alliser viene catturato',
    },
  },
  {
    owner: 'davos-seaworth',
    person: 'jon-snow',
    unit: 'episode',
    at: 53,
    order: 344,
    words: { en: 'even if he fails again', it: 'a costo di fallire ancora' },
  },
  {
    owner: 'davos-seaworth',
    person: 'melisandre',
    unit: 'episode',
    at: 53,
    order: 344,
    words: {
      en: 'the prince who was promised',
      it: 'non era il principe promesso',
    },
  },
  {
    owner: 'davos-seaworth',
    person: 'melisandre',
    unit: 'episode',
    at: 54,
    order: 341,
    words: {
      en: 'will not speak of Shireen',
      it: 'Non vuole parlare di Shireen',
    },
  },
  {
    owner: 'davos-seaworth',
    person: 'brienne-of-tarth',
    unit: 'episode',
    at: 54,
    order: 341,
    words: {
      en: 'executed Stannis for Renly’s murder',
      it: 'Stannis per l’omicidio di Renly',
    },
  },
  {
    owner: 'davos-seaworth',
    person: 'lyanna-mormont',
    unit: 'episode',
    at: 57,
    order: 344,
    words: {
      en: 'She gives Jon sixty-two men',
      it: 'dà a Jon sessantadue uomini',
    },
  },
  {
    owner: 'davos-seaworth',
    person: 'jon-snow',
    unit: 'episode',
    at: 57,
    order: 344,
    words: {
      en: 'and Sansa to Bear Island',
      it: 'Jon e Sansa all’Isola dell’Orso',
    },
  },
  {
    owner: 'davos-seaworth',
    person: 'shireen-baratheon',
    unit: 'episode',
    at: 59,
    order: 344,
    words: { en: 'and understands how she died', it: 'e capisce come è morta' },
  },
  {
    owner: 'davos-seaworth',
    person: 'melisandre',
    unit: 'episode',
    at: 59,
    order: 344,
    words: { en: 'burned stag in his hand', it: 'il cervo bruciato in mano' },
  },
  {
    owner: 'davos-seaworth',
    person: 'melisandre',
    unit: 'episode',
    at: 60,
    order: 344,
    words: { en: 'her if she comes back', it: 'giura di ucciderla se tornerà' },
  },
  {
    owner: 'davos-seaworth',
    person: 'shireen-baratheon',
    unit: 'episode',
    at: 60,
    order: 344,
    words: {
      en: 'Shireen like his own daughter',
      it: 'amato Shireen come una figlia',
    },
  },
  {
    owner: 'melisandre',
    person: 'jon-snow',
    unit: 'episode',
    at: 51,
    order: 344,
    words: {
      en: 'at Winterfell in her flames',
      it: 'Jon combattere a Grande Inverno',
    },
  },
  {
    owner: 'melisandre',
    person: 'davos-seaworth',
    unit: 'episode',
    at: 52,
    order: 344,
    words: {
      en: 'lost her faith, but agrees',
      it: 'perso la fede, ma accetta',
    },
  },
  {
    owner: 'melisandre',
    person: 'jon-snow',
    unit: 'episode',
    at: 52,
    order: 344,
    words: { en: 'prayed over the body', it: 'ha pregato sul corpo' },
  },
  {
    owner: 'melisandre',
    person: 'jon-snow',
    unit: 'episode',
    at: 53,
    order: 344,
    words: {
      en: 'him back for a reason',
      it: 'riportato indietro per un motivo',
    },
  },
  {
    owner: 'melisandre',
    person: 'stannis-baratheon',
    unit: 'episode',
    at: 53,
    order: 344,
    words: {
      en: 'the prince who was promised',
      it: 'non essere il principe promesso',
    },
  },
  {
    owner: 'melisandre',
    person: 'davos-seaworth',
    unit: 'episode',
    at: 54,
    order: 341,
    words: {
      en: 'will not speak of Shireen',
      it: 'non vuole parlare di Shireen',
    },
  },
  {
    owner: 'melisandre',
    person: 'brienne-of-tarth',
    unit: 'episode',
    at: 54,
    order: 341,
    words: {
      en: 'and says she executed Stannis',
      it: 'dice di aver giustiziato Stannis',
    },
  },
  {
    owner: 'melisandre',
    person: 'jon-snow',
    unit: 'episode',
    at: 59,
    order: 344,
    words: { en: 'Lord of Light to decide', it: 'sarà il Signore della Luce' },
  },
  {
    owner: 'melisandre',
    person: 'davos-seaworth',
    unit: 'episode',
    at: 59,
    order: 344,
    words: {
      en: 'burned stag in his hand',
      it: 'il cervo bruciato di Shireen',
    },
  },
  {
    owner: 'melisandre',
    person: 'davos-seaworth',
    unit: 'episode',
    at: 60,
    order: 344,
    words: {
      en: 'asks Jon to execute her',
      it: 'chiede a Jon di giustiziarla',
    },
  },
  {
    owner: 'melisandre',
    person: 'jon-snow',
    unit: 'episode',
    at: 60,
    order: 344,
    words: {
      en: 'a murderer if she returns',
      it: 'impiccherà come assassina se tornerà',
    },
  },
  {
    owner: 'melisandre',
    person: 'jon-snow',
    unit: 'chapter',
    at: 275,
    order: 51,
    words: { en: 'of daggers in the dark', it: 'guardia dai pugnali nel buio' },
  },
  {
    owner: 'melisandre',
    person: 'mance-rayder',
    unit: 'chapter',
    at: 275,
    order: 51,
    words: {
      en: 'to burn as a deserter',
      it: 'Stannis vuole bruciare come disertore',
    },
  },
  {
    owner: 'melisandre',
    person: 'mance-rayder',
    unit: 'chapter',
    at: 282,
    order: 52,
    words: {
      en: 'folk, with the great horn',
      it: 'libero, insieme al grande corno',
    },
  },
  {
    owner: 'melisandre',
    person: 'jon-snow',
    unit: 'chapter',
    at: 282,
    order: 52,
    words: {
      en: 'end Mance’s burning with arrows',
      it: 'frecce al rogo di Mance',
    },
  },
  {
    owner: 'melisandre',
    person: 'stannis-baratheon',
    unit: 'chapter',
    at: 289,
    order: 53,
    words: { en: 'She means to stay behind', it: 'Lei intende restare' },
  },
  {
    owner: 'melisandre',
    person: 'jon-snow',
    unit: 'chapter',
    at: 289,
    order: 53,
    words: {
      en: 'will stay at the Wall',
      it: 'dice che resterà alla Barriera',
    },
  },
  {
    owner: 'melisandre',
    person: 'jon-snow',
    unit: 'chapter',
    at: 300,
    order: 54,
    words: { en: 'he will take her hand', it: 'lui le prenderà la mano' },
  },
  {
    owner: 'melisandre',
    person: 'mance-rayder',
    unit: 'chapter',
    at: 303,
    order: 55,
    words: { en: 'she saw in her flames', it: 'la ragazza vista nelle fiamme' },
  },
  {
    owner: 'melisandre',
    person: 'lord-of-bones',
    unit: 'chapter',
    at: 303,
    order: 55,
    words: { en: 'that gave him Mance’s face', it: 'dava il volto di Mance' },
  },
  {
    owner: 'melisandre',
    person: 'alys-karstark',
    unit: 'chapter',
    at: 321,
    order: 57,
    words: {
      en: 'leap a burning ditch together',
      it: 'insieme un fossato in fiamme',
    },
  },
  {
    owner: 'melisandre',
    person: 'sigorn',
    unit: 'chapter',
    at: 321,
    order: 57,
    words: {
      en: 'she weds to Alys Karstark',
      it: 'in matrimonio ad Alys Karstark',
    },
  },
  {
    owner: 'melisandre',
    person: 'jon-snow',
    unit: 'chapter',
    at: 341,
    order: 57,
    words: {
      en: 'gives the rescue to Tormund',
      it: 'affida i soccorsi a Tormund',
    },
  },
  {
    owner: 'melisandre',
    person: 'mance-rayder',
    unit: 'chapter',
    at: 341,
    order: 57,
    words: { en: 'hold Mance in a cage', it: 'di tenere Mance in gabbia' },
  },
  {
    owner: 'selyse-baratheon',
    person: 'jon-snow',
    unit: 'chapter',
    at: 316,
    order: 57,
    words: {
      en: 'She insists on the Nightfort',
      it: 'per il Forte della Notte',
    },
  },
  {
    owner: 'selyse-baratheon',
    person: 'shireen-baratheon',
    unit: 'chapter',
    at: 316,
    order: 57,
    words: {
      en: 'with her to Castle Black',
      it: 'la accompagna a Castello Nero',
    },
  },
  {
    owner: 'selyse-baratheon',
    person: 'jon-snow',
    unit: 'chapter',
    at: 325,
    order: 58,
    words: { en: 'Light, and she is angry', it: 'Luce, e lei è furiosa' },
  },
  {
    owner: 'selyse-baratheon',
    person: 'val',
    unit: 'chapter',
    at: 325,
    order: 58,
    words: {
      en: 'free folk do not kneel',
      it: 'popolo libero non si inginocchia',
    },
  },
  {
    owner: 'selyse-baratheon',
    person: 'gerrick-kingsblood',
    unit: 'chapter',
    at: 341,
    order: 57,
    words: {
      en: 'three daughters to her knights',
      it: 'figlie di Gerrick ai propri cavalieri',
    },
  },
  {
    owner: 'selyse-baratheon',
    person: 'patrek-of-kings-mountain',
    unit: 'chapter',
    at: 341,
    order: 57,
    words: {
      en: 'Ser Patrek at Hardin’s Tower',
      it: 'Patrek alla Torre di Hardin',
    },
  },
  {
    owner: 'shireen-baratheon',
    person: 'selyse-baratheon',
    unit: 'chapter',
    at: 316,
    order: 57,
    words: {
      en: 'the way to the Nightfort',
      it: 'diretta al Forte della Notte',
    },
  },
  {
    owner: 'shireen-baratheon',
    person: 'wun-weg-wun-dar-wun',
    unit: 'chapter',
    at: 316,
    order: 57,
    words: {
      en: 'the queen at Castle Black',
      it: 'alla regina a Castello Nero',
    },
  },
  {
    owner: 'shireen-baratheon',
    person: 'val',
    unit: 'chapter',
    at: 325,
    order: 58,
    words: {
      en: 'Monster kept away from Shireen',
      it: 'sia tenuto lontano da Shireen',
    },
  },
  {
    owner: 'lord-of-bones',
    person: 'mance-rayder',
    unit: 'chapter',
    at: 303,
    order: 55,
    words: {
      en: 'who burned in the cage',
      it: 'è l’uomo bruciato nella gabbia',
    },
  },
  {
    owner: 'lord-of-bones',
    person: 'melisandre',
    unit: 'chapter',
    at: 303,
    order: 55,
    words: {
      en: 'burned him in Mance’s likeness',
      it: 'con le sembianze di Mance',
    },
  },
  {
    owner: 'tormund',
    person: 'eddison-tollett',
    unit: 'episode',
    at: 52,
    order: 344,
    words: {
      en: 'Castle Black almost without bloodshed',
      it: 'quasi senza spargimento di sangue',
    },
  },
  {
    owner: 'tormund',
    person: 'alliser-thorne',
    unit: 'episode',
    at: 52,
    order: 344,
    words: {
      en: 'him to the ice cells',
      it: 'mandano nelle celle di ghiaccio',
    },
  },
  {
    owner: 'tormund',
    person: 'jon-snow',
    unit: 'episode',
    at: 53,
    order: 344,
    words: {
      en: 'yard and hugs him hard',
      it: 'stringe in un forte abbraccio',
    },
  },
  {
    owner: 'tormund',
    person: 'alliser-thorne',
    unit: 'episode',
    at: 53,
    order: 344,
    words: {
      en: 'by Jon for the mutiny',
      it: 'impiccato da Jon per l’ammutinamento',
    },
  },
  {
    owner: 'tormund',
    person: 'jon-snow',
    unit: 'episode',
    at: 54,
    order: 341,
    words: { en: 'far fewer than Ramsay has', it: 'meno di quelli di Ramsay' },
  },
  {
    owner: 'tormund',
    person: 'jon-snow',
    unit: 'episode',
    at: 57,
    order: 344,
    words: { en: 'tells him, they do it', it: 'gli spiega Tormund, la fa' },
  },
  {
    owner: 'tormund',
    person: 'smalljon-umber',
    unit: 'episode',
    at: 59,
    order: 344,
    words: { en: 'and stabs him to death', it: 'e lo finisce a pugnalate' },
  },
  {
    owner: 'tormund',
    person: 'davos-seaworth',
    unit: 'episode',
    at: 59,
    order: 344,
    words: {
      en: 'have served the wrong king',
      it: 'forse servito il re sbagliato',
    },
  },
  {
    owner: 'tormund',
    person: 'yohn-royce',
    unit: 'episode',
    at: 60,
    order: 344,
    words: {
      en: 'answers that they were invited',
      it: 'risponde che sono stati invitati',
    },
  },
  {
    owner: 'tormund',
    person: 'jon-snow',
    unit: 'episode',
    at: 60,
    order: 344,
    words: {
      en: 'the North in Winterfell’s hall',
      it: 'nella sala di Grande Inverno',
    },
  },
  {
    owner: 'tormund',
    person: 'jon-snow',
    unit: 'chapter',
    at: 325,
    order: 58,
    words: {
      en: 'hostages and all their valuables',
      it: 'tutti gli oggetti di valore',
    },
  },
  {
    owner: 'tormund',
    person: 'val',
    unit: 'chapter',
    at: 325,
    order: 58,
    words: {
      en: 'and brought him Jon’s offer',
      it: 'ha portato l’offerta di Jon',
    },
  },
  {
    owner: 'tormund',
    person: 'jon-snow',
    unit: 'chapter',
    at: 330,
    order: 58,
    words: { en: 'not the Horn of Joramun', it: 'era il Corno di Joramun' },
  },
  {
    owner: 'tormund',
    person: 'jon-snow',
    unit: 'chapter',
    at: 341,
    order: 57,
    words: {
      en: 'Tormund in command at Hardhome',
      it: 'il comando ad Aspra Dimora',
    },
  },
  {
    owner: 'tormund',
    person: 'gerrick-kingsblood',
    unit: 'chapter',
    at: 341,
    order: 57,
    words: {
      en: 'comes from Raymun’s younger brother',
      it: 'dal fratello minore di Raymun',
    },
  },
  {
    owner: 'val',
    person: 'jon-snow',
    unit: 'chapter',
    at: 311,
    order: 56,
    words: { en: 'back by the full moon', it: 'tornare entro la luna piena' },
  },
  {
    owner: 'val',
    person: 'gilly',
    unit: 'chapter',
    at: 311,
    order: 56,
    words: {
      en: 'keep him away from Melisandre',
      it: 'di tenerlo lontano da Melisandre',
    },
  },
  {
    owner: 'val',
    person: 'jon-snow',
    unit: 'chapter',
    at: 325,
    order: 58,
    words: {
      en: 'of his bargain with Tormund',
      it: 'alla regina l’accordo con Tormund',
    },
  },
  {
    owner: 'val',
    person: 'selyse-baratheon',
    unit: 'chapter',
    at: 325,
    order: 58,
    words: { en: 'her that they do not', it: 'dice che non lo fa' },
  },
  {
    owner: 'mance-rayder',
    person: 'melisandre',
    unit: 'chapter',
    at: 303,
    order: 55,
    words: {
      en: 'she saw in her flames',
      it: 'Jon la ragazza vista nelle fiamme',
    },
  },
  {
    owner: 'mance-rayder',
    person: 'lord-of-bones',
    unit: 'chapter',
    at: 303,
    order: 55,
    words: { en: 'his place, wearing his face', it: 'posto, con il suo volto' },
  },
  {
    owner: 'mance-rayder',
    person: 'ramsay-snow',
    unit: 'chapter',
    at: 341,
    order: 57,
    words: {
      en: 'and has flayed his spearwives',
      it: 'le sue mogli di lancia',
    },
  },
  {
    owner: 'cotter-pyke',
    person: 'jon-snow',
    unit: 'chapter',
    at: 321,
    order: 57,
    words: {
      en: 'free folk away from Hardhome',
      it: 'popolo libero da Aspra Dimora',
    },
  },
  {
    owner: 'cotter-pyke',
    person: 'jon-snow',
    unit: 'chapter',
    at: 330,
    order: 58,
    words: { en: 'the woods and the water', it: 'nell’acqua ci sono i morti' },
  },
  {
    owner: 'olly',
    person: 'tormund',
    unit: 'episode',
    at: 52,
    order: 344,
    words: { en: 'a sword and is disarmed', it: 'una spada e viene disarmato' },
  },
  {
    owner: 'olly',
    person: 'alliser-thorne',
    unit: 'episode',
    at: 52,
    order: 344,
    words: { en: 'the ice cells with Olly', it: 'celle di ghiaccio con Olly' },
  },
  {
    owner: 'olly',
    person: 'jon-snow',
    unit: 'episode',
    at: 53,
    order: 344,
    words: {
      en: 'who cuts the rope himself',
      it: 'taglia la corda di persona',
    },
  },
  {
    owner: 'olly',
    person: 'alliser-thorne',
    unit: 'episode',
    at: 53,
    order: 344,
    words: {
      en: 'the mutiny, hanged beside Olly',
      it: 'l’ammutinamento, impiccato accanto a Olly',
    },
  },
  {
    owner: 'wun-weg-wun-dar-wun',
    person: 'jon-snow',
    unit: 'chapter',
    at: 311,
    order: 56,
    words: { en: 'as often as he can', it: 'lui ogni volta che può' },
  },
  {
    owner: 'wun-weg-wun-dar-wun',
    person: 'leathers',
    unit: 'chapter',
    at: 311,
    order: 56,
    words: { en: 'and tells Jon his name', it: 'a Jon il suo nome' },
  },
  {
    owner: 'wun-weg-wun-dar-wun',
    person: 'selyse-baratheon',
    unit: 'chapter',
    at: 316,
    order: 57,
    words: {
      en: 'his laugh frightens her party',
      it: 'sua risata spaventa il seguito',
    },
  },
  {
    owner: 'wun-weg-wun-dar-wun',
    person: 'shireen-baratheon',
    unit: 'chapter',
    at: 316,
    order: 57,
    words: {
      en: 'at the giant in wonder',
      it: 'guarda il gigante con meraviglia',
    },
  },
  {
    owner: 'wun-weg-wun-dar-wun',
    person: 'patrek-of-kings-mountain',
    unit: 'chapter',
    at: 341,
    order: 57,
    words: {
      en: 'Patrek’s body against the tower',
      it: 'ser Patrek contro la torre',
    },
  },
  {
    owner: 'wun-weg-wun-dar-wun',
    person: 'jon-snow',
    unit: 'chapter',
    at: 341,
    order: 57,
    words: {
      en: 'stab Jon as he does',
      it: 'confratelli dei Guardiani pugnalano Jon',
    },
  },
  {
    owner: 'leathers',
    person: 'jon-snow',
    unit: 'chapter',
    at: 311,
    order: 56,
    words: {
      en: 'him master-at-arms of Castle Black',
      it: 'maestro d’armi di Castello Nero',
    },
  },
  {
    owner: 'leathers',
    person: 'bowen-marsh',
    unit: 'chapter',
    at: 311,
    order: 56,
    words: {
      en: 'to a wildling as master-at-arms',
      it: 'un bruto come maestro d’armi',
    },
  },
  {
    owner: 'alys-karstark',
    person: 'sigorn',
    unit: 'chapter',
    at: 321,
    order: 57,
    words: {
      en: 'leap a burning ditch together',
      it: 'insieme un fossato in fiamme',
    },
  },
  {
    owner: 'alys-karstark',
    person: 'jon-snow',
    unit: 'chapter',
    at: 321,
    order: 57,
    words: { en: 'Jon weds her to Sigorn', it: 'le dà in sposo Sigorn' },
  },
  {
    owner: 'sigorn',
    person: 'alys-karstark',
    unit: 'chapter',
    at: 321,
    order: 57,
    words: {
      en: 'to Sigorn’s two hundred Thenns',
      it: 'ai duecento Thenn di Sigorn',
    },
  },
  {
    owner: 'sigorn',
    person: 'jon-snow',
    unit: 'chapter',
    at: 321,
    order: 57,
    words: {
      en: 'his marriage to Alys Karstark',
      it: 'suo matrimonio con Alys Karstark',
    },
  },
  {
    owner: 'patrek-of-kings-mountain',
    person: 'selyse-baratheon',
    unit: 'chapter',
    at: 321,
    order: 57,
    words: {
      en: 'he escorts to Castle Black',
      it: 'scorta fino a Castello Nero',
    },
  },
  {
    owner: 'patrek-of-kings-mountain',
    person: 'alys-karstark',
    unit: 'chapter',
    at: 321,
    order: 57,
    words: {
      en: 'made her a better husband',
      it: 'per lei un marito migliore',
    },
  },
  {
    owner: 'gerrick-kingsblood',
    person: 'selyse-baratheon',
    unit: 'chapter',
    at: 341,
    order: 57,
    words: {
      en: 'three daughters to her knights',
      it: 'figlie di Gerrick ai propri cavalieri',
    },
  },
  {
    owner: 'gerrick-kingsblood',
    person: 'axell-florent',
    unit: 'chapter',
    at: 341,
    order: 57,
    words: {
      en: 'to one of Gerrick’s daughters',
      it: 'di una delle figlie di Gerrick',
    },
  },
]

/**
 * Cards rewritten in review: an earlier card carried into a
 * later entry where it was no longer true, or a card that stopped being true
 * before the owner's next snapshot. A card stays on the page until that next
 * snapshot, or longer when a later snapshot reuses it, so each row checks the
 * new words at the pin and the stale ones at every count the card stays on
 * the page, and at every stage-6 count of the other medium.
 */
interface Refreshed {
  at: number
  fresh: Record<Locale, string>
  owner: string
  person: string
  stale: Record<Locale, string[]>
  unit: Unit
}

const REFRESHED: Refreshed[] = [
  {
    owner: 'denys-mallister',
    person: 'jon-snow',
    unit: 'episode',
    at: 51,
    fresh: { en: 'Late Lord Commander · ', it: 'Defunto Lord comandante · ' },
    stale: {
      en: ['Jon’s own brothers stab him'],
      it: ['i confratelli pugnalano Jon'],
    },
  },
  {
    owner: 'denys-mallister',
    person: 'jon-snow',
    unit: 'episode',
    at: 52,
    fresh: { en: 'Lord Commander · ', it: 'Lord Comandante · ' },
    stale: { en: ['Late Lord Commander'], it: ['Defunto Lord comandante'] },
  },
  {
    owner: 'denys-mallister',
    person: 'jon-snow',
    unit: 'episode',
    at: 53,
    fresh: { en: 'Former Lord Commander · ', it: 'Ex Lord Comandante · ' },
    stale: { en: [], it: [] },
  },
  {
    owner: 'tormund',
    person: 'jon-snow',
    unit: 'chapter',
    at: 272,
    fresh: { en: 'Jon is now Lord Commander', it: 'Ora Jon è Lord Comandante' },
    stale: { en: ['who comes to parley'], it: ['che viene a trattare'] },
  },
  {
    owner: 'janos-slynt',
    person: 'alliser-thorne',
    unit: 'chapter',
    at: 272,
    fresh: {
      en: 'with whom Janos came to Castle Black',
      it: 'con cui Janos è arrivato a Castello Nero',
    },
    stale: {
      en: ['Janos comes to Castle Black'],
      it: ['Janos arriva a Castello Nero'],
    },
  },
  {
    owner: 'janos-slynt',
    person: 'jon-snow',
    unit: 'chapter',
    at: 272,
    fresh: { en: 'Jon won the vote', it: 'Jon ha vinto la votazione' },
    stale: { en: ['Janos shouts against him'], it: ['Janos protesta'] },
  },
  {
    owner: 'ghost-direwolf',
    person: 'jon-snow',
    unit: 'chapter',
    at: 275,
    fresh: {
      en: 'saw through Ghost’s eyes',
      it: 'vedeva con gli occhi di Spettro',
    },
    stale: {
      en: ['sees through Ghost’s eyes'],
      it: ['vede con gli occhi di Spettro'],
    },
  },
  {
    owner: 'mance-rayder',
    person: 'jon-snow',
    unit: 'chapter',
    at: 272,
    fresh: { en: 'Lord Commander · ', it: 'Lord Comandante · ' },
    stale: {
      en: ['Envoy of the Watch · The crow sent to treat'],
      it: ['Inviato dei Guardiani della notte · Il corvo mandato'],
    },
  },
  {
    owner: 'mance-rayder',
    person: 'val',
    unit: 'chapter',
    at: 272,
    fresh: {
      en: 'Jon would not let her bring the baby to Mance',
      it: 'Jon non le ha permesso di portare il bambino da Mance',
    },
    stale: { en: ['Jon will not let her'], it: ['Jon non le permette'] },
  },
  {
    owner: 'selyse-baratheon',
    person: 'patrek-of-kings-mountain',
    unit: 'chapter',
    at: 341,
    fresh: {
      en: 'whom she meant to wed to Val',
      it: 'che lei voleva dare in sposo a Val',
    },
    stale: { en: ['she means to wed'], it: ['lei vuole dare in sposo'] },
  },
  {
    owner: 'mance-rayder',
    person: 'ramsay-snow',
    unit: 'chapter',
    at: 341,
    fresh: { en: 'Letter writer · ', it: 'Autore della lettera · ' },
    stale: { en: ['Captor · '], it: ['Carceriere · '] },
  },
  {
    owner: 'jon-snow',
    person: 'davos-seaworth',
    unit: 'episode',
    at: 51,
    fresh: {
      en: 'Knight · Stannis’s former Hand',
      it: 'Cavaliere · L’ex Primo Cavaliere di Stannis',
    },
    stale: { en: ['Hand of the King · '], it: ['Primo Cavaliere del re · '] },
  },
  {
    owner: 'jon-snow',
    person: 'mance-rayder',
    unit: 'chapter',
    at: 282,
    fresh: { en: 'Late king · ', it: 'Re defunto · ' },
    stale: { en: [], it: [] },
  },
  {
    owner: 'melisandre',
    person: 'mance-rayder',
    unit: 'chapter',
    at: 282,
    fresh: { en: 'Late king · ', it: 'Re defunto · ' },
    stale: { en: [], it: [] },
  },
  {
    owner: 'alliser-thorne',
    person: 'jon-snow',
    unit: 'episode',
    at: 51,
    fresh: { en: 'Late Lord Commander · ', it: 'Defunto Lord comandante · ' },
    stale: { en: [], it: [] },
  },
  {
    owner: 'davos-seaworth',
    person: 'jon-snow',
    unit: 'episode',
    at: 51,
    fresh: { en: 'Late Lord Commander · ', it: 'Defunto Lord comandante · ' },
    stale: { en: [], it: [] },
  },
  {
    owner: 'eddison-tollett',
    person: 'jon-snow',
    unit: 'episode',
    at: 51,
    fresh: { en: 'Late Lord Commander · ', it: 'Defunto Lord comandante · ' },
    stale: { en: [], it: [] },
  },
  {
    owner: 'melisandre',
    person: 'jon-snow',
    unit: 'episode',
    at: 51,
    fresh: { en: 'Late Lord Commander · ', it: 'Defunto Lord comandante · ' },
    stale: { en: [], it: [] },
  },
  {
    owner: 'olly',
    person: 'jon-snow',
    unit: 'episode',
    at: 51,
    fresh: { en: 'Late Lord Commander · ', it: 'Defunto Lord comandante · ' },
    stale: { en: [], it: [] },
  },
  {
    owner: 'othell-yarwyck',
    person: 'jon-snow',
    unit: 'episode',
    at: 51,
    fresh: { en: 'Late Lord Commander · ', it: 'Defunto Lord comandante · ' },
    stale: { en: [], it: [] },
  },
  {
    owner: 'othell-yarwyck',
    person: 'jon-snow',
    unit: 'episode',
    at: 52,
    fresh: { en: 'Lord Commander · ', it: 'Lord Comandante · ' },
    stale: { en: ['Late Lord Commander'], it: ['Defunto Lord comandante'] },
  },
  {
    owner: 'melisandre',
    person: 'selyse-baratheon',
    unit: 'episode',
    at: 53,
    fresh: { en: 'Late queen · ', it: 'Regina defunta · ' },
    stale: {
      en: ['Queen · The queen, who hangs'],
      it: ['Regina · La regina, che si impicca'],
    },
  },
  {
    owner: 'tormund',
    person: 'mance-rayder',
    unit: 'chapter',
    at: 282,
    fresh: { en: 'Late king · ', it: 'Re defunto · ' },
    stale: {
      en: ['King · The King-Beyond-the-Wall, taken'],
      it: ['Re · Il Re oltre la Barriera, catturato'],
    },
  },
  {
    owner: 'lord-of-bones',
    person: 'mance-rayder',
    unit: 'chapter',
    at: 282,
    fresh: { en: 'Late king · ', it: 'Re defunto · ' },
    stale: {
      en: ['King · The King-Beyond-the-Wall, taken during'],
      it: ['Re · Il Re oltre la Barriera, catturato durante'],
    },
  },
  {
    owner: 'davos-seaworth',
    person: 'stannis-baratheon',
    unit: 'episode',
    at: 51,
    fresh: { en: 'Late king · ', it: 'Re defunto · ' },
    stale: {
      en: ['King · The king, whose army'],
      it: ['Re · Il re, il cui esercito'],
    },
  },
  {
    owner: 'davos-seaworth',
    person: 'stannis-baratheon',
    unit: 'episode',
    at: 54,
    fresh: { en: 'Late king · ', it: 'Re defunto · ' },
    stale: { en: ['King · The king, routed'], it: ['Re · Il re, sconfitto'] },
  },
  {
    owner: 'melisandre',
    person: 'stannis-baratheon',
    unit: 'episode',
    at: 51,
    fresh: { en: 'Late king · ', it: 'Re defunto · ' },
    stale: {
      en: ['King · The king, whose camp'],
      it: ['Re · Il re, dal cui campo'],
    },
  },
  {
    owner: 'melisandre',
    person: 'stannis-baratheon',
    unit: 'episode',
    at: 53,
    fresh: { en: 'Late king · ', it: 'Re defunto · ' },
    stale: {
      en: ['King · The king she followed, who she now'],
      it: ['Re · Il re che ha seguito, che ora'],
    },
  },
  {
    owner: 'melisandre',
    person: 'selyse-baratheon',
    unit: 'episode',
    at: 51,
    fresh: { en: 'Late queen · ', it: 'Regina defunta · ' },
    stale: {
      en: ['Queen · The queen, who hangs'],
      it: ['Regina · La regina, che si impicca'],
    },
  },
  {
    owner: 'tormund',
    person: 'mance-rayder',
    unit: 'episode',
    at: 51,
    fresh: { en: 'Late king · ', it: 'Re defunto · ' },
    stale: {
      en: ['King · The King-Beyond-the-Wall. Stannis'],
      it: ['Re · Il Re oltre la Barriera. Stannis'],
    },
  },
  {
    owner: 'patrek-of-kings-mountain',
    person: 'val',
    unit: 'chapter',
    at: 325,
    fresh: { en: 'back at Castle Black', it: 'tornata a Castello Nero' },
    stale: { en: [], it: [] },
  },
  {
    owner: 'cotter-pyke',
    person: 'stannis-baratheon',
    unit: 'chapter',
    at: 289,
    fresh: {
      en: 'plans to march south',
      it: 'si prepara a marciare verso sud',
    },
    stale: { en: ['gone south'], it: ['partito dalla Barriera'] },
  },
  {
    owner: 'melisandre',
    person: 'stannis-baratheon',
    unit: 'chapter',
    at: 289,
    fresh: { en: 'plans to march south', it: 'si prepara a partire' },
    stale: {
      en: ['who marches south', 'She stays behind'],
      it: ['che parte dalla Barriera', 'Lei resta'],
    },
  },
  {
    owner: 'melisandre',
    person: 'stannis-baratheon',
    unit: 'chapter',
    at: 293,
    fresh: { en: 'She stayed behind', it: 'Lei è rimasta' },
    stale: {
      en: ['who marches south', 'plans to march'],
      it: ['che parte dalla Barriera', 'si prepara'],
    },
  },
  {
    owner: 'jon-snow',
    person: 'stannis-baratheon',
    unit: 'chapter',
    at: 293,
    fresh: { en: 'as Jon advised', it: 'come gli ha consigliato Jon' },
    stale: { en: ['means to march on the Dreadfort'], it: ['Forte Terrore'] },
  },
  {
    owner: 'selyse-baratheon',
    person: 'melisandre',
    unit: 'chapter',
    at: 272,
    fresh: {
      en: 'gone north with the king',
      it: 'partita verso nord con il re',
    },
    stale: {
      en: ['now with the king in the North'],
      it: ['ora con il re nel Nord'],
    },
  },
  {
    owner: 'val',
    person: 'tormund',
    unit: 'chapter',
    at: 311,
    fresh: {
      en: 'Chief she was sent to find',
      it: 'Capo che è stata mandata a cercare',
    },
    stale: { en: ['Chief she must find'], it: ['Capo che deve cercare'] },
  },
  {
    owner: 'eddison-tollett',
    person: 'jon-snow',
    unit: 'chapter',
    at: 316,
    fresh: {
      en: 'has sent Edd from Castle Black',
      it: 'ha mandato Edd via da Castello Nero',
    },
    stale: { en: ['means to send Edd'], it: ['intende mandare Edd'] },
  },
  {
    owner: 'val',
    person: 'jon-snow',
    unit: 'chapter',
    at: 272,
    fresh: { en: 'Jon is now Lord Commander', it: 'Ora Jon è Lord Comandante' },
    stale: { en: ['tells her she may not'], it: ['le dice che non può'] },
  },
  {
    owner: 'alliser-thorne',
    person: 'lord-of-bones',
    unit: 'chapter',
    at: 272,
    fresh: { en: 'then a captive', it: 'allora prigioniero' },
    stale: { en: ['The captive wildling'], it: ['Il bruto prigioniero'] },
  },
  {
    owner: 'alliser-thorne',
    person: 'jon-snow',
    unit: 'chapter',
    at: 272,
    fresh: {
      en: 'chosen Lord Commander over Janos',
      it: 'scelto Lord Comandante al posto di Janos',
    },
    stale: {
      en: ['whose name is put forward'],
      it: ['il cui nome viene proposto'],
    },
  },
  {
    owner: 'alliser-thorne',
    person: 'janos-slynt',
    unit: 'chapter',
    at: 272,
    fresh: { en: 'Janos lost to Jon', it: 'Janos ha perso contro Jon' },
    stale: { en: ['Janos loses to Jon'], it: ['Janos perde contro Jon'] },
  },
  {
    owner: 'bowen-marsh',
    person: 'samwell-tarly',
    unit: 'chapter',
    at: 272,
    fresh: {
      en: 'once sent to Maester Aemon’s library',
      it: 'ha mandato un tempo nella biblioteca',
    },
    stale: {
      en: ['A new brother of the Watch'],
      it: ['Un nuovo confratello dei Guardiani'],
    },
  },
  {
    owner: 'bowen-marsh',
    person: 'jon-snow',
    unit: 'chapter',
    at: 272,
    fresh: {
      en: 'The steward chosen Lord Commander',
      it: 'L’attendente scelto Lord Comandante',
    },
    stale: { en: ['who wins the choosing'], it: ['che vince la scelta'] },
  },
  {
    owner: 'othell-yarwyck',
    person: 'jon-snow',
    unit: 'chapter',
    at: 272,
    fresh: { en: 'now Lord Commander', it: 'ora Lord Comandante' },
    stale: {
      en: ['Othell withdraws from the choosing'],
      it: ['si ritira dalla scelta'],
    },
  },
  {
    owner: 'othell-yarwyck',
    person: 'alliser-thorne',
    unit: 'chapter',
    at: 272,
    fresh: {
      en: 'at the choosing that Jon won',
      it: 'alla scelta vinta da Jon',
    },
    stale: { en: ['presses him to withdraw'], it: ['lo spinge a ritirarsi'] },
  },
  {
    owner: 'othell-yarwyck',
    person: 'samwell-tarly',
    unit: 'episode',
    at: 51,
    fresh: { en: 'Jon has sent Sam south', it: 'Jon lo ha mandato a sud' },
    stale: { en: ['Othell counts the votes'], it: ['Othell conta i voti'] },
  },
  {
    owner: 'janos-slynt',
    person: 'othell-yarwyck',
    unit: 'chapter',
    at: 272,
    fresh: {
      en: 'withdrew for Jon instead',
      it: 'si è ritirato invece a favore di Jon',
    },
    stale: { en: ['want to withdraw'], it: ['vorrebbero far ritirare'] },
  },
  {
    owner: 'jon-snow',
    person: 'stannis-baratheon',
    unit: 'chapter',
    at: 300,
    fresh: { en: 'as Jon advised', it: 'come gli ha consigliato Jon' },
    stale: {
      en: ['means to march on the Dreadfort'],
      it: ['vuole marciare su Forte Terrore'],
    },
  },
  {
    owner: 'eddison-tollett',
    person: 'jon-snow',
    unit: 'chapter',
    at: 272,
    fresh: {
      en: 'now Lord Commander himself',
      it: 'ora a sua volta Lord Comandante',
    },
    stale: {
      en: ['Jon brings him Jeor’s orders'],
      it: ['Jon gli porta gli ordini'],
    },
  },
  {
    owner: 'eddison-tollett',
    person: 'samwell-tarly',
    unit: 'chapter',
    at: 272,
    fresh: { en: 'sent to the Citadel', it: 'mandato alla Cittadella' },
    stale: {
      en: ['Craster marries his own daughters', 'keeps the ravens'],
      it: ['Craster sposa le proprie figlie', 'si occupa dei corvi'],
    },
  },
  {
    owner: 'melisandre',
    person: 'stannis-baratheon',
    unit: 'chapter',
    at: 272,
    fresh: {
      en: 'followed north to save the Wall',
      it: 'a nord per salvare la Barriera',
    },
    stale: { en: ['wrong about Tommen'], it: ['si sbaglia su Tommen'] },
  },
  {
    owner: 'melisandre',
    person: 'davos-seaworth',
    unit: 'chapter',
    at: 272,
    fresh: {
      en: 'came north with Stannis to save the Wall',
      it: 'venuto a nord con Stannis per salvare',
    },
    stale: { en: ['reads him the letter'], it: ['gli legge la lettera'] },
  },
  {
    owner: 'melisandre',
    person: 'jon-snow',
    unit: 'chapter',
    at: 341,
    fresh: {
      en: 'gives the rescue to Tormund',
      it: 'affida i soccorsi a Tormund',
    },
    stale: { en: ['means to lead a rescue'], it: ['vuole guidare i soccorsi'] },
  },
  {
    owner: 'selyse-baratheon',
    person: 'stannis-baratheon',
    unit: 'chapter',
    at: 272,
    fresh: {
      en: 'gone north to save the Wall',
      it: 'partito verso nord per salvare la Barriera',
    },
    stale: { en: ['should not have to beg'], it: ['non dovrebbe mendicare'] },
  },
  {
    owner: 'selyse-baratheon',
    person: 'shireen-baratheon',
    unit: 'chapter',
    at: 272,
    fresh: { en: 'Her only daughter', it: 'La sua unica figlia' },
    stale: { en: ['white raven'], it: ['corvo bianco'] },
  },
  {
    owner: 'shireen-baratheon',
    person: 'edric-storm',
    unit: 'chapter',
    at: 272,
    fresh: {
      en: 'once her playmate on Dragonstone',
      it: 'un tempo suo compagno di giochi',
    },
    stale: {
      en: ['plays monsters and maidens'],
      it: ['gioca a mostri e fanciulle'],
    },
  },
  {
    owner: 'shireen-baratheon',
    person: 'melisandre',
    unit: 'chapter',
    at: 272,
    fresh: {
      en: 'gone north with the king',
      it: 'partita verso nord con il re',
    },
    stale: { en: ['comet in the sky'], it: ['cometa nel cielo'] },
  },
  {
    owner: 'lord-of-bones',
    person: 'jon-snow',
    unit: 'chapter',
    at: 272,
    fresh: { en: 'Jon is now Lord Commander', it: 'Ora Jon è Lord Comandante' },
    stale: { en: ['Janos sends Jon out'], it: ['Janos manda Jon'] },
  },
  {
    owner: 'lord-of-bones',
    person: 'janos-slynt',
    unit: 'chapter',
    at: 272,
    fresh: {
      en: 'who mocked him at Jon’s trial',
      it: 'che lo ha deriso al processo di Jon',
    },
    stale: { en: ['kicks him silent'], it: ['lo zittisce'] },
  },
  {
    owner: 'lord-of-bones',
    person: 'mance-rayder',
    unit: 'chapter',
    at: 282,
    fresh: {
      en: 'burned in a cage at Castle Black',
      it: 'bruciato in una gabbia a Castello Nero',
    },
    stale: {
      en: ['taken by Stannis’s knights during the parley.'],
      it: ['dai cavalieri di Stannis durante il colloquio'],
    },
  },
  {
    owner: 'tormund',
    person: 'mance-rayder',
    unit: 'chapter',
    at: 272,
    fresh: {
      en: 'taken when Stannis’s knights broke the free folk',
      it: 'hanno spezzato il popolo libero',
    },
    stale: {
      en: ['threatens to have Tormund'],
      it: ['minaccia di far suonare'],
    },
  },
  {
    owner: 'val',
    person: 'mance-rayder',
    unit: 'chapter',
    at: 272,
    fresh: {
      en: 'a captive at Castle Black',
      it: 'tenuto prigioniero a Castello Nero',
    },
    stale: { en: ['only Maester Aemon may see'], it: ['maestro Aemon'] },
  },
  {
    owner: 'val',
    person: 'mance-rayder',
    unit: 'chapter',
    at: 282,
    fresh: {
      en: 'burned in a cage before the free folk',
      it: 'bruciato in una gabbia davanti al popolo libero',
    },
    stale: {
      en: ['only Maester Aemon may see', 'a captive at Castle Black'],
      it: ['maestro Aemon', 'prigioniero a Castello Nero'],
    },
  },
  {
    owner: 'val',
    person: 'mance-rayder',
    unit: 'chapter',
    at: 303,
    fresh: {
      en: 'another man burned in his place',
      it: 'al suo posto è bruciato un altro uomo',
    },
    stale: { en: ['only Maester Aemon may see'], it: ['maestro Aemon'] },
  },
  {
    owner: 'cotter-pyke',
    person: 'stannis-baratheon',
    unit: 'chapter',
    at: 272,
    fresh: { en: 'angry at how long', it: 'irritato per quanto' },
    stale: {
      en: ['The Watch has now chosen Jon'],
      it: ['Ora la scelta è caduta su Jon'],
    },
  },
  {
    owner: 'cotter-pyke',
    person: 'stannis-baratheon',
    unit: 'chapter',
    at: 293,
    fresh: {
      en: 'gone south from the Wall',
      it: 'partito dalla Barriera verso sud',
    },
    stale: { en: ['The king at Castle Black'], it: ['Il re a Castello Nero'] },
  },
  {
    owner: 'cotter-pyke',
    person: 'samwell-tarly',
    unit: 'chapter',
    at: 272,
    fresh: {
      en: 'talked him into backing Jon',
      it: 'lo ha convinto a sostenere Jon',
    },
    stale: {
      en: ['who comes to see him during the choosing'],
      it: ['che va da lui durante la scelta'],
    },
  },
  {
    owner: 'cotter-pyke',
    person: 'jon-snow',
    unit: 'chapter',
    at: 272,
    fresh: { en: 'now Lord Commander', it: 'ora Lord Comandante' },
    stale: {
      en: ['The young brother he backs'],
      it: ['che sostiene alla scelta'],
    },
  },
  {
    owner: 'olly',
    person: 'samwell-tarly',
    unit: 'episode',
    at: 51,
    fresh: {
      en: 'Sam has left for the Citadel',
      it: 'Sam è partito per la Cittadella',
    },
    stale: {
      en: ['who tells Olly that Jon knows'],
      it: ['che rassicura Olly'],
    },
  },
  {
    owner: 'ghost-direwolf',
    person: 'samwell-tarly',
    unit: 'episode',
    at: 51,
    fresh: { en: 'Ghost comes to their rescue', it: 'Spettro accorre' },
    stale: { en: [], it: ['Ghost accorre'] },
  },
  {
    owner: 'bowen-marsh',
    person: 'samwell-tarly',
    unit: 'chapter',
    at: 282,
    fresh: { en: 'Jon has sent Sam south', it: 'Jon lo ha mandato a sud' },
    stale: {
      en: ['A new brother of the Watch'],
      it: ['Un nuovo confratello dei Guardiani'],
    },
  },
  {
    owner: 'bowen-marsh',
    person: 'othell-yarwyck',
    unit: 'chapter',
    at: 282,
    fresh: {
      en: 'pressed to withdraw for Janos',
      it: 'hanno spinto a ritirarsi',
    },
    stale: {
      en: ['press to withdraw for Janos'],
      it: ['spingono a ritirarsi'],
    },
  },
  {
    owner: 'bowen-marsh',
    person: 'stannis-baratheon',
    unit: 'chapter',
    at: 282,
    fresh: {
      en: 'knelt as they came through',
      it: 'si è inginocchiato il popolo libero',
    },
    stale: {
      en: ['kneel as they come through'],
      it: ['si inginocchia il popolo libero'],
    },
  },
  {
    owner: 'bowen-marsh',
    person: 'stannis-baratheon',
    unit: 'chapter',
    at: 311,
    fresh: {
      en: 'has since marched south',
      it: 'ha lasciato la Barriera verso sud',
    },
    stale: {
      en: ['kneel as they come through'],
      it: ['si inginocchia il popolo libero'],
    },
  },
  {
    owner: 'alliser-thorne',
    person: 'othell-yarwyck',
    unit: 'chapter',
    at: 300,
    fresh: {
      en: 'pressed to back Janos',
      it: 'hanno spinto a sostenere Janos',
    },
    stale: {
      en: ['press to withdraw and back Janos'],
      it: ['spingono a ritirarsi'],
    },
  },
  {
    owner: 'alliser-thorne',
    person: 'lord-of-bones',
    unit: 'chapter',
    at: 300,
    fresh: {
      en: 'whom Alliser and Janos brought out',
      it: 'che Alliser e Janos hanno portato a dire',
    },
    stale: {
      en: ['Janos bring out', 'in Jon’s keeping'],
      it: ['fanno parlare', 'custodia di Jon'],
    },
  },
  {
    owner: 'othell-yarwyck',
    person: 'alliser-thorne',
    unit: 'chapter',
    at: 311,
    fresh: {
      en: 'at the choosing that Jon won',
      it: 'alla scelta vinta da Jon',
    },
    stale: { en: ['presses him to withdraw'], it: ['lo spinge a ritirarsi'] },
  },
  {
    owner: 'othell-yarwyck',
    person: 'alliser-thorne',
    unit: 'chapter',
    at: 341,
    fresh: {
      en: 'at the choosing that Jon won',
      it: 'alla scelta vinta da Jon',
    },
    stale: { en: ['presses him to withdraw'], it: ['lo spinge a ritirarsi'] },
  },
  {
    owner: 'othell-yarwyck',
    person: 'samwell-tarly',
    unit: 'episode',
    at: 53,
    fresh: { en: 'Jon has sent Sam south', it: 'Jon lo ha mandato a sud' },
    stale: { en: ['Othell counts the votes'], it: ['Othell conta i voti'] },
  },
  {
    owner: 'eddison-tollett',
    person: 'samwell-tarly',
    unit: 'chapter',
    at: 279,
    fresh: { en: 'sent south by Jon', it: 'mandato da Jon a sud' },
    stale: {
      en: ['Craster marries his own daughters', 'keeps the ravens'],
      it: ['Craster sposa le proprie figlie', 'si occupa dei corvi'],
    },
  },
  {
    owner: 'eddison-tollett',
    person: 'samwell-tarly',
    unit: 'chapter',
    at: 307,
    fresh: {
      en: 'The steward who kept the ravens',
      it: 'si occupava dei corvi',
    },
    stale: {
      en: ['Craster marries his own daughters', 'keeps the ravens'],
      it: ['Craster sposa le proprie figlie', 'si occupa dei corvi'],
    },
  },
  {
    owner: 'melisandre',
    person: 'stannis-baratheon',
    unit: 'chapter',
    at: 275,
    fresh: {
      en: 'followed north to save the Wall',
      it: 'a nord per salvare la Barriera',
    },
    stale: { en: ['wrong about Tommen'], it: ['si sbaglia su Tommen'] },
  },
  {
    owner: 'melisandre',
    person: 'davos-seaworth',
    unit: 'chapter',
    at: 275,
    fresh: {
      en: 'came north with Stannis to save the Wall',
      it: 'venuto a nord con Stannis per salvare',
    },
    stale: {
      en: ['reads him the letter', 'stayed behind', 'sailed'],
      it: ['gli legge la lettera', 'rimasto indietro', 'salpato'],
    },
  },
  {
    owner: 'melisandre',
    person: 'davos-seaworth',
    unit: 'chapter',
    at: 282,
    fresh: {
      en: 'sailed from the Wall to win White Harbor',
      it: 'salpato dalla Barriera',
    },
    stale: {
      en: ['reads him the letter', 'stayed behind'],
      it: ['gli legge la lettera', 'rimasto indietro'],
    },
  },
  {
    owner: 'melisandre',
    person: 'davos-seaworth',
    unit: 'chapter',
    at: 289,
    fresh: {
      en: 'sailed from the Wall to win White Harbor',
      it: 'salpato dalla Barriera',
    },
    stale: {
      en: ['reads him the letter', 'stayed behind'],
      it: ['gli legge la lettera', 'rimasto indietro'],
    },
  },
  {
    owner: 'melisandre',
    person: 'davos-seaworth',
    unit: 'chapter',
    at: 300,
    fresh: {
      en: 'sailed from the Wall to win White Harbor',
      it: 'salpato dalla Barriera',
    },
    stale: {
      en: ['reads him the letter', 'stayed behind'],
      it: ['gli legge la lettera', 'rimasto indietro'],
    },
  },
  {
    owner: 'melisandre',
    person: 'mance-rayder',
    unit: 'chapter',
    at: 303,
    fresh: {
      en: 'giving his face to the Lord of Bones',
      it: 'dando il volto di Mance al Lord delle Ossa',
    },
    stale: {
      en: ['hides under a glamour', 'She sends Mance'],
      it: ['nasconde con un incantesimo', 'Manda Mance'],
    },
  },
  {
    owner: 'melisandre',
    person: 'mance-rayder',
    unit: 'chapter',
    at: 321,
    fresh: {
      en: 'She sent him south with six spearwives',
      it: 'Lo ha mandato a sud con sei mogli di lancia',
    },
    stale: {
      en: ['hides under a glamour', 'She sends Mance'],
      it: ['nasconde con un incantesimo', 'Manda Mance'],
    },
  },
  {
    owner: 'melisandre',
    person: 'davos-seaworth',
    unit: 'episode',
    at: 51,
    fresh: {
      en: 'Stannis’s former Hand',
      it: 'L’ex Primo Cavaliere di Stannis',
    },
    stale: {
      en: ['Stannis’s Hand, who'],
      it: ['Il Primo Cavaliere di Stannis'],
    },
  },
  {
    owner: 'melisandre',
    person: 'davos-seaworth',
    unit: 'episode',
    at: 53,
    fresh: {
      en: 'at whose plea she brought Jon back',
      it: 'su richiesta del quale',
    },
    stale: { en: ['She has lost her faith'], it: ['ha perso la fede'] },
  },
  {
    owner: 'davos-seaworth',
    person: 'jon-snow',
    unit: 'episode',
    at: 54,
    fresh: { en: 'given up his command', it: 'ha rinunciato al comando' },
    stale: { en: ['helps Jon to his feet'], it: ['aiuta Jon ad alzarsi'] },
  },
  {
    owner: 'shireen-baratheon',
    person: 'melisandre',
    unit: 'chapter',
    at: 316,
    fresh: {
      en: 'stayed at Castle Black when the king marched south',
      it: 'rimasta a Castello Nero',
    },
    stale: { en: ['comet in the sky'], it: ['cometa nel cielo'] },
  },
  {
    owner: 'tormund',
    person: 'mance-rayder',
    unit: 'chapter',
    at: 325,
    fresh: {
      en: 'Tormund believes Mance burned',
      it: 'Tormund crede che Mance sia bruciato',
    },
    stale: {
      en: ['threatens to have Tormund'],
      it: ['minaccia di far suonare'],
    },
  },
  {
    owner: 'tormund',
    person: 'mance-rayder',
    unit: 'chapter',
    at: 330,
    fresh: {
      en: 'Tormund believes Mance burned',
      it: 'Tormund crede che Mance sia bruciato',
    },
    stale: {
      en: ['threatens to have Tormund'],
      it: ['minaccia di far suonare'],
    },
  },
  {
    owner: 'tormund',
    person: 'mance-rayder',
    unit: 'chapter',
    at: 341,
    fresh: {
      en: 'claims to hold Mance in a cage',
      it: 'sostiene di tenere Mance in gabbia',
    },
    stale: {
      en: ['threatens to have Tormund'],
      it: ['minaccia di far suonare'],
    },
  },
  {
    owner: 'tormund',
    person: 'stannis-baratheon',
    unit: 'chapter',
    at: 325,
    fresh: {
      en: 'has since marched south against the Boltons',
      it: 'è partito verso sud contro i Bolton',
    },
    stale: { en: ['Tormund escapes them'], it: ['Tormund riesce a sfuggire'] },
  },
  {
    owner: 'tormund',
    person: 'stannis-baratheon',
    unit: 'chapter',
    at: 330,
    fresh: {
      en: 'has since marched south against the Boltons',
      it: 'è partito verso sud contro i Bolton',
    },
    stale: { en: ['Tormund escapes them'], it: ['Tormund riesce a sfuggire'] },
  },
  {
    owner: 'tormund',
    person: 'stannis-baratheon',
    unit: 'chapter',
    at: 341,
    fresh: {
      en: 'claims Stannis died in battle',
      it: 'sostiene che Stannis è morto',
    },
    stale: { en: ['Tormund escapes them'], it: ['Tormund riesce a sfuggire'] },
  },
  {
    owner: 'val',
    person: 'tormund',
    unit: 'chapter',
    at: 311,
    fresh: { en: 'she was sent to find', it: 'è stata mandata a cercare' },
    stale: { en: ['she goes to find'], it: ['che va a cercare'] },
  },
  {
    owner: 'mance-rayder',
    person: 'val',
    unit: 'chapter',
    at: 303,
    fresh: {
      en: 'taken captive with the free folk',
      it: 'fatta prigioniera con il popolo libero',
    },
    stale: {
      en: ['held captive at Castle Black', 'will not let her bring the baby'],
      it: [
        'prigioniera a Castello Nero',
        'non le permette di portare il bambino',
      ],
    },
  },
  {
    owner: 'mance-rayder',
    person: 'melisandre',
    unit: 'chapter',
    at: 303,
    fresh: {
      en: 'gave his face to the Lord of Bones',
      it: 'ha dato il suo volto al Lord delle Ossa',
    },
    stale: {
      en: ['hides him under a glamour', 'She sends him'],
      it: ['lo nasconde con un incantesimo', 'Lo manda a cercare'],
    },
  },
  {
    owner: 'mance-rayder',
    person: 'jon-snow',
    unit: 'chapter',
    at: 303,
    fresh: {
      en: 'the man burned was the Lord of Bones',
      it: 'l’uomo bruciato era il Lord delle Ossa',
    },
    stale: { en: ['in his keeping'], it: ['che tiene con sé'] },
  },
  {
    owner: 'mance-rayder',
    person: 'val',
    unit: 'chapter',
    at: 341,
    fresh: { en: 'Jon freed her to find Tormund', it: 'Jon l’ha liberata' },
    stale: {
      en: ['will not let her bring the baby', 'held captive'],
      it: [
        'non le permette di portare il bambino',
        'prigioniera a Castello Nero',
      ],
    },
  },
  {
    owner: 'mance-rayder',
    person: 'melisandre',
    unit: 'chapter',
    at: 341,
    fresh: {
      en: 'sent him south with six spearwives',
      it: 'lo ha mandato a sud con sei mogli di lancia',
    },
    stale: {
      en: ['hides him under a glamour'],
      it: ['lo nasconde con un incantesimo'],
    },
  },
  {
    owner: 'mance-rayder',
    person: 'jon-snow',
    unit: 'chapter',
    at: 341,
    fresh: {
      en: 'claims Mance is caged at Winterfell',
      it: 'sostiene che Mance è in gabbia',
    },
    stale: { en: ['in his keeping'], it: ['che tiene con sé'] },
  },
  {
    owner: 'cotter-pyke',
    person: 'stannis-baratheon',
    unit: 'chapter',
    at: 321,
    fresh: {
      en: 'gone south from the Wall',
      it: 'partito dalla Barriera verso sud',
    },
    stale: { en: ['The king at Castle Black'], it: ['Il re a Castello Nero'] },
  },
  {
    owner: 'cotter-pyke',
    person: 'stannis-baratheon',
    unit: 'chapter',
    at: 330,
    fresh: {
      en: 'gone south from the Wall',
      it: 'partito dalla Barriera verso sud',
    },
    stale: { en: ['The king at Castle Black'], it: ['Il re a Castello Nero'] },
  },
  {
    owner: 'cotter-pyke',
    person: 'samwell-tarly',
    unit: 'chapter',
    at: 321,
    fresh: {
      en: 'Jon has since sent Sam south',
      it: 'Jon lo ha mandato a sud',
    },
    stale: {
      en: ['who comes to see him during the choosing'],
      it: ['che va da lui durante la scelta'],
    },
  },
  {
    owner: 'olly',
    person: 'samwell-tarly',
    unit: 'episode',
    at: 52,
    fresh: {
      en: 'Sam has left for the Citadel',
      it: 'Sam è partito per la Cittadella',
    },
    stale: {
      en: ['who tells Olly that Jon knows'],
      it: ['che rassicura Olly'],
    },
  },
  {
    owner: 'olly',
    person: 'samwell-tarly',
    unit: 'episode',
    at: 53,
    fresh: {
      en: 'Sam has left for the Citadel',
      it: 'Sam è partito per la Cittadella',
    },
    stale: {
      en: ['who tells Olly that Jon knows'],
      it: ['che rassicura Olly'],
    },
  },
  {
    owner: 'gerrick-kingsblood',
    person: 'jon-snow',
    unit: 'chapter',
    at: 341,
    fresh: {
      en: 'present Gerrick’s three daughters',
      it: 'le tre figlie di Gerrick',
    },
    stale: {
      en: ['present his three daughters'],
      it: ['presentare le sue tre figlie'],
    },
  },
  {
    owner: 'sigorn',
    person: 'alys-karstark',
    unit: 'chapter',
    at: 321,
    fresh: {
      en: 'to the couple and to Sigorn’s two hundred Thenns',
      it: 'agli sposi e ai duecento Thenn di Sigorn',
    },
    stale: {
      en: ['open to them and his two hundred'],
      it: ['a loro e ai suoi duecento'],
    },
  },
  {
    owner: 'davos-seaworth',
    person: 'jon-snow',
    unit: 'episode',
    at: 52,
    fresh: {
      en: 'Davos left the room before Jon woke',
      it: 'Davos ha lasciato la stanza prima che Jon si risvegliasse',
    },
    stale: {
      en: ['The dead Lord Commander'],
      it: ['Il Lord Comandante morto'],
    },
  },
  {
    owner: 'melisandre',
    person: 'jon-snow',
    unit: 'episode',
    at: 52,
    fresh: {
      en: 'she left before Jon woke',
      it: 'se n’è andata prima che Jon si risvegliasse',
    },
    stale: {
      en: ['The dead Lord Commander'],
      it: ['Il Lord Comandante morto'],
    },
  },
  {
    owner: 'tormund',
    person: 'jon-snow',
    unit: 'episode',
    at: 52,
    fresh: {
      en: 'Seeing Jon’s body on the table',
      it: 'Alla vista del corpo di Jon sul tavolo',
    },
    stale: { en: ['dead on a table'], it: ['morto su un tavolo'] },
  },
  {
    owner: 'olly',
    person: 'jon-snow',
    unit: 'episode',
    at: 52,
    fresh: {
      en: 'whose body the loyal brothers held',
      it: 'il cui corpo i confratelli fedeli hanno difeso',
    },
    stale: { en: ['laid out dead'], it: ['disteso morto'] },
  },
]

/** The stage-6 counts of each unit. */
const STAGE_SIX_COUNTS: Record<Unit, [number, number]> = {
  episode: [51, 60],
  chapter: [272, 344],
}

/** The counts from `from` to `to`, both included. */
function countsFrom(from: number, to: number): number[] {
  return Array.from({ length: to - from + 1 }, (_, index) => from + index)
}

/** A card as the page shows it at a count: its type, then its summary. */
function shownOn(
  pair: [string, string],
  at: [Unit, number],
  locale: Locale,
): string {
  return `${typeOn(pair, at, locale) ?? ''} · ${cardOn(pair, at, locale) ?? ''}`
}

/**
 * The counts a row's card stays on the page: from its pin for as long as the
 * page shows the same card, type and summary, across any later snapshot that
 * reuses it, up to the stage's end.
 */
function inForce(
  { owner, person, unit, at }: Refreshed,
  locale: Locale,
): number[] {
  const [, end] = STAGE_SIX_COUNTS[unit]
  const shown = shownOn([owner, person], [unit, at], locale)
  const counts = [at]
  const later = countsFrom(at + 1, end)

  for (const count of later) {
    if (shownOn([owner, person], [unit, count], locale) !== shown) {
      break
    }
    counts.push(count)
  }

  return counts
}

/** The group's books-only owners. */
const BOOKS_ONLY = [
  'alys-karstark',
  'cotter-pyke',
  'gerrick-kingsblood',
  'leathers',
  'lord-of-bones',
  'patrek-of-kings-mountain',
  'sigorn',
  'val',
  'wun-weg-wun-dar-wun',
]

/** The new books-only owners and the chapter each opens at. */
const GATES: [string, number][] = [
  ['wun-weg-wun-dar-wun', 311],
  ['leathers', 311],
  ['alys-karstark', 321],
  ['sigorn', 321],
  ['patrek-of-kings-mountain', 321],
  ['gerrick-kingsblood', 341],
]

/**
 * Owners whose stage-6 steps two groups share, by medium: Davos's show
 * steps are this group's, his book steps the North's (#1965).
 */
const SPLIT: Partial<Record<string, Unit>> = { 'davos-seaworth': 'episode' }

describe('Game of Thrones sixth-stage Wall pin table', () => {
  it.each([...new Set(PINS.map(({ owner }) => owner))])(
    'lists a row for every stage-6 entry of %s',
    (owner) => {
      expect(
        pinnedSteps(PINS, owner).toSorted((a, b) => a.localeCompare(b)),
      ).toStrictEqual(
        stageSixSteps(owner)
          .filter((step) => {
            const unit = SPLIT[owner]

            return unit === undefined || step.startsWith(unit)
          })
          .toSorted((a, b) => a.localeCompare(b)),
      )
    },
  )
})

describe.each(LOCALES)(
  'Game of Thrones sixth-stage Wall relationships in %s',
  (locale) => {
    checkPins(PINS, locale)

    it.each(REFRESHED)(
      'keeps $owner’s card on $person at $unit $at true while the page shows it',
      (row) => {
        const { owner, person, unit, at, fresh, stale } = row

        expect(shownOn([owner, person], [unit, at], locale)).toContain(
          fresh[locale],
        )

        const other: Unit = unit === 'episode' ? 'chapter' : 'episode'
        const checks: [Unit, number][] = [
          ...inForce(row, locale).map((count): [Unit, number] => [unit, count]),
          ...countsFrom(...STAGE_SIX_COUNTS[other]).map(
            (count): [Unit, number] => [other, count],
          ),
        ]

        for (const [where, count] of checks) {
          const summary = shownOn([owner, person], [where, count], locale)
          const words = stale[locale]

          for (const word of words) {
            expect(summary, `${where} ${String(count)}`).not.toContain(word)
          }
        }
      },
    )

    it('types Jon King in the North on Melisandre’s, Davos’s and Tormund’s pages at episode 60', () => {
      for (const owner of ['melisandre', 'davos-seaworth', 'tormund']) {
        expect(
          typeOn([owner, 'jon-snow'], ['episode', 60], locale),
          owner,
        ).toBe(locale === 'en' ? 'King in the North' : 'Re del Nord')
      }
    })

    it('keeps Val off Patrek’s page while she is away from Castle Black', () => {
      for (const count of [321, 322, 323, 324]) {
        expect(
          people('patrek-of-kings-mountain', ['chapter', count], locale),
          String(count),
        ).not.toContain('val')
      }
      expect(
        people('patrek-of-kings-mountain', ['chapter', 325], locale),
      ).toContain('val')
    })

    it.each(BOOKS_ONLY)('gives %s no page for a show reader', (owner) => {
      for (const count of [51, 60, 73]) {
        expect(people(owner, ['episode', count], locale)).toStrictEqual([])
      }
    })

    it.each(GATES)('opens %s at chapter %i', (owner, gate) => {
      expect(people(owner, ['chapter', gate - 1], locale)).toStrictEqual([])
      expect(people(owner, ['chapter', gate], locale)).not.toStrictEqual([])
    })

    it('keeps Olly’s page to the show', () => {
      expect(people('olly', ['chapter', 344], locale)).toStrictEqual([])
    })

    it('keeps the giant and the queen’s court of the books out of show pages', () => {
      for (const owner of ['jon-snow', 'melisandre', 'tormund']) {
        const shown = people(owner, ['episode', 60], locale)

        for (const person of [
          'wun-weg-wun-dar-wun',
          'leathers',
          'alys-karstark',
          'sigorn',
          'patrek-of-kings-mountain',
          'gerrick-kingsblood',
          'val',
        ]) {
          expect(shown, `${owner} on ${person}`).not.toContain(person)
        }
      }
    })

    it('keeps the show’s war in the North out of the books', () => {
      for (const owner of ['jon-snow', 'melisandre', 'tormund']) {
        const shown = people(owner, ['chapter', 344], locale)

        for (const person of [
          'sansa-stark',
          'lyanna-mormont',
          'smalljon-umber',
          'rickon-stark',
          'brienne-of-tarth',
        ]) {
          expect(shown, `${owner} on ${person}`).not.toContain(person)
        }
      }
    })

    it('keeps the hanged mutineers’ show pages from their hanging on', () => {
      for (const owner of ['alliser-thorne', 'othell-yarwyck', 'olly']) {
        expect(people(owner, ['episode', 73], locale)).toStrictEqual(
          people(owner, ['episode', 53], locale),
        )
      }
    })

    it('keeps the cards Ser Patrek dies with', () => {
      expect(
        people('patrek-of-kings-mountain', ['chapter', 344], locale),
      ).toStrictEqual(
        people('patrek-of-kings-mountain', ['chapter', 325], locale),
      )
    })

    it('opens the Lord of Bones’s fate at Melisandre I', () => {
      expect(people('lord-of-bones', ['chapter', 302], locale)).not.toContain(
        'melisandre',
      )
      expect(people('lord-of-bones', ['chapter', 303], locale)).toContain(
        'melisandre',
      )
    })
  },
)
