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
// siblings the rows missed (Melisandre's and Dalla's cards on Mance, Gilly's
// type on Jon and Hallis's on Robb after Robb's death, and the "King's mother"
// cards on Catelyn from then on) are pinned here too. Every card
// changes in the books alone. A card whose own snapshot opens at `at` is
// reworded in place; `snapshot` marks one the owner's page files a new
// books-only snapshot for, copying the page before it with only the pinned
// cards swapped. `show` gives the card the show keeps at `episode`, word for
// word, where both media told it before; `split` marks a page both media
// shared at `at` that this batch splits (#2717 split Cersei's, Ilyn's and
// Pycelle's before it). `words` are the
// card's whole words at `at`, new there, unless `chained` (a pin before it on the same pair opened
// them); `type` is its type there, new at `at` unless `retyped` is false.
// `opens` marks a card the books first wrote at `at`, so the type it keeps
// is not the type of the card before it; `showType` marks a type the show
// gives the same person on its own page, so only the whole card is kept out
// of the show. `shared` gives the episodes, first and last, where the show
// (reworded by #2716) gives the same whole card, type or words in a locale
// as the books' new card; only those episodes are spared the checks that keep
// the books' card out of the show, and each must really match. `show.old` is the card the show gives at `episode`, word for
// word: the card both media told before, or #2716's where the show rewords
// it at that episode. `through` is the last site chapter that shows the card.
/** The first and last episode of a run. */
type Span = [number, number]

/** The part of a card the show can give the books' way. */
type SharedPart = 'card' | 'type' | 'words'

interface StalePin {
  at: number
  chained?: true
  opens?: true
  owner: string
  person: string
  retyped?: false
  shared?: Partial<Record<SharedPart, Partial<Record<Locale, Span>>>>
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
      en: 'Balon Greyjoy, then king, whose death reaches Aeron on Great Wyk. Aeron never agreed with Balon that Asha should rule the isles.',
      it: 'Balon Greyjoy, allora re, la cui morte viene annunciata ad Aeron su Grande Wyk. Aeron non è mai stato d’accordo con Balon sul fatto che Asha dovesse regnare sulle isole.',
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
      en: 'Her father, then king, who wanted her to follow him. Balon is dead, and she claims his throne.',
      it: 'Il padre, allora re, che la voleva come erede. Balon è morto, e lei ne reclama il trono.',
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
    words: {
      en: 'Her father, then king, who wanted her to follow him. After Balon’s death she claimed his throne at the kingsmoot.',
      it: 'Il padre, allora re, che la voleva come erede. Dopo la morte di Balon lei ne ha reclamato il trono all’acclamazione di re.',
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
    words: {
      en: 'Drogo, then his khal. The blood magic left Drogo empty, his khalasar broke apart, and Drogo died.',
      it: 'Drogo, allora il suo khal. La magia del sangue ha lasciato Drogo assente, il suo khalasar si è diviso, e Drogo è morto.',
    },
  },
  {
    owner: 'qotho',
    person: 'drogo',
    at: 69,
    through: 344,
    shared: { type: { en: [10, 73], it: [10, 73] } },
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
      en: 'Robert’s former Hand. He found out that her children are Jaime’s and told her to flee. When Robert dies, she has him seized.',
      it: 'L’ex Primo Cavaliere di Robert. Ha scoperto che i figli della regina sono di Jaime e le ha detto di fuggire. Alla morte di Robert, Cersei lo fa arrestare.',
    },
    show: {
      episode: 7,
      old: {
        en: 'Enemy · Eddard Stark, then Robert’s Hand. He found out that her children are Jaime’s and told her to flee. When Robert dies, she has him seized.',
        it: 'Nemico · Eddard Stark, allora Primo Cavaliere di Robert. Ha scoperto che i figli della regina sono di Jaime e le ha detto di fuggire. Alla morte di Robert, Cersei fa arrestare Eddard.',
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
      en: 'Robert’s former Hand, who found out that her children are Jaime’s. Joffrey had him beheaded.',
      it: 'L’ex Primo Cavaliere di Robert, che aveva scoperto che i figli della regina sono di Jaime. Joffrey lo ha fatto decapitare.',
    },
    show: {
      episode: 9,
      old: {
        en: 'Enemy · Eddard Stark, then Robert’s Hand, who found out that her children are Jaime’s. Joffrey had him beheaded.',
        it: 'Nemico · Eddard Stark, allora Primo Cavaliere di Robert, che aveva scoperto che i figli della regina sono di Jaime. Joffrey lo ha fatto decapitare.',
      },
    },
  },
  {
    owner: 'ilyn-payne',
    person: 'eddard-stark',
    at: 66,
    through: 344,
    shared: { words: { en: [9, 73] } },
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
        en: 'Man he beheaded · Eddard Stark, Robert’s former Hand, whom he beheaded on Joffrey’s order with Eddard’s own sword.',
        it: 'Uomo decapitato da lui · Eddard Stark, ex Primo Cavaliere di Robert, decapitato da Ilyn per ordine di Joffrey con la spada dello stesso Eddard.',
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
      en: 'Robert’s former Hand. In the throne room the men of the City Watch turned on him, and he was seized.',
      it: 'L’ex Primo Cavaliere di Robert. Nella sala del trono gli uomini della Guardia cittadina si sono rivoltati contro Eddard, ed Eddard è stato arrestato.',
    },
    split: true,
    show: {
      episode: 7,
      old: {
        en: 'Man he betrayed · Eddard Stark, then Robert’s Hand. In the throne room the men of the City Watch turned on him, and he was seized.',
        it: 'Uomo tradito da lui · Eddard Stark, allora Primo Cavaliere di Robert. Nella sala del trono gli uomini della Guardia cittadina si sono rivoltati contro Eddard, che è stato arrestato.',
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
      en: 'Robert’s former Hand, who says the throne is not Joffrey’s. Joffrey has him seized for treason.',
      it: 'L’ex Primo Cavaliere di Robert, che sostiene che il trono non spetti a Joffrey. Joffrey lo fa arrestare per tradimento.',
    },
    split: true,
    show: {
      episode: 7,
      old: {
        en: 'Traitor in his eyes · Eddard Stark, then Robert’s Hand, who says the throne is not Joffrey’s. Joffrey has him seized for treason.',
        it: 'Traditore ai suoi occhi · Eddard Stark, allora Primo Cavaliere di Robert, che sostiene che il trono non spetti a Joffrey. Joffrey lo fa arrestare per tradimento.',
      },
    },
  },
  {
    owner: 'joffrey-baratheon',
    person: 'eddard-stark',
    at: 66,
    through: 109,
    shared: { words: { en: [9, 13] } },
    retyped: false,
    opens: true,
    type: { en: 'Man he had beheaded', it: 'Uomo fatto decapitare da lui' },
    words: {
      en: 'Robert’s former Hand, who confessed to treason before the Great Sept. Joffrey had him beheaded instead of sending him to the Wall.',
      it: 'L’ex Primo Cavaliere di Robert, che ha confessato il tradimento davanti al Grande Tempio. Joffrey lo ha fatto decapitare invece di mandarlo alla Barriera.',
    },
    split: true,
    show: {
      episode: 9,
      old: {
        en: 'Man he had beheaded · Eddard Stark, Robert’s former Hand, who confessed to treason before the Great Sept. Joffrey had him beheaded instead of sending him to the Wall.',
        it: 'Uomo fatto decapitare da lui · Eddard Stark, ex Primo Cavaliere di Robert, che ha confessato il tradimento davanti al Grande Tempio. Joffrey lo ha fatto decapitare invece di mandarlo alla Barriera.',
      },
    },
  },
  {
    owner: 'pycelle',
    person: 'eddard-stark',
    at: 50,
    through: 65,
    shared: { words: { en: [7, 8] } },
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
        en: 'Prisoner · Eddard Stark, Robert’s former Hand, seized for treason in the throne room after Robert’s death.',
        it: 'Prigioniero · Eddard Stark, ex Primo Cavaliere di Robert, arrestato per tradimento nella sala del trono dopo la morte di Robert.',
      },
    },
  },
  {
    owner: 'pycelle',
    person: 'eddard-stark',
    at: 66,
    through: 98,
    shared: { words: { en: [9, 12] } },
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
        en: 'Prisoner · Eddard Stark, Robert’s former Hand, seized for treason after Robert’s death and beheaded on Joffrey’s order.',
        it: 'Prigioniero · Eddard Stark, ex Primo Cavaliere di Robert, arrestato per tradimento dopo la morte di Robert e decapitato per ordine di Joffrey.',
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
      en: 'Robert’s former Hand. As Robert lay dying, Renly offered him men to seize the queen’s children, and Eddard refused.',
      it: 'L’ex Primo Cavaliere di Robert. Mentre Robert moriva, Renly gli ha offerto degli uomini per prendere i figli della regina, ed Eddard ha rifiutato.',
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
      en: 'Robert’s former Hand, who refused the men Renly offered him to seize the queen’s children. Joffrey had him beheaded.',
      it: 'L’ex Primo Cavaliere di Robert, che aveva rifiutato gli uomini offerti da Renly per prendere i figli della regina. Joffrey lo ha fatto decapitare.',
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
        en: 'Old friend · Eddard Stark, then his Hand, whom he named Protector of the Realm as he lay dying.',
        it: 'Vecchio amico · Eddard Stark, allora suo Primo Cavaliere, che Robert ha nominato Protettore del Regno mentre stava morendo.',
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
      en: 'Robert’s former Hand, now a prisoner. Varys visits him in the dungeons and urges him to confess for his daughters’ sake.',
      it: 'L’ex Primo Cavaliere di Robert, ora prigioniero. Varys lo va a trovare nelle segrete e lo esorta a confessare per il bene delle figlie.',
    },
  },
  {
    owner: 'varys',
    person: 'eddard-stark',
    at: 66,
    through: 81,
    shared: { words: { en: [9, 19] } },
    retyped: false,
    opens: true,
    type: { en: 'Prisoner', it: 'Prigioniero' },
    words: {
      en: 'Robert’s former Hand. Varys urged him to confess to save his daughters, and Joffrey had him beheaded all the same.',
      it: 'L’ex Primo Cavaliere di Robert. Varys lo aveva esortato a confessare per salvare le figlie, e Joffrey lo ha fatto decapitare lo stesso.',
    },
    split: true,
    show: {
      episode: 9,
      old: {
        en: 'Prisoner · Eddard Stark, Robert’s former Hand. Varys urged him to confess to save his daughters, and Joffrey had him beheaded all the same.',
        it: 'Prigioniero · Eddard Stark, ex Primo Cavaliere di Robert. Varys lo aveva esortato a confessare per salvare le figlie, e Joffrey lo ha fatto decapitare lo stesso.',
      },
    },
  },
  {
    owner: 'benjen-stark',
    person: 'eddard-stark',
    at: 66,
    through: 344,
    shared: {
      card: { en: [9, 73], it: [9, 73] },
      words: { en: [9, 73], it: [9, 73] },
    },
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
        en: 'Brother · His elder brother, then lord of Winterfell, beheaded in the capital.',
        it: 'Fratello · Il fratello maggiore, allora lord di Grande Inverno, decapitato nella capitale.',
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
      en: 'Eddard Stark, then Lord of Winterfell. Gared fled south, and Eddard beheaded him as a deserter.',
      it: 'Eddard Stark, allora lord di Grande Inverno. Gared è fuggito a sud, ed Eddard lo ha decapitato come disertore.',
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
      en: 'Eddard Stark, then Lord of Winterfell, whose bastard son Jon is. Eddard was arrested for treason and beheaded in King’s Landing.',
      it: 'Eddard Stark, allora lord di Grande Inverno, di cui Jon è il figlio bastardo. Eddard è stato arrestato per tradimento e decapitato ad Approdo del Re.',
    },
  },
  {
    owner: 'jon-snow',
    person: 'eddard-stark',
    at: 71,
    through: 79,
    shared: {
      card: { en: [10, 10], it: [10, 10] },
      words: { en: [10, 10], it: [10, 10] },
    },
    retyped: false,
    opens: true,
    type: { en: 'Father', it: 'Padre' },
    words: {
      en: 'Eddard Stark, then Lord of Winterfell, beheaded in King’s Landing. When the news reaches the Wall, Jon tries to leave and join Robb.',
      it: 'Eddard Stark, allora lord di Grande Inverno, decapitato ad Approdo del Re. Quando la notizia arriva alla Barriera, Jon tenta di partire per unirsi a Robb.',
    },
    split: true,
    show: {
      episode: 10,
      old: {
        en: 'Father · Eddard Stark, then Lord of Winterfell, beheaded in King’s Landing. When the news reaches the Wall, Jon tries to leave and join Robb.',
        it: 'Padre · Eddard Stark, allora lord di Grande Inverno, decapitato ad Approdo del Re. Quando la notizia arriva alla Barriera, Jon tenta di partire per unirsi a Robb.',
      },
    },
  },
  {
    owner: 'yoren',
    person: 'eddard-stark',
    at: 66,
    through: 74,
    shared: { type: { it: [9, 11] } },
    type: {
      en: 'Late lord of Winterfell',
      it: 'Defunto lord di Grande Inverno',
    },
    words: {
      en: 'Yoren once rode to Eddard with word that his wife had seized Tyrion. Eddard was beheaded before a crowd in King’s Landing.',
      it: 'Yoren aveva portato a Eddard la notizia che sua moglie aveva catturato Tyrion. Eddard è stato decapitato davanti alla folla ad Approdo del Re.',
    },
    split: true,
    show: {
      episode: 9,
      old: {
        en: 'Late Lord of Winterfell · Yoren once rode to him with word that his wife had seized Tyrion. Eddard was beheaded before a crowd in King’s Landing.',
        it: 'Defunto lord di Grande Inverno · Yoren gli aveva portato la notizia che sua moglie aveva catturato Tyrion. Eddard è stato decapitato davanti alla folla ad Approdo del Re.',
      },
    },
  },
  {
    owner: 'aemon',
    person: 'jeor-mormont',
    at: 177,
    through: 260,
    shared: {
      card: { en: [24, 73], it: [24, 73] },
      words: { en: [24, 73], it: [24, 73] },
    },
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
        en: 'Late Lord Commander · Jeor Mormont, then head of the Night’s Watch, whose maester Aemon was.',
        it: 'Defunto Lord comandante · Jeor Mormont, allora capo dei Guardiani della notte, di cui Aemon era il maestro.',
      },
    },
  },
  {
    owner: 'alliser-thorne',
    person: 'jeor-mormont',
    at: 177,
    through: 344,
    shared: {
      card: { en: [24, 46], it: [24, 46] },
      words: { en: [24, 46], it: [24, 46] },
    },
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
        en: 'Late Lord Commander · Jeor Mormont, then head of the Night’s Watch, who sent Alliser to King’s Landing with the dead man’s hand to ask the king for help.',
        it: 'Defunto Lord comandante · Jeor Mormont, allora capo dei Guardiani della notte, che aveva mandato Alliser ad Approdo del Re con la mano del morto, per chiedere aiuto al re.',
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
      en: 'Jeor Mormont, then head of the Night’s Watch. Bowen sat at his table among the officers.',
      it: 'Jeor Mormont, allora capo dei Guardiani della notte. Bowen sedeva alla sua tavola con gli altri ufficiali.',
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
      en: 'Jeor Mormont, then Lord Commander, whom Chett’s plotters meant to kill before they deserted. The snow ruined the plan.',
      it: 'Jeor Mormont, allora lord comandante, che i congiurati di Chett volevano uccidere prima di disertare. La neve aveva mandato a monte il piano.',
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
      en: 'Jeor Mormont, then Lord Commander, who brought forty-four survivors of the Fist to Craster’s keep. Craster wanted them gone.',
      it: 'Jeor Mormont, allora lord comandante, che ha portato alla fortezza di Craster quarantaquattro sopravvissuti del Pugno. Craster li voleva fuori dai piedi.',
    },
  },
  {
    owner: 'dareon',
    person: 'jeor-mormont',
    at: 177,
    through: 240,
    shared: {
      card: { en: [24, 73], it: [24, 73] },
      words: { en: [24, 73], it: [24, 73] },
    },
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
        en: 'Late Lord Commander · Jeor Mormont, then head of the Night’s Watch, who took Dareon’s group of recruits into the Watch.',
        it: 'Defunto Lord comandante · Jeor Mormont, allora capo dei Guardiani della notte, che aveva accolto nei Guardiani il gruppo di reclute di Dareon.',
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
      en: 'Jeor Mormont, then Lord Commander, who cried that there was no worse crime than murder at a host’s table. Ollo stabbed him.',
      it: 'Jeor Mormont, allora lord comandante, che ha gridato che non c’è delitto peggiore di un omicidio alla tavola di chi ti ospita. Ollo lo ha pugnalato.',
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
      en: 'Jeor Mormont, then Lord Commander, stabbed by Ollo in the mutiny at Craster’s Keep. Edd got away with Grenn and a few others.',
      it: 'Jeor Mormont, allora lord comandante, pugnalato da Ollo durante l’ammutinamento alla Fortezza di Craster. Edd è riuscito a fuggire con Grenn e pochi altri.',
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
      en: 'Jeor Mormont, then Lord Commander, betrayed and killed at Craster’s Keep. Grenn is one of the few who made it back to the Wall.',
      it: 'Jeor Mormont, allora lord comandante, tradito e ucciso alla Fortezza di Craster. Grenn è uno dei pochi che sono tornati alla Barriera.',
    },
  },
  {
    owner: 'jaremy-rykker',
    person: 'jeor-mormont',
    at: 177,
    through: 344,
    shared: { card: { en: [24, 73] }, words: { en: [24, 73] } },
    snapshot: true,
    showType: true,
    type: { en: 'Late Lord Commander', it: 'Defunto Lord comandante' },
    words: {
      en: 'Jeor Mormont, then head of the Night’s Watch, under whom Jaremy commanded rangers.',
      it: 'Jeor Mormont, allora capo dei Guardiani della notte. Jaremy comandava i ranger sotto Jeor.',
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
      en: 'Jeor Mormont, then Lord Commander, who cried out against the murder of their host at his own table. Ollo stabbed him.',
      it: 'Jeor Mormont, allora lord comandante, che ha gridato contro l’omicidio del loro ospite alla sua stessa tavola. Ollo lo ha pugnalato.',
    },
  },
  {
    owner: 'othor',
    person: 'jeor-mormont',
    at: 177,
    through: 344,
    shared: {
      card: { en: [24, 73], it: [24, 73] },
      type: { en: [24, 73], it: [24, 73] },
      words: { en: [24, 73], it: [24, 73] },
    },
    snapshot: true,
    type: { en: 'Late Lord Commander', it: 'Defunto Lord comandante' },
    words: {
      en: 'Jeor Mormont, then head of the Night’s Watch. Othor’s corpse rose and attacked him in his rooms.',
      it: 'Jeor Mormont, allora capo dei Guardiani della notte. Il cadavere di Othor si è rialzato e lo ha aggredito nelle sue stanze.',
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
      en: 'Jeor Mormont, then Lord Commander, who talked with Sam about dragonglass at Craster’s Keep. Ollo stabbed him in the mutiny, and dying he told Sam to reach the Wall and to ask his son Jorah to take the black.',
      it: 'Jeor Mormont, allora lord comandante, che alla Fortezza di Craster ha parlato con Sam del vetro di drago. Ollo lo ha pugnalato nell’ammutinamento, e morendo ha detto a Sam di raggiungere la Barriera e di chiedere a suo figlio Jorah di prendere il nero.',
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
      en: 'Jeor Mormont, then Lord Commander, whose raven Paul wanted. Jeor led the survivors out of the Fist.',
      it: 'Jeor Mormont, allora lord comandante, di cui Paul voleva il corvo. Jeor ha guidato i sopravvissuti fuori dal Pugno.',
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
      en: 'Jeor Mormont, then Lord Commander, whom Thoren urged to give battle to Mance Rayder’s host. Jeor waited for the scouts, then chose to march.',
      it: 'Jeor Mormont, allora lord comandante, che Thoren spingeva a dare battaglia all’esercito di Mance Rayder. Jeor ha aspettato gli esploratori, poi ha scelto di marciare.',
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
      en: 'Jon Snow, then the Lord Commander’s steward, torn between his vows and his brother’s war. Aemon, a Targaryen by birth, told him how he chose the Watch over his family.',
      it: 'Jon Snow, allora attendente del lord comandante, diviso tra il giuramento e la guerra di suo fratello. Aemon gli ha rivelato di essere un Targaryen e di aver scelto i Guardiani invece della propria famiglia.',
    },
    split: true,
    show: {
      episode: 24,
      old: {
        en: 'Brother of the Watch · Jon, then the Lord Commander’s steward, torn between his vows and his brother’s war. Aemon, a Targaryen by birth, told him how he chose the Watch over his family.',
        it: 'Confratello · Jon, allora attendente del lord comandante, diviso tra il giuramento e la guerra di suo fratello. Aemon gli ha rivelato di essere un Targaryen e di aver scelto i Guardiani invece della propria famiglia.',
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
    words: {
      en: 'Jon Snow, then the Lord Commander’s steward. Jon brought him Jeor’s orders at Craster’s Keep, and Edd answered that the axe would end up in Jeor’s skull.',
      it: 'Jon Snow, allora attendente del lord comandante. Alla Fortezza di Craster Jon gli ha portato gli ordini di Jeor, ed Edd ha risposto che l’ascia sarebbe finita conficcata nel cranio di Jeor.',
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
      en: 'Jon Snow, then the Lord Commander’s steward, who promised Ghost would not hurt her. She asked him to take her to the Wall, and he said it was for Jeor to decide.',
      it: 'Jon Snow, allora attendente del lord comandante, che le ha promesso che Spettro non le avrebbe fatto del male. Lei gli ha chiesto di portarla alla Barriera, e lui ha risposto che doveva decidere Jeor.',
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
    words: {
      en: 'Jon Snow, then the Lord Commander’s steward. At Craster’s Keep Jarman told him to keep a good edge on his sword, since he would need it soon.',
      it: 'Jon Snow, allora attendente del lord comandante. Alla Fortezza di Craster Jarman gli ha detto di tenere bene affilata la spada, perché gli sarebbe servita presto.',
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
    words: {
      en: 'Eddard Stark’s bastard son. He destroyed Othor’s corpse with fire.',
      it: 'Il figlio bastardo di Eddard Stark. Ha distrutto il cadavere di Othor con il fuoco.',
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
      en: 'His niece, then lady of the Eyrie, who never answered Robb’s letters. She dies at the Moon Door.',
      it: 'Sua nipote, allora signora del Nido dell’Aquila, che non ha mai risposto alle lettere di Robb. Lysa muore alla Porta della Luna.',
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
      en: 'Lysa Arryn, then lady of the Eyrie. He offered to be her champion, and she chose Vardis Egen instead. She dies at the Moon Door.',
      it: 'Lysa Arryn, allora signora del Nido dell’Aquila. Lyn si era offerto come suo campione, ma lei aveva scelto Vardis Egen. Lysa muore alla Porta della Luna.',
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
      en: 'Lysa Arryn, then lady of the Eyrie. When Petyr pushes her through the Moon Door and she dies, he names Marillion as her killer.',
      it: 'Lysa Arryn, allora signora del Nido dell’Aquila. Quando Petyr la spinge giù dalla Porta della Luna e lei muore, Petyr accusa Marillion di averla uccisa.',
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
      en: 'Lysa Arryn, then lady of the Eyrie, whose sky cells he kept. She dies at the Moon Door.',
      it: 'Lysa Arryn, allora signora del Nido dell’Aquila, di cui Mord custodiva le celle del cielo. Lysa muore alla Porta della Luna.',
    },
    split: true,
    show: {
      episode: 37,
      old: {
        en: 'Liege lady · Lysa Arryn, then lady of the Eyrie, whose sky cells he kept. She died at the Moon Door.',
        it: 'Signora · Lysa Arryn, allora signora del Nido dell’Aquila, di cui Mord custodiva le celle del cielo. Lysa è morta alla Porta della Luna.',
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
      en: 'Lysa Arryn, then lady of the Eyrie, for whom he held the Gates of the Moon. She dies at the Moon Door.',
      it: 'Lysa Arryn, allora signora del Nido dell’Aquila, per cui Nestor teneva le Porte della Luna. Lysa muore alla Porta della Luna.',
    },
  },
  {
    owner: 'vardis-egen',
    person: 'lysa-arryn',
    at: 224,
    through: 344,
    shared: {
      card: { en: [37, 73], it: [37, 73] },
      words: { en: [37, 73], it: [37, 73] },
    },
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
      en: 'Mance Rayder, then Stannis’s prisoner, whose son she nurses in place of her own. At Castle Black, Stannis condemned Mance to burn.',
      it: 'Mance Rayder, allora prigioniero di Stannis, di cui Gilly allatta il figlio al posto del proprio. A Castello Nero, Stannis ha condannato Mance al rogo.',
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
    shared: { type: { en: [41, 73], it: [41, 73] } },
    snapshot: true,
    type: { en: 'Late king', it: 'Re defunto' },
    words: {
      en: 'Mance Rayder, then King-Beyond-the-Wall, whose host he followed south at the head of the giants.',
      it: 'Mance Rayder, allora Re oltre la Barriera, di cui Mag ha seguito l’esercito verso sud alla testa dei giganti.',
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
      en: 'Mance Rayder, then King-Beyond-the-Wall, who sent him and Jarl to climb the Wall, with Jon to tell them what he knew of the Watch.',
      it: 'Mance Rayder, allora Re oltre la Barriera, che ha mandato Styr e Jarl a scalare la Barriera, con Jon a dire loro quello che sapeva dei Guardiani della notte.',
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
    shared: { type: { en: [41, 73], it: [41, 73] } },
    snapshot: true,
    type: { en: 'Late king', it: 'Re defunto' },
    words: {
      en: 'Mance Rayder, then King-Beyond-the-Wall, to whose tent she brought Jon.',
      it: 'Mance Rayder, allora Re oltre la Barriera, nella cui tenda Ygritte ha portato Jon.',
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
      en: 'Mance Rayder, then Stannis’s prisoner, burned in a cage before the free folk. Mance begs for mercy and denies his name, and Jon has his archers end it with arrows.',
      it: 'Mance Rayder, allora prigioniero di Stannis, bruciato in una gabbia davanti al popolo libero. Mance implora pietà e rinnega il proprio nome, e Jon fa porre fine al supplizio dai suoi arcieri.',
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
      en: 'The former wildling king, alive. Melisandre lifts a glamour to show Jon that the man he took for the Lord of Bones is Mance, spared from her fire. She means Mance to bring Jon his sister.',
      it: 'L’ex re dei bruti, vivo. Melisandre scioglie un incantesimo e mostra a Jon che l’uomo creduto il Lord delle Ossa è Mance, risparmiato dal suo fuoco. Vuole che Mance porti a Jon sua sorella.',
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
      en: 'The former King-Beyond-the-Wall. Melisandre glamoured the two of them to look like each other, and the Lord of Bones was the man who burned in the cage.',
      it: 'L’ex Re oltre la Barriera. Melisandre ha dato a ciascuno dei due l’aspetto dell’altro con un incantesimo, e il Lord delle Ossa è l’uomo bruciato nella gabbia.',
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
    words: {
      en: 'The former King-Beyond-the-Wall, taken when Stannis’s knights broke the free folk. Tormund believes Mance burned at Castle Black.',
      it: 'L’ex Re oltre la Barriera, catturato quando i cavalieri di Stannis hanno spezzato il popolo libero. Tormund crede che Mance sia bruciato a Castello Nero.',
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
    words: {
      en: 'The former King-Beyond-the-Wall, taken when Stannis’s knights broke the free folk. Ramsay Bolton’s letter to Jon claims to hold Mance in a cage.',
      it: 'L’ex Re oltre la Barriera, catturato quando i cavalieri di Stannis hanno spezzato il popolo libero. La lettera di Ramsay Bolton a Jon sostiene di tenere Mance in gabbia.',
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
      en: 'The former wildling king she spared from the fire, giving his face to the Lord of Bones, who burned in his place. She wants Mance to bring Jon the girl she saw in her flames.',
      it: 'L’ex re dei bruti che lei ha risparmiato dal fuoco, dando il volto di Mance al Lord delle Ossa, bruciato al suo posto. Vuole che Mance porti a Jon la ragazza vista nelle fiamme.',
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
      en: 'The former wildling king she spared from the fire. She sent him south with six spearwives to find the girl she saw in her flames.',
      it: 'L’ex re dei bruti che lei ha risparmiato dal fuoco. Lo ha mandato a sud con sei mogli di lancia a cercare la ragazza vista nelle fiamme.',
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
      en: 'The former wildling king she spared and sent south. Ramsay Bolton’s letter to Jon claims to hold Mance in a cage.',
      it: 'L’ex re dei bruti che lei ha risparmiato e mandato a sud. La lettera di Ramsay Bolton a Jon sostiene di tenere Mance in gabbia.',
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
      en: 'Her husband, then a prisoner at Castle Black. She died giving birth to his son.',
      it: 'Suo marito, allora prigioniero a Castello Nero. Dalla è morta dando alla luce il figlio di Mance.',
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
    shared: { type: { en: [29, 73], it: [29, 73] } },
    type: { en: 'Late king', it: 'Re defunto' },
  },
  {
    owner: 'greatjon-umber',
    person: 'robb-stark',
    at: 195,
    through: 344,
    shared: { type: { en: [29, 73], it: [29, 73] } },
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
    shared: { type: { en: [29, 73], it: [29, 73] } },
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
      en: 'Her brother, then King in the North. She learns that he was killed at a wedding.',
      it: 'Suo fratello, allora Re del Nord. Sansa viene a sapere che Robb è stato ucciso durante un matrimonio.',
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
  {
    owner: 'hallis-mollen',
    person: 'robb-stark',
    at: 195,
    through: 344,
    type: { en: 'Late lord', it: 'Lord defunto' },
  },
  {
    owner: 'raynald-westerling',
    person: 'catelyn-stark',
    at: 195,
    through: 344,
    type: { en: 'Late king’s mother', it: 'Madre del re defunto' },
  },
  {
    owner: 'rolph-spicer',
    person: 'catelyn-stark',
    at: 195,
    through: 344,
    type: { en: 'Late king’s mother', it: 'Madre del re defunto' },
  },
  {
    owner: 'ryman-frey',
    person: 'catelyn-stark',
    at: 195,
    through: 344,
    type: { en: 'Late king’s mother', it: 'Madre del re defunto' },
  },
  {
    owner: 'mago',
    person: 'drogo',
    at: 69,
    through: 344,
    retyped: false,
    opens: true,
    type: { en: 'Former khal', it: 'Ex khal' },
    words: {
      en: 'The khal who once told him to find another captive. Drogo could no longer lead, and Mago followed a new khal.',
      it: 'Il khal che gli aveva detto di trovarsi un’altra prigioniera. Drogo non poteva più guidare, e Mago ha seguito un nuovo khal.',
    },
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

const SHARED = PINS.flatMap(({ shared = {}, ...pin }) =>
  Object.entries(shared).flatMap(([part, spans]) =>
    Object.entries(spans).map(([locale, [first, last]]) => ({
      ...pin,
      first,
      last,
      locale,
      part,
    })),
  ),
)

/** Whether the show gives a pin's part the books' way at an episode. */
function sharedAt(
  { shared }: StalePin,
  part: SharedPart,
  [locale, count]: [Locale, number],
): boolean {
  const span = shared?.[part]?.[locale]

  return span !== undefined && count >= span[0] && count <= span[1]
}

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
    // an episode reader, but in the episodes `shared` marks. Every other
    // episode is read, so an entry that lost its `source` shows here.
    it.each(RETYPED.filter(({ showType }) => showType === undefined))(
      'keeps $owner’s chapter-$at type on $person out of the show',
      (pin) => {
        const { owner, person, type } = pin

        for (let count = 1; count <= SHOW_END; count += 1) {
          if (sharedAt(pin, 'type', [locale, count])) {
            continue
          }
          expect(
            typeOn([owner, person], ['episode', count], locale),
            `episode ${String(count)}`,
          ).not.toBe(type[locale])
        }
      },
    )

    it.each(WORDED)(
      'keeps $owner’s chapter-$at words on $person out of the show',
      (pin) => {
        const { owner, person, words } = pin

        for (let count = 1; count <= SHOW_END; count += 1) {
          if (sharedAt(pin, 'words', [locale, count])) {
            continue
          }
          expect(
            cardOn([owner, person], ['episode', count], locale) ?? '',
            `episode ${String(count)}`,
          ).not.toContain(words[locale])
        }
      },
    )

    it.each(PINS)(
      'keeps $owner’s chapter-$at card on $person out of the show',
      (pin) => {
        const { owner, person, at } = pin
        const card = cardAt([owner, person], ['chapter', at], locale)

        for (let count = 1; count <= SHOW_END; count += 1) {
          if (sharedAt(pin, 'card', [locale, count])) {
            continue
          }
          expect(
            cardAt([owner, person], ['episode', count], locale),
            `episode ${String(count)}`,
          ).not.toBe(card)
        }
      },
    )

    // A span `shared` marks is true in every episode it names, so a stale
    // mark cannot hide a book card leaking into the show.
    const spans = (part: SharedPart): typeof SHARED =>
      SHARED.filter((span) => span.locale === locale && span.part === part)

    it.each(spans('type'))(
      'gives $owner’s type on $person the books’ way in the show from $first to $last',
      ({ owner, person, type, first, last }) => {
        for (let count = first; count <= last; count += 1) {
          expect(
            typeOn([owner, person], ['episode', count], locale),
            `episode ${String(count)}`,
          ).toBe(type[locale])
        }
      },
    )

    it.each(spans('words'))(
      'gives $owner’s words on $person the books’ way in the show from $first to $last',
      ({ owner, person, words, first, last }) => {
        for (let count = first; count <= last; count += 1) {
          expect(
            cardOn([owner, person], ['episode', count], locale),
            `episode ${String(count)}`,
          ).toContain(words?.[locale] ?? '-')
        }
      },
    )

    it.each(spans('card'))(
      'gives $owner’s card on $person the books’ way in the show from $first to $last',
      ({ owner, person, at, first, last }) => {
        const card = cardAt([owner, person], ['chapter', at], locale)

        for (let count = first; count <= last; count += 1) {
          expect(
            cardAt([owner, person], ['episode', count], locale),
            `episode ${String(count)}`,
          ).toBe(card)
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
