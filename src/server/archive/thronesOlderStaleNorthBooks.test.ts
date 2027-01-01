import { describe, expect, it } from 'vitest'

import { toldIn } from '~/data/reveal'
import { type Locale, LOCALES } from '~/i18n/locales'
import { lastCountOf } from '~/test/cardRanges'
import type { Unit } from '~/test/gates'
import { loadedSeries } from '~/test/series'
import { cardOn, people, typeOn } from '~/test/thronesRelationships'

// The older book cards on the North, the Wall and Essos that went stale
// before the end of the books (#2719, a batch of #2709): each names Balon,
// Drogo, Eddard, Jeor, Jon, Lysa, Mance or Robb by a title or office the man
// or woman no longer holds, at the site chapter that ends it. The rows, with
// the chapter that makes each old card untrue, are in
// docs/content-provenance/game-of-thrones-older-stale-cards.md; the
// siblings the rows missed (Melisandre's and Dalla's cards on Mance, and
// Gilly's type on Jon after Robb's death) are pinned here too. Every card
// changes in the books alone. A card whose own snapshot opens at `at` is
// reworded in place; `snapshot` marks one the owner's page files a new
// books-only snapshot for, copying the page before it with only the pinned
// cards swapped. `show` gives the card the show keeps at `episode`, word for
// word, where both media told it before; `split` marks a page both media
// shared at `at` that this batch splits (#2717 split Cersei's, Ilyn's and
// Pycelle's before it). `words` are new on
// the card at `at`, unless `chained` (a pin before it on the same pair opened
// them); `type` is its type there, new at `at` unless `retyped` is false.
// `opens` marks a card the books first wrote at `at`, so the type it keeps
// is not the type of the card before it; `showType` marks a type the show
// gives the same person on its own page, so only the whole card is kept out
// of the show. `through` is the last site chapter that shows the card.
interface StalePin {
  at: number
  chained?: true
  opens?: true
  owner: string
  person: string
  retyped?: false
  show?: { episode: number; old: Record<Locale, string> }
  showType?: true
  snapshot?: true
  split?: true
  through: number
  type: Record<Locale, string>
  words?: Record<Locale, string>
}

const PINS: StalePin[] = [
  {
    owner: 'aeron-greyjoy',
    person: 'balon-greyjoy',
    at: 227,
    through: 344,
    retyped: false,
    opens: true,
    type: { en: 'Late brother', it: 'Fratello defunto' },
    words: {
      en: 'Balon Greyjoy, then king, whose death reaches Aeron on Great Wyk.',
      it: 'Balon Greyjoy, allora re, la cui morte viene annunciata ad Aeron su Grande Wyk.',
    },
  },
  {
    owner: 'asha-greyjoy',
    person: 'balon-greyjoy',
    at: 237,
    through: 254,
    retyped: false,
    opens: true,
    type: { en: 'Father', it: 'Padre' },
    words: {
      en: 'Her father, then king, who wanted her to follow him.',
      it: 'Il padre, allora re, che la voleva come erede.',
    },
  },
  {
    owner: 'asha-greyjoy',
    person: 'balon-greyjoy',
    at: 255,
    through: 271,
    retyped: false,
    opens: true,
    type: { en: 'Father', it: 'Padre' },
    chained: true,
    words: {
      en: 'Her father, then king, who wanted her to follow him.',
      it: 'Il padre, allora re, che la voleva come erede.',
    },
  },
  {
    owner: 'cohollo',
    person: 'drogo',
    at: 69,
    through: 344,
    snapshot: true,
    type: { en: 'Late khal', it: 'Khal defunto' },
    words: {
      en: 'The khal he guarded from Drogo’s birth, as the oldest of his three bloodriders.',
      it: 'Il khal che Cohollo ha protetto dalla nascita di Drogo, come il più anziano dei suoi tre cavalieri di sangue.',
    },
  },
  {
    owner: 'haggo',
    person: 'drogo',
    at: 69,
    through: 344,
    snapshot: true,
    type: { en: 'Late khal', it: 'Khal defunto' },
    words: {
      en: 'The khal he served as one of his bloodriders.',
      it: 'Il khal che Haggo ha servito come uno dei suoi cavalieri di sangue.',
    },
  },
  {
    owner: 'jhogo',
    person: 'drogo',
    at: 69,
    through: 121,
    type: { en: 'Late khal', it: 'Khal defunto' },
    words: { en: 'Drogo, then his khal.', it: 'Drogo, allora il suo khal.' },
  },
  {
    owner: 'qotho',
    person: 'drogo',
    at: 69,
    through: 344,
    snapshot: true,
    type: { en: 'Late khal', it: 'Khal defunto' },
    words: {
      en: 'The khal he rode beside as a bloodrider.',
      it: 'Il khal al cui fianco Qotho cavalcava come cavaliere di sangue.',
    },
  },
  {
    owner: 'cersei-lannister',
    person: 'eddard-stark',
    at: 50,
    through: 65,
    retyped: false,
    opens: true,
    type: { en: 'Enemy', it: 'Nemico' },
    words: {
      en: 'Robert’s former Hand.',
      it: 'L’ex Primo Cavaliere di Robert.',
    },
    show: {
      episode: 7,
      old: {
        en: 'Enemy · Robert’s Hand. He found out that her children are Jaime’s and told her to flee. When Robert dies, she has him seized.',
        it: 'Nemico · Il Primo Cavaliere di Robert. Ha scoperto che i figli della regina sono di Jaime e le ha detto di fuggire. Alla morte di Robert lo fa arrestare.',
      },
    },
  },
  {
    owner: 'cersei-lannister',
    person: 'eddard-stark',
    at: 66,
    through: 127,
    retyped: false,
    opens: true,
    type: { en: 'Enemy', it: 'Nemico' },
    words: {
      en: 'Robert’s former Hand, who found out that her children are Jaime’s.',
      it: 'L’ex Primo Cavaliere di Robert, che aveva scoperto che i figli della regina sono di Jaime.',
    },
    show: {
      episode: 9,
      old: {
        en: 'Enemy · Robert’s Hand, who found out that her children are Jaime’s. Joffrey had him beheaded.',
        it: 'Nemico · Il Primo Cavaliere di Robert, che aveva scoperto che i figli della regina sono di Jaime. Joffrey lo ha fatto decapitare.',
      },
    },
  },
  {
    owner: 'ilyn-payne',
    person: 'eddard-stark',
    at: 66,
    through: 344,
    retyped: false,
    opens: true,
    type: { en: 'Man he beheaded', it: 'Uomo decapitato da lui' },
    words: {
      en: 'Robert’s former Hand, whom he beheaded on Joffrey’s order with Eddard’s own sword.',
      it: 'L’ex Primo Cavaliere di Robert, decapitato da Ilyn per ordine di Joffrey con la spada dello stesso Eddard.',
    },
    show: {
      episode: 9,
      old: {
        en: 'Man he beheaded · Robert’s Hand, whom he beheaded on Joffrey’s order with Eddard’s own sword.',
        it: 'Uomo decapitato da lui · Il Primo Cavaliere di Robert, decapitato da lui per ordine di Joffrey con la spada dello stesso Eddard.',
      },
    },
  },
  {
    owner: 'janos-slynt',
    person: 'eddard-stark',
    at: 50,
    through: 81,
    retyped: false,
    opens: true,
    type: { en: 'Man he betrayed', it: 'Uomo tradito da lui' },
    words: {
      en: 'Robert’s former Hand.',
      it: 'L’ex Primo Cavaliere di Robert.',
    },
    split: true,
    show: {
      episode: 7,
      old: {
        en: 'Man he betrayed · Robert’s Hand. In the throne room the men of the City Watch turned on him, and he was seized.',
        it: 'Uomo tradito da lui · Il Primo Cavaliere di Robert. Nella sala del trono gli uomini della Guardia cittadina si sono rivoltati contro di lui, e lui è stato arrestato.',
      },
    },
  },
  {
    owner: 'joffrey-baratheon',
    person: 'eddard-stark',
    at: 50,
    through: 65,
    retyped: false,
    opens: true,
    type: { en: 'Traitor in his eyes', it: 'Traditore ai suoi occhi' },
    words: {
      en: 'Robert’s former Hand, who says the throne is not Joffrey’s.',
      it: 'L’ex Primo Cavaliere di Robert, che sostiene che il trono non spetti a Joffrey.',
    },
    split: true,
    show: {
      episode: 7,
      old: {
        en: 'Traitor in his eyes · Robert’s Hand, who says the throne is not Joffrey’s. Joffrey has him seized for treason.',
        it: 'Traditore ai suoi occhi · Il Primo Cavaliere di Robert, che sostiene che il trono non spetti a Joffrey. Joffrey lo fa arrestare per tradimento.',
      },
    },
  },
  {
    owner: 'joffrey-baratheon',
    person: 'eddard-stark',
    at: 66,
    through: 109,
    retyped: false,
    opens: true,
    type: { en: 'Man he had beheaded', it: 'Uomo fatto decapitare da lui' },
    words: {
      en: 'Robert’s former Hand, who confessed to treason before the Great Sept.',
      it: 'L’ex Primo Cavaliere di Robert, che ha confessato il tradimento davanti al Grande Tempio.',
    },
    split: true,
    show: {
      episode: 9,
      old: {
        en: 'Man he had beheaded · Robert’s Hand, who confessed to treason before the Great Sept. Joffrey had him beheaded instead of sending him to the Wall.',
        it: 'Uomo fatto decapitare da lui · Il Primo Cavaliere di Robert, che ha confessato il tradimento davanti al Grande Tempio. Joffrey lo ha fatto decapitare invece di mandarlo alla Barriera.',
      },
    },
  },
  {
    owner: 'pycelle',
    person: 'eddard-stark',
    at: 50,
    through: 65,
    retyped: false,
    opens: true,
    type: { en: 'Prisoner', it: 'Prigioniero' },
    words: {
      en: 'Robert’s former Hand, seized for treason in the throne room after Robert’s death.',
      it: 'L’ex Primo Cavaliere di Robert, arrestato per tradimento nella sala del trono dopo la morte di Robert.',
    },
    show: {
      episode: 7,
      old: {
        en: 'Prisoner · Robert’s Hand, seized for treason in the throne room after Robert’s death.',
        it: 'Prigioniero · Il Primo Cavaliere di Robert, arrestato per tradimento nella sala del trono dopo la morte di Robert.',
      },
    },
  },
  {
    owner: 'pycelle',
    person: 'eddard-stark',
    at: 66,
    through: 98,
    retyped: false,
    opens: true,
    type: { en: 'Prisoner', it: 'Prigioniero' },
    words: {
      en: 'Robert’s former Hand, seized for treason after Robert’s death and beheaded on Joffrey’s order.',
      it: 'L’ex Primo Cavaliere di Robert, arrestato per tradimento dopo la morte di Robert e decapitato per ordine di Joffrey.',
    },
    show: {
      episode: 9,
      old: {
        en: 'Prisoner · Robert’s Hand, seized for treason after Robert’s death and beheaded on Joffrey’s order.',
        it: 'Prigioniero · Il Primo Cavaliere di Robert, arrestato per tradimento dopo la morte di Robert e decapitato per ordine di Joffrey.',
      },
    },
  },
  {
    owner: 'renly-baratheon',
    person: 'eddard-stark',
    at: 50,
    through: 65,
    retyped: false,
    opens: true,
    type: { en: 'Councillor', it: 'Consigliere' },
    words: {
      en: 'Robert’s former Hand.',
      it: 'L’ex Primo Cavaliere di Robert.',
    },
  },
  {
    owner: 'renly-baratheon',
    person: 'eddard-stark',
    at: 66,
    through: 95,
    retyped: false,
    opens: true,
    type: { en: 'Councillor', it: 'Consigliere' },
    words: {
      en: 'Robert’s former Hand, who refused the men Renly offered him to seize the queen’s children.',
      it: 'L’ex Primo Cavaliere di Robert, che aveva rifiutato gli uomini offerti da Renly per prendere i figli della regina.',
    },
  },
  {
    owner: 'robert-baratheon',
    person: 'eddard-stark',
    at: 50,
    through: 344,
    retyped: false,
    opens: true,
    type: { en: 'Old friend', it: 'Vecchio amico' },
    words: {
      en: 'Eddard Stark, then his Hand, whom Robert named Protector of the Realm as he lay dying.',
      it: 'Eddard Stark, allora il suo Primo Cavaliere, che Robert ha nominato Protettore del Regno mentre stava morendo.',
    },
    split: true,
    show: {
      episode: 7,
      old: {
        en: 'Old friend · His Hand, whom he names Protector of the Realm as he lies dying.',
        it: 'Vecchio amico · Il suo Primo Cavaliere, che lui nomina Protettore del Regno mentre sta morendo.',
      },
    },
  },
  {
    owner: 'varys',
    person: 'eddard-stark',
    at: 59,
    through: 65,
    retyped: false,
    opens: true,
    type: { en: 'Prisoner', it: 'Prigioniero' },
    words: {
      en: 'Robert’s former Hand, now a prisoner.',
      it: 'L’ex Primo Cavaliere di Robert, ora prigioniero.',
    },
  },
  {
    owner: 'varys',
    person: 'eddard-stark',
    at: 66,
    through: 81,
    retyped: false,
    opens: true,
    type: { en: 'Prisoner', it: 'Prigioniero' },
    words: {
      en: 'Robert’s former Hand.',
      it: 'L’ex Primo Cavaliere di Robert.',
    },
    split: true,
    show: {
      episode: 9,
      old: {
        en: 'Prisoner · Robert’s Hand. Varys urged him to confess to save his daughters, and Joffrey had him beheaded all the same.',
        it: 'Prigioniero · Il Primo Cavaliere di Robert. Varys lo aveva esortato a confessare per salvare le figlie, e Joffrey lo ha fatto decapitare lo stesso.',
      },
    },
  },
  {
    owner: 'benjen-stark',
    person: 'eddard-stark',
    at: 66,
    through: 344,
    retyped: false,
    opens: true,
    type: { en: 'Brother', it: 'Fratello' },
    words: {
      en: 'His elder brother, then lord of Winterfell, beheaded in the capital.',
      it: 'Il fratello maggiore, allora lord di Grande Inverno, decapitato nella capitale.',
    },
    split: true,
    show: {
      episode: 9,
      old: {
        en: 'Brother · His elder brother, the lord of Winterfell, beheaded in the capital.',
        it: 'Fratello · Il fratello maggiore, il lord di Grande Inverno, decapitato nella capitale.',
      },
    },
  },
  {
    owner: 'gared',
    person: 'eddard-stark',
    at: 66,
    through: 344,
    snapshot: true,
    retyped: false,
    type: { en: 'His executioner', it: 'Il suo giustiziere' },
    words: {
      en: 'Eddard Stark, then Lord of Winterfell.',
      it: 'Eddard Stark, allora lord di Grande Inverno.',
    },
  },
  {
    owner: 'jon-snow',
    person: 'eddard-stark',
    at: 66,
    through: 70,
    retyped: false,
    opens: true,
    type: { en: 'Father', it: 'Padre' },
    words: {
      en: 'Eddard Stark, then Lord of Winterfell, whose bastard son Jon is.',
      it: 'Eddard Stark, allora lord di Grande Inverno, di cui Jon è il figlio bastardo.',
    },
  },
  {
    owner: 'jon-snow',
    person: 'eddard-stark',
    at: 71,
    through: 79,
    retyped: false,
    opens: true,
    type: { en: 'Father', it: 'Padre' },
    words: {
      en: 'Eddard Stark, then Lord of Winterfell, beheaded in King’s Landing.',
      it: 'Eddard Stark, allora lord di Grande Inverno, decapitato ad Approdo del Re.',
    },
    split: true,
    show: {
      episode: 10,
      old: {
        en: 'Father · The Lord of Winterfell, beheaded in King’s Landing. When the news reaches the Wall, Jon tries to leave and join Robb.',
        it: 'Padre · Il lord di Grande Inverno, decapitato ad Approdo del Re. Quando la notizia arriva alla Barriera, Jon tenta di partire per unirsi a Robb.',
      },
    },
  },
  {
    owner: 'yoren',
    person: 'eddard-stark',
    at: 66,
    through: 74,
    type: {
      en: 'Late lord of Winterfell',
      it: 'Defunto lord di Grande Inverno',
    },
    split: true,
    show: {
      episode: 9,
      old: {
        en: 'Lord of Winterfell · Yoren once rode to him with word that his wife had seized Tyrion. He was beheaded before a crowd in King’s Landing.',
        it: 'Lord di Grande Inverno · Yoren gli aveva portato la notizia che sua moglie aveva catturato Tyrion. È stato decapitato davanti alla folla ad Approdo del Re.',
      },
    },
  },
  {
    owner: 'aemon',
    person: 'jeor-mormont',
    at: 177,
    through: 260,
    retyped: false,
    opens: true,
    type: { en: 'Late Lord Commander', it: 'Defunto Lord comandante' },
    words: {
      en: 'Jeor Mormont, then head of the Night’s Watch, whose maester Aemon was.',
      it: 'Jeor Mormont, allora capo dei Guardiani della notte, di cui Aemon era il maestro.',
    },
    split: true,
    show: {
      episode: 24,
      old: {
        en: 'Late Lord Commander · The head of the Night’s Watch, whose maester Aemon was.',
        it: 'Defunto Lord comandante · Il capo dei Guardiani della notte, di cui Aemon era il maestro.',
      },
    },
  },
  {
    owner: 'alliser-thorne',
    person: 'jeor-mormont',
    at: 177,
    through: 344,
    retyped: false,
    opens: true,
    type: { en: 'Late Lord Commander', it: 'Defunto Lord comandante' },
    words: {
      en: 'Jeor Mormont, then head of the Night’s Watch, who sent Alliser to King’s Landing with the dead man’s hand to ask the king for help.',
      it: 'Jeor Mormont, allora capo dei Guardiani della notte, che aveva mandato Alliser ad Approdo del Re con la mano del morto, per chiedere aiuto al re.',
    },
    split: true,
    show: {
      episode: 24,
      old: {
        en: 'Late Lord Commander · The head of the Night’s Watch, who sent Alliser to King’s Landing with the dead man’s hand to ask the king for help.',
        it: 'Defunto Lord comandante · Il capo dei Guardiani della notte, che aveva mandato Alliser ad Approdo del Re con la mano del morto, per chiedere aiuto al re.',
      },
    },
  },
  {
    owner: 'bowen-marsh',
    person: 'jeor-mormont',
    at: 177,
    through: 310,
    retyped: false,
    opens: true,
    type: { en: 'Late Lord Commander', it: 'Defunto Lord comandante' },
    words: {
      en: 'Jeor Mormont, then head of the Night’s Watch.',
      it: 'Jeor Mormont, allora capo dei Guardiani della notte.',
    },
  },
  {
    owner: 'chett',
    person: 'jeor-mormont',
    at: 177,
    through: 344,
    retyped: false,
    opens: true,
    type: { en: 'Target', it: 'Bersaglio' },
    words: {
      en: 'Jeor Mormont, then Lord Commander, whom Chett’s plotters meant to kill before they deserted.',
      it: 'Jeor Mormont, allora lord comandante, che i congiurati di Chett volevano uccidere prima di disertare.',
    },
  },
  {
    owner: 'clubfoot-karl',
    person: 'jeor-mormont',
    at: 177,
    through: 344,
    retyped: false,
    opens: true,
    type: { en: 'Late Lord Commander', it: 'Defunto Lord comandante' },
    words: {
      en: 'Jeor Mormont, then Lord Commander, stabbed by Ollo in the mutiny that followed.',
      it: 'Jeor Mormont, allora lord comandante, pugnalato da Ollo nell’ammutinamento che è seguito.',
    },
  },
  {
    owner: 'craster',
    person: 'jeor-mormont',
    at: 177,
    through: 344,
    retyped: false,
    opens: true,
    type: { en: 'Late Lord Commander', it: 'Defunto Lord comandante' },
    words: {
      en: 'Jeor Mormont, then Lord Commander, who brought forty-four survivors of the Fist to his keep.',
      it: 'Jeor Mormont, allora lord comandante, che ha portato alla fortezza di Craster quarantaquattro sopravvissuti del Pugno.',
    },
  },
  {
    owner: 'dareon',
    person: 'jeor-mormont',
    at: 177,
    through: 240,
    retyped: false,
    opens: true,
    type: { en: 'Late Lord Commander', it: 'Defunto Lord comandante' },
    words: {
      en: 'Jeor Mormont, then head of the Night’s Watch, who took Dareon’s group of recruits into the Watch.',
      it: 'Jeor Mormont, allora capo dei Guardiani della notte, che aveva accolto nei Guardiani il gruppo di reclute di Dareon.',
    },
    split: true,
    show: {
      episode: 24,
      old: {
        en: 'Late Lord Commander · The head of the Night’s Watch, who took Dareon’s group of recruits into the Watch.',
        it: 'Defunto Lord comandante · Il capo dei Guardiani della notte, che aveva accolto nei Guardiani il gruppo di reclute di Dareon.',
      },
    },
  },
  {
    owner: 'dirk',
    person: 'jeor-mormont',
    at: 177,
    through: 344,
    retyped: false,
    opens: true,
    type: { en: 'Late Lord Commander', it: 'Defunto Lord comandante' },
    words: {
      en: 'Jeor Mormont, then Lord Commander, who cried that there was no worse crime than murder at a host’s table.',
      it: 'Jeor Mormont, allora lord comandante, che ha gridato che non c’è delitto peggiore di un omicidio alla tavola di chi ti ospita.',
    },
  },
  {
    owner: 'eddison-tollett',
    person: 'jeor-mormont',
    at: 177,
    through: 344,
    retyped: false,
    opens: true,
    type: { en: 'Late Lord Commander', it: 'Defunto Lord comandante' },
    words: {
      en: 'Jeor Mormont, then Lord Commander, stabbed by Ollo in the mutiny at Craster’s Keep.',
      it: 'Jeor Mormont, allora lord comandante, pugnalato da Ollo durante l’ammutinamento alla Fortezza di Craster.',
    },
  },
  {
    owner: 'grenn',
    person: 'jeor-mormont',
    at: 192,
    through: 344,
    retyped: false,
    opens: true,
    type: { en: 'Late Lord Commander', it: 'Defunto Lord comandante' },
    words: {
      en: 'Jeor Mormont, then Lord Commander, betrayed and killed at Craster’s Keep.',
      it: 'Jeor Mormont, allora lord comandante, tradito e ucciso alla Fortezza di Craster.',
    },
  },
  {
    owner: 'jaremy-rykker',
    person: 'jeor-mormont',
    at: 177,
    through: 344,
    snapshot: true,
    showType: true,
    type: { en: 'Late Lord Commander', it: 'Defunto Lord comandante' },
    words: {
      en: 'Jeor Mormont, then head of the Night’s Watch, under whom Jaremy commanded rangers.',
      it: 'Jeor Mormont, allora capo dei Guardiani della notte.',
    },
  },
  {
    owner: 'jarman-buckwell',
    person: 'jeor-mormont',
    at: 177,
    through: 344,
    retyped: false,
    opens: true,
    type: { en: 'Late Lord Commander', it: 'Defunto Lord comandante' },
    words: {
      en: 'Jeor Mormont, then Lord Commander, who had Jarman’s scouts ride out first from Whitetree.',
      it: 'Jeor Mormont, allora lord comandante, che da Whitetree aveva mandato avanti per primi gli esploratori di Jarman.',
    },
  },
  {
    owner: 'mallador-locke',
    person: 'jeor-mormont',
    at: 177,
    through: 344,
    retyped: false,
    opens: true,
    type: { en: 'Late Lord Commander', it: 'Defunto Lord comandante' },
    words: {
      en: 'Jeor Mormont, then Lord Commander, who put Mallador in charge of the baggage train.',
      it: 'Jeor Mormont, allora lord comandante, che aveva affidato le salmerie a Mallador.',
    },
  },
  {
    owner: 'ollo-lophand',
    person: 'jeor-mormont',
    at: 177,
    through: 344,
    retyped: false,
    opens: true,
    type: {
      en: 'Lord Commander he stabbed',
      it: 'Lord comandante che ha pugnalato',
    },
    words: {
      en: 'Jeor Mormont, then Lord Commander, who cried out against the murder of their host at his own table.',
      it: 'Jeor Mormont, allora lord comandante, che ha gridato contro l’omicidio del loro ospite alla sua stessa tavola.',
    },
  },
  {
    owner: 'othor',
    person: 'jeor-mormont',
    at: 177,
    through: 344,
    snapshot: true,
    type: { en: 'Late Lord Commander', it: 'Defunto Lord comandante' },
    words: {
      en: 'Jeor Mormont, then head of the Night’s Watch.',
      it: 'Jeor Mormont, allora capo dei Guardiani della notte.',
    },
  },
  {
    owner: 'samwell-tarly',
    person: 'jeor-mormont',
    at: 177,
    through: 199,
    retyped: false,
    opens: true,
    type: { en: 'Late Lord Commander', it: 'Defunto Lord comandante' },
    words: {
      en: 'Jeor Mormont, then Lord Commander, who talked with Sam about dragonglass at Craster’s Keep.',
      it: 'Jeor Mormont, allora lord comandante, che alla Fortezza di Craster ha parlato con Sam del vetro di drago.',
    },
  },
  {
    owner: 'small-paul',
    person: 'jeor-mormont',
    at: 177,
    through: 344,
    snapshot: true,
    type: { en: 'Late Lord Commander', it: 'Defunto Lord comandante' },
    words: {
      en: 'Jeor Mormont, then Lord Commander, whose raven Paul wanted.',
      it: 'Jeor Mormont, allora lord comandante, di cui Paul voleva il corvo.',
    },
  },
  {
    owner: 'thoren-smallwood',
    person: 'jeor-mormont',
    at: 177,
    through: 344,
    snapshot: true,
    type: { en: 'Late Lord Commander', it: 'Defunto Lord comandante' },
    words: {
      en: 'Jeor Mormont, then Lord Commander, whom Thoren urged to give battle to Mance Rayder’s host.',
      it: 'Jeor Mormont, allora lord comandante, che Thoren spingeva a dare battaglia all’esercito di Mance Rayder.',
    },
  },
  {
    owner: 'aemon',
    person: 'jon-snow',
    at: 177,
    through: 191,
    retyped: false,
    type: { en: 'Brother of the Watch', it: 'Confratello' },
    words: {
      en: 'Jon Snow, then the Lord Commander’s steward, torn between his vows and his brother’s war.',
      it: 'Jon Snow, allora attendente del lord comandante, diviso tra il giuramento e la guerra di suo fratello.',
    },
    split: true,
    show: {
      episode: 24,
      old: {
        en: 'Brother of the Watch · The Lord Commander’s steward, torn between his vows and his brother’s war. Aemon, a Targaryen by birth, tells him how he chose the Watch over his family.',
        it: 'Confratello · L’attendente del lord comandante, diviso tra il giuramento e la guerra di suo fratello. Aemon gli rivela di essere un Targaryen e di aver scelto i Guardiani invece della propria famiglia.',
      },
    },
  },
  {
    owner: 'eddison-tollett',
    person: 'jon-snow',
    at: 177,
    through: 271,
    type: {
      en: 'Former Lord Commander’s steward',
      it: 'Ex attendente del lord comandante',
    },
  },
  {
    owner: 'gilly',
    person: 'jon-snow',
    at: 177,
    through: 194,
    retyped: false,
    type: { en: 'King’s half-brother', it: 'Fratellastro del re' },
    words: {
      en: 'Jon Snow, then the Lord Commander’s steward, who promises Ghost will not hurt her.',
      it: 'Jon Snow, allora attendente del lord comandante, che le promette che Spettro non le farà del male.',
    },
  },
  {
    owner: 'jarman-buckwell',
    person: 'jon-snow',
    at: 177,
    through: 344,
    type: {
      en: 'Former Lord Commander’s steward',
      it: 'Ex attendente del lord comandante',
    },
  },
  {
    owner: 'othor',
    person: 'jon-snow',
    at: 177,
    through: 344,
    snapshot: true,
    type: {
      en: 'Former Lord Commander’s steward',
      it: 'Ex attendente del lord comandante',
    },
  },
  {
    owner: 'brynden-tully',
    person: 'lysa-arryn',
    at: 224,
    through: 263,
    retyped: false,
    opens: true,
    type: { en: 'Niece', it: 'Nipote' },
    words: {
      en: 'His niece, then lady of the Eyrie, who never answered Robb’s letters.',
      it: 'Sua nipote, allora signora del Nido dell’Aquila, che non ha mai risposto alle lettere di Robb.',
    },
  },
  {
    owner: 'hoster-tully',
    person: 'lysa-arryn',
    at: 224,
    through: 344,
    snapshot: true,
    retyped: false,
    type: { en: 'Daughter', it: 'Figlia' },
    words: {
      en: 'His daughter, then lady of the Eyrie, to whom Catelyn wrote to come to Riverrun before he died.',
      it: 'Sua figlia, allora signora del Nido dell’Aquila, a cui Catelyn aveva scritto di venire a Delta delle Acque prima che Hoster morisse.',
    },
  },
  {
    owner: 'lyn-corbray',
    person: 'lysa-arryn',
    at: 224,
    through: 344,
    retyped: false,
    opens: true,
    type: { en: 'Lady he courted', it: 'Signora da lui corteggiata' },
    words: {
      en: 'Lysa Arryn, then lady of the Eyrie.',
      it: 'Lysa Arryn, allora signora del Nido dell’Aquila.',
    },
  },
  {
    owner: 'marillion',
    person: 'lysa-arryn',
    at: 224,
    through: 235,
    type: {
      en: 'Late lady of the Eyrie',
      it: 'Defunta signora del Nido dell’Aquila',
    },
    words: {
      en: 'Lysa Arryn, then lady of the Eyrie.',
      it: 'Lysa Arryn, allora signora del Nido dell’Aquila.',
    },
  },
  {
    owner: 'marillion',
    person: 'lysa-arryn',
    at: 236,
    through: 344,
    retyped: false,
    opens: true,
    type: {
      en: 'Late lady of the Eyrie',
      it: 'Defunta signora del Nido dell’Aquila',
    },
    words: {
      en: 'Lysa Arryn, then lady of the Eyrie, whose murder he confesses to.',
      it: 'Lysa Arryn, allora signora del Nido dell’Aquila, di cui Marillion confessa l’omicidio.',
    },
  },
  {
    owner: 'mord',
    person: 'lysa-arryn',
    at: 224,
    through: 344,
    retyped: false,
    opens: true,
    type: { en: 'Liege lady', it: 'Signora' },
    words: {
      en: 'Lysa Arryn, then lady of the Eyrie, whose sky cells he kept.',
      it: 'Lysa Arryn, allora signora del Nido dell’Aquila, di cui Mord custodiva le celle del cielo.',
    },
    split: true,
    show: {
      episode: 37,
      old: {
        en: 'Liege lady · The lady of the Eyrie, whose sky cells he kept. She dies at the Moon Door.',
        it: 'Signora · La signora del Nido dell’Aquila, di cui custodiva le celle del cielo. Muore alla Porta della Luna.',
      },
    },
  },
  {
    owner: 'nestor-royce',
    person: 'lysa-arryn',
    at: 224,
    through: 344,
    retyped: false,
    opens: true,
    type: { en: 'Liege lady', it: 'Signora' },
    words: {
      en: 'Lysa Arryn, then lady of the Eyrie, for whom he held the Gates of the Moon.',
      it: 'Lysa Arryn, allora signora del Nido dell’Aquila, per cui Nestor teneva le Porte della Luna.',
    },
  },
  {
    owner: 'vardis-egen',
    person: 'lysa-arryn',
    at: 224,
    through: 344,
    snapshot: true,
    retyped: false,
    type: { en: 'Liege lady', it: 'Signora' },
    words: {
      en: 'Lysa Arryn, then lady of the Eyrie, for whom he fought as champion in the trial by combat.',
      it: 'Lysa Arryn, allora signora del Nido dell’Aquila, per cui Vardis ha combattuto come campione nel processo per duello.',
    },
  },
  {
    owner: 'gilly',
    person: 'mance-rayder',
    at: 282,
    through: 344,
    retyped: false,
    opens: true,
    type: {
      en: 'Father of the baby she nurses',
      it: 'Padre del bambino che allatta',
    },
    words: {
      en: 'Mance Rayder, then king of the wildlings, whose son she nurses in place of her own.',
      it: 'Mance Rayder, allora re dei bruti, di cui allatta il figlio al posto del proprio.',
    },
  },
  {
    owner: 'jarl',
    person: 'mance-rayder',
    at: 282,
    through: 302,
    snapshot: true,
    type: { en: 'Late king', it: 'Re defunto' },
    words: {
      en: 'Mance Rayder, then King-Beyond-the-Wall, who sent him to climb it.',
      it: 'Mance Rayder, allora Re oltre la Barriera, che lo aveva mandato a scalarla.',
    },
  },
  {
    owner: 'jarl',
    person: 'mance-rayder',
    at: 303,
    through: 344,
    snapshot: true,
    type: { en: 'Former King-Beyond-the-Wall', it: 'Ex Re oltre la Barriera' },
  },
  {
    owner: 'mag-the-mighty',
    person: 'mance-rayder',
    at: 282,
    through: 302,
    snapshot: true,
    type: { en: 'Late king', it: 'Re defunto' },
    words: {
      en: 'Mance Rayder, then King-Beyond-the-Wall, whose host he follows south at the head of the giants.',
      it: 'Mance Rayder, allora Re oltre la Barriera, di cui segue l’esercito verso sud alla testa dei giganti.',
    },
  },
  {
    owner: 'mag-the-mighty',
    person: 'mance-rayder',
    at: 303,
    through: 344,
    snapshot: true,
    type: { en: 'Former King-Beyond-the-Wall', it: 'Ex Re oltre la Barriera' },
  },
  {
    owner: 'styr',
    person: 'mance-rayder',
    at: 282,
    through: 302,
    snapshot: true,
    type: { en: 'Late king', it: 'Re defunto' },
    words: {
      en: 'Mance Rayder, then King-Beyond-the-Wall, who sends him and Jarl to climb the Wall, with Jon to tell them what he knows of the Watch.',
      it: 'Mance Rayder, allora Re oltre la Barriera, che manda Styr e Jarl a scalare la Barriera, con Jon a dire loro quello che sa dei Guardiani della notte.',
    },
  },
  {
    owner: 'styr',
    person: 'mance-rayder',
    at: 303,
    through: 344,
    snapshot: true,
    type: { en: 'Former King-Beyond-the-Wall', it: 'Ex Re oltre la Barriera' },
  },
  {
    owner: 'ygritte',
    person: 'mance-rayder',
    at: 282,
    through: 302,
    snapshot: true,
    type: { en: 'Late king', it: 'Re defunto' },
    words: {
      en: 'Mance Rayder, then King-Beyond-the-Wall, to whose tent she brings Jon.',
      it: 'Mance Rayder, allora Re oltre la Barriera, nella cui tenda Ygritte porta Jon.',
    },
  },
  {
    owner: 'ygritte',
    person: 'mance-rayder',
    at: 303,
    through: 344,
    snapshot: true,
    type: { en: 'Former King-Beyond-the-Wall', it: 'Ex Re oltre la Barriera' },
  },
  {
    owner: 'jon-snow',
    person: 'mance-rayder',
    at: 282,
    through: 299,
    retyped: false,
    opens: true,
    type: { en: 'Late king', it: 'Re defunto' },
    words: {
      en: 'Mance Rayder, then Stannis’s prisoner, burned in a cage before the free folk.',
      it: 'Mance Rayder, allora prigioniero di Stannis, bruciato in una gabbia davanti al popolo libero.',
    },
  },
  {
    owner: 'melisandre',
    person: 'mance-rayder',
    at: 282,
    through: 302,
    retyped: false,
    opens: true,
    type: { en: 'Late king', it: 'Re defunto' },
    words: {
      en: 'Mance Rayder, then Stannis’s prisoner, whom she burns in a cage before the free folk, with the great horn.',
      it: 'Mance Rayder, allora prigioniero di Stannis, che Melisandre brucia in una gabbia davanti al popolo libero, insieme al grande corno.',
    },
  },
  {
    owner: 'jon-snow',
    person: 'mance-rayder',
    at: 303,
    through: 306,
    type: { en: 'Former King-Beyond-the-Wall', it: 'Ex Re oltre la Barriera' },
    words: {
      en: 'The former wildling king, alive.',
      it: 'L’ex re dei bruti, vivo.',
    },
  },
  {
    owner: 'jon-snow',
    person: 'mance-rayder',
    at: 307,
    through: 310,
    retyped: false,
    opens: true,
    type: { en: 'Former King-Beyond-the-Wall', it: 'Ex Re oltre la Barriera' },
    words: {
      en: 'The former wildling king, gone south with six spearwives to free the girl Ramsay is to marry.',
      it: 'L’ex re dei bruti, partito verso sud con sei mogli di lancia per liberare la ragazza che Ramsay deve sposare.',
    },
  },
  {
    owner: 'lord-of-bones',
    person: 'mance-rayder',
    at: 303,
    through: 344,
    type: { en: 'Former King-Beyond-the-Wall', it: 'Ex Re oltre la Barriera' },
    words: {
      en: 'The former King-Beyond-the-Wall.',
      it: 'L’ex Re oltre la Barriera.',
    },
  },
  {
    owner: 'tormund',
    person: 'mance-rayder',
    at: 303,
    through: 324,
    type: { en: 'Former King-Beyond-the-Wall', it: 'Ex Re oltre la Barriera' },
    words: {
      en: 'The former King-Beyond-the-Wall, taken when Stannis’s knights broke the free folk.',
      it: 'L’ex Re oltre la Barriera, catturato quando i cavalieri di Stannis hanno spezzato il popolo libero.',
    },
  },
  {
    owner: 'tormund',
    person: 'mance-rayder',
    at: 325,
    through: 340,
    retyped: false,
    opens: true,
    type: { en: 'Former King-Beyond-the-Wall', it: 'Ex Re oltre la Barriera' },
    chained: true,
    words: {
      en: 'The former King-Beyond-the-Wall, taken when Stannis’s knights broke the free folk.',
      it: 'L’ex Re oltre la Barriera, catturato quando i cavalieri di Stannis hanno spezzato il popolo libero.',
    },
  },
  {
    owner: 'tormund',
    person: 'mance-rayder',
    at: 341,
    through: 344,
    retyped: false,
    opens: true,
    type: { en: 'Former King-Beyond-the-Wall', it: 'Ex Re oltre la Barriera' },
    chained: true,
    words: {
      en: 'The former King-Beyond-the-Wall, taken when Stannis’s knights broke the free folk.',
      it: 'L’ex Re oltre la Barriera, catturato quando i cavalieri di Stannis hanno spezzato il popolo libero.',
    },
  },
  {
    owner: 'melisandre',
    person: 'mance-rayder',
    at: 303,
    through: 320,
    retyped: false,
    opens: true,
    type: { en: 'Prisoner she spared', it: 'Prigioniero risparmiato' },
    words: {
      en: 'The former wildling king she spared from the fire, giving his face to the Lord of Bones, who burned in his place.',
      it: 'L’ex re dei bruti che lei ha risparmiato dal fuoco, dando il volto di Mance al Lord delle Ossa, bruciato al suo posto.',
    },
  },
  {
    owner: 'melisandre',
    person: 'mance-rayder',
    at: 321,
    through: 340,
    retyped: false,
    opens: true,
    type: { en: 'Prisoner she spared', it: 'Prigioniero risparmiato' },
    words: {
      en: 'The former wildling king she spared from the fire.',
      it: 'L’ex re dei bruti che lei ha risparmiato dal fuoco.',
    },
  },
  {
    owner: 'melisandre',
    person: 'mance-rayder',
    at: 341,
    through: 344,
    retyped: false,
    opens: true,
    type: { en: 'Prisoner she spared', it: 'Prigioniero risparmiato' },
    words: {
      en: 'The former wildling king she spared and sent south.',
      it: 'L’ex re dei bruti che lei ha risparmiato e mandato a sud.',
    },
  },
  {
    owner: 'dalla',
    person: 'mance-rayder',
    at: 282,
    through: 344,
    snapshot: true,
    retyped: false,
    type: { en: 'Husband', it: 'Marito' },
    words: {
      en: 'Her husband, then a prisoner at Castle Black.',
      it: 'Suo marito, allora prigioniero a Castello Nero.',
    },
  },
  {
    owner: 'dacey-mormont',
    person: 'robb-stark',
    at: 195,
    through: 344,
    type: { en: 'Late king', it: 'Re defunto' },
  },
  {
    owner: 'galbart-glover',
    person: 'robb-stark',
    at: 195,
    through: 344,
    type: { en: 'Late king', it: 'Re defunto' },
  },
  {
    owner: 'greatjon-umber',
    person: 'robb-stark',
    at: 195,
    through: 344,
    type: { en: 'Late king', it: 'Re defunto' },
  },
  {
    owner: 'jason-mallister',
    person: 'robb-stark',
    at: 195,
    through: 344,
    type: { en: 'Late king', it: 'Re defunto' },
  },
  {
    owner: 'maege-mormont',
    person: 'robb-stark',
    at: 195,
    through: 344,
    type: { en: 'Late king', it: 'Re defunto' },
  },
  {
    owner: 'robett-glover',
    person: 'robb-stark',
    at: 195,
    through: 271,
    showType: true,
    type: { en: 'Late king', it: 'Re defunto' },
  },
  {
    owner: 'ryman-frey',
    person: 'robb-stark',
    at: 195,
    through: 263,
    type: { en: 'Late king', it: 'Re defunto' },
  },
  {
    owner: 'smalljon-umber',
    person: 'robb-stark',
    at: 195,
    through: 271,
    type: { en: 'Late king', it: 'Re defunto' },
  },
  {
    owner: 'edmure-tully',
    person: 'robb-stark',
    at: 195,
    through: 263,
    type: { en: 'Late nephew and king', it: 'Defunto nipote e re' },
  },
  {
    owner: 'sansa-stark',
    person: 'robb-stark',
    at: 203,
    through: 204,
    retyped: false,
    opens: true,
    type: { en: 'Brother', it: 'Fratello' },
    words: {
      en: 'Her brother, then King in the North.',
      it: 'Suo fratello, allora Re del Nord.',
    },
  },
  {
    owner: 'gilly',
    person: 'jon-snow',
    at: 195,
    through: 199,
    snapshot: true,
    type: { en: 'Late king’s half-brother', it: 'Fratellastro del re defunto' },
  },
]

const { archive } = loadedSeries('game-of-thrones')

const BOOKS_END = lastCountOf(archive, 'chapter')

const SHOW_END = lastCountOf(archive, 'episode')

/** A pin whose card the show keeps in its old words. */
interface ShownPin extends StalePin {
  show: { episode: number; old: Record<Locale, string> }
}

/** A pin with words new on the card. */
interface WordedPin extends StalePin {
  words: Record<Locale, string>
}

/** One relationship entry's counts and medium. */
interface EntryCounts {
  chapter: number | undefined
  /** Whether a chapter reader is told the entry. */
  chapters: boolean
  episode: number
  source: string | undefined
}

/** The owner's relationship entries, each with its counts and medium. */
function entriesOf(owner: string): EntryCounts[] {
  const entity = archive.getCharacter(owner)
  if (entity === undefined) {
    throw new Error(`${owner} is not a character`)
  }

  return archive
    .datedOf(entity, 'relationships')
    .map((entry) => ({
      chapter: entry.chapter,
      episode: entry.episode,
      source: entry.source,
      chapters: toldIn(entry, 'chapter'),
    }))
}

const cards = new Map<string, string>()

/** A card's type and words at a count, as one text, read once. */
function cardAt(
  pair: [string, string],
  [unit, count]: [Unit, number],
  locale: Locale,
): string {
  const key = `${pair.join('>')} ${unit} ${String(count)} ${locale}`
  const known = cards.get(key)
  if (known !== undefined) {
    return known
  }
  const type = typeOn(pair, [unit, count], locale) ?? ''
  const card = `${type} · ${cardOn(pair, [unit, count], locale) ?? ''}`
  cards.set(key, card)

  return card
}

/** Whether a pin changes a card on an owner's page at a chapter. */
function pinnedAt({
  owner,
  person,
  at,
}: Pick<StalePin, 'at' | 'owner' | 'person'>): boolean {
  return PINS.some(
    (pin) => pin.owner === owner && pin.person === person && pin.at === at,
  )
}

const SNAPSHOTS = PINS.filter(({ snapshot }) => snapshot === true)

const SHOWN = PINS.filter((pin): pin is ShownPin => pin.show !== undefined)

const SPLITS = SHOWN.filter(({ split }) => split === true)

const RETYPED = PINS.filter(({ retyped }) => retyped !== false)

const WORDED = PINS.filter((pin): pin is WordedPin => pin.words !== undefined)

describe('Game of Thrones older book cards on the North, the Wall and Essos', () => {
  it.each(SNAPSHOTS)(
    'files a books-only snapshot for $owner at chapter $at',
    ({ owner, at }) => {
      const told = entriesOf(owner).filter(
        ({ chapter, chapters }) => chapters && chapter === at,
      )

      // One entry, told in chapters alone: an entry that lost its `source`
      // would reach the show too, at its ordering episode.
      expect(told.map(({ source }) => source)).toStrictEqual(['chapter'])
    },
  )

  // A card reworded in place sits in a snapshot the books already open at
  // the chapter: no new one is filed.
  it.each(PINS.filter(({ snapshot }) => snapshot === undefined))(
    'rewords $owner’s card on $person in a books snapshot already open at chapter $at',
    ({ owner, at }) => {
      expect(
        entriesOf(owner).some(
          ({ chapter, chapters }) => chapters && chapter === at,
        ),
      ).toBe(true)
    },
  )

  // A split keeps the shared page's episode in the show alone, so the show
  // walks the same pages as before.
  it.each(SPLITS)(
    'splits $owner’s page at chapter $at between the media',
    ({ owner, at, show }) => {
      const pair = entriesOf(owner).filter(
        ({ chapter, episode }) => chapter === at && episode === show.episode,
      )

      expect(
        pair
          .map(({ source = 'both' }) => source)
          .toSorted((a, b) => a.localeCompare(b)),
      ).toStrictEqual(['chapter', 'episode'])
    },
  )
})

describe.each(LOCALES)(
  'Game of Thrones older book cards on the North, the Wall and Essos, in %s',
  (locale) => {
    it.each(PINS)(
      'types $owner’s card on $person at chapter $at',
      ({ owner, person, at, type }) => {
        expect(typeOn([owner, person], ['chapter', at], locale)).toBe(
          type[locale],
        )
      },
    )

    it.each(RETYPED)(
      'retypes $owner’s card on $person at chapter $at, and not before',
      ({ owner, person, at, type }) => {
        expect(typeOn([owner, person], ['chapter', at - 1], locale)).not.toBe(
          type[locale],
        )
      },
    )

    it.each(
      PINS.filter(
        ({ retyped, opens }) => retyped === false && opens === undefined,
      ),
    )(
      'keeps $owner’s type on $person across chapter $at',
      ({ owner, person, at, type }) => {
        const before = typeOn([owner, person], ['chapter', at - 1], locale)

        expect(before === undefined || before === type[locale]).toBe(true)
      },
    )

    it.each(WORDED)(
      'shows $owner’s words on $person at chapter $at',
      ({ owner, person, at, words }) => {
        expect(words[locale]).not.toBe('')
        expect(cardOn([owner, person], ['chapter', at], locale)).toContain(
          words[locale],
        )
      },
    )

    it.each(WORDED.filter(({ chained }) => chained === undefined))(
      'opens $owner’s new words on $person at chapter $at, and not before',
      ({ owner, person, at, words }) => {
        expect(
          cardOn([owner, person], ['chapter', at - 1], locale) ?? '',
        ).not.toContain(words[locale])
      },
    )

    it.each(PINS)(
      'carries $owner’s card on $person unchanged from chapter $at to $through',
      ({ owner, person, at, through }) => {
        const opened = cardAt([owner, person], ['chapter', at], locale)

        for (let count = at + 1; count <= through; count += 1) {
          expect(
            cardAt([owner, person], ['chapter', count], locale),
            `chapter ${String(count)}`,
          ).toBe(opened)
        }
      },
    )

    it.each(PINS.filter(({ through }) => through < BOOKS_END))(
      'shows $owner’s new card on $person no further than chapter $through',
      ({ owner, person, at, through }) => {
        expect(
          cardAt([owner, person], ['chapter', through + 1], locale),
        ).not.toBe(cardAt([owner, person], ['chapter', at], locale))
      },
    )

    // The show keeps every card it had: a new type or new words never reach
    // an episode reader. Every episode is read, so an entry that lost its
    // `source` shows here.
    it.each(RETYPED.filter(({ showType }) => showType === undefined))(
      'keeps $owner’s chapter-$at type on $person out of the show',
      ({ owner, person, type }) => {
        for (let count = 1; count <= SHOW_END; count += 1) {
          expect(
            typeOn([owner, person], ['episode', count], locale),
            `episode ${String(count)}`,
          ).not.toBe(type[locale])
        }
      },
    )

    it.each(WORDED)(
      'keeps $owner’s chapter-$at words on $person out of the show',
      ({ owner, person, words }) => {
        for (let count = 1; count <= SHOW_END; count += 1) {
          expect(
            cardOn([owner, person], ['episode', count], locale) ?? '',
            `episode ${String(count)}`,
          ).not.toContain(words[locale])
        }
      },
    )

    it.each(PINS)(
      'keeps $owner’s chapter-$at card on $person out of the show',
      ({ owner, person, at }) => {
        const card = cardAt([owner, person], ['chapter', at], locale)

        for (let count = 1; count <= SHOW_END; count += 1) {
          expect(
            cardAt([owner, person], ['episode', count], locale),
            `episode ${String(count)}`,
          ).not.toBe(card)
        }
      },
    )

    // A split page's show half keeps the card both media told before.
    it.each(SHOWN)(
      'keeps $owner’s old card on $person in the show at episode $show.episode',
      ({ owner, person, show }) => {
        expect(cardAt([owner, person], ['episode', show.episode], locale)).toBe(
          show.old[locale],
        )
      },
    )

    it.each(SNAPSHOTS)(
      'keeps $owner’s people, in order, at the chapter-$at snapshot',
      ({ owner, at }) => {
        expect(people(owner, ['chapter', at], locale)).toStrictEqual(
          people(owner, ['chapter', at - 1], locale),
        )
      },
    )

    // A snapshot copies the page before it: every card no pin swaps there is
    // the card the page showed one chapter before, type and words alike.
    it.each(SNAPSHOTS)(
      'copies $owner’s unpinned cards into the chapter-$at snapshot',
      ({ owner, at }) => {
        const unpinned = people(owner, ['chapter', at], locale).filter(
          (person) => !pinnedAt({ owner, person, at }),
        )
        const page = (count: number): string[] =>
          unpinned.map(
            (person) =>
              `${person}: ${cardAt([owner, person], ['chapter', count], locale)}`,
          )

        expect(page(at)).toStrictEqual(page(at - 1))
      },
    )
  },
)
