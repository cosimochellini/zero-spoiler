import { describe, expect, it } from 'vitest'

import { toldIn } from '~/data/reveal'
import { type Locale, LOCALES } from '~/i18n/locales'
import { loadedSeries } from '~/test/series'
import { cardOn, people, typeOn } from '~/test/thronesRelationships'

// The season-7 cards season 8 makes untrue (#2634). Each row is a card that
// a season-8 snapshot swaps in for a stale one, at the episode whose synopsis
// on the Game of Thrones Wiki makes the old card false: "Winterfell" (68),
// "The Long Night" (70), "The Last of the Starks" (71), "The Bells" (72) and
// "The Iron Throne" (73). Jon has given up his crown by 68, so every card
// that calls him King in the North changes there. Dickon's card on Jaime
// changes at "The Dragon and the Wolf" (67), where Jaime leaves Cersei. An
// owner who dies in season 8 gets the snapshot at the death when a card of
// theirs needs rewording, worded to stay true through 73. Each
// snapshot copies the one before it with the stale card swapped, so the page
// keeps its people. `words` are new on the card at `at`; `type` is its type
// there, new at `at` unless `retyped` is false. Every entry is the show's
// alone, and docs/content-provenance/game-of-thrones-season-8-stale-cards.md
// lists every season-7 card carried to 73, changed or still true.
interface StalePin {
  at: number
  owner: string
  person: string
  retyped?: false
  type: Record<Locale, string>
  words?: Partial<Record<Locale, string>>
}

const PINS: StalePin[] = [
  {
    owner: 'dickon-tarly',
    person: 'jaime-lannister',
    at: 67,
    type: { en: 'Commander he saved', it: 'Comandante da lui salvato' },
    words: {
      en: 'then the leader of her armies',
      it: 'allora a capo dei suoi eserciti',
    },
    retyped: false,
  },
  {
    owner: 'arya-stark',
    person: 'jon-snow',
    at: 68,
    type: { en: 'Half-brother', it: 'Fratellastro' },
  },
  {
    owner: 'asha-greyjoy',
    person: 'ellaria-sand',
    at: 68,
    type: { en: 'Captured with her', it: 'Catturata con lei' },
  },
  {
    owner: 'beric-dondarrion',
    person: 'jon-snow',
    at: 68,
    type: { en: 'Companion', it: 'Compagno' },
    words: {
      en: 'Jon Snow, brought back from death',
      it: 'Jon Snow, riportato in vita come Beric',
    },
  },
  {
    owner: 'cersei-lannister',
    person: 'jon-snow',
    at: 68,
    type: { en: 'Enemy', it: 'Nemico' },
    words: {
      en: 'Jon Snow. At the Dragonpit',
      it: 'Jon Snow. Alla Fossa del Drago',
    },
  },
  {
    owner: 'daenerys-targaryen',
    person: 'jon-snow',
    at: 68,
    type: { en: 'Lover', it: 'Amante' },
    words: {
      en: 'Jon Snow, who tells Cersei',
      it: 'Jon Snow, che alla Fossa del Drago',
    },
    retyped: false,
  },
  {
    owner: 'davos-seaworth',
    person: 'jon-snow',
    at: 68,
    type: { en: 'Former King in the North', it: 'Ex Re del Nord' },
    words: {
      en: 'Jon, who comes back from beyond the Wall',
      it: 'Jon, che torna da oltre la Barriera',
    },
  },
  {
    owner: 'gendry',
    person: 'jon-snow',
    at: 68,
    type: { en: 'Former King in the North', it: 'Ex Re del Nord' },
    words: {
      en: 'Jon Snow. As the dead close in',
      it: 'Jon Snow. Mentre oltre la Barriera',
    },
  },
  {
    owner: 'jorah-mormont',
    person: 'jon-snow',
    at: 68,
    type: { en: 'Companion', it: 'Compagno' },
    words: {
      en: 'Jon Snow, named King in the North',
      it: 'Jon Snow, proclamato Re del Nord',
    },
  },
  {
    owner: 'lyanna-mormont',
    person: 'jon-snow',
    at: 68,
    type: { en: 'King she hailed', it: 'Re che lei ha acclamato' },
    words: {
      en: 'Jon, whom she hailed as king',
      it: 'Jon, che lei ha acclamato re',
    },
  },
  {
    owner: 'melisandre',
    person: 'jon-snow',
    at: 68,
    type: {
      en: 'Man she brought back',
      it: 'Uomo che lei ha riportato in vita',
    },
  },
  {
    owner: 'missandei',
    person: 'jon-snow',
    at: 68,
    type: { en: 'Acquaintance', it: 'Conoscente' },
    words: {
      en: 'Jon Snow, whom she meets on Dragonstone',
      it: 'Jon Snow, che Missandei incontra a Roccia del Drago',
    },
  },
  {
    owner: 'ned-umber',
    person: 'jon-snow',
    at: 68,
    type: { en: 'King he knelt to', it: 'Re davanti a cui si è inginocchiato' },
    words: { en: 'Jon, newly named king', it: 'Jon, appena proclamato re' },
  },
  {
    owner: 'ned-umber',
    person: 'sansa-stark',
    at: 68,
    type: { en: 'Lord Eddard’s daughter', it: 'Figlia di lord Eddard' },
  },
  {
    owner: 'petyr-baelish',
    person: 'jon-snow',
    at: 68,
    type: { en: 'Former King in the North', it: 'Ex Re del Nord' },
    words: {
      en: 'Sansa’s half-brother. In the crypts',
      it: 'Il fratellastro di Sansa. Nelle cripte',
    },
  },
  {
    owner: 'podrick-payne',
    person: 'bronn',
    at: 68,
    type: { en: 'Old acquaintance', it: 'Vecchia conoscenza' },
    words: {
      en: 'still a sellsword in Jaime’s service',
      it: 'ancora un mercenario al servizio di Jaime quando Podrick lo ritrova',
    },
    retyped: false,
  },
  {
    owner: 'robett-glover',
    person: 'jon-snow',
    at: 68,
    type: { en: 'Former King in the North', it: 'Ex Re del Nord' },
  },
  {
    owner: 'robett-glover',
    person: 'sansa-stark',
    at: 68,
    type: { en: 'Lady of Winterfell', it: 'Lady di Grande Inverno' },
    words: {
      en: 'who ruled in his absence',
      it: 'che ha governato in sua assenza',
    },
    retyped: false,
  },
  {
    owner: 'samwell-tarly',
    person: 'randyll-tarly',
    at: 68,
    type: { en: 'Father', it: 'Padre' },
    words: {
      en: 'Daenerys tells Sam that she executed Randyll and Dickon',
      it: 'è Daenerys a dire a Sam di aver giustiziato Randyll e Dickon',
    },
    retyped: false,
  },
  {
    owner: 'sandor-clegane',
    person: 'jon-snow',
    at: 68,
    type: { en: 'Companion', it: 'Compagno' },
    words: {
      en: 'Jon Snow, with whom he sails',
      it: 'Jon Snow, con cui salpa',
    },
  },
  {
    owner: 'sansa-stark',
    person: 'jon-snow',
    at: 68,
    type: { en: 'Half-brother', it: 'Fratellastro' },
    words: {
      en: 'Sansa felt betrayed, and Petyr suggested',
      it: 'Sansa si è sentita tradita, e Petyr ha insinuato',
    },
  },
  {
    owner: 'theon-greyjoy',
    person: 'asha-greyjoy',
    at: 68,
    type: { en: 'Sister', it: 'Sorella' },
    words: {
      en: 'He frees her from Euron’s ship',
      it: 'Theon la libera dalla nave di Euron',
    },
    retyped: false,
  },
  {
    owner: 'theon-greyjoy',
    person: 'euron-greyjoy',
    at: 68,
    type: { en: 'Uncle', it: 'Zio' },
    words: {
      en: 'His uncle, who took Yara prisoner',
      it: 'Suo zio, che ha fatto prigioniera Yara',
    },
    retyped: false,
  },
  {
    owner: 'theon-greyjoy',
    person: 'jon-snow',
    at: 68,
    type: { en: 'Old companion', it: 'Vecchio compagno' },
    words: {
      en: 'and later named King in the North',
      it: 'e poi proclamato Re del Nord',
    },
    retyped: false,
  },
  {
    owner: 'thoros-of-myr',
    person: 'jon-snow',
    at: 68,
    type: { en: 'Former King in the North', it: 'Ex Re del Nord' },
    words: {
      en: 'Jon Snow, who frees the Brotherhood',
      it: 'Jon Snow, che libera la Fratellanza',
    },
  },
  {
    owner: 'tormund',
    person: 'jon-snow',
    at: 68,
    type: { en: 'Former King in the North', it: 'Ex Re del Nord' },
  },
  {
    owner: 'tyrion-lannister',
    person: 'jon-snow',
    at: 68,
    type: { en: 'Friend', it: 'Amico' },
    words: {
      en: 'Jon Snow. At the Dragonpit',
      it: 'Jon Snow. Alla Fossa del Drago',
    },
  },
  {
    owner: 'wolkan',
    person: 'jon-snow',
    at: 68,
    type: { en: 'Former King in the North', it: 'Ex Re del Nord' },
    words: {
      en: 'Jon Snow. Wolkan brings him',
      it: 'Jon Snow. Wolkan gli porta',
    },
  },
  {
    owner: 'yohn-royce',
    person: 'jon-snow',
    at: 68,
    type: { en: 'Former King in the North', it: 'Ex Re del Nord' },
    words: { en: 'Jon Snow. At the council', it: 'Jon Snow. Al consiglio' },
  },
  {
    owner: 'yohn-royce',
    person: 'sansa-stark',
    at: 68,
    type: { en: 'Lady of Winterfell', it: 'Lady di Grande Inverno' },
    words: {
      en: 'who ruled in his absence',
      it: 'che ha governato in sua assenza',
    },
    retyped: false,
  },
  {
    owner: 'jorah-mormont',
    person: 'daenerys-targaryen',
    at: 70,
    type: { en: 'Queen he served', it: 'Regina che serviva' },
    words: { en: 'The queen he loved', it: 'La regina amata da Jorah' },
  },
  {
    owner: 'meera-reed',
    person: 'eddison-tollett',
    at: 70,
    type: {
      en: 'Late acting Lord Commander',
      it: 'Defunto Lord Comandante facente funzione',
    },
    words: {
      en: 'Edd, then head of the Night’s Watch',
      it: 'Edd, allora capo dei Guardiani della notte',
    },
  },
  {
    owner: 'melisandre',
    person: 'daenerys-targaryen',
    at: 70,
    type: { en: 'Queen she counselled', it: 'Regina a cui ha dato consigli' },
  },
  {
    owner: 'melisandre',
    person: 'varys',
    at: 70,
    type: { en: 'Eunuch', it: 'Eunuco' },
    words: {
      en: 'The eunuch who advised the queen',
      it: 'L’eunuco che consigliava la regina',
    },
  },
  {
    owner: 'robett-glover',
    person: 'lyanna-mormont',
    at: 70,
    type: {
      en: 'Late Lady of Bear Island',
      it: 'Defunta lady dell’Isola dell’Orso',
    },
    words: {
      en: 'Lyanna Mormont, then the young lady of Bear Island',
      it: 'Lyanna Mormont, allora giovane lady dell’Isola dell’Orso',
    },
  },
  {
    owner: 'sandor-clegane',
    person: 'beric-dondarrion',
    at: 70,
    type: {
      en: 'Late Brotherhood leader',
      it: 'Defunto capo della Fratellanza',
    },
    words: {
      en: 'Beric Dondarrion, who led the Brotherhood',
      it: 'Beric Dondarrion, che guidava la Fratellanza',
    },
  },
  {
    owner: 'thoros-of-myr',
    person: 'beric-dondarrion',
    at: 70,
    type: {
      en: 'Late Brotherhood leader',
      it: 'Defunto capo della Fratellanza',
    },
  },
  {
    owner: 'tormund',
    person: 'beric-dondarrion',
    at: 70,
    type: { en: 'Companion', it: 'Compagno' },
    words: {
      en: 'Beric Dondarrion, who led the Brotherhood',
      it: 'Beric Dondarrion, che guidava la Fratellanza',
    },
    retyped: false,
  },
  {
    owner: 'tormund',
    person: 'night-king',
    at: 70,
    type: { en: 'Enemy', it: 'Nemico' },
    words: { en: 'He led the White Walkers', it: 'Guidava gli Estranei' },
    retyped: false,
  },
  {
    owner: 'arya-stark',
    person: 'jon-snow',
    at: 71,
    type: { en: 'Cousin', it: 'Cugino' },
    words: {
      en: 'Jon lets Bran tell her and Sansa',
      it: 'Jon lascia che sia Bran a dire a lei e a Sansa',
    },
  },
  {
    owner: 'bronn',
    person: 'daenerys-targaryen',
    at: 71,
    type: { en: 'Former enemy', it: 'Ex nemica' },
    words: {
      en: 'Daenerys Targaryen, who fell on the army',
      it: 'Daenerys Targaryen, che ha attaccato l’esercito',
    },
  },
  {
    owner: 'davos-seaworth',
    person: 'missandei',
    at: 71,
    type: { en: 'Late interpreter', it: 'Interprete defunta' },
    words: {
      en: 'Missandei, then the queen’s interpreter',
      it: 'Missandei, allora interprete della regina',
    },
  },
  {
    owner: 'grey-worm',
    person: 'missandei',
    at: 71,
    type: { en: 'Beloved', it: 'Amata' },
    words: {
      en: 'Missandei, then Daenerys’s interpreter',
      it: 'Missandei, allora interprete di Daenerys',
    },
    retyped: false,
  },
  {
    owner: 'missandei',
    person: 'daenerys-targaryen',
    at: 71,
    type: { en: 'Queen she served', it: 'Regina che serviva' },
    words: { en: 'The queen she served', it: 'La regina che serviva' },
  },
  {
    owner: 'missandei',
    person: 'davos-seaworth',
    at: 71,
    type: { en: 'Acquaintance', it: 'Conoscente' },
    words: {
      en: 'Davos Seaworth, then Jon’s adviser',
      it: 'Davos Seaworth, allora consigliere di Jon',
    },
  },
  {
    owner: 'missandei',
    person: 'tyrion-lannister',
    at: 71,
    type: { en: 'Ally', it: 'Alleato' },
    words: { en: 'whom the queen named her Hand' },
  },
  {
    owner: 'sansa-stark',
    person: 'jon-snow',
    at: 71,
    type: { en: 'Cousin', it: 'Cugino' },
    words: {
      en: 'Jon lets Bran tell her and Arya',
      it: 'Jon lascia che sia Bran a dire a lei e ad Arya',
    },
  },
  {
    owner: 'asha-greyjoy',
    person: 'cersei-lannister',
    at: 72,
    type: { en: 'Late queen', it: 'Regina defunta' },
    words: {
      en: 'Cersei, then queen in King’s Landing',
      it: 'Cersei, allora regina ad Approdo del Re',
    },
  },
  {
    owner: 'cersei-lannister',
    person: 'daenerys-targaryen',
    at: 72,
    type: { en: 'Enemy', it: 'Nemica' },
    words: {
      en: 'Daenerys Targaryen, who came to the Dragonpit',
      it: 'Daenerys Targaryen, arrivata alla Fossa del Drago',
    },
  },
  {
    owner: 'cersei-lannister',
    person: 'euron-greyjoy',
    at: 72,
    type: { en: 'Ally', it: 'Alleato' },
    words: {
      en: 'Euron Greyjoy. At the Dragonpit',
      it: 'Euron Greyjoy. Alla Fossa del Drago',
    },
    retyped: false,
  },
  {
    owner: 'daenerys-targaryen',
    person: 'cersei-lannister',
    at: 72,
    type: { en: 'Late enemy', it: 'Nemica defunta' },
    words: {
      en: 'The queen who sat on the Iron Throne',
      it: 'La regina che sedeva sul Trono di Spade',
    },
  },
  {
    owner: 'ellaria-sand',
    person: 'cersei-lannister',
    at: 72,
    type: { en: 'Enemy', it: 'Nemica' },
    words: { en: 'Cersei, then queen', it: 'Cersei, allora regina' },
    retyped: false,
  },
  {
    owner: 'euron-greyjoy',
    person: 'cersei-lannister',
    at: 72,
    type: { en: 'Ally', it: 'Alleata' },
    words: { en: 'Cersei, his ally', it: 'Cersei, sua alleata' },
    retyped: false,
  },
  {
    owner: 'euron-greyjoy',
    person: 'daenerys-targaryen',
    at: 72,
    type: { en: 'Enemy', it: 'Nemica' },
    words: {
      en: 'Daenerys Targaryen. Leaving the Dragonpit',
      it: 'Daenerys Targaryen. Andandosene dalla Fossa del Drago',
    },
  },
  {
    owner: 'euron-greyjoy',
    person: 'jon-snow',
    at: 72,
    type: { en: 'Enemy', it: 'Nemico' },
  },
  {
    owner: 'euron-greyjoy',
    person: 'tyrion-lannister',
    at: 72,
    type: { en: 'Enemy', it: 'Nemico' },
    words: {
      en: 'who came to the Dragonpit as Daenerys’s Hand',
      it: 'venuto alla Fossa del Drago come Primo Cavaliere di Daenerys',
    },
    retyped: false,
  },
  {
    owner: 'gregor-clegane',
    person: 'cersei-lannister',
    at: 72,
    type: { en: 'Queen he guarded', it: 'Regina che proteggeva' },
    words: { en: 'Cersei, who ordered him', it: 'Cersei, che gli ha ordinato' },
  },
  {
    owner: 'gregor-clegane',
    person: 'jaime-lannister',
    at: 72,
    type: { en: 'Cersei’s twin', it: 'Gemello di Cersei' },
    words: {
      en: 'Jaime Lannister. When Jaime turned',
      it: 'Jaime Lannister. Quando Jaime',
    },
  },
  {
    owner: 'gregor-clegane',
    person: 'tyrion-lannister',
    at: 72,
    type: { en: 'Cersei’s brother', it: 'Fratello di Cersei' },
    words: {
      en: 'Tyrion, whom the Mountain escorted to Cersei’s chambers',
      it: 'Tyrion, che la Montagna ha scortato nelle stanze di Cersei',
    },
  },
  {
    owner: 'jaime-lannister',
    person: 'cersei-lannister',
    at: 72,
    type: { en: 'Sister and lover', it: 'Sorella e amante' },
    words: {
      en: 'His twin. After the meeting',
      it: 'La gemella. Dopo l’incontro',
    },
  },
  {
    owner: 'jon-snow',
    person: 'cersei-lannister',
    at: 72,
    type: { en: 'Late queen', it: 'Regina defunta' },
  },
  {
    owner: 'olenna-tyrell',
    person: 'cersei-lannister',
    at: 72,
    type: { en: 'Late queen', it: 'Regina defunta' },
    words: {
      en: 'Cersei, whose army took Highgarden',
      it: 'Cersei, il cui esercito ha preso Alto Giardino',
    },
  },
  {
    owner: 'qyburn',
    person: 'cersei-lannister',
    at: 72,
    type: { en: 'Queen he served', it: 'Regina che serviva' },
    words: {
      en: 'The queen he served as Hand',
      it: 'La regina che serviva come Primo Cavaliere',
    },
  },
  {
    owner: 'qyburn',
    person: 'daenerys-targaryen',
    at: 72,
    type: { en: 'Enemy', it: 'Nemica' },
    words: {
      en: 'Daenerys Targaryen and her dragons',
      it: 'Daenerys Targaryen e i suoi draghi',
    },
  },
  {
    owner: 'qyburn',
    person: 'jon-snow',
    at: 72,
    type: { en: 'Enemy', it: 'Nemico' },
  },
  {
    owner: 'randyll-tarly',
    person: 'cersei-lannister',
    at: 72,
    type: { en: 'Late queen', it: 'Regina defunta' },
  },
  {
    owner: 'tyene-sand',
    person: 'cersei-lannister',
    at: 72,
    type: { en: 'Late queen', it: 'Regina defunta' },
    words: {
      en: 'Cersei, then queen in King’s Landing',
      it: 'Cersei, allora regina ad Approdo del Re',
    },
  },
  {
    owner: 'tyrion-lannister',
    person: 'cersei-lannister',
    at: 72,
    type: { en: 'Sister', it: 'Sorella' },
    words: {
      en: 'His sister, who sat on the Iron Throne',
      it: 'Sua sorella, che sedeva sul Trono di Spade',
    },
    retyped: false,
  },
  {
    owner: 'tyrion-lannister',
    person: 'jaime-lannister',
    at: 72,
    type: { en: 'Brother', it: 'Fratello' },
    words: {
      en: 'who believed in the dead but could not move Cersei',
      it: 'che credeva ai morti ma non è riuscito a smuovere Cersei',
    },
    retyped: false,
  },
  {
    owner: 'tyrion-lannister',
    person: 'varys',
    at: 72,
    type: { en: 'Former ally', it: 'Ex alleato' },
    words: {
      en: 'The eunuch who served the queen with him',
      it: 'L’eunuco che serviva la regina con lui',
    },
  },
  {
    owner: 'varys',
    person: 'daenerys-targaryen',
    at: 72,
    type: { en: 'Queen he served', it: 'Regina che serviva' },
    words: { en: 'The queen he served', it: 'La regina che serviva' },
  },
  {
    owner: 'varys',
    person: 'tyrion-lannister',
    at: 72,
    type: { en: 'Former ally', it: 'Ex alleato' },
    words: {
      en: 'the queen’s Hand when Varys asked him to rein her in',
      it: 'Primo Cavaliere della regina quando Varys gli ha chiesto di tenerla a freno',
    },
  },
  {
    owner: 'asha-greyjoy',
    person: 'daenerys-targaryen',
    at: 73,
    type: { en: 'Late ally', it: 'Alleata defunta' },
    words: {
      en: 'whom Yara backed with her ships',
      it: 'che Yara sosteneva con le sue navi',
    },
  },
  {
    owner: 'brienne-of-tarth',
    person: 'podrick-payne',
    at: 73,
    type: { en: 'Former squire', it: 'Ex scudiero' },
    words: {
      en: 'Podrick, then her squire',
      it: 'Podrick, allora suo scudiero',
    },
  },
  {
    owner: 'brienne-of-tarth',
    person: 'sansa-stark',
    at: 73,
    type: { en: 'Lady she served', it: 'Lady che serviva' },
    words: { en: 'The lady she served', it: 'La lady che serviva' },
  },
  {
    owner: 'bronn',
    person: 'podrick-payne',
    at: 73,
    type: { en: 'Old acquaintance', it: 'Vecchia conoscenza' },
    words: {
      en: 'Podrick, then Brienne’s squire',
      it: 'Podrick, allora scudiero di Brienne',
    },
    retyped: false,
  },
  {
    owner: 'bronn',
    person: 'tyrion-lannister',
    at: 73,
    type: { en: 'Old friend', it: 'Vecchio amico' },
    words: {
      en: 'Tyrion, then Daenerys’s Hand',
      it: 'Tyrion, allora Primo Cavaliere di Daenerys',
    },
    retyped: false,
  },
  {
    owner: 'daenerys-targaryen',
    person: 'tyrion-lannister',
    at: 73,
    type: { en: 'Former Hand', it: 'Ex Primo Cavaliere' },
    words: {
      en: 'Tyrion, her Hand until he resigned',
      it: 'Tyrion, suo Primo Cavaliere finché non si è dimesso',
    },
  },
  {
    owner: 'davos-seaworth',
    person: 'tyrion-lannister',
    at: 73,
    type: {
      en: 'Former Hand of the Queen',
      it: 'Ex Primo Cavaliere della regina',
    },
    words: {
      en: 'Tyrion, then the queen’s Hand',
      it: 'Tyrion, allora Primo Cavaliere della regina',
    },
  },
  {
    owner: 'dickon-tarly',
    person: 'daenerys-targaryen',
    at: 73,
    type: { en: 'Queen who sentenced him', it: 'Regina che lo ha condannato' },
    words: {
      en: 'Daenerys Targaryen, whose Dothraki',
      it: 'Daenerys Targaryen, i cui dothraki',
    },
    retyped: false,
  },
  {
    owner: 'dickon-tarly',
    person: 'tyrion-lannister',
    at: 73,
    type: {
      en: 'Former Hand of the Queen',
      it: 'Ex Primo Cavaliere della regina',
    },
    words: {
      en: 'Tyrion, then Daenerys’s Hand',
      it: 'Tyrion, allora Primo Cavaliere di Daenerys',
    },
  },
  {
    owner: 'grey-worm',
    person: 'daenerys-targaryen',
    at: 73,
    type: { en: 'Queen he served', it: 'Regina che serviva' },
    words: { en: 'The queen he served', it: 'La regina che serviva' },
  },
  {
    owner: 'grey-worm',
    person: 'tyrion-lannister',
    at: 73,
    type: {
      en: 'Former Hand of the Queen',
      it: 'Ex Primo Cavaliere della regina',
    },
    words: {
      en: 'Tyrion, then the queen’s Hand',
      it: 'Tyrion, allora Primo Cavaliere della regina',
    },
  },
  {
    owner: 'jon-snow',
    person: 'daenerys-targaryen',
    at: 73,
    type: { en: 'Late lover', it: 'Amante defunta' },
    words: {
      en: 'the queen he pledged himself to',
      it: 'la regina con cui si era schierato',
    },
  },
  {
    owner: 'olenna-tyrell',
    person: 'daenerys-targaryen',
    at: 73,
    type: { en: 'Queen she backed', it: 'Regina che sosteneva' },
    words: {
      en: 'Daenerys Targaryen, whose council',
      it: 'Daenerys Targaryen, al cui consiglio',
    },
  },
  {
    owner: 'petyr-baelish',
    person: 'sansa-stark',
    at: 73,
    type: { en: 'Queen in the North', it: 'Regina del Nord' },
    words: {
      en: 'Sansa, then Lady of Winterfell',
      it: 'Sansa, allora Lady di Grande Inverno',
    },
  },
  {
    owner: 'podrick-payne',
    person: 'brienne-of-tarth',
    at: 73,
    type: { en: 'Lady he squired for', it: 'Lady di cui era scudiero' },
    words: {
      en: 'The woman he squired for',
      it: 'La donna di cui era scudiero',
    },
  },
  {
    owner: 'podrick-payne',
    person: 'sansa-stark',
    at: 73,
    type: { en: 'Lady Brienne served', it: 'Lady che Brienne serviva' },
    words: { en: 'The lady Brienne served', it: 'La lady che Brienne serviva' },
  },
  {
    owner: 'podrick-payne',
    person: 'tyrion-lannister',
    at: 73,
    type: { en: 'Former lord', it: 'Ex signore' },
    words: {
      en: 'At the Dragonpit Tyrion, then Daenerys’s Hand, greets him',
      it: 'Alla Fossa del Drago Tyrion, allora Primo Cavaliere di Daenerys, lo saluta',
    },
    retyped: false,
  },
  {
    owner: 'randyll-tarly',
    person: 'daenerys-targaryen',
    at: 73,
    type: { en: 'Queen who sentenced him', it: 'Regina che lo ha condannato' },
    words: {
      en: 'Daenerys Targaryen, whose Dothraki',
      it: 'Daenerys Targaryen, i cui dothraki',
    },
    retyped: false,
  },
  {
    owner: 'randyll-tarly',
    person: 'tyrion-lannister',
    at: 73,
    type: {
      en: 'Former Hand of the Queen',
      it: 'Ex Primo Cavaliere della regina',
    },
    words: {
      en: 'Tyrion, then Daenerys’s Hand',
      it: 'Tyrion, allora Primo Cavaliere di Daenerys',
    },
  },
  {
    owner: 'robett-glover',
    person: 'sansa-stark',
    at: 73,
    type: { en: 'Queen in the North', it: 'Regina del Nord' },
  },
  {
    owner: 'sansa-stark',
    person: 'brienne-of-tarth',
    at: 73,
    type: { en: 'Former sworn sword', it: 'Ex spada giurata' },
    words: {
      en: 'until Brienne becomes Lady Commander of Bran’s Kingsguard',
      it: 'finché Brienne non diventa Lady Comandante della Guardia reale di Bran',
    },
  },
  {
    owner: 'tormund',
    person: 'brienne-of-tarth',
    at: 73,
    type: { en: 'Woman he admires', it: 'Donna che ammira' },
    words: {
      en: 'Brienne, then Sansa’s sworn sword',
      it: 'Brienne, allora spada giurata di Sansa',
    },
    retyped: false,
  },
  {
    owner: 'tyrion-lannister',
    person: 'daenerys-targaryen',
    at: 73,
    type: { en: 'Queen he served', it: 'Regina che serviva' },
    words: {
      en: 'The queen he served as Hand',
      it: 'La regina che serviva come Primo Cavaliere',
    },
  },
  {
    owner: 'wolkan',
    person: 'sansa-stark',
    at: 73,
    type: { en: 'Queen in the North', it: 'Regina del Nord' },
  },
  {
    owner: 'yohn-royce',
    person: 'sansa-stark',
    at: 73,
    type: { en: 'Queen in the North', it: 'Regina del Nord' },
  },
]

/**
 * Each new card, carried unchanged from its episode to the count before the
 * snapshot that rewords it again, or the show's end.
 */
const CARRIED: {
  from: number
  owner: string
  person: string
  through: number
}[] = [
  { owner: 'arya-stark', person: 'jon-snow', from: 68, through: 70 },
  { owner: 'arya-stark', person: 'jon-snow', from: 71, through: 73 },
  { owner: 'asha-greyjoy', person: 'ellaria-sand', from: 68, through: 73 },
  { owner: 'asha-greyjoy', person: 'cersei-lannister', from: 72, through: 73 },
  {
    owner: 'asha-greyjoy',
    person: 'daenerys-targaryen',
    from: 73,
    through: 73,
  },
  { owner: 'beric-dondarrion', person: 'jon-snow', from: 68, through: 73 },
  { owner: 'brienne-of-tarth', person: 'podrick-payne', from: 73, through: 73 },
  { owner: 'brienne-of-tarth', person: 'sansa-stark', from: 73, through: 73 },
  { owner: 'bronn', person: 'daenerys-targaryen', from: 71, through: 73 },
  { owner: 'bronn', person: 'podrick-payne', from: 73, through: 73 },
  { owner: 'bronn', person: 'tyrion-lannister', from: 73, through: 73 },
  { owner: 'cersei-lannister', person: 'jon-snow', from: 68, through: 70 },
  {
    owner: 'cersei-lannister',
    person: 'daenerys-targaryen',
    from: 72,
    through: 73,
  },
  { owner: 'cersei-lannister', person: 'euron-greyjoy', from: 72, through: 73 },
  // The Winterfell group (#2642) rewrites the card at 69.
  { owner: 'daenerys-targaryen', person: 'jon-snow', from: 68, through: 68 },
  {
    owner: 'daenerys-targaryen',
    person: 'cersei-lannister',
    from: 72,
    through: 73,
  },
  {
    owner: 'daenerys-targaryen',
    person: 'tyrion-lannister',
    from: 73,
    through: 73,
  },
  { owner: 'davos-seaworth', person: 'jon-snow', from: 68, through: 73 },
  { owner: 'davos-seaworth', person: 'missandei', from: 71, through: 73 },
  {
    owner: 'davos-seaworth',
    person: 'tyrion-lannister',
    from: 73,
    through: 73,
  },
  { owner: 'dickon-tarly', person: 'jaime-lannister', from: 67, through: 73 },
  {
    owner: 'dickon-tarly',
    person: 'daenerys-targaryen',
    from: 73,
    through: 73,
  },
  { owner: 'dickon-tarly', person: 'tyrion-lannister', from: 73, through: 73 },
  { owner: 'ellaria-sand', person: 'cersei-lannister', from: 72, through: 73 },
  { owner: 'euron-greyjoy', person: 'cersei-lannister', from: 72, through: 73 },
  {
    owner: 'euron-greyjoy',
    person: 'daenerys-targaryen',
    from: 72,
    through: 73,
  },
  { owner: 'euron-greyjoy', person: 'jon-snow', from: 72, through: 73 },
  { owner: 'euron-greyjoy', person: 'tyrion-lannister', from: 72, through: 73 },
  { owner: 'gendry', person: 'jon-snow', from: 68, through: 73 },
  {
    owner: 'gregor-clegane',
    person: 'cersei-lannister',
    from: 72,
    through: 73,
  },
  { owner: 'gregor-clegane', person: 'jaime-lannister', from: 72, through: 73 },
  {
    owner: 'gregor-clegane',
    person: 'tyrion-lannister',
    from: 72,
    through: 73,
  },
  { owner: 'grey-worm', person: 'missandei', from: 71, through: 73 },
  { owner: 'grey-worm', person: 'daenerys-targaryen', from: 73, through: 73 },
  { owner: 'grey-worm', person: 'tyrion-lannister', from: 73, through: 73 },
  {
    owner: 'jaime-lannister',
    person: 'cersei-lannister',
    from: 72,
    through: 73,
  },
  { owner: 'jon-snow', person: 'cersei-lannister', from: 72, through: 73 },
  { owner: 'jon-snow', person: 'daenerys-targaryen', from: 73, through: 73 },
  { owner: 'jorah-mormont', person: 'jon-snow', from: 68, through: 73 },
  {
    owner: 'jorah-mormont',
    person: 'daenerys-targaryen',
    from: 70,
    through: 73,
  },
  { owner: 'lyanna-mormont', person: 'jon-snow', from: 68, through: 73 },
  { owner: 'meera-reed', person: 'eddison-tollett', from: 70, through: 73 },
  { owner: 'melisandre', person: 'jon-snow', from: 68, through: 73 },
  { owner: 'melisandre', person: 'daenerys-targaryen', from: 70, through: 73 },
  { owner: 'melisandre', person: 'varys', from: 70, through: 73 },
  { owner: 'missandei', person: 'jon-snow', from: 68, through: 70 },
  { owner: 'missandei', person: 'daenerys-targaryen', from: 71, through: 73 },
  { owner: 'missandei', person: 'davos-seaworth', from: 71, through: 73 },
  { owner: 'missandei', person: 'tyrion-lannister', from: 71, through: 73 },
  { owner: 'ned-umber', person: 'jon-snow', from: 68, through: 73 },
  { owner: 'ned-umber', person: 'sansa-stark', from: 68, through: 73 },
  { owner: 'olenna-tyrell', person: 'cersei-lannister', from: 72, through: 73 },
  {
    owner: 'olenna-tyrell',
    person: 'daenerys-targaryen',
    from: 73,
    through: 73,
  },
  { owner: 'petyr-baelish', person: 'jon-snow', from: 68, through: 73 },
  { owner: 'petyr-baelish', person: 'sansa-stark', from: 73, through: 73 },
  { owner: 'podrick-payne', person: 'bronn', from: 68, through: 73 },
  { owner: 'podrick-payne', person: 'brienne-of-tarth', from: 73, through: 73 },
  { owner: 'podrick-payne', person: 'sansa-stark', from: 73, through: 73 },
  { owner: 'podrick-payne', person: 'tyrion-lannister', from: 73, through: 73 },
  { owner: 'qyburn', person: 'cersei-lannister', from: 72, through: 73 },
  { owner: 'qyburn', person: 'daenerys-targaryen', from: 72, through: 73 },
  { owner: 'qyburn', person: 'jon-snow', from: 72, through: 73 },
  { owner: 'randyll-tarly', person: 'cersei-lannister', from: 72, through: 73 },
  {
    owner: 'randyll-tarly',
    person: 'daenerys-targaryen',
    from: 73,
    through: 73,
  },
  { owner: 'randyll-tarly', person: 'tyrion-lannister', from: 73, through: 73 },
  { owner: 'robett-glover', person: 'jon-snow', from: 68, through: 73 },
  { owner: 'robett-glover', person: 'sansa-stark', from: 68, through: 72 },
  { owner: 'robett-glover', person: 'lyanna-mormont', from: 70, through: 73 },
  { owner: 'robett-glover', person: 'sansa-stark', from: 73, through: 73 },
  { owner: 'samwell-tarly', person: 'randyll-tarly', from: 68, through: 73 },
  { owner: 'sandor-clegane', person: 'jon-snow', from: 68, through: 71 },
  {
    owner: 'sandor-clegane',
    person: 'beric-dondarrion',
    from: 70,
    through: 71,
  },
  { owner: 'sansa-stark', person: 'jon-snow', from: 68, through: 70 },
  { owner: 'sansa-stark', person: 'jon-snow', from: 71, through: 73 },
  { owner: 'sansa-stark', person: 'brienne-of-tarth', from: 73, through: 73 },
  { owner: 'theon-greyjoy', person: 'asha-greyjoy', from: 68, through: 73 },
  { owner: 'theon-greyjoy', person: 'euron-greyjoy', from: 68, through: 73 },
  { owner: 'theon-greyjoy', person: 'jon-snow', from: 68, through: 73 },
  { owner: 'thoros-of-myr', person: 'jon-snow', from: 68, through: 73 },
  { owner: 'thoros-of-myr', person: 'beric-dondarrion', from: 70, through: 73 },
  { owner: 'tormund', person: 'jon-snow', from: 68, through: 73 },
  { owner: 'tormund', person: 'beric-dondarrion', from: 70, through: 73 },
  { owner: 'tormund', person: 'night-king', from: 70, through: 73 },
  { owner: 'tormund', person: 'brienne-of-tarth', from: 73, through: 73 },
  { owner: 'tyene-sand', person: 'cersei-lannister', from: 72, through: 73 },
  { owner: 'tyrion-lannister', person: 'jon-snow', from: 68, through: 73 },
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
  { owner: 'varys', person: 'daenerys-targaryen', from: 72, through: 73 },
  { owner: 'varys', person: 'tyrion-lannister', from: 72, through: 73 },
  { owner: 'wolkan', person: 'jon-snow', from: 68, through: 73 },
  { owner: 'wolkan', person: 'sansa-stark', from: 73, through: 73 },
  { owner: 'yohn-royce', person: 'jon-snow', from: 68, through: 73 },
  { owner: 'yohn-royce', person: 'sansa-stark', from: 68, through: 72 },
  { owner: 'yohn-royce', person: 'sansa-stark', from: 73, through: 73 },
]

/**
 * Each owner's season-8 snapshots, as episodes. King's Landing's returning
 * characters (#2650) merge their own cards into these snapshots and add
 * more, so their steps are pinned in
 * thronesSeason8KingsLandingReturningRelationships.test.ts instead.
 */
const STEPS: Record<string, number[]> = {
  'asha-greyjoy': [68, 72, 73],
  'beric-dondarrion': [68],
  'brienne-of-tarth': [73],
  'daenerys-targaryen': [68, 72, 73],
  'davos-seaworth': [68, 71, 73],
  'dickon-tarly': [67, 73],
  'ellaria-sand': [72],
  'gendry': [68],
  'grey-worm': [71, 73],
  'jon-snow': [72, 73],
  'jorah-mormont': [68, 70],
  'lyanna-mormont': [68],
  'meera-reed': [70],
  'melisandre': [68, 70],
  'missandei': [68, 71],
  'ned-umber': [68],
  'olenna-tyrell': [72, 73],
  'petyr-baelish': [68, 73],
  'podrick-payne': [68, 73],
  'randyll-tarly': [72, 73],
  'robett-glover': [68, 70, 73],
  'samwell-tarly': [68],
  'sansa-stark': [68, 71, 73],
  'theon-greyjoy': [68],
  'thoros-of-myr': [68, 70],
  'tormund': [68, 70, 73],
  'tyene-sand': [72],
  'varys': [72],
  'wolkan': [68, 73],
  'yohn-royce': [68, 73],
}

/**
 * The season-8 snapshots a cast group's child files on these pages, pinned in
 * its own test: the Winterfell group's (#2642) at 68 and 69, in
 * thronesSeason8WinterfellRelationships.test.ts, and the Long Night's (#2646)
 * at 70, in thronesSeason8LongNightRelationships.test.ts, and the road
 * south's (#2654) at 71 and 72, in
 * thronesSeason8RoadSouthReturningRelationships.test.ts. Each later sweep
 * snapshot copies the group's page, and a count in STEPS too is a sweep
 * snapshot the group merged its own cards into, so it is no copy of the page
 * before.
 */
const GROUP_STEPS: Record<string, number[]> = {
  'arya-stark': [68, 69, 70],
  'beric-dondarrion': [70],
  'bran-stark': [68, 69],
  'brienne-of-tarth': [69, 71],
  'daenerys-targaryen': [68, 69, 70, 71, 72],
  'davos-seaworth': [70],
  'gendry': [68, 69, 71],
  'gilly': [69],
  'grey-worm': [69, 71, 72],
  'jaime-lannister': [68, 69],
  'jon-snow': [68, 69, 71, 72],
  'jorah-mormont': [69, 70],
  'lyanna-mormont': [69, 70],
  'melisandre': [70],
  'missandei': [69, 71],
  'podrick-payne': [69],
  'samwell-tarly': [68, 69, 70],
  'sandor-clegane': [70],
  'sansa-stark': [68, 69, 70, 71],
  'theon-greyjoy': [69, 70],
  'varys': [71, 72],
}

/**
 * Cards a cast group's child retypes inside a sweep snapshot, pinned in its own
 * test: the Winterfell group (#2642) at Sansa's 73.
 */
const GROUP_SWAPS: { at: number; owner: string; person: string }[] = [
  { owner: 'sansa-stark', person: 'daenerys-targaryen', at: 73 },
]

/** Whether a cast group's child files `owner`'s snapshot at `step`. */
function groupStep(owner: string, step: number): boolean {
  return GROUP_STEPS[owner]?.includes(step) ?? false
}

/** The show's last episode, and the books' last site chapter. */
const SHOW_END = 73
const BOOKS_END = 344

const { archive } = loadedSeries('game-of-thrones')

/**
 * An owner's show snapshots from `from` on, as episodes. The sweep's steps
 * are season 8's, except Dickon's at 67, where Jaime leaves Cersei; a cast
 * group's own snapshots (GROUP_STEPS) are left out.
 */
function sweptSteps(owner: string, from: number): number[] {
  const entity = archive.getCharacter(owner)
  if (entity === undefined) {
    throw new Error(`${owner} is not a character`)
  }

  return archive
    .datedOf(entity, 'relationships')
    .filter((entry) => toldIn(entry, 'episode'))
    .map(({ episode }) => episode)
    .filter((episode) => episode >= from)
    .filter(
      (episode) =>
        !groupStep(owner, episode) || (STEPS[owner] ?? []).includes(episode),
    )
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

const OWNERS = Object.entries(STEPS).map(([owner, steps]) => ({ owner, steps }))

/** Every swept snapshot no cast group merged its cards into, as an owner and its episode. */
const SNAPSHOTS = OWNERS.flatMap(({ owner, steps }) =>
  steps
    .filter((step) => !groupStep(owner, step))
    .map((step) => ({ owner, step })),
)

/** Whether a pin, or a group's swap, changes `person`'s card on `owner`'s page at `step`. */
function pinnedAt(owner: string, person: string, step: number): boolean {
  return [...PINS, ...GROUP_SWAPS].some(
    (pin) => pin.owner === owner && pin.person === person && pin.at === step,
  )
}

describe.each(LOCALES)(
  'Game of Thrones season-7 cards season 8 makes untrue, in %s',
  (locale) => {
    it.each(PINS.filter(({ words }) => words?.[locale] !== undefined))(
      'opens $owner’s new words on $person at episode $at',
      ({ owner, person, at, words }) => {
        const said = words?.[locale] ?? ''

        expect(
          cardOn([owner, person], ['episode', at - 1], locale) ?? '',
        ).not.toContain(said)
        expect(cardOn([owner, person], ['episode', at], locale)).toContain(said)
      },
    )

    it.each(PINS)(
      'types $owner’s card on $person at episode $at',
      ({ owner, person, at, type }) => {
        expect(typeOn([owner, person], ['episode', at], locale)).toBe(
          type[locale],
        )
      },
    )

    it.each(PINS.filter(({ words }) => words?.[locale] === undefined))(
      'keeps $owner’s words on $person across the episode-$at retype',
      ({ owner, person, at }) => {
        expect(cardOn([owner, person], ['episode', at], locale)).toBe(
          cardOn([owner, person], ['episode', at - 1], locale),
        )
      },
    )

    it.each(PINS.filter(({ retyped }) => retyped !== false))(
      'retypes $owner’s card on $person at episode $at, and not before',
      ({ owner, person, at, type }) => {
        expect(typeOn([owner, person], ['episode', at - 1], locale)).not.toBe(
          type[locale],
        )
      },
    )

    // A card with new words is kept out of the books by its words: the books
    // can share a type, as Sansa's card on Jon shares "Half-brother".
    it.each(
      PINS.filter(
        ({ retyped, words }) =>
          retyped !== false && words?.[locale] === undefined,
      ),
    )(
      'keeps $owner’s episode-$at type on $person out of the books',
      ({ owner, person, type }) => {
        expect(
          typeOn([owner, person], ['chapter', BOOKS_END], locale),
        ).not.toBe(type[locale])
      },
    )

    it.each(PINS.filter(({ words }) => words?.[locale] !== undefined))(
      'keeps $owner’s episode-$at words on $person out of the books',
      ({ owner, person, words }) => {
        expect(
          cardOn([owner, person], ['chapter', BOOKS_END], locale) ?? '',
        ).not.toContain(words?.[locale] ?? '')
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
      'rewords $owner’s card on $person after episode $through',
      ({ owner, person, from, through }) => {
        expect(cardAt([owner, person], through + 1, locale)).not.toBe(
          cardAt([owner, person], from, locale),
        )
      },
    )

    it.each(OWNERS)(
      'files $owner’s swept snapshots at the STEPS counts',
      ({ owner, steps }) => {
        expect(sweptSteps(owner, Math.min(68, ...steps))).toStrictEqual(steps)
      },
    )

    it.each(OWNERS)(
      'keeps $owner’s people, in order, at each swept snapshot',
      ({ owner, steps }) => {
        const copies = steps.filter((at) => !groupStep(owner, at))
        for (const step of copies) {
          expect(
            people(owner, ['episode', step], locale),
            `episode ${String(step)}`,
          ).toStrictEqual(people(owner, ['episode', step - 1], locale))
        }
      },
    )

    // A snapshot copies the one before it: every card no pin swaps there is
    // the card the page showed the episode before, type and words alike.
    it.each(SNAPSHOTS)(
      'copies $owner’s unpinned cards into the episode-$step snapshot',
      ({ owner, step }) => {
        const unpinned = people(owner, ['episode', step], locale)
          .filter((person) => !pinnedAt(owner, person, step))
          .toSorted(byId)
        const at = (count: number): string[] =>
          unpinned.map(
            (person) => `${person}: ${cardAt([owner, person], count, locale)}`,
          )

        expect(at(step)).toStrictEqual(at(step - 1))
      },
    )
  },
)
