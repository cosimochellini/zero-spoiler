import { describe, expect, it } from 'vitest'

import { toldIn } from '~/data/reveal'
import { type Locale, LOCALES } from '~/i18n/locales'
import { loadedSeries } from '~/test/series'
import {
  cardOn,
  checkPins,
  people,
  type RelationshipPin,
  typeOn,
} from '~/test/thronesRelationships'

// The seventh stage's King's Landing, its returning characters (#2614): the
// season-7 cards of Cersei, Qyburn, Euron, Ellaria and the Mountain, Jaime's
// and Bronn's from "Eastwatch" (65), and Jaime's cards on Cersei from
// "Dragonstone" (61), each the show's alone. Every row is written from the
// scene, as the Game of Thrones Wiki's synopses of "Dragonstone" (61),
// "Stormborn" (62), "The Queen's Justice" (63), "Eastwatch" (65) and "The
// Dragon and the Wolf" (67) tell it. Cersei's pregnancy is told first in
// "Eastwatch" (65), so her card on Jaime and his on her say it from there.
// `order` is chapter 344, the books' last, which only orders a show entry.
// `type` is the card's type from that scene. Jaime's and Bronn's other
// snapshots from 62 to 64 are the war in the south's
// (thronesSeason7SouthReturningRelationships.test.ts); this table repeats them
// only for the whole page each one shows.
const PINS: (RelationshipPin & { type: Record<Locale, string> })[] = [
  {
    owner: 'cersei-lannister',
    person: 'jaime-lannister',
    type: { en: 'Brother and lover', it: 'Fratello e amante' },
    unit: 'episode',
    at: 61,
    order: 344,
    words: {
      en: 'he distrusts the one she has chosen: Euron Greyjoy',
      it: 'diffida di quello che lei ha scelto: Euron Greyjoy',
    },
  },
  {
    owner: 'cersei-lannister',
    person: 'euron-greyjoy',
    type: { en: 'Suitor', it: 'Pretendente' },
    unit: 'episode',
    at: 61,
    order: 344,
    words: {
      en: 'he left promising to come back with a gift',
      it: 'se n’è andato promettendo di tornare con un dono',
    },
  },
  {
    owner: 'cersei-lannister',
    person: 'tommen-baratheon',
    type: { en: 'Son', it: 'Figlio' },
    unit: 'episode',
    at: 61,
    order: 344,
    words: {
      en: 'asks about him, she answers that Tommen betrayed them',
      it: 'Tommen, Cersei risponde che il figlio li ha traditi',
    },
  },
  {
    owner: 'cersei-lannister',
    person: 'daenerys-targaryen',
    type: { en: 'Enemy queen', it: 'Regina nemica' },
    unit: 'episode',
    at: 61,
    order: 344,
    words: {
      en: 'an armada. Jaime expects her to land at Dragonstone',
      it: 'Jaime si aspetta che sbarchi a Roccia del Drago',
    },
  },
  {
    owner: 'cersei-lannister',
    person: 'qyburn',
    type: { en: 'Hand of the Queen', it: 'Primo Cavaliere della regina' },
    unit: 'episode',
    at: 62,
    order: 344,
    words: {
      en: 'its bolt pierced the skull of the dragon Balerion',
      it: 'il dardo ha trapassato il teschio del drago Balerion',
    },
  },
  {
    owner: 'cersei-lannister',
    person: 'daenerys-targaryen',
    type: { en: 'Enemy queen', it: 'Regina nemica' },
    unit: 'episode',
    at: 62,
    order: 344,
    words: {
      en: 'asked them not to follow House Tyrell to her',
      it: 'non passare con Casa Tyrell dalla parte di Daenerys',
    },
  },
  {
    owner: 'cersei-lannister',
    person: 'euron-greyjoy',
    type: { en: 'Ally', it: 'Alleato' },
    unit: 'episode',
    at: 63,
    order: 344,
    words: {
      en: 'promised to marry him once the war was won',
      it: 'flotta, e ha promesso di sposarlo a guerra vinta',
    },
  },
  {
    owner: 'cersei-lannister',
    person: 'ellaria-sand',
    type: { en: 'Prisoner', it: 'Prigioniera' },
    unit: 'episode',
    at: 63,
    order: 344,
    words: {
      en: 'poison, so that Ellaria would watch her daughter die',
      it: 'lo stesso veleno, perché Ellaria guardasse morire la figlia',
    },
  },
  {
    owner: 'cersei-lannister',
    person: 'jaime-lannister',
    type: { en: 'Brother and lover', it: 'Fratello e amante' },
    unit: 'episode',
    at: 63,
    order: 344,
    words: {
      en: 'Jaime still in her bed, not caring who knew',
      it: 'nel suo letto, senza curarsi di chi lo sapesse',
    },
  },
  {
    owner: 'cersei-lannister',
    person: 'jaime-lannister',
    type: { en: 'Brother and lover', it: 'Fratello e amante' },
    unit: 'episode',
    at: 65,
    order: 344,
    words: {
      en: 'child, and that he must never betray her again',
      it: 'da lui, e che non doveva tradirla mai più',
    },
  },
  {
    owner: 'cersei-lannister',
    person: 'tyrion-lannister',
    type: { en: 'Brother', it: 'Fratello' },
    unit: 'episode',
    at: 65,
    order: 344,
    words: {
      en: 'wanted a truce against the army of the dead',
      it: 'che Daenerys voleva una tregua contro l’esercito dei morti',
    },
  },
  {
    owner: 'cersei-lannister',
    person: 'olenna-tyrell',
    type: { en: 'Late enemy', it: 'Nemica defunta' },
    unit: 'episode',
    at: 65,
    order: 344,
    words: {
      en: 'Cersei, she raged that Olenna’s death had been painless',
      it: 'infuriata perché la morte di Olenna era stata indolore',
    },
  },
  {
    owner: 'cersei-lannister',
    person: 'jaime-lannister',
    type: { en: 'Brother and lover', it: 'Fratello e amante' },
    unit: 'episode',
    at: 67,
    order: 344,
    words: {
      en: 'traitor but gave no order, and Jaime walked out',
      it: 'non ha dato l’ordine, e Jaime se n’è andato',
    },
  },
  {
    owner: 'cersei-lannister',
    person: 'tyrion-lannister',
    type: { en: 'Brother', it: 'Fratello' },
    unit: 'episode',
    at: 67,
    order: 344,
    words: {
      en: 'north, a promise she did not mean to keep',
      it: 'l’esercito a nord, una promessa che non intendeva mantenere',
    },
  },
  {
    owner: 'cersei-lannister',
    person: 'euron-greyjoy',
    type: { en: 'Ally', it: 'Alleato' },
    unit: 'episode',
    at: 67,
    order: 344,
    words: {
      en: 'Essos for her, to bring back the Golden Company',
      it: 'per Essos per lei, a prendere la Compagnia Dorata',
    },
  },
  {
    owner: 'cersei-lannister',
    person: 'daenerys-targaryen',
    type: { en: 'Enemy queen', it: 'Regina nemica' },
    unit: 'episode',
    at: 67,
    order: 344,
    words: {
      en: 'dead, a pledge she did not mean to keep',
      it: 'contro i morti, una promessa che non intendeva mantenere',
    },
  },
  {
    owner: 'cersei-lannister',
    person: 'jon-snow',
    type: { en: 'Daenerys’s ally', it: 'Alleato di Daenerys' },
    unit: 'episode',
    at: 67,
    order: 344,
    words: {
      en: 'already pledged himself to Daenerys, and Cersei walked out',
      it: 'giurato fedeltà a Daenerys, e Cersei se n’è andata',
    },
  },
  {
    owner: 'jaime-lannister',
    person: 'cersei-lannister',
    type: { en: 'Queen', it: 'Regina' },
    unit: 'episode',
    at: 61,
    order: 344,
    words: {
      en: 'alliance with Euron Greyjoy, whom Jaime does not trust',
      it: 'di Euron Greyjoy; Jaime non si fida di lui',
    },
  },
  {
    owner: 'jaime-lannister',
    person: 'euron-greyjoy',
    type: { en: 'Rival', it: 'Rivale' },
    unit: 'episode',
    at: 61,
    order: 344,
    words: {
      en: 'ahead, and asked for her hand; she refused him',
      it: 'chiesto la mano della regina; lei lo ha rifiutato',
    },
  },
  {
    owner: 'jaime-lannister',
    person: 'cersei-lannister',
    type: { en: 'Queen', it: 'Regina' },
    unit: 'episode',
    at: 63,
    order: 344,
    words: {
      en: 'to a servant with him still in her bed',
      it: 'a una serva con lui ancora nel suo letto',
    },
  },
  {
    owner: 'jaime-lannister',
    person: 'cersei-lannister',
    type: { en: 'Queen', it: 'Regina' },
    unit: 'episode',
    at: 65,
    order: 344,
    words: {
      en: 'him, she warned him never to betray her again',
      it: 'Abbracciandolo, lo ha avvertito di non tradirla mai più',
    },
  },
  {
    owner: 'jaime-lannister',
    person: 'bronn',
    type: { en: 'Friend', it: 'Amico' },
    unit: 'episode',
    at: 65,
    order: 344,
    words: {
      en: 'him beneath the Red Keep, where Tyrion was waiting',
      it: 'condotto sotto la Fortezza Rossa, dove lo aspettava Tyrion',
    },
  },
  {
    owner: 'jaime-lannister',
    person: 'tyrion-lannister',
    type: { en: 'Brother', it: 'Fratello' },
    unit: 'episode',
    at: 65,
    order: 344,
    words: {
      en: 'offered a truce against the army of the dead',
      it: 'ascoltato: Daenerys offriva una tregua contro l’esercito dei morti',
    },
  },
  {
    owner: 'jaime-lannister',
    person: 'cersei-lannister',
    type: { en: 'Queen', it: 'Regina' },
    unit: 'episode',
    at: 67,
    order: 344,
    words: {
      en: 'order to kill him, and Jaime rode north alone',
      it: 'ucciderlo, e Jaime è partito da solo verso nord',
    },
  },
  {
    owner: 'jaime-lannister',
    person: 'tyrion-lannister',
    type: { en: 'Brother', it: 'Fratello' },
    unit: 'episode',
    at: 67,
    order: 344,
    words: {
      en: 'Tyrion luck before Tyrion went in to her alone',
      it: 'a Tyrion prima che entrasse da lei da solo',
    },
  },
  {
    owner: 'jaime-lannister',
    person: 'brienne-of-tarth',
    type: { en: 'Old companion', it: 'Vecchia compagna' },
    unit: 'episode',
    at: 67,
    order: 344,
    words: {
      en: 'Jaime walked away, not knowing what he could say',
      it: 'senza sapere che cosa avrebbe potuto dire a Cersei',
    },
  },
  {
    owner: 'jaime-lannister',
    person: 'euron-greyjoy',
    type: { en: 'Rival', it: 'Rivale' },
    unit: 'episode',
    at: 67,
    order: 344,
    words: {
      en: 'Cersei that Euron had sailed for the Golden Company',
      it: 'che Euron era salpato per prendere la Compagnia Dorata',
    },
  },
  {
    owner: 'jaime-lannister',
    person: 'bronn',
    type: { en: 'Friend', it: 'Amico' },
    unit: 'episode',
    at: 67,
    order: 344,
    words: {
      en: 'not see what men without their manhood fight for',
      it: 'non capiva per che cosa combattessero uomini senza virilità',
    },
  },
  {
    owner: 'bronn',
    person: 'jaime-lannister',
    type: { en: 'Friend', it: 'Amico' },
    unit: 'episode',
    at: 65,
    order: 344,
    words: {
      en: 'beneath the Red Keep to meet Tyrion in secret',
      it: 'sotto la Fortezza Rossa per incontrare Tyrion in segreto',
    },
  },
  {
    owner: 'bronn',
    person: 'tyrion-lannister',
    type: { en: 'Old friend', it: 'Vecchio amico' },
    unit: 'episode',
    at: 65,
    order: 344,
    words: {
      en: 'Jaime among the dragon skulls beneath the Red Keep',
      it: 'tra i teschi di drago sotto la Fortezza Rossa',
    },
  },
  {
    owner: 'bronn',
    person: 'jaime-lannister',
    type: { en: 'Friend', it: 'Amico' },
    unit: 'episode',
    at: 67,
    order: 344,
    words: {
      en: 'not see what men without their manhood fight for',
      it: 'non capiva per che cosa combattessero uomini senza virilità',
    },
  },
  {
    owner: 'bronn',
    person: 'tyrion-lannister',
    type: { en: 'Old friend', it: 'Vecchio amico' },
    unit: 'episode',
    at: 67,
    order: 344,
    words: {
      en: 'owned that it was good to see each other',
      it: 'e i due hanno ammesso che faceva piacere rivedersi',
    },
  },
  {
    owner: 'bronn',
    person: 'podrick-payne',
    type: { en: 'Old acquaintance', it: 'Vecchia conoscenza' },
    unit: 'episode',
    at: 67,
    order: 344,
    words: {
      en: 'away, saying they had no place at the talks',
      it: 'Podrick, dicendo che all’incontro non c’era posto per loro',
    },
  },
  {
    owner: 'gregor-clegane',
    person: 'cersei-lannister',
    type: { en: 'Queen he guards', it: 'Regina che protegge' },
    unit: 'episode',
    at: 61,
    order: 344,
    words: {
      en: 'court. She was crowned after the Great Sept burned',
      it: 'stata incoronata dopo l’incendio del Grande Tempio di Baelor',
    },
  },
  {
    owner: 'gregor-clegane',
    person: 'euron-greyjoy',
    type: { en: 'The queen’s suitor', it: 'Pretendente della regina' },
    unit: 'episode',
    at: 61,
    order: 344,
    words: {
      en: 'to her throne, the Mountain moved to protect her',
      it: 'la Montagna si è mossa per proteggere la regina',
    },
  },
  {
    owner: 'gregor-clegane',
    person: 'ellaria-sand',
    type: { en: 'Prisoner', it: 'Prigioniera' },
    unit: 'episode',
    at: 63,
    order: 344,
    words: {
      en: 'kill Ellaria the same way: she poisoned Tyene instead',
      it: 'fatto uccidere Ellaria allo stesso modo: ha avvelenato Tyene',
    },
  },
  {
    owner: 'gregor-clegane',
    person: 'cersei-lannister',
    type: { en: 'Queen he guards', it: 'Regina che protegge' },
    unit: 'episode',
    at: 67,
    order: 344,
    words: {
      en: 'At the meeting he took his place behind her',
      it: 'Drago. All’incontro lui ha preso posto dietro di lei',
    },
  },
  {
    owner: 'gregor-clegane',
    person: 'sandor-clegane',
    type: { en: 'Brother', it: 'Fratello' },
    unit: 'episode',
    at: 67,
    order: 344,
    words: {
      en: 'how it would end: Sandor was coming for him',
      it: 'che non sarebbe finita così: sarebbe venuto a prenderlo',
    },
  },
  {
    owner: 'gregor-clegane',
    person: 'tyrion-lannister',
    type: { en: 'The queen’s brother', it: 'Fratello della regina' },
    unit: 'episode',
    at: 67,
    order: 344,
    words: {
      en: 'the Mountain was ready, but Cersei gave no order',
      it: 'Montagna era pronta, ma Cersei non ha dato l’ordine',
    },
  },
  {
    owner: 'gregor-clegane',
    person: 'jaime-lannister',
    type: { en: 'The queen’s brother', it: 'Fratello della regina' },
    unit: 'episode',
    at: 67,
    order: 344,
    words: {
      en: 'She gave no order, and Jaime walked past him',
      it: 'ha dato l’ordine, e Jaime gli è passato accanto',
    },
  },
  {
    owner: 'qyburn',
    person: 'cersei-lannister',
    type: { en: 'Queen he serves', it: 'Regina che serve' },
    unit: 'episode',
    at: 62,
    order: 344,
    words: {
      en: 'its bolt pierced the skull of the dragon Balerion',
      it: 'il dardo ha trapassato il teschio del drago Balerion',
    },
  },
  {
    owner: 'qyburn',
    person: 'daenerys-targaryen',
    type: { en: 'Enemy queen', it: 'Regina nemica' },
    unit: 'episode',
    at: 62,
    order: 344,
    words: {
      en: 'be hurt, and he readied a scorpion against them',
      it: 'e lui ha preparato uno scorpione contro di loro',
    },
  },
  {
    owner: 'qyburn',
    person: 'gregor-clegane',
    type: { en: 'Subject', it: 'Soggetto' },
    unit: 'episode',
    at: 62,
    order: 344,
    words: {
      en: 'Qyburn’s work into Cersei’s silent guard in her Queensguard',
      it: 'nella guardia silenziosa di Cersei nella Guardia della regina',
    },
  },
  {
    owner: 'qyburn',
    person: 'ellaria-sand',
    type: { en: 'Prisoner', it: 'Prigioniera' },
    unit: 'episode',
    at: 63,
    order: 344,
    words: {
      en: 'and confirmed that she would die, though not when',
      it: 'ha confermato che sarebbe morta, senza poter dire quando',
    },
  },
  {
    owner: 'qyburn',
    person: 'cersei-lannister',
    type: { en: 'Queen he serves', it: 'Regina che serve' },
    unit: 'episode',
    at: 67,
    order: 344,
    words: {
      en: 'when Daenerys’s party arrived, and went there with her',
      it: 'l’arrivo della delegazione di Daenerys, e l’ha accompagnata lì',
    },
  },
  {
    owner: 'qyburn',
    person: 'jon-snow',
    type: { en: 'Daenerys’s ally', it: 'Alleato di Daenerys' },
    unit: 'episode',
    at: 67,
    order: 344,
    words: {
      en: 'and showed how fire and dragonglass destroy the dead',
      it: 'fuoco e il vetro di drago distruggono i morti',
    },
  },
  {
    owner: 'ellaria-sand',
    person: 'daenerys-targaryen',
    type: { en: 'Queen she backs', it: 'Regina che sostiene' },
    unit: 'episode',
    at: 62,
    order: 344,
    words: {
      en: 'the city, and told Ellaria to respect her Hand',
      it: 'le ha detto di rispettare il suo Primo Cavaliere',
    },
  },
  {
    owner: 'ellaria-sand',
    person: 'tyrion-lannister',
    type: { en: 'Hand of the Queen', it: 'Primo Cavaliere della regina' },
    unit: 'episode',
    at: 62,
    order: 344,
    words: {
      en: 'said she regretted that Oberyn died fighting for him',
      it: 'di rimpiangere che Oberyn sia morto combattendo per lui',
    },
  },
  {
    owner: 'ellaria-sand',
    person: 'asha-greyjoy',
    type: { en: 'Ally', it: 'Alleata' },
    unit: 'episode',
    at: 62,
    order: 344,
    words: {
      en: 'ship until Euron’s fleet attacked, and both were taken',
      it: 'non le ha attaccate, e sono state catturate entrambe',
    },
  },
  {
    owner: 'ellaria-sand',
    person: 'euron-greyjoy',
    type: { en: 'Enemy', it: 'Nemico' },
    unit: 'episode',
    at: 62,
    order: 344,
    words: {
      en: 'for a quick death, but they took her prisoner',
      it: 'ha chiesto una morte rapida, ma l’hanno fatta prigioniera',
    },
  },
  {
    owner: 'ellaria-sand',
    person: 'obara-sand',
    type: { en: 'Oberyn’s daughter', it: 'Figlia di Oberyn' },
    unit: 'episode',
    at: 62,
    order: 344,
    words: {
      en: 'Euron, and he killed her with her own spear',
      it: 'e lui l’ha uccisa con la sua stessa lancia',
    },
  },
  {
    owner: 'ellaria-sand',
    person: 'cersei-lannister',
    type: { en: 'Enemy', it: 'Nemica' },
    unit: 'episode',
    at: 63,
    order: 344,
    words: {
      en: 'Ellaria would be kept alive to watch her die',
      it: 'stata tenuta in vita per guardare morire la figlia',
    },
  },
  {
    owner: 'ellaria-sand',
    person: 'tyene-sand',
    type: { en: 'Daughter', it: 'Figlia' },
    unit: 'episode',
    at: 63,
    order: 344,
    words: {
      en: 'walls of their cell, too far apart to touch',
      it: 'alle pareti opposte della cella, troppo lontane per toccarsi',
    },
  },
  {
    owner: 'ellaria-sand',
    person: 'euron-greyjoy',
    type: { en: 'Captor', it: 'Carceriere' },
    unit: 'episode',
    at: 63,
    order: 344,
    words: {
      en: 'crowd, then gave her to Cersei as a gift',
      it: 'dalla folla, poi l’ha data in dono a Cersei',
    },
  },
  {
    owner: 'ellaria-sand',
    person: 'gregor-clegane',
    type: { en: 'Enemy', it: 'Nemico' },
    unit: 'episode',
    at: 63,
    order: 344,
    words: {
      en: 'thought of having him crush Ellaria’s the same way',
      it: 'di fargli schiacciare allo stesso modo quello di Ellaria',
    },
  },
  {
    owner: 'ellaria-sand',
    person: 'asha-greyjoy',
    type: { en: 'Captured with her', it: 'Catturata con lei' },
    unit: 'episode',
    at: 63,
    order: 344,
    words: {
      en: 'and paraded with her in chains through King’s Landing',
      it: 'sfilare con lei in catene per Approdo del Re',
    },
  },
  {
    owner: 'euron-greyjoy',
    person: 'cersei-lannister',
    type: { en: 'Queen he courts', it: 'Regina che corteggia' },
    unit: 'episode',
    at: 61,
    order: 344,
    words: {
      en: 'He left promising to come back with a gift',
      it: 'se n’è andato promettendo di tornare con un dono',
    },
  },
  {
    owner: 'euron-greyjoy',
    person: 'jaime-lannister',
    type: { en: 'Rival', it: 'Rivale' },
    unit: 'episode',
    at: 61,
    order: 344,
    words: {
      en: 'one hand was no use in the wars ahead',
      it: 'una mano sola non serviva nelle guerre a venire',
    },
  },
  {
    owner: 'euron-greyjoy',
    person: 'asha-greyjoy',
    type: { en: 'Niece', it: 'Nipote' },
    unit: 'episode',
    at: 62,
    order: 344,
    words: {
      en: 'in a fight with axes and took her prisoner',
      it: 'battuta in un duello d’asce e l’ha fatta prigioniera',
    },
  },
  {
    owner: 'euron-greyjoy',
    person: 'theon-greyjoy',
    type: { en: 'Nephew', it: 'Nipote' },
    unit: 'episode',
    at: 62,
    order: 344,
    words: {
      en: 'save her; Theon leapt overboard instead, and Euron laughed',
      it: 'si è gettato in mare, ed Euron ha riso',
    },
  },
  {
    owner: 'euron-greyjoy',
    person: 'ellaria-sand',
    type: { en: 'Enemy', it: 'Nemica' },
    unit: 'episode',
    at: 62,
    order: 344,
    words: {
      en: 'a quick death, and they took her prisoner instead',
      it: 'ha chiesto una morte rapida, ma l’hanno fatta prigioniera',
    },
  },
  {
    owner: 'euron-greyjoy',
    person: 'obara-sand',
    type: { en: 'Enemy', it: 'Nemica' },
    unit: 'episode',
    at: 62,
    order: 344,
    words: {
      en: 'it, then displayed her body on his ship’s prow',
      it: 'ha esposto il corpo sulla prua della sua nave',
    },
  },
  {
    owner: 'euron-greyjoy',
    person: 'cersei-lannister',
    type: { en: 'Queen he courts', it: 'Regina che corteggia' },
    unit: 'episode',
    at: 63,
    order: 344,
    words: {
      en: 'promised to marry him once the war was won',
      it: 'flotta, e ha promesso di sposarlo a guerra vinta',
    },
  },
  {
    owner: 'euron-greyjoy',
    person: 'jaime-lannister',
    type: { en: 'Rival', it: 'Rivale' },
    unit: 'episode',
    at: 63,
    order: 344,
    words: {
      en: 'answered by asking him what Cersei likes in bed',
      it: 'risposto chiedendogli che cosa piace a Cersei a letto',
    },
  },
  {
    owner: 'euron-greyjoy',
    person: 'ellaria-sand',
    type: { en: 'Prisoner', it: 'Prigioniera' },
    unit: 'episode',
    at: 63,
    order: 344,
    words: {
      en: 'gave her to Cersei, the gift he had promised',
      it: 'data a Cersei, il dono che le aveva promesso',
    },
  },
  {
    owner: 'euron-greyjoy',
    person: 'tyene-sand',
    type: { en: 'Prisoner', it: 'Prigioniera' },
    unit: 'episode',
    at: 63,
    order: 344,
    words: {
      en: 'two through King’s Landing and gave them to Cersei',
      it: 'Approdo del Re e le ha date a Cersei',
    },
  },
  {
    owner: 'euron-greyjoy',
    person: 'cersei-lannister',
    type: { en: 'Ally', it: 'Alleata' },
    unit: 'episode',
    at: 67,
    order: 344,
    words: {
      en: 'Essos for her, to bring back the Golden Company',
      it: 'per Essos per lei, a prendere la Compagnia Dorata',
    },
  },
  {
    owner: 'euron-greyjoy',
    person: 'theon-greyjoy',
    type: { en: 'Nephew', it: 'Nipote' },
    unit: 'episode',
    at: 67,
    order: 344,
    words: {
      en: 'Theon yielded to him, and Theon answered his taunts',
      it: 'a lui, e Theon ha risposto alle sue provocazioni',
    },
  },
  {
    owner: 'euron-greyjoy',
    person: 'tyrion-lannister',
    type: { en: 'Enemy', it: 'Nemico' },
    unit: 'episode',
    at: 67,
    order: 344,
    words: {
      en: 'birth. Jaime, then Cersei, ordered Euron to sit down',
      it: 'Jaime, poi Cersei, hanno ordinato a Euron di sedersi',
    },
  },
  {
    owner: 'euron-greyjoy',
    person: 'daenerys-targaryen',
    type: { en: 'Enemy queen', it: 'Regina nemica' },
    unit: 'episode',
    at: 67,
    order: 344,
    words: {
      en: 'find him when they were the last two alive',
      it: 'a cercare quando fossero rimasti vivi solo loro due',
    },
  },
  {
    owner: 'euron-greyjoy',
    person: 'jon-snow',
    type: { en: 'Daenerys’s ally', it: 'Alleato di Daenerys' },
    unit: 'episode',
    at: 67,
    order: 344,
    words: {
      en: 'told no, he announced that he was going home',
      it: 'di no, ha annunciato che sarebbe tornato a casa',
    },
  },
]

/** Each owner's season-7 snapshots: the people the page shows from each count. */
const STEPS: Record<string, { at: number; shown: string[] }[]> = {
  'cersei-lannister': [
    {
      at: 61,
      shown: [
        'jaime-lannister',
        'euron-greyjoy',
        'tommen-baratheon',
        'daenerys-targaryen',
        'qyburn',
      ],
    },
    {
      at: 62,
      shown: [
        'qyburn',
        'daenerys-targaryen',
        'jaime-lannister',
        'euron-greyjoy',
        'tommen-baratheon',
      ],
    },
    {
      at: 63,
      shown: [
        'euron-greyjoy',
        'ellaria-sand',
        'jaime-lannister',
        'qyburn',
        'daenerys-targaryen',
      ],
    },
    {
      at: 65,
      shown: [
        'jaime-lannister',
        'tyrion-lannister',
        'olenna-tyrell',
        'euron-greyjoy',
        'daenerys-targaryen',
      ],
    },
    {
      at: 67,
      shown: [
        'jaime-lannister',
        'tyrion-lannister',
        'euron-greyjoy',
        'daenerys-targaryen',
        'jon-snow',
      ],
    },
  ],
  'jaime-lannister': [
    {
      at: 61,
      shown: [
        'cersei-lannister',
        'euron-greyjoy',
        'tommen-baratheon',
        'bronn',
        'brienne-of-tarth',
      ],
    },
    {
      at: 62,
      shown: [
        'randyll-tarly',
        'dickon-tarly',
        'cersei-lannister',
        'bronn',
        'brienne-of-tarth',
      ],
    },
    {
      at: 63,
      shown: [
        'olenna-tyrell',
        'randyll-tarly',
        'bronn',
        'dickon-tarly',
        'cersei-lannister',
      ],
    },
    {
      at: 64,
      shown: [
        'bronn',
        'dickon-tarly',
        'daenerys-targaryen',
        'olenna-tyrell',
        'cersei-lannister',
      ],
    },
    {
      at: 65,
      shown: [
        'cersei-lannister',
        'bronn',
        'tyrion-lannister',
        'daenerys-targaryen',
        'olenna-tyrell',
      ],
    },
    {
      at: 67,
      shown: [
        'cersei-lannister',
        'tyrion-lannister',
        'brienne-of-tarth',
        'euron-greyjoy',
        'bronn',
      ],
    },
  ],
  'bronn': [
    { at: 63, shown: ['jaime-lannister', 'podrick-payne'] },
    {
      at: 64,
      shown: [
        'jaime-lannister',
        'dickon-tarly',
        'daenerys-targaryen',
        'podrick-payne',
      ],
    },
    {
      at: 65,
      shown: [
        'jaime-lannister',
        'tyrion-lannister',
        'daenerys-targaryen',
        'podrick-payne',
      ],
    },
    {
      at: 67,
      shown: [
        'jaime-lannister',
        'tyrion-lannister',
        'podrick-payne',
        'daenerys-targaryen',
      ],
    },
  ],
  'gregor-clegane': [
    { at: 61, shown: ['cersei-lannister', 'euron-greyjoy', 'qyburn'] },
    {
      at: 63,
      shown: ['ellaria-sand', 'cersei-lannister', 'euron-greyjoy', 'qyburn'],
    },
    {
      at: 67,
      shown: [
        'cersei-lannister',
        'sandor-clegane',
        'tyrion-lannister',
        'jaime-lannister',
        'qyburn',
      ],
    },
  ],
  'qyburn': [
    {
      at: 62,
      shown: ['cersei-lannister', 'daenerys-targaryen', 'gregor-clegane'],
    },
    {
      at: 63,
      shown: [
        'ellaria-sand',
        'cersei-lannister',
        'daenerys-targaryen',
        'gregor-clegane',
      ],
    },
    {
      at: 67,
      shown: [
        'cersei-lannister',
        'jon-snow',
        'ellaria-sand',
        'daenerys-targaryen',
        'gregor-clegane',
      ],
    },
  ],
  'ellaria-sand': [
    {
      at: 62,
      shown: [
        'daenerys-targaryen',
        'tyrion-lannister',
        'asha-greyjoy',
        'euron-greyjoy',
        'obara-sand',
      ],
    },
    {
      at: 63,
      shown: [
        'cersei-lannister',
        'tyene-sand',
        'euron-greyjoy',
        'gregor-clegane',
        'asha-greyjoy',
      ],
    },
  ],
  'euron-greyjoy': [
    {
      at: 61,
      shown: [
        'cersei-lannister',
        'jaime-lannister',
        'asha-greyjoy',
        'theon-greyjoy',
        'balon-greyjoy',
      ],
    },
    {
      at: 62,
      shown: [
        'asha-greyjoy',
        'theon-greyjoy',
        'ellaria-sand',
        'obara-sand',
        'cersei-lannister',
      ],
    },
    {
      at: 63,
      shown: [
        'cersei-lannister',
        'jaime-lannister',
        'ellaria-sand',
        'tyene-sand',
        'asha-greyjoy',
      ],
    },
    {
      at: 67,
      shown: [
        'cersei-lannister',
        'theon-greyjoy',
        'tyrion-lannister',
        'daenerys-targaryen',
        'jon-snow',
      ],
    },
  ],
}

/**
 * A card carried unchanged from the count that opens it through a later one:
 * to the count before the snapshot that drops or rewrites it, or the show's
 * end. Season-6 cards are listed from their own first count.
 */
const CARRIED: {
  from: number
  owner: string
  person: string
  through: number
}[] = [
  {
    owner: 'jaime-lannister',
    person: 'cersei-lannister',
    from: 61,
    through: 62,
  },
  {
    owner: 'jaime-lannister',
    person: 'cersei-lannister',
    from: 63,
    through: 64,
  },
  {
    owner: 'jaime-lannister',
    person: 'daenerys-targaryen',
    from: 64,
    through: 66,
  },
  {
    owner: 'jaime-lannister',
    person: 'tommen-baratheon',
    from: 60,
    through: 61,
  },
  {
    owner: 'cersei-lannister',
    person: 'jaime-lannister',
    from: 61,
    through: 62,
  },
  { owner: 'cersei-lannister', person: 'euron-greyjoy', from: 61, through: 62 },
  {
    owner: 'cersei-lannister',
    person: 'tommen-baratheon',
    from: 61,
    through: 62,
  },
  { owner: 'cersei-lannister', person: 'qyburn', from: 60, through: 61 },
  { owner: 'cersei-lannister', person: 'qyburn', from: 62, through: 64 },
  { owner: 'euron-greyjoy', person: 'cersei-lannister', from: 61, through: 62 },
  {
    owner: 'cersei-lannister',
    person: 'daenerys-targaryen',
    from: 62,
    through: 66,
  },
  { owner: 'cersei-lannister', person: 'euron-greyjoy', from: 63, through: 66 },
  {
    owner: 'cersei-lannister',
    person: 'jaime-lannister',
    from: 67,
    through: 71,
  },
  {
    owner: 'cersei-lannister',
    person: 'tyrion-lannister',
    from: 67,
    through: 70,
  },
  { owner: 'cersei-lannister', person: 'euron-greyjoy', from: 67, through: 67 },
  {
    owner: 'cersei-lannister',
    person: 'daenerys-targaryen',
    from: 67,
    through: 71,
  },
  { owner: 'cersei-lannister', person: 'jon-snow', from: 67, through: 67 },
  {
    owner: 'jaime-lannister',
    person: 'brienne-of-tarth',
    from: 58,
    through: 62,
  },
  { owner: 'jaime-lannister', person: 'olenna-tyrell', from: 63, through: 66 },
  {
    owner: 'jaime-lannister',
    person: 'cersei-lannister',
    from: 67,
    through: 71,
  },
  {
    owner: 'jaime-lannister',
    person: 'tyrion-lannister',
    from: 67,
    through: 71,
  },
  {
    owner: 'jaime-lannister',
    person: 'brienne-of-tarth',
    from: 67,
    through: 73,
  },
  { owner: 'jaime-lannister', person: 'euron-greyjoy', from: 67, through: 71 },
  { owner: 'jaime-lannister', person: 'bronn', from: 67, through: 73 },
  { owner: 'bronn', person: 'podrick-payne', from: 58, through: 66 },
  { owner: 'bronn', person: 'daenerys-targaryen', from: 64, through: 70 },
  { owner: 'bronn', person: 'jaime-lannister', from: 67, through: 73 },
  { owner: 'bronn', person: 'tyrion-lannister', from: 67, through: 72 },
  { owner: 'bronn', person: 'podrick-payne', from: 67, through: 72 },
  {
    owner: 'gregor-clegane',
    person: 'cersei-lannister',
    from: 61,
    through: 66,
  },
  { owner: 'gregor-clegane', person: 'euron-greyjoy', from: 61, through: 66 },
  { owner: 'gregor-clegane', person: 'qyburn', from: 52, through: 71 },
  { owner: 'gregor-clegane', person: 'ellaria-sand', from: 63, through: 66 },
  {
    owner: 'gregor-clegane',
    person: 'cersei-lannister',
    from: 67,
    through: 70,
  },
  { owner: 'gregor-clegane', person: 'sandor-clegane', from: 67, through: 71 },
  {
    owner: 'gregor-clegane',
    person: 'tyrion-lannister',
    from: 67,
    through: 71,
  },
  { owner: 'gregor-clegane', person: 'jaime-lannister', from: 67, through: 71 },
  { owner: 'qyburn', person: 'cersei-lannister', from: 62, through: 66 },
  { owner: 'qyburn', person: 'daenerys-targaryen', from: 62, through: 71 },
  { owner: 'qyburn', person: 'gregor-clegane', from: 62, through: 71 },
  { owner: 'qyburn', person: 'ellaria-sand', from: 63, through: 67 },
  { owner: 'qyburn', person: 'cersei-lannister', from: 67, through: 71 },
  { owner: 'qyburn', person: 'jon-snow', from: 67, through: 71 },
  { owner: 'ellaria-sand', person: 'cersei-lannister', from: 63, through: 71 },
  { owner: 'ellaria-sand', person: 'tyene-sand', from: 63, through: 73 },
  { owner: 'ellaria-sand', person: 'euron-greyjoy', from: 63, through: 73 },
  { owner: 'ellaria-sand', person: 'gregor-clegane', from: 63, through: 73 },
  { owner: 'ellaria-sand', person: 'asha-greyjoy', from: 63, through: 73 },
  { owner: 'euron-greyjoy', person: 'asha-greyjoy', from: 55, through: 61 },
  { owner: 'euron-greyjoy', person: 'theon-greyjoy', from: 55, through: 61 },
  { owner: 'euron-greyjoy', person: 'balon-greyjoy', from: 55, through: 61 },
  { owner: 'euron-greyjoy', person: 'asha-greyjoy', from: 62, through: 66 },
  { owner: 'euron-greyjoy', person: 'cersei-lannister', from: 63, through: 66 },
  { owner: 'euron-greyjoy', person: 'jaime-lannister', from: 63, through: 66 },
  { owner: 'euron-greyjoy', person: 'ellaria-sand', from: 63, through: 66 },
  { owner: 'euron-greyjoy', person: 'tyene-sand', from: 63, through: 66 },
  { owner: 'euron-greyjoy', person: 'cersei-lannister', from: 67, through: 67 },
  { owner: 'euron-greyjoy', person: 'theon-greyjoy', from: 67, through: 71 },
  { owner: 'euron-greyjoy', person: 'tyrion-lannister', from: 67, through: 71 },
  {
    owner: 'euron-greyjoy',
    person: 'daenerys-targaryen',
    from: 67,
    through: 71,
  },
  { owner: 'euron-greyjoy', person: 'jon-snow', from: 67, through: 71 },
  { owner: 'qyburn', person: 'gregor-clegane', from: 53, through: 61 },
  { owner: 'ellaria-sand', person: 'obara-sand', from: 51, through: 61 },
  { owner: 'ellaria-sand', person: 'doran-martell', from: 51, through: 61 },
  { owner: 'ellaria-sand', person: 'trystane-martell', from: 51, through: 61 },
  { owner: 'euron-greyjoy', person: 'aeron-greyjoy', from: 55, through: 60 },
  {
    owner: 'euron-greyjoy',
    person: 'daenerys-targaryen',
    from: 55,
    through: 60,
  },
]

/** The show's last episode, and the books' last site chapter. */
const SHOW_END = 73
const BOOKS_END = 344

/**
 * Each owner's book page at the books' end, which season 7 leaves as it was:
 * the cards of A Dance with Dragons.
 */
const BOOK_PAGES: Record<string, string[]> = {
  'cersei-lannister': [
    'kevan-lannister',
    'tommen-baratheon',
    'robert-strong',
    'taena-merryweather',
    'jaime-lannister',
  ],
  'jaime-lannister': [
    'edmure-tully',
    'brynden-tully',
    'jeyne-westerling',
    'cersei-lannister',
    'brienne-of-tarth',
  ],
  'qyburn': [
    'gregor-clegane',
    'cersei-lannister',
    'robert-strong',
    'kevan-lannister',
    'pycelle',
  ],
  'euron-greyjoy': [
    'victarion-greyjoy',
    'daenerys-targaryen',
    'asha-greyjoy',
    'aeron-greyjoy',
  ],
  'bronn': [
    'tyrion-lannister',
    'balman-byrch',
    'falyse-stokeworth',
    'lollys-stokeworth',
    'cersei-lannister',
  ],
  'ellaria-sand': [
    'oberyn-martell',
    'tyrion-lannister',
    'doran-martell',
    'obara-sand',
    'gregor-clegane',
  ],
  'gregor-clegane': [
    'cersei-lannister',
    'tyrion-lannister',
    'oberyn-martell',
    'pycelle',
    'tywin-lannister',
  ],
}

/**
 * The count from which a season-8 King's Landing snapshot (#2650) changes
 * who the owner's page shows; the page is that test's from there
 * (thronesSeason8KingsLandingReturningRelationships.test.ts).
 */
const KINGS_LANDING_EIGHT: Partial<Record<string, number>> = {
  'bronn': 68,
  'cersei-lannister': 71,
  'euron-greyjoy': 72,
  'qyburn': 68,
}

/** Ids in alphabetical order. */
function byId(a: string, b: string): number {
  return a.localeCompare(b)
}

const { archive } = loadedSeries('game-of-thrones')

/** An owner's show snapshots told in season 7, as episodes. */
function seasonSevenSteps(owner: string): number[] {
  const entity = archive.getCharacter(owner)
  if (entity === undefined) {
    throw new Error(`${owner} is not a character`)
  }

  return (
    archive
      .datedOf(entity, 'relationships')
      .filter((entry) => toldIn(entry, 'episode'))
      .map(({ episode }) => episode)
      // Season 7 alone: season 8 rewords some of these pages (#2634).
      .filter((episode) => episode >= 61 && episode <= 67)
  )
}

const OWNERS = Object.entries(STEPS).map(([owner, steps]) => ({ owner, steps }))

describe.each(LOCALES)(
  'Game of Thrones seventh-stage King’s Landing, returning characters, in %s',
  (locale) => {
    checkPins(PINS, locale)

    it.each(PINS)(
      'types $owner’s card on $person at $unit $at',
      ({ owner, person, unit, at, type }) => {
        expect(typeOn([owner, person], [unit, at], locale)).toBe(type[locale])
      },
    )

    it.each(OWNERS)(
      'files $owner’s season-7 snapshots at the STEPS counts',
      ({ owner, steps }) => {
        expect(seasonSevenSteps(owner)).toStrictEqual(steps.map(({ at }) => at))
      },
    )

    it.each(CARRIED)(
      'carries $owner’s card on $person unchanged from episode $from to $through',
      ({ owner, person, from, through }) => {
        const opened = cardOn([owner, person], ['episode', from], locale)

        expect(opened).toBeDefined()
        for (let count = from + 1; count <= through; count += 1) {
          expect(
            cardOn([owner, person], ['episode', count], locale),
            `episode ${String(count)}`,
          ).toBe(opened)
        }
      },
    )

    it.each(CARRIED.filter(({ through }) => through < 67))(
      'changes or drops $owner’s card on $person after episode $through',
      ({ owner, person, from, through }) => {
        expect(
          cardOn([owner, person], ['episode', through + 1], locale),
        ).not.toBe(cardOn([owner, person], ['episode', from], locale))
      },
    )

    it.each(
      CARRIED.filter(({ through }) => through >= 67 && through < SHOW_END),
    )(
      'changes or retypes $owner’s card on $person after episode $through',
      ({ owner, person, from, through }) => {
        // A season-8 step may retype a card and keep its words (#2634).
        const card = (count: number): string =>
          `${String(typeOn([owner, person], ['episode', count], locale))} · ${String(cardOn([owner, person], ['episode', count], locale))}`

        expect(card(through + 1)).not.toBe(card(from))
      },
    )

    it.each(OWNERS)(
      'shows $owner’s season-7 cards from each snapshot to the next',
      ({ owner, steps }) => {
        for (const [index, { at, shown }] of steps.entries()) {
          const next =
            steps[index + 1]?.at ?? KINGS_LANDING_EIGHT[owner] ?? SHOW_END + 1

          for (let count = at; count < next; count += 1) {
            expect(
              people(owner, ['episode', count], locale).toSorted(byId),
              `${owner} at episode ${String(count)}`,
            ).toStrictEqual(shown.toSorted(byId))
          }
        }
      },
    )

    it.each(Object.entries(BOOK_PAGES))(
      'leaves %s’s book page at the books’ end as it was',
      (owner, shown) => {
        expect(
          people(owner, ['chapter', BOOKS_END], locale).toSorted(byId),
        ).toStrictEqual(shown.toSorted(byId))
      },
    )
  },
)
