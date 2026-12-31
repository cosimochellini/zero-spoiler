import type { Story, Timeline } from '~/data/types'

import { NOT_SHOWN } from './saga'

/**
 * The Weasley twins as Gryffindor's Beaters. Filed under both, so it links
 * neither. The film opens on this one for them.
 */
const beaters: Story = {
  title: { it: 'I Battitori di Grifondoro', en: 'Gryffindor’s Beaters' },
  body: {
    it: 'Fred e George giocano a Quidditch per Grifondoro. Sono i due Battitori, e devono tenere i Bolidi lontani dai compagni. Con la squadra giocano contro Serpeverde, nella prima partita di [[harry-potter|Harry]]. Durante la partita la scopa di Harry smette di ubbidirgli e quasi lo disarciona. Harry resiste, prende il Boccino d’Oro e Grifondoro vince.',
    en: 'Fred and George play Quidditch for Gryffindor. They are the two Beaters, and their job is to keep the Bludgers away from their team-mates. They play against Slytherin in [[harry-potter|Harry]]’s first match. During the game Harry’s broom stops obeying him and almost throws him off. Harry holds on, catches the Golden Snitch, and Gryffindor wins.',
  },
}

/** The show's breakfast at the Burrow, told of both twins. */
const breakfast: Story = {
  title: { it: 'La colazione alla Tana', en: 'Breakfast at the Burrow' },
  body: {
    it: 'L’estate prima della partenza Fred e George fanno colazione a casa con la madre e i fratelli. [[percy-weasley|Percy]] è appena diventato prefetto. Al fratello minore [[ron-weasley|Ron]] arriva la lettera di Hogwarts, la scuola che i gemelli frequentano già. La madre è fiera sia di Percy sia di Ron.',
    en: 'In the summer before the journey, Fred and George have breakfast at home with their mother and brothers. [[percy-weasley|Percy]] has just been made a prefect. Their younger brother [[ron-weasley|Ron]] receives his letter from Hogwarts, the school the twins already go to. Their mother is proud of both Percy and Ron.',
  },
}

/** Christmas of the first year, told of both twins. */
const jumpers: Story = {
  title: { it: 'I maglioni di Natale', en: 'The Christmas jumpers' },
  body: {
    it: 'Fred e George restano a Hogwarts per Natale, con [[ron-weasley|Ron]], [[percy-weasley|Percy]] e [[harry-potter|Harry]]. La madre manda un maglione a tutti, anche a Harry. Su quelli dei gemelli c’è l’iniziale del nome, e loro si scambiano le lettere per gioco. Percy vorrebbe sedersi con gli altri prefetti. I gemelli lo costringono a passare la giornata con la famiglia.',
    en: 'Fred and George stay at Hogwarts for Christmas with [[ron-weasley|Ron]], [[percy-weasley|Percy]] and [[harry-potter|Harry]]. Their mother sends a jumper to each of them, Harry included. The twins’ jumpers carry their initials, and they swap the first letters of their names as a joke. Percy would rather sit with the other prefects. The twins make him spend the day with his family.',
  },
}

/** Draco's offer, told of him and of the two boys beside him. */
const refusal: Story = {
  title: { it: 'L’amicizia rifiutata', en: 'The refused friendship' },
  body: {
    it: 'Il giorno in cui cominciano Hogwarts, Draco Malfoy si avvicina a [[harry-potter|Harry]]. Al suo fianco ci sono Tiger e Goyle. Draco tratta male [[ron-weasley|Ron]], che è insieme a Harry. Poi offre a Harry la sua amicizia. Harry preferisce restare con Ron e rifiuta.',
    en: 'On the day they start at Hogwarts, Draco Malfoy goes up to [[harry-potter|Harry]]. Crabbe and Goyle are at his side. Draco is rude to [[ron-weasley|Ron]], who is with Harry. Then he offers Harry his friendship. Harry prefers to stay with Ron, and turns him down.',
  },
}

/** The fight in the stands, told of the two boys who follow Draco. */
const standsFight: Story = {
  title: {
    it: 'Due contro uno sugli spalti',
    en: 'Two against one in the stands',
  },
  body: {
    it: 'Tiger e Goyle seguono [[draco-malfoy|Draco]] sugli spalti di Grifondoro durante la partita contro Tassorosso. Draco insulta i giocatori, [[neville-longbottom|Neville]] e la famiglia di [[ron-weasley|Ron]]. Ron si getta su Draco. Neville affronta da solo Tiger e Goyle. I due lo colpiscono fino a fargli perdere i sensi, e Neville finisce in infermeria.',
    en: 'Crabbe and Goyle follow [[draco-malfoy|Draco]] to the Gryffindor stands during the match against Hufflepuff. Draco insults the players, [[neville-longbottom|Neville]] and [[ron-weasley|Ron]]’s family. Ron throws himself at Draco. Neville takes on Crabbe and Goyle by himself. The two of them knock him out, and Neville ends up in the hospital wing.',
  },
}

/**
 * The dated stories of the first story for the Dursleys and the students,
 * Harry apart, by character id.
 *
 * An entry is dated by the show's episode and the book's chapter that both
 * tell all of it. It has a `film` only where the first film tells all of it
 * too, a `source` where one medium alone tells it, and the numbers of
 * `NOT_SHOWN` where the show has not told it. A story that names Filch, whom
 * the show has not named, is the book's alone for that reason. The page behind each one is in
 * `scripts/chronicle-sources-potter-students.mjs`.
 */
export const philosophersStoneStudentChronicles = {
  // Vernon's name opens a chapter later, so he is her husband here.
  'petunia-dursley': [
    {
      episode: 1,
      chapter: 1,
      value: {
        title: { it: 'Il figlio della sorella', en: 'Her sister’s son' },
        body: {
          it: 'Petunia vive con il marito e il figlio [[dudley-dursley|Dudley]], che ha un anno. Un giorno il marito vede in giro gente vestita in modo strano, e uno sconosciuto lo abbraccia. La sera chiede a Petunia come si chiama il figlio di sua sorella. Lei risponde che si chiama Harry. Quella notte il piccolo [[harry-potter|Harry]] viene lasciato davanti alla loro porta.',
          en: 'Petunia lives with her husband and their son [[dudley-dursley|Dudley]], who is one year old. One day her husband sees strangely dressed people about, and a stranger hugs him. In the evening he asks Petunia what her sister’s son is called. She answers that his name is Harry. That night the baby [[harry-potter|Harry]] is left on their doorstep.',
        },
      },
    },
    {
      episode: 1,
      chapter: 2,
      value: {
        title: { it: 'Il taglio di capelli', en: 'The haircut' },
        body: {
          it: '[[harry-potter|Harry]] cresce in casa di Petunia e dorme nel ripostiglio sotto le scale. Petunia gli taglia i capelli, che sono sempre in disordine. I capelli ricrescono da soli, molto più in fretta del normale. La mattina dell’undicesimo compleanno di [[dudley-dursley|Dudley]], Harry deve preparare la colazione per tutta la famiglia.',
          en: '[[harry-potter|Harry]] grows up in Petunia’s house and sleeps in the cupboard under the stairs. Petunia cuts his hair, which is always untidy. It grows back by itself, much faster than hair normally does. On the morning of [[dudley-dursley|Dudley]]’s eleventh birthday, Harry has to make breakfast for the whole family.',
        },
      },
    },
    {
      episode: 1,
      chapter: 4,
      film: 1,
      value: {
        title: { it: 'Quello che Petunia sapeva', en: 'What Petunia knew' },
        body: {
          it: 'Petunia e [[vernon-dursley|Vernon]] portano la famiglia in una casa isolata in mezzo al mare. [[rubeus-hagrid|Hagrid]] li raggiunge la notte dell’undicesimo compleanno di [[harry-potter|Harry]], e gli dice che è un mago. Petunia ammette che lo sapeva da sempre, perché sua sorella, la madre di Harry, era una strega. Parla della sorella con disprezzo. A Harry non aveva mai detto niente.',
          en: 'Petunia and [[vernon-dursley|Vernon]] take the family to a remote house out at sea. [[rubeus-hagrid|Hagrid]] reaches them on the night of [[harry-potter|Harry]]’s eleventh birthday, and tells Harry that he is a wizard. Petunia admits that she always knew, because her sister, Harry’s mother, was a witch. She speaks of her sister with contempt. She had never told Harry any of it.',
        },
      },
    },
  ],
  'dudley-dursley': [
    {
      episode: 1,
      chapter: 2,
      film: 1,
      value: {
        title: { it: 'Un compleanno allo zoo', en: 'A birthday at the zoo' },
        body: {
          it: 'Per il suo undicesimo compleanno Dudley riceve una montagna di regali e va allo zoo con i genitori e [[harry-potter|Harry]]. Nel rettilario vuole che un serpente si muova, ma il serpente resta fermo. Più tardi il serpente comincia a muoversi davanti a Harry. Dudley torna alla teca e spinge via il cugino. Il vetro sparisce e il serpente esce.',
          en: 'For his eleventh birthday Dudley gets a pile of presents and goes to the zoo with his parents and [[harry-potter|Harry]]. In the reptile house he wants a snake to move, but it stays still. Later the snake starts to move in front of Harry. Dudley goes back to the tank and pushes his cousin aside. The glass vanishes and the snake gets out.',
        },
      },
    },
    {
      episode: 1,
      chapter: 3,
      source: 'chapter',
      value: {
        title: { it: 'La seconda camera da letto', en: 'The second bedroom' },
        body: {
          it: 'Arriva una lettera per [[harry-potter|Harry]], e Dudley avverte il padre. I genitori non la fanno leggere a nessuno dei due ragazzi. Poi danno a Harry la seconda camera da letto di Dudley. Dudley urla, colpisce il padre con il bastone della nuova scuola, prende a calci la madre e sfonda il tetto della serra lanciandoci la sua tartaruga. La camera resta a Harry.',
          en: 'A letter comes for [[harry-potter|Harry]], and Dudley tells his father. His parents let neither of the boys read it. Then they give Harry Dudley’s second bedroom. Dudley screams, hits his father with the stick from his new school, kicks his mother and throws his tortoise through the greenhouse roof. Harry keeps the room.',
        },
      },
    },
    {
      episode: 1,
      chapter: 4,
      film: 1,
      value: {
        title: { it: 'La coda di maiale', en: 'The pig’s tail' },
        body: {
          it: 'Dudley è con la famiglia in una casa isolata in mezzo al mare quando [[rubeus-hagrid|Hagrid]] butta giù la porta. È venuto a consegnare a [[harry-potter|Harry]] la lettera che i Dursley gli nascondevano. Durante la lite qualcuno insulta [[albus-dumbledore|Silente]], e Hagrid non lascia correre. Un suo incantesimo colpisce Dudley, a cui spunta una coda di maiale.',
          en: 'Dudley is with his family in a remote house out at sea when [[rubeus-hagrid|Hagrid]] breaks down the door. He has come to give [[harry-potter|Harry]] the letter that the Dursleys were keeping from him. During the argument somebody insults [[albus-dumbledore|Dumbledore]], and Hagrid does not let it pass. A spell of his hits Dudley, who grows a pig’s tail.',
        },
      },
    },
  ],
  'vernon-dursley': [
    {
      episode: 1,
      chapter: 2,
      value: {
        title: { it: 'Il gatto con la mappa', en: 'The cat with the map' },
        body: {
          it: 'Quando [[dudley-dursley|Dudley]] ha un anno, Vernon esce per andare al lavoro e vede un gatto che sembra leggere una mappa. In città nota persone vestite in modo strano, e uno sconosciuto lo abbraccia. Quel giorno sente nominare i Potter. La sera chiede a [[petunia-dursley|Petunia]] come si chiama il nipote. Lei risponde [[harry-potter|Harry]], e Vernon si spaventa.',
          en: 'When [[dudley-dursley|Dudley]] is one year old, Vernon leaves for work and sees a cat that seems to be reading a map. In town he notices strangely dressed people, and a stranger hugs him. That day he hears the name Potter. In the evening he asks [[petunia-dursley|Petunia]] what their nephew is called. She answers [[harry-potter|Harry]], and Vernon is alarmed.',
        },
      },
    },
    {
      episode: 1,
      chapter: 3,
      film: 1,
      value: {
        title: { it: 'La casa in mezzo al mare', en: 'The house out at sea' },
        body: {
          it: 'Arriva una lettera indirizzata a [[harry-potter|Harry]]. Vernon capisce da dove viene e la distrugge. Ne arrivano altre, sempre per Harry, e lui non riesce a fermarle. Decide allora di partire con [[petunia-dursley|Petunia]], [[dudley-dursley|Dudley]] e Harry. Li porta in una casa isolata in mezzo al mare, dove spera che le lettere non arrivino più.',
          en: 'A letter arrives addressed to [[harry-potter|Harry]]. Vernon understands where it comes from and destroys it. More letters come, all of them for Harry, and he cannot stop them. He decides to leave with [[petunia-dursley|Petunia]], [[dudley-dursley|Dudley]] and Harry. He takes them to a remote house out at sea, where he hopes that no more letters will come.',
        },
      },
    },
    {
      episode: 1,
      chapter: 4,
      film: 1,
      value: {
        title: { it: 'Un fucile inutile', en: 'A useless gun' },
        body: {
          it: 'Nella casa in mezzo al mare Vernon ha con sé un fucile. Non gli serve a fermare [[rubeus-hagrid|Hagrid]], che butta giù la porta a mezzanotte. Hagrid consegna a [[harry-potter|Harry]] la lettera e gli dice che è un mago. Vernon e [[petunia-dursley|Petunia]] lo sapevano da anni e glielo avevano nascosto. Ora Harry sa la verità.',
          en: 'In the house out at sea Vernon has a gun with him. It does not help him to stop [[rubeus-hagrid|Hagrid]], who breaks down the door at midnight. Hagrid gives [[harry-potter|Harry]] his letter and tells him that he is a wizard. Vernon and [[petunia-dursley|Petunia]] had known for years and had hidden it from him. Now Harry knows the truth.',
        },
      },
    },
    {
      episode: 2,
      chapter: 6,
      value: {
        title: {
          it: 'Il binario che non esiste',
          en: 'The platform that does not exist',
        },
        body: {
          it: 'Vernon porta [[harry-potter|Harry]] in macchina alla stazione di King’s Cross, il giorno della partenza per Hogwarts. Harry deve prendere il treno al Binario Nove e Tre Quarti. Per Vernon un binario con quel numero non può esistere, e ride di lui. Alla stazione se ne va e lo lascia da solo a cercarlo.',
          en: 'Vernon drives [[harry-potter|Harry]] to King’s Cross station on the day he leaves for Hogwarts. Harry has to catch his train at Platform Nine and Three-Quarters. Vernon thinks that no platform can have such a number, and he laughs at him. At the station he goes away and leaves Harry to look for it alone.',
        },
      },
    },
  ],
  'ron-weasley': [
    {
      episode: 2,
      chapter: 6,
      film: 1,
      value: {
        title: { it: 'Lo stesso scompartimento', en: 'The same compartment' },
        body: {
          it: 'Ron prende per la prima volta il treno per Hogwarts, dove studiano già i fratelli [[percy-weasley|Percy]], [[fred-weasley|Fred]] e [[george-weasley|George]]. Divide lo scompartimento con [[harry-potter|Harry]], che comincia la scuola insieme a lui. Gli fa vedere il suo topo, Crosta. Durante il viaggio i due diventano amici.',
          en: 'Ron takes the train to Hogwarts for the first time. His brothers [[percy-weasley|Percy]], [[fred-weasley|Fred]] and [[george-weasley|George]] are already pupils there. He shares a compartment with [[harry-potter|Harry]], who is starting school too. Ron shows him his rat, Scabbers. During the journey the two become friends.',
        },
      },
    },
    {
      episode: 2,
      chapter: 7,
      source: 'episode',
      value: {
        title: { it: 'Come a casa', en: 'Like home' },
        body: {
          it: 'Ron e [[harry-potter|Harry]] finiscono tutti e due a Grifondoro. Al banchetto Harry gli chiede chi è l’insegnante che lo guarda. Ron risponde che è [[severus-snape|Piton]], il direttore di Serpeverde, e che ha sentito dire che è malvagio. Più tardi entrano nella sala comune. Ron dice a Harry che presto si sentirà a casa, e Harry risponde che si sente già così.',
          en: 'Ron and [[harry-potter|Harry]] are both sorted into Gryffindor. At the feast Harry asks him who the teacher looking at him is. Ron says that it is [[severus-snape|Snape]], the head of Slytherin, and that he has heard he is evil. Later they go into the common room. Ron tells Harry that it will soon feel like home, and Harry answers that it already does.',
        },
      },
    },
    {
      ...NOT_SHOWN,
      chapter: 10,
      film: 1,
      value: {
        title: { it: 'Il troll nel bagno', en: 'The troll in the bathroom' },
        body: {
          it: 'A lezione [[hermione-granger|Hermione]] corregge Ron, e lui dice di lei una cosa cattiva. Hermione lo sente e scappa in lacrime. La sera di Halloween un troll entra nella scuola e arriva nel bagno dove si trova lei. Ron e [[harry-potter|Harry]] corrono ad aiutarla. Ron solleva la clava del troll con l’incantesimo imparato quel giorno, e la clava gli cade sulla testa e lo stende.',
          en: 'In class [[hermione-granger|Hermione]] corrects Ron, and he says something unkind about her. Hermione hears him and runs off in tears. On the evening of Hallowe’en a troll gets into the school and reaches the bathroom where she is. Ron and [[harry-potter|Harry]] run to help her. Ron lifts the troll’s club with the spell from that day’s lesson, and it falls on the troll’s head and knocks it out.',
        },
      },
    },
    {
      ...NOT_SHOWN,
      chapter: 14,
      value: {
        title: { it: 'Il morso del drago', en: 'The dragon’s bite' },
        body: {
          it: 'Ron aiuta [[rubeus-hagrid|Hagrid]] a tenere nascosto un cucciolo di drago, che gli morde la mano. Finisce in infermeria. [[draco-malfoy|Draco]] va a trovarlo e porta via un libro. Dentro c’è la lettera del fratello Charlie, che spiega quando verranno a prendere il drago. [[harry-potter|Harry]] e [[hermione-granger|Hermione]] devono portare il drago sulla torre senza Ron.',
          en: 'Ron helps [[rubeus-hagrid|Hagrid]] to hide a baby dragon, and it bites his hand. He ends up in the hospital wing. [[draco-malfoy|Draco]] visits him and goes off with a book. Inside is the letter from Ron’s brother Charlie, which says when the dragon will be collected. [[harry-potter|Harry]] and [[hermione-granger|Hermione]] have to take the dragon up to the tower without Ron.',
        },
      },
    },
    {
      ...NOT_SHOWN,
      chapter: 16,
      film: 1,
      value: {
        title: { it: 'La partita a scacchi', en: 'The game of chess' },
        body: {
          it: 'Ron, [[harry-potter|Harry]] e [[hermione-granger|Hermione]] vanno a cercare la Pietra Filosofale prima che qualcuno la rubi. Una scacchiera gigante sbarra la strada, e i tre devono giocare al posto di alcuni pezzi. Ron guida la partita. Per vincere si lascia prendere dalla regina bianca e perde i sensi. Harry può dare scacco matto e andare avanti.',
          en: 'Ron, [[harry-potter|Harry]] and [[hermione-granger|Hermione]] go to find the Philosopher’s Stone before somebody steals it. A giant chessboard blocks the way, and the three have to take the places of some of the pieces. Ron directs the game. To win it he lets the white queen take him, and he is knocked out. Harry can give checkmate and go on.',
        },
      },
    },
  ],
  'hermione-granger': [
    {
      episode: 2,
      chapter: 6,
      film: 1,
      value: {
        title: { it: 'La ricerca del rospo', en: 'The search for a toad' },
        body: {
          it: 'Hermione è figlia di babbani, cioè di persone senza poteri magici. Parte per Hogwarts con lo stesso treno di [[harry-potter|Harry]] e [[ron-weasley|Ron]]. Durante il viaggio [[neville-longbottom|Neville]] non trova più il suo rospo, e Hermione lo aiuta a cercarlo. Gira per il treno e chiede agli altri studenti se lo hanno visto. Sul treno il rospo non si trova.',
          en: 'Hermione’s parents are Muggles, people with no magic. She leaves for Hogwarts on the same train as [[harry-potter|Harry]] and [[ron-weasley|Ron]]. During the journey [[neville-longbottom|Neville]] is missing his toad, and Hermione helps him to look for it. She goes through the train and asks the other students whether they have seen it. The toad is not found on the train.',
        },
      },
    },
    {
      episode: 2,
      chapter: 7,
      source: 'episode',
      value: {
        title: {
          it: 'La casa che non voleva',
          en: 'The house she did not want',
        },
        body: {
          it: 'Sul treno Hermione prova a fare amicizia, ma nessuno condivide la sua passione per i libri. Allo Smistamento vorrebbe andare a Corvonero. Il Cappello Parlante dice che quella casa sarebbe adatta a lei, ma vede anche il suo lato ribelle e sceglie Grifondoro. Hermione ci resta male. Nella stessa casa finiscono anche [[harry-potter|Harry]] e [[ron-weasley|Ron]].',
          en: 'On the train Hermione tries to make friends, but nobody shares her love of books. At the Sorting she would like to be in Ravenclaw. The Sorting Hat says that Ravenclaw would suit her, but it also sees a rebellious streak and chooses Gryffindor. Hermione is dismayed. [[harry-potter|Harry]] and [[ron-weasley|Ron]] are put in the same house.',
        },
      },
    },
    {
      episode: NOT_SHOWN.episode,
      chapter: 9,
      source: 'chapter',
      value: {
        title: {
          it: 'La botola sotto il cane',
          en: 'The trapdoor under the dog',
        },
        body: {
          it: 'Di notte Hermione cerca di impedire a [[harry-potter|Harry]] e [[ron-weasley|Ron]] di uscire per un duello. Resta chiusa fuori dalla sala comune e deve andare con loro. Per sfuggire a [[filch|Gazza]] finiscono nel corridoio proibito del terzo piano, davanti a un cane a tre teste. Riescono a scappare. Hermione è l’unica ad aver visto che il cane stava sopra una botola.',
          en: 'At night Hermione tries to stop [[harry-potter|Harry]] and [[ron-weasley|Ron]] from going out to a duel. She is locked out of the common room and has to go with them. As they run from [[filch|Filch]], they end up in the forbidden third-floor corridor, in front of a three-headed dog. They manage to get away. Hermione is the only one who saw that the dog was standing on a trapdoor.',
        },
      },
    },
    {
      ...NOT_SHOWN,
      chapter: 10,
      film: 1,
      value: {
        title: { it: 'La bugia alla McGranitt', en: 'The lie to McGonagall' },
        body: {
          it: 'La sera di Halloween [[harry-potter|Harry]] e [[ron-weasley|Ron]] salvano Hermione da un troll. Quando arriva [[minerva-mcgonagall|la McGranitt]], i due rischiano una punizione. Hermione mente per proteggerli. Dice che è andata lei a cercare il troll, convinta di saperlo affrontare, e che loro sono venuti ad aiutarla. Da quella sera i tre sono amici.',
          en: 'On the evening of Hallowe’en [[harry-potter|Harry]] and [[ron-weasley|Ron]] save Hermione from a troll. When [[minerva-mcgonagall|McGonagall]] arrives, the two boys risk being punished. Hermione lies to protect them. She says that she went looking for the troll herself, sure that she could deal with it, and that they came to help her. From that evening the three are friends.',
        },
      },
    },
    {
      ...NOT_SHOWN,
      chapter: 11,
      film: 1,
      value: {
        event: 'fire-to-snapes-robes',
        title: {
          it: 'Hermione sospetta di Piton',
          en: 'Hermione suspects Snape',
        },
        body: {
          it: 'Alla prima partita di Quidditch di [[harry-potter|Harry]] la sua scopa si mette a sobbalzare e cerca di buttarlo giù. Hermione vede che [[severus-snape|Piton]] lo fissa e muove le labbra, e pensa che stia lanciando una maledizione. Lo raggiunge di nascosto e gli dà fuoco alla veste. Harry riprende il controllo della scopa.',
          en: 'At [[harry-potter|Harry]]’s first Quidditch match his broom starts to jerk about and tries to throw him off. Hermione sees that [[severus-snape|Snape]] is staring at him and moving his lips, and she thinks that he is casting a curse. She gets close to Snape unseen and sets fire to his robes. Harry gets his broom back under control.',
        },
      },
    },
    {
      ...NOT_SHOWN,
      chapter: 13,
      film: 1,
      value: {
        title: { it: 'Chi è Nicolas Flamel', en: 'Who Nicolas Flamel is' },
        body: {
          it: 'Hermione, [[harry-potter|Harry]] e [[ron-weasley|Ron]] cercano da tempo di sapere chi è Nicolas Flamel. La risposta è in un libro che Hermione ha preso in biblioteca. Flamel è l’unico ad aver creato la Pietra Filosofale. Dalla Pietra si ottiene l’Elisir di Lunga Vita, che rende immortale chi lo beve. I tre capiscono che è questo che il cane a tre teste sorveglia.',
          en: 'Hermione, [[harry-potter|Harry]] and [[ron-weasley|Ron]] have been trying to find out who Nicolas Flamel is. The answer is in a book that Hermione has taken from the library. Flamel is the only known maker of the Philosopher’s Stone. The Stone produces the Elixir of Life, which makes the drinker immortal. The three understand that this is what the three-headed dog is guarding.',
        },
      },
    },
    {
      ...NOT_SHOWN,
      chapter: 16,
      value: {
        title: {
          it: 'L’indovinello delle pozioni',
          en: 'The riddle of the potions',
        },
        body: {
          it: 'Hermione e [[harry-potter|Harry]] superano la scacchiera e trovano sette bottiglie, con un foglio di indizi. Alcune contengono veleno. Una fa andare avanti e una fa tornare indietro. Hermione capisce che è una prova di logica, non di magia, e risolve l’indovinello. Harry beve la pozione per proseguire. Lei beve quella per tornare indietro.',
          en: 'Hermione and [[harry-potter|Harry]] get past the chessboard and find seven bottles, with a sheet of clues. Some of them hold poison. One lets you go forward and one lets you go back. Hermione sees that it is a test of logic, not of magic, and solves the riddle. Harry drinks the potion to go on. She drinks the one to go back.',
        },
      },
    },
  ],
  'neville-longbottom': [
    {
      episode: 2,
      chapter: 6,
      film: 1,
      value: {
        title: { it: 'Neville ritrova il rospo', en: 'Neville finds his toad' },
        body: {
          it: 'Neville parte per il suo primo anno a Hogwarts con un rospo, e lo perde. Sul treno incontra [[hermione-granger|Hermione]], che si offre di aiutarlo. Hermione chiede agli altri studenti se hanno visto il rospo, ma nessuno sa dove sia. Neville lo ritrova solo alla fine del viaggio, dopo che il treno è arrivato.',
          en: 'Neville leaves for his first year at Hogwarts with a toad, and loses it. On the train he meets [[hermione-granger|Hermione]], who offers to help. Hermione asks the other students about the toad, but nobody knows where it is. Neville finds it again only at the end of the journey, after the train has arrived.',
        },
      },
    },
    {
      ...NOT_SHOWN,
      chapter: 9,
      film: 1,
      value: {
        title: { it: 'La caduta dalla scopa', en: 'The fall from the broom' },
        body: {
          it: 'Alla prima lezione di volo la scopa di Neville parte senza controllo. Neville cade e si rompe il polso, e l’insegnante lo porta in infermeria. A terra resta la sua Ricordella, una sfera che diventa rossa quando ha dimenticato qualcosa. [[draco-malfoy|Draco]] la prende e vola via. [[harry-potter|Harry]] lo insegue, e quando Draco la lancia riesce ad afferrarla.',
          en: 'In the first flying lesson Neville’s broom takes off out of control. Neville falls and breaks his wrist, and the teacher takes him to the hospital wing. His Remembrall, a ball that turns red when he has forgotten something, is left on the ground. [[draco-malfoy|Draco]] picks it up and flies off with it. [[harry-potter|Harry]] goes after him, and catches it when Draco throws it.',
        },
      },
    },
    {
      ...NOT_SHOWN,
      chapter: 13,
      value: {
        title: { it: 'Neville reagisce', en: 'Neville fights back' },
        body: {
          it: '[[draco-malfoy|Draco]] lancia su Neville un incantesimo che gli blocca le gambe. Neville non vuole denunciarlo. [[harry-potter|Harry]] gli dice che vale dodici volte Draco. Alla partita successiva Draco torna a insultarlo, e stavolta Neville gli risponde. Affronta da solo [[crabbe|Tiger]] e [[goyle|Goyle]], e finisce in infermeria.',
          en: '[[draco-malfoy|Draco]] casts a spell on Neville that locks his legs together. Neville does not want to report him. [[harry-potter|Harry]] tells him that he is worth twelve of Draco. At the next match Draco insults him again, and this time Neville answers him. He takes on [[crabbe|Crabbe]] and [[goyle|Goyle]] by himself, and ends up in the hospital wing.',
        },
      },
    },
    {
      ...NOT_SHOWN,
      chapter: 17,
      film: 1,
      value: {
        title: { it: 'Dieci punti per Neville', en: 'Ten points for Neville' },
        body: {
          it: 'Una notte Neville si mette davanti a [[harry-potter|Harry]], [[ron-weasley|Ron]] e [[hermione-granger|Hermione]] per non farli uscire dalla sala comune. Teme che facciano perdere altri punti a Grifondoro. Hermione lo immobilizza con un incantesimo. All’ultimo banchetto dell’anno [[albus-dumbledore|Silente]] gli assegna dieci punti per aver affrontato gli amici. Con quei punti Grifondoro vince la Coppa delle Case.',
          en: 'One night Neville stands in front of [[harry-potter|Harry]], [[ron-weasley|Ron]] and [[hermione-granger|Hermione]] to keep them from leaving the common room. He is afraid that they will lose Gryffindor more points. Hermione freezes him with a spell. At the last feast of the year [[albus-dumbledore|Dumbledore]] gives him ten points for standing up to his friends. With those points Gryffindor wins the House Cup.',
        },
      },
    },
  ],
  'draco-malfoy': [
    { episode: 2, chapter: 6, film: 1, value: refusal },
    {
      episode: NOT_SHOWN.episode,
      chapter: 9,
      source: 'chapter',
      value: {
        title: { it: 'Un duello per finta', en: 'A sham duel' },
        body: {
          it: 'Draco sfida [[harry-potter|Harry]] a un duello tra maghi, a mezzanotte, nella sala dei trofei. [[crabbe|Tiger]] deve fargli da secondo. È una trappola. Draco non si presenta e avverte [[filch|Gazza]] che ci saranno studenti fuori dal letto. Harry riesce a sfuggire al custode e non viene punito.',
          en: 'Draco challenges [[harry-potter|Harry]] to a wizard’s duel, at midnight, in the trophy room. [[crabbe|Crabbe]] is to be his second. It is a trap. Draco does not turn up, and he tells [[filch|Filch]] that there will be students out of bed. Harry manages to get away from the caretaker and is not punished.',
        },
      },
    },
    {
      ...NOT_SHOWN,
      chapter: 15,
      film: 1,
      value: {
        title: { it: 'La fuga nella foresta', en: 'The flight in the forest' },
        body: {
          it: 'Draco viene sorpreso fuori dal letto di notte, e [[minerva-mcgonagall|la McGranitt]] gli dà una punizione. Deve andare nella Foresta Proibita con [[rubeus-hagrid|Hagrid]], a cercare un unicorno. A un certo punto resta solo con [[harry-potter|Harry]] e con il cane di Hagrid. I due vedono una figura incappucciata che beve il sangue dell’unicorno. Draco scappa e lascia lì Harry.',
          en: 'Draco is caught out of bed at night, and [[minerva-mcgonagall|McGonagall]] gives him a detention. He has to go into the Forbidden Forest with [[rubeus-hagrid|Hagrid]] to look for a unicorn. At one point he is alone with [[harry-potter|Harry]] and Hagrid’s dog. The two see a hooded figure drinking the unicorn’s blood. Draco runs away and leaves Harry there.',
        },
      },
    },
  ],
  'crabbe': [
    { episode: 2, chapter: 6, film: 1, value: refusal },
    { ...NOT_SHOWN, chapter: 13, value: standsFight },
  ],
  // The rat bites him for a different reason in the show and in the book, and
  // not at all in the film. No chronicle tells two stories at one gate, so
  // the show's is ordered after the refusal and the book's after both.
  'goyle': [
    { episode: 2, chapter: 6, film: 1, value: refusal },
    {
      episode: 2,
      chapter: 7,
      source: 'episode',
      value: {
        title: { it: 'Fermato da un topo', en: 'Stopped by a rat' },
        body: {
          it: 'Sul treno per Hogwarts [[harry-potter|Harry]] rifiuta l’amicizia di [[draco-malfoy|Draco]] e lo prende in giro. Draco ordina a Goyle di affrontare [[ron-weasley|Ron]]. Goyle si fa avanti, ma il topo di Ron, Crosta, gli morde un dito prima che possa fare qualcosa. Goyle, Draco e [[crabbe|Tiger]] scappano e tornano nel loro scompartimento.',
          en: 'On the train to Hogwarts [[harry-potter|Harry]] refuses [[draco-malfoy|Draco]]’s friendship and makes fun of him. Draco orders Goyle to fight [[ron-weasley|Ron]]. Goyle steps forward, but Ron’s rat, Scabbers, bites his finger before he can do anything. Goyle, Draco and [[crabbe|Crabbe]] run off and go back to their own compartment.',
        },
      },
    },
    {
      episode: NOT_SHOWN.episode,
      chapter: 6,
      source: 'chapter',
      value: {
        title: { it: 'La mano nei dolci', en: 'A hand in the sweets' },
        body: {
          it: 'Sul treno per Hogwarts [[harry-potter|Harry]] rifiuta l’amicizia di [[draco-malfoy|Draco]]. Nello scompartimento ci sono i dolci che Harry ha comprato per sé e per [[ron-weasley|Ron]]. Goyle allunga la mano per prenderne qualcuno, e il topo di Ron, Crosta, lo morde. Goyle, Draco e [[crabbe|Tiger]] se ne vanno subito.',
          en: 'On the train to Hogwarts [[harry-potter|Harry]] refuses [[draco-malfoy|Draco]]’s friendship. The sweets that Harry has bought to share with [[ron-weasley|Ron]] are in the compartment. Goyle reaches out to take some, and Ron’s rat, Scabbers, bites him. Goyle, Draco and [[crabbe|Crabbe]] leave the compartment at once.',
        },
      },
    },
    { ...NOT_SHOWN, chapter: 13, value: standsFight },
  ],
  'percy-weasley': [
    {
      episode: 2,
      chapter: 6,
      source: 'chapter',
      value: {
        title: { it: 'Il nuovo prefetto', en: 'The new prefect' },
        body: {
          it: 'Percy comincia il quinto anno a Hogwarts ed è diventato prefetto. Per premiarlo i genitori gli hanno regalato un gufo e una divisa nuova. Il suo vecchio topo, Crosta, è passato a [[ron-weasley|Ron]]. Alla stazione [[fred-weasley|Fred]] e [[george-weasley|George]] lo prendono in giro, e fingono di non aver mai saputo che è prefetto.',
          en: 'Percy is starting his fifth year at Hogwarts and has been made a prefect. As a reward his parents have given him an owl and new robes. His old rat, Scabbers, has gone to [[ron-weasley|Ron]]. At the station [[fred-weasley|Fred]] and [[george-weasley|George]] tease him, and pretend that they never knew he was a prefect.',
        },
      },
    },
    {
      episode: 2,
      chapter: 7,
      film: 1,
      value: {
        title: {
          it: 'La strada per la sala comune',
          en: 'The way to the common room',
        },
        body: {
          it: 'Percy è un prefetto di Grifondoro, la casa in cui il Cappello Parlante ha appena messo anche il fratello [[ron-weasley|Ron]]. Dopo il banchetto accompagna i nuovi studenti alla sala comune. Con loro ci sono [[harry-potter|Harry]] e [[hermione-granger|Hermione]]. L’ingresso è dietro il ritratto della Signora Grassa.',
          en: 'Percy is a prefect of Gryffindor, the house where the Sorting Hat has just put his brother [[ron-weasley|Ron]] too. After the feast he takes the new students to the common room. [[harry-potter|Harry]] and [[hermione-granger|Hermione]] are among them. The entrance is behind the portrait of the Fat Lady.',
        },
      },
    },
  ],
  'fred-weasley': [
    { episode: 2, chapter: 6, source: 'episode', value: breakfast },
    {
      episode: NOT_SHOWN.episode,
      chapter: 6,
      source: 'chapter',
      value: {
        title: { it: 'Lo scambio dei gemelli', en: 'The twins’ switch' },
        body: {
          it: 'Alla stazione di King’s Cross la madre dice a Fred di passare la barriera. Lui protesta che è [[george-weasley|George]], e le chiede come fa a non riconoscere i suoi figli. La madre si scusa. Allora Fred ammette che era uno scherzo e che è davvero Fred. I gemelli cominciano il terzo anno a Hogwarts.',
          en: 'At King’s Cross station his mother tells Fred to go through the barrier. He protests that he is [[george-weasley|George]], and asks her how she can fail to know her own sons. She says sorry. Then Fred admits that it was a joke and that he really is Fred. The twins are starting their third year at Hogwarts.',
        },
      },
    },
    { ...NOT_SHOWN, chapter: 11, film: 1, value: beaters },
    { ...NOT_SHOWN, chapter: 12, value: jumpers },
  ],
  'george-weasley': [
    { episode: 2, chapter: 6, source: 'episode', value: breakfast },
    {
      episode: NOT_SHOWN.episode,
      chapter: 6,
      source: 'chapter',
      value: {
        title: { it: 'Il baule di Harry', en: 'Harry’s trunk' },
        body: {
          it: 'Al binario George e [[fred-weasley|Fred]] aiutano un ragazzo a caricare il baule sul treno. Poi si accorgono che è [[harry-potter|Harry Potter]]. Prima della partenza la sorella [[ginny-weasley]] piange, perché non può andare con loro. Fred le promette di mandarle tanti gufi. George le promette una tavoletta del water di Hogwarts.',
          en: 'On the platform George and [[fred-weasley|Fred]] help a boy to get his trunk onto the train. Then they realise that he is [[harry-potter|Harry Potter]]. Before the train leaves, their sister [[ginny-weasley]] cries because she cannot go with them. Fred promises to send her lots of owls. George promises her a Hogwarts toilet seat.',
        },
      },
    },
    { ...NOT_SHOWN, chapter: 11, film: 1, value: beaters },
    { ...NOT_SHOWN, chapter: 12, value: jumpers },
  ],
  'ginny-weasley': [
    {
      episode: 2,
      chapter: 6,
      film: 1,
      value: {
        title: { it: 'Il ragazzo alla stazione', en: 'The boy at the station' },
        body: {
          it: 'Ginny è alla stazione di King’s Cross con la madre, il giorno in cui i fratelli partono per Hogwarts. Un ragazzo rimasto solo chiede alla madre come si arriva al treno. È [[harry-potter|Harry]]. La madre di Ginny gli spiega che deve andare dritto contro la barriera tra i binari nove e dieci. Harry ci prova e arriva al binario nascosto.',
          en: 'Ginny is at King’s Cross station with her mother on the day her brothers leave for Hogwarts. A boy who is on his own asks her mother how to get to the train. He is [[harry-potter|Harry]]. Ginny’s mother explains that he has to go straight at the barrier between platforms nine and ten. Harry tries it and reaches the hidden platform.',
        },
      },
    },
    {
      episode: NOT_SHOWN.episode,
      chapter: 6,
      source: 'chapter',
      value: {
        title: {
          it: 'Di corsa dietro il treno',
          en: 'Running after the train',
        },
        body: {
          it: 'Ginny ha dieci anni e non può ancora andare a Hogwarts. Quando sa che sul treno c’è [[harry-potter|Harry Potter]], chiede alla madre di salire per vederlo, ma la madre non vuole. Quando il treno parte, Ginny sta piangendo. Corre lungo il binario dietro al treno dei fratelli, tra le lacrime e le risate. Poi si ferma e li saluta con la mano.',
          en: 'Ginny is ten and cannot go to Hogwarts yet. When she learns that [[harry-potter|Harry Potter]] is on the train, she asks her mother to let her go and see him, but her mother says no. When the train leaves, Ginny is crying. She runs along the platform after her brothers’ train, half laughing and half crying. Then she stops and waves to them.',
        },
      },
    },
  ],
} satisfies Record<string, Timeline<Story>>
