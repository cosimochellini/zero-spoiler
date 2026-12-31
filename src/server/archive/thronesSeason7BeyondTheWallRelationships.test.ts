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

// The seventh stage's Beyond the Wall (#2616): the season-7 cards of the
// returning characters Sandor Clegane, Beric Dondarrion, Thoros of Myr,
// Tormund, Gendry and Benjen Stark, each the show's alone. Jon and Jorah are
// the Dragonstone group's (#2613). Every row is written from the scene, as
// the Game of Thrones Wiki's synopses and character pages tell it: the
// Brotherhood's farmhouse and Sandor's vision, and Jon's council at
// Winterfell, in "Dragonstone" (61); Gendry's return, and the ice cells of
// Eastwatch, in "Eastwatch" (65); the hunt for a wight, Thoros's death and
// Benjen's last stand in "Beyond the Wall" (66); and the Dragonpit and the
// fall of the Wall at Eastwatch in "The Dragon and the Wolf" (67). `order` is
// chapter 344, the books' last, which only orders a show entry. `type` is the
// card's type from that scene.
const PINS: (RelationshipPin & { type: Record<Locale, string> })[] = [
  {
    owner: 'sandor-clegane',
    person: 'beric-dondarrion',
    type: { en: 'Brotherhood leader', it: 'Capo della Fratellanza' },
    unit: 'episode',
    at: 61,
    order: 344,
    words: {
      en: 'Beric says he does not know what the Lord of Light wants of him',
      it: 'Beric risponde che non sa che cosa voglia da lui il Signore della Luce',
    },
  },
  {
    owner: 'sandor-clegane',
    person: 'thoros-of-myr',
    type: { en: 'Red priest', it: 'Prete rosso' },
    unit: 'episode',
    at: 61,
    order: 344,
    words: {
      en: 'That night Thoros helps him bury the farmer and his daughter',
      it: 'Quella notte Thoros lo aiuta a seppellire il contadino e sua figlia',
    },
  },
  {
    owner: 'sandor-clegane',
    person: 'sally',
    type: { en: 'Farmer’s daughter', it: 'Figlia del contadino' },
    unit: 'episode',
    at: 61,
    order: 344,
    words: {
      en: 'That night he buries them',
      it: 'Quella notte li seppellisce',
    },
  },
  {
    owner: 'sandor-clegane',
    person: 'jon-snow',
    type: { en: 'King in the North', it: 'Re del Nord' },
    unit: 'episode',
    at: 65,
    order: 344,
    words: {
      en: 'At Eastwatch Jon frees Sandor and the Brotherhood from the ice cells to join his hunt for a wight beyond the Wall',
      it: 'Al Forte Orientale Jon libera Sandor e la Fratellanza dalle celle di ghiaccio perché si uniscano alla sua caccia a un non morto oltre la Barriera',
    },
  },
  {
    owner: 'sandor-clegane',
    person: 'thoros-of-myr',
    type: { en: 'Red priest', it: 'Prete rosso' },
    unit: 'episode',
    at: 66,
    order: 344,
    words: {
      en: 'He dies of his wounds on the frozen lake, and his body is burned',
      it: 'Muore delle ferite sul lago ghiacciato, e il suo corpo viene bruciato',
    },
  },
  {
    owner: 'sandor-clegane',
    person: 'beric-dondarrion',
    type: { en: 'Brotherhood leader', it: 'Capo della Fratellanza' },
    unit: 'episode',
    at: 66,
    order: 344,
    words: {
      en: 'At Eastwatch Beric tells Sandor they will meet again; Sandor hopes not',
      it: 'Al Forte Orientale Beric gli dice che si rivedranno; Sandor spera di no',
    },
  },
  {
    owner: 'sandor-clegane',
    person: 'tormund',
    type: { en: 'Wildling', it: 'Bruto' },
    unit: 'episode',
    at: 66,
    order: 344,
    words: { en: 'and Sandor pulls him back', it: 'e Sandor lo tira indietro' },
  },
  {
    owner: 'sandor-clegane',
    person: 'jon-snow',
    type: { en: 'King in the North', it: 'Re del Nord' },
    unit: 'episode',
    at: 66,
    order: 344,
    words: {
      en: 'Sandor carries the wight they catch, and at Eastwatch loads it into a boat',
      it: 'e al Forte Orientale lo carica su una barca',
    },
  },
  {
    owner: 'sandor-clegane',
    person: 'gregor-clegane',
    type: { en: 'Brother', it: 'Fratello' },
    unit: 'episode',
    at: 67,
    order: 344,
    words: {
      en: 'and tells him he still means to kill him',
      it: 'e gli dice che ha ancora intenzione di ucciderlo',
    },
  },
  {
    owner: 'sandor-clegane',
    person: 'brienne-of-tarth',
    type: { en: 'Old opponent', it: 'Vecchia avversaria' },
    unit: 'episode',
    at: 67,
    order: 344,
    words: {
      en: 'Brienne tells him Arya needs no one looking out for her now',
      it: 'Brienne gli dice che ormai Arya non ha bisogno che qualcuno badi a lei',
    },
  },
  {
    owner: 'sandor-clegane',
    person: 'jon-snow',
    type: { en: 'King in the North', it: 'Re del Nord' },
    unit: 'episode',
    at: 67,
    order: 344,
    words: {
      en: 'it runs at Cersei until he pulls it back by its chain and cuts it in half',
      it: 'che si lancia su Cersei finché lui non lo trattiene per la catena e lo taglia in due',
    },
  },
  {
    owner: 'beric-dondarrion',
    person: 'sandor-clegane',
    type: { en: 'Companion', it: 'Compagno' },
    unit: 'episode',
    at: 61,
    order: 344,
    words: {
      en: 'Beric asks if he now believes that he and the Brotherhood are there for a reason',
      it: 'Beric gli chiede se ora crede che lui e la Fratellanza siano lì per una ragione',
    },
  },
  {
    owner: 'beric-dondarrion',
    person: 'jon-snow',
    type: { en: 'King in the North', it: 'Re del Nord' },
    unit: 'episode',
    at: 65,
    order: 344,
    words: {
      en: 'He frees Beric, Thoros and the Hound from the ice cells, and they join his hunt',
      it: 'e loro si uniscono alla sua caccia',
    },
  },
  {
    owner: 'beric-dondarrion',
    person: 'gendry',
    type: { en: 'Smith he sold', it: 'Fabbro che ha venduto' },
    unit: 'episode',
    at: 65,
    order: 344,
    words: {
      en: 'He comes to Eastwatch with Jon, and tells Jon not to trust the Brotherhood',
      it: 'Arriva al Forte Orientale con Jon, e dice a Jon di non fidarsi della Fratellanza',
    },
  },
  {
    owner: 'beric-dondarrion',
    person: 'tormund',
    type: { en: 'Wildling', it: 'Bruto' },
    unit: 'episode',
    at: 65,
    order: 344,
    words: {
      en: 'Tormund joins the hunt beyond the Wall with them',
      it: 'Tormund si unisce con loro alla caccia oltre la Barriera',
    },
  },
  {
    owner: 'beric-dondarrion',
    person: 'thoros-of-myr',
    type: { en: 'Red priest', it: 'Prete rosso' },
    unit: 'episode',
    at: 66,
    order: 344,
    words: {
      en: 'Thoros dies on the frozen lake; Beric prays over him and burns his body',
      it: 'Thoros muore sul lago ghiacciato; Beric prega per lui e brucia il suo corpo',
    },
  },
  {
    owner: 'beric-dondarrion',
    person: 'jon-snow',
    type: { en: 'King in the North', it: 'Re del Nord' },
    unit: 'episode',
    at: 66,
    order: 344,
    words: {
      en: 'On the lake Beric wants to kill the Night King; Jon will not risk it',
      it: 'Sul lago Beric vuole uccidere il Re della Notte; Jon non vuole rischiare',
    },
  },
  {
    owner: 'beric-dondarrion',
    person: 'sandor-clegane',
    type: { en: 'Companion', it: 'Compagno' },
    unit: 'episode',
    at: 66,
    order: 344,
    words: { en: 'and Sandor hopes not', it: 'e Sandor spera di no' },
  },
  {
    owner: 'beric-dondarrion',
    person: 'gendry',
    type: { en: 'Smith he sold', it: 'Fabbro che ha venduto' },
    unit: 'episode',
    at: 66,
    order: 344,
    words: {
      en: 'Beric answers that the Brotherhood was at war and needed the money',
      it: 'Beric risponde che la Fratellanza era in guerra e aveva bisogno di soldi',
    },
  },
  {
    owner: 'beric-dondarrion',
    person: 'tormund',
    type: { en: 'Companion', it: 'Compagno' },
    unit: 'episode',
    at: 67,
    order: 344,
    words: {
      en: 'Tormund shouts for everyone to run',
      it: 'Tormund grida a tutti di scappare',
    },
  },
  {
    owner: 'thoros-of-myr',
    person: 'sandor-clegane',
    type: { en: 'Companion', it: 'Compagno' },
    unit: 'episode',
    at: 61,
    order: 344,
    words: {
      en: 'That night Thoros helps him bury the farmer and his daughter',
      it: 'Quella notte Thoros lo aiuta a seppellire il contadino e sua figlia',
    },
  },
  {
    owner: 'thoros-of-myr',
    person: 'jorah-mormont',
    type: { en: 'Old comrade', it: 'Vecchio commilitone' },
    unit: 'episode',
    at: 65,
    order: 344,
    words: {
      en: 'He and Thoros fought on the same side at the siege of Pyke',
      it: 'Lui e Thoros hanno combattuto dalla stessa parte all’assedio di Pyke',
    },
  },
  {
    owner: 'thoros-of-myr',
    person: 'jon-snow',
    type: { en: 'King in the North', it: 'Re del Nord' },
    unit: 'episode',
    at: 65,
    order: 344,
    words: {
      en: 'who frees the Brotherhood from the ice cells at Eastwatch to join his hunt for a wight beyond the Wall',
      it: 'che libera la Fratellanza dalle celle di ghiaccio del Forte Orientale perché si unisca alla sua caccia a un non morto oltre la Barriera',
    },
  },
  {
    owner: 'thoros-of-myr',
    person: 'gendry',
    type: { en: 'Young smith', it: 'Giovane fabbro' },
    unit: 'episode',
    at: 65,
    order: 344,
    words: {
      en: 'At Eastwatch Gendry tells Jon not to trust Thoros',
      it: 'Al Forte Orientale Gendry dice a Jon di non fidarsi di Thoros',
    },
  },
  {
    owner: 'thoros-of-myr',
    person: 'sandor-clegane',
    type: { en: 'Companion', it: 'Compagno' },
    unit: 'episode',
    at: 66,
    order: 344,
    words: {
      en: 'Thoros steps into its path, and the bear mauls him',
      it: 'Thoros si mette in mezzo, e l’orso lo azzanna',
    },
  },
  {
    owner: 'thoros-of-myr',
    person: 'beric-dondarrion',
    type: { en: 'Brotherhood leader', it: 'Capo della Fratellanza' },
    unit: 'episode',
    at: 66,
    order: 344,
    words: {
      en: 'When Thoros dies on the frozen lake, Beric prays over him and burns his body',
      it: 'Beric prega per lui e brucia il suo corpo',
    },
  },
  {
    owner: 'thoros-of-myr',
    person: 'jorah-mormont',
    type: { en: 'Old comrade', it: 'Vecchio commilitone' },
    unit: 'episode',
    at: 66,
    order: 344,
    words: {
      en: 'Thoros says he was too drunk to remember',
      it: 'Thoros dice che era troppo ubriaco per ricordarlo',
    },
  },
  {
    owner: 'thoros-of-myr',
    person: 'gendry',
    type: { en: 'Young smith', it: 'Giovane fabbro' },
    unit: 'episode',
    at: 66,
    order: 344,
    words: {
      en: 'and Thoros offers him a drink',
      it: 'e Thoros gli offre da bere',
    },
  },
  {
    owner: 'tormund',
    person: 'jon-snow',
    type: { en: 'King in the North', it: 'Re del Nord' },
    unit: 'episode',
    at: 61,
    order: 344,
    words: {
      en: 'He sends Tormund to Eastwatch, the castle nearest Hardhome, and Tormund agrees',
      it: 'e Tormund accetta',
    },
  },
  {
    owner: 'tormund',
    person: 'brienne-of-tarth',
    type: { en: 'Woman he admires', it: 'Donna che ammira' },
    unit: 'episode',
    at: 61,
    order: 344,
    words: {
      en: 'At Winterfell Tormund flirts with her while she spars with Podrick',
      it: 'A Grande Inverno Tormund flirta con lei mentre lei si allena con Podrick',
    },
  },
  {
    owner: 'tormund',
    person: 'jon-snow',
    type: { en: 'King in the North', it: 'Re del Nord' },
    unit: 'episode',
    at: 65,
    order: 344,
    words: {
      en: 'Tormund thinks the plan is suicidal, but joins the hunt',
      it: 'Tormund pensa che sia un piano suicida, ma si unisce alla caccia',
    },
  },
  {
    owner: 'tormund',
    person: 'jorah-mormont',
    type: { en: 'Companion', it: 'Compagno' },
    unit: 'episode',
    at: 65,
    order: 344,
    words: {
      en: 'Jorah answers that the free folk did the same to the Watch',
      it: 'Jorah risponde che il popolo libero faceva lo stesso con i Guardiani della notte',
    },
  },
  {
    owner: 'tormund',
    person: 'beric-dondarrion',
    type: { en: 'Companion', it: 'Compagno' },
    unit: 'episode',
    at: 65,
    order: 344,
    words: {
      en: 'Jon frees them, and they join the hunt beyond the Wall',
      it: 'Jon li libera, e si uniscono alla caccia oltre la Barriera',
    },
  },
  {
    owner: 'tormund',
    person: 'jon-snow',
    type: { en: 'King in the North', it: 'Re del Nord' },
    unit: 'episode',
    at: 66,
    order: 344,
    words: {
      en: 'Tormund warns that pride cost Mance and the free folk too many lives',
      it: 'Tormund lo avverte che l’orgoglio è costato troppe vite a Mance e al popolo libero',
    },
  },
  {
    owner: 'tormund',
    person: 'sandor-clegane',
    type: { en: 'Companion', it: 'Compagno' },
    unit: 'episode',
    at: 66,
    order: 344,
    words: { en: 'and Sandor pulls him back', it: 'e Sandor lo tira indietro' },
  },
  {
    owner: 'tormund',
    person: 'gendry',
    type: { en: 'Companion', it: 'Compagno' },
    unit: 'episode',
    at: 66,
    order: 344,
    words: {
      en: 'When Jon sends Gendry back to Eastwatch, Tormund has him leave his hammer',
      it: 'Tormund gli fa lasciare il martello',
    },
  },
  {
    owner: 'tormund',
    person: 'beric-dondarrion',
    type: { en: 'Companion', it: 'Compagno' },
    unit: 'episode',
    at: 67,
    order: 344,
    words: {
      en: 'bring down part of the Wall',
      it: 'abbattere un tratto della Barriera',
    },
  },
  {
    owner: 'tormund',
    person: 'night-king',
    type: { en: 'Enemy', it: 'Nemico' },
    unit: 'episode',
    at: 67,
    order: 344,
    words: {
      en: 'Tormund shouts for everyone to run',
      it: 'Tormund grida a tutti di scappare',
    },
  },
  {
    owner: 'gendry',
    person: 'davos-seaworth',
    type: { en: 'Old friend', it: 'Vecchio amico' },
    unit: 'episode',
    at: 65,
    order: 344,
    words: {
      en: 'taking his war hammer',
      it: 'portando con sé il suo martello da guerra',
    },
  },
  {
    owner: 'gendry',
    person: 'tyrion-lannister',
    type: { en: 'Hand of the Queen', it: 'Primo Cavaliere della regina' },
    unit: 'episode',
    at: 65,
    order: 344,
    words: {
      en: 'and Gendry kills them both with his hammer',
      it: 'e Gendry li uccide entrambi con il martello',
    },
  },
  {
    owner: 'gendry',
    person: 'jon-snow',
    type: { en: 'King in the North', it: 'Re del Nord' },
    unit: 'episode',
    at: 65,
    order: 344,
    words: {
      en: 'He offers to go with Jon to catch a wight beyond the Wall',
      it: 'Si offre di andare con Jon a catturare un non morto oltre la Barriera',
    },
  },
  {
    owner: 'gendry',
    person: 'beric-dondarrion',
    type: { en: 'Leader who sold him', it: 'Capo che lo ha venduto' },
    unit: 'episode',
    at: 65,
    order: 344,
    words: { en: 'Jon frees them anyway', it: 'Jon li libera comunque' },
  },
  {
    owner: 'gendry',
    person: 'jon-snow',
    type: { en: 'King in the North', it: 'Re del Nord' },
    unit: 'episode',
    at: 66,
    order: 344,
    words: {
      en: 'On the ship Gendry helps Davos tend him',
      it: 'Sulla nave Gendry aiuta Davos a curarlo',
    },
  },
  {
    owner: 'gendry',
    person: 'davos-seaworth',
    type: { en: 'Old friend', it: 'Vecchio amico' },
    unit: 'episode',
    at: 66,
    order: 344,
    words: {
      en: 'and Gendry tells him to send a raven',
      it: 'e Gendry gli dice di mandare un corvo',
    },
  },
  {
    owner: 'gendry',
    person: 'tormund',
    type: { en: 'Wildling', it: 'Bruto' },
    unit: 'episode',
    at: 66,
    order: 344,
    words: {
      en: 'When Jon sends Gendry back, Tormund has him leave his hammer behind',
      it: 'Quando Jon lo rimanda indietro, Tormund gli fa lasciare il martello',
    },
  },
  {
    owner: 'gendry',
    person: 'sandor-clegane',
    type: { en: 'Companion', it: 'Compagno' },
    unit: 'episode',
    at: 66,
    order: 344,
    words: {
      en: 'Sandor takes up Gendry’s hammer when Gendry runs back',
      it: 'Quando Gendry torna indietro, Sandor prende il suo martello',
    },
  },
  {
    owner: 'gendry',
    person: 'beric-dondarrion',
    type: { en: 'Leader who sold him', it: 'Capo che lo ha venduto' },
    unit: 'episode',
    at: 66,
    order: 344,
    words: {
      en: 'Beric answers that the Brotherhood was at war and needed the money',
      it: 'Beric risponde che la Fratellanza era in guerra e aveva bisogno di soldi',
    },
  },
  {
    owner: 'benjen-stark',
    person: 'jon-snow',
    type: { en: 'Nephew', it: 'Nipote' },
    unit: 'episode',
    at: 66,
    order: 344,
    words: {
      en: 'Benjen stays behind to hold them off, and the dead overwhelm him',
      it: 'Benjen resta indietro a trattenerli, e i morti lo travolgono',
    },
  },
  {
    owner: 'benjen-stark',
    person: 'bran-stark',
    type: { en: 'Nephew', it: 'Nipote' },
    unit: 'episode',
    at: 66,
    order: 344,
    words: {
      en: 'The Wall’s old spells kept the dead from passing it',
      it: 'Gli antichi incantesimi della Barriera non lasciavano passare i morti',
    },
  },
  {
    owner: 'benjen-stark',
    person: 'meera-reed',
    type: { en: 'Bran’s protector', it: 'Protettrice di Bran' },
    unit: 'episode',
    at: 66,
    order: 344,
    words: {
      en: 'Benjen, dead himself, could not pass the Wall',
      it: 'Benjen, morto anche lui, non poteva passare la Barriera',
    },
  },
  // Meera's page is the North group's (#2615); her season-6 card on Benjen
  // carried his intention to go on fighting past his death.
  {
    owner: 'meera-reed',
    person: 'benjen-stark',
    type: { en: 'Rescuer', it: 'Salvatore' },
    unit: 'episode',
    at: 66,
    order: 344,
    words: {
      en: 'Unable to pass the Wall himself, he left them there and rode away',
      it: 'Non potendo passare la Barriera, li ha lasciati lì e se n’è andato a cavallo',
    },
  },
]

/** Each owner's snapshots: the people the page shows from each count. */
const STEPS: Record<string, { at: number; shown: string[] }[]> = {
  'sandor-clegane': [
    {
      at: 61,
      shown: [
        'beric-dondarrion',
        'thoros-of-myr',
        'sally',
        'arya-stark',
        'gregor-clegane',
      ],
    },
    {
      at: 65,
      shown: [
        'jon-snow',
        'beric-dondarrion',
        'thoros-of-myr',
        'arya-stark',
        'gregor-clegane',
      ],
    },
    {
      at: 66,
      shown: [
        'thoros-of-myr',
        'beric-dondarrion',
        'tormund',
        'jon-snow',
        'arya-stark',
      ],
    },
    {
      at: 67,
      shown: [
        'gregor-clegane',
        'brienne-of-tarth',
        'jon-snow',
        'beric-dondarrion',
        'thoros-of-myr',
      ],
    },
  ],
  'beric-dondarrion': [
    {
      at: 61,
      shown: [
        'sandor-clegane',
        'thoros-of-myr',
        'arya-stark',
        'gendry',
        'melisandre',
      ],
    },
    {
      at: 65,
      shown: [
        'jon-snow',
        'gendry',
        'tormund',
        'sandor-clegane',
        'thoros-of-myr',
      ],
    },
    {
      at: 66,
      shown: [
        'thoros-of-myr',
        'jon-snow',
        'sandor-clegane',
        'gendry',
        'tormund',
      ],
    },
    {
      at: 67,
      shown: [
        'tormund',
        'thoros-of-myr',
        'jon-snow',
        'sandor-clegane',
        'gendry',
      ],
    },
  ],
  'thoros-of-myr': [
    {
      at: 61,
      shown: [
        'sandor-clegane',
        'beric-dondarrion',
        'melisandre',
        'gendry',
        'arya-stark',
      ],
    },
    {
      at: 65,
      shown: [
        'jorah-mormont',
        'jon-snow',
        'gendry',
        'sandor-clegane',
        'beric-dondarrion',
      ],
    },
    {
      at: 66,
      shown: [
        'sandor-clegane',
        'beric-dondarrion',
        'jorah-mormont',
        'gendry',
        'jon-snow',
      ],
    },
  ],
  'tormund': [
    {
      at: 61,
      shown: [
        'jon-snow',
        'brienne-of-tarth',
        'davos-seaworth',
        'smalljon-umber',
        'mance-rayder',
      ],
    },
    {
      at: 65,
      shown: [
        'jon-snow',
        'jorah-mormont',
        'beric-dondarrion',
        'brienne-of-tarth',
        'mance-rayder',
      ],
    },
    {
      at: 66,
      shown: [
        'jon-snow',
        'sandor-clegane',
        'gendry',
        'brienne-of-tarth',
        'beric-dondarrion',
      ],
    },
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
  ],
  'gendry': [
    {
      at: 65,
      shown: [
        'davos-seaworth',
        'jon-snow',
        'tyrion-lannister',
        'beric-dondarrion',
        'robert-baratheon',
      ],
    },
    {
      at: 66,
      shown: [
        'jon-snow',
        'davos-seaworth',
        'tormund',
        'sandor-clegane',
        'beric-dondarrion',
      ],
    },
  ],
  'benjen-stark': [
    {
      at: 66,
      shown: [
        'jon-snow',
        'bran-stark',
        'meera-reed',
        'three-eyed-crow',
        'eddard-stark',
      ],
    },
  ],
}

/**
 * A card carried unchanged from one snapshot through a later count: the
 * earlier cards that season 7 leaves as they are, and the new ones it
 * repeats, for four episodes or more.
 */
const CARRIED: {
  from: number
  owner: string
  person: string
  through: number
}[] = [
  { owner: 'sandor-clegane', person: 'gregor-clegane', from: 37, through: 65 },
  { owner: 'sandor-clegane', person: 'arya-stark', from: 40, through: 66 },
  { owner: 'sandor-clegane', person: 'sally', from: 61, through: 64 },
  {
    owner: 'sandor-clegane',
    person: 'beric-dondarrion',
    from: 61,
    through: 65,
  },
  { owner: 'sandor-clegane', person: 'thoros-of-myr', from: 61, through: 65 },
  {
    owner: 'sandor-clegane',
    person: 'beric-dondarrion',
    from: 66,
    through: 69,
  },
  { owner: 'sandor-clegane', person: 'thoros-of-myr', from: 66, through: 73 },
  { owner: 'sandor-clegane', person: 'gregor-clegane', from: 67, through: 73 },
  {
    owner: 'sandor-clegane',
    person: 'brienne-of-tarth',
    from: 67,
    through: 69,
  },
  { owner: 'sandor-clegane', person: 'jon-snow', from: 67, through: 67 },
  { owner: 'beric-dondarrion', person: 'thoros-of-myr', from: 25, through: 65 },
  { owner: 'beric-dondarrion', person: 'arya-stark', from: 58, through: 64 },
  { owner: 'beric-dondarrion', person: 'gendry', from: 58, through: 64 },
  { owner: 'beric-dondarrion', person: 'melisandre', from: 58, through: 64 },
  {
    owner: 'beric-dondarrion',
    person: 'sandor-clegane',
    from: 61,
    through: 65,
  },
  { owner: 'beric-dondarrion', person: 'thoros-of-myr', from: 66, through: 73 },
  { owner: 'beric-dondarrion', person: 'jon-snow', from: 66, through: 67 },
  {
    owner: 'beric-dondarrion',
    person: 'sandor-clegane',
    from: 66,
    through: 69,
  },
  { owner: 'beric-dondarrion', person: 'gendry', from: 66, through: 73 },
  { owner: 'beric-dondarrion', person: 'tormund', from: 67, through: 69 },
  { owner: 'thoros-of-myr', person: 'beric-dondarrion', from: 25, through: 65 },
  { owner: 'thoros-of-myr', person: 'arya-stark', from: 27, through: 64 },
  { owner: 'thoros-of-myr', person: 'melisandre', from: 58, through: 64 },
  { owner: 'thoros-of-myr', person: 'gendry', from: 58, through: 64 },
  { owner: 'thoros-of-myr', person: 'sandor-clegane', from: 61, through: 65 },
  { owner: 'thoros-of-myr', person: 'jon-snow', from: 65, through: 67 },
  { owner: 'thoros-of-myr', person: 'sandor-clegane', from: 66, through: 73 },
  { owner: 'thoros-of-myr', person: 'beric-dondarrion', from: 66, through: 69 },
  { owner: 'thoros-of-myr', person: 'jorah-mormont', from: 66, through: 73 },
  { owner: 'thoros-of-myr', person: 'gendry', from: 66, through: 73 },
  { owner: 'tormund', person: 'mance-rayder', from: 51, through: 65 },
  { owner: 'tormund', person: 'davos-seaworth', from: 59, through: 64 },
  { owner: 'tormund', person: 'smalljon-umber', from: 59, through: 64 },
  { owner: 'tormund', person: 'jon-snow', from: 61, through: 64 },
  { owner: 'tormund', person: 'brienne-of-tarth', from: 61, through: 72 },
  { owner: 'tormund', person: 'sandor-clegane', from: 66, through: 73 },
  { owner: 'tormund', person: 'jon-snow', from: 66, through: 67 },
  { owner: 'tormund', person: 'beric-dondarrion', from: 67, through: 69 },
  { owner: 'tormund', person: 'night-king', from: 67, through: 69 },
  { owner: 'gendry', person: 'robert-baratheon', from: 27, through: 65 },
  { owner: 'gendry', person: 'melisandre', from: 30, through: 64 },
  { owner: 'gendry', person: 'stannis-baratheon', from: 30, through: 64 },
  { owner: 'gendry', person: 'davos-seaworth', from: 30, through: 64 },
  { owner: 'gendry', person: 'jon-snow', from: 66, through: 67 },
  { owner: 'gendry', person: 'davos-seaworth', from: 66, through: 73 },
  { owner: 'gendry', person: 'tormund', from: 66, through: 73 },
  { owner: 'gendry', person: 'sandor-clegane', from: 66, through: 73 },
  { owner: 'gendry', person: 'beric-dondarrion', from: 66, through: 73 },
  { owner: 'benjen-stark', person: 'eddard-stark', from: 9, through: 73 },
  { owner: 'benjen-stark', person: 'three-eyed-crow', from: 56, through: 73 },
  { owner: 'benjen-stark', person: 'meera-reed', from: 60, through: 65 },
  { owner: 'benjen-stark', person: 'meera-reed', from: 66, through: 73 },
  { owner: 'benjen-stark', person: 'jon-snow', from: 60, through: 65 },
  { owner: 'benjen-stark', person: 'jon-snow', from: 66, through: 73 },
  { owner: 'benjen-stark', person: 'bran-stark', from: 60, through: 65 },
  { owner: 'benjen-stark', person: 'bran-stark', from: 66, through: 73 },
]

/** The show's last episode, and the books' last site chapter. */
const SHOW_END = 73

/**
 * The owners whose people a season-8 snapshot of the Long Night (#2646)
 * changes, and the episode it does; their season-7 pages hold until the count
 * before. thronesSeason8LongNightRelationships.test.ts checks them from there.
 */
const SEASON_8_PAGES: Record<string, number> = {
  'beric-dondarrion': 70,
  'sandor-clegane': 70,
}
const BOOKS_END = 344

/**
 * Each owner's book page at the books' end, which season 7 leaves as it
 * was.
 */
const BOOK_PAGES: Record<string, string[]> = {
  'sandor-clegane': [
    'arya-stark',
    'polliver',
    'tickler',
    'gregor-clegane',
    'sansa-stark',
  ],
  'beric-dondarrion': [
    'thoros-of-myr',
    'edric-dayne',
    'ghost-of-high-heart',
    'arya-stark',
    'gendry',
  ],
  'thoros-of-myr': [
    'brienne-of-tarth',
    'beric-dondarrion',
    'catelyn-stark',
    'sandor-clegane',
    'arya-stark',
  ],
  'tormund': [
    'jon-snow',
    'gerrick-kingsblood',
    'val',
    'mance-rayder',
    'stannis-baratheon',
  ],
  'gendry': [
    'brienne-of-tarth',
    'biter',
    'beric-dondarrion',
    'catelyn-stark',
    'arya-stark',
  ],
  'benjen-stark': ['jon-snow', 'eddard-stark', 'tyrion-lannister'],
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
  'Game of Thrones seventh-stage Beyond the Wall relationships in %s',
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
