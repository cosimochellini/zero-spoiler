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

// The eighth stage's road south and the fall, its returning characters
// (#2654): the season-8 snapshots of Daenerys, Varys, Tyrion, Jon, Grey Worm,
// Missandei, Drogon and Rhaegal at "The Last of the Starks" (71) and "The
// Bells" (72), with Arya's and Sansa's at 71 (Gendry's proposal, Theon's
// pyre) and Jaime's and Brienne's (Jaime's return to Cersei), each the show's
// alone. Every row is written from the scene, as the Game of Thrones Wiki's
// synopses of the two episodes tell it, and of "The Long Night" (70) for
// Theon's death. A card that replaces one of the season-8 sweep's (#2634)
// keeps that card's opening words and type, which
// thronesSeason8StaleCards.test.ts pins; `words` here are the words this
// issue adds. `order` is chapter 344, the books' last, which only orders a
// show entry. Missandei and Rhaegal die at 71, Varys at 72 and Daenerys at 73,
// so no card they keep to 73 gives a living title.
const PINS: (RelationshipPin & { type: Record<Locale, string> })[] = [
  {
    owner: 'daenerys-targaryen',
    person: 'jon-snow',
    type: { en: 'Lover and nephew', it: 'Amante e nipote' },
    unit: 'episode',
    at: 71,
    order: 344,
    words: {
      en: 'begged him to keep it from everyone, even his sisters',
      it: 'lo ha supplicato di non dirlo a nessuno, nemmeno alle sorelle di Jon',
    },
  },
  {
    owner: 'daenerys-targaryen',
    person: 'jon-snow',
    type: { en: 'Lover and nephew', it: 'Amante e nipote' },
    unit: 'episode',
    at: 72,
    order: 344,
    words: {
      en: 'through Sansa and Tyrion it reached Varys',
      it: 'tramite Sansa e Tyrion il segreto è arrivato a Varys',
    },
  },
  {
    owner: 'daenerys-targaryen',
    person: 'cersei-lannister',
    type: { en: 'Enemy', it: 'Nemica' },
    unit: 'episode',
    at: 71,
    order: 344,
    words: {
      en: 'Her ally Euron’s fleet killed Rhaegal off Dragonstone',
      it: 'La flotta del suo alleato Euron ha ucciso Rhaegal al largo di Roccia del Drago',
    },
  },
  {
    owner: 'daenerys-targaryen',
    person: 'cersei-lannister',
    type: { en: 'Late enemy', it: 'Nemica defunta' },
    unit: 'episode',
    at: 72,
    order: 344,
    words: {
      en: 'Cersei died beneath the falling Red Keep',
      it: 'Cersei è morta sotto le macerie della Fortezza Rossa',
    },
  },
  {
    owner: 'daenerys-targaryen',
    person: 'tyrion-lannister',
    type: { en: 'Hand', it: 'Primo Cavaliere' },
    unit: 'episode',
    at: 72,
    order: 344,
    words: {
      en: 'warned Tyrion that his next failure would be his last',
      it: 'se avesse fallito ancora, sarebbe stata l’ultima volta',
    },
  },
  {
    owner: 'daenerys-targaryen',
    person: 'varys',
    type: { en: 'Traitor she burned', it: 'Traditore fatto bruciare da lei' },
    unit: 'episode',
    at: 72,
    order: 344,
    words: {
      en: 'Drogon burned him at her command',
      it: 'dove Drogon lo ha bruciato su ordine di Daenerys',
    },
  },
  {
    owner: 'daenerys-targaryen',
    person: 'rhaegal',
    type: { en: 'Dragon', it: 'Drago' },
    unit: 'episode',
    at: 71,
    order: 344,
    words: {
      en: 'three bolts from Euron Greyjoy’s fleet struck him',
      it: 'tre dardi della flotta di Euron Greyjoy lo hanno colpito',
    },
  },
  {
    owner: 'daenerys-targaryen',
    person: 'missandei',
    type: { en: 'Late adviser', it: 'Consigliera defunta' },
    unit: 'episode',
    at: 71,
    order: 344,
    words: {
      en: 'Missandei’s last word was “Dracarys”',
      it: 'l’ultima parola di Missandei è stata “Dracarys”',
    },
  },
  {
    owner: 'varys',
    person: 'tyrion-lannister',
    type: { en: 'Ally', it: 'Alleato' },
    unit: 'episode',
    at: 71,
    order: 344,
    words: {
      en: 'the secret he had learned from Sansa',
      it: 'il segreto appreso da Sansa',
    },
  },
  {
    owner: 'varys',
    person: 'daenerys-targaryen',
    type: { en: 'Queen', it: 'Regina' },
    unit: 'episode',
    at: 71,
    order: 344,
    words: {
      en: 'storming a city full of refugees would itself be tyranny',
      it: 'assaltare una città piena di profughi',
    },
  },
  {
    owner: 'varys',
    person: 'daenerys-targaryen',
    type: { en: 'Queen he served', it: 'Regina che serviva' },
    unit: 'episode',
    at: 72,
    order: 344,
    words: {
      en: 'wrote letters revealing Jon’s birth',
      it: 'scriveva lettere sulla vera nascita di Jon',
    },
  },
  {
    owner: 'varys',
    person: 'tyrion-lannister',
    type: { en: 'Former ally', it: 'Ex alleato' },
    unit: 'episode',
    at: 72,
    order: 344,
    words: {
      en: 'Varys bade Tyrion farewell before Drogon burned him',
      it: 'Varys ha salutato Tyrion un’ultima volta',
    },
  },
  {
    owner: 'varys',
    person: 'jon-snow',
    type: { en: 'Heir he backed', it: 'Erede che sosteneva' },
    unit: 'episode',
    at: 72,
    order: 344,
    words: {
      en: 'Varys hinted that Jon should take the throne',
      it: 'Jon avrebbe dovuto prendere il trono al posto di Daenerys',
    },
  },
  {
    owner: 'varys',
    person: 'martha',
    type: { en: 'Spy', it: 'Spia' },
    unit: 'episode',
    at: 72,
    order: 344,
    words: {
      en: 'Varys sent Martha back to the kitchen',
      it: 'Varys ha rimandato Martha in cucina',
    },
  },
  {
    owner: 'tyrion-lannister',
    person: 'varys',
    type: { en: 'Ally', it: 'Alleato' },
    unit: 'episode',
    at: 71,
    order: 344,
    words: {
      en: 'Varys argued that Jon would make the better ruler',
      it: 'Varys ha sostenuto che Jon sarebbe stato un sovrano migliore',
    },
  },
  {
    owner: 'tyrion-lannister',
    person: 'varys',
    type: { en: 'Former ally', it: 'Ex alleato' },
    unit: 'episode',
    at: 72,
    order: 344,
    words: {
      en: 'watched as Drogon burned Varys',
      it: 'ha guardato Drogon bruciare Varys',
    },
  },
  {
    owner: 'tyrion-lannister',
    person: 'daenerys-targaryen',
    type: { en: 'Queen he serves', it: 'Regina che serve' },
    unit: 'episode',
    at: 71,
    order: 344,
    words: {
      en: 'urged her to give Cersei a chance to surrender',
      it: 'dare a Cersei la possibilità di arrendersi',
    },
  },
  {
    owner: 'tyrion-lannister',
    person: 'daenerys-targaryen',
    type: { en: 'Queen he serves', it: 'Regina che serve' },
    unit: 'episode',
    at: 72,
    order: 344,
    words: {
      en: 'The bells rang, and she burned the city',
      it: 'Le campane hanno suonato, e Daenerys ha bruciato la città',
    },
  },
  {
    owner: 'jon-snow',
    person: 'daenerys-targaryen',
    type: { en: 'Lover and aunt', it: 'Amante e zia' },
    unit: 'episode',
    at: 71,
    order: 344,
    words: {
      en: 'in the godswood he let Bran tell them',
      it: 'ha lasciato che fosse Bran a dirglielo',
    },
  },
  {
    owner: 'jon-snow',
    person: 'daenerys-targaryen',
    type: { en: 'Lover and aunt', it: 'Amante e zia' },
    unit: 'episode',
    at: 72,
    order: 344,
    words: { en: 'drew back from her kiss', it: 'si è sottratto al suo bacio' },
  },
  {
    owner: 'jon-snow',
    person: 'varys',
    type: {
      en: 'Man who urged him to rule',
      it: 'Uomo che lo ha spinto a regnare',
    },
    unit: 'episode',
    at: 72,
    order: 344,
    words: {
      en: 'Jon refused, saying that she was his queen',
      it: 'Jon ha rifiutato, dicendo che Daenerys era la sua regina',
    },
  },
  // #2724: Tyrion is back on Jon's page, in Cersei's place.
  {
    owner: 'jon-snow',
    person: 'tyrion-lannister',
    type: { en: 'Hand of the Queen', it: 'Primo Cavaliere della regina' },
    unit: 'episode',
    at: 71,
    order: 344,
    words: {
      en: 'After the battle Sansa told Tyrion the secret of Jon’s birth',
      it: 'Sansa ha rivelato a Tyrion il segreto della nascita di Jon',
    },
  },
  {
    owner: 'jon-snow',
    person: 'tyrion-lannister',
    type: { en: 'Hand of the Queen', it: 'Primo Cavaliere della regina' },
    unit: 'episode',
    at: 72,
    order: 344,
    words: {
      en: 'Tyrion told Jon to call off his men if the city’s bells rang',
      it: 'Tyrion ha detto a Jon di richiamare i suoi uomini',
    },
  },
  {
    owner: 'arya-stark',
    person: 'gendry',
    type: { en: 'Former lover', it: 'Ex amante' },
    unit: 'episode',
    at: 71,
    order: 344,
    words: {
      en: 'She kissed him, but refused',
      it: 'Arya lo ha baciato, ma ha rifiutato',
    },
  },
  {
    owner: 'sansa-stark',
    person: 'theon-greyjoy',
    type: { en: 'Late rescuer', it: 'Defunto salvatore' },
    unit: 'episode',
    at: 71,
    order: 344,
    words: {
      en: 'pinned on his chest a Stark direwolf',
      it: 'la spilla con il metalupo degli Stark',
    },
  },
  {
    owner: 'jaime-lannister',
    person: 'brienne-of-tarth',
    type: { en: 'Lover he left', it: 'Amante lasciata da lui' },
    unit: 'episode',
    at: 71,
    order: 344,
    words: {
      en: 'Jaime rode south in the night to go back to Cersei',
      it: 'Jaime è partito di notte verso sud per tornare da Cersei',
    },
  },
  {
    owner: 'brienne-of-tarth',
    person: 'jaime-lannister',
    type: { en: 'Lover who left her', it: 'Amante che l’ha lasciata' },
    unit: 'episode',
    at: 71,
    order: 344,
    words: {
      en: 'Jaime saddled a horse in the night',
      it: 'Jaime ha sellato un cavallo nella notte',
    },
  },
  {
    owner: 'drogon',
    person: 'rhaegal',
    type: { en: 'Brood brother', it: 'Fratello di covata' },
    unit: 'episode',
    at: 71,
    order: 344,
    words: {
      en: 'as Rhaegal flew beside Drogon',
      it: 'mentre Rhaegal volava accanto a Drogon',
    },
  },
  {
    owner: 'drogon',
    person: 'daenerys-targaryen',
    type: { en: 'Mother', it: 'Madre' },
    unit: 'episode',
    at: 72,
    order: 344,
    words: {
      en: 'she burned Euron’s fleet in Blackwater Bay',
      it: 'ha bruciato la flotta di Euron nella Baia delle Acque Nere',
    },
  },
  {
    owner: 'drogon',
    person: 'varys',
    type: { en: 'Man he burned', it: 'Uomo bruciato da lui' },
    unit: 'episode',
    at: 72,
    order: 344,
    words: {
      en: 'Varys, who had betrayed Daenerys',
      it: 'Varys, che aveva tradito Daenerys',
    },
  },
  {
    owner: 'rhaegal',
    person: 'daenerys-targaryen',
    type: { en: 'Mother', it: 'Madre' },
    unit: 'episode',
    at: 71,
    order: 344,
    words: {
      en: 'At Winterfell she had Jon Snow ride him',
      it: 'Daenerys ha fatto cavalcare Rhaegal a Jon Snow',
    },
  },
  {
    owner: 'rhaegal',
    person: 'euron-greyjoy',
    type: {
      en: 'Man whose fleet killed him',
      it: 'Uomo la cui flotta lo ha ucciso',
    },
    unit: 'episode',
    at: 71,
    order: 344,
    words: {
      en: 'Their bolts struck Rhaegal in the chest, the wing and the throat',
      it: 'al petto, a un’ala e alla gola',
    },
  },
  {
    owner: 'grey-worm',
    person: 'missandei',
    type: { en: 'Beloved', it: 'Amata' },
    unit: 'episode',
    at: 71,
    order: 344,
    words: {
      en: 'Grey Worm was there when Cersei had her beheaded',
      it: 'Verme Grigio era presente quando Cersei l’ha fatta decapitare',
    },
  },
  {
    owner: 'grey-worm',
    person: 'euron-greyjoy',
    type: { en: 'Enemy', it: 'Nemico' },
    unit: 'episode',
    at: 71,
    order: 344,
    words: {
      en: 'the same fleet ambushed Daenerys’s',
      it: 'la stessa flotta ha teso un agguato a quella di Daenerys',
    },
  },
  {
    owner: 'grey-worm',
    person: 'cersei-lannister',
    type: { en: 'Enemy', it: 'Nemica' },
    unit: 'episode',
    at: 71,
    order: 344,
    words: {
      en: 'she let Missandei say her last words',
      it: 'ha concesso a Missandei le ultime parole',
    },
  },
  {
    owner: 'grey-worm',
    person: 'daenerys-targaryen',
    type: { en: 'Queen he serves', it: 'Regina che serve' },
    unit: 'episode',
    at: 72,
    order: 344,
    words: {
      en: 'Grey Worm killed a Lannister captain who had laid down his arms',
      it: 'un capitano Lannister che aveva deposto le armi',
    },
  },
  {
    owner: 'missandei',
    person: 'grey-worm',
    type: { en: 'Beloved', it: 'Amato' },
    unit: 'episode',
    at: 71,
    order: 344,
    words: {
      en: 'As they sailed to Dragonstone they held hands',
      it: 'si sono tenuti per mano',
    },
  },
  {
    owner: 'missandei',
    person: 'cersei-lannister',
    type: {
      en: 'Woman who had her killed',
      it: 'Donna che l’ha fatta uccidere',
    },
    unit: 'episode',
    at: 71,
    order: 344,
    words: {
      en: 'Missandei cried “Dracarys”',
      it: 'Missandei ha gridato “Dracarys”',
    },
  },
]

/**
 * Cards retyped at a death with their words unchanged: Cersei and Euron die
 * in "The Bells" (72), so Grey Worm's cards on them turn "Late" there.
 */
const RETYPED: {
  at: number
  owner: string
  person: string
  type: Record<Locale, string>
}[] = [
  {
    owner: 'grey-worm',
    person: 'cersei-lannister',
    at: 72,
    type: { en: 'Late enemy', it: 'Nemica defunta' },
  },
  {
    owner: 'grey-worm',
    person: 'euron-greyjoy',
    at: 72,
    type: { en: 'Late enemy', it: 'Nemico defunto' },
  },
]

/**
 * Each owner's snapshots from season 7's last episode on: the people the
 * page shows from each count.
 */
const STEPS: Record<string, { at: number; shown: string[] }[]> = {
  'arya-stark': [
    {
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
      at: 68,
      shown: [
        'sansa-stark',
        'bran-stark',
        'sandor-clegane',
        'gendry',
        'jon-snow',
      ],
    },
    {
      at: 69,
      shown: [
        'sansa-stark',
        'bran-stark',
        'sandor-clegane',
        'gendry',
        'jon-snow',
      ],
    },
    {
      at: 70,
      shown: [
        'night-king',
        'beric-dondarrion',
        'melisandre',
        'sansa-stark',
        'jon-snow',
      ],
    },
    {
      at: 71,
      shown: [
        'night-king',
        'beric-dondarrion',
        'gendry',
        'sansa-stark',
        'jon-snow',
      ],
    },
    {
      at: 72,
      shown: [
        'sandor-clegane',
        'gendry',
        'night-king',
        'sansa-stark',
        'jon-snow',
      ],
    },
  ],
  'brienne-of-tarth': [
    {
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
      at: 69,
      shown: [
        'jaime-lannister',
        'sandor-clegane',
        'podrick-payne',
        'sansa-stark',
        'arya-stark',
      ],
    },
    {
      at: 71,
      shown: [
        'jaime-lannister',
        'sandor-clegane',
        'podrick-payne',
        'sansa-stark',
        'arya-stark',
      ],
    },
    {
      at: 73,
      shown: [
        'jaime-lannister',
        'sandor-clegane',
        'podrick-payne',
        'sansa-stark',
        'arya-stark',
      ],
    },
  ],
  'daenerys-targaryen': [
    {
      at: 67,
      shown: [
        'jon-snow',
        'cersei-lannister',
        'tyrion-lannister',
        'jorah-mormont',
        'viserion',
      ],
    },
    {
      at: 68,
      shown: [
        'jon-snow',
        'cersei-lannister',
        'tyrion-lannister',
        'sansa-stark',
        'samwell-tarly',
      ],
    },
    {
      at: 69,
      shown: [
        'jon-snow',
        'cersei-lannister',
        'tyrion-lannister',
        'sansa-stark',
        'jaime-lannister',
      ],
    },
    {
      at: 70,
      shown: [
        'jon-snow',
        'cersei-lannister',
        'tyrion-lannister',
        'jorah-mormont',
        'viserion',
      ],
    },
    {
      at: 71,
      shown: [
        'jon-snow',
        'cersei-lannister',
        'tyrion-lannister',
        'rhaegal',
        'missandei',
      ],
    },
    {
      at: 72,
      shown: [
        'jon-snow',
        'cersei-lannister',
        'tyrion-lannister',
        'varys',
        'missandei',
      ],
    },
    {
      at: 73,
      shown: [
        'jon-snow',
        'cersei-lannister',
        'tyrion-lannister',
        'varys',
        'missandei',
      ],
    },
  ],
  'drogon': [
    { at: 71, shown: ['daenerys-targaryen', 'rhaegal', 'viserion'] },
    { at: 72, shown: ['daenerys-targaryen', 'rhaegal', 'viserion', 'varys'] },
  ],
  'grey-worm': [
    {
      at: 69,
      shown: [
        'tyrion-lannister',
        'euron-greyjoy',
        'missandei',
        'daenerys-targaryen',
        'daario-naharis',
      ],
    },
    {
      at: 71,
      shown: [
        'tyrion-lannister',
        'euron-greyjoy',
        'missandei',
        'daenerys-targaryen',
        'cersei-lannister',
      ],
    },
    {
      at: 72,
      shown: [
        'tyrion-lannister',
        'euron-greyjoy',
        'missandei',
        'daenerys-targaryen',
        'cersei-lannister',
      ],
    },
    {
      at: 73,
      shown: [
        'tyrion-lannister',
        'euron-greyjoy',
        'missandei',
        'daenerys-targaryen',
        'cersei-lannister',
      ],
    },
  ],
  'jaime-lannister': [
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
    {
      at: 68,
      shown: [
        'cersei-lannister',
        'bran-stark',
        'tyrion-lannister',
        'brienne-of-tarth',
        'euron-greyjoy',
      ],
    },
    {
      at: 69,
      shown: [
        'cersei-lannister',
        'daenerys-targaryen',
        'brienne-of-tarth',
        'bran-stark',
        'tyrion-lannister',
      ],
    },
    {
      at: 71,
      shown: [
        'cersei-lannister',
        'daenerys-targaryen',
        'brienne-of-tarth',
        'bran-stark',
        'tyrion-lannister',
      ],
    },
    {
      at: 72,
      shown: [
        'cersei-lannister',
        'tyrion-lannister',
        'brienne-of-tarth',
        'euron-greyjoy',
        'daenerys-targaryen',
      ],
    },
  ],
  'jon-snow': [
    {
      at: 67,
      shown: [
        'daenerys-targaryen',
        'cersei-lannister',
        'tyrion-lannister',
        'lyanna-stark',
        'rhaegar-targaryen',
      ],
    },
    {
      at: 68,
      shown: [
        'samwell-tarly',
        'arya-stark',
        'daenerys-targaryen',
        'tyrion-lannister',
        'lyanna-stark',
      ],
    },
    {
      at: 69,
      shown: [
        'samwell-tarly',
        'arya-stark',
        'daenerys-targaryen',
        'tyrion-lannister',
        'lyanna-stark',
      ],
    },
    {
      at: 71,
      shown: [
        'samwell-tarly',
        'arya-stark',
        'daenerys-targaryen',
        'tyrion-lannister',
        'lyanna-stark',
      ],
    },
    {
      at: 72,
      shown: [
        'samwell-tarly',
        'arya-stark',
        'daenerys-targaryen',
        'tyrion-lannister',
        'varys',
      ],
    },
    {
      at: 73,
      shown: [
        'samwell-tarly',
        'arya-stark',
        'daenerys-targaryen',
        'cersei-lannister',
        'varys',
      ],
    },
  ],
  'missandei': [
    {
      at: 68,
      shown: [
        'grey-worm',
        'jon-snow',
        'davos-seaworth',
        'daenerys-targaryen',
        'tyrion-lannister',
      ],
    },
    {
      at: 69,
      shown: [
        'grey-worm',
        'jon-snow',
        'davos-seaworth',
        'daenerys-targaryen',
        'tyrion-lannister',
      ],
    },
    {
      at: 71,
      shown: [
        'grey-worm',
        'cersei-lannister',
        'davos-seaworth',
        'daenerys-targaryen',
        'tyrion-lannister',
      ],
    },
  ],
  'rhaegal': [
    {
      at: 71,
      shown: [
        'daenerys-targaryen',
        'euron-greyjoy',
        'drogon',
        'tyrion-lannister',
        'viserion',
      ],
    },
  ],
  'sansa-stark': [
    {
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
      at: 68,
      shown: [
        'daenerys-targaryen',
        'tyrion-lannister',
        'arya-stark',
        'jon-snow',
        'brienne-of-tarth',
      ],
    },
    {
      at: 69,
      shown: [
        'daenerys-targaryen',
        'theon-greyjoy',
        'jaime-lannister',
        'jon-snow',
        'brienne-of-tarth',
      ],
    },
    {
      at: 70,
      shown: [
        'arya-stark',
        'tyrion-lannister',
        'daenerys-targaryen',
        'jon-snow',
        'brienne-of-tarth',
      ],
    },
    {
      at: 71,
      shown: [
        'arya-stark',
        'theon-greyjoy',
        'daenerys-targaryen',
        'jon-snow',
        'brienne-of-tarth',
      ],
    },
    {
      at: 73,
      shown: [
        'arya-stark',
        'theon-greyjoy',
        'daenerys-targaryen',
        'jon-snow',
        'brienne-of-tarth',
      ],
    },
  ],
  'tyrion-lannister': [
    {
      at: 67,
      shown: [
        'cersei-lannister',
        'jaime-lannister',
        'daenerys-targaryen',
        'jon-snow',
        'varys',
      ],
    },
    {
      at: 68,
      shown: [
        'cersei-lannister',
        'jaime-lannister',
        'daenerys-targaryen',
        'jon-snow',
        'varys',
      ],
    },
    {
      at: 71,
      shown: [
        'cersei-lannister',
        'jaime-lannister',
        'daenerys-targaryen',
        'jon-snow',
        'varys',
      ],
    },
    {
      at: 72,
      shown: [
        'cersei-lannister',
        'jaime-lannister',
        'daenerys-targaryen',
        'jon-snow',
        'varys',
      ],
    },
    {
      at: 73,
      shown: [
        'cersei-lannister',
        'jaime-lannister',
        'daenerys-targaryen',
        'jon-snow',
        'varys',
      ],
    },
  ],
  'varys': [
    {
      at: 71,
      shown: [
        'tyrion-lannister',
        'daenerys-targaryen',
        'melisandre',
        'ellaria-sand',
        'illyrio-mopatis',
      ],
    },
    {
      at: 72,
      shown: [
        'daenerys-targaryen',
        'tyrion-lannister',
        'jon-snow',
        'martha',
        'melisandre',
      ],
    },
  ],
}

/**
 * A card carried unchanged from the count that opens it through a later one:
 * to the count before the snapshot that drops or rewrites it, or the show's
 * end. Every card on these pages that reaches 71 is listed from its own
 * first count.
 */
const CARRIED: {
  from: number
  owner: string
  person: string
  through: number
}[] = [
  { owner: 'arya-stark', person: 'beric-dondarrion', from: 70, through: 71 },
  { owner: 'arya-stark', person: 'night-king', from: 70, through: 73 },
  { owner: 'arya-stark', person: 'sansa-stark', from: 70, through: 73 },
  { owner: 'arya-stark', person: 'gendry', from: 71, through: 73 },
  { owner: 'arya-stark', person: 'jon-snow', from: 71, through: 73 },
  { owner: 'arya-stark', person: 'sandor-clegane', from: 72, through: 73 },
  { owner: 'brienne-of-tarth', person: 'arya-stark', from: 64, through: 73 },
  { owner: 'brienne-of-tarth', person: 'sansa-stark', from: 66, through: 72 },
  { owner: 'brienne-of-tarth', person: 'podrick-payne', from: 67, through: 72 },
  {
    owner: 'brienne-of-tarth',
    person: 'sandor-clegane',
    from: 67,
    through: 73,
  },
  {
    owner: 'brienne-of-tarth',
    person: 'jaime-lannister',
    from: 71,
    through: 73,
  },
  { owner: 'brienne-of-tarth', person: 'podrick-payne', from: 73, through: 73 },
  { owner: 'brienne-of-tarth', person: 'sansa-stark', from: 73, through: 73 },
  {
    owner: 'daenerys-targaryen',
    person: 'tyrion-lannister',
    from: 67,
    through: 71,
  },
  { owner: 'daenerys-targaryen', person: 'jon-snow', from: 71, through: 71 },
  {
    owner: 'daenerys-targaryen',
    person: 'cersei-lannister',
    from: 71,
    through: 71,
  },
  { owner: 'daenerys-targaryen', person: 'rhaegal', from: 71, through: 71 },
  { owner: 'daenerys-targaryen', person: 'missandei', from: 71, through: 73 },
  {
    owner: 'daenerys-targaryen',
    person: 'tyrion-lannister',
    from: 72,
    through: 72,
  },
  { owner: 'daenerys-targaryen', person: 'jon-snow', from: 72, through: 73 },
  {
    owner: 'daenerys-targaryen',
    person: 'cersei-lannister',
    from: 72,
    through: 73,
  },
  { owner: 'daenerys-targaryen', person: 'varys', from: 72, through: 73 },
  {
    owner: 'daenerys-targaryen',
    person: 'tyrion-lannister',
    from: 73,
    through: 73,
  },
  { owner: 'drogon', person: 'viserion', from: 59, through: 73 },
  { owner: 'drogon', person: 'daenerys-targaryen', from: 60, through: 71 },
  { owner: 'drogon', person: 'rhaegal', from: 71, through: 73 },
  { owner: 'drogon', person: 'daenerys-targaryen', from: 72, through: 73 },
  { owner: 'drogon', person: 'varys', from: 72, through: 73 },
  { owner: 'grey-worm', person: 'daenerys-targaryen', from: 62, through: 71 },
  { owner: 'grey-worm', person: 'tyrion-lannister', from: 63, through: 72 },
  { owner: 'grey-worm', person: 'euron-greyjoy', from: 71, through: 71 },
  { owner: 'grey-worm', person: 'euron-greyjoy', from: 72, through: 73 },
  { owner: 'grey-worm', person: 'missandei', from: 71, through: 73 },
  { owner: 'grey-worm', person: 'cersei-lannister', from: 71, through: 71 },
  { owner: 'grey-worm', person: 'cersei-lannister', from: 72, through: 73 },
  { owner: 'grey-worm', person: 'daenerys-targaryen', from: 72, through: 72 },
  { owner: 'grey-worm', person: 'tyrion-lannister', from: 73, through: 73 },
  { owner: 'grey-worm', person: 'daenerys-targaryen', from: 73, through: 73 },
  {
    owner: 'jaime-lannister',
    person: 'cersei-lannister',
    from: 67,
    through: 71,
  },
  { owner: 'jaime-lannister', person: 'bran-stark', from: 69, through: 71 },
  {
    owner: 'jaime-lannister',
    person: 'tyrion-lannister',
    from: 69,
    through: 71,
  },
  {
    owner: 'jaime-lannister',
    person: 'daenerys-targaryen',
    from: 69,
    through: 73,
  },
  {
    owner: 'jaime-lannister',
    person: 'brienne-of-tarth',
    from: 71,
    through: 73,
  },
  {
    owner: 'jaime-lannister',
    person: 'cersei-lannister',
    from: 72,
    through: 73,
  },
  {
    owner: 'jaime-lannister',
    person: 'tyrion-lannister',
    from: 72,
    through: 73,
  },
  { owner: 'jaime-lannister', person: 'euron-greyjoy', from: 72, through: 73 },
  { owner: 'jon-snow', person: 'tyrion-lannister', from: 67, through: 70 },
  { owner: 'jon-snow', person: 'samwell-tarly', from: 68, through: 73 },
  { owner: 'jon-snow', person: 'arya-stark', from: 68, through: 73 },
  { owner: 'jon-snow', person: 'lyanna-stark', from: 69, through: 71 },
  { owner: 'jon-snow', person: 'daenerys-targaryen', from: 71, through: 71 },
  { owner: 'jon-snow', person: 'daenerys-targaryen', from: 72, through: 72 },
  { owner: 'jon-snow', person: 'tyrion-lannister', from: 71, through: 71 },
  { owner: 'jon-snow', person: 'tyrion-lannister', from: 72, through: 72 },
  { owner: 'jon-snow', person: 'varys', from: 72, through: 73 },
  { owner: 'jon-snow', person: 'daenerys-targaryen', from: 73, through: 73 },
  { owner: 'missandei', person: 'grey-worm', from: 71, through: 73 },
  { owner: 'missandei', person: 'cersei-lannister', from: 71, through: 73 },
  { owner: 'missandei', person: 'davos-seaworth', from: 71, through: 73 },
  { owner: 'missandei', person: 'daenerys-targaryen', from: 71, through: 73 },
  { owner: 'missandei', person: 'tyrion-lannister', from: 71, through: 73 },
  { owner: 'rhaegal', person: 'tyrion-lannister', from: 52, through: 73 },
  { owner: 'rhaegal', person: 'viserion', from: 52, through: 73 },
  { owner: 'rhaegal', person: 'drogon', from: 59, through: 73 },
  { owner: 'rhaegal', person: 'daenerys-targaryen', from: 71, through: 73 },
  { owner: 'rhaegal', person: 'euron-greyjoy', from: 71, through: 73 },
  { owner: 'sansa-stark', person: 'brienne-of-tarth', from: 66, through: 72 },
  { owner: 'sansa-stark', person: 'daenerys-targaryen', from: 69, through: 72 },
  { owner: 'sansa-stark', person: 'arya-stark', from: 70, through: 73 },
  { owner: 'sansa-stark', person: 'theon-greyjoy', from: 71, through: 73 },
  { owner: 'sansa-stark', person: 'jon-snow', from: 71, through: 73 },
  { owner: 'sansa-stark', person: 'daenerys-targaryen', from: 73, through: 73 },
  { owner: 'sansa-stark', person: 'brienne-of-tarth', from: 73, through: 73 },
  {
    owner: 'tyrion-lannister',
    person: 'jaime-lannister',
    from: 67,
    through: 71,
  },
  { owner: 'tyrion-lannister', person: 'jon-snow', from: 68, through: 73 },
  {
    owner: 'tyrion-lannister',
    person: 'cersei-lannister',
    from: 71,
    through: 71,
  },
  {
    owner: 'tyrion-lannister',
    person: 'daenerys-targaryen',
    from: 71,
    through: 71,
  },
  { owner: 'tyrion-lannister', person: 'varys', from: 71, through: 71 },
  {
    owner: 'tyrion-lannister',
    person: 'daenerys-targaryen',
    from: 72,
    through: 72,
  },
  {
    owner: 'tyrion-lannister',
    person: 'cersei-lannister',
    from: 72,
    through: 73,
  },
  {
    owner: 'tyrion-lannister',
    person: 'jaime-lannister',
    from: 72,
    through: 73,
  },
  { owner: 'tyrion-lannister', person: 'varys', from: 72, through: 73 },
  {
    owner: 'tyrion-lannister',
    person: 'daenerys-targaryen',
    from: 73,
    through: 73,
  },
  { owner: 'varys', person: 'ellaria-sand', from: 63, through: 71 },
  { owner: 'varys', person: 'illyrio-mopatis', from: 63, through: 71 },
  { owner: 'varys', person: 'melisandre', from: 63, through: 73 },
  { owner: 'varys', person: 'tyrion-lannister', from: 71, through: 71 },
  { owner: 'varys', person: 'daenerys-targaryen', from: 71, through: 71 },
  { owner: 'varys', person: 'daenerys-targaryen', from: 72, through: 73 },
  { owner: 'varys', person: 'tyrion-lannister', from: 72, through: 73 },
  { owner: 'varys', person: 'jon-snow', from: 72, through: 73 },
  { owner: 'varys', person: 'martha', from: 72, through: 73 },
]

/**
 * Each owner's book page at the books' end, which season 8 leaves as it was:
 * the cards of A Dance with Dragons and earlier.
 */
const BOOK_PAGES: Record<string, string[]> = {
  'arya-stark': ['waif', 'brusco', 'dareon', 'jaqen-hghar', 'catelyn-stark'],
  'brienne-of-tarth': [
    'jaime-lannister',
    'catelyn-stark',
    'podrick-payne',
    'hyle-hunt',
    'gendry',
  ],
  'daenerys-targaryen': [
    'drogon',
    'quaithe',
    'hizdahr-zo-loraq',
    'daario-naharis',
    'barristan-selmy',
  ],
  'drogon': [
    'daenerys-targaryen',
    'rhaegal',
    'viserion',
    'grazdan-mo-eraz',
    'kraznys-mo-nakloz',
  ],
  'grey-worm': [
    'daenerys-targaryen',
    'barristan-selmy',
    'daario-naharis',
    'jorah-mormont',
  ],
  'jaime-lannister': [
    'brienne-of-tarth',
    'edmure-tully',
    'brynden-tully',
    'jeyne-westerling',
    'cersei-lannister',
  ],
  'jon-snow': [
    'ramsay-snow',
    'tormund',
    'bowen-marsh',
    'wun-weg-wun-dar-wun',
    'melisandre',
  ],
  'missandei': [
    'barristan-selmy',
    'quentyn-martell',
    'daenerys-targaryen',
    'mero',
    'kraznys-mo-nakloz',
  ],
  'rhaegal': ['daenerys-targaryen', 'quentyn-martell', 'viserion', 'drogon'],
  'sansa-stark': [
    'petyr-baelish',
    'robin-arryn',
    'mya-stone',
    'lothor-brune',
    'jon-snow',
  ],
  'tyrion-lannister': [
    'ben-plumm',
    'jorah-mormont',
    'yezzan-zo-qaggaz',
    'daenerys-targaryen',
    'cersei-lannister',
  ],
  'varys': [
    'kevan-lannister',
    'pycelle',
    'young-griff',
    'cersei-lannister',
    'tyrion-lannister',
  ],
}

/** The show's last episode, and the books' last site chapter. */
const SHOW_END = 73
const BOOKS_END = 344

/** The most cards a page shows. */
const PAGE_CAP = 5

/** Ids in alphabetical order. */
function byId(a: string, b: string): number {
  return a.localeCompare(b)
}

const { archive } = loadedSeries('game-of-thrones')

/** An owner's show snapshots from season 7's last episode on, as episodes. */
function lateSteps(owner: string): number[] {
  const entity = archive.getCharacter(owner)
  if (entity === undefined) {
    throw new Error(`${owner} is not a character`)
  }

  return archive
    .datedOf(entity, 'relationships')
    .filter((entry) => toldIn(entry, 'episode'))
    .map(({ episode }) => episode)
    .filter((episode) => episode >= 67)
}

/** A card's type and words at an episode, as one text. */
function cardAt(pair: [string, string], count: number, locale: Locale): string {
  const type = typeOn(pair, ['episode', count], locale) ?? ''

  return `${type} · ${cardOn(pair, ['episode', count], locale) ?? ''}`
}

const OWNERS = Object.entries(STEPS).map(([owner, steps]) => ({ owner, steps }))

describe.each(LOCALES)(
  'Game of Thrones eighth-stage road south, returning characters, in %s',
  (locale) => {
    checkPins(PINS, locale)

    it.each(PINS)(
      'types $owner’s card on $person at $unit $at',
      ({ owner, person, unit, at, type }) => {
        expect(typeOn([owner, person], [unit, at], locale)).toBe(type[locale])
      },
    )

    it.each(RETYPED)(
      'retypes $owner’s card on $person at episode $at, words unchanged',
      ({ owner, person, at, type }) => {
        expect(typeOn([owner, person], ['episode', at], locale)).toBe(
          type[locale],
        )
        expect(typeOn([owner, person], ['episode', at - 1], locale)).not.toBe(
          type[locale],
        )
        expect(cardOn([owner, person], ['episode', at], locale)).toBe(
          cardOn([owner, person], ['episode', at - 1], locale),
        )
      },
    )

    it.each(OWNERS)(
      'files $owner’s snapshots from episode 67 at the STEPS counts',
      ({ owner, steps }) => {
        expect(lateSteps(owner)).toStrictEqual(steps.map(({ at }) => at))
      },
    )

    it.each(CARRIED)(
      'carries $owner’s card on $person unchanged from episode $from to $through',
      ({ owner, person, from, through }) => {
        const opened = cardAt([owner, person], from, locale)

        expect(cardOn([owner, person], ['episode', from], locale)).toBeDefined()
        for (let count = from + 1; count <= through; count += 1) {
          expect(
            cardAt([owner, person], count, locale),
            `episode ${String(count)}`,
          ).toBe(opened)
        }
      },
    )

    it.each(CARRIED.filter(({ through }) => through < SHOW_END))(
      'changes or drops $owner’s card on $person after episode $through',
      ({ owner, person, from, through }) => {
        expect(cardAt([owner, person], through + 1, locale)).not.toBe(
          cardAt([owner, person], from, locale),
        )
      },
    )

    it.each(OWNERS)(
      'shows $owner’s cards from each snapshot to the next',
      ({ owner, steps }) => {
        for (const [index, { at, shown }] of steps.entries()) {
          const next = steps[index + 1]?.at ?? SHOW_END + 1

          expect(shown.length, `${owner} at ${String(at)}`).toBeLessThanOrEqual(
            PAGE_CAP,
          )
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
