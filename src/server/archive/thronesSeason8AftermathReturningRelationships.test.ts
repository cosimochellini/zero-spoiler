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

// The eighth stage's aftermath, its returning characters (#2658): the
// season-8 snapshots at "The Iron Throne" (73), the show's last episode, of
// the owners the episode ties in. Jon kills Daenerys and Drogon melts the
// throne; the Dragonpit council chooses Bran, who names Tyrion his Hand and
// grants the North its independence; Jon is sent to the Night's Watch and
// goes beyond the Wall with Tormund; Arya sails west; Grey Worm sails for
// Naath; Tyrion finds Jaime's and Cersei's bodies; Brienne finishes Jaime's
// entry in the White Book; and the small council meets, where Sam brings
// Ebrose's history. Every row is written from the scene, as the Game of
// Thrones Wiki's synopsis of the episode tells it. `order` is chapter 344,
// the books' last, which only orders a show entry. Daenerys dies at 73, and
// Cersei and Jaime at 72, so no card gives them a living title; Jon is no
// king, and nobody is called Aegon.
const PINS: (RelationshipPin & { type: Record<Locale, string> })[] = [
  {
    owner: 'daenerys-targaryen',
    person: 'jon-snow',
    type: {
      en: 'Lover and nephew who killed her',
      it: 'Amante e nipote che l’ha uccisa',
    },
    unit: 'episode',
    at: 73,
    order: 344,
    words: {
      en: 'stabbed her through the heart as they kissed',
      it: 'mentre si baciavano, l’ha pugnalata al cuore',
    },
  },
  {
    owner: 'daenerys-targaryen',
    person: 'tyrion-lannister',
    type: { en: 'Former Hand', it: 'Ex Primo Cavaliere' },
    unit: 'episode',
    at: 73,
    order: 344,
    words: {
      en: 'accused him of treason for freeing Jaime',
      it: 'lo ha accusato di tradimento per aver liberato Jaime',
    },
  },
  {
    owner: 'daenerys-targaryen',
    person: 'grey-worm',
    type: {
      en: 'Commander of the Unsullied',
      it: 'Comandante degli Immacolati',
    },
    unit: 'episode',
    at: 73,
    order: 344,
    words: {
      en: 'named him commander of all her forces and Master of War',
      it: 'comandante di tutte le sue forze e maestro della guerra',
    },
  },
  {
    owner: 'daenerys-targaryen',
    person: 'drogon',
    type: { en: 'Dragon', it: 'Drago' },
    unit: 'episode',
    at: 73,
    order: 344,
    words: {
      en: 'melted the Iron Throne with his fire',
      it: 'Drogon ha fuso il Trono di Spade',
    },
  },
  {
    owner: 'jon-snow',
    person: 'daenerys-targaryen',
    type: { en: 'Lover and aunt he killed', it: 'Amante e zia uccisa da lui' },
    unit: 'episode',
    at: 73,
    order: 344,
    words: {
      en: 'Jon begged her for mercy, and she refused',
      it: 'Jon l’ha supplicata di avere pietà, e Daenerys ha rifiutato',
    },
  },
  {
    owner: 'jon-snow',
    person: 'tyrion-lannister',
    type: { en: 'Friend', it: 'Amico' },
    unit: 'episode',
    at: 73,
    order: 344,
    words: {
      en: 'Jon would be sent to the Night’s Watch',
      it: 'Jon sarebbe stato mandato ai Guardiani della notte',
    },
  },
  {
    owner: 'jon-snow',
    person: 'arya-stark',
    type: { en: 'Cousin', it: 'Cugina' },
    unit: 'episode',
    at: 73,
    order: 344,
    words: {
      en: 'she was sailing west of Westeros',
      it: 'sarebbe salpata a ovest di Westeros',
    },
  },
  {
    owner: 'jon-snow',
    person: 'sansa-stark',
    type: { en: 'Cousin', it: 'Cugina' },
    unit: 'episode',
    at: 73,
    order: 344,
    words: {
      en: 'Sansa asked him to forgive her',
      it: 'Sansa gli ha chiesto perdono',
    },
  },
  {
    owner: 'jon-snow',
    person: 'tormund',
    type: { en: 'Friend', it: 'Amico' },
    unit: 'episode',
    at: 73,
    order: 344,
    words: {
      en: 'led the free folk out through the gate',
      it: 'il popolo libero fuori dal cancello',
    },
  },
  {
    owner: 'tyrion-lannister',
    person: 'daenerys-targaryen',
    type: { en: 'Queen he served', it: 'Regina che serviva' },
    unit: 'episode',
    at: 73,
    order: 344,
    words: {
      en: 'Tyrion urged Jon to stop Daenerys, and Jon killed her',
      it: 'Tyrion ha spinto Jon a fermare Daenerys, e Jon l’ha uccisa',
    },
  },
  {
    owner: 'tyrion-lannister',
    person: 'jon-snow',
    type: { en: 'Friend', it: 'Amico' },
    unit: 'episode',
    at: 73,
    order: 344,
    words: {
      en: 'Tyrion went to Jon’s cell to tell him',
      it: 'Tyrion è andato nella cella di Jon a dirglielo',
    },
  },
  {
    owner: 'tyrion-lannister',
    person: 'jaime-lannister',
    type: { en: 'Brother', it: 'Fratello' },
    unit: 'episode',
    at: 73,
    order: 344,
    words: {
      en: 'the bodies of Cersei and Jaime under the rubble',
      it: 'i corpi di Cersei e di Jaime',
    },
  },
  {
    owner: 'tyrion-lannister',
    person: 'bran-stark',
    type: {
      en: 'King he serves as Hand',
      it: 'Re che serve come Primo Cavaliere',
    },
    unit: 'episode',
    at: 73,
    order: 344,
    words: {
      en: 'Bran named Tyrion his Hand',
      it: 'Bran ha nominato Tyrion suo Primo Cavaliere',
    },
  },
  {
    owner: 'tyrion-lannister',
    person: 'ebrose',
    type: {
      en: 'Archmaester whose history leaves Tyrion out',
      it: 'Arcimaestro il cui libro non nomina Tyrion',
    },
    unit: 'episode',
    at: 73,
    order: 344,
    words: {
      en: 'Samwell said that Tyrion was not in it',
      it: 'nel libro Tyrion non era nominato',
    },
  },
  {
    owner: 'sansa-stark',
    person: 'bran-stark',
    type: {
      en: 'Brother, King of the Six Kingdoms',
      it: 'Fratello, re dei Sei Regni',
    },
    unit: 'episode',
    at: 73,
    order: 344,
    words: {
      en: 'the North would be an independent kingdom again',
      it: 'il Nord sarebbe tornato un regno indipendente',
    },
  },
  {
    owner: 'sansa-stark',
    person: 'jon-snow',
    type: { en: 'Cousin', it: 'Cugino' },
    unit: 'episode',
    at: 73,
    order: 344,
    words: {
      en: 'thousands of Northmen would not let Jon be harmed',
      it: 'migliaia di uomini del Nord',
    },
  },
  {
    owner: 'sansa-stark',
    person: 'arya-stark',
    type: { en: 'Sister', it: 'Sorella' },
    unit: 'episode',
    at: 73,
    order: 344,
    words: {
      en: 'Arya threatened Yara Greyjoy, who demanded Jon’s death',
      it: 'Arya ha minacciato Yara Greyjoy, che chiedeva la morte di Jon',
    },
  },
  {
    owner: 'arya-stark',
    person: 'jon-snow',
    type: { en: 'Cousin', it: 'Cugino' },
    unit: 'episode',
    at: 73,
    order: 344,
    words: {
      en: 'threatened to cut Yara Greyjoy’s throat',
      it: 'minacciato di tagliare la gola a Yara Greyjoy',
    },
  },
  {
    owner: 'arya-stark',
    person: 'sansa-stark',
    type: { en: 'Sister', it: 'Sorella' },
    unit: 'episode',
    at: 73,
    order: 344,
    words: {
      en: 'was crowned Queen in the North at Winterfell',
      it: 'è stata incoronata Regina del Nord a Grande Inverno',
    },
  },
  {
    owner: 'bran-stark',
    person: 'tyrion-lannister',
    type: { en: 'Hand', it: 'Primo Cavaliere' },
    unit: 'episode',
    at: 73,
    order: 344,
    words: {
      en: 'though Tyrion did not want the office',
      it: 'anche se Tyrion non voleva la carica',
    },
  },
  {
    owner: 'bran-stark',
    person: 'sansa-stark',
    type: { en: 'Sister', it: 'Sorella' },
    unit: 'episode',
    at: 73,
    order: 344,
    words: {
      en: 'the North would be an independent kingdom again',
      it: 'il Nord sarebbe tornato un regno indipendente',
    },
  },
  {
    owner: 'bran-stark',
    person: 'jon-snow',
    type: { en: 'Cousin', it: 'Cugino' },
    unit: 'episode',
    at: 73,
    order: 344,
    words: {
      en: 'a compromise that pleased neither the Starks nor the Unsullied',
      it: 'non ha accontentato né gli Stark né gli Immacolati',
    },
  },
  {
    owner: 'bronn',
    person: 'tyrion-lannister',
    type: { en: 'Old friend', it: 'Vecchio amico' },
    unit: 'episode',
    at: 73,
    order: 344,
    words: {
      en: 'Tyrion talked of sewers and Bronn of brothels',
      it: 'Tyrion ha parlato di fogne e Bronn di bordelli',
    },
  },
  {
    owner: 'podrick-payne',
    person: 'brienne-of-tarth',
    type: { en: 'Lady he squired for', it: 'Lady di cui era scudiero' },
    unit: 'episode',
    at: 73,
    order: 344,
    words: {
      en: 'Brienne is Lady Commander of King Bran’s Kingsguard',
      it: 'Brienne è Lady Comandante della Guardia reale di re Bran',
    },
  },
  {
    owner: 'podrick-payne',
    person: 'bran-stark',
    type: { en: 'King he guards', it: 'Re che protegge' },
    unit: 'episode',
    at: 73,
    order: 344,
    words: {
      en: 'he would look for Drogon himself',
      it: 'avrebbe cercato Drogon di persona',
    },
  },
  {
    owner: 'samwell-tarly',
    person: 'ebrose',
    type: {
      en: 'Archmaester he worked under',
      it: 'Arcimaestro per cui ha lavorato',
    },
    unit: 'episode',
    at: 73,
    order: 344,
    words: {
      en: 'Sam brought Ebrose’s history',
      it: 'Sam ha portato al concilio ristretto la storia di Ebrose',
    },
  },
  {
    owner: 'samwell-tarly',
    person: 'bran-stark',
    type: { en: 'King he serves', it: 'Re che serve' },
    unit: 'episode',
    at: 73,
    order: 344,
    words: {
      en: 'the first to say aye to Bran',
      it: 'il primo ad approvare Bran come re',
    },
  },
  {
    owner: 'edmure-tully',
    person: 'sansa-stark',
    type: { en: 'Niece', it: 'Nipote' },
    unit: 'episode',
    at: 73,
    order: 344,
    words: {
      en: 'Sansa asked him to sit down',
      it: 'Sansa gli ha chiesto di sedersi',
    },
  },
  {
    owner: 'ghost-direwolf',
    person: 'jon-snow',
    type: { en: 'Master', it: 'Padrone' },
    unit: 'episode',
    at: 73,
    order: 344,
    words: { en: 'scarred and missing an ear', it: 'senza un orecchio' },
  },
  {
    owner: 'drogon',
    person: 'daenerys-targaryen',
    type: { en: 'Mother', it: 'Madre' },
    unit: 'episode',
    at: 73,
    order: 344,
    words: {
      en: 'Drogon tried to wake her',
      it: 'Drogon ha cercato di svegliarla',
    },
  },
  {
    owner: 'drogon',
    person: 'jon-snow',
    type: { en: 'Man he spared', it: 'Uomo risparmiato da lui' },
    unit: 'episode',
    at: 73,
    order: 344,
    words: {
      en: 'Drogon roared at Jon but did not burn him',
      it: 'Drogon ha ruggito contro Jon ma non lo ha bruciato',
    },
  },
  {
    owner: 'brienne-of-tarth',
    person: 'jaime-lannister',
    type: { en: 'Late lover', it: 'Amante defunto' },
    unit: 'episode',
    at: 73,
    order: 344,
    words: {
      en: 'Jaime had died protecting his queen',
      it: 'Jaime era morto proteggendo la sua regina',
    },
  },
  {
    owner: 'brienne-of-tarth',
    person: 'bran-stark',
    type: { en: 'King she guards', it: 'Re che protegge' },
    unit: 'episode',
    at: 73,
    order: 344,
    words: {
      en: 'the first Lady Commander of King Bran’s Kingsguard',
      it: 'la prima Lady Comandante della Guardia reale di re Bran',
    },
  },
  {
    owner: 'brienne-of-tarth',
    person: 'podrick-payne',
    type: {
      en: 'Knight of the Kingsguard',
      it: 'Cavaliere della Guardia reale',
    },
    unit: 'episode',
    at: 73,
    order: 344,
    words: {
      en: 'Now he is a knight of King Bran’s Kingsguard',
      it: 'Ora Podrick è cavaliere della Guardia reale di re Bran',
    },
  },
  {
    owner: 'davos-seaworth',
    person: 'jon-snow',
    type: { en: 'Former King in the North', it: 'Ex Re del Nord' },
    unit: 'episode',
    at: 73,
    order: 344,
    words: {
      en: 'Davos urged Grey Worm to find a better way than war',
      it: 'trovare una strada migliore della guerra',
    },
  },
  {
    owner: 'davos-seaworth',
    person: 'tyrion-lannister',
    type: { en: 'Hand of the King', it: 'Primo Cavaliere del re' },
    unit: 'episode',
    at: 73,
    order: 344,
    words: {
      en: 'charged Davos, the master of ships, with rebuilding the fleet',
      it: 'la ricostruzione della flotta, e Davos ha chiesto i fondi',
    },
  },
  {
    owner: 'asha-greyjoy',
    person: 'daenerys-targaryen',
    type: { en: 'Late ally', it: 'Alleata defunta' },
    unit: 'episode',
    at: 73,
    order: 344,
    words: {
      en: 'demanded that the Unsullied be allowed to execute Jon',
      it: 'gli Immacolati potessero giustiziare Jon',
    },
  },
  {
    owner: 'grey-worm',
    person: 'daenerys-targaryen',
    type: { en: 'Queen he served', it: 'Regina che serviva' },
    unit: 'episode',
    at: 73,
    order: 344,
    words: {
      en: 'Grey Worm demanded justice for her at the Dragonpit',
      it: 'Verme Grigio ha chiesto giustizia per lei',
    },
  },
  {
    owner: 'grey-worm',
    person: 'jon-snow',
    type: {
      en: 'Man who killed his queen',
      it: 'Uomo che ha ucciso la sua regina',
    },
    unit: 'episode',
    at: 73,
    order: 344,
    words: {
      en: 'before Grey Worm sailed for Naath',
      it: 'prima che Verme Grigio salpasse per Naath',
    },
  },
  {
    owner: 'grey-worm',
    person: 'tyrion-lannister',
    type: {
      en: 'Former Hand of the Queen',
      it: 'Ex Primo Cavaliere della regina',
    },
    unit: 'episode',
    at: 73,
    order: 344,
    words: {
      en: 'Grey Worm objected that Tyrion was a criminal',
      it: 'Verme Grigio ha obiettato che Tyrion era un criminale',
    },
  },
  {
    owner: 'grey-worm',
    person: 'missandei',
    type: { en: 'Late beloved', it: 'Amata defunta' },
    unit: 'episode',
    at: 73,
    order: 344,
    words: {
      en: 'to protect Missandei’s people',
      it: 'per proteggere il popolo di Missandei',
    },
  },
  {
    owner: 'tormund',
    person: 'jon-snow',
    type: { en: 'Friend', it: 'Amico' },
    unit: 'episode',
    at: 73,
    order: 344,
    words: {
      en: 'Jon and Tormund led the free folk',
      it: 'Jon e Tormund hanno guidato insieme il popolo libero',
    },
  },
]

/**
 * Each owner's snapshots from season 7's last episode on: the people the
 * page shows from each count. An owner with no snapshot at 67 starts at its
 * first season-8 one; its page before that is held by
 * the `keeps … page as it was at 67` check.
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
    {
      at: 73,
      shown: [
        'jon-snow',
        'sansa-stark',
        'sandor-clegane',
        'gendry',
        'night-king',
      ],
    },
  ],
  'asha-greyjoy': [
    {
      at: 68,
      shown: [
        'euron-greyjoy',
        'cersei-lannister',
        'ellaria-sand',
        'theon-greyjoy',
        'daenerys-targaryen',
      ],
    },
    {
      at: 72,
      shown: [
        'euron-greyjoy',
        'cersei-lannister',
        'ellaria-sand',
        'theon-greyjoy',
        'daenerys-targaryen',
      ],
    },
    {
      at: 73,
      shown: [
        'euron-greyjoy',
        'cersei-lannister',
        'ellaria-sand',
        'theon-greyjoy',
        'daenerys-targaryen',
      ],
    },
  ],
  'bran-stark': [
    {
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
      at: 68,
      shown: [
        'jaime-lannister',
        'samwell-tarly',
        'lyanna-stark',
        'rhaegar-targaryen',
        'jon-snow',
      ],
    },
    {
      at: 69,
      shown: [
        'jaime-lannister',
        'theon-greyjoy',
        'samwell-tarly',
        'lyanna-stark',
        'jon-snow',
      ],
    },
    {
      at: 70,
      shown: [
        'theon-greyjoy',
        'night-king',
        'arya-stark',
        'jon-snow',
        'samwell-tarly',
      ],
    },
    {
      at: 73,
      shown: [
        'tyrion-lannister',
        'sansa-stark',
        'jon-snow',
        'arya-stark',
        'night-king',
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
        'bran-stark',
        'podrick-payne',
        'sansa-stark',
        'sandor-clegane',
      ],
    },
  ],
  'bronn': [
    {
      at: 67,
      shown: [
        'jaime-lannister',
        'tyrion-lannister',
        'podrick-payne',
        'daenerys-targaryen',
      ],
    },
    {
      at: 68,
      shown: [
        'jaime-lannister',
        'tyrion-lannister',
        'podrick-payne',
        'daenerys-targaryen',
        'qyburn',
      ],
    },
    {
      at: 71,
      shown: [
        'jaime-lannister',
        'tyrion-lannister',
        'podrick-payne',
        'daenerys-targaryen',
        'qyburn',
      ],
    },
    {
      at: 73,
      shown: [
        'jaime-lannister',
        'tyrion-lannister',
        'podrick-payne',
        'daenerys-targaryen',
        'qyburn',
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
        'tyrion-lannister',
        'grey-worm',
        'drogon',
        'missandei',
      ],
    },
  ],
  'davos-seaworth': [
    {
      at: 68,
      shown: [
        'gendry',
        'jon-snow',
        'tyrion-lannister',
        'missandei',
        'melisandre',
      ],
    },
    {
      at: 70,
      shown: [
        'gendry',
        'jon-snow',
        'tyrion-lannister',
        'missandei',
        'melisandre',
      ],
    },
    {
      at: 71,
      shown: [
        'gendry',
        'jon-snow',
        'tyrion-lannister',
        'missandei',
        'melisandre',
      ],
    },
    {
      at: 73,
      shown: [
        'gendry',
        'jon-snow',
        'tyrion-lannister',
        'missandei',
        'melisandre',
      ],
    },
  ],
  'drogon': [
    { at: 71, shown: ['daenerys-targaryen', 'rhaegal', 'viserion'] },
    { at: 72, shown: ['daenerys-targaryen', 'rhaegal', 'viserion', 'varys'] },
    {
      at: 73,
      shown: ['daenerys-targaryen', 'jon-snow', 'rhaegal', 'viserion', 'varys'],
    },
  ],
  'edmure-tully': [
    {
      at: 73,
      shown: [
        'sansa-stark',
        'jaime-lannister',
        'brynden-tully',
        'roslin-frey',
        'catelyn-stark',
      ],
    },
  ],
  'ghost-direwolf': [{ at: 73, shown: ['jon-snow', 'samwell-tarly', 'rast'] }],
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
        'daenerys-targaryen',
        'jon-snow',
        'tyrion-lannister',
        'missandei',
        'cersei-lannister',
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
        'daenerys-targaryen',
        'tyrion-lannister',
        'arya-stark',
        'sansa-stark',
        'tormund',
      ],
    },
  ],
  'podrick-payne': [
    {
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
      at: 68,
      shown: [
        'brienne-of-tarth',
        'bronn',
        'tyrion-lannister',
        'sansa-stark',
        'tormund',
      ],
    },
    {
      at: 69,
      shown: [
        'brienne-of-tarth',
        'bronn',
        'tyrion-lannister',
        'sansa-stark',
        'tormund',
      ],
    },
    {
      at: 73,
      shown: [
        'brienne-of-tarth',
        'bran-stark',
        'bronn',
        'tyrion-lannister',
        'sansa-stark',
      ],
    },
  ],
  'samwell-tarly': [
    {
      at: 67,
      shown: [
        'bran-stark',
        'jon-snow',
        'gilly',
        'jorah-mormont',
        'randyll-tarly',
      ],
    },
    {
      at: 68,
      shown: [
        'bran-stark',
        'jon-snow',
        'gilly',
        'jorah-mormont',
        'randyll-tarly',
      ],
    },
    {
      at: 69,
      shown: [
        'bran-stark',
        'jon-snow',
        'gilly',
        'jorah-mormont',
        'randyll-tarly',
      ],
    },
    {
      at: 70,
      shown: [
        'eddison-tollett',
        'jorah-mormont',
        'jon-snow',
        'gilly',
        'randyll-tarly',
      ],
    },
    {
      at: 73,
      shown: ['ebrose', 'bran-stark', 'jon-snow', 'gilly', 'jorah-mormont'],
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
        'bran-stark',
        'jon-snow',
        'arya-stark',
        'daenerys-targaryen',
        'theon-greyjoy',
      ],
    },
  ],
  'tormund': [
    {
      at: 67,
      shown: [
        'beric-dondarrion',
        'night-king',
        'sandor-clegane',
        'jon-snow',
        'brienne-of-tarth',
      ],
    },
    {
      at: 68,
      shown: [
        'beric-dondarrion',
        'night-king',
        'sandor-clegane',
        'jon-snow',
        'brienne-of-tarth',
      ],
    },
    {
      at: 70,
      shown: [
        'beric-dondarrion',
        'night-king',
        'sandor-clegane',
        'jon-snow',
        'brienne-of-tarth',
      ],
    },
    {
      at: 73,
      shown: [
        'jon-snow',
        'beric-dondarrion',
        'night-king',
        'sandor-clegane',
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
        'daenerys-targaryen',
        'jon-snow',
        'jaime-lannister',
        'bran-stark',
        'ebrose',
      ],
    },
  ],
}

/**
 * A card carried unchanged from the count that opens it through the show's
 * end. Every card on these pages at 73 is listed from its own first count.
 */
const CARRIED: {
  from: number
  owner: string
  person: string
  through: number
}[] = [
  { owner: 'arya-stark', person: 'night-king', from: 70, through: 73 },
  { owner: 'arya-stark', person: 'gendry', from: 71, through: 73 },
  { owner: 'arya-stark', person: 'sandor-clegane', from: 72, through: 73 },
  { owner: 'arya-stark', person: 'jon-snow', from: 73, through: 73 },
  { owner: 'arya-stark', person: 'sansa-stark', from: 73, through: 73 },
  { owner: 'asha-greyjoy', person: 'theon-greyjoy', from: 62, through: 73 },
  { owner: 'asha-greyjoy', person: 'euron-greyjoy', from: 63, through: 73 },
  { owner: 'asha-greyjoy', person: 'ellaria-sand', from: 68, through: 73 },
  { owner: 'asha-greyjoy', person: 'cersei-lannister', from: 72, through: 73 },
  {
    owner: 'asha-greyjoy',
    person: 'daenerys-targaryen',
    from: 73,
    through: 73,
  },
  { owner: 'bran-stark', person: 'arya-stark', from: 70, through: 73 },
  { owner: 'bran-stark', person: 'night-king', from: 70, through: 73 },
  { owner: 'bran-stark', person: 'jon-snow', from: 73, through: 73 },
  { owner: 'bran-stark', person: 'sansa-stark', from: 73, through: 73 },
  { owner: 'bran-stark', person: 'tyrion-lannister', from: 73, through: 73 },
  {
    owner: 'brienne-of-tarth',
    person: 'sandor-clegane',
    from: 67,
    through: 73,
  },
  { owner: 'brienne-of-tarth', person: 'bran-stark', from: 73, through: 73 },
  {
    owner: 'brienne-of-tarth',
    person: 'jaime-lannister',
    from: 73,
    through: 73,
  },
  { owner: 'brienne-of-tarth', person: 'podrick-payne', from: 73, through: 73 },
  { owner: 'brienne-of-tarth', person: 'sansa-stark', from: 73, through: 73 },
  { owner: 'bronn', person: 'jaime-lannister', from: 67, through: 73 },
  { owner: 'bronn', person: 'qyburn', from: 68, through: 73 },
  { owner: 'bronn', person: 'daenerys-targaryen', from: 71, through: 73 },
  { owner: 'bronn', person: 'podrick-payne', from: 73, through: 73 },
  { owner: 'bronn', person: 'tyrion-lannister', from: 73, through: 73 },
  { owner: 'daenerys-targaryen', person: 'missandei', from: 71, through: 73 },
  { owner: 'daenerys-targaryen', person: 'drogon', from: 73, through: 73 },
  { owner: 'daenerys-targaryen', person: 'grey-worm', from: 73, through: 73 },
  { owner: 'daenerys-targaryen', person: 'jon-snow', from: 73, through: 73 },
  {
    owner: 'daenerys-targaryen',
    person: 'tyrion-lannister',
    from: 73,
    through: 73,
  },
  { owner: 'davos-seaworth', person: 'gendry', from: 66, through: 73 },
  { owner: 'davos-seaworth', person: 'melisandre', from: 70, through: 73 },
  { owner: 'davos-seaworth', person: 'missandei', from: 71, through: 73 },
  { owner: 'davos-seaworth', person: 'jon-snow', from: 73, through: 73 },
  {
    owner: 'davos-seaworth',
    person: 'tyrion-lannister',
    from: 73,
    through: 73,
  },
  { owner: 'drogon', person: 'viserion', from: 59, through: 73 },
  { owner: 'drogon', person: 'rhaegal', from: 71, through: 73 },
  { owner: 'drogon', person: 'varys', from: 72, through: 73 },
  { owner: 'drogon', person: 'daenerys-targaryen', from: 73, through: 73 },
  { owner: 'drogon', person: 'jon-snow', from: 73, through: 73 },
  { owner: 'edmure-tully', person: 'catelyn-stark', from: 29, through: 73 },
  { owner: 'edmure-tully', person: 'brynden-tully', from: 58, through: 73 },
  { owner: 'edmure-tully', person: 'roslin-frey', from: 58, through: 73 },
  { owner: 'edmure-tully', person: 'jaime-lannister', from: 60, through: 73 },
  { owner: 'edmure-tully', person: 'sansa-stark', from: 73, through: 73 },
  { owner: 'ghost-direwolf', person: 'rast', from: 35, through: 73 },
  { owner: 'ghost-direwolf', person: 'samwell-tarly', from: 47, through: 73 },
  { owner: 'ghost-direwolf', person: 'jon-snow', from: 73, through: 73 },
  { owner: 'grey-worm', person: 'cersei-lannister', from: 72, through: 73 },
  { owner: 'grey-worm', person: 'daenerys-targaryen', from: 73, through: 73 },
  { owner: 'grey-worm', person: 'jon-snow', from: 73, through: 73 },
  { owner: 'grey-worm', person: 'missandei', from: 73, through: 73 },
  { owner: 'grey-worm', person: 'tyrion-lannister', from: 73, through: 73 },
  { owner: 'jon-snow', person: 'arya-stark', from: 73, through: 73 },
  { owner: 'jon-snow', person: 'daenerys-targaryen', from: 73, through: 73 },
  { owner: 'jon-snow', person: 'sansa-stark', from: 73, through: 73 },
  { owner: 'jon-snow', person: 'tormund', from: 73, through: 73 },
  { owner: 'jon-snow', person: 'tyrion-lannister', from: 73, through: 73 },
  { owner: 'podrick-payne', person: 'bronn', from: 68, through: 73 },
  { owner: 'podrick-payne', person: 'bran-stark', from: 73, through: 73 },
  { owner: 'podrick-payne', person: 'brienne-of-tarth', from: 73, through: 73 },
  { owner: 'podrick-payne', person: 'sansa-stark', from: 73, through: 73 },
  { owner: 'podrick-payne', person: 'tyrion-lannister', from: 73, through: 73 },
  { owner: 'samwell-tarly', person: 'jon-snow', from: 68, through: 73 },
  { owner: 'samwell-tarly', person: 'gilly', from: 69, through: 73 },
  { owner: 'samwell-tarly', person: 'jorah-mormont', from: 70, through: 73 },
  { owner: 'samwell-tarly', person: 'bran-stark', from: 73, through: 73 },
  { owner: 'samwell-tarly', person: 'ebrose', from: 73, through: 73 },
  { owner: 'sansa-stark', person: 'theon-greyjoy', from: 71, through: 73 },
  { owner: 'sansa-stark', person: 'arya-stark', from: 73, through: 73 },
  { owner: 'sansa-stark', person: 'bran-stark', from: 73, through: 73 },
  { owner: 'sansa-stark', person: 'daenerys-targaryen', from: 73, through: 73 },
  { owner: 'sansa-stark', person: 'jon-snow', from: 73, through: 73 },
  { owner: 'tormund', person: 'sandor-clegane', from: 66, through: 73 },
  { owner: 'tormund', person: 'beric-dondarrion', from: 70, through: 73 },
  { owner: 'tormund', person: 'night-king', from: 70, through: 73 },
  { owner: 'tormund', person: 'brienne-of-tarth', from: 73, through: 73 },
  { owner: 'tormund', person: 'jon-snow', from: 73, through: 73 },
  { owner: 'tyrion-lannister', person: 'bran-stark', from: 73, through: 73 },
  {
    owner: 'tyrion-lannister',
    person: 'daenerys-targaryen',
    from: 73,
    through: 73,
  },
  { owner: 'tyrion-lannister', person: 'ebrose', from: 73, through: 73 },
  {
    owner: 'tyrion-lannister',
    person: 'jaime-lannister',
    from: 73,
    through: 73,
  },
  { owner: 'tyrion-lannister', person: 'jon-snow', from: 73, through: 73 },
]

/**
 * Each owner's book page at the books' end, which season 8 leaves as it was:
 * the cards of A Dance with Dragons and earlier.
 */
const BOOK_PAGES: Record<string, string[]> = {
  'arya-stark': ['waif', 'brusco', 'dareon', 'jaqen-hghar', 'catelyn-stark'],
  'asha-greyjoy': [
    'theon-greyjoy',
    'stannis-baratheon',
    'arnolf-karstark',
    'jeyne-poole',
    'euron-greyjoy',
  ],
  'bran-stark': [
    'three-eyed-crow',
    'eddard-stark',
    'hodor',
    'meera-reed',
    'jojen-reed',
  ],
  'brienne-of-tarth': [
    'jaime-lannister',
    'catelyn-stark',
    'podrick-payne',
    'hyle-hunt',
    'gendry',
  ],
  'bronn': [
    'lollys-stokeworth',
    'cersei-lannister',
    'balman-byrch',
    'falyse-stokeworth',
    'tyrion-lannister',
  ],
  'daenerys-targaryen': [
    'drogon',
    'quaithe',
    'hizdahr-zo-loraq',
    'daario-naharis',
    'barristan-selmy',
  ],
  'davos-seaworth': [
    'wyman-manderly',
    'robett-glover',
    'rickon-stark',
    'wex-pyke',
    'stannis-baratheon',
  ],
  'drogon': [
    'daenerys-targaryen',
    'rhaegal',
    'viserion',
    'grazdan-mo-eraz',
    'kraznys-mo-nakloz',
  ],
  'edmure-tully': [
    'jaime-lannister',
    'brynden-tully',
    'emmon-frey',
    'roslin-frey',
    'catelyn-stark',
  ],
  'ghost-direwolf': ['jon-snow', 'ygritte'],
  'grey-worm': [
    'daenerys-targaryen',
    'barristan-selmy',
    'daario-naharis',
    'jorah-mormont',
  ],
  'jon-snow': [
    'ramsay-snow',
    'tormund',
    'bowen-marsh',
    'wun-weg-wun-dar-wun',
    'melisandre',
  ],
  'podrick-payne': [
    'catelyn-stark',
    'brienne-of-tarth',
    'hyle-hunt',
    'tyrion-lannister',
  ],
  'samwell-tarly': ['alleras', 'marwyn', 'gilly', 'aemon', 'jon-snow'],
  'sansa-stark': [
    'petyr-baelish',
    'robin-arryn',
    'mya-stone',
    'lothor-brune',
    'jon-snow',
  ],
  'tormund': [
    'jon-snow',
    'gerrick-kingsblood',
    'val',
    'mance-rayder',
    'stannis-baratheon',
  ],
  'tyrion-lannister': [
    'ben-plumm',
    'jorah-mormont',
    'yezzan-zo-qaggaz',
    'daenerys-targaryen',
    'cersei-lannister',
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
  'Game of Thrones eighth-stage aftermath, returning characters, in %s',
  (locale) => {
    checkPins(PINS, locale)

    it.each(PINS)(
      'types $owner’s card on $person at $unit $at',
      ({ owner, person, unit, at, type }) => {
        expect(typeOn([owner, person], [unit, at], locale)).toBe(type[locale])
      },
    )

    it.each(OWNERS)(
      'files $owner’s snapshots from episode 67 at the STEPS counts',
      ({ owner, steps }) => {
        expect(lateSteps(owner)).toStrictEqual(steps.map(({ at }) => at))
      },
    )

    it.each(OWNERS)(
      'keeps $owner’s page as it was at 67 until its first STEPS count',
      ({ owner, steps }) => {
        const first = steps[0]?.at ?? SHOW_END + 1
        const before = people(owner, ['episode', 67], locale).toSorted(byId)
        for (let count = 68; count < first; count += 1) {
          expect(
            people(owner, ['episode', count], locale).toSorted(byId),
            `${owner} at episode ${String(count)}`,
          ).toStrictEqual(before)
        }
      },
    )

    it.each(OWNERS)(
      'files $owner’s snapshot at the show’s last episode',
      ({ steps }) => {
        expect(steps.at(-1)?.at).toBe(SHOW_END)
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

    it.each(OWNERS)(
      'orders $owner’s cards at episode 73 as STEPS lists them',
      ({ owner, steps }) => {
        expect(people(owner, ['episode', SHOW_END], locale)).toStrictEqual(
          steps.at(-1)?.shown,
        )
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
