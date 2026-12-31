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

// The eighth stage's King's Landing, its returning characters (#2650): the
// season-8 snapshots of Cersei, Euron, Qyburn, the Mountain, Jaime, Tyrion,
// Arya, the Hound and Bronn, each the show's alone, at the episodes of their
// King's Landing scenes. Every row is written from the scene, as the Game of
// Thrones Wiki's synopses of "Winterfell" (68), "The Last of the Starks" (71)
// and "The Bells" (72) tell it, with its Alanna page. A card that
// replaces one of the season-8 sweep's (#2634) keeps that card's opening
// words and type, which thronesSeason8StaleCards.test.ts pins; `words` here
// are the words this issue adds. `order` is chapter 344, the books' last,
// which only orders a show entry. Cersei, Jaime, Euron, Qyburn, the Mountain
// and the Hound die at 72, so no card they keep to 73 gives a living title.
const PINS: (RelationshipPin & { type: Record<Locale, string> })[] = [
  {
    owner: 'cersei-lannister',
    person: 'euron-greyjoy',
    type: { en: 'Ally', it: 'Alleato' },
    unit: 'episode',
    at: 68,
    order: 344,
    words: {
      en: 'but not the elephants Cersei had been told to expect',
      it: 'ma non gli elefanti che le avevano annunciato',
    },
  },
  {
    owner: 'cersei-lannister',
    person: 'euron-greyjoy',
    type: { en: 'Ally', it: 'Alleato' },
    unit: 'episode',
    at: 71,
    order: 344,
    words: {
      en: 'Surprised, Euron looked to Qyburn, who nodded',
      it: 'Sorpreso, Euron ha guardato Qyburn, che ha annuito',
    },
  },
  {
    owner: 'cersei-lannister',
    person: 'euron-greyjoy',
    type: { en: 'Ally', it: 'Alleato' },
    unit: 'episode',
    at: 72,
    order: 344,
    words: {
      en: 'later told him that their child would rule the land and the sea',
      it: 'il loro figlio avrebbe regnato sulla terra e sul mare',
    },
  },
  {
    owner: 'cersei-lannister',
    person: 'missandei',
    type: {
      en: 'Prisoner she had killed',
      it: 'Prigioniera fatta uccidere da lei',
    },
    unit: 'episode',
    at: 71,
    order: 344,
    words: {
      en: 'told Missandei to say her last words',
      it: 'ha detto a Missandei di pronunciare le sue ultime parole',
    },
  },
  {
    owner: 'cersei-lannister',
    person: 'tyrion-lannister',
    type: { en: 'Brother', it: 'Fratello' },
    unit: 'episode',
    at: 71,
    order: 344,
    words: {
      en: 'begged her to think of her unborn child',
      it: 'la implorava di pensare al figlio che aspettava',
    },
  },
  {
    owner: 'cersei-lannister',
    person: 'jaime-lannister',
    type: { en: 'Brother and lover', it: 'Fratello e amante' },
    unit: 'episode',
    at: 72,
    order: 344,
    words: {
      en: 'died in each other’s arms when the ceiling caved in',
      it: 'sono morti abbracciati quando il soffitto è crollato',
    },
  },
  {
    owner: 'euron-greyjoy',
    person: 'cersei-lannister',
    type: { en: 'Ally', it: 'Alleata' },
    unit: 'episode',
    at: 68,
    order: 344,
    words: {
      en: 'boasted that he would give her a prince',
      it: 'si è vantato che le avrebbe dato un principe',
    },
  },
  {
    owner: 'euron-greyjoy',
    person: 'cersei-lannister',
    type: { en: 'Ally', it: 'Alleata' },
    unit: 'episode',
    at: 71,
    order: 344,
    words: {
      en: 'Surprised, Euron looked to Qyburn, who nodded',
      it: 'Sorpreso, Euron ha guardato Qyburn, che ha annuito',
    },
  },
  {
    owner: 'euron-greyjoy',
    person: 'cersei-lannister',
    type: { en: 'Ally', it: 'Alleata' },
    unit: 'episode',
    at: 72,
    order: 344,
    words: {
      en: 'Cersei, his ally. Euron brought the Golden Company back',
      it: 'Cersei, sua alleata. Euron ha riportato per lei',
    },
  },
  {
    owner: 'euron-greyjoy',
    person: 'jaime-lannister',
    type: { en: 'Rival', it: 'Rivale' },
    unit: 'episode',
    at: 72,
    order: 344,
    words: {
      en: 'Euron died smiling, claiming to have killed Jaime',
      it: 'Euron è morto sorridendo, sostenendo di aver ucciso Jaime',
    },
  },
  {
    owner: 'qyburn',
    person: 'bronn',
    type: { en: 'Sellsword he hired', it: 'Mercenario da lui ingaggiato' },
    unit: 'episode',
    at: 68,
    order: 344,
    words: {
      en: 'paid him in advance with a wagon of gold',
      it: 'lo ha pagato in anticipo con un carro d’oro',
    },
  },
  {
    owner: 'qyburn',
    person: 'tyrion-lannister',
    type: { en: 'Enemy', it: 'Nemico' },
    unit: 'episode',
    at: 71,
    order: 344,
    words: {
      en: 'asked for Daenerys’s surrender instead',
      it: 'ha chiesto invece la resa di Daenerys',
    },
  },
  {
    owner: 'qyburn',
    person: 'cersei-lannister',
    type: { en: 'Queen he served', it: 'Regina che serviva' },
    unit: 'episode',
    at: 72,
    order: 344,
    words: {
      en: 'convinced Cersei that all was lost and led her out',
      it: 'Qyburn ha convinto Cersei che era tutto perduto',
    },
  },
  {
    owner: 'qyburn',
    person: 'gregor-clegane',
    type: { en: 'Subject', it: 'Soggetto' },
    unit: 'episode',
    at: 72,
    order: 344,
    words: {
      en: 'When Qyburn repeated it, the Mountain smashed Qyburn’s head',
      it: 'Quando Qyburn lo ha ripetuto, la Montagna ha fracassato la testa di Qyburn',
    },
  },
  {
    owner: 'gregor-clegane',
    person: 'cersei-lannister',
    type: { en: 'Queen he guards', it: 'Regina che protegge' },
    unit: 'episode',
    at: 71,
    order: 344,
    words: {
      en: 'the Mountain beheaded Missandei above the gate',
      it: 'la Montagna ha decapitato Missandei in cima alla porta',
    },
  },
  {
    owner: 'gregor-clegane',
    person: 'cersei-lannister',
    type: { en: 'Queen he guarded', it: 'Regina che proteggeva' },
    unit: 'episode',
    at: 72,
    order: 344,
    words: {
      en: 'Gregor ignored her order to protect her, and she fled',
      it: 'la Montagna ha ignorato l’ordine di Cersei di proteggerla',
    },
  },
  {
    owner: 'gregor-clegane',
    person: 'sandor-clegane',
    type: { en: 'Brother', it: 'Fratello' },
    unit: 'episode',
    at: 72,
    order: 344,
    words: {
      en: 'tackled Gregor through a wall, and the brothers fell into the fire below',
      it: 'si è gettato con Gregor oltre un muro, nel fuoco di sotto',
    },
  },
  {
    owner: 'gregor-clegane',
    person: 'qyburn',
    type: { en: 'Healer he killed', it: 'Guaritore ucciso da lui' },
    unit: 'episode',
    at: 72,
    order: 344,
    words: {
      en: 'the Mountain smashed Qyburn’s head against a wall',
      it: 'la Montagna ha fracassato la testa di Qyburn contro un muro',
    },
  },
  {
    owner: 'bronn',
    person: 'qyburn',
    type: { en: 'Envoy who hired him', it: 'Inviato che lo ha ingaggiato' },
    unit: 'episode',
    at: 68,
    order: 344,
    words: {
      en: 'With the offer Qyburn gave him Joffrey’s crossbow',
      it: 'Qyburn gli ha consegnato la balestra di Joffrey',
    },
  },
  {
    owner: 'jaime-lannister',
    person: 'cersei-lannister',
    type: { en: 'Sister and lover', it: 'Sorella e amante' },
    unit: 'episode',
    at: 72,
    order: 344,
    words: {
      en: 'He found her in the burning Red Keep',
      it: 'L’ha trovata nella Fortezza Rossa in fiamme',
    },
  },
  {
    owner: 'jaime-lannister',
    person: 'tyrion-lannister',
    type: { en: 'Brother', it: 'Fratello' },
    unit: 'episode',
    at: 72,
    order: 344,
    words: {
      en: 'until Tyrion smuggled in the key and freed him',
      it: 'finché Tyrion non ha portato di nascosto la chiave',
    },
  },
  {
    owner: 'jaime-lannister',
    person: 'euron-greyjoy',
    type: { en: 'Rival he killed', it: 'Rivale che ha ucciso' },
    unit: 'episode',
    at: 72,
    order: 344,
    words: {
      en: 'until Jaime ran him through and went on to find her',
      it: 'finché Jaime lo ha trafitto con la spada ed è andato avanti a cercare Cersei',
    },
  },
  {
    owner: 'tyrion-lannister',
    person: 'cersei-lannister',
    type: { en: 'Sister', it: 'Sorella' },
    unit: 'episode',
    at: 71,
    order: 344,
    words: {
      en: 'he pushed past Qyburn to plead with her to surrender',
      it: 'Tyrion ha superato Qyburn per supplicarla di arrendersi',
    },
  },
  {
    owner: 'tyrion-lannister',
    person: 'cersei-lannister',
    type: { en: 'Sister', it: 'Sorella' },
    unit: 'episode',
    at: 72,
    order: 344,
    words: {
      en: 'Before the battle Tyrion sent Jaime to her',
      it: 'Prima della battaglia Tyrion le ha mandato Jaime',
    },
  },
  {
    owner: 'tyrion-lannister',
    person: 'jaime-lannister',
    type: { en: 'Brother', it: 'Fratello' },
    unit: 'episode',
    at: 72,
    order: 344,
    words: {
      en: 'Tyrion smuggled in the key and freed him',
      it: 'Tyrion ha portato di nascosto la chiave e lo ha liberato',
    },
  },
  {
    owner: 'arya-stark',
    person: 'sandor-clegane',
    type: { en: 'Late companion', it: 'Defunto compagno' },
    unit: 'episode',
    at: 72,
    order: 344,
    words: {
      en: 'She called him Sandor for the first time',
      it: 'Arya lo ha chiamato per nome per la prima volta',
    },
  },
  {
    owner: 'arya-stark',
    person: 'alanna',
    type: { en: 'Woman a husband sought', it: 'Donna cercata dal marito' },
    unit: 'episode',
    at: 72,
    order: 344,
    words: {
      en: 'her husband shouted for her and asked Arya if she had seen Alanna',
      it: 'il marito ha gridato il nome della moglie',
    },
  },
  {
    owner: 'sandor-clegane',
    person: 'arya-stark',
    type: { en: 'Former companion', it: 'Ex compagna di viaggio' },
    unit: 'episode',
    at: 72,
    order: 344,
    words: {
      en: 'Arya called him by his name for the first time',
      it: 'Arya lo ha chiamato per nome per la prima volta',
    },
  },
  {
    owner: 'sandor-clegane',
    person: 'jon-snow',
    type: { en: 'Companion', it: 'Compagno' },
    unit: 'episode',
    at: 72,
    order: 344,
    words: {
      en: 'with whom he sailed to King’s Landing',
      it: 'con cui è salpato per Approdo del Re',
    },
  },
  {
    owner: 'sandor-clegane',
    person: 'beric-dondarrion',
    type: {
      en: 'Late Brotherhood leader',
      it: 'Defunto capo della Fratellanza',
    },
    unit: 'episode',
    at: 72,
    order: 344,
    words: {
      en: 'Sandor reminded Beric that Beric was on his last life',
      it: 'Beric ha detto a Sandor che si sarebbero rivisti',
    },
  },
  {
    owner: 'sandor-clegane',
    person: 'gregor-clegane',
    type: { en: 'Brother', it: 'Fratello' },
    unit: 'episode',
    at: 72,
    order: 344,
    words: {
      en: 'Sandor cut down Cersei’s guards and faced him at last',
      it: 'Sandor ha abbattuto le guardie di Cersei e ha affrontato finalmente Gregor',
    },
  },
]

/** Each owner's snapshots from season 7's last: the people the page shows from each count. */
const STEPS: Record<string, { at: number; shown: string[] }[]> = {
  'cersei-lannister': [
    {
      at: 67,
      shown: [
        'daenerys-targaryen',
        'euron-greyjoy',
        'jaime-lannister',
        'jon-snow',
        'tyrion-lannister',
      ],
    },
    {
      at: 68,
      shown: [
        'daenerys-targaryen',
        'euron-greyjoy',
        'jaime-lannister',
        'jon-snow',
        'tyrion-lannister',
      ],
    },
    {
      at: 71,
      shown: [
        'daenerys-targaryen',
        'euron-greyjoy',
        'jaime-lannister',
        'missandei',
        'tyrion-lannister',
      ],
    },
    {
      at: 72,
      shown: [
        'daenerys-targaryen',
        'euron-greyjoy',
        'jaime-lannister',
        'missandei',
        'tyrion-lannister',
      ],
    },
  ],
  'euron-greyjoy': [
    {
      at: 67,
      shown: [
        'cersei-lannister',
        'daenerys-targaryen',
        'jon-snow',
        'theon-greyjoy',
        'tyrion-lannister',
      ],
    },
    {
      at: 68,
      shown: [
        'cersei-lannister',
        'daenerys-targaryen',
        'jon-snow',
        'theon-greyjoy',
        'tyrion-lannister',
      ],
    },
    {
      at: 71,
      shown: [
        'cersei-lannister',
        'daenerys-targaryen',
        'jon-snow',
        'theon-greyjoy',
        'tyrion-lannister',
      ],
    },
    {
      at: 72,
      shown: [
        'cersei-lannister',
        'daenerys-targaryen',
        'jaime-lannister',
        'jon-snow',
        'tyrion-lannister',
      ],
    },
  ],
  'qyburn': [
    {
      at: 67,
      shown: [
        'cersei-lannister',
        'daenerys-targaryen',
        'ellaria-sand',
        'gregor-clegane',
        'jon-snow',
      ],
    },
    {
      at: 68,
      shown: [
        'bronn',
        'cersei-lannister',
        'daenerys-targaryen',
        'gregor-clegane',
        'jon-snow',
      ],
    },
    {
      at: 71,
      shown: [
        'cersei-lannister',
        'daenerys-targaryen',
        'gregor-clegane',
        'jon-snow',
        'tyrion-lannister',
      ],
    },
    {
      at: 72,
      shown: [
        'cersei-lannister',
        'daenerys-targaryen',
        'gregor-clegane',
        'jon-snow',
        'tyrion-lannister',
      ],
    },
  ],
  'gregor-clegane': [
    {
      at: 67,
      shown: [
        'cersei-lannister',
        'jaime-lannister',
        'qyburn',
        'sandor-clegane',
        'tyrion-lannister',
      ],
    },
    {
      at: 71,
      shown: [
        'cersei-lannister',
        'jaime-lannister',
        'qyburn',
        'sandor-clegane',
        'tyrion-lannister',
      ],
    },
    {
      at: 72,
      shown: [
        'cersei-lannister',
        'jaime-lannister',
        'qyburn',
        'sandor-clegane',
        'tyrion-lannister',
      ],
    },
  ],
  'jaime-lannister': [
    {
      at: 67,
      shown: [
        'brienne-of-tarth',
        'bronn',
        'cersei-lannister',
        'euron-greyjoy',
        'tyrion-lannister',
      ],
    },
    {
      at: 68,
      shown: [
        'bran-stark',
        'brienne-of-tarth',
        'cersei-lannister',
        'euron-greyjoy',
        'tyrion-lannister',
      ],
    },
    {
      at: 69,
      shown: [
        'bran-stark',
        'brienne-of-tarth',
        'cersei-lannister',
        'daenerys-targaryen',
        'tyrion-lannister',
      ],
    },
    {
      at: 72,
      shown: [
        'brienne-of-tarth',
        'cersei-lannister',
        'daenerys-targaryen',
        'euron-greyjoy',
        'tyrion-lannister',
      ],
    },
  ],
  'tyrion-lannister': [
    {
      at: 67,
      shown: [
        'cersei-lannister',
        'daenerys-targaryen',
        'jaime-lannister',
        'jon-snow',
        'varys',
      ],
    },
    {
      at: 68,
      shown: [
        'cersei-lannister',
        'daenerys-targaryen',
        'jaime-lannister',
        'jon-snow',
        'varys',
      ],
    },
    {
      at: 71,
      shown: [
        'cersei-lannister',
        'daenerys-targaryen',
        'jaime-lannister',
        'jon-snow',
        'varys',
      ],
    },
    {
      at: 72,
      shown: [
        'cersei-lannister',
        'daenerys-targaryen',
        'jaime-lannister',
        'jon-snow',
        'varys',
      ],
    },
    {
      at: 73,
      shown: [
        'cersei-lannister',
        'daenerys-targaryen',
        'jaime-lannister',
        'jon-snow',
        'varys',
      ],
    },
  ],
  'arya-stark': [
    {
      at: 67,
      shown: [
        'bran-stark',
        'brienne-of-tarth',
        'jon-snow',
        'petyr-baelish',
        'sansa-stark',
      ],
    },
    {
      at: 68,
      shown: [
        'bran-stark',
        'gendry',
        'jon-snow',
        'sandor-clegane',
        'sansa-stark',
      ],
    },
    {
      at: 69,
      shown: [
        'bran-stark',
        'gendry',
        'jon-snow',
        'sandor-clegane',
        'sansa-stark',
      ],
    },
    {
      at: 70,
      shown: [
        'beric-dondarrion',
        'jon-snow',
        'melisandre',
        'night-king',
        'sansa-stark',
      ],
    },
    {
      at: 71,
      shown: [
        'beric-dondarrion',
        'jon-snow',
        'melisandre',
        'night-king',
        'sansa-stark',
      ],
    },
    {
      at: 72,
      shown: [
        'alanna',
        'jon-snow',
        'night-king',
        'sandor-clegane',
        'sansa-stark',
      ],
    },
  ],
  'sandor-clegane': [
    {
      at: 67,
      shown: [
        'beric-dondarrion',
        'brienne-of-tarth',
        'gregor-clegane',
        'jon-snow',
        'thoros-of-myr',
      ],
    },
    {
      at: 68,
      shown: [
        'beric-dondarrion',
        'brienne-of-tarth',
        'gregor-clegane',
        'jon-snow',
        'thoros-of-myr',
      ],
    },
    {
      at: 70,
      shown: [
        'arya-stark',
        'beric-dondarrion',
        'gregor-clegane',
        'jon-snow',
        'thoros-of-myr',
      ],
    },
    {
      at: 72,
      shown: [
        'arya-stark',
        'beric-dondarrion',
        'gregor-clegane',
        'jon-snow',
        'thoros-of-myr',
      ],
    },
  ],
  'bronn': [
    {
      at: 67,
      shown: [
        'daenerys-targaryen',
        'jaime-lannister',
        'podrick-payne',
        'tyrion-lannister',
      ],
    },
    {
      at: 68,
      shown: [
        'daenerys-targaryen',
        'jaime-lannister',
        'podrick-payne',
        'qyburn',
        'tyrion-lannister',
      ],
    },
    {
      at: 71,
      shown: [
        'daenerys-targaryen',
        'jaime-lannister',
        'podrick-payne',
        'qyburn',
        'tyrion-lannister',
      ],
    },
    {
      at: 73,
      shown: [
        'daenerys-targaryen',
        'jaime-lannister',
        'podrick-payne',
        'qyburn',
        'tyrion-lannister',
      ],
    },
  ],
}

/**
 * A card carried unchanged from the count that opens it through a later one:
 * to the count before the snapshot that drops or rewrites it, or the show's
 * end. A card opened before season 8 is listed from its own first count.
 */
const CARRIED: {
  from: number
  owner: string
  person: string
  through: number
}[] = [
  {
    owner: 'cersei-lannister',
    person: 'tyrion-lannister',
    from: 67,
    through: 70,
  },
  {
    owner: 'cersei-lannister',
    person: 'jaime-lannister',
    from: 67,
    through: 71,
  },
  {
    owner: 'cersei-lannister',
    person: 'daenerys-targaryen',
    from: 67,
    through: 71,
  },
  { owner: 'cersei-lannister', person: 'euron-greyjoy', from: 68, through: 70 },
  { owner: 'cersei-lannister', person: 'jon-snow', from: 68, through: 70 },
  { owner: 'cersei-lannister', person: 'euron-greyjoy', from: 71, through: 71 },
  {
    owner: 'cersei-lannister',
    person: 'tyrion-lannister',
    from: 71,
    through: 73,
  },
  { owner: 'cersei-lannister', person: 'missandei', from: 71, through: 73 },
  {
    owner: 'cersei-lannister',
    person: 'jaime-lannister',
    from: 72,
    through: 73,
  },
  { owner: 'cersei-lannister', person: 'euron-greyjoy', from: 72, through: 73 },
  {
    owner: 'cersei-lannister',
    person: 'daenerys-targaryen',
    from: 72,
    through: 73,
  },
  { owner: 'euron-greyjoy', person: 'theon-greyjoy', from: 67, through: 71 },
  { owner: 'euron-greyjoy', person: 'tyrion-lannister', from: 67, through: 71 },
  {
    owner: 'euron-greyjoy',
    person: 'daenerys-targaryen',
    from: 67,
    through: 71,
  },
  { owner: 'euron-greyjoy', person: 'jon-snow', from: 67, through: 71 },
  { owner: 'euron-greyjoy', person: 'cersei-lannister', from: 68, through: 70 },
  { owner: 'euron-greyjoy', person: 'cersei-lannister', from: 71, through: 71 },
  { owner: 'euron-greyjoy', person: 'cersei-lannister', from: 72, through: 73 },
  { owner: 'euron-greyjoy', person: 'jaime-lannister', from: 72, through: 73 },
  { owner: 'euron-greyjoy', person: 'tyrion-lannister', from: 72, through: 73 },
  {
    owner: 'euron-greyjoy',
    person: 'daenerys-targaryen',
    from: 72,
    through: 73,
  },
  { owner: 'euron-greyjoy', person: 'jon-snow', from: 72, through: 73 },
  { owner: 'qyburn', person: 'daenerys-targaryen', from: 62, through: 71 },
  { owner: 'qyburn', person: 'gregor-clegane', from: 62, through: 71 },
  { owner: 'qyburn', person: 'cersei-lannister', from: 67, through: 71 },
  { owner: 'qyburn', person: 'jon-snow', from: 67, through: 71 },
  { owner: 'qyburn', person: 'bronn', from: 68, through: 70 },
  { owner: 'qyburn', person: 'tyrion-lannister', from: 71, through: 73 },
  { owner: 'qyburn', person: 'cersei-lannister', from: 72, through: 73 },
  { owner: 'qyburn', person: 'jon-snow', from: 72, through: 73 },
  { owner: 'qyburn', person: 'daenerys-targaryen', from: 72, through: 73 },
  { owner: 'qyburn', person: 'gregor-clegane', from: 72, through: 73 },
  { owner: 'gregor-clegane', person: 'qyburn', from: 52, through: 71 },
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
  {
    owner: 'gregor-clegane',
    person: 'cersei-lannister',
    from: 71,
    through: 71,
  },
  {
    owner: 'gregor-clegane',
    person: 'cersei-lannister',
    from: 72,
    through: 73,
  },
  { owner: 'gregor-clegane', person: 'sandor-clegane', from: 72, through: 73 },
  {
    owner: 'gregor-clegane',
    person: 'tyrion-lannister',
    from: 72,
    through: 73,
  },
  { owner: 'gregor-clegane', person: 'jaime-lannister', from: 72, through: 73 },
  { owner: 'gregor-clegane', person: 'qyburn', from: 72, through: 73 },
  {
    owner: 'jaime-lannister',
    person: 'tyrion-lannister',
    from: 67,
    through: 68,
  },
  {
    owner: 'jaime-lannister',
    person: 'brienne-of-tarth',
    from: 67,
    through: 68,
  },
  { owner: 'jaime-lannister', person: 'euron-greyjoy', from: 67, through: 68 },
  {
    owner: 'jaime-lannister',
    person: 'cersei-lannister',
    from: 67,
    through: 71,
  },
  { owner: 'jaime-lannister', person: 'bran-stark', from: 68, through: 68 },
  { owner: 'jaime-lannister', person: 'bran-stark', from: 69, through: 71 },
  {
    owner: 'jaime-lannister',
    person: 'tyrion-lannister',
    from: 69,
    through: 71,
  },
  {
    owner: 'jaime-lannister',
    person: 'brienne-of-tarth',
    from: 69,
    through: 73,
  },
  {
    owner: 'jaime-lannister',
    person: 'daenerys-targaryen',
    from: 69,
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
  { owner: 'tyrion-lannister', person: 'varys', from: 65, through: 71 },
  {
    owner: 'tyrion-lannister',
    person: 'cersei-lannister',
    from: 67,
    through: 70,
  },
  {
    owner: 'tyrion-lannister',
    person: 'jaime-lannister',
    from: 67,
    through: 71,
  },
  {
    owner: 'tyrion-lannister',
    person: 'daenerys-targaryen',
    from: 67,
    through: 72,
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
  { owner: 'arya-stark', person: 'bran-stark', from: 64, through: 69 },
  { owner: 'arya-stark', person: 'sansa-stark', from: 67, through: 69 },
  { owner: 'arya-stark', person: 'gendry', from: 68, through: 68 },
  { owner: 'arya-stark', person: 'sandor-clegane', from: 68, through: 69 },
  { owner: 'arya-stark', person: 'jon-snow', from: 68, through: 70 },
  { owner: 'arya-stark', person: 'gendry', from: 69, through: 69 },
  { owner: 'arya-stark', person: 'beric-dondarrion', from: 70, through: 71 },
  { owner: 'arya-stark', person: 'melisandre', from: 70, through: 71 },
  { owner: 'arya-stark', person: 'night-king', from: 70, through: 73 },
  { owner: 'arya-stark', person: 'sansa-stark', from: 70, through: 73 },
  { owner: 'arya-stark', person: 'jon-snow', from: 71, through: 73 },
  { owner: 'arya-stark', person: 'sandor-clegane', from: 72, through: 73 },
  { owner: 'arya-stark', person: 'alanna', from: 72, through: 73 },
  {
    owner: 'sandor-clegane',
    person: 'beric-dondarrion',
    from: 66,
    through: 69,
  },
  { owner: 'sandor-clegane', person: 'thoros-of-myr', from: 66, through: 73 },
  {
    owner: 'sandor-clegane',
    person: 'brienne-of-tarth',
    from: 67,
    through: 69,
  },
  { owner: 'sandor-clegane', person: 'gregor-clegane', from: 67, through: 71 },
  { owner: 'sandor-clegane', person: 'jon-snow', from: 68, through: 71 },
  { owner: 'sandor-clegane', person: 'arya-stark', from: 70, through: 71 },
  {
    owner: 'sandor-clegane',
    person: 'beric-dondarrion',
    from: 70,
    through: 71,
  },
  { owner: 'sandor-clegane', person: 'gregor-clegane', from: 72, through: 73 },
  { owner: 'sandor-clegane', person: 'arya-stark', from: 72, through: 73 },
  { owner: 'sandor-clegane', person: 'jon-snow', from: 72, through: 73 },
  {
    owner: 'sandor-clegane',
    person: 'beric-dondarrion',
    from: 72,
    through: 73,
  },
  { owner: 'bronn', person: 'daenerys-targaryen', from: 64, through: 70 },
  { owner: 'bronn', person: 'tyrion-lannister', from: 67, through: 72 },
  { owner: 'bronn', person: 'podrick-payne', from: 67, through: 72 },
  { owner: 'bronn', person: 'jaime-lannister', from: 67, through: 73 },
  { owner: 'bronn', person: 'qyburn', from: 68, through: 73 },
  { owner: 'bronn', person: 'daenerys-targaryen', from: 71, through: 73 },
  { owner: 'bronn', person: 'tyrion-lannister', from: 73, through: 73 },
  { owner: 'bronn', person: 'podrick-payne', from: 73, through: 73 },
]

/**
 * Each owner's book page at the books' end, which season 8 leaves as it was:
 * the cards of A Dance with Dragons and earlier.
 */
const BOOK_PAGES: Record<string, string[]> = {
  'cersei-lannister': [
    'kevan-lannister',
    'tommen-baratheon',
    'robert-strong',
    'taena-merryweather',
    'jaime-lannister',
  ],
  'euron-greyjoy': [
    'victarion-greyjoy',
    'daenerys-targaryen',
    'asha-greyjoy',
    'aeron-greyjoy',
  ],
  'qyburn': [
    'gregor-clegane',
    'cersei-lannister',
    'robert-strong',
    'kevan-lannister',
    'pycelle',
  ],
  'gregor-clegane': [
    'cersei-lannister',
    'tyrion-lannister',
    'oberyn-martell',
    'pycelle',
    'tywin-lannister',
  ],
  'jaime-lannister': [
    'edmure-tully',
    'brynden-tully',
    'jeyne-westerling',
    'cersei-lannister',
    'brienne-of-tarth',
  ],
  'tyrion-lannister': [
    'cersei-lannister',
    'ben-plumm',
    'jorah-mormont',
    'yezzan-zo-qaggaz',
    'daenerys-targaryen',
  ],
  'arya-stark': ['jaqen-hghar', 'catelyn-stark', 'dareon', 'waif', 'brusco'],
  'sandor-clegane': [
    'sansa-stark',
    'arya-stark',
    'polliver',
    'tickler',
    'gregor-clegane',
  ],
  'bronn': [
    'tyrion-lannister',
    'balman-byrch',
    'falyse-stokeworth',
    'lollys-stokeworth',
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
  'Game of Thrones eighth-stage King’s Landing, returning characters, in %s',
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
