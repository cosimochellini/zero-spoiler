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

// The seventh stage at Winterfell and in the North, for the returning
// characters (#2615): Jon's Winterfell steps and his cards on Sansa, Arya,
// Bran and his parents, and the pages of Sansa, Arya, Bran, Petyr, Brienne,
// Podrick, Meera, Wolkan and the northern lords. Every step is the show's
// alone, pinned at the episode of its scene (the Game of Thrones Wiki's
// synopses of episodes 61 to 67). `order` is chapter 344, the books' last,
// which only orders a show entry. `type` is the card's type from that scene.
const PINS: (RelationshipPin & { type: Record<Locale, string> })[] = [
  {
    owner: 'jon-snow',
    person: 'sansa-stark',
    type: { en: 'Lady of Winterfell', it: 'Lady di Grande Inverno' },
    unit: 'episode',
    at: 61,
    order: 344,
    words: {
      en: 'warns him not to underestimate Cersei',
      it: 'lo avverte di non sottovalutare Cersei',
    },
  },
  {
    owner: 'jon-snow',
    person: 'ned-umber',
    type: { en: 'Bannerman', it: 'Alfiere' },
    unit: 'episode',
    at: 61,
    order: 344,
    words: {
      en: 'and swears fealty to House Stark',
      it: 'e giura fedeltà a Casa Stark',
    },
  },
  {
    owner: 'jon-snow',
    person: 'lyanna-mormont',
    type: { en: 'Lady of Bear Island', it: 'Lady dell’Isola dell’Orso' },
    unit: 'episode',
    at: 61,
    order: 344,
    words: {
      en: 'Island will train beside the boys',
      it: 'dell’Orso si addestrerà accanto ai ragazzi',
    },
  },
  {
    owner: 'jon-snow',
    person: 'sansa-stark',
    type: { en: 'Lady of Winterfell', it: 'Lady di Grande Inverno' },
    unit: 'episode',
    at: 62,
    order: 344,
    words: {
      en: 'returns, and the two say goodbye',
      it: 'ritorno, e i due si salutano',
    },
  },
  {
    owner: 'jon-snow',
    person: 'petyr-baelish',
    type: {
      en: 'Lord Protector of the Vale',
      it: 'Lord Protettore della Valle',
    },
    unit: 'episode',
    at: 62,
    order: 344,
    words: {
      en: 'him to keep away from her',
      it: 'e lo avverte di starle lontano',
    },
  },
  {
    owner: 'jon-snow',
    person: 'lyanna-mormont',
    type: { en: 'Lady of Bear Island', it: 'Lady dell’Isola dell’Orso' },
    unit: 'episode',
    at: 62,
    order: 344,
    words: {
      en: 'sail to Dragonstone and meet Daenerys',
      it: 'Roccia del Drago e incontrare Daenerys',
    },
  },
  {
    owner: 'jon-snow',
    person: 'arya-stark',
    type: { en: 'Half-sister', it: 'Sorellastra' },
    unit: 'episode',
    at: 65,
    order: 344,
    words: {
      en: 'on Dragonstone, and he tells Daenerys',
      it: 'e lui ne parla a Daenerys',
    },
  },
  {
    owner: 'jon-snow',
    person: 'bran-stark',
    type: { en: 'Half-brother', it: 'Fratellastro' },
    unit: 'episode',
    at: 65,
    order: 344,
    words: { en: 'and Jon wants to go home', it: 'e Jon vuole tornare a casa' },
  },
  {
    owner: 'jon-snow',
    person: 'lyanna-stark',
    type: { en: 'Mother', it: 'Madre' },
    unit: 'episode',
    at: 67,
    order: 344,
    words: {
      en: 'Bran tells Sam that she is his mother',
      it: 'Bran rivela a Sam che è sua madre',
    },
  },
  {
    owner: 'jon-snow',
    person: 'rhaegar-targaryen',
    type: { en: 'Father', it: 'Padre' },
    unit: 'episode',
    at: 67,
    order: 344,
    words: {
      en: 'trueborn son, not Eddard Stark’s bastard',
      it: 'non il bastardo di Eddard Stark',
    },
  },
  {
    owner: 'sansa-stark',
    person: 'jon-snow',
    type: { en: 'King in the North', it: 'Re del Nord' },
    unit: 'episode',
    at: 61,
    order: 344,
    words: {
      en: 'warns him not to underestimate Cersei',
      it: 'lo avverte di non sottovalutare Cersei',
    },
  },
  {
    owner: 'sansa-stark',
    person: 'ned-umber',
    type: { en: 'Bannerman', it: 'Alfiere' },
    unit: 'episode',
    at: 61,
    order: 344,
    words: {
      en: 'and swears fealty to House Stark',
      it: 'e giura fedeltà a Casa Stark',
    },
  },
  {
    owner: 'sansa-stark',
    person: 'petyr-baelish',
    type: { en: 'Suitor', it: 'Pretendente' },
    unit: 'episode',
    at: 61,
    order: 344,
    words: {
      en: 'When Brienne walks over, he leaves',
      it: 'si avvicina, lui se ne va',
    },
  },
  {
    owner: 'sansa-stark',
    person: 'brienne-of-tarth',
    type: { en: 'Sworn sword', it: 'Spada giurata' },
    unit: 'episode',
    at: 61,
    order: 344,
    words: { en: 'and she knows what he wants', it: 'e lei sa che cosa vuole' },
  },
  {
    owner: 'sansa-stark',
    person: 'jon-snow',
    type: { en: 'King in the North', it: 'Re del Nord' },
    unit: 'episode',
    at: 62,
    order: 344,
    words: {
      en: 'rule the North until he returns',
      it: 'del Nord fino al suo ritorno',
    },
  },
  {
    owner: 'sansa-stark',
    person: 'bran-stark',
    type: { en: 'Brother', it: 'Fratello' },
    unit: 'episode',
    at: 63,
    order: 344,
    words: {
      en: 'Ramsay, and she leaves in tears',
      it: 'lei se ne va in lacrime',
    },
  },
  {
    owner: 'sansa-stark',
    person: 'petyr-baelish',
    type: { en: 'Suitor', it: 'Pretendente' },
    unit: 'episode',
    at: 63,
    order: 344,
    words: {
      en: 'look for threats on every side',
      it: 'di cercare minacce da ogni parte',
    },
  },
  {
    owner: 'sansa-stark',
    person: 'arya-stark',
    type: { en: 'Sister', it: 'Sorella' },
    unit: 'episode',
    at: 64,
    order: 344,
    words: {
      en: 'Arya fight Brienne to a draw',
      it: 'con Brienne fino a un pareggio',
    },
  },
  {
    owner: 'sansa-stark',
    person: 'bran-stark',
    type: { en: 'Brother', it: 'Fratello' },
    unit: 'episode',
    at: 64,
    order: 344,
    words: {
      en: 'gives nothing without wanting something back',
      it: 'niente senza volere qualcosa in cambio',
    },
  },
  {
    owner: 'sansa-stark',
    person: 'arya-stark',
    type: { en: 'Sister', it: 'Sorella' },
    unit: 'episode',
    at: 65,
    order: 344,
    words: {
      en: 'wants to rule the North herself',
      it: 'governare il Nord al posto suo',
    },
  },
  {
    owner: 'sansa-stark',
    person: 'jon-snow',
    type: { en: 'King in the North', it: 'Re del Nord' },
    unit: 'episode',
    at: 65,
    order: 344,
    words: {
      en: 'that she rules in his name',
      it: 'che lei governa in suo nome',
    },
  },
  {
    owner: 'sansa-stark',
    person: 'jon-snow',
    type: { en: 'King in the North', it: 'Re del Nord' },
    unit: 'episode',
    at: 67,
    order: 344,
    words: {
      en: 'Petyr suggests that she would rule better than Jon',
      it: 'Petyr insinua che lei governerebbe meglio di Jon',
    },
  },
  {
    owner: 'sansa-stark',
    person: 'arya-stark',
    type: { en: 'Sister', it: 'Sorella' },
    unit: 'episode',
    at: 66,
    order: 344,
    words: {
      en: 'leaves her alone with the dagger',
      it: 'la lascia sola con il pugnale',
    },
  },
  {
    owner: 'sansa-stark',
    person: 'petyr-baelish',
    type: { en: 'Suitor', it: 'Pretendente' },
    unit: 'episode',
    at: 66,
    order: 344,
    words: {
      en: 'to protect both of Catelyn’s daughters',
      it: 'proteggere entrambe le figlie di Catelyn',
    },
  },
  {
    owner: 'sansa-stark',
    person: 'brienne-of-tarth',
    type: { en: 'Sworn sword', it: 'Spada giurata' },
    unit: 'episode',
    at: 66,
    order: 344,
    words: {
      en: 'says she can look after herself',
      it: 'che sa badare a sé stessa',
    },
  },
  {
    owner: 'sansa-stark',
    person: 'petyr-baelish',
    type: { en: 'Accused', it: 'Accusato' },
    unit: 'episode',
    at: 67,
    order: 344,
    words: {
      en: 'death, and Arya cuts his throat',
      it: 'e Arya gli taglia la gola',
    },
  },
  {
    owner: 'sansa-stark',
    person: 'arya-stark',
    type: { en: 'Sister', it: 'Sorella' },
    unit: 'episode',
    at: 67,
    order: 344,
    words: {
      en: 'wolf dies, but the pack survives',
      it: 'solitario muore, ma il branco sopravvive',
    },
  },
  {
    owner: 'sansa-stark',
    person: 'bran-stark',
    type: { en: 'Brother', it: 'Fratello' },
    unit: 'episode',
    at: 67,
    order: 344,
    words: {
      en: 'holding a knife to his throat',
      it: 'gli puntava un coltello alla gola',
    },
  },
  {
    owner: 'arya-stark',
    person: 'walder-frey',
    type: { en: 'Enemy', it: 'Nemico' },
    unit: 'episode',
    at: 61,
    order: 344,
    words: {
      en: 'a feast and poisons them all',
      it: 'Casa Frey e li avvelena tutti',
    },
  },
  {
    owner: 'arya-stark',
    person: 'jon-snow',
    type: { en: 'King in the North', it: 'Re del Nord' },
    unit: 'episode',
    at: 62,
    order: 344,
    words: {
      en: 'Landing and turns north for home',
      it: 'si dirige a nord, verso casa',
    },
  },
  {
    owner: 'arya-stark',
    person: 'hot-pie',
    type: { en: 'Friend', it: 'Amico' },
    unit: 'episode',
    at: 62,
    order: 344,
    words: {
      en: 'and will not take her money',
      it: 'e non vuole i suoi soldi',
    },
  },
  {
    owner: 'arya-stark',
    person: 'nymeria',
    type: { en: 'Direwolf', it: 'Meta-lupa' },
    unit: 'episode',
    at: 62,
    order: 344,
    words: {
      en: 'her, and leaves with the pack',
      it: 'se ne va con il branco',
    },
  },
  {
    owner: 'arya-stark',
    person: 'sansa-stark',
    type: { en: 'Sister', it: 'Sorella' },
    unit: 'episode',
    at: 64,
    order: 344,
    words: {
      en: 'and Sansa takes her to Bran',
      it: 'e Sansa la porta da Bran',
    },
  },
  {
    owner: 'arya-stark',
    person: 'bran-stark',
    type: { en: 'Brother', it: 'Fratello' },
    unit: 'episode',
    at: 64,
    order: 344,
    words: {
      en: 'Valyrian steel dagger Littlefinger brought him',
      it: 'Valyria che gli ha portato Ditocorto',
    },
  },
  {
    owner: 'arya-stark',
    person: 'brienne-of-tarth',
    type: { en: 'Sparring partner', it: 'Avversaria di allenamento' },
    unit: 'episode',
    at: 64,
    order: 344,
    words: {
      en: 'a blade at the other’s throat',
      it: 'con una lama alla gola dell’altra',
    },
  },
  {
    owner: 'arya-stark',
    person: 'petyr-baelish',
    type: { en: 'Sansa’s adviser', it: 'Consigliere di Sansa' },
    unit: 'episode',
    at: 64,
    order: 344,
    words: {
      en: 'looks up at him with distrust',
      it: 'gli occhi su di lui, diffidente',
    },
  },
  {
    owner: 'arya-stark',
    person: 'sansa-stark',
    type: { en: 'Sister', it: 'Sorella' },
    unit: 'episode',
    at: 65,
    order: 344,
    words: {
      en: 'wants to rule the North herself',
      it: 'governare il Nord al posto suo',
    },
  },
  {
    owner: 'arya-stark',
    person: 'petyr-baelish',
    type: { en: 'Sansa’s adviser', it: 'Consigliere di Sansa' },
    unit: 'episode',
    at: 65,
    order: 344,
    words: {
      en: 'Petyr watches her leave with it',
      it: 'guarda andare via con la lettera',
    },
  },
  {
    owner: 'arya-stark',
    person: 'sansa-stark',
    type: { en: 'Sister', it: 'Sorella' },
    unit: 'episode',
    at: 66,
    order: 344,
    words: {
      en: 'leaves her alone with the dagger',
      it: 'la lascia sola con il pugnale',
    },
  },
  {
    owner: 'arya-stark',
    person: 'petyr-baelish',
    type: { en: 'Accused', it: 'Accusato' },
    unit: 'episode',
    at: 67,
    order: 344,
    words: {
      en: 'throat with the Valyrian steel dagger',
      it: 'il pugnale di acciaio di Valyria',
    },
  },
  {
    owner: 'arya-stark',
    person: 'sansa-stark',
    type: { en: 'Sister', it: 'Sorella' },
    unit: 'episode',
    at: 67,
    order: 344,
    words: {
      en: 'wolf dies, but the pack survives',
      it: 'solitario muore, ma il branco sopravvive',
    },
  },
  {
    owner: 'bran-stark',
    person: 'eddison-tollett',
    type: {
      en: 'Acting Lord Commander',
      it: 'Lord Comandante facente funzione',
    },
    unit: 'episode',
    at: 61,
    order: 344,
    words: {
      en: 'Hardhome, and Edd lets them in',
      it: 'Dimora, ed Edd li fa entrare',
    },
  },
  {
    owner: 'bran-stark',
    person: 'meera-reed',
    type: { en: 'Protector', it: 'Protettrice' },
    unit: 'episode',
    at: 61,
    order: 344,
    words: {
      en: 'their names to the Night’s Watch',
      it: 'loro nomi ai Guardiani della notte',
    },
  },
  {
    owner: 'bran-stark',
    person: 'sansa-stark',
    type: { en: 'Sister', it: 'Sorella' },
    unit: 'episode',
    at: 63,
    order: 344,
    words: {
      en: 'of her wedding night with Ramsay',
      it: 'prima notte di nozze con Ramsay',
    },
  },
  {
    owner: 'bran-stark',
    person: 'petyr-baelish',
    type: {
      en: 'Lord Protector of the Vale',
      it: 'Lord Protettore della Valle',
    },
    unit: 'episode',
    at: 64,
    order: 344,
    words: {
      en: 'was not, and Petyr leaves him',
      it: 'non c’era, e Petyr lo lascia',
    },
  },
  {
    owner: 'bran-stark',
    person: 'meera-reed',
    type: { en: 'Protector', it: 'Protettrice' },
    unit: 'episode',
    at: 64,
    order: 344,
    words: { en: 'died in the cave, and goes', it: 'nella grotta, e se ne va' },
  },
  {
    owner: 'bran-stark',
    person: 'arya-stark',
    type: { en: 'Sister', it: 'Sorella' },
    unit: 'episode',
    at: 64,
    order: 344,
    words: {
      en: 'her the dagger Littlefinger brought him',
      it: 'pugnale che gli ha portato Ditocorto',
    },
  },
  {
    owner: 'bran-stark',
    person: 'petyr-baelish',
    type: { en: 'Accused', it: 'Accusato' },
    unit: 'episode',
    at: 67,
    order: 344,
    words: {
      en: 'and Arya carries out the sentence',
      it: 'morte, e Arya esegue la condanna',
    },
  },
  {
    owner: 'bran-stark',
    person: 'samwell-tarly',
    type: { en: 'Jon’s friend', it: 'Amico di Jon' },
    unit: 'episode',
    at: 67,
    order: 344,
    words: {
      en: 'marriage, and asks Bran to look',
      it: 'e chiede a Bran di guardare',
    },
  },
  {
    owner: 'bran-stark',
    person: 'lyanna-stark',
    type: { en: 'Aunt', it: 'Zia' },
    unit: 'episode',
    at: 67,
    order: 344,
    words: { en: 'she loved him', it: 'lei lo amava' },
  },
  {
    owner: 'bran-stark',
    person: 'rhaegar-targaryen',
    type: { en: 'Jon’s father', it: 'Padre di Jon' },
    unit: 'episode',
    at: 67,
    order: 344,
    words: {
      en: 'sees the wedding in a vision',
      it: 'vede le nozze in una visione',
    },
  },
  {
    owner: 'bran-stark',
    person: 'jon-snow',
    type: { en: 'Cousin', it: 'Cugino' },
    unit: 'episode',
    at: 67,
    order: 344,
    words: {
      en: 'marriage annulled he is no bastard',
      it: 'Rhaegar annullato non è un bastardo',
    },
  },
  {
    owner: 'petyr-baelish',
    person: 'sansa-stark',
    type: { en: 'Stark girl', it: 'Ragazza Stark' },
    unit: 'episode',
    at: 61,
    order: 344,
    words: {
      en: 'He leaves when Brienne walks over',
      it: 'ne va quando Brienne si avvicina',
    },
  },
  {
    owner: 'petyr-baelish',
    person: 'brienne-of-tarth',
    type: { en: 'Sansa’s sworn sword', it: 'Spada giurata di Sansa' },
    unit: 'episode',
    at: 61,
    order: 344,
    words: {
      en: 'when she sees him with Sansa',
      it: 'avvicina quando lo vede con Sansa',
    },
  },
  {
    owner: 'petyr-baelish',
    person: 'jon-snow',
    type: { en: 'King in the North', it: 'Re del Nord' },
    unit: 'episode',
    at: 62,
    order: 344,
    words: {
      en: 'him to keep away from her',
      it: 'e lo avverte di starle lontano',
    },
  },
  {
    owner: 'petyr-baelish',
    person: 'sansa-stark',
    type: { en: 'Stark girl', it: 'Ragazza Stark' },
    unit: 'episode',
    at: 63,
    order: 344,
    words: {
      en: 'that her brother Bran is home',
      it: 'che suo fratello Bran è tornato',
    },
  },
  {
    owner: 'petyr-baelish',
    person: 'bran-stark',
    type: { en: 'Sansa’s brother', it: 'Fratello di Sansa' },
    unit: 'episode',
    at: 64,
    order: 344,
    words: {
      en: 'in King’s Landing, and Petyr leaves',
      it: 'Re, e Petyr se ne va',
    },
  },
  {
    owner: 'petyr-baelish',
    person: 'arya-stark',
    type: { en: 'Sansa’s sister', it: 'Sorella di Sansa' },
    unit: 'episode',
    at: 64,
    order: 344,
    words: {
      en: 'looks up at him with distrust',
      it: 'gli occhi su di lui, diffidente',
    },
  },
  {
    owner: 'petyr-baelish',
    person: 'arya-stark',
    type: { en: 'Sansa’s sister', it: 'Sorella di Sansa' },
    unit: 'episode',
    at: 65,
    order: 344,
    words: {
      en: 'Petyr watches her leave with it',
      it: 'guarda andare via con la lettera',
    },
  },
  {
    owner: 'petyr-baelish',
    person: 'sansa-stark',
    type: { en: 'Stark girl', it: 'Ragazza Stark' },
    unit: 'episode',
    at: 66,
    order: 344,
    words: {
      en: 'to protect both of Catelyn’s daughters',
      it: 'proteggere entrambe le figlie di Catelyn',
    },
  },
  {
    owner: 'petyr-baelish',
    person: 'sansa-stark',
    type: { en: 'Lady of Winterfell', it: 'Lady di Grande Inverno' },
    unit: 'episode',
    at: 67,
    order: 344,
    words: { en: 'She sentences him to death', it: 'Lo condanna a morte' },
  },
  {
    owner: 'petyr-baelish',
    person: 'arya-stark',
    type: { en: 'Sansa’s sister', it: 'Sorella di Sansa' },
    unit: 'episode',
    at: 67,
    order: 344,
    words: {
      en: 'throat with the Valyrian steel dagger',
      it: 'il pugnale di acciaio di Valyria',
    },
  },
  {
    owner: 'petyr-baelish',
    person: 'bran-stark',
    type: { en: 'Sansa’s brother', it: 'Fratello di Sansa' },
    unit: 'episode',
    at: 67,
    order: 344,
    words: {
      en: 'holding a knife to his throat',
      it: 'gli puntava un coltello alla gola',
    },
  },
  {
    owner: 'petyr-baelish',
    person: 'yohn-royce',
    type: { en: 'Lord of Runestone', it: 'Lord di Runestone' },
    unit: 'episode',
    at: 67,
    order: 344,
    words: { en: 'Yohn refuses', it: 'Yohn rifiuta' },
  },
  {
    owner: 'podrick-payne',
    person: 'brienne-of-tarth',
    type: { en: 'Lady he squires for', it: 'Lady di cui è scudiero' },
    unit: 'episode',
    at: 61,
    order: 344,
    words: {
      en: 'He struggles to keep up',
      it: 'Lui fatica a tenere il passo',
    },
  },
  {
    owner: 'podrick-payne',
    person: 'tormund',
    type: { en: 'Wildling', it: 'Bruto' },
    unit: 'episode',
    at: 61,
    order: 344,
    words: { en: 'has a long way to go', it: 'ha ancora molta strada da fare' },
  },
  {
    owner: 'podrick-payne',
    person: 'brienne-of-tarth',
    type: { en: 'Lady he squires for', it: 'Lady di cui è scudiero' },
    unit: 'episode',
    at: 64,
    order: 344,
    words: {
      en: 'Catelyn would be proud of her',
      it: 'che Catelyn sarebbe fiera di lei',
    },
  },
  {
    owner: 'podrick-payne',
    person: 'brienne-of-tarth',
    type: { en: 'Lady he squires for', it: 'Lady di cui è scudiero' },
    unit: 'episode',
    at: 66,
    order: 344,
    words: {
      en: 'says she can look after herself',
      it: 'che sa badare a sé stessa',
    },
  },
  {
    owner: 'podrick-payne',
    person: 'brienne-of-tarth',
    type: { en: 'Lady he squires for', it: 'Lady di cui è scudiero' },
    unit: 'episode',
    at: 67,
    order: 344,
    words: {
      en: 'for the meeting at the Dragonpit',
      it: 'per l’incontro alla Fossa del Drago',
    },
  },
  {
    owner: 'podrick-payne',
    person: 'bronn',
    type: { en: 'Old acquaintance', it: 'Vecchia conoscenza' },
    unit: 'episode',
    at: 67,
    order: 344,
    words: {
      en: 'Podrick goes off with Bronn',
      it: 'Podrick si allontana con Bronn',
    },
  },
  {
    owner: 'podrick-payne',
    person: 'tyrion-lannister',
    type: { en: 'Former lord', it: 'Ex signore' },
    unit: 'episode',
    at: 67,
    order: 344,
    words: {
      en: 'Tyrion greets him at the Dragonpit',
      it: 'lo saluta alla Fossa del Drago',
    },
  },
  {
    owner: 'robett-glover',
    person: 'jon-snow',
    type: { en: 'King in the North', it: 'Re del Nord' },
    unit: 'episode',
    at: 61,
    order: 344,
    words: {
      en: 'Robett balks at arming his granddaughter',
      it: 'Robett esita ad armare la nipote',
    },
  },
  {
    owner: 'robett-glover',
    person: 'lyanna-mormont',
    type: { en: 'Lady of Bear Island', it: 'Lady dell’Isola dell’Orso' },
    unit: 'episode',
    at: 61,
    order: 344,
    words: {
      en: 'island will train beside the boys',
      it: 'isola si addestrerà accanto ai ragazzi',
    },
  },
  {
    owner: 'robett-glover',
    person: 'jon-snow',
    type: { en: 'King in the North', it: 'Re del Nord' },
    unit: 'episode',
    at: 62,
    order: 344,
    words: {
      en: 'trusted, after what her father did',
      it: 'ciò che ha fatto suo padre',
    },
  },
  {
    owner: 'robett-glover',
    person: 'sansa-stark',
    type: { en: 'Lady of Winterfell', it: 'Lady di Grande Inverno' },
    unit: 'episode',
    at: 65,
    order: 344,
    words: { en: 'answers that Jon is their king', it: 'che il loro re è Jon' },
  },
  {
    owner: 'yohn-royce',
    person: 'sansa-stark',
    type: { en: 'Lady of Winterfell', it: 'Lady di Grande Inverno' },
    unit: 'episode',
    at: 61,
    order: 344,
    words: { en: 'Jon refuses both', it: 'Jon rifiuta entrambe le proposte' },
  },
  {
    owner: 'yohn-royce',
    person: 'jon-snow',
    type: { en: 'King in the North', it: 'Re del Nord' },
    unit: 'episode',
    at: 62,
    order: 344,
    words: {
      en: 'trusted, after what her father did',
      it: 'ciò che ha fatto suo padre',
    },
  },
  {
    owner: 'yohn-royce',
    person: 'sansa-stark',
    type: { en: 'Lady of Winterfell', it: 'Lady di Grande Inverno' },
    unit: 'episode',
    at: 65,
    order: 344,
    words: { en: 'answers that Jon is their king', it: 'che il loro re è Jon' },
  },
  {
    owner: 'yohn-royce',
    person: 'petyr-baelish',
    type: { en: 'Accused', it: 'Accusato' },
    unit: 'episode',
    at: 67,
    order: 344,
    words: {
      en: 'Yohn refuses, then watches him die',
      it: 'Yohn rifiuta, poi lo guarda morire',
    },
  },
  {
    owner: 'brienne-of-tarth',
    person: 'sansa-stark',
    type: { en: 'Lady she serves', it: 'Lady che serve' },
    unit: 'episode',
    at: 61,
    order: 344,
    words: {
      en: 'why he is still at Winterfell',
      it: 'lui sia ancora a Grande Inverno',
    },
  },
  {
    owner: 'brienne-of-tarth',
    person: 'podrick-payne',
    type: { en: 'Squire', it: 'Scudiero' },
    unit: 'episode',
    at: 61,
    order: 344,
    words: {
      en: 'He struggles to keep up',
      it: 'Lui fatica a tenere il passo',
    },
  },
  {
    owner: 'brienne-of-tarth',
    person: 'petyr-baelish',
    type: { en: 'Enemy', it: 'Nemico' },
    unit: 'episode',
    at: 61,
    order: 344,
    words: {
      en: 'walks over to Sansa, he leaves',
      it: 'a Sansa, lui se ne va',
    },
  },
  {
    owner: 'brienne-of-tarth',
    person: 'arya-stark',
    type: { en: 'Catelyn’s daughter', it: 'Figlia di Catelyn' },
    unit: 'episode',
    at: 64,
    order: 344,
    words: {
      en: 'a blade at the other’s throat',
      it: 'con una lama alla gola dell’altra',
    },
  },
  {
    owner: 'brienne-of-tarth',
    person: 'podrick-payne',
    type: { en: 'Squire', it: 'Scudiero' },
    unit: 'episode',
    at: 64,
    order: 344,
    words: {
      en: 'Catelyn would be proud of her',
      it: 'che Catelyn sarebbe fiera di lei',
    },
  },
  {
    owner: 'brienne-of-tarth',
    person: 'sansa-stark',
    type: { en: 'Lady she serves', it: 'Lady che serve' },
    unit: 'episode',
    at: 66,
    order: 344,
    words: {
      en: 'says she can look after herself',
      it: 'che sa badare a sé stessa',
    },
  },
  {
    owner: 'brienne-of-tarth',
    person: 'jaime-lannister',
    type: { en: 'Old companion', it: 'Vecchio compagno' },
    unit: 'episode',
    at: 67,
    order: 344,
    words: {
      en: 'not knowing what he could say to her',
      it: 'non sa che cosa potrebbe dire a Cersei',
    },
  },
  {
    owner: 'brienne-of-tarth',
    person: 'sandor-clegane',
    type: { en: 'Old opponent', it: 'Vecchio avversario' },
    unit: 'episode',
    at: 67,
    order: 344,
    words: {
      en: 'Arya no longer needs looking after',
      it: 'ha più bisogno di essere protetta',
    },
  },
  {
    owner: 'brienne-of-tarth',
    person: 'podrick-payne',
    type: { en: 'Squire', it: 'Scudiero' },
    unit: 'episode',
    at: 67,
    order: 344,
    words: {
      en: 'for the meeting at the Dragonpit',
      it: 'per l’incontro alla Fossa del Drago',
    },
  },
  {
    owner: 'meera-reed',
    person: 'bran-stark',
    type: { en: 'Boy she protects', it: 'Ragazzo che protegge' },
    unit: 'episode',
    at: 61,
    order: 344,
    words: {
      en: 'the Night’s Watch takes them in',
      it: 'i Guardiani della notte li accolgono',
    },
  },
  {
    owner: 'meera-reed',
    person: 'eddison-tollett',
    type: {
      en: 'Acting Lord Commander',
      it: 'Lord Comandante facente funzione',
    },
    unit: 'episode',
    at: 61,
    order: 344,
    words: {
      en: 'speaks of the battles Edd fought',
      it: 'delle battaglie che Edd ha combattuto',
    },
  },
  {
    owner: 'meera-reed',
    person: 'bran-stark',
    type: { en: 'Former companion', it: 'Ex compagno di viaggio' },
    unit: 'episode',
    at: 64,
    order: 344,
    words: {
      en: 'died in the cave, and leaves',
      it: 'nella grotta, e se ne va',
    },
  },
  {
    owner: 'lyanna-mormont',
    person: 'jon-snow',
    type: { en: 'King in the North', it: 'Re del Nord' },
    unit: 'episode',
    at: 61,
    order: 344,
    words: {
      en: 'Island will train beside the boys',
      it: 'dell’Orso si addestrerà accanto ai ragazzi',
    },
  },
  {
    owner: 'lyanna-mormont',
    person: 'robett-glover',
    type: { en: 'Northern lord', it: 'Lord del Nord' },
    unit: 'episode',
    at: 61,
    order: 344,
    words: {
      en: 'for the girls of Bear Island',
      it: 'parola per le ragazze dell’Isola dell’Orso',
    },
  },
  {
    owner: 'lyanna-mormont',
    person: 'jon-snow',
    type: { en: 'King in the North', it: 'Re del Nord' },
    unit: 'episode',
    at: 62,
    order: 344,
    words: {
      en: 'in the North, but he goes',
      it: 'restare nel Nord, ma lui parte',
    },
  },
  {
    owner: 'wolkan',
    person: 'jon-snow',
    type: { en: 'King in the North', it: 'Re del Nord' },
    unit: 'episode',
    at: 61,
    order: 344,
    words: {
      en: 'North bend the knee to her',
      it: 'il Nord si sottometta a lei',
    },
  },
  {
    owner: 'wolkan',
    person: 'sansa-stark',
    type: { en: 'Lady of Winterfell', it: 'Lady di Grande Inverno' },
    unit: 'episode',
    at: 61,
    order: 344,
    words: {
      en: 'warns Jon not to underestimate Cersei',
      it: 'avverte Jon di non sottovalutare Cersei',
    },
  },
  {
    owner: 'wolkan',
    person: 'bran-stark',
    type: { en: 'Sansa’s brother', it: 'Fratello di Sansa' },
    unit: 'episode',
    at: 64,
    order: 344,
    words: {
      en: 'Wolkan builds him a wheeled chair',
      it: 'gli costruisce una sedia a rotelle',
    },
  },
  {
    owner: 'wolkan',
    person: 'petyr-baelish',
    type: { en: 'Lord Protector', it: 'Lord Protettore' },
    unit: 'episode',
    at: 65,
    order: 344,
    words: {
      en: 'Wolkan assures him that it is',
      it: 'Wolkan gli assicura di sì',
    },
  },
  {
    owner: 'wolkan',
    person: 'bran-stark',
    type: { en: 'Sansa’s brother', it: 'Fratello di Sansa' },
    unit: 'episode',
    at: 65,
    order: 344,
    words: {
      en: 'Wolkan to send ravens at once',
      it: 'Wolkan di mandare subito i corvi',
    },
  },
  {
    owner: 'hot-pie',
    person: 'arya-stark',
    type: { en: 'Friend', it: 'Amica' },
    unit: 'episode',
    at: 62,
    order: 344,
    words: {
      en: 'will not take her money for the meal',
      it: 'non vuole i suoi soldi per il pasto',
    },
  },
  {
    owner: 'nymeria',
    person: 'arya-stark',
    type: { en: 'Mistress', it: 'Padrona' },
    unit: 'episode',
    at: 62,
    order: 344,
    words: {
      en: 'turns away and leaves with the pack',
      it: 'si volta e se ne va con il branco',
    },
  },
  {
    owner: 'brienne-of-tarth',
    person: 'sandor-clegane',
    type: { en: 'Old opponent', it: 'Vecchio avversario' },
    unit: 'episode',
    at: 67,
    order: 344,
    words: {
      en: 'The Hound, whom she once fought over Arya',
      it: 'contro cui un tempo Brienne si è battuta per Arya',
    },
  },
  {
    owner: 'podrick-payne',
    person: 'bronn',
    type: { en: 'Old acquaintance', it: 'Vecchia conoscenza' },
    unit: 'episode',
    at: 67,
    order: 344,
    words: {
      en: 'whom he meets again in King’s Landing',
      it: 'che ritrova ad Approdo del Re',
    },
  },
  {
    owner: 'hot-pie',
    person: 'arya-stark',
    type: { en: 'Friend', it: 'Amica' },
    unit: 'episode',
    at: 62,
    order: 344,
    words: {
      en: 'the inn at the Crossroads where he bakes',
      it: 'nella locanda all’Incrocio dove lui lavora',
    },
  },
  {
    owner: 'wolkan',
    person: 'jon-snow',
    type: { en: 'King in the North', it: 'Re del Nord' },
    unit: 'episode',
    at: 61,
    order: 344,
    words: {
      en: 'The King in the North. Wolkan brings him',
      it: 'Il Re del Nord. Wolkan gli porta',
    },
  },
  {
    owner: 'robett-glover',
    person: 'petyr-baelish',
    type: {
      en: 'Lord Protector of the Vale',
      it: 'Lord Protettore della Valle',
    },
    unit: 'episode',
    at: 65,
    order: 344,
    words: {
      en: 'speaks in private with Robett and Lord Royce',
      it: 'parla in privato con Robett e lord Royce',
    },
  },
  {
    owner: 'meera-reed',
    person: 'bran-stark',
    type: { en: 'Boy she protects', it: 'Ragazzo che protegge' },
    unit: 'episode',
    at: 63,
    order: 344,
    words: {
      en: 'Meera brings him home to Winterfell',
      it: 'Meera lo riporta a casa, a Grande Inverno',
    },
  },
  {
    owner: 'wolkan',
    person: 'petyr-baelish',
    type: { en: 'Accused', it: 'Accusato' },
    unit: 'episode',
    at: 67,
    order: 344,
    words: {
      en: 'Sansa sentences him to death and Arya cuts his throat',
      it: 'Sansa lo condanna a morte e Arya gli taglia la gola',
    },
  },
]

/** Each snapshot's episode and the people its page shows from there. */
const SNAPSHOTS: { at: number; owner: string; shown: string[] }[] = [
  {
    owner: 'jon-snow',
    at: 61,
    shown: [
      'sansa-stark',
      'ned-umber',
      'lyanna-mormont',
      'davos-seaworth',
      'tormund',
    ],
  },
  {
    owner: 'jon-snow',
    at: 62,
    shown: [
      'sansa-stark',
      'petyr-baelish',
      'lyanna-mormont',
      'davos-seaworth',
      'tormund',
    ],
  },
  {
    owner: 'jon-snow',
    at: 65,
    shown: [
      'daenerys-targaryen',
      'jorah-mormont',
      'gendry',
      'arya-stark',
      'bran-stark',
    ],
  },
  {
    owner: 'jon-snow',
    at: 67,
    shown: [
      'daenerys-targaryen',
      'cersei-lannister',
      'theon-greyjoy',
      'lyanna-stark',
      'rhaegar-targaryen',
    ],
  },
  {
    owner: 'sansa-stark',
    at: 61,
    shown: [
      'jon-snow',
      'ned-umber',
      'petyr-baelish',
      'brienne-of-tarth',
      'ramsay-snow',
    ],
  },
  {
    owner: 'sansa-stark',
    at: 62,
    shown: [
      'jon-snow',
      'ned-umber',
      'petyr-baelish',
      'brienne-of-tarth',
      'ramsay-snow',
    ],
  },
  {
    owner: 'sansa-stark',
    at: 63,
    shown: [
      'bran-stark',
      'petyr-baelish',
      'jon-snow',
      'brienne-of-tarth',
      'ramsay-snow',
    ],
  },
  {
    owner: 'sansa-stark',
    at: 64,
    shown: [
      'arya-stark',
      'bran-stark',
      'petyr-baelish',
      'jon-snow',
      'brienne-of-tarth',
    ],
  },
  {
    owner: 'sansa-stark',
    at: 65,
    shown: [
      'arya-stark',
      'jon-snow',
      'bran-stark',
      'petyr-baelish',
      'brienne-of-tarth',
    ],
  },
  {
    owner: 'sansa-stark',
    at: 66,
    shown: [
      'arya-stark',
      'petyr-baelish',
      'brienne-of-tarth',
      'jon-snow',
      'bran-stark',
    ],
  },
  {
    owner: 'sansa-stark',
    at: 67,
    shown: [
      'petyr-baelish',
      'arya-stark',
      'bran-stark',
      'jon-snow',
      'brienne-of-tarth',
    ],
  },
  {
    owner: 'arya-stark',
    at: 61,
    shown: [
      'walder-frey',
      'jaqen-hghar',
      'lady-crane',
      'robb-stark',
      'catelyn-stark',
    ],
  },
  {
    owner: 'arya-stark',
    at: 62,
    shown: ['jon-snow', 'hot-pie', 'nymeria', 'walder-frey', 'catelyn-stark'],
  },
  {
    owner: 'arya-stark',
    at: 64,
    shown: [
      'sansa-stark',
      'bran-stark',
      'brienne-of-tarth',
      'petyr-baelish',
      'jon-snow',
    ],
  },
  {
    owner: 'arya-stark',
    at: 65,
    shown: [
      'sansa-stark',
      'petyr-baelish',
      'bran-stark',
      'brienne-of-tarth',
      'jon-snow',
    ],
  },
  {
    owner: 'arya-stark',
    at: 66,
    shown: [
      'sansa-stark',
      'petyr-baelish',
      'bran-stark',
      'brienne-of-tarth',
      'jon-snow',
    ],
  },
  {
    owner: 'arya-stark',
    at: 67,
    shown: [
      'petyr-baelish',
      'sansa-stark',
      'bran-stark',
      'brienne-of-tarth',
      'jon-snow',
    ],
  },
  {
    owner: 'bran-stark',
    at: 61,
    shown: [
      'eddison-tollett',
      'meera-reed',
      'jon-snow',
      'eddard-stark',
      'benjen-stark',
    ],
  },
  {
    owner: 'bran-stark',
    at: 63,
    shown: [
      'sansa-stark',
      'meera-reed',
      'jon-snow',
      'eddard-stark',
      'benjen-stark',
    ],
  },
  {
    owner: 'bran-stark',
    at: 64,
    shown: [
      'petyr-baelish',
      'meera-reed',
      'arya-stark',
      'sansa-stark',
      'jon-snow',
    ],
  },
  {
    owner: 'bran-stark',
    at: 67,
    shown: [
      'petyr-baelish',
      'samwell-tarly',
      'lyanna-stark',
      'rhaegar-targaryen',
      'jon-snow',
    ],
  },
  {
    owner: 'petyr-baelish',
    at: 61,
    shown: [
      'sansa-stark',
      'brienne-of-tarth',
      'jon-snow',
      'yohn-royce',
      'robin-arryn',
    ],
  },
  {
    owner: 'petyr-baelish',
    at: 62,
    shown: [
      'sansa-stark',
      'jon-snow',
      'brienne-of-tarth',
      'yohn-royce',
      'robin-arryn',
    ],
  },
  {
    owner: 'petyr-baelish',
    at: 63,
    shown: [
      'sansa-stark',
      'jon-snow',
      'brienne-of-tarth',
      'yohn-royce',
      'robin-arryn',
    ],
  },
  {
    owner: 'petyr-baelish',
    at: 64,
    shown: [
      'bran-stark',
      'arya-stark',
      'sansa-stark',
      'jon-snow',
      'brienne-of-tarth',
    ],
  },
  {
    owner: 'petyr-baelish',
    at: 65,
    shown: [
      'arya-stark',
      'bran-stark',
      'sansa-stark',
      'jon-snow',
      'brienne-of-tarth',
    ],
  },
  {
    owner: 'petyr-baelish',
    at: 66,
    shown: [
      'sansa-stark',
      'arya-stark',
      'bran-stark',
      'jon-snow',
      'brienne-of-tarth',
    ],
  },
  {
    owner: 'petyr-baelish',
    at: 67,
    shown: [
      'sansa-stark',
      'arya-stark',
      'bran-stark',
      'yohn-royce',
      'jon-snow',
    ],
  },
  {
    owner: 'podrick-payne',
    at: 61,
    shown: [
      'brienne-of-tarth',
      'tormund',
      'sansa-stark',
      'bronn',
      'brynden-tully',
    ],
  },
  {
    owner: 'podrick-payne',
    at: 64,
    shown: [
      'brienne-of-tarth',
      'tormund',
      'sansa-stark',
      'bronn',
      'brynden-tully',
    ],
  },
  {
    owner: 'podrick-payne',
    at: 66,
    shown: [
      'brienne-of-tarth',
      'tormund',
      'sansa-stark',
      'bronn',
      'brynden-tully',
    ],
  },
  {
    owner: 'podrick-payne',
    at: 67,
    shown: [
      'brienne-of-tarth',
      'bronn',
      'tyrion-lannister',
      'sansa-stark',
      'tormund',
    ],
  },
  {
    owner: 'robett-glover',
    at: 61,
    shown: ['jon-snow', 'lyanna-mormont', 'robb-stark'],
  },
  {
    owner: 'robett-glover',
    at: 62,
    shown: ['jon-snow', 'lyanna-mormont', 'robb-stark'],
  },
  {
    owner: 'robett-glover',
    at: 65,
    shown: [
      'sansa-stark',
      'petyr-baelish',
      'jon-snow',
      'lyanna-mormont',
      'robb-stark',
    ],
  },
  {
    owner: 'robett-glover',
    at: 67,
    shown: ['sansa-stark', 'jon-snow', 'lyanna-mormont', 'robb-stark'],
  },
  {
    owner: 'yohn-royce',
    at: 61,
    shown: [
      'sansa-stark',
      'jon-snow',
      'tormund',
      'petyr-baelish',
      'robin-arryn',
    ],
  },
  {
    owner: 'yohn-royce',
    at: 62,
    shown: [
      'jon-snow',
      'sansa-stark',
      'tormund',
      'petyr-baelish',
      'robin-arryn',
    ],
  },
  {
    owner: 'yohn-royce',
    at: 65,
    shown: [
      'sansa-stark',
      'jon-snow',
      'tormund',
      'petyr-baelish',
      'robin-arryn',
    ],
  },
  {
    owner: 'yohn-royce',
    at: 67,
    shown: [
      'petyr-baelish',
      'sansa-stark',
      'jon-snow',
      'tormund',
      'robin-arryn',
    ],
  },
  {
    owner: 'brienne-of-tarth',
    at: 61,
    shown: [
      'sansa-stark',
      'podrick-payne',
      'petyr-baelish',
      'jaime-lannister',
      'brynden-tully',
    ],
  },
  {
    owner: 'brienne-of-tarth',
    at: 64,
    shown: [
      'arya-stark',
      'podrick-payne',
      'sansa-stark',
      'petyr-baelish',
      'jaime-lannister',
    ],
  },
  {
    owner: 'brienne-of-tarth',
    at: 66,
    shown: [
      'sansa-stark',
      'arya-stark',
      'podrick-payne',
      'petyr-baelish',
      'jaime-lannister',
    ],
  },
  {
    owner: 'brienne-of-tarth',
    at: 67,
    shown: [
      'jaime-lannister',
      'sandor-clegane',
      'podrick-payne',
      'sansa-stark',
      'arya-stark',
    ],
  },
  {
    owner: 'meera-reed',
    at: 61,
    shown: [
      'bran-stark',
      'eddison-tollett',
      'benjen-stark',
      'hodor',
      'jojen-reed',
    ],
  },
  {
    owner: 'meera-reed',
    at: 63,
    shown: [
      'bran-stark',
      'eddison-tollett',
      'benjen-stark',
      'hodor',
      'jojen-reed',
    ],
  },
  {
    owner: 'meera-reed',
    at: 64,
    shown: [
      'bran-stark',
      'eddison-tollett',
      'benjen-stark',
      'hodor',
      'jojen-reed',
    ],
  },
  // Beyond the Wall (#2616): Benjen's card turns to the past tense at his
  // death, and the page keeps its people.
  {
    owner: 'meera-reed',
    at: 66,
    shown: [
      'bran-stark',
      'eddison-tollett',
      'benjen-stark',
      'hodor',
      'jojen-reed',
    ],
  },
  {
    owner: 'lyanna-mormont',
    at: 61,
    shown: [
      'jon-snow',
      'robett-glover',
      'wyman-manderly',
      'davos-seaworth',
      'maege-mormont',
    ],
  },
  {
    owner: 'lyanna-mormont',
    at: 62,
    shown: [
      'jon-snow',
      'robett-glover',
      'wyman-manderly',
      'davos-seaworth',
      'maege-mormont',
    ],
  },
  {
    owner: 'wolkan',
    at: 61,
    shown: [
      'jon-snow',
      'sansa-stark',
      'ramsay-snow',
      'roose-bolton',
      'walda-frey',
    ],
  },
  {
    owner: 'wolkan',
    at: 64,
    shown: [
      'bran-stark',
      'jon-snow',
      'sansa-stark',
      'ramsay-snow',
      'roose-bolton',
    ],
  },
  {
    owner: 'wolkan',
    at: 65,
    shown: [
      'petyr-baelish',
      'bran-stark',
      'jon-snow',
      'sansa-stark',
      'ramsay-snow',
    ],
  },
  {
    owner: 'wolkan',
    at: 67,
    shown: [
      'petyr-baelish',
      'bran-stark',
      'jon-snow',
      'sansa-stark',
      'ramsay-snow',
    ],
  },
  {
    owner: 'hot-pie',
    at: 62,
    shown: [
      'arya-stark',
      'brienne-of-tarth',
      'podrick-payne',
      'gendry',
      'thoros-of-myr',
    ],
  },
  { owner: 'nymeria', at: 62, shown: ['arya-stark', 'joffrey-baratheon'] },
]

/**
 * A card carried unchanged across four counts or more: from the first
 * season-7 count that shows it (61 for a card carried from season 6) to the
 * count before the snapshot that drops or rewrites it, or the show's end.
 */
const CARRIED: {
  from: number
  owner: string
  person: string
  through: number
}[] = [
  { owner: 'arya-stark', person: 'jon-snow', from: 62, through: 67 },
  { owner: 'arya-stark', person: 'sansa-stark', from: 67, through: 69 },
  { owner: 'arya-stark', person: 'bran-stark', from: 64, through: 69 },
  { owner: 'arya-stark', person: 'brienne-of-tarth', from: 64, through: 69 },
  { owner: 'arya-stark', person: 'petyr-baelish', from: 67, through: 69 },
  { owner: 'bran-stark', person: 'jon-snow', from: 61, through: 66 },
  { owner: 'bran-stark', person: 'jon-snow', from: 67, through: 73 },
  { owner: 'bran-stark', person: 'sansa-stark', from: 63, through: 66 },
  { owner: 'bran-stark', person: 'petyr-baelish', from: 67, through: 69 },
  { owner: 'bran-stark', person: 'samwell-tarly', from: 67, through: 73 },
  { owner: 'bran-stark', person: 'lyanna-stark', from: 67, through: 69 },
  { owner: 'bran-stark', person: 'rhaegar-targaryen', from: 67, through: 69 },
  { owner: 'brienne-of-tarth', person: 'sansa-stark', from: 61, through: 65 },
  { owner: 'brienne-of-tarth', person: 'sansa-stark', from: 66, through: 72 },
  { owner: 'brienne-of-tarth', person: 'podrick-payne', from: 67, through: 72 },
  { owner: 'brienne-of-tarth', person: 'petyr-baelish', from: 61, through: 66 },
  {
    owner: 'brienne-of-tarth',
    person: 'jaime-lannister',
    from: 61,
    through: 66,
  },
  {
    owner: 'brienne-of-tarth',
    person: 'jaime-lannister',
    from: 67,
    through: 73,
  },
  { owner: 'brienne-of-tarth', person: 'arya-stark', from: 64, through: 73 },
  {
    owner: 'brienne-of-tarth',
    person: 'sandor-clegane',
    from: 67,
    through: 73,
  },
  { owner: 'hot-pie', person: 'brienne-of-tarth', from: 61, through: 73 },
  { owner: 'hot-pie', person: 'podrick-payne', from: 61, through: 73 },
  { owner: 'hot-pie', person: 'arya-stark', from: 62, through: 73 },
  { owner: 'hot-pie', person: 'gendry', from: 61, through: 73 },
  { owner: 'hot-pie', person: 'thoros-of-myr', from: 61, through: 73 },
  { owner: 'lyanna-mormont', person: 'jon-snow', from: 62, through: 67 },
  { owner: 'lyanna-mormont', person: 'robett-glover', from: 61, through: 73 },
  { owner: 'lyanna-mormont', person: 'wyman-manderly', from: 61, through: 69 },
  { owner: 'lyanna-mormont', person: 'davos-seaworth', from: 61, through: 73 },
  { owner: 'lyanna-mormont', person: 'maege-mormont', from: 61, through: 73 },
  { owner: 'meera-reed', person: 'bran-stark', from: 64, through: 73 },
  { owner: 'meera-reed', person: 'eddison-tollett', from: 61, through: 69 },
  { owner: 'meera-reed', person: 'benjen-stark', from: 61, through: 65 },
  { owner: 'meera-reed', person: 'benjen-stark', from: 66, through: 73 },
  { owner: 'meera-reed', person: 'hodor', from: 61, through: 73 },
  { owner: 'meera-reed', person: 'jojen-reed', from: 61, through: 73 },
  { owner: 'nymeria', person: 'arya-stark', from: 62, through: 73 },
  { owner: 'nymeria', person: 'joffrey-baratheon', from: 61, through: 73 },
  { owner: 'petyr-baelish', person: 'sansa-stark', from: 67, through: 72 },
  { owner: 'petyr-baelish', person: 'brienne-of-tarth', from: 61, through: 66 },
  { owner: 'petyr-baelish', person: 'jon-snow', from: 62, through: 67 },
  { owner: 'petyr-baelish', person: 'yohn-royce', from: 67, through: 73 },
  { owner: 'petyr-baelish', person: 'bran-stark', from: 67, through: 73 },
  { owner: 'petyr-baelish', person: 'arya-stark', from: 67, through: 73 },
  { owner: 'podrick-payne', person: 'brienne-of-tarth', from: 67, through: 72 },
  { owner: 'podrick-payne', person: 'tormund', from: 61, through: 73 },
  { owner: 'podrick-payne', person: 'sansa-stark', from: 61, through: 72 },
  { owner: 'podrick-payne', person: 'bronn', from: 61, through: 66 },
  { owner: 'podrick-payne', person: 'bronn', from: 67, through: 67 },
  { owner: 'podrick-payne', person: 'brynden-tully', from: 61, through: 66 },
  { owner: 'podrick-payne', person: 'tyrion-lannister', from: 67, through: 72 },
  { owner: 'robett-glover', person: 'jon-snow', from: 62, through: 67 },
  { owner: 'robett-glover', person: 'lyanna-mormont', from: 61, through: 69 },
  { owner: 'robett-glover', person: 'robb-stark', from: 61, through: 73 },
  { owner: 'robett-glover', person: 'sansa-stark', from: 65, through: 67 },
  { owner: 'sansa-stark', person: 'jon-snow', from: 67, through: 67 },
  { owner: 'sansa-stark', person: 'petyr-baelish', from: 67, through: 69 },
  { owner: 'sansa-stark', person: 'brienne-of-tarth', from: 61, through: 65 },
  { owner: 'sansa-stark', person: 'brienne-of-tarth', from: 66, through: 72 },
  { owner: 'sansa-stark', person: 'bran-stark', from: 67, through: 73 },
  { owner: 'sansa-stark', person: 'arya-stark', from: 67, through: 69 },
  { owner: 'wolkan', person: 'jon-snow', from: 61, through: 67 },
  { owner: 'wolkan', person: 'sansa-stark', from: 61, through: 72 },
  { owner: 'wolkan', person: 'ramsay-snow', from: 61, through: 73 },
  { owner: 'wolkan', person: 'roose-bolton', from: 61, through: 64 },
  { owner: 'wolkan', person: 'bran-stark', from: 65, through: 73 },
  { owner: 'wolkan', person: 'petyr-baelish', from: 67, through: 73 },
  { owner: 'yohn-royce', person: 'sansa-stark', from: 61, through: 64 },
  { owner: 'yohn-royce', person: 'sansa-stark', from: 65, through: 67 },
  { owner: 'yohn-royce', person: 'jon-snow', from: 62, through: 67 },
  { owner: 'yohn-royce', person: 'tormund', from: 61, through: 73 },
  { owner: 'yohn-royce', person: 'petyr-baelish', from: 61, through: 66 },
  { owner: 'yohn-royce', person: 'petyr-baelish', from: 67, through: 73 },
  { owner: 'yohn-royce', person: 'robin-arryn', from: 61, through: 73 },
]

/** The show's last episode. */
const SHOW_END = 73

/**
 * The owners whose people a season-8 snapshot of the Long Night (#2646)
 * changes, and the episode it does; their season-7 pages hold until the count
 * before. thronesSeason8LongNightRelationships.test.ts checks them from there.
 */
const SEASON_8_PAGES: Record<string, number> = {
  'arya-stark': 70,
  'bran-stark': 70,
  'lyanna-mormont': 70,
  'sansa-stark': 70,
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

/**
 * Each owner's snapshots but Jon's, in order: his page is checked whole by
 * the Dragonstone group's test (#2613), which lists him.
 */
const OWNERS = [
  ...new Set(
    SNAPSHOTS.map(({ owner }) => owner).filter((owner) => owner !== 'jon-snow'),
  ),
].map((owner) => ({
  owner,
  steps: SNAPSHOTS.filter((row) => row.owner === owner).toSorted(
    (a, b) => a.at - b.at,
  ),
}))

describe.each(LOCALES)(
  'Game of Thrones seventh-stage North relationships of returning characters in %s',
  (locale) => {
    checkPins(PINS, locale)

    it.each(PINS)(
      'types $owner’s card on $person at $unit $at',
      ({ owner, person, unit, at, type }) => {
        expect(typeOn([owner, person], [unit, at], locale)).toBe(type[locale])
      },
    )

    it.each(SNAPSHOTS)(
      'shows $owner’s season-7 page from episode $at',
      ({ owner, at, shown }) => {
        expect(
          people(owner, ['episode', at], locale).toSorted(byId),
        ).toStrictEqual(shown.toSorted(byId))
      },
    )

    it.each(OWNERS)(
      'files $owner’s season-7 snapshots at the SNAPSHOTS counts',
      ({ owner, steps }) => {
        expect(seasonSevenSteps(owner)).toStrictEqual(steps.map(({ at }) => at))
      },
    )

    it.each(OWNERS)(
      'shows $owner’s season-7 cards from each snapshot to the next',
      ({ owner, steps }) => {
        for (const [index, { at, shown }] of steps.entries()) {
          const next =
            steps[index + 1]?.at ?? SEASON_8_PAGES[owner] ?? SHOW_END + 1

          for (let count = at; count < next; count += 1) {
            expect(
              people(owner, ['episode', count], locale).toSorted(byId),
              `${owner} at episode ${String(count)}`,
            ).toStrictEqual(shown.toSorted(byId))
          }
        }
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
  },
)
