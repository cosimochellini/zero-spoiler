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

// The eighth stage's Long Night, its returning characters (#2646): the
// snapshots of "The Long Night" (70), the battle of Winterfell, each the
// show's alone. Every row is written from the scene, as the Game of Thrones
// Wiki's synopsis of the episode tells it. `order` is chapter 344, the books'
// last, which only orders a show entry. `type` is the card's type from that
// scene; `added` marks a person new to the owner's page there. Jorah's,
// Melisandre's and Sandor's snapshots at 70 merge into those that reword
// their stale cards (#2634, thronesSeason8StaleCards.test.ts), whose later
// snapshots carry these cards to the show's end.
const PINS: (RelationshipPin & {
  added?: true
  type: Record<Locale, string>
})[] = [
  {
    owner: 'arya-stark',
    person: 'night-king',
    type: { en: 'Enemy', it: 'Nemico' },
    unit: 'episode',
    at: 70,
    order: 344,
    words: {
      en: 'drove the Valyrian steel dagger into his chest',
      it: 'nel petto del Re della Notte, che è andato in frantumi',
    },
    added: true,
  },
  {
    owner: 'arya-stark',
    person: 'beric-dondarrion',
    type: { en: 'Late protector', it: 'Defunto protettore' },
    unit: 'episode',
    at: 70,
    order: 344,
    words: {
      en: 'Arya ran into Beric and the Hound',
      it: 'si è imbattuta in Beric e nel Mastino',
    },
    added: true,
  },
  {
    owner: 'arya-stark',
    person: 'melisandre',
    type: { en: 'Red priestess', it: 'Sacerdotessa rossa' },
    unit: 'episode',
    at: 70,
    order: 344,
    words: {
      en: 'Arya answered: “Not today.”',
      it: 'Arya ha risposto: “Non oggi”',
    },
    added: true,
  },
  {
    owner: 'arya-stark',
    person: 'sansa-stark',
    type: { en: 'Sister', it: 'Sorella' },
    unit: 'episode',
    at: 70,
    order: 344,
    words: {
      en: 'sent Sansa down to the crypts with a dragonglass dagger',
      it: 'ha mandato Sansa nelle cripte con un pugnale di vetro di drago',
    },
  },
  {
    owner: 'sansa-stark',
    person: 'arya-stark',
    type: { en: 'Sister', it: 'Sorella' },
    unit: 'episode',
    at: 70,
    order: 344,
    words: {
      en: '“stick them with the pointy end”',
      it: 'dicendole di colpirli con la punta',
    },
  },
  {
    owner: 'sansa-stark',
    person: 'tyrion-lannister',
    type: { en: 'Former husband', it: 'Ex marito' },
    unit: 'episode',
    at: 70,
    order: 344,
    words: {
      en: 'his loyalty to Daenerys would stand between them',
      it: 'la fedeltà di Tyrion a Daenerys si sarebbe messa tra loro',
    },
    added: true,
  },
  {
    owner: 'bran-stark',
    person: 'theon-greyjoy',
    type: { en: 'Late protector', it: 'Defunto protettore' },
    unit: 'episode',
    at: 70,
    order: 344,
    words: {
      en: 'Bran called Theon a good man, and Theon charged',
      it: 'Bran ha detto a Theon che era un brav’uomo, e Theon',
    },
  },
  {
    owner: 'bran-stark',
    person: 'night-king',
    type: { en: 'Enemy', it: 'Nemico' },
    unit: 'episode',
    at: 70,
    order: 344,
    words: {
      en: 'through the eyes of ravens saw him riding Viserion',
      it: 'con gli occhi dei corvi lo ha visto in groppa a Viserion',
    },
    added: true,
  },
  {
    owner: 'bran-stark',
    person: 'arya-stark',
    type: { en: 'Sister', it: 'Sorella' },
    unit: 'episode',
    at: 70,
    order: 344,
    words: {
      en: 'the Valyrian steel dagger Bran had given her',
      it: 'il pugnale di acciaio di Valyria che Bran le aveva regalato',
    },
    added: true,
  },
  {
    owner: 'theon-greyjoy',
    person: 'bran-stark',
    type: { en: 'Eddard’s son', it: 'Figlio di Eddard' },
    unit: 'episode',
    at: 70,
    order: 344,
    words: {
      en: 'snapped Theon’s spear and killed him with it',
      it: 'che gli ha spezzato la lancia e lo ha ucciso con quella',
    },
  },
  {
    owner: 'jorah-mormont',
    person: 'samwell-tarly',
    type: { en: 'Healer', it: 'Guaritore' },
    unit: 'episode',
    at: 70,
    order: 344,
    words: {
      en: 'Jorah saved Sam with it',
      it: 'Jorah ha salvato Sam con quella spada',
    },
  },
  {
    owner: 'daenerys-targaryen',
    person: 'jorah-mormont',
    type: { en: 'Knight who died for her', it: 'Cavaliere morto per lei' },
    unit: 'episode',
    at: 70,
    order: 344,
    words: {
      en: 'He died in her arms',
      it: 'È morto tra le braccia di Daenerys',
    },
  },
  {
    owner: 'daenerys-targaryen',
    person: 'viserion',
    type: { en: 'Dragon', it: 'Drago' },
    unit: 'episode',
    at: 70,
    order: 344,
    words: {
      en: 'Drogon brought Viserion down on the castle',
      it: 'Drogon ha abbattuto Viserion sul castello',
    },
  },
  {
    owner: 'beric-dondarrion',
    person: 'arya-stark',
    type: { en: 'Girl he saved', it: 'Ragazza che ha salvato' },
    unit: 'episode',
    at: 70,
    order: 344,
    words: {
      en: 'Beric pointed at Arya: “Tell her that.”',
      it: 'ha detto al Mastino di dirlo a lei',
    },
    added: true,
  },
  {
    owner: 'beric-dondarrion',
    person: 'sandor-clegane',
    type: { en: 'Companion', it: 'Compagno' },
    unit: 'episode',
    at: 70,
    order: 344,
    words: {
      en: 'Beric urged Sandor, frozen by the fire',
      it: 'Beric ha spronato Sandor, paralizzato dal fuoco',
    },
  },
  {
    owner: 'sandor-clegane',
    person: 'arya-stark',
    type: { en: 'Old companion', it: 'Vecchia compagna' },
    unit: 'episode',
    at: 70,
    order: 344,
    words: {
      en: 'until Beric pointed to Arya, who was still fighting',
      it: 'finché Beric non gli ha indicato Arya, che combatteva ancora',
    },
    added: true,
  },
  {
    owner: 'samwell-tarly',
    person: 'eddison-tollett',
    type: { en: 'Late sworn brother', it: 'Defunto confratello' },
    unit: 'episode',
    at: 70,
    order: 344,
    words: {
      en: 'Edd saved him, and was stabbed from behind',
      it: 'Edd lo ha salvato, ed è stato pugnalato alle spalle',
    },
    added: true,
  },
  {
    owner: 'samwell-tarly',
    person: 'jorah-mormont',
    type: { en: 'Man he cured', it: 'Uomo che ha guarito' },
    unit: 'episode',
    at: 70,
    order: 344,
    words: {
      en: 'Jorah died defending Daenerys',
      it: 'Jorah è morto difendendo Daenerys',
    },
  },
  {
    owner: 'melisandre',
    person: 'arya-stark',
    type: { en: 'Girl of her prophecy', it: 'Ragazza della sua profezia' },
    unit: 'episode',
    at: 70,
    order: 344,
    words: {
      en: 'Melisandre reminded her of it',
      it: 'Melisandre le ha ricordato la profezia',
    },
    added: true,
  },
  {
    owner: 'melisandre',
    person: 'davos-seaworth',
    type: { en: 'Enemy', it: 'Nemico' },
    unit: 'episode',
    at: 70,
    order: 344,
    words: {
      en: 'watched her crumble to dust',
      it: 'l’ha vista ridursi in polvere',
    },
  },
  {
    owner: 'davos-seaworth',
    person: 'melisandre',
    type: { en: 'Enemy', it: 'Nemica' },
    unit: 'episode',
    at: 70,
    order: 344,
    words: {
      en: 'watched her grow old and crumble to dust',
      it: 'l’ha vista invecchiare e ridursi in polvere',
    },
  },
  {
    owner: 'eddison-tollett',
    person: 'samwell-tarly',
    type: { en: 'Fellow brother', it: 'Confratello' },
    unit: 'episode',
    at: 70,
    order: 344,
    words: {
      en: 'Edd saved Sam’s life in the retreat',
      it: 'Edd ha salvato la vita a Sam nella ritirata',
    },
    added: true,
  },
  {
    owner: 'lyanna-mormont',
    person: 'night-king',
    type: { en: 'Enemy', it: 'Nemico' },
    unit: 'episode',
    at: 70,
    order: 344,
    words: {
      en: 'crushed Lyanna in its hand',
      it: 'ha stritolato Lyanna nel pugno',
    },
    added: true,
  },
  {
    owner: 'night-king',
    person: 'arya-stark',
    type: { en: 'Girl who killed him', it: 'Ragazza che lo ha ucciso' },
    unit: 'episode',
    at: 70,
    order: 344,
    words: {
      en: 'she dropped the dagger into her free hand',
      it: 'ha fatto cadere il pugnale nell’altra mano',
    },
    added: true,
  },
  {
    owner: 'night-king',
    person: 'bran-stark',
    type: { en: 'Marked boy', it: 'Ragazzo marchiato' },
    unit: 'episode',
    at: 70,
    order: 344,
    words: {
      en: 'At Winterfell Bran waited for him in the godswood',
      it: 'A Grande Inverno Bran lo ha atteso nel parco degli dei',
    },
  },
  {
    owner: 'night-king',
    person: 'theon-greyjoy',
    type: { en: 'Enemy', it: 'Nemico' },
    unit: 'episode',
    at: 70,
    order: 344,
    words: {
      en: 'the last of Bran’s guards in the godswood',
      it: 'l’ultimo rimasto a difendere Bran',
    },
    added: true,
  },
  {
    owner: 'night-king',
    person: 'viserion',
    type: { en: 'Dragon he raised', it: 'Drago che ha rianimato' },
    unit: 'episode',
    at: 70,
    order: 344,
    words: {
      en: 'He rode Viserion against Winterfell',
      it: 'Lo ha cavalcato contro Grande Inverno',
    },
    added: true,
  },
  {
    owner: 'night-king',
    person: 'daenerys-targaryen',
    type: { en: 'Enemy', it: 'Nemica' },
    unit: 'episode',
    at: 70,
    order: 344,
    words: {
      en: 'he came out of the fire unharmed',
      it: 'che è uscito illeso dal fuoco',
    },
    added: true,
  },
]

/**
 * Each owner's snapshots from "The Long Night" (70) on: the people the page
 * shows from each count. Those at 71 to 73 are #2634's and King's Landing's
 * (#2650), built on this group's pages; the season-8 snapshots before 70 are
 * other groups'.
 */
const STEPS: Record<string, { at: number; shown: string[] }[]> = {
  'arya-stark': [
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
  'beric-dondarrion': [
    {
      at: 70,
      shown: [
        'arya-stark',
        'sandor-clegane',
        'thoros-of-myr',
        'jon-snow',
        'gendry',
      ],
    },
  ],
  'bran-stark': [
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
  'daenerys-targaryen': [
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
  'eddison-tollett': [
    {
      at: 70,
      shown: [
        'samwell-tarly',
        'jon-snow',
        'tormund',
        'davos-seaworth',
        'grenn',
      ],
    },
  ],
  'jorah-mormont': [
    {
      at: 70,
      shown: [
        'daenerys-targaryen',
        'jon-snow',
        'lyanna-mormont',
        'samwell-tarly',
        'jeor-mormont',
      ],
    },
  ],
  'lyanna-mormont': [
    {
      at: 70,
      shown: [
        'night-king',
        'jorah-mormont',
        'jon-snow',
        'robett-glover',
        'maege-mormont',
      ],
    },
  ],
  'melisandre': [
    {
      at: 70,
      shown: [
        'arya-stark',
        'davos-seaworth',
        'varys',
        'daenerys-targaryen',
        'jon-snow',
      ],
    },
  ],
  'night-king': [
    {
      at: 70,
      shown: [
        'arya-stark',
        'bran-stark',
        'theon-greyjoy',
        'viserion',
        'daenerys-targaryen',
      ],
    },
  ],
  'samwell-tarly': [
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
  'sandor-clegane': [
    {
      at: 70,
      shown: [
        'arya-stark',
        'gregor-clegane',
        'jon-snow',
        'beric-dondarrion',
        'thoros-of-myr',
      ],
    },
    {
      at: 72,
      shown: [
        'gregor-clegane',
        'arya-stark',
        'jon-snow',
        'beric-dondarrion',
        'thoros-of-myr',
      ],
    },
  ],
  'sansa-stark': [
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
  'theon-greyjoy': [
    {
      at: 70,
      shown: [
        'bran-stark',
        'jon-snow',
        'asha-greyjoy',
        'euron-greyjoy',
        'sansa-stark',
      ],
    },
  ],
}

/**
 * A card carried unchanged from the count that opens it through a later one:
 * to the count before the snapshot that drops or rewrites it, or the show's
 * end. Every card these pages keep is listed from its own first count.
 */
const CARRIED: {
  from: number
  owner: string
  person: string
  through: number
}[] = [
  { owner: 'arya-stark', person: 'jon-snow', from: 68, through: 70 },
  { owner: 'arya-stark', person: 'beric-dondarrion', from: 70, through: 71 },
  { owner: 'arya-stark', person: 'melisandre', from: 70, through: 70 },
  { owner: 'arya-stark', person: 'night-king', from: 70, through: 73 },
  { owner: 'arya-stark', person: 'sansa-stark', from: 70, through: 72 },
  { owner: 'arya-stark', person: 'jon-snow', from: 71, through: 72 },
  { owner: 'beric-dondarrion', person: 'gendry', from: 66, through: 73 },
  { owner: 'beric-dondarrion', person: 'thoros-of-myr', from: 66, through: 73 },
  { owner: 'beric-dondarrion', person: 'jon-snow', from: 68, through: 73 },
  { owner: 'beric-dondarrion', person: 'arya-stark', from: 70, through: 73 },
  {
    owner: 'beric-dondarrion',
    person: 'sandor-clegane',
    from: 70,
    through: 73,
  },
  { owner: 'bran-stark', person: 'jon-snow', from: 67, through: 72 },
  { owner: 'bran-stark', person: 'samwell-tarly', from: 67, through: 72 },
  { owner: 'bran-stark', person: 'arya-stark', from: 70, through: 73 },
  { owner: 'bran-stark', person: 'night-king', from: 70, through: 73 },
  { owner: 'bran-stark', person: 'theon-greyjoy', from: 70, through: 72 },
  {
    owner: 'daenerys-targaryen',
    person: 'cersei-lannister',
    from: 67,
    through: 70,
  },
  {
    owner: 'daenerys-targaryen',
    person: 'tyrion-lannister',
    from: 67,
    through: 71,
  },
  { owner: 'daenerys-targaryen', person: 'jon-snow', from: 69, through: 70 },
  {
    owner: 'daenerys-targaryen',
    person: 'jorah-mormont',
    from: 70,
    through: 70,
  },
  { owner: 'daenerys-targaryen', person: 'viserion', from: 70, through: 70 },
  {
    owner: 'daenerys-targaryen',
    person: 'cersei-lannister',
    from: 72,
    through: 72,
  },
  { owner: 'davos-seaworth', person: 'missandei', from: 64, through: 70 },
  {
    owner: 'davos-seaworth',
    person: 'tyrion-lannister',
    from: 65,
    through: 72,
  },
  { owner: 'davos-seaworth', person: 'gendry', from: 66, through: 73 },
  { owner: 'davos-seaworth', person: 'jon-snow', from: 68, through: 72 },
  { owner: 'davos-seaworth', person: 'melisandre', from: 70, through: 73 },
  { owner: 'davos-seaworth', person: 'missandei', from: 71, through: 73 },
  { owner: 'eddison-tollett', person: 'grenn', from: 39, through: 73 },
  { owner: 'eddison-tollett', person: 'davos-seaworth', from: 51, through: 73 },
  { owner: 'eddison-tollett', person: 'tormund', from: 52, through: 73 },
  { owner: 'eddison-tollett', person: 'jon-snow', from: 55, through: 73 },
  { owner: 'eddison-tollett', person: 'samwell-tarly', from: 70, through: 73 },
  { owner: 'jorah-mormont', person: 'jeor-mormont', from: 66, through: 73 },
  { owner: 'jorah-mormont', person: 'jon-snow', from: 68, through: 73 },
  { owner: 'jorah-mormont', person: 'lyanna-mormont', from: 69, through: 73 },
  {
    owner: 'jorah-mormont',
    person: 'daenerys-targaryen',
    from: 70,
    through: 73,
  },
  { owner: 'jorah-mormont', person: 'samwell-tarly', from: 70, through: 73 },
  { owner: 'lyanna-mormont', person: 'maege-mormont', from: 57, through: 73 },
  { owner: 'lyanna-mormont', person: 'robett-glover', from: 61, through: 73 },
  { owner: 'lyanna-mormont', person: 'jon-snow', from: 68, through: 73 },
  { owner: 'lyanna-mormont', person: 'jorah-mormont', from: 69, through: 73 },
  { owner: 'lyanna-mormont', person: 'night-king', from: 70, through: 73 },
  { owner: 'melisandre', person: 'jon-snow', from: 68, through: 73 },
  { owner: 'melisandre', person: 'arya-stark', from: 70, through: 73 },
  { owner: 'melisandre', person: 'daenerys-targaryen', from: 70, through: 73 },
  { owner: 'melisandre', person: 'davos-seaworth', from: 70, through: 73 },
  { owner: 'melisandre', person: 'varys', from: 70, through: 73 },
  { owner: 'night-king', person: 'arya-stark', from: 70, through: 73 },
  { owner: 'night-king', person: 'bran-stark', from: 70, through: 73 },
  { owner: 'night-king', person: 'daenerys-targaryen', from: 70, through: 73 },
  { owner: 'night-king', person: 'theon-greyjoy', from: 70, through: 73 },
  { owner: 'night-king', person: 'viserion', from: 70, through: 73 },
  { owner: 'samwell-tarly', person: 'jon-snow', from: 68, through: 73 },
  { owner: 'samwell-tarly', person: 'randyll-tarly', from: 68, through: 72 },
  { owner: 'samwell-tarly', person: 'gilly', from: 69, through: 73 },
  { owner: 'samwell-tarly', person: 'eddison-tollett', from: 70, through: 72 },
  { owner: 'samwell-tarly', person: 'jorah-mormont', from: 70, through: 73 },
  { owner: 'sandor-clegane', person: 'thoros-of-myr', from: 66, through: 73 },
  { owner: 'sandor-clegane', person: 'gregor-clegane', from: 67, through: 71 },
  { owner: 'sandor-clegane', person: 'jon-snow', from: 68, through: 71 },
  { owner: 'sandor-clegane', person: 'arya-stark', from: 70, through: 71 },
  {
    owner: 'sandor-clegane',
    person: 'beric-dondarrion',
    from: 70,
    through: 71,
  },
  { owner: 'sansa-stark', person: 'brienne-of-tarth', from: 66, through: 72 },
  { owner: 'sansa-stark', person: 'jon-snow', from: 68, through: 70 },
  { owner: 'sansa-stark', person: 'daenerys-targaryen', from: 69, through: 72 },
  { owner: 'sansa-stark', person: 'arya-stark', from: 70, through: 72 },
  { owner: 'sansa-stark', person: 'tyrion-lannister', from: 70, through: 70 },
  { owner: 'sansa-stark', person: 'jon-snow', from: 71, through: 72 },
  { owner: 'sansa-stark', person: 'daenerys-targaryen', from: 73, through: 73 },
  { owner: 'theon-greyjoy', person: 'asha-greyjoy', from: 68, through: 73 },
  { owner: 'theon-greyjoy', person: 'euron-greyjoy', from: 68, through: 73 },
  { owner: 'theon-greyjoy', person: 'jon-snow', from: 68, through: 73 },
  { owner: 'theon-greyjoy', person: 'sansa-stark', from: 69, through: 73 },
  { owner: 'theon-greyjoy', person: 'bran-stark', from: 70, through: 73 },
]

/** The show's last episode, and the books' last site chapter. */
const SHOW_END = 73
const BOOKS_END = 344

/** The episode this group's snapshots open at. */
const LONG_NIGHT = 70

/**
 * Each owner's book page at the books' end, which season 8 leaves as it was;
 * Lyanna and the Night King are the show's alone.
 */
const BOOK_PAGES: Record<string, string[]> = {
  'arya-stark': ['jaqen-hghar', 'catelyn-stark', 'dareon', 'waif', 'brusco'],
  'beric-dondarrion': [
    'thoros-of-myr',
    'edric-dayne',
    'ghost-of-high-heart',
    'arya-stark',
    'gendry',
  ],
  'bran-stark': [
    'three-eyed-crow',
    'eddard-stark',
    'hodor',
    'meera-reed',
    'jojen-reed',
  ],
  'daenerys-targaryen': [
    'daario-naharis',
    'hizdahr-zo-loraq',
    'barristan-selmy',
    'drogon',
    'quaithe',
  ],
  'davos-seaworth': [
    'stannis-baratheon',
    'wyman-manderly',
    'robett-glover',
    'rickon-stark',
    'wex-pyke',
  ],
  'eddison-tollett': [
    'grenn',
    'jeor-mormont',
    'janos-slynt',
    'samwell-tarly',
    'jon-snow',
  ],
  'jorah-mormont': [
    'daenerys-targaryen',
    'moqorro',
    'ben-plumm',
    'tyrion-lannister',
    'yezzan-zo-qaggaz',
  ],
  'lyanna-mormont': [],
  'melisandre': [
    'stannis-baratheon',
    'alys-karstark',
    'sigorn',
    'jon-snow',
    'mance-rayder',
  ],
  'night-king': [],
  'samwell-tarly': ['aemon', 'alleras', 'marwyn', 'gilly', 'jon-snow'],
  'sandor-clegane': [
    'sansa-stark',
    'arya-stark',
    'polliver',
    'tickler',
    'gregor-clegane',
  ],
  'sansa-stark': [
    'petyr-baelish',
    'robin-arryn',
    'mya-stone',
    'lothor-brune',
    'jon-snow',
  ],
  'theon-greyjoy': [
    'asha-greyjoy',
    'jeyne-poole',
    'stannis-baratheon',
    'ramsay-snow',
  ],
}

/** Ids in alphabetical order. */
function byId(a: string, b: string): number {
  return a.localeCompare(b)
}

const { archive } = loadedSeries('game-of-thrones')

/** An owner's show snapshots from "The Long Night" (70) on, as episodes. */
function longNightSteps(owner: string): number[] {
  const entity = archive.getCharacter(owner)
  if (entity === undefined) {
    throw new Error(`${owner} is not a character`)
  }

  return archive
    .datedOf(entity, 'relationships')
    .filter((entry) => toldIn(entry, 'episode'))
    .map(({ episode }) => episode)
    .filter((episode) => episode >= LONG_NIGHT)
}

/** A card's type and words at an episode, as one text. */
function cardAt(pair: [string, string], count: number, locale: Locale): string {
  return `${String(typeOn(pair, ['episode', count], locale))} · ${String(cardOn(pair, ['episode', count], locale))}`
}

const OWNERS = Object.entries(STEPS).map(([owner, steps]) => ({ owner, steps }))

describe.each(LOCALES)(
  'Game of Thrones eighth-stage Long Night, returning characters, in %s',
  (locale) => {
    checkPins(PINS, locale)

    it.each(PINS)(
      'types $owner’s card on $person at $unit $at',
      ({ owner, person, unit, at, type }) => {
        expect(typeOn([owner, person], [unit, at], locale)).toBe(type[locale])
      },
    )

    it.each(PINS.filter(({ added }) => added === true))(
      'adds $person to $owner’s page at $unit $at, and not before',
      ({ owner, person, unit, at }) => {
        expect(people(owner, [unit, at - 1], locale)).not.toContain(person)
        expect(people(owner, [unit, at], locale)).toContain(person)
      },
    )

    it.each(OWNERS)(
      'files $owner’s snapshots from episode 70 at the STEPS counts',
      ({ owner, steps }) => {
        expect(longNightSteps(owner)).toStrictEqual(steps.map(({ at }) => at))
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

          for (let count = at; count < next; count += 1) {
            expect(
              people(owner, ['episode', count], locale).toSorted(byId),
              `${owner} at episode ${String(count)}`,
            ).toStrictEqual(shown.toSorted(byId))
          }
        }
      },
    )

    // The order of each page at 70 is this group's, so it is held as written.
    it.each(OWNERS)(
      'orders $owner’s cards at episode 70 as STEPS lists them',
      ({ owner, steps }) => {
        expect(people(owner, ['episode', LONG_NIGHT], locale)).toStrictEqual(
          steps.find(({ at }) => at === LONG_NIGHT)?.shown,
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
