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

// The eighth stage's Winterfell before the battle, its returning characters
// (#2642): the season-8 cards of "Winterfell" (68) and "A Knight of the Seven
// Kingdoms" (69), each the show's alone. Every row is written from the scene,
// as the Game of Thrones Wiki's synopses of the two episodes tell it: the
// armies' arrival, Sam telling Jon whose son he is, Jaime's arrival and
// trial, Jon telling Daenerys in the crypts, Brienne's knighting, Arya and
// Gendry, and Theon's return. `order` is chapter 344, the books' last, which
// only orders a show entry. `type` is the card's type from that scene. Where
// a season-8 sweep snapshot (#2634, thronesSeason8StaleCards.test.ts) shares
// a count, the group's cards are merged into it, and each later sweep
// snapshot copies the group's page with its own stale card swapped; STEPS
// repeats those for the whole page each one shows. Grey Worm's card on
// Missandei and Podrick's on Brienne are rewritten at the sweep's own counts
// (71, 73), keeping the sweep's words. RETYPED holds the cards retyped with
// their words unchanged: Sansa's card on Daenerys in the sweep's last
// snapshot (73). From "The Long
// Night" (70) eight of these pages are the Long Night group's (#2646,
// thronesSeason8LongNightRelationships.test.ts), built on this group's pages
// at 69; STEPS and CARRIED follow them to the show's end.
const PINS: (RelationshipPin & { type: Record<Locale, string> })[] = [
  {
    owner: 'arya-stark',
    person: 'gendry',
    type: { en: 'Old friend', it: 'Vecchio amico' },
    unit: 'episode',
    at: 68,
    order: 344,
    words: {
      en: 'that it was good to see him',
      it: 'gli ha detto che era bello rivederlo',
    },
  },
  {
    owner: 'arya-stark',
    person: 'sandor-clegane',
    type: { en: 'Man she left to die', it: 'Uomo che ha lasciato a morire' },
    unit: 'episode',
    at: 68,
    order: 344,
    words: {
      en: 'and he went off on good terms',
      it: 'lui se n’è andato in buoni rapporti',
    },
  },
  {
    owner: 'bran-stark',
    person: 'jaime-lannister',
    type: { en: 'Man who pushed him', it: 'Uomo che l’ha spinto' },
    unit: 'episode',
    at: 68,
    order: 344,
    words: {
      en: 'Jaime rode in and saw him there',
      it: 'arrivato a cavallo e lo ha visto',
    },
  },
  {
    owner: 'daenerys-targaryen',
    person: 'samwell-tarly',
    type: { en: 'Jon’s friend', it: 'Amico di Jon' },
    unit: 'episode',
    at: 68,
    order: 344,
    words: { en: 'Sam left in tears', it: 'Sam se n’è andato in lacrime' },
  },
  {
    owner: 'daenerys-targaryen',
    person: 'sansa-stark',
    type: { en: 'Jon’s sister', it: 'Sorella di Jon' },
    unit: 'episode',
    at: 68,
    order: 344,
    words: {
      en: 'Jon that Sansa did not like her',
      it: 'a Jon di non piacere a Sansa',
    },
  },
  {
    owner: 'gendry',
    person: 'arya-stark',
    type: { en: 'Old friend', it: 'Vecchia amica' },
    unit: 'episode',
    at: 68,
    order: 344,
    words: {
      en: 'that it was good to see him',
      it: 'gli ha detto che era bello rivederlo',
    },
  },
  {
    owner: 'jaime-lannister',
    person: 'bran-stark',
    type: {
      en: 'Boy he threw from a tower',
      it: 'Ragazzo gettato da lui da una torre',
    },
    unit: 'episode',
    at: 68,
    order: 344,
    words: {
      en: 'Bran waiting for him in the courtyard',
      it: 'ha trovato Bran ad aspettarlo nel cortile',
    },
  },
  {
    owner: 'jon-snow',
    person: 'arya-stark',
    type: { en: 'Cousin', it: 'Cugina' },
    unit: 'episode',
    at: 68,
    order: 344,
    words: {
      en: 'to forget that he was family too',
      it: 'dimenticare che anche lui era della famiglia',
    },
  },
  {
    owner: 'jon-snow',
    person: 'samwell-tarly',
    type: { en: 'Friend', it: 'Amico' },
    unit: 'episode',
    at: 68,
    order: 344,
    words: {
      en: 'believe that Eddard had lied to him',
      it: 'voleva credere che Eddard gli avesse mentito',
    },
  },
  {
    owner: 'samwell-tarly',
    person: 'jon-snow',
    type: { en: 'Friend', it: 'Amico' },
    unit: 'episode',
    at: 68,
    order: 344,
    words: {
      en: 'the true heir to the Iron Throne',
      it: 'il vero erede del Trono di Spade',
    },
  },
  {
    owner: 'sansa-stark',
    person: 'daenerys-targaryen',
    type: { en: 'Jon’s beloved', it: 'Amata di Jon' },
    unit: 'episode',
    at: 68,
    order: 344,
    words: {
      en: 'it for the North or for love',
      it: 'fatto per il Nord o per amore',
    },
  },
  {
    owner: 'sansa-stark',
    person: 'tyrion-lannister',
    type: { en: 'Former husband', it: 'Ex marito' },
    unit: 'episode',
    at: 68,
    order: 344,
    words: {
      en: 'he was a fool to trust Cersei',
      it: 'era uno sciocco a fidarsi di Cersei',
    },
  },
  {
    owner: 'arya-stark',
    person: 'gendry',
    type: { en: 'Lover', it: 'Amante' },
    unit: 'episode',
    at: 69,
    order: 344,
    words: {
      en: 'it was like, and slept with him',
      it: 'ed è andata a letto con lui',
    },
  },
  {
    owner: 'bran-stark',
    person: 'jaime-lannister',
    type: { en: 'Man who pushed him', it: 'Uomo che l’ha spinto' },
    unit: 'episode',
    at: 69,
    order: 344,
    words: {
      en: 'help in the war against the dead',
      it: 'potesse aiutare nella guerra contro i morti',
    },
  },
  {
    owner: 'bran-stark',
    person: 'theon-greyjoy',
    type: { en: 'Protector', it: 'Protettore' },
    unit: 'episode',
    at: 69,
    order: 344,
    words: {
      en: 'with his ironborn, to atone for it',
      it: 'suoi uomini di ferro, per farsi perdonare',
    },
  },
  {
    owner: 'brienne-of-tarth',
    person: 'jaime-lannister',
    type: { en: 'Old companion', it: 'Vecchio compagno' },
    unit: 'episode',
    at: 69,
    order: 344,
    words: {
      en: 'the fire that night he knighted her',
      it: 'sera, davanti al fuoco, l’ha nominata cavaliere',
    },
  },
  {
    owner: 'daenerys-targaryen',
    person: 'jaime-lannister',
    type: { en: 'Her father’s killer', it: 'Assassino di suo padre' },
    unit: 'episode',
    at: 69,
    order: 344,
    words: {
      en: 'was needed, and Daenerys let him stay',
      it: 'uomo, e Daenerys lo ha lasciato restare',
    },
  },
  {
    owner: 'daenerys-targaryen',
    person: 'jon-snow',
    type: { en: 'Lover and nephew', it: 'Amante e nipote' },
    unit: 'episode',
    at: 69,
    order: 344,
    words: {
      en: 'the last male heir of the Targaryens',
      it: 'di Jon l’ultimo erede maschio dei Targaryen',
    },
  },
  {
    owner: 'daenerys-targaryen',
    person: 'sansa-stark',
    type: { en: 'Jon’s cousin', it: 'Cugina di Jon' },
    unit: 'episode',
    at: 69,
    order: 344,
    words: {
      en: 'North once Daenerys took the Iron Throne',
      it: 'Daenerys avesse preso il Trono di Spade',
    },
  },
  {
    owner: 'gendry',
    person: 'arya-stark',
    type: { en: 'Lover', it: 'Amante' },
    unit: 'episode',
    at: 69,
    order: 344,
    words: {
      en: 'Baratheon’s bastard son, and they slept together',
      it: 'Baratheon, e sono andati a letto insieme',
    },
  },
  {
    owner: 'gilly',
    person: 'samwell-tarly',
    type: { en: 'Partner', it: 'Compagno' },
    unit: 'episode',
    at: 69,
    order: 344,
    words: {
      en: 'three of them lay in bed together',
      it: 'i tre erano stesi a letto insieme',
    },
  },
  {
    owner: 'grey-worm',
    person: 'missandei',
    type: { en: 'Beloved', it: 'Amata' },
    unit: 'episode',
    at: 69,
    order: 344,
    words: {
      en: 'to have the Unsullied protect her people',
      it: 'far proteggere la sua gente dagli Immacolati',
    },
  },
  {
    owner: 'jaime-lannister',
    person: 'bran-stark',
    type: {
      en: 'Boy he threw from a tower',
      it: 'Ragazzo gettato da lui da una torre',
    },
    unit: 'episode',
    at: 69,
    order: 344,
    words: {
      en: 'help in the war against the dead',
      it: 'potesse aiutare nella guerra contro i morti',
    },
  },
  {
    owner: 'jaime-lannister',
    person: 'brienne-of-tarth',
    type: { en: 'Knight he made', it: 'Cavaliere da lui nominato' },
    unit: 'episode',
    at: 69,
    order: 344,
    words: {
      en: 'her, a knight of the Seven Kingdoms',
      it: 'fuoco, l’ha nominata cavaliere dei Sette Regni',
    },
  },
  {
    owner: 'jaime-lannister',
    person: 'daenerys-targaryen',
    type: {
      en: 'Daughter of the king he killed',
      it: 'Figlia del re ucciso da lui',
    },
    unit: 'episode',
    at: 69,
    order: 344,
    words: {
      en: 'let him stay and fight the dead',
      it: 'permesso di restare a combattere i morti',
    },
  },
  {
    owner: 'jaime-lannister',
    person: 'tyrion-lannister',
    type: { en: 'Brother', it: 'Fratello' },
    unit: 'episode',
    at: 69,
    order: 344,
    words: {
      en: 'what Cersei was, and loved her anyway',
      it: 'com’era Cersei, e l’aveva amata lo stesso',
    },
  },
  {
    owner: 'jon-snow',
    person: 'lyanna-stark',
    type: { en: 'Mother', it: 'Madre' },
    unit: 'episode',
    at: 69,
    order: 344,
    words: {
      en: 'told Daenerys the truth of his birth',
      it: 'a Daenerys la verità sulla propria nascita',
    },
  },
  {
    owner: 'jorah-mormont',
    person: 'lyanna-mormont',
    type: { en: 'Cousin', it: 'Cugina' },
    unit: 'episode',
    at: 69,
    order: 344,
    words: {
      en: 'and he let her choose for herself',
      it: 'e lui l’ha lasciata libera di scegliere',
    },
  },
  {
    owner: 'jorah-mormont',
    person: 'samwell-tarly',
    type: { en: 'Healer', it: 'Guaritore' },
    unit: 'episode',
    at: 69,
    order: 344,
    words: {
      en: 'he would use it in Jeor’s memory',
      it: 'che l’avrebbe usata in memoria di Jeor',
    },
  },
  {
    owner: 'lyanna-mormont',
    person: 'jorah-mormont',
    type: { en: 'Cousin', it: 'Cugino' },
    unit: 'episode',
    at: 69,
    order: 344,
    words: {
      en: 'she would fight with the rest',
      it: 'avrebbe combattuto con gli altri',
    },
  },
  {
    owner: 'missandei',
    person: 'grey-worm',
    type: { en: 'Beloved', it: 'Amato' },
    unit: 'episode',
    at: 69,
    order: 344,
    words: {
      en: 'Before the battle she kissed him goodbye',
      it: 'lei lo ha salutato con un bacio',
    },
  },
  {
    owner: 'podrick-payne',
    person: 'brienne-of-tarth',
    type: { en: 'Lady he squires for', it: 'Lady di cui è scudiero' },
    unit: 'episode',
    at: 69,
    order: 344,
    words: {
      en: 'gave her a nod, and Brienne knelt',
      it: 'un cenno, e Brienne si è inginocchiata',
    },
  },
  {
    owner: 'samwell-tarly',
    person: 'gilly',
    type: { en: 'Partner', it: 'Compagna' },
    unit: 'episode',
    at: 69,
    order: 344,
    words: {
      en: 'three of them lay in bed together',
      it: 'i tre erano stesi a letto insieme',
    },
  },
  {
    owner: 'samwell-tarly',
    person: 'jorah-mormont',
    type: { en: 'Man he cured', it: 'Uomo che ha guarito' },
    unit: 'episode',
    at: 69,
    order: 344,
    words: {
      en: 'of a father to Sam than Randyll',
      it: 'padre di quanto lo fosse stato Randyll',
    },
  },
  {
    owner: 'sansa-stark',
    person: 'daenerys-targaryen',
    type: { en: 'Jon’s beloved', it: 'Amata di Jon' },
    unit: 'episode',
    at: 69,
    order: 344,
    words: {
      en: 'and Theon’s arrival cut the talk short',
      it: 'l’arrivo di Theon ha interrotto il discorso',
    },
  },
  {
    owner: 'sansa-stark',
    person: 'jaime-lannister',
    type: { en: 'Former enemy', it: 'Ex nemico' },
    unit: 'episode',
    at: 69,
    order: 344,
    words: {
      en: 'and Sansa agreed to let him stay',
      it: 'e Sansa ha accettato che Jaime restasse',
    },
  },
  {
    owner: 'sansa-stark',
    person: 'theon-greyjoy',
    type: { en: 'Rescuer', it: 'Salvatore' },
    unit: 'episode',
    at: 69,
    order: 344,
    words: {
      en: 'the two ate together in the courtyard',
      it: 'i due hanno mangiato insieme nel cortile',
    },
  },
  {
    owner: 'theon-greyjoy',
    person: 'bran-stark',
    type: { en: 'Eddard’s son', it: 'Figlio di Eddard' },
    unit: 'episode',
    at: 69,
    order: 344,
    words: {
      en: 'his men, to atone for taking Winterfell',
      it: 'farsi perdonare la presa di Grande Inverno',
    },
  },
  {
    owner: 'theon-greyjoy',
    person: 'sansa-stark',
    type: { en: 'Eddard’s daughter', it: 'Figlia di Eddard' },
    unit: 'episode',
    at: 69,
    order: 344,
    words: {
      en: 'battle they ate together in the courtyard',
      it: 'della battaglia hanno mangiato insieme nel cortile',
    },
  },
  {
    owner: 'gendry',
    person: 'arya-stark',
    type: { en: 'Former lover', it: 'Ex amante' },
    unit: 'episode',
    at: 71,
    order: 344,
    words: { en: 'she was not a lady', it: 'non era una lady' },
  },
  {
    owner: 'grey-worm',
    person: 'missandei',
    type: { en: 'Beloved', it: 'Amata' },
    unit: 'episode',
    at: 71,
    order: 344,
    words: {
      en: 'Missandei, then Daenerys’s interpreter',
      it: 'Missandei, allora interprete di Daenerys',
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
      en: 'The woman he squired for. By the fire',
      it: 'La donna di cui era scudiero. Davanti',
    },
  },
]

/**
 * A card the group retypes with its words unchanged, after a later scene: its
 * type before, and from, the count that retypes it.
 */
const RETYPED: {
  at: number
  before: Record<Locale, string>
  owner: string
  person: string
  type: Record<Locale, string>
}[] = [
  {
    owner: 'sansa-stark',
    person: 'daenerys-targaryen',
    at: 73,
    before: { en: 'Jon’s beloved', it: 'Amata di Jon' },
    type: { en: 'Jon’s late beloved', it: 'Defunta amata di Jon' },
  },
]

/** Each owner's season-8 snapshots: the people the page shows from each count. */
const STEPS: Record<string, { at: number; shown: string[] }[]> = {
  'arya-stark': [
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
  'bran-stark': [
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
  'daenerys-targaryen': [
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
  'gendry': [
    {
      at: 68,
      shown: [
        'arya-stark',
        'jon-snow',
        'davos-seaworth',
        'tormund',
        'sandor-clegane',
      ],
    },
    {
      at: 69,
      shown: [
        'arya-stark',
        'jon-snow',
        'davos-seaworth',
        'tormund',
        'sandor-clegane',
      ],
    },
    {
      at: 71,
      shown: [
        'arya-stark',
        'jon-snow',
        'davos-seaworth',
        'tormund',
        'sandor-clegane',
      ],
    },
  ],
  'gilly': [
    { at: 69, shown: ['samwell-tarly', 'randyll-tarly', 'aemon', 'craster'] },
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
        'daenerys-targaryen',
        'jon-snow',
        'tyrion-lannister',
        'missandei',
        'cersei-lannister',
      ],
    },
  ],
  'jaime-lannister': [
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
  'jorah-mormont': [
    {
      at: 68,
      shown: [
        'daenerys-targaryen',
        'jon-snow',
        'thoros-of-myr',
        'jeor-mormont',
        'samwell-tarly',
      ],
    },
    {
      at: 69,
      shown: [
        'daenerys-targaryen',
        'jon-snow',
        'lyanna-mormont',
        'samwell-tarly',
        'jeor-mormont',
      ],
    },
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
      at: 68,
      shown: [
        'jon-snow',
        'robett-glover',
        'wyman-manderly',
        'davos-seaworth',
        'maege-mormont',
      ],
    },
    {
      at: 69,
      shown: [
        'jorah-mormont',
        'jon-snow',
        'robett-glover',
        'wyman-manderly',
        'maege-mormont',
      ],
    },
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
  'podrick-payne': [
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
  'theon-greyjoy': [
    {
      at: 68,
      shown: [
        'jon-snow',
        'asha-greyjoy',
        'euron-greyjoy',
        'sansa-stark',
        'daenerys-targaryen',
      ],
    },
    {
      at: 69,
      shown: [
        'jon-snow',
        'asha-greyjoy',
        'euron-greyjoy',
        'sansa-stark',
        'bran-stark',
      ],
    },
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
 * A card carried unchanged, type and words, from the count that opens it
 * through a later one: to the count before the snapshot that drops or rewrites
 * it, or the show's end. Each row starts at the card's own first count.
 */
const CARRIED: {
  from: number
  owner: string
  person: string
  through: number
}[] = [
  { owner: 'arya-stark', person: 'beric-dondarrion', from: 70, through: 71 },
  { owner: 'arya-stark', person: 'bran-stark', from: 64, through: 69 },
  { owner: 'arya-stark', person: 'melisandre', from: 70, through: 70 },
  { owner: 'arya-stark', person: 'night-king', from: 70, through: 73 },
  { owner: 'arya-stark', person: 'sandor-clegane', from: 68, through: 69 },
  { owner: 'arya-stark', person: 'sansa-stark', from: 70, through: 72 },
  { owner: 'bran-stark', person: 'arya-stark', from: 70, through: 73 },
  { owner: 'bran-stark', person: 'jon-snow', from: 67, through: 72 },
  { owner: 'bran-stark', person: 'night-king', from: 70, through: 73 },
  { owner: 'bran-stark', person: 'samwell-tarly', from: 67, through: 72 },
  { owner: 'bran-stark', person: 'theon-greyjoy', from: 70, through: 72 },
  { owner: 'brienne-of-tarth', person: 'arya-stark', from: 64, through: 72 },
  {
    owner: 'brienne-of-tarth',
    person: 'jaime-lannister',
    from: 69,
    through: 70,
  },
  { owner: 'brienne-of-tarth', person: 'podrick-payne', from: 67, through: 72 },
  {
    owner: 'brienne-of-tarth',
    person: 'sandor-clegane',
    from: 67,
    through: 73,
  },
  { owner: 'brienne-of-tarth', person: 'sansa-stark', from: 66, through: 72 },
  {
    owner: 'daenerys-targaryen',
    person: 'cersei-lannister',
    from: 67,
    through: 70,
  },
  { owner: 'daenerys-targaryen', person: 'jon-snow', from: 69, through: 70 },
  {
    owner: 'daenerys-targaryen',
    person: 'jorah-mormont',
    from: 70,
    through: 70,
  },
  {
    owner: 'daenerys-targaryen',
    person: 'tyrion-lannister',
    from: 67,
    through: 71,
  },
  { owner: 'daenerys-targaryen', person: 'viserion', from: 70, through: 70 },
  { owner: 'gendry', person: 'arya-stark', from: 69, through: 70 },
  { owner: 'gendry', person: 'arya-stark', from: 71, through: 73 },
  { owner: 'gendry', person: 'davos-seaworth', from: 66, through: 73 },
  { owner: 'gendry', person: 'jon-snow', from: 68, through: 73 },
  { owner: 'gendry', person: 'sandor-clegane', from: 66, through: 73 },
  { owner: 'gendry', person: 'tormund', from: 66, through: 73 },
  { owner: 'gilly', person: 'aemon', from: 47, through: 73 },
  { owner: 'gilly', person: 'craster', from: 24, through: 73 },
  { owner: 'gilly', person: 'randyll-tarly', from: 65, through: 73 },
  { owner: 'gilly', person: 'samwell-tarly', from: 67, through: 68 },
  { owner: 'gilly', person: 'samwell-tarly', from: 69, through: 73 },
  { owner: 'grey-worm', person: 'daario-naharis', from: 60, through: 70 },
  { owner: 'grey-worm', person: 'daenerys-targaryen', from: 62, through: 71 },
  { owner: 'grey-worm', person: 'euron-greyjoy', from: 63, through: 70 },
  { owner: 'grey-worm', person: 'missandei', from: 62, through: 68 },
  { owner: 'grey-worm', person: 'missandei', from: 69, through: 70 },
  { owner: 'grey-worm', person: 'tyrion-lannister', from: 63, through: 72 },
  { owner: 'jaime-lannister', person: 'bran-stark', from: 69, through: 71 },
  {
    owner: 'jaime-lannister',
    person: 'brienne-of-tarth',
    from: 69,
    through: 70,
  },
  {
    owner: 'jaime-lannister',
    person: 'cersei-lannister',
    from: 67,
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
    person: 'tyrion-lannister',
    from: 69,
    through: 71,
  },
  { owner: 'jon-snow', person: 'arya-stark', from: 68, through: 72 },
  { owner: 'jon-snow', person: 'tyrion-lannister', from: 67, through: 70 },
  { owner: 'jon-snow', person: 'daenerys-targaryen', from: 67, through: 70 },
  { owner: 'jon-snow', person: 'lyanna-stark', from: 69, through: 71 },
  { owner: 'jon-snow', person: 'samwell-tarly', from: 68, through: 72 },
  {
    owner: 'jorah-mormont',
    person: 'daenerys-targaryen',
    from: 70,
    through: 73,
  },
  { owner: 'jorah-mormont', person: 'jeor-mormont', from: 66, through: 73 },
  { owner: 'jorah-mormont', person: 'jon-snow', from: 68, through: 73 },
  { owner: 'jorah-mormont', person: 'lyanna-mormont', from: 69, through: 73 },
  { owner: 'jorah-mormont', person: 'samwell-tarly', from: 63, through: 68 },
  { owner: 'jorah-mormont', person: 'samwell-tarly', from: 70, through: 73 },
  { owner: 'lyanna-mormont', person: 'davos-seaworth', from: 57, through: 68 },
  { owner: 'lyanna-mormont', person: 'jon-snow', from: 68, through: 73 },
  { owner: 'lyanna-mormont', person: 'jorah-mormont', from: 69, through: 73 },
  { owner: 'lyanna-mormont', person: 'maege-mormont', from: 57, through: 73 },
  { owner: 'lyanna-mormont', person: 'night-king', from: 70, through: 73 },
  { owner: 'lyanna-mormont', person: 'robett-glover', from: 61, through: 73 },
  { owner: 'lyanna-mormont', person: 'wyman-manderly', from: 60, through: 69 },
  { owner: 'missandei', person: 'daenerys-targaryen', from: 62, through: 70 },
  { owner: 'missandei', person: 'davos-seaworth', from: 64, through: 70 },
  { owner: 'missandei', person: 'grey-worm', from: 64, through: 68 },
  { owner: 'missandei', person: 'grey-worm', from: 69, through: 70 },
  { owner: 'missandei', person: 'jon-snow', from: 68, through: 70 },
  { owner: 'missandei', person: 'tyrion-lannister', from: 60, through: 70 },
  { owner: 'podrick-payne', person: 'brienne-of-tarth', from: 69, through: 72 },
  { owner: 'podrick-payne', person: 'bronn', from: 68, through: 73 },
  { owner: 'podrick-payne', person: 'sansa-stark', from: 58, through: 72 },
  { owner: 'podrick-payne', person: 'tormund', from: 61, through: 72 },
  { owner: 'podrick-payne', person: 'tyrion-lannister', from: 67, through: 72 },
  { owner: 'samwell-tarly', person: 'bran-stark', from: 67, through: 69 },
  { owner: 'samwell-tarly', person: 'eddison-tollett', from: 70, through: 72 },
  { owner: 'samwell-tarly', person: 'gilly', from: 67, through: 68 },
  { owner: 'samwell-tarly', person: 'gilly', from: 69, through: 73 },
  { owner: 'samwell-tarly', person: 'jon-snow', from: 68, through: 73 },
  { owner: 'samwell-tarly', person: 'jorah-mormont', from: 63, through: 68 },
  { owner: 'samwell-tarly', person: 'jorah-mormont', from: 70, through: 73 },
  { owner: 'samwell-tarly', person: 'randyll-tarly', from: 68, through: 72 },
  { owner: 'sansa-stark', person: 'arya-stark', from: 70, through: 72 },
  { owner: 'sansa-stark', person: 'brienne-of-tarth', from: 66, through: 72 },
  { owner: 'sansa-stark', person: 'daenerys-targaryen', from: 69, through: 72 },
  { owner: 'sansa-stark', person: 'tyrion-lannister', from: 70, through: 70 },
  { owner: 'theon-greyjoy', person: 'asha-greyjoy', from: 68, through: 73 },
  { owner: 'theon-greyjoy', person: 'bran-stark', from: 70, through: 73 },
  {
    owner: 'theon-greyjoy',
    person: 'daenerys-targaryen',
    from: 59,
    through: 68,
  },
  { owner: 'theon-greyjoy', person: 'euron-greyjoy', from: 68, through: 73 },
  { owner: 'theon-greyjoy', person: 'jon-snow', from: 68, through: 73 },
  { owner: 'theon-greyjoy', person: 'sansa-stark', from: 57, through: 68 },
  { owner: 'theon-greyjoy', person: 'sansa-stark', from: 69, through: 73 },
]

/** The show's last episode, and the books' last site chapter. */
const SHOW_END = 73
const BOOKS_END = 344

/**
 * Each owner's book page at the books' end, which season 8 leaves as it was:
 * the cards of A Dance with Dragons, or none.
 */
const BOOK_PAGES: Record<string, string[]> = {
  'arya-stark': ['jaqen-hghar', 'catelyn-stark', 'dareon', 'waif', 'brusco'],
  'bran-stark': [
    'three-eyed-crow',
    'eddard-stark',
    'hodor',
    'meera-reed',
    'jojen-reed',
  ],
  'brienne-of-tarth': [
    'gendry',
    'jaime-lannister',
    'catelyn-stark',
    'podrick-payne',
    'hyle-hunt',
  ],
  'daenerys-targaryen': [
    'daario-naharis',
    'hizdahr-zo-loraq',
    'barristan-selmy',
    'drogon',
    'quaithe',
  ],
  'gendry': [
    'arya-stark',
    'brienne-of-tarth',
    'biter',
    'beric-dondarrion',
    'catelyn-stark',
  ],
  'gilly': ['dareon', 'aemon', 'samwell-tarly', 'mance-rayder', 'jon-snow'],
  'grey-worm': [
    'daario-naharis',
    'jorah-mormont',
    'daenerys-targaryen',
    'barristan-selmy',
  ],
  'jaime-lannister': [
    'edmure-tully',
    'brynden-tully',
    'jeyne-westerling',
    'cersei-lannister',
    'brienne-of-tarth',
  ],
  'jon-snow': [
    'ramsay-snow',
    'tormund',
    'bowen-marsh',
    'wun-weg-wun-dar-wun',
    'melisandre',
  ],
  'jorah-mormont': [
    'daenerys-targaryen',
    'moqorro',
    'ben-plumm',
    'tyrion-lannister',
    'yezzan-zo-qaggaz',
  ],
  'lyanna-mormont': [],
  'missandei': [
    'kraznys-mo-nakloz',
    'mero',
    'daenerys-targaryen',
    'barristan-selmy',
    'quentyn-martell',
  ],
  'podrick-payne': [
    'tyrion-lannister',
    'catelyn-stark',
    'brienne-of-tarth',
    'hyle-hunt',
  ],
  'samwell-tarly': ['aemon', 'alleras', 'marwyn', 'gilly', 'jon-snow'],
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
/** A card's type and words at an episode, as one text. */
function cardAt(pair: [string, string], count: number, locale: Locale): string {
  const type = typeOn(pair, ['episode', count], locale) ?? ''

  return `${type} · ${cardOn(pair, ['episode', count], locale) ?? ''}`
}

/** Ids in alphabetical order. */
function byId(a: string, b: string): number {
  return a.localeCompare(b)
}

const { archive } = loadedSeries('game-of-thrones')

/** An owner's show snapshots told in season 8, as episodes. */
function seasonEightSteps(owner: string): number[] {
  const entity = archive.getCharacter(owner)
  if (entity === undefined) {
    throw new Error(`${owner} is not a character`)
  }

  return archive
    .datedOf(entity, 'relationships')
    .filter((entry) => toldIn(entry, 'episode'))
    .map(({ episode }) => episode)
    .filter((episode) => episode >= 68)
}

const OWNERS = Object.entries(STEPS).map(([owner, steps]) => ({ owner, steps }))

describe.each(LOCALES)(
  'Game of Thrones eighth-stage Winterfell, returning characters, in %s',
  (locale) => {
    checkPins(PINS, locale)

    it.each(PINS)(
      'types $owner’s card on $person at $unit $at',
      ({ owner, person, unit, at, type }) => {
        expect(typeOn([owner, person], [unit, at], locale)).toBe(type[locale])
      },
    )

    it.each(RETYPED)(
      'retypes $owner’s card on $person at episode $at',
      ({ owner, person, at, before, type }) => {
        expect(typeOn([owner, person], ['episode', at - 1], locale)).toBe(
          before[locale],
        )
        expect(typeOn([owner, person], ['episode', at], locale)).toBe(
          type[locale],
        )
      },
    )

    it.each(OWNERS)(
      'files $owner’s season-8 snapshots at the STEPS counts',
      ({ owner, steps }) => {
        expect(seasonEightSteps(owner)).toStrictEqual(steps.map(({ at }) => at))
      },
    )

    it.each(OWNERS)(
      'keeps $owner’s season-7 page until its first season-8 snapshot',
      ({ owner, steps }) => {
        const first = steps[0]?.at ?? SHOW_END + 1

        for (let count = 68; count < first; count += 1) {
          expect(
            people(owner, ['episode', count], locale),
            `${owner} at episode ${String(count)}`,
          ).toStrictEqual(people(owner, ['episode', 67], locale))
        }
      },
    )

    it.each(OWNERS)(
      'shows $owner’s season-8 cards from each snapshot to the next',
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
